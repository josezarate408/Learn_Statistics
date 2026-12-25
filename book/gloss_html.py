"""Wrap the first use of each glossary term in a chapter's HTML in a tap-to-define pop-up."""
import re, html
from glossary import G
SKIP = {'pre', 'code', 'h1', 'h2', 'h3', 'h4', 'a', 'script', 'style', 'summary', 'svg', 'dt', 'button', 'figcaption', 'table', 'strong'}
VOID = {'img', 'br', 'hr', 'input', 'meta', 'link', 'source', 'col', 'wbr'}
TERMS = []
for p, n, d in G:
    p2 = p.replace("'", "[’']")
    TERMS.append((re.compile(r'(?<![\w-])(?:' + p2 + r')(?![\w])', 0 if re.search('[A-Z]{2}', p) else re.I), n, d))
NAMES = {n: i for i, (_, n, _) in enumerate(TERMS)}

def wrap(h):
    parts = re.split(r'(<[^>]+>)', h)
    stack = []; used = set(); out = []
    for tok in parts:
        if tok.startswith('<'):
            m = re.match(r'<(/?)([a-zA-Z0-9]+)', tok)
            if m:
                name = m.group(2).lower()
                if m.group(1):
                    while stack:
                        top = stack.pop()
                        if top[0] == name or (top[0] == 'qwords' and name == 'div'): break
                elif name not in VOID and not tok.endswith('/>'):
                    skip = name in SKIP or (name == 'span' and 'math' in tok) or 'qwords' in tok or 'katex' in tok or 'gl"' in tok
                    stack.append(('qwords' if 'qwords' in tok else name, skip))
            out.append(tok); continue
        if any(s for _, s in stack) or not tok.strip():
            if any(n == 'qwords' for n, _ in stack):
                nm = tok.strip().rstrip(':')
                if nm in NAMES: used.add(NAMES[nm])
            out.append(tok); continue
        res = []; pos = 0; text = tok
        while True:
            best = None
            for i, (rx, n, d) in enumerate(TERMS):
                if i in used: continue
                m = rx.search(text, pos)
                if m and (best is None or m.start() < best[1].start() or (m.start() == best[1].start() and m.end() > best[1].end())):
                    best = (i, m)
            if not best: break
            i, m = best; used.add(i)
            _, n, d = TERMS[i]
            res.append(text[pos:m.start()])
            res.append(f'<span class="gl" tabindex="0" role="button" data-t="{html.escape(n)}" data-d="{html.escape(d)}">{m.group(0)}</span>')
            pos = m.end()
        res.append(text[pos:]); out.append(''.join(res))
    return ''.join(out)
