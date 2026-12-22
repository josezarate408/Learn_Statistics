"""Insert code explanations into a chapter.

Usage: python3 addexplain.py 05      (reads explain/05.py, which defines E = [(anchor, [lines]), ...])

anchor: text found in exactly one line of exactly one code chunk.
Main-text chunks get a "The code, line by line" box after them; chunks inside a
worked-example box get a short "The code:" list instead (no nested box).
"""
import glob, re, runpy, sys, pathlib

here = pathlib.Path(__file__).parent
nn = sys.argv[1]
src = pathlib.Path(glob.glob(str(here / "src" / f"{nn}-*.Rmd"))[0])
E = runpy.run_path(str(here / "explain" / f"{nn}.py"))["E"]
lines = src.read_text().split("\n")

# chunk spans
spans, i = [], 0
while i < len(lines):
    if lines[i].startswith("```{r"):
        j = i + 1
        while lines[j].strip() != "```":
            j += 1
        if not re.search(r'echo\s*=\s*FALSE|include\s*=\s*FALSE', lines[i]):
            spans.append((i, j))
        i = j
    i += 1

def inside_worked(start):
    k = start - 1
    while k >= 0:
        if lines[k].startswith(":::"):
            return lines[k].startswith("::: {.box .worked}")
        if lines[k].startswith("```") or lines[k].startswith("#"):
            return False
        k -= 1
    return False

inserts = []
for anchor, body in E:
    match = (lambda l: l.strip() == anchor[1:]) if anchor.startswith('=') else (lambda l: anchor in l)
    hits = [(a, b) for a, b in spans if any(match(l) for l in lines[a + 1:b])]
    if len(hits) != 1:
        sys.exit(f"{nn}: anchor {anchor!r} matched {len(hits)} chunks")
    a, b = hits[0]
    nxt = "\n".join(lines[b + 1:b + 3])
    if "{.box .code}" in nxt or nxt.lstrip().startswith("**The code:**"):
        sys.exit(f"{nn}: chunk with {anchor!r} already explained")
    text = "\n".join(body).strip()
    if inside_worked(a):
        block = "\n**The code:**\n\n" + text + "\n"
    else:
        if re.match(r'(- |\d+\. )', text):
            text = "Here's what each part does:\n\n" + text
        block = "\n::: {.box .code}\n" + text + "\n:::\n"
    inserts.append((b, block))

for b, block in sorted(inserts, reverse=True):
    lines.insert(b + 1, block)
src.write_text("\n".join(lines))
print(nn, len(inserts), "explanations added")
