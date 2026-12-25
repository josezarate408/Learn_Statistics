import re, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from story import S
here = pathlib.Path(__file__).parent
for nn, (prob, backs, solved) in S.items():
    p = here / "pages" / f"{nn}.md"; s = p.read_text()
    s = re.sub(r"\n::: \{\.(qproblem|qback|qsolved)\}\n.*?\n:::\n", "\n", s, flags=re.S)
    anchor = "::: {.qkey}" if "::: {.qkey}" in s else "::: {.qprev}"
    i = s.index(anchor); j = s.index("\n:::\n", i) + 5
    s = s[:j] + "\n::: {.qproblem}\n" + prob + "\n:::\n" + s[j:]
    pages = [m.start() for m in re.finditer(r"^## Page \d+", s, flags=re.M)]
    if len(pages) != len(backs) + 1: sys.exit(f"{nn}: {len(pages)} pages, {len(backs)} backs")
    out = []; last = 0
    for k, start in enumerate(pages):
        q = s.index("::: {.qnext}", start)
        out.append(s[last:q]); last = q
        if k < len(backs): out.append("::: {.qback}\n" + backs[k] + "\n:::\n\n")
        else: out.append("::: {.qsolved}\n" + solved + "\n:::\n\n")
    out.append(s[last:]); p.write_text("".join(out)); print(nn, "ok")
