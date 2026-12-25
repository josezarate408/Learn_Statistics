"""python3 addcards.py 10 -> inserts blocks from inserts/NN.py (A = [(anchor, block)]) into pages/NN.md,
after the ::: that closes the block containing the anchor. Idempotent: skips blocks already present (by first line)."""
import sys, pathlib, importlib.util
here = pathlib.Path(__file__).parent
for nn in sys.argv[1:]:
    p = here / "pages" / f"{nn}.md"; L = p.read_text().split("\n")
    spec = importlib.util.spec_from_file_location("ins", here / "inserts" / f"{nn}.py"); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    text = "\n".join(L); n = 0
    for anchor, block in m.A:
        block = block.strip()
        key = block.split("\n")[1] if "\n" in block else block
        if key in text: continue
        L = text.split("\n")
        idx = [i for i, l in enumerate(L) if anchor in l]
        if len(idx) != 1: sys.exit(f"{nn}: anchor {anchor!r} found {len(idx)} times")
        j = idx[0]
        while L[j].strip() != ":::": j += 1
        L[j + 1:j + 1] = ["", block]
        text = "\n".join(L); n += 1
    p.write_text(text); print(nn, n, "cards added")
