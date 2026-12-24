"""Put apa/plain_NN.md into apa/NN.md (before ### Sources), replacing an older copy, then re-run addapa."""
import sys, re, pathlib, subprocess
here = pathlib.Path(__file__).parent
for nn in sys.argv[1:]:
    a = here / "apa" / f"{nn}.md"; p = (here / "apa" / f"plain_{nn}.md").read_text().strip() + "\n\n"
    s = a.read_text()
    s = re.sub(r"### What the numbers mean in plain words\n.*?(?=### Sources for this section)", "", s, flags=re.S)
    s = s.replace("### Sources for this section", p + "### Sources for this section", 1)
    a.write_text(s)
    subprocess.run(["python3", str(here / "addapa.py"), nn], check=True)
