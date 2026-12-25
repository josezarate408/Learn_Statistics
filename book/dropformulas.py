import re, pathlib
here = pathlib.Path(__file__).parent
ALL = {"03", "04", "06", "07"}
KEYS = {"01": [r"\bar{x} = \frac{\sum x}{n}$$", r"\text{rate}"], "02": [r"\text{estimate} = \text{truth}"], "08": [r"\binom{n}{k}"],
        "09": [r"n = \frac{z^2", r"\text{ CI} = [\,2.5", r"t^{*} = \texttt{qt"], "11": [r"\text{residual} ="], "16": [r"95\%\ \text{CI for } OR"],
        "19": [r"\theta^{*}_{(2.5\%)}", r"RMSE ="], "21": [r"\bar{Q} =", r"\alpha = \frac{k}{k - 1}"]}
rx = re.compile(r"\n?::: \{\.qformula\}\n.*?\n:::\n", re.S)
for nn in sorted(ALL | set(KEYS)):
    for p in [here / "pages" / f"{nn}.md", here / "inserts" / f"{nn}.py"]:
        if not p.exists(): continue
        s = p.read_text(); n0 = len(rx.findall(s))
        s = rx.sub(lambda m: "\n" if (nn in ALL or any(k in m.group(0) for k in KEYS.get(nn, []))) else m.group(0), s)
        p.write_text(s); print(p.name, n0, "->", len(rx.findall(s)))
