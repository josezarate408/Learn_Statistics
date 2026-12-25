"""Turn short labeled bullets ("- **What this means:** ...") into flowing sentences, merged into paragraphs."""
import re
def lc(s):
    m = re.match(r'([A-Za-z][\w\']*)', s)
    if not m: return s
    w = m.group(1)
    if len(w) == 1 or w.isupper() or (len(w) > 1 and w[1:].lower() != w[1:]) or w in ('I', 'R', 'CRMHL', 'ANOVA', 'Pearson', 'Spearman', 'Kendall', 'Welch', 'Student', 'Tukey', 'Holm', 'Bonferroni', 'Cohen', 'Levene', 'Box', 'Mauchly', 'Greenhouse', 'Huynh', 'Fisher', 'Wilcoxon', 'Kruskal', 'Friedman', 'Pillai', 'Wilks', 'Roy', 'Hotelling', 'Kaiser', 'Bartlett', 'Nagelkerke', 'Cox', 'Hosmer', 'English', 'Spanish', 'Chapter', 'Page', 'Bayes', 'Bayesian', 'Box–Tidwell', 'Cook', 'Durbin'):
        return s
    return s[0].lower() + s[1:]
def uc(s):
    return s[:1].upper() + s[1:] if s and s[0].islower() else s
def end(s):
    s = s.rstrip()
    return s if s[-1:] in '.?!:")*' or s.endswith('`') is False and s[-1:] in '.?!' else s + '.'
LAB = [
 (r'What this means', lambda x: uc(x)),
 (r'In plain words', lambda x: uc(x)),
 (r'What we found', lambda x: uc(x)),
 (r'Why it helps', lambda x: uc(x) if x.lower().startswith('this ') else 'This helps because ' + lc(x)),
 (r'Why it matters', lambda x: uc(x) if x.lower().startswith('this ') else 'This matters because ' + lc(x)),
 (r'The problem', lambda x: 'The problem is that ' + lc(x) if not re.match(r'(the|this|it|a|an)\b', lc(x)) or True else x),
 (r'Watch out', lambda x: 'Be careful, though: ' + lc(x)),
 (r'Reading the code', lambda x: 'In the code, ' + lc(x)),
 (r'Reading the output', lambda x: 'In the output, ' + lc(x)),
 (r'How to read it', lambda x: "Here's how to read it: " + lc(x)),
 (r'What R gives you', lambda x: 'R gives you ' + lc(x)),
 (r'The rule', lambda x: 'The rule of thumb: ' + lc(x)),
 (r'Think of it like(?:…|\.\.\.)?', lambda x: 'Think of it like ' + x.lstrip('… ')),
]
ITEM = re.compile(r'^- \*\*(' + '|'.join(l for l, _ in LAB) + r')(?::)?\*\*:?\s*(.*)$')
def conv(line):
    m = ITEM.match(line)
    if not m: return None
    lab, txt = m.group(1), m.group(2).strip()
    if not txt: return None
    for l, fn in LAB:
        if re.fullmatch(l, lab):
            s = fn(txt)
            s = s.rstrip()
            if s[-1:] not in '.?!)"”':
                s += '.'
            return s
    return None
PARA = re.compile(r'^\*\*(' + '|'.join(l for l, _ in LAB) + r')(?::)?\*\*:?\s*(.*)$')
def isprose(s):
    s = s.rstrip()
    return bool(s) and not re.match(r'^(\||`|::|<|\$|#|>|!|- |\d+\. |\*\*[^*]+:\*\*\s*$)', s) and not s.endswith(':') and not s.endswith('**')
def prosify(body):
    lines = body.split('\n'); out = []; i = 0; incode = False
    while i < len(lines):
        L = lines[i]
        if L.startswith('```'): incode = not incode; out.append(L); i += 1; continue
        if incode: out.append(L); i += 1; continue
        mp = PARA.match(L)
        if mp and mp.group(1) in ('Reading the code', 'Reading the output', 'What this means', 'In plain words', 'What we found', 'Why it helps', 'Why it matters', 'The problem', 'Watch out', 'What R gives you') and i + 1 < len(lines) and lines[i + 1].strip() and not lines[i + 1].startswith('- '):
            pass
        if mp and not L.startswith('- ') and (i + 1 >= len(lines) or not lines[i + 1].startswith('- ')):
            s = conv('- ' + L)
            if s: out.append(s); i += 1; continue
        if not L.startswith('- '): out.append(L); i += 1; continue
        # a bullet list: collect consecutive single-line items
        block = []
        while i < len(lines) and lines[i].startswith('- '):
            block.append(lines[i]); i += 1
        if i < len(lines) and lines[i].startswith('  '):   # multi-line/nested list: leave untouched
            out.extend(block); continue
        groups = []   # list of ('p', [sentences]) or ('l', [items])
        for b in block:
            s = conv(b)
            kind = 'p' if s else 'l'
            if groups and groups[-1][0] == kind: groups[-1][1].append(s or b)
            else: groups.append((kind, [s or b]))
        first = True
        for kind, items in groups:
            if first and kind == 'p' and len(out) >= 2 and out[-1] == '' and isprose(out[-2]):
                out[-2] = out[-2].rstrip() + ' ' + ' '.join(items); out.pop(); first = False; continue
            if first and kind == 'p' and out and isprose(out[-1]):
                out[-1] = out[-1].rstrip() + ' ' + ' '.join(items); first = False; continue
            if not first or (out and out[-1].strip()): out.append('')
            out.append(' '.join(items) if kind == 'p' else '\n'.join(items))
            first = False
        if i < len(lines) and lines[i].strip(): out.append('')
    return '\n'.join(out)
