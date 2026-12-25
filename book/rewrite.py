# Apply prose rewrites to qstep blocks by index; keeps code chunks and SVGs in place.
import sys, importlib.util
def segs(lines):
    out=[]; i=0
    while i<len(lines):
        l=lines[i]
        if l.startswith('```') or l.startswith('<svg'):
            end='```' if l.startswith('```') else '</svg'
            j=i+1
            while not lines[j].startswith(end): j+=1
            out.append(('m',lines[i:j+1])); i=j+1
        else:
            if out and out[-1][0]=='p': out[-1][1].append(l)
            else: out.append(('p',[l]))
            i+=1
    return out
for n in sys.argv[1:]:
    spec=importlib.util.spec_from_file_location('r',f'rw/{n}.py'); m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    p=f'pages/{n}.md'; L=open(p).read().split('\n'); out=[]; i=0; k=0
    while i<len(L):
        out.append(L[i])
        if L[i].strip()=='::: {.qstep}':
            j=i+1
            while L[j].strip()!=':::': j+=1
            body=L[i+1:j]; k+=1
            if k in m.R:
                new=m.R[k]; pre,post=(new,None) if isinstance(new,str) else new
                S=segs(body); media=[x for x in S if x[0]=='m']
                nb=[]
                if not media: nb=pre.split('\n')
                else:
                    lead=S[0][1] if S[0][0]=='p' else []
                    trail=S[-1][1] if S[-1][0]=='p' and len(S)>1 else []
                    if isinstance(new,str): nb+=pre.split('\n')+['']
                    else: nb+=(lead if pre is None else pre.split('\n')+[''])
                    for t,ls in S:
                        if t=='m': nb+=ls+['']
                    if not isinstance(new,str): nb+=(trail if post is None else post.split('\n'))
                body=nb
            out+=body; out.append(L[j]); i=j
        i+=1
    open(p,'w').write('\n'.join(out)); print(n,k,len(m.R))
