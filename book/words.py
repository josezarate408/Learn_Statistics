"""Insert a 'New words on this page' box where each glossary term is first really used in the book.
Run after compose.py (idempotent). Ignores page bridges, quick checks, optional 'go deeper' boxes,
chapter summaries and references when deciding where a word is first used."""
import re, glob, yaml
from glossary import G

TOC = yaml.safe_load(open('toc.yml'))
ORDER = [str(c.get('id') or f"{int(c['n']):02d}") for p in TOC['parts'] for c in p['chapters']]
BOX = re.compile(r'::: \{\.qwords\}\n.*?\n:::\n\n', re.S)
SKIPDIV = re.compile(r'::: \{\.(?:qnext|qprev|qrefs|qback|qsolved|qkey)\}\n.*?\n:::', re.S)
DETAILS = re.compile(r'<details.*?</details>', re.S)
CODE = re.compile(r'```.*?```', re.S)
INLINE = re.compile(r'`r [^`]*`')
ONEBREATH = re.compile(r'::: \{\.qnote\}\n\*\*The whole chapter in one breath.*?\n:::', re.S)
RX = [(re.compile(r'(?<![\w-])(?:' + p + r')(?![\w])', 0 if re.search('[A-Z]{2}', p) else re.I), n, d) for p, n, d in G]

def clean(t):
    for rx in (CODE, DETAILS, SKIPDIV, ONEBREATH):
        t = rx.sub(' ', t)
    t = INLINE.sub('N', t)
    t = re.sub(r'(?m)^##+ (?:Summary|Key terms|Do it in R|Reading the output).*', ' ', t)
    return t

def segments(t):
    """Split a chapter into [preamble, page1, page2, ..., tail]; return list of (start, end)."""
    idx = [m.start() for m in re.finditer(r'(?m)^## Page \d+:', t)]
    if not idx: return [(0, len(t))]
    tail = re.search(r'(?m)^## (?!Page)', t[idx[-1]:])
    end_pages = idx[-1] + tail.start() if tail else len(t)
    segs = [(0, idx[0])] + [(a, b) for a, b in zip(idx, idx[1:] + [end_pages])]
    if end_pages < len(t): segs.append((end_pages, len(t)))
    return segs

def run():
    files = {c: glob.glob(f'src/{c}-*.Rmd')[0] for c in ORDER if glob.glob(f'src/{c}-*.Rmd')}
    texts = {c: BOX.sub('', open(f).read()) for c, f in files.items()}
    seen = set(); plan = {}
    for c in ORDER:
        if c not in texts: continue
        t = texts[c]
        segs = segments(t)
        for si, (a, b) in enumerate(segs):
            if si == len(segs) - 1 and len(segs) > 2 and not t[a:].startswith('## Page'):
                continue                       # R walkthrough / summary sections at the end
            seg = clean(t[a:b]); new = []
            for rx, n, d in RX:
                if n in seen: continue
                if rx.search(seg): seen.add(n); new.append((n, d))
            if new: plan[(c, si)] = new
    for c, t in texts.items():
        segs = segments(t); out = []; last = 0
        for si, (a, b) in enumerate(segs):
            words = plan.get((c, si))
            if not words: continue
            box = '::: {.qwords}\n**New words on this page**\n\n' + '\n'.join(f'- **{n}:** {d}' for n, d in words) + '\n:::\n\n'
            if si == 0 and len(segs) > 1:      # chapter opening: box just before Page 1
                pos = b
            else:                              # after the page heading line
                pos = t.index('\n', a) + 1
                if t[pos:pos + 1] == '\n': pos += 1
            out.append(t[last:pos]); out.append(box); last = pos
        out.append(t[last:])
        open(files[c], 'w').write(''.join(out))
    return len(seen)

if __name__ == '__main__':
    print(run(), 'words placed')
