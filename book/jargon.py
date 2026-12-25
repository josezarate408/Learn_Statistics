"""Spell out statistical symbols for beginners: (1) first use per page in prose, (2) R-output table rows, (3) a glossary card per chapter."""
import re, sys, pathlib
here = pathlib.Path(__file__).parent
# symbol regex (prose form) -> expansion appended on first use per page
EXP = [
 (r"\*t\*(?! \()(?!\()(?!,)", "*t*", "*t* (the t-test value)"),
 (r"(?<![\w(`])t = ", "t=", "t (the t-test value) = "),
 (r"\*F\*(?! \()(?!\()", "*F*", "*F* (the F-test value)"),
 (r"(?<![\w(`])F = ", "F=", "F (the F-test value) = "),
 (r"\*z\*(?! \()(?!\()", "*z*", "*z* (the z-score)"),
 (r"(?<![\w*])χ²(?! \()(?!\()(?!~)", "χ²", "χ² (chi-square)"),
 (r"(?<![\w`])df(?! \()(?![\w`])", "df", "df (degrees of freedom)"),
 (r"(?<![\w`])SE(?! \()(?![\w`])", "SE", "SE (standard error)"),
 (r"(?<![\w`%])CI(?! \()(?![\w`])", "CI", "CI (confidence interval)"),
 (r"(?<!Cohen.s )\*d\*(?! \()(?!\()(?! =)", "*d*", "*d* (Cohen's d, an effect size)"),
 (r"(?<![\w*])η²(?! \()(?!~)", "η²", "η² (eta squared, an effect size)"),
 (r"(?<![\w`])OR(?! \()(?![\w`])", "OR", "OR (odds ratio)"),
 (r"(?<![\w`])ICC(?! \()(?![\w`])", "ICC", "ICC (intraclass correlation)"),
 (r"\*p\*(?! \()(?!\()(?! [<=>])", "*p*", "*p* (the p-value)"),
 (r"\*r\*(?! \()(?!\()", "*r*", "*r* (the correlation)"),
]
ROWNAME = [  # R-output table rows: first cell starts with -> label for plain-English cell
 (r"^\|\s*t = ", "**t (the t-test value):** "), (r"^\|\s*F value", "**F (the F-test value):** "), (r"^\|\s*X-squared", "**X-squared (the chi-square value, χ²):** "),
 (r"^\|\s*df", "**df (degrees of freedom):** "), (r"^\|\s*(p-value|Pr\()", "**p-value:** "), (r"^\|\s*(95% CI|95 percent|2\.5%)", "**95% CI (confidence interval):** "),
 (r"^\|\s*cor = ", "**r (the correlation):** "), (r"^\|\s*W = ", "**W (the rank-test value):** "), (r"^\|\s*Std\. Error", "**Std. Error (standard error, SE):** "),
 (r"^\|\s*t value", "**t value (the t-test value):** "), (r"^\|\s*Df ", "**Df (degrees of freedom):** "),
]
GLOSS = {
 "t-test": ("t-test", "a test that compares means (one group vs a number, or two groups). It gives a *t* value and a p-value."),
 "*t*": ("*t* (t value)", "the number a t-test produces: the difference divided by its noise (standard error). The farther from 0 (in either direction), the stronger the evidence."),
 "*F*": ("*F* (F value)", "the number ANOVA and regression produce: spread between groups ÷ spread within groups. Near 1 = no difference."),
 "χ²": ("χ² (chi-square)", "the number a chi-square test produces for counts: how far the counts you saw are from the counts you'd expect."),
 "*z*": ("*z* (z-score)", "how many standard deviations (or standard errors) a value is from the mean or benchmark."),
 "df": ("df (degrees of freedom)", "roughly, how much independent information a test has; set by the sample size and the number of groups. You report it in APA."),
 "p-value": ("p-value (*p*)", "how often luck alone would give a result at least this big if nothing were going on. Small (below .05) = luck is a poor explanation."),
 "SE": ("SE (standard error)", "how much an estimate would wobble from sample to sample: the 'noise' in signal ÷ noise."),
 "CI": ("CI (confidence interval)", "a range of believable values for the true effect, usually 95%."),
 "*d*": ("*d* (Cohen's d)", "an effect size: the difference between two means in standard-deviation units. 0.2 small, 0.5 medium, 0.8 large."),
 "η²": ("η² (eta squared)", "an effect size: the share of all the spread that the groups explain."),
 "*r*": ("*r* (correlation)", "how strongly two numbers move together, from −1 to +1."),
 "R²": ("R² (R squared)", "the share of the outcome's spread that a regression model explains."),
 "OR": ("OR (odds ratio)", "what the odds get multiplied by: above 1 = more likely, below 1 = less likely."),
 "ICC": ("ICC (intraclass correlation)", "how alike people in the same group (school) are."),
 "α": ("α (alpha)", "the false-alarm rate you accept, usually 0.05 (or, in Chapter 21, a reliability index)."),
 "H₀": ("H₀ (null hypothesis)", "the 'nothing is going on' starting assumption a test tries to rule out."),
 "M / SD": ("*M* and *SD*", "APA's abbreviations for mean and standard deviation."),
 "b": ("*b* (coefficient)", "in regression, how much the prediction changes for 1 more unit of a predictor."),
}
DETECT = {"t-test": r"t-test", "*t*": r"\*t\*|\bt = ", "*F*": r"\*F\*|F value", "χ²": r"χ²|X-squared", "*z*": r"\*z\*|\bz = ", "df": r"\bdf\b|Df",
 "p-value": r"p-value|\*p\*", "SE": r"\bSE\b|Std\. Error", "CI": r"\bCI\b|confidence interval", "*d*": r"\*d\*|Cohen", "η²": r"η²", "*r*": r"\*r\*|correlation",
 "R²": r"R²", "OR": r"\bOR\b|odds ratio", "ICC": r"\bICC\b", "α": r"α", "H₀": r"H~0~|null hypothesis", "M / SD": r"\*M\* = |\*SD\* = ", "b": r"\*b\* = "}

def prose_lines(s):
    out = []; code = False
    for line in s.split("\n"):
        if line.startswith("```"): code = not code; out.append((line, False)); continue
        ok = not code and not line.startswith((">", "$$", "|", "::", "<svg", "<g ", "<text", "<rect", "<path", "<circle", "<defs", "<ellipse", "</")) and "{.rsays}" not in line and (not line.strip().startswith("<") or line.startswith("<details"))
        out.append((line, ok))
    return out

def expand_line(line, used):
    # protect inline code, inline math and links
    prot = []
    def keep(m): prot.append(m.group(0)); return f"\x00{len(prot)-1}\x00"
    t = re.sub(r"`[^`]*`|\$[^$]*\$|\[[^\]]*\]\([^)]*\)", keep, line)
    for rx, key, rep in EXP:
        if key in used: continue
        m = re.search(rx, t)
        if m:
            t = t[:m.start()] + rep + t[m.end():]; used.add(key)
    return re.sub(r"\x00(\d+)\x00", lambda m: prot[int(m.group(1))], t)

def process(text, gloss=True):
    lines = prose_lines(text); out = []; used = set(); skip = False; inapa = False
    for line, ok in lines:
        if line.startswith("## "): used = set(); skip = line.startswith("## Reading the output and writing it in APA 7")
        if line.startswith("::: {.box .apa}"): inapa = True
        elif inapa and line.strip() == ":::": inapa = False
        if skip or inapa: out.append(line); continue
        if ok and not line.startswith("#"): line = expand_line(line, used)
        if line.startswith("|") and line.count("|") >= 3:
            cells = line.split("|")
            for rx, lab in ROWNAME:
                word = re.sub(r"[*:]", "", lab).split("(")[0].strip().lower()
                if re.match(rx, line) and len(cells) >= 4 and "**" not in cells[2][:4] and not re.match(r"\W*" + re.escape(word.split()[0]) + r"\b", cells[2].strip().lower()) and not cells[2].strip().lower().startswith("degrees"):
                    cells[2] = " " + lab + cells[2].lstrip(); line = "|".join(cells); break
        out.append(line)
    return "\n".join(out)

def glossary(text):
    items = [GLOSS[k] for k, rx in DETECT.items() if re.search(rx, text)]
    if len(items) < 2: return None
    rows = "\n".join(f"| {a} | {b} |" for a, b in items)
    return "::: {.qkey}\n| Word or symbol | In plain words |\n|---|---|\n" + rows + "\n:::\n"

if __name__ == "__main__":
    for nn in sys.argv[1:]:
        p = here / "pages" / f"{nn}.md"; s = p.read_text()
        s = re.sub(r"\n::: \{\.qkey\}\n.*?\n:::\n", "\n", s, flags=re.S)
        s = process(s)
        g = glossary(s)
        if g:
            i = s.index("::: {.qprev}"); j = s.index("\n:::\n", i) + 5
            s = s[:j] + "\n" + g + s[j:]
        p.write_text(s); print(nn, "ok", "glossary" if g else "")
