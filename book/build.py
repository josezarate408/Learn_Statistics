#!/usr/bin/env python3
"""Build the book: knit each chapter's .Rmd, convert to HTML, number sections and
figures, pre-render math, and wrap everything in the book layout.

Usage: python3 book/build.py            (all chapters that have a source)
       python3 book/build.py 5 8        (only these chapter numbers; index and search always rebuilt)
"""
import html, json, os, re, subprocess, sys, yaml

BOOK = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(BOOK)
SRC = os.path.join(BOOK, 'src')
OUT = os.path.join(ROOT, 'chapters')
TOC = yaml.safe_load(open(os.path.join(BOOK, 'toc.yml')))
CHS = [dict(c, part=p['name']) for p in TOC['parts'] for c in p['chapters']]
for c in CHS:
    c['file'] = f"{c['n']:02d}-{c['slug']}"
    c['src'] = os.path.join(SRC, c['file'] + '.Rmd')
    c['ready'] = os.path.exists(c['src'])
    c['href'] = f"chapters/{c['file']}.html"

KNIT_SETUP = r'''
library(knitr)
knit_hooks$set(
  source = function(x, options) { cls <- if (isTRUE(options$hide)) ".r .hidecode" else ".r"; paste0("\n\n```{", cls, "}\n", paste(x, collapse = "\n"), "\n```\n\n") },
  output = function(x, options) paste0("\n\n```{.output}\n", sub("\n+$", "", x), "\n```\n\n"),
  message = function(x, options) paste0("\n\n```{.output .msg}\n", sub("\n+$", "", x), "\n```\n\n"),
  warning = function(x, options) paste0("\n\n```{.output .warn}\n", sub("\n+$", "", x), "\n```\n\n"),
  error = function(x, options) paste0("\n\n```{.output .err}\n", sub("\n+$", "", x), "\n```\n\n"),
  plot = function(x, options) { cap <- if (is.null(options$fig.cap)) "" else options$fig.cap; paste0("\n\n![", cap, "](", x, ")\n\n") }
)
opts_chunk$set(comment = "", fig.width = 6.4, fig.height = 4, dpi = 144, fig.align = "center", R.options = list(width = 58), dev = "png")
'''


def knit(c):
    figdir = f"figures/ch{c['n']:02d}-"
    md = os.path.join(BOOK, '.cache', c['file'] + '.md')
    os.makedirs(os.path.dirname(md), exist_ok=True)
    for f in os.listdir(os.path.join(ROOT, 'figures')) if os.path.isdir(os.path.join(ROOT, 'figures')) else []:
        if f.startswith(f"ch{c['n']:02d}-"):
            os.remove(os.path.join(ROOT, 'figures', f))
    r = KNIT_SETUP + f'''
opts_knit$set(base.dir = "{ROOT}/", root.dir = "{ROOT}/data")
opts_chunk$set(fig.path = "{figdir}")
set.seed(2024)
knit("{c['src']}", output = "{md}", quiet = TRUE, envir = new.env())
'''
    p = subprocess.run(['Rscript', '-e', r], capture_output=True, text=True)
    if p.returncode:
        sys.exit(f"knit failed for {c['file']}:\n{p.stderr[-3000:]}")
    return open(md).read()


def pandoc(md):
    p = subprocess.run(['pandoc', '-f', 'markdown+raw_html+fenced_divs+tex_math_dollars+footnotes+pipe_tables', '-t', 'html5',
                        '--katex', '--highlight-style=pygments', '--wrap=none'], input=md, capture_output=True, text=True)
    if p.returncode:
        sys.exit(p.stderr)
    return p.stdout


def render_math(h):
    pat = re.compile(r'<span class="math (inline|display)">(?:\\[\(\[])?(.*?)(?:\\[\)\]])?</span>', re.S)
    items = [(html.unescape(m.group(2)), m.group(1) == 'display') for m in pat.finditer(h)]
    if not items:
        return h
    p = subprocess.run(['node', os.path.join(BOOK, 'katex_render.js')], input=json.dumps(items), capture_output=True, text=True, cwd=BOOK)
    if p.stderr:
        print(p.stderr, file=sys.stderr)
    out = iter(json.loads(p.stdout))
    return pat.sub(lambda m: next(out), h)


def slugify(t):
    return re.sub(r'[^a-z0-9]+', '-', re.sub(r'<[^>]+>', '', t).lower()).strip('-')


def postprocess(h, c):
    n = c['n']
    # hidden code cells -> collapsible
    h = re.sub(r'<div class="sourceCode" id="(cb\d+)"><pre\s+class="sourceCode r hidecode">(.*?)</pre></div>',
               r'<details class="cell-src"><summary>Show code</summary><div class="sourceCode" id="\1"><pre class="sourceCode r">\2</pre></div></details>', h, flags=re.S)
    h = h.replace('<pre class="output">', '<pre class="output" aria-label="R output">')
    # figures: number them, fix paths
    fig = [0]

    def fnum(m):
        fig[0] += 1
        return f'<figcaption><span class="fno">Figure {n}.{fig[0]}</span> '
    h = re.sub(r'<figcaption[^>]*>', fnum, h)
    h = h.replace('src="figures/', 'src="../figures/').replace('<img ', '<img loading="lazy" ')
    # section numbering and page contents
    sec = [0, 0]
    toc = []
    used = set()

    def head(m):
        lvl, attrs, inner = int(m.group(1)), m.group(2), m.group(3)
        unnum = 'unnumbered' in attrs
        idm = re.search(r'id="([^"]+)"', attrs)
        hid = idm.group(1) if idm else slugify(inner)
        while hid in used:
            hid += '-x'
        used.add(hid)
        if lvl == 2:
            if not unnum:
                sec[0] += 1; sec[1] = 0
            num = '' if unnum else f'{n}.{sec[0]}'
        else:
            if not unnum:
                sec[1] += 1
            num = '' if unnum else f'{n}.{sec[0]}.{sec[1]}'
        toc.append((lvl, hid, num, re.sub(r'<[^>]+>', '', inner)))
        no = f'<span class="secno">{num}</span> ' if num else ''
        return f'<h{lvl} id="{hid}">{no}{inner}<a class="hlink" href="#{hid}" aria-label="Link to this section">#</a></h{lvl}>'
    h = re.sub(r'<h([23])([^>]*)>(.*?)</h\1>', head, h, flags=re.S)
    return render_math(h), toc


def toc_html(toc):
    out, open3 = ['<ul>'], False
    for lvl, hid, num, t in toc:
        if lvl == 2:
            if open3:
                out.append('</ul></li>'); open3 = False
            elif len(out) > 1:
                out.append('</li>')
            out.append(f'<li><a href="#{hid}">{num + " " if num else ""}{html.escape(t)}</a>')
        else:
            if not open3:
                out.append('<ul>'); open3 = True
            out.append(f'<li><a href="#{hid}">{num} {html.escape(t)}</a></li>')
    out.append('</ul></li></ul>' if open3 else ('</li></ul>' if len(out) > 1 else '</ul>'))
    return ''.join(out)


def sidebar(cur, rel):
    s = [f'<a class="sb-home{" on" if cur is None else ""}" href="{rel}index.html">Welcome: how to use this book</a>']
    for p in TOC['parts']:
        s.append(f'<p class="sb-part">{html.escape(p["name"])}</p><ul>')
        for ch in p['chapters']:
            c = next(x for x in CHS if x['n'] == ch['n'])
            on = ' class="on"' if cur and cur['n'] == c['n'] else ''
            if c['ready']:
                s.append(f'<li{on}><a href="{rel}{c["href"]}"><span class="cn">{c["n"]}.</span> {html.escape(c["title"])}</a></li>')
            else:
                s.append(f'<li class="soon"><a href="{rel}lessons/{c["legacy"][0]}.html" title="Being rewritten; opens the older lesson"><span class="cn">{c["n"]}.</span> {html.escape(c["title"])} <em>soon</em></a></li>')
        s.append('</ul>')
    return ''.join(s)


ICON_SEARCH = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
ICON_MENU = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
ICON_THEME = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor"/></svg>'
ICON_GH = '<svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>'


def page(title, body, rel, cur=None, pagetoc='', prevnext=''):
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)} | {html.escape(TOC['title'])}</title>
<link rel="stylesheet" href="{rel}assets/katex/katex.min.css"><link rel="stylesheet" href="{rel}assets/book.css">
<script>try{{var t=localStorage.getItem('bk-theme');if(t)document.documentElement.dataset.theme=t;}}catch(e){{}}</script>
</head><body data-rel="{rel}"{f' data-ch="{cur["n"]}"' if cur else ''}>
<a class="skip" href="#main">Skip to main content</a>
<header class="topbar"><button class="tb" id="navbtn" aria-label="Table of contents" aria-expanded="false">{ICON_MENU}</button>
<a class="brand" href="{rel}index.html">{html.escape(TOC['title'])}</a>
<button class="tb" id="searchbtn" aria-label="Search the book">{ICON_SEARCH}</button>
<button class="tb" id="themebtn" aria-label="Switch light or dark theme">{ICON_THEME}</button>
<a class="tb" href="https://github.com/josezarate408/Learn_Statistics" aria-label="Book source on GitHub">{ICON_GH}</a></header>
<div class="layout">
<nav id="sidebar" aria-label="Book contents"><div class="sb-title">{html.escape(TOC['title'])}</div>{sidebar(cur, rel)}</nav>
<main id="main"><article class="page">{body}{prevnext}</article></main>
<aside id="pagetoc" aria-label="On this page">{f'<p class="pt-h">Contents</p>{pagetoc}' if pagetoc else ''}</aside>
</div>
<div id="scrim" hidden></div>
<div id="searchpanel" role="dialog" aria-label="Search" hidden><div class="sp-box"><input id="sq" type="search" placeholder="Search the book (e.g. standard deviation)" autocomplete="off"><button class="tb" id="spclose" aria-label="Close search">✕</button></div><div id="sres"></div></div>
<script src="{rel}assets/book.js" defer></script>
</body></html>
'''


def extras(c):
    """Quiz, memory checks and challenges: from book/src/<file>.extra.yml plus reused legacy items."""
    f = os.path.join(SRC, c['file'] + '.extra.yml')
    ex = yaml.safe_load(open(f)) if os.path.exists(f) else {}
    leg = {}
    want = set(re.findall(r'([0-9]+-[0-9]+-[a-z0-9-]+):', ' '.join(str(x) for x in (ex.get('quiz_from', []) + ex.get('challenges_from', [])))))
    if want:
        js = "const fs=require('fs');const out={};for(const f of %s){let L;global.Lesson=x=>L=x;global.window={};eval(fs.readFileSync('%s/legacy/'+f+'.js','utf8'));out[f]={quiz:L.quiz,ch:L.challenges||[]};}process.stdout.write(JSON.stringify(out));" % (json.dumps(sorted(want)), BOOK)
        leg = json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)

    def pick(spec, key):
        out = []
        for s in spec or []:
            lid, idx = s.split(':')
            items = leg[lid][key]
            out += items if idx.strip() == 'all' else [items[int(i)] for i in idx.split(',')]
        return out
    quiz = pick(ex.get('quiz_from'), 'quiz') + (ex.get('quiz') or [])
    chs = pick(ex.get('challenges_from'), 'ch') + (ex.get('challenges') or [])
    for ch in chs:
        ch.pop('who', None); ch.pop('mood', None)
    return quiz, ex.get('recall') or [], chs, ex.get('terms') or []


def end_matter(c, quiz, recall, chs, terms):
    h = []
    if terms:
        h.append('<h2 id="key-terms" class="unnumbered">Key terms</h2><dl class="terms">' + ''.join(f'<div><dt>{t}</dt><dd>{d}</dd></div>' for t, d in terms) + '</dl>')
    if recall:
        h.append('<h2 id="memory-check" class="unnumbered">Memory check</h2><p>Answer each question in your head (or out loud) <b>before</b> you tap it. Pulling an idea out of memory is what makes it stick; rereading feels productive but works far less well.</p>'
                 + ''.join(f'<details class="recall"><summary>{q}</summary><div>{a}</div></details>' for q, a in recall))
    if quiz:
        h.append('<h2 id="quiz" class="unnumbered">Test yourself</h2><div class="quiz" id="quizbox"></div><script type="application/json" id="quiz-data">' + json.dumps(quiz).replace('</', '<\\/') + '</script>')
    if chs:
        h.append('<h2 id="code-it" class="unnumbered">Code it yourself</h2><p>Now write some R. Fill in every <code>___</code>, tap <b>Run and check</b>, and read what R prints. R runs right here in your browser (the first run takes 10 to 30 seconds to start). Stuck? Take a hint or look at a solution, then try the next one on your own.</p><div id="challenges"></div><script type="application/json" id="ch-data">' + json.dumps(chs).replace('</', '<\\/') + '</script>')
    return ''.join(h)


def h2_from(raw, tag):
    return re.sub(r'<h2 id="([^"]+)" class="unnumbered">(.*?)</h2>', lambda m: f'<h2 id="{m.group(1)}">{m.group(2)}<a class="hlink" href="#{m.group(1)}" aria-label="Link to this section">#</a></h2>', raw)


def build_chapter(c, search):
    md = knit(c)
    body, toc = postprocess(pandoc(md), c)
    quiz, recall, chs, terms = extras(c)
    em = end_matter(c, quiz, recall, chs, terms)
    for hid, t in re.findall(r'<h2 id="([^"]+)" class="unnumbered">(.*?)</h2>', em):
        toc.append((2, hid, '', t))
    em = h2_from(em, 'h2')
    ready = [x for x in CHS if x['ready']]
    i = ready.index(c)
    prv = ready[i - 1] if i else None
    nxt = ready[i + 1] if i + 1 < len(ready) else None
    pn = '<nav class="prevnext">' + (f'<a class="pv" href="../{prv["href"]}"><small>Previous</small>{prv["n"]}. {html.escape(prv["title"])}</a>' if prv else '<span></span>') + (f'<a class="nx" href="../{nxt["href"]}"><small>Next</small>{nxt["n"]}. {html.escape(nxt["title"])}</a>' if nxt else '<span></span>') + '</nav>'
    head = f'<p class="kicker">{html.escape(c["part"])}</p><h1><span class="secno">{c["n"]}</span> {html.escape(c["title"])}</h1>'
    mobile_toc = f'<details class="mtoc"><summary>On this page</summary>{toc_html(toc)}</details>'
    full = head + mobile_toc + body + em
    open(os.path.join(OUT, c['file'] + '.html'), 'w').write(page(f'{c["n"]}. {c["title"]}', full, '../', c, toc_html(toc), pn))
    # search entries, one per numbered section
    parts = re.split(r'(<h[23] id="[^"]+">)', body)
    title, hid = c['title'], ''
    for k in range(1, len(parts), 2):
        hid = re.search(r'id="([^"]+)"', parts[k]).group(1)
        seg = parts[k + 1]
        ht = re.sub(r'<[^>]+>', '', seg.split('</h')[0]).replace('#', '').strip()
        tx = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(span class="katex|pre).*?</(span|pre)>', ' ', seg, flags=re.S)))).strip()
        search.append({'t': ht, 'c': f'{c["n"]}. {title}', 'u': f'{c["href"]}#{hid}', 'x': tx[:1500]})
    print('built', c['file'], len(toc), 'sections')


def build_index():
    cards = []
    for p in TOC['parts']:
        rows = []
        for ch in p['chapters']:
            c = next(x for x in CHS if x['n'] == ch['n'])
            if c['ready']:
                rows.append(f'<li><a href="{c["href"]}"><span class="cn">{c["n"]}.</span> {html.escape(c["title"])}</a><span class="prog" data-ch="{c["n"]}"></span></li>')
            else:
                rows.append(f'<li class="soon"><a href="lessons/{c["legacy"][0]}.html"><span class="cn">{c["n"]}.</span> {html.escape(c["title"])} <em>being rewritten, opens the older lesson</em></a></li>')
        cards.append(f'<h3>{html.escape(p["name"])}</h3><ul class="toclist">{"".join(rows)}</ul>')
    body = f'''<h1>{html.escape(TOC['title'])}</h1><p class="lead">{html.escape(TOC['subtitle'])}</p>
<p>This book starts from zero. You don't need any math beyond adding, multiplying and dividing, and you don't need to have used R before. Every idea is explained in plain English first, then with a small example you could work out on paper, then with the formula, and finally with R code you can copy and run.</p>
<h2 id="how-to-use">How to use this book</h2>
<ul class="howto"><li><b>Read a section, then stop at each <span class="chip check">Quick check</span>.</b> Try to answer before you open it.</li>
<li><b>Look for the boxes.</b> <span class="chip plain">In plain English</span> boxes translate formulas into words, <span class="chip mistake">Watch out</span> boxes flag common mistakes, and <span class="chip remember">Remember</span> boxes hold the one idea to keep.</li>
<li><b>Run the code.</b> Every code cell shows its real output underneath. Copy it into RStudio and change a number to see what happens.</li>
<li><b>Finish each chapter with the Memory check, the quiz and Code it yourself.</b> Come back to the Memory check a few days later; remembering after a gap is what makes ideas last.</li></ul>
<p>The examples mix everyday life (sleep, sports, money, phones) with school (grades, attendance, test scores) and a practice dataset from a made-up school mental health study, the <a href="case-study.html">CRMHL survey</a>, which you can download and use in RStudio.</p>
<h2 id="contents">Contents</h2>{''.join(cards)}'''
    open(os.path.join(ROOT, 'index.html'), 'w').write(page('Welcome', body, '', None))


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    only = {int(a) for a in sys.argv[1:]}
    sp = os.path.join(ROOT, 'search.json')
    search = [e for e in (json.load(open(sp)) if os.path.exists(sp) else []) if only and int(e['c'].split('.')[0]) not in only]
    for c in CHS:
        if c['ready'] and (not only or c['n'] in only):
            build_chapter(c, search)
    search.sort(key=lambda e: int(e['c'].split('.')[0]))
    json.dump(search, open(sp, 'w'))
    build_index()
    print('index and search rebuilt;', len(search), 'search entries')
