"""Insert apa/NN.md into chapter NN before '## Summary', replacing an existing '## Report...' section if present."""
import glob, re, sys, pathlib
here = pathlib.Path(__file__).parent
nn = sys.argv[1]
src = pathlib.Path(glob.glob(str(here / "src" / f"{nn}-*.Rmd"))[0])
s = src.read_text()
block = (here / "apa" / f"{nn}.md").read_text().strip() + "\n\n"
HELP = """```{r apa-helpers, include=FALSE}
f  <- function(x, k = 2) gsub("-", "\u2212", formatC(x, format = "f", digits = k))
nz <- function(x, k = 2) sub("^(\u2212?)0\\\\.", "\\\\1.", f(x, k))
pv <- function(p) if (p < .001) "< .001" else paste("=", nz(p, 3))
```"""
block = block.replace("{{HELPERS}}", HELP)
if "## Reading the output and writing it in APA 7" in s:
    prev = re.search(r"## Reading the output and writing it in APA 7\n.*?(?=^## Summary)", s, flags=re.S | re.M).group(0)
    pm = re.search(r"### Practice\n.*?(?=### Sources for this section)", prev, flags=re.S)
    if pm:
        block = block.replace("### Sources for this section", pm.group(0) + "### Sources for this section", 1)
    s = re.sub(r"## Reading the output and writing it in APA 7\n.*?(?=^## Summary)", "", s, flags=re.S | re.M)
m = re.search(r"^## Report[^\n]*\n.*?(?=^## Summary)", s, flags=re.S | re.M)
if m and "--keep-report" not in sys.argv:
    old = m.group(0)
    wk = re.findall(r"::: \{\.box \.worked\}\n.*?\n:::\n", old, flags=re.S)
    if wk:
        practice = "### Practice\n\n" + "\n".join(wk) + "\n"
        block = block.replace("### Sources for this section", practice + "### Sources for this section", 1)
    s = s[:m.start()] + block + s[m.end():]
else:
    i = s.index("\n## Summary")
    s = s[:i + 1] + block + s[i + 1:]
src.write_text(s)
print(nn, "APA section inserted", "(replaced Reporting)" if m else "")
