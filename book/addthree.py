import re, sys
sys.path.insert(0,'.')
from three import T
for nn,(anchor,block) in T.items():
    p=f'pages/{nn}.md'; s=open(p).read()
    s=re.sub(r"\n<!--THREE-->\n.*?\n<!--/THREE-->\n", "\n", s, flags=re.S)
    L=s.split('\n'); idx=[i for i,l in enumerate(L) if anchor in l]
    assert len(idx)==1,(nn,len(idx),anchor)
    j=idx[0]
    while L[j].strip()!=':::': j+=1
    L[j+1:j+1]=['','<!--THREE-->',block,'<!--/THREE-->']
    open(p,'w').write('\n'.join(L)); print(nn,end=' ')
