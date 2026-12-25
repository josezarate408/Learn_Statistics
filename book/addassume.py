import re, sys
sys.path.insert(0,'.')
from assume import W
for nn, items in W.items():
    p=f'pages/{nn}.md'; s=open(p).read()
    s=re.sub(r"\n<!--ASSUME-->\n.*?\n<!--/ASSUME-->\n", "\n", s, flags=re.S)
    for mode, anchor, block in items:
        blk="<!--ASSUME-->\n"+block+"\n<!--/ASSUME-->"
        L=s.split('\n')
        if mode=="after":
            idx=[i for i,l in enumerate(L) if anchor in l]
            assert len(idx)==1,(nn,anchor,len(idx))
            j=idx[0]
            while L[j].strip()!=':::': j+=1
            L[j+1:j+1]=['',blk]
        else:
            h=[i for i,l in enumerate(L) if l.startswith('## ') and anchor in l]
            assert len(h)==1,(nn,anchor)
            a=h[0]
            while L[a].strip()!=':::: {.qpage}': a+=1
            b=a+1
            while L[b].strip() not in ('::: {.qsolved}','::: {.qback}'):
                assert not L[b].startswith('## '),(nn,'no end'); b+=1
            L[a+1:b]=[blk,'','']
        s='\n'.join(L)
    open(p,'w').write(s); print(nn, s.count('{.qassume}'), end='; ')
