"""Compose new chapter sources (src/<id>-<slug>.Rmd) from old chapters (src_v1) and new pages (newpages/)."""
import re, json, os, glob, sys, yaml, os
from xref import renum, remap_v1, NEXT, QPREV
from bridges import B as BRIDGES
from patches import WRONG, PATCH
from plainformulas import PLAIN
from rcalc import RCALC, Y as RCALC_LEAD
from prosify import prosify
from captions import CAP
from databox import databox
from titles import TITLES
from patches import TIP
from plan import PLAN
TOC = yaml.safe_load(open('toc.yml'))
CH = {str(c.get('id') or f"{int(c['n']):02d}"): c for p in TOC['parts'] for c in p['chapters']}

def parse(old):
    s = open(glob.glob(f'src_v1/{old}-*.Rmd')[0]).read()
    m = re.search(r'```\{r setup[^\n]*\n(.*?)\n```\n', s, re.S)
    setup = m.group(1) if m else ''
    rest = s[m.end():] if m else s
    i = rest.find('\n## ')
    pre, body = rest[:i], rest[i + 1:]
    secs = re.split(r'(?m)^(?=## )', body)
    pages, other = {}, []
    for sec in secs:
        if not sec.strip(): continue
        h = sec.split('\n', 1)[0]
        mm = re.match(r'## Page (\d+): ?(.*)', h)
        if mm: pages[int(mm.group(1))] = (mm.group(2), sec.split('\n', 1)[1])
        else: other.append((h[3:].strip(), sec))
    return dict(setup=setup, pre=pre, pages=pages, other=other)

CACHE = {}
def get(o):
    if o not in CACHE: CACHE[o] = parse(o)
    return CACHE[o]

def relabel(text, o):
    # make chunk labels unique per source: ```{r label, ...}  -> ```{r o12_label, ...}
    def f(m):
        lab = m.group(1)
        return m.group(0) if lab in ('setup',) else m.group(0).replace(lab, f'o{o}_{lab}', 1)
    return re.sub(r'```\{r ([A-Za-z][\w.-]*)(?=[,}])', f, text)

def pointer(m):
    blk = m.group(0)
    names = [n.split(':')[0].strip() for n in re.findall(r'\[(.*?)\]\{\.qa-t\}', blk)]
    names = [n for n in names if not n.lower().startswith('not needed')]
    lst = '; '.join(n[0].lower() + n[1:] if not n.startswith(('L ', 'N ', 'E ')) else n for n in names)
    return ('::: {.qnote}\n**Assumptions to check:** ' + lst + '. How to check each one, and what to do if one fails: '
            '[Chapter 10, Exploring assumptions](10-assumptions.html).\n:::')

def strip_assume(t):
    return re.sub(r'<!--ASSUME-->\n.*?\n<!--/ASSUME-->', pointer, t, flags=re.S)

ORDER = [k for p in TOC['parts'] for k in [str(c.get('id') or f"{int(c['n']):02d}") for c in p['chapters']]]
QN = re.compile(r'(::: \{\.qnext\}\n)(.*?)(\n:::)', re.S)

def item_title(it):
    if it is None: return None
    if it[0] == 'new':
        t = open(f'newpages/{it[1]}.md').read()
        return t.split('\n', 1)[0][len('## Page:'):].strip() if t.startswith('## Page:') else None
    if it[0] == 'page':
        return it[3] if len(it) > 3 else get(it[1])['pages'][it[2]][0]
    return None

LASTPAGE = [None]

def fix_bridge(body, it, nxt):
    o, k = it[1], it[2]; pages = get(o)['pages']
    natural = (nxt is not None and nxt[0] == 'page' and nxt[1] == o and nxt[2] == k + 1) or \
              (k == max(pages) and (nxt is None or (nxt[0] == 'sec' and nxt[1] == o)))
    if natural:
        if nxt is not None and nxt[0] == 'page' and nxt is not LASTPAGE[0]:
            body = re.sub(r'(::: \{\.qnext\}\n)Last page:', r'\1Next:', body)
        return body
    t = item_title(nxt)
    if t:
        w = t.split()[0]
        t = t if (len(w) > 1 and w.isupper()) else t[0].lower() + t[1:]
        rep = f'Next: {t}' + ('' if t[-1] in '?!.' else '.')
    else:
        rep = 'Last page. Next: putting it all together.'
    return QN.sub(lambda m: m.group(1) + rep + m.group(3), body)

def retitle(cid, body):
    for n, t in TITLES.get(cid, {}).items():
        body, k = re.subn(r'(?m)^## Page %d: .*$' % n, '## Page %d: %s' % (n, t), body)
        assert k == 1, (cid, n)
    return body

def chapter_end(cid):
    i = ORDER.index(cid)
    if i + 1 >= len(ORDER): return ''
    n = ORDER[i + 1]; c = CH[n]; num = c.get('n')
    return (f'\n\n::: {{.qnext}}\n**Next chapter:** Chapter {num} shows how to {NEXT[cid]}.\n\n'
            f'[Go to Chapter {num} →]({n}-{c["slug"]}.html)\n:::\n')

def apply_bridges(body, cid):
    want = BRIDGES.get(cid, {})
    if not want: return body
    parts = re.split(r'(?m)^(?=## )', body)
    for i, s in enumerate(parts):
        m = re.match(r'## Page \d+: (.*)', s)
        if not m or m.group(1).strip() not in want: continue
        text = want[m.group(1).strip()]
        if '{.qnext}' in s:
            idx = [x for x in re.finditer(r'(::: \{\.qnext\}\n)(.*?)(\n:::)', s, re.S)][-1]
            s = s[:idx.start()] + idx.group(1) + text + idx.group(3) + s[idx.end():]
        else:
            blk = '::: {.qnext}\n' + text + '\n:::\n'
            closes = [x.start() for x in re.finditer(r'(?m)^::::\s*$', s)]
            if closes: s = s[:closes[-1]] + blk + s[closes[-1]:]
            else: s = s.rstrip('\n') + '\n\n' + blk + '\n'
        parts[i] = s
    return ''.join(parts)

def compose(cid):
    c = CH[cid]; out = []; page = 0; cur = None; first_setup = None
    plan = PLAN[cid]
    LASTPAGE[0] = next((it for it in reversed(plan) if it[0] == 'page' or (it[0] == 'new' and item_title(it))), None)
    for idx, item in enumerate(plan):
        nxt = plan[idx + 1] if idx + 1 < len(plan) else None
        kind = item[0]
        if kind == 'new':
            t = open(f'newpages/{item[1]}.md').read().rstrip() + '\n\n'
            if t.startswith('## Page:'):
                page += 1; t = t.replace('## Page:', f'## Page {page}:', 1)
            out.append(t); continue
        o = item[1]; d = get(o)
        inject = ''
        if cur != o:
            if first_setup is None:
                first_setup = d['setup']
            else:
                inject = f'```{{r o{o}-setup-{len(out)}, include=FALSE}}\n{d["setup"]}\n```\n\n'
            cur = o
        if kind == 'pre':
            out.append(inject + remap_v1(relabel(d['pre'].strip('\n'), o)) + '\n\n')
        elif kind == 'page':
            title, body = d['pages'][item[2]]
            if len(item) > 3: title = item[3]
            page += 1
            body = fix_bridge(body, item, nxt)
            out.append(f'## Page {page}: {title}\n' + (('\n' + inject) if inject else '') + remap_v1(relabel(body, o)))
        elif kind == 'sec':
            for h, sec in d['other']:
                if h.startswith(item[2]):
                    if inject:
                        sec = sec.replace('\n', '\n\n' + inject, 1)
                    out.append(remap_v1(relabel(sec, o)))
    setup = first_setup if first_setup is not None else 'source("../book/src/_illus.R")'
    body = re.sub(r'::: \{\.qnext\}\nNext chapter:.*?\n:::\n', '', ''.join(out), flags=re.S)
    body = prosify(body)
    def addcap(m):
        lab, rest = m.group(1), m.group(2)
        if lab in CAP and 'fig.cap' not in rest:
            return '```{r ' + lab + rest + ', fig.cap="' + CAP[lab].replace('"', "'") + '"}'
        return m.group(0)
    body = re.sub(r'```\{r ([A-Za-z0-9_.-]+)([^}]*)\}', addcap, body)
    body = apply_bridges(body, cid)
    for a, b in PATCH.get(cid, []):
        assert body.count(a) == 1, (cid, a[:50]); body = body.replace(a, b)
    def addplain(m):
        blk = m.group(0)
        if re.search(r'(?i)in plain english', blk) or 'Does R calculate' in blk: return blk
        for key, txt in PLAIN:
            if key in blk:
                blk = blk[:-3] + '\n**In plain English:** ' + txt + '\n:::'
                break
        for key, txt in RCALC:
            if key in blk:
                blk = blk[:-3] + '\n' + RCALC_LEAD + txt + '\n:::'
                break
        return blk
    body = re.sub(r'::: \{\.qformula\}\n.*?\n:::', addplain, body, flags=re.S)
    CONVO = {'01'}   # chapters rewritten as conversations: no extra boxes
    if cid in TIP and cid not in CONVO:
        pages = [m.start() for m in re.finditer(r'(?m)^## Page \d+:', body)]
        if len(pages) >= 2:
            k = pages[len(pages) // 2]
            body = body[:k].rstrip('\n') + '\n\n::: {.qtip}\n**Tip:** ' + TIP[cid] + '\n:::\n\n' + body[k:]
    if cid in WRONG and cid not in CONVO:
        box = '::: {.qwrong}\n**What could go wrong?** ' + WRONG[cid] + '\n:::\n\n'
        pages = [m.start() for m in re.finditer(r'(?m)^## Page \d+:', body)]
        tail = re.search(r'(?m)^## (?!Page)', body[pages[-1]:]) if pages else None
        pos = pages[-1] + tail.start() if tail else len(body)
        body = body[:pos].rstrip('\n') + '\n\n' + box + body[pos:]
    body = databox(cid, body) if cid not in CONVO else body
    if cid in CONVO:
        _m = re.search(r'(?m)^## Page', body)
        if _m:
            head = re.sub(r'::: \{\.(qnote|qproblem|qroad|qdata)\}\n.*?\n:::\n*', '', body[:_m.start()], flags=re.S)
            body = head + body[_m.start():]
    _rm = json.load(open('roadmaps.json')).get(cid) if os.path.exists('roadmaps.json') else None
    if _rm:
        _m = re.search(r'(?m)^## ', body)
        if _m: body = body[:_m.start()] + _rm + '\n' + body[_m.start():]
    body = re.sub(r'\*\*Checking it in R:\*\* ?', '**Does R calculate this for you? Yes.** In real work you skip all the steps above: one line of R does every one of them. We worked through them by hand once so you know what R is doing. Here is that line, and it gives the same answer. ', body)
    if cid in QPREV:
        body = re.sub(r'(::: \{\.qprev\}\n).*?(\n:::)', lambda m: m.group(1) + QPREV[cid] + m.group(2), body, count=1, flags=re.S)
    txt = f'```{{r setup, include=FALSE}}\n{setup}\n```\n' + renum(retitle(cid, strip_assume(body))).rstrip() + chapter_end(cid)
    open(f"src/{cid}-{c['slug']}.Rmd", 'w').write(txt)
    return page

if __name__ == '__main__':
    ids = sys.argv[1:] or list(PLAN)
    for cid in ids:
        try: print(cid, compose(cid), 'pages')
        except FileNotFoundError as e: print(cid, 'MISSING', e.filename)
