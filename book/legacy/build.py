import re,json,subprocess,sys,glob,os
head=open('/tmp/head.txt').read();foot=open('/tmp/foot.txt').read()
files=sys.argv[1:] or sorted(glob.glob('/tmp/src2/*.js'))
for f in files:
    s=open(f).read();name=os.path.basename(f)[:-3]
    m=re.search(r'code:String\.raw`(.*?)`',s,re.S)
    open('/tmp/r.R','w').write(m.group(1))
    p=subprocess.run(['Rscript','/tmp/r.R'],capture_output=True,text=True,timeout=300) if not os.environ.get('MERGE') else subprocess.run('Rscript /tmp/r.R 2>&1',shell=True,capture_output=True,text=True,timeout=300)
    out=p.stdout
    if p.returncode!=0: print('R ERROR',name,p.stderr[-800:]);continue
    s=s.replace('expected:""','expected:'+json.dumps(out),1)
    m2=re.search(r'code2:String\.raw`(.*?)`',s,re.S)
    if m2:
        import shutil
        d='/tmp/r2'; shutil.rmtree(d,ignore_errors=True); os.makedirs(d)
        for c in glob.glob('/home/claude/learn_statistics/data/*.csv'): shutil.copy(c,d)
        PRE='labs <- function(..., title = NULL) { if (!is.null(title)) title <- paste(strwrap(title, 48), collapse = "\\n"); ggplot2::labs(..., title = title) }\ntheme_minimal <- function(...) ggplot2::theme_minimal(...) + ggplot2::theme(legend.position = "bottom", plot.title = ggplot2::element_text(face = "bold"))\n'
        open(d+'/r.R','w').write('png("p%02d.png", width=720, height=520, res=120, type="cairo")\n'+PRE+m2.group(1)+'\ninvisible(dev.off())\n')
        q=subprocess.run('cd /tmp/r2 && Rscript r.R 2>&1',shell=True,capture_output=True,text=True,timeout=600)
        if q.returncode!=0: print('R2 ERROR',name,q.stdout[-1500:]);continue
        o2=q.stdout
        o2=re.sub(r"\n?Attaching package: .ggplot2.\n\nThe following objects are masked _by_ .\.GlobalEnv.:\n\n    labs, theme_minimal\n\n?","",o2)
        pl=[]; pd='/home/claude/learn_statistics/assets/plots'; os.makedirs(pd,exist_ok=True)
        for f2 in glob.glob(pd+f'/{name}-*.png'): os.remove(f2)
        for i,f2 in enumerate(sorted(glob.glob(d+'/p*.png'))):
            if os.path.getsize(f2)<2000: continue
            dst=f'{pd}/{name}-{i+1}.png'; shutil.copy(f2,dst); pl.append(f'../assets/plots/{name}-{i+1}.png')
        s=s.replace('expected2:""','expected2:'+json.dumps(o2),1).replace('plots:[]','plots:'+json.dumps(pl),1)
        out=out+'|R2 '+str(len(o2.splitlines()))+' lines, '+str(len(pl))+' plots'
    t=re.search(r"title:'(.*?)'",s).group(1)
    open('/tmp/chk.js','w').write(s.replace('Lesson(','(',1))
    c=subprocess.run(['node','--check','/tmp/chk.js'],capture_output=True,text=True)
    if c.returncode: print('JS ERROR',name,c.stderr[:600]);continue
    open(f'/home/claude/learn_statistics/lessons/{name}.html','w').write(head.replace('<title>Lesson</title>',f'<title>{t}</title>')+s+foot)
    print('ok',name,len(out.splitlines()),'R lines', out.split('|R2')[1] if '|R2' in out else '', ('STDERR: '+p.stderr.strip()[:200]) if p.stderr.strip() else '')
