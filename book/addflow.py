import re, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from flow import F
here = pathlib.Path(__file__).parent
for nn, (prev, hooks) in F.items():
    p = here / "pages" / f"{nn}.md"; s = p.read_text()
    s = re.sub(r"\n::: \{\.qnext\}\n.*?\n:::\n", "\n", s, flags=re.S)
    s = re.sub(r"\n::: \{\.qprev\}\n.*?\n:::\n", "\n", s, flags=re.S)
    # previously-line after the chapter's first qnote
    i = s.index("::: {.qnote}"); j = s.index("\n:::\n", i) + 5
    s = s[:j] + "\n::: {.qprev}\n" + prev + "\n:::\n" + s[j:]
    pages = [m.start() for m in re.finditer(r"^## Page \d+", s, flags=re.M)]
    if len(pages) != len(hooks): sys.exit(f"{nn}: {len(pages)} pages, {len(hooks)} hooks")
    out = []; last = 0
    for k, start in enumerate(pages):
        end = s.index("\n::::\n", s.index(":::: {.qpage}", start))
        out.append(s[last:end]); last = end
        hook = hooks[k]
        if k == len(pages) - 1 and nn != "22":
            import glob, os
            nxt = os.path.basename(sorted(glob.glob(str(here.parent / "chapters" / f"{int(nn) + 1:02d}-*.html")))[0])
            hook += f"\n\n[Go to Chapter {int(nn) + 1} →]({nxt})"
        out.append("\n\n::: {.qnext}\n" + hook + "\n:::")
    out.append(s[last:])
    p.write_text("".join(out)); print(nn, "ok")
