import re,glob,yaml,sys
from glossary import G
from jargon import prose_lines
TOC=yaml.safe_load(open('toc.yml'))
order=[str(c.get('id') or f"{int(c['n']):02d}") for p in TOC['parts'] for c in p['chapters']]
def prose(cid):
    t=open(glob.glob(f'src/{cid}-*.Rmd')[0]).read()
    t=re.sub(r'`r [^`]*`','N',t)
    return '\n'.join(l for l,ok in prose_lines(t) if ok and not l.startswith('```'))
P={c:prose(c) for c in order}
def explained(after):
    a=after[:140]
    return bool(re.match(r'\*{0,2}\s*\(|\*{0,2}:|\*{0,2},? (is|are|means|measures|tells|shows|asks|compares|gives|=|—)|\*{0,2} —',a))
rows=[]
for pat,name,d in G:
    rx=re.compile(r'(?<![\w-])(?:'+pat+r')(?![\w])',re.I if not re.search('[A-Z]{2}',pat) else 0)
    for c in order:
        m=rx.search(P[c])
        if m:
            t=P[c]; s=t[max(0,m.start()-70):m.start()].replace('\n',' '); a=t[m.end():m.end()+110].replace('\n',' ')
            rows.append((order.index(c),c,name,explained(t[m.end():]),s,m.group(0),a)); break
    else: rows.append((99,'--',name,False,'','',''))
rows.sort()
for i,c,n,e,s,g,a in rows:
    if '-a' in sys.argv or not e: print(f"{c} | {n} | …{s}[[{g}]]{a}")
