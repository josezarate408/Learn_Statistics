"""python3 assemble.py 10 -> src/NN-*.Rmd = pages/NN.md + original APA section + original Summary (from src_before_pages)."""
import sys, glob, re, pathlib
here = pathlib.Path(__file__).parent
for nn in sys.argv[1:]:
    orig = pathlib.Path(glob.glob(str(here / "src_before_pages" / f"{nn}-*.Rmd"))[0])
    s = orig.read_text()
    body = (here / "pages" / f"{nn}.md").read_text().rstrip() + "\n\n"
    m = re.search(r"^## Reading the output and writing it in APA 7\n.*?(?=^## Summary)", s, flags=re.S | re.M)
    apa = m.group(0) if m else ""
    summ = s[s.index("\n## Summary") + 1:] if "\n## Summary" in s else ""
    if "%%NOAPA%%" in body: apa = ""; body = body.replace("%%NOAPA%%", "")
    if "## Summary" in body: summ = ""
    (here / "src" / orig.name).write_text(body + apa + summ)
    print(nn, "ok", "apa" if apa else "no-apa")
