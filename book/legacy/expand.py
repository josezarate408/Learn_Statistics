# usage: python3 expand.py id  -> reads /tmp/exp/<id>.py defining HTML, BULLETS, PICS (list of JS literal strings)
import sys, runpy, re
for lid in sys.argv[1:]:
    d = runpy.run_path(f'/tmp/exp/{lid}.py')
    p = f'/tmp/src2/{lid}.js'; s = open(p).read()
    if '<!--exp-->' in s: print('already', lid); continue
    for t in [d['HTML']] + d.get('BULLETS', []) + d.get('PICS', []):
        assert '`' not in t and '${' not in t, lid
    i = s.find('chapter:'); j = s.find('<div class="summary">', i); assert j > 0
    s = s[:j] + '<!--exp-->' + d['HTML'] + '\n' + s[j:]
    j = s.find('<div class="summary">', i); k = s.find('</ul></div>', j)
    s = s[:k] + ''.join(f'<li>{b}</li>' for b in d.get('BULLETS', [])) + s[k:]
    if d.get('PICS'):
        m = s.find('pictures:['); assert m > 0
        s = s[:m + 10] + '\n ' + ',\n '.join(d['PICS']) + ',' + s[m + 10:]
    open(p, 'w').write(s); print('expanded', lid)
