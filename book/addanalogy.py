"""Insert analogy boxes into a chapter.

Usage: python3 addanalogy.py 05   (reads analogies/05.py, which defines A = [(where, text), ...])

where: "Heading text" -> after the first plain paragraph of that section
       "Heading text@@phrase" -> after the paragraph containing phrase (searched within that section)
Heading match: exact heading text, or the heading text before a colon.
"""
import glob, re, runpy, sys, pathlib

here = pathlib.Path(__file__).parent
nn = sys.argv[1]
src = pathlib.Path(glob.glob(str(here / "src" / f"{nn}-*.Rmd"))[0])
A = runpy.run_path(str(here / "analogies" / f"{nn}.py"))["A"]
L = src.read_text().split("\n")

def heads():
    out = []
    for i, l in enumerate(L):
        m = re.match(r"^(#{2,4}) (.*?)\s*(\{.*\})?$", l)
        if m:
            out.append((i, len(m.group(1)), m.group(2)))
    return out

def blocks(start, end):
    """Plain paragraphs (start, stop) between lines start and end, skipping code, boxes and display math."""
    i, res = start, []
    while i < end:
        l = L[i]
        if l.startswith("```"):
            i += 1
            while i < end and not L[i].startswith("```"):
                i += 1
            i += 1; continue
        if l.startswith(":::"):
            depth = 1; i += 1
            while i < end and depth:
                if L[i].startswith(":::"):
                    depth += 1 if L[i].strip() != ":::" else -1
                i += 1
            continue
        if l.startswith("$$") and len(l.strip()) > 2 and l.strip().endswith("$$"):
            i += 1; continue
        if l.startswith("$$"):
            i += 1
            while i < end and not L[i].rstrip().endswith("$$"):
                i += 1
            i += 1; continue
        if l.strip() and not l.startswith("#") and not l.startswith("|"):
            j = i
            while j < end and L[j].strip() and not L[j].startswith(("```", ":::", "$$", "#")):
                j += 1
            res.append((i, j))
            i = j; continue
        i += 1
    return res

plan = []
for where, text in A:
    head, _, phrase = where.partition("@@")
    H = heads()
    hit = [(i, lv, t) for i, lv, t in H if t == head or t.split(":")[0] == head]
    if len(hit) != 1:
        sys.exit(f"{nn}: heading {head!r} matched {len(hit)}")
    i, lv, _ = hit[0]
    end = next((k for k, lv2, _ in H if k > i and lv2 <= lv), len(L))
    if not phrase:  # stop at first subheading for the default position
        end = next((k for k, _, _ in H if k > i), end)
    bs = blocks(i + 1, end)
    if phrase:
        bs = [b for b in bs if phrase in "\n".join(L[b[0]:b[1]])]
    if not bs:
        sys.exit(f"{nn}: no paragraph for {where!r}")
    stop = bs[0][1]
    if "{.box .analogy}" in "\n".join(L[stop:stop + 3]):
        sys.exit(f"{nn}: analogy already after {where!r}")
    body = text.strip()
    plan.append((stop, "\n::: {.box .analogy}\n" + body + "\n:::"))

for stop, block in sorted(plan, reverse=True):
    L.insert(stop, block)
src.write_text("\n".join(L))
print(nn, len(plan), "analogies added")
