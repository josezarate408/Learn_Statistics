"""'How to read this output' boxes: placed under every statistical R output, explaining each
part of that output with its own numbers. Runs on the built HTML (see build.postprocess)."""
import re, html, math
from databox import CODEBOOK, EXTRA

VAR = {}
for lab, names, what, vals in CODEBOOK:
    for n in names: VAR[n] = what[0].lower() + what[1:]
for _, ents in EXTRA.values():
    for lab, names, what, vals in ents:
        for n in names: VAR.setdefault(n, what[0].lower() + what[1:])
VAR.update({
    'fg': 'first-generation status', 'first_gen': 'first-generation status', 'grp': 'the four groups (program × first-generation status)',
    'group': 'the four groups (program × first-generation status)', 'time': 'when the survey was taken', 'stigma': 'stigma score',
    'stigma_followup': 'stigma six months after the program', 'stigma_change': 'change in stigma', 'gender': "the student's gender",
    'grade': "the student's grade", 'school_id': 'which school the student attends',
})
FACTORS = {'condition': 'control', 'fg': 'continuing-gen', 'first_gen': 'FALSE', 'gender': 'boy', 'grade': '6',
           'home_language': 'English', 'grp': None, 'group': None, 'time': 'Before'}

NUM = re.compile(r'^[<>]?-?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$')
STARS = {'***', '**', '*', '.', '+'}


def isnum(s): return bool(NUM.match(s))


def val(s):
    s = s.lstrip('<>')
    try: return float(s)
    except ValueError: return float('nan')


def f2(x, d=2):
    if isinstance(x, str): x = val(x)
    if x != x: return '?'
    if abs(x) >= 100: d = 1
    s = f'{x:.{d}f}'
    return s


def fp(s):
    """p-value in APA style, from R's text."""
    if isinstance(s, (int, float)): s = repr(s)
    less = s.strip().startswith('<')
    x = val(s)
    if x != x: return s
    if less or x < .001: return 'p < .001'
    t = f'{x:.3f}'
    return 'p = ' + t.lstrip('0')


def small(s): return val(s) < .05


def vname(v):
    v = v.strip()
    d = VAR.get(v)
    return f'`{v}` ({d})' if d else f'`{v}`'


def code(s): return f'<code>{html.escape(s)}</code>'


def md(s):
    """tiny markdown: `code`, **bold**"""
    s = html.escape(s, quote=False)
    s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s)
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    return s


P_TEXT = ("the **p-value**: if there were truly nothing going on in the whole population, how often would luck alone "
          "give a result at least this big? ")


def p_line(praw, nothing='no real difference', assumption=False):
    p = fp(praw)
    x = val(praw)
    how = ('fewer than 1 in 1,000 times' if (x < .001 or praw.strip().startswith('<')) else
           f'about {round(x * 100)} in 100 times' if x >= .01 else f'about {round(x * 1000)} in 1,000 times')
    if assumption:
        verdict = ('Below .05, so the check **flags a problem** with this assumption.' if small(praw)
                   else 'Above .05, so there is **no sign of a problem** with this assumption.')
        return f'`p-value` = {praw.strip()} ({p}): if the assumption held perfectly, a result this far off would turn up {how}. {verdict}'
    verdict = ('Below .05, so luck is a poor explanation: we treat the result as **real**.' if small(praw)
               else f'Above .05, so luck could easily explain it: **no clear evidence** of anything beyond {nothing}.')
    return f'`p-value` = {praw.strip()} ({p}): {P_TEXT}Here, {how}. {verdict}'


# ---------------------------------------------------------------- table parsing
MULTI = ['Sum of Sq', 'Sum Sq', 'Mean Sq', 'F value', 'Std. Error', 't value', 'z value', 'num Df', 'den Df', 'Error SS',
         'approx F', 'p adj', 'Test statistic', 'GG eps', 'HF eps', '2.5 %', '97.5 %', 'Eta2 (partial)', 'Chi Sq',
         'Resid. Df', 'Resid. Dev', 'Pr(>F[GG])', 'Pr(>F[HF])', 'D-W Statistic', 'Res.Df', 'lower.CL', 'upper.CL']


def norm_line(l):
    l = re.sub(r'<\s+(\d|\.)', r'<\1', l)
    return l


def parse_table(lines):
    """Parse an R printed table (possibly wrapped into several blocks). Returns (cols, rows[(name, {col: str})])."""
    cols, rows, order = [], {}, []
    cur = None
    for raw in lines:
        l = norm_line(raw.rstrip())
        if re.search(r'observations? deleted|missingness', l): continue
        if not l.strip() or l.strip().startswith('---') or l.strip().startswith('Signif') or l.strip().startswith("0 '***'"):
            continue
        toks_l = l
        hdr_like = not any(isnum(t) for t in l.split() if t not in STARS) and l[:1] == ' '
        if hdr_like:
            for m in MULTI: toks_l = toks_l.replace(m, m.replace(' ', '§'))
            cur = [t.replace('§', ' ') for t in toks_l.split()]
            cols += [c for c in cur if c not in cols]
            continue
        if cur is None: continue
        toks = l.split()
        while toks and toks[-1] in STARS: toks.pop()
        if l[:1] != ' ' and toks and isnum(toks[0]):
            name, nums = toks[0], toks[1:len(cur) + 1]
        else:
            nums = []
            while toks and isnum(toks[-1]) and len(nums) < len(cur):
                nums.insert(0, toks.pop())
            name = ' '.join(toks)
        if not name: continue
        if name not in rows: rows[name] = {}; order.append(name)
        for c, v in zip(cur, nums): rows[name][c] = v
    return cols, [(n, rows[n]) for n in order]


def rowlabel(name):
    n = name.strip()
    if n == '(Intercept)': return '`(Intercept)`'
    if n == 'Residuals': return '`Residuals`'
    if n.count(':') >= 2:
        p = n.split(':')
        return f'`{n}` (the **three-way interaction**: does the {strip_level(p[0])} × {strip_level(p[1])} interaction depend on {strip_level(p[2])}?)'
    if ':' in n:
        a, b = n.split(':', 1)
        return f'`{n}` (the **interaction**: does the effect of {strip_level(a)} depend on {strip_level(b)}?)'
    return vname(n) if n in VAR else f'`{n}`'


def strip_level(t):
    for f in FACTORS:
        if t.startswith(f) and t != f: return f'`{f}`'
    return f'`{t}`'


def outcome_from(code_text, t=''):
    m = re.search(r'Response:\s*(\w+)', t)
    if m: return m.group(1)
    m = re.search(r'([A-Za-z_][\w.]*)\s*~', code_text or '')
    return m.group(1) if m else None


# ---------------------------------------------------------------- handlers
def h_htest(t, code_text):
    L = [l for l in t.split('\n')]
    nonempty = [l.strip() for l in L if l.strip()]
    di = next((i for i, l in enumerate(nonempty) if l.startswith('data:')), None)
    if di is None: return None
    title = ' '.join(nonempty[:di])
    rest = '\n'.join(nonempty[di:])
    data = re.sub(r'^data:\s*', '', nonempty[di])
    body = '\n'.join(nonempty[di + 1:])
    stats = dict(re.findall(r"([A-Za-z][\w\-' ]*?)\s*=\s*([<>]?\s*-?[\d.]+(?:e[-+]?\d+)?)", body.split('alternative')[0].split('95 percent')[0].split('sample estimates')[0]))
    pm = re.search(r'p-value\s*([<=])\s*([\d.]+(?:e[-+]?\d+)?)', body)
    praw = (('<' if pm.group(1) == '<' else '') + pm.group(2)) if pm else None
    stats = {k.strip(): v.replace(' ', '') for k, v in stats.items() if k.strip() != 'p-value'}
    alt = re.search(r'alternative hypothesis:\s*(.+)', body)
    ci = re.search(r'(\d+) percent confidence interval:\s*\n\s*(-?[\d.e\-+]+)\s+(-?[\d.e\-+]+)', body)
    est = re.search(r'sample estimates:\s*\n(.+?)\n(.+?)(?:\n|$)', body)
    estn, estv = [], []
    if est:
        hdr, vals = est.group(1), est.group(2).split()
        estv = vals
        if len(vals) == 1: estn = [hdr.strip()]
        elif 'mean in group' in hdr:
            estn = ['mean in group ' + x.strip() for x in hdr.split('mean in group') if x.strip()]
        else:
            estn = [s.strip() for s in re.split(r'\s{2,}', hdr.strip())]
            if len(estn) != len(vals): estn = hdr.split()
    tl = title.lower()
    B = []
    assumption = 'shapiro' in tl or 'bartlett' in tl or 'durbin' in tl
    # first line: what test
    kind = ('welch' if 'welch' in tl else 'paired' if 'paired t' in tl else 'one' if 'one sample t' in tl else
            'two' if 'two sample t' in tl else 'pearson' if 'product-moment' in tl else 'spearman' if 'spearman' in tl else
            'kendall' if 'kendall' in tl else 'chisq' if 'chi-squared test' in tl and 'kruskal' not in tl else 'prop2' if '2-sample test for equality of proportions' in tl else
            'prop1' if '1-sample proportions' in tl else 'kw' if 'kruskal' in tl else 'wilcox' if 'wilcoxon' in tl else
            'shapiro' if 'shapiro' in tl else 'oneway' if 'one-way analysis of means' in tl else 'fisher' if 'fisher' in tl else
            'mcnemar' if 'mcnemar' in tl else 'friedman' if 'friedman' in tl else 'binom' if 'binomial' in tl else 'other')
    what = {
        'welch': "**Welch Two Sample t-test**: compares the averages of two separate groups. Welch's version doesn't assume the two groups are equally spread out, which is why R uses it by default.",
        'two': '**Two Sample t-test**: compares the averages of two separate groups, assuming both are equally spread out.',
        'paired': '**Paired t-test**: compares two scores from the *same* students (such as before and after), using each student’s own difference.',
        'one': '**One Sample t-test**: compares one group’s average with a fixed number.',
        'pearson': "**Pearson's correlation test**: measures how closely two number variables rise and fall together, and tests whether that link could be luck.",
        'spearman': "**Spearman's rank correlation**: a correlation computed on ranks (1st, 2nd, 3rd…) instead of raw scores, so outliers and odd shapes matter less.",
        'kendall': "**Kendall's rank correlation**: a rank-based correlation, based on how often pairs of students are in the same order on both variables.",
        'chisq': "**Pearson's chi-squared test**: checks whether two categorical variables are related, by comparing the counts in each cell with the counts we’d expect if they were unrelated.",
        'prop2': '**Two-sample test of proportions**: compares the share (percentage) of “yes” answers in two groups.',
        'prop1': '**One-sample test of a proportion**: compares one group’s share of “yes” answers with a fixed value.',
        'kw': '**Kruskal-Wallis test**: the rank-based version of a one-way ANOVA; compares three or more groups without assuming normal data.',
        'wilcox': '**Wilcoxon test**: a rank-based alternative to the t-test. It puts all scores in order from lowest to highest and checks whether one group tends to rank higher.',
        'shapiro': '**Shapiro-Wilk normality test**: checks whether the scores look like they came from a normal (bell-shaped) curve.',
        'oneway': "**Welch's one-way ANOVA** (`oneway.test`): compares the averages of three or more groups without assuming they’re equally spread out.",
        'fisher': "**Fisher's exact test**: like the chi-squared test, but it computes the p-value exactly, so it works with small counts.",
        'mcnemar': "**McNemar's test**: compares yes/no answers from the *same* students at two times.",
        'friedman': '**Friedman test**: the rank-based version of a repeated-measures ANOVA.',
        'binom': '**Exact binomial test**: compares an observed share of “yes” answers with a fixed value.',
    }.get(kind, f'**{title}**.')
    B.append('The first line names the test. ' + what)
    # data line
    m = re.match(r'(\S+) by (\S+)$', data)
    if m and kind in ('welch', 'two', 'wilcox', 'kw', 'oneway'):
        B.append(f'`data:` {data}: the outcome is {vname(m.group(1))}, compared across the groups of {vname(m.group(2))}.')
    elif m:
        B.append(f'`data:` {data}: the variables being tested.')
    elif ' and ' in data and kind in ('pearson', 'spearman', 'kendall', 'paired', 'wilcox', 'chisq'):
        a, b = data.split(' and ', 1)
        B.append(f'`data:` the two variables: {vname(a)} and {vname(b)}.')
    else:
        B.append(f'`data:` {data}: the data this test used.')
    # statistic
    for k, v in stats.items():
        x = val(v)
        if k == 't':
            sig = ("Think of it as signal ÷ noise: the difference (signal) divided by how much that difference would wobble "
                   "from sample to sample by chance (noise, the **standard error**).")
            B.append(f'`t = {v}`: the **t-test value**. {sig} Here the signal is {f2(abs(x))} times the noise. '
                     f'Values beyond about ±2 are unusual if there were no real difference. '
                     + ({'welch': 'The sign only shows direction: positive means the first group has the higher average.',
                         'two': 'The sign only shows direction: positive means the first group has the higher average.',
                         'paired': 'The sign shows direction: positive means the first score is higher on average than the second.',
                         'one': 'The sign shows direction: positive means the average is above the comparison number.'}.get(kind, '')))
        elif k == 'df':
            extra = (" Welch's version adjusts it for unequal spreads, which is why it isn't a whole number." if '.' in v and kind == 'welch' else '')
            if kind in ('chisq', 'kw', 'friedman', 'prop2', 'mcnemar'):
                B.append(f'`df = {v}`: the **degrees of freedom**, set by the number of groups or table cells, not by the number of students. It tells R which chi-square curve to compare the test value with.')
            else:
                B.append(f'`df = {v}`: the **degrees of freedom**, roughly the number of students minus the number of averages estimated. It tells R which t-curve to compare the t-test value with (more students = a narrower curve).' + extra)
        elif k in ('X-squared', 'Kruskal-Wallis chi-squared', 'McNemar\'s chi-squared', 'Friedman chi-squared'):
            if kind == 'kw':
                B.append(f'`{k} = {v}`: the **Kruskal-Wallis test value**: how far apart the groups’ average ranks are. 0 = all groups rank the same; bigger = bigger gaps.')
            else:
                B.append(f'`{k} = {v}`: the **chi-square value** (χ²): adds up how far each observed count is from the count expected if there were no relationship. 0 = a perfect match; bigger = a bigger mismatch.')
        elif k == 'W' and kind == 'shapiro':
            B.append(f'`W = {v}`: how closely the scores match a normal curve, from 0 to 1. 1 means perfectly normal; {v} is {"very close" if x > .97 else "somewhat off"}.')
        elif k in ('W', 'V'):
            B.append(f'`{k} = {v}`: the **rank-sum value**: rank every score from lowest to highest, then add up the ranks in one group. The raw number is hard to interpret on its own; the p-value carries the meaning.')
        elif k == 'F':
            B.append(f'`F = {v}`: the **F value**: how much the group averages differ, compared with how much students differ within groups. Near 1 = no more than chance; bigger = bigger group differences.')
        elif k in ('num df', 'denom df'):
            B.append(f'`{k} = {v}`: degrees of freedom for the F value: `num df` = number of groups − 1; `denom df` is based on the number of students (adjusted, so not a whole number).')
        elif k == 'S':
            B.append(f'`S = {v}`: a rank-based test value used to get the p-value; you don’t need to interpret it.')
        elif k == 'z':
            B.append(f'`z = {v}`: the **z value**: how many standard errors the result is from “nothing going on”. Beyond about ±2 is unusual.')
        elif k in ('number of successes', 'number of trials'):
            B.append(f'`{k} = {v}`.')
    if praw:
        nothing = ('a normal shape' if assumption else 'no relationship' if kind in ('pearson', 'spearman', 'kendall', 'chisq', 'fisher')
                   else 'no difference')
        B.append(p_line(praw, nothing, assumption=assumption))
    if alt:
        a = alt.group(1).strip()
        if a in ('two.sided',):
            B.append('`alternative hypothesis: two.sided`: the test counts a difference in either direction.')
        else:
            B.append(f'`alternative hypothesis:` {a}. This is the possibility the test is looking for evidence of. The opposite (“equal to 0”, nothing going on) is the **null hypothesis**. A two-sided test counts a difference in either direction.')
    if ci:
        lvl, lo, hi = ci.group(1), ci.group(2), ci.group(3)
        target = {'welch': 'difference between the two group averages', 'two': 'difference between the two group averages',
                  'paired': 'average difference between the two scores', 'one': 'average',
                  'pearson': 'correlation', 'prop2': 'difference between the two proportions', 'prop1': 'proportion'}.get(kind, 'value')
        ref = 0
        mu = re.search(r'not equal to (-?[\d.]+)', alt.group(1)) if alt else None
        if kind == 'one' and mu: ref = val(mu.group(1))
        if kind == 'prop1' and mu: ref = val(mu.group(1))
        inside = val(lo) <= ref <= val(hi)
        refname = f'{f2(ref) if ref else "0"}'
        verdict = (f'It includes {refname}, so “no difference” is still a plausible value.' if inside
                   else f'It does not include {refname}, so “no difference” is not a plausible value.')
        if kind in ('pearson',): verdict = verdict.replace('no difference', 'no correlation')
        B.append(f'`{lvl} percent confidence interval: {lo} to {hi}`: the range of plausible values for the true {target} in the population. '
                 f'Think of it as a net cast around the answer: wide = uncertain, narrow = precise. {verdict}')
    if estn:
        parts = []
        for n_, v in zip(estn, estv):
            if n_.startswith('mean in group'):
                parts.append(f'`{n_}` = {f2(v)}: the average score of the {n_.replace("mean in group", "").strip()} students')
            elif n_ in ('mean difference', 'mean of the differences', 'mean diff'):
                parts.append(f'`{n_}` = {f2(v)}: on average, the first score minus the second')
            elif n_ == 'mean of x':
                parts.append(f'`mean of x` = {f2(v)}: the group’s average')
            elif n_ == 'cor':
                x = val(v); size = 'small' if abs(x) < .3 else 'medium' if abs(x) < .5 else 'large'
                parts.append(f'`cor` = {f2(v)}: the **correlation r**, from −1 to 1. 0 = no link; {"positive = both rise together" if x > 0 else "negative = as one goes up, the other goes down"}. {f2(abs(x))} is a {size} link')
            elif n_ == 'rho':
                parts.append(f'`rho` = {f2(v)}: the Spearman correlation (the correlation of the ranks), from −1 to 1')
            elif n_.startswith('prop'):
                parts.append(f'`{n_}` = {f2(v)}: the share of “yes” answers ({round(val(v) * 100)}%)')
            elif n_ == 'probability of success':
                parts.append(f'`{n_}` = {f2(v)}')
            else:
                parts.append(f'`{n_}` = {f2(v)}')
        B.append('`sample estimates`: ' + '; '.join(parts) + '.')
    # one-sentence summary
    S = None
    if praw and kind in ('welch', 'two') and len(estv) == 2:
        g1, g2 = [n_.replace('mean in group', '').strip() for n_ in estn]
        diff = val(estv[0]) - val(estv[1])
        S = (f'{g1} students averaged {f2(estv[0])} and {g2} students averaged {f2(estv[1])}, a gap of {f2(abs(diff))} points. '
             + ('A gap this big would rarely happen by luck alone, so the groups really differ.' if small(praw)
                else 'A gap this size could easily happen by luck, so we can’t say the groups really differ.'))
    elif praw and kind in ('pearson',) and estv:
        S = (f'The correlation is r = {f2(estv[0])}' + (', and it is unlikely to be luck.' if small(praw) else ', but it could easily be luck.'))
    elif praw and assumption:
        S = ('This check flags a problem, so look at a plot before deciding what to do.' if small(praw)
             else 'This check finds no problem, so the assumption looks reasonable.')
    elif praw:
        S = ('Because p is below .05, the result is unlikely to be just luck.' if small(praw)
             else 'Because p is above .05, the result could easily be just luck.')
    return B, S


def h_coef(t, code_text):
    """Regression coefficient tables (lm, glm, lmer, summary(lm))."""
    lines = t.split('\n')
    start = next((i for i, l in enumerate(lines) if 'Estimate' in l and ('Std. Error' in l or 'Std.Error' in l)), None)
    if start is None: return None
    end = start + 1
    while end < len(lines) and lines[end].strip() and not lines[end].startswith('---'):
        end += 1
    cols, rows = parse_table(lines[start:end])
    if not rows: return None
    y = outcome_from(code_text, t)
    m = re.search(r'Call:\s*\n?\s*\w+\(formula = (\w+) ~', t) or re.search(r'\w+\((\w+) ~', t)
    if m: y = m.group(1)
    logistic = 'z value' in cols or 'family = binomial' in t or 'glm(' in (code_text or '')
    pcol = next((c for c in cols if c.startswith('Pr(')), None)
    tcol = next((c for c in cols if c in ('t value', 'z value')), None)
    yn = vname(y) if y else 'the outcome'
    B = []
    B.append(f'Each row is one part of the model; the outcome (what we’re predicting) is {yn}.'
             + (' Because this is a **logistic** model (the outcome is yes/no), the estimates are in **log-odds**, a stretched version of the odds that R works with behind the scenes. Turning one into an **odds ratio** with `exp()` makes it readable (shown below).' if logistic else ''))
    colex = {'Estimate': '`Estimate`: the size of each effect (the **coefficient**, written *b*).',
             'Std. Error': '`Std. Error`: the **standard error**, how much that estimate would wobble if we repeated the study with new students.',
             't value': '`t value`: the **t-test value** = Estimate ÷ Std. Error (signal ÷ noise); beyond about ±2 is unusual if the true effect were 0.',
             'z value': '`z value`: Estimate ÷ Std. Error (signal ÷ noise); beyond about ±2 is unusual if the true effect were 0.',
             'df': '`df`: degrees of freedom; with schools in the model it reflects the 20 schools, not the 600 students.'}
    for c in cols:
        if c in colex: B.append(colex[c])
    if pcol: B.append(f'`{pcol}`: the **p-value** for that row: how often luck alone would give an estimate this far from 0. Below .05 = a real effect. The stars (`***`, `**`, `*`) are just a quick visual of how small it is.')
    for name, r in rows:
        if 'Estimate' not in r: continue
        b = val(r['Estimate']); p = r.get(pcol) if pcol else None
        ptxt = f' ({fp(p)}{", a real effect" if p and small(p) else ", could be luck" if p else ""})' if p else ''
        orx = f' As an odds ratio, exp({f2(b)}) = {f2(math.exp(b))}: the odds are multiplied by {f2(math.exp(b))}.' if logistic and abs(b) < 20 else ''
        if name == '(Intercept)':
            B.append(f'`(Intercept)` = {f2(b)}: the predicted {"log-odds of the outcome" if logistic else "score"} when every predictor is 0 '
                     f'(or at its reference group, such as control). It’s the starting point of the line, and its p-value usually isn’t of interest.')
            continue
        if ':' in name:
            B.append(f'`{name}` = {f2(b)}: the **interaction**: how much the effect of one predictor changes depending on the other{ptxt}.')
            continue
        fac = next((f for f in FACTORS if name.startswith(f) and name != f), None)
        mpoly = re.search(r'\.(L|Q|C|\^\d+)$', name)
        if mpoly:
            kind = {'L': 'linear (straight-line)', 'Q': 'quadratic (one bend)', 'C': 'cubic (two bends)'}.get(mpoly.group(1), 'higher-order')
            B.append(f'`{name}` = {f2(b)}: the **{kind} trend** across the ordered groups. {"Positive" if b > 0 else "Negative"} means the means {"rise" if b > 0 else "fall"} along that pattern{ptxt}.' if mpoly.group(1) == 'L' else
                     f'`{name}` = {f2(b)}: the **{kind} trend** across the ordered groups: how much the pattern of means bends{ptxt}.')
            continue
        if name.startswith('scale('):
            v = name[6:-1]
            B.append(f'`{name}` = {f2(b)}: for each 1 standard deviation higher on {vname(v)}, the predicted {"log-odds change" if logistic else "outcome changes"} by {f2(b)}{ptxt}.{orx}')
        elif fac:
            lvl = name[len(fac):]
            ref = FACTORS.get(fac)
            refs = f'the reference group (`{ref}`)' if ref else 'the reference group (the first group, not listed)'
            B.append(f'`{name}` = {f2(b)}: the difference between `{lvl}` and {refs} on {"the log-odds of the outcome" if logistic else yn}, '
                     f'comparing students who are alike on the other predictors{ptxt}. {"Positive" if b > 0 else "Negative"} = `{lvl}` {"higher" if b > 0 else "lower"}.{orx}')
        else:
            B.append(f'`{name}` = {f2(b)}: for each 1-point increase in {vname(name)}, the predicted {"log-odds change" if logistic else "outcome changes"} by {f2(b)}, '
                     f'comparing students who are alike on the other predictors{ptxt}.{orx}')
    # summary(lm) extras
    m = re.search(r'Residual standard error:\s*([\d.]+) on (\d+) degrees', t)
    if m: B.append(f'`Residual standard error: {m.group(1)}`: on average, predictions miss the actual scores by about {f2(m.group(1))} points.')
    m = re.search(r'Multiple R-squared:\s*([\d.]+),\s*Adjusted R-squared:\s*([\d.\-]+)', t)
    if m: B.append(f'`Multiple R-squared: {m.group(1)}`: the model explains {round(val(m.group(1)) * 100)}% of the differences in {yn} between students (R² runs from 0 to 1). `Adjusted R-squared` ({m.group(2)}) is the same idea with a small penalty for each extra predictor.')
    m = re.search(r'F-statistic:\s*([\d.]+) on (\d+) and (\d+) DF,\s*p-value:\s*([<\d.e\-+ ]+)', t)
    if m: B.append(f'`F-statistic: {m.group(1)}`, {fp(m.group(4).replace(" ", ""))}: tests the model as a whole. Do all the predictors together beat a model with no predictors?')
    m = re.search(r'Null deviance:\s*([\d.]+).*?\n\s*Residual deviance:\s*([\d.]+)', t, re.S)
    if m: B.append(f'`Null deviance` ({f2(m.group(1))}) vs `Residual deviance` ({f2(m.group(2))}): how badly a model with no predictors fits, vs this model. A bigger drop = the predictors help more.')
    m = re.search(r'AIC:\s*([\d.]+)', t)
    if m: B.append(f'`AIC: {m.group(1)}`: a fit score for comparing models; lower is better. On its own the number means nothing.')
    if 'Residuals:' in t and 'Min' in t:
        B.insert(1, '`Residuals`: the five-number summary of the prediction errors (actual − predicted). The median should be near 0, and Min/Max roughly balanced.')
    sig = [n for n, r in rows if n != '(Intercept)' and pcol and r.get(pcol) and small(r[pcol])]
    S = (f'The predictors that matter here: {", ".join(f"`{s}`" for s in sig)}.' if sig else
         'None of the predictors clearly matter here.' if pcol else None)
    return B, S


ANOVA_COL = {
    'Df': '`Df`: **degrees of freedom**. For an effect: number of groups − 1. For `Residuals`: number of students minus the number of groups.',
    'Sum Sq': '`Sum Sq`: **sum of squares**, the amount of variation (differences between students) each row accounts for.',
    'Mean Sq': '`Mean Sq`: **mean square** = Sum Sq ÷ Df, the average variation per degree of freedom.',
    'F value': '`F value`: the **F value** = the effect’s Mean Sq ÷ the Residuals’ Mean Sq. Like signal ÷ noise: near 1 = the effect is no bigger than chance differences; bigger = a bigger effect.',
    'F': '`F`: the **F value**: the effect’s variation ÷ the leftover variation (signal ÷ noise). Near 1 = no bigger than chance.',
    'num Df': '`num Df`: degrees of freedom of the effect (number of levels − 1).',
    'den Df': '`den Df`: degrees of freedom of the error term the effect is compared with.',
    'Error SS': '`Error SS`: the leftover variation used as the yardstick for that effect.',
    'Pillai': '`Pillai`: **Pillai’s trace**, MANOVA’s test value, from 0 to 1; bigger = the groups differ more on the outcomes taken together.',
    'approx F': '`approx F`: Pillai’s trace turned into an F value, so R can get a p-value.',
    'Res.Df': '`Res.Df`: leftover degrees of freedom for each model (students minus things estimated).',
    'RSS': '`RSS`: **residual sum of squares**, the prediction error left over by each model; lower = better fit.',
    'Sum of Sq': '`Sum of Sq`: how much prediction error the bigger model removes.',
    'Chisq': '`Chisq`: how much better the second model fits, as a chi-square value.',
    'AIC': '`AIC` and `BIC`: fit scores for comparing models; lower = better.',
    'logLik': '`logLik` and `deviance`: other measures of how well each model fits (higher logLik / lower deviance = better).',
    'npar': '`npar`: number of things each model estimates.',
    'Resid. Dev': '`Resid. Dev`: leftover misfit of each model (lower = better).',
    'Deviance': '`Deviance`: how much misfit each added step removes (bigger = a bigger improvement).',
    'Resid. Df': '`Resid. Df`: leftover degrees of freedom for each model.',
    'NumDF': '`NumDF`: degrees of freedom of the effect (number of levels − 1).',
    'DenDF': '`DenDF`: degrees of freedom of the error it is compared with, estimated by **Satterthwaite’s method** because students are measured several times.',
}


def h_anova(t, code_text):
    lines = t.split('\n')
    # several "Response X :" blocks (summary.aov on MANOVA)
    blocks = re.split(r'\n\s*Response (\w+) :\s*\n', '\n' + t)
    if len(blocks) > 2:
        B = ['This output is one ANOVA for each outcome, one after another (the follow-up after a MANOVA). Read each block the same way:']
        first = True
        S_parts = []
        for i in range(1, len(blocks), 2):
            resp, body = blocks[i], blocks[i + 1]
            cols, rows = parse_table(body.split('\n'))
            if first:
                for c in cols:
                    if c in ANOVA_COL: B.append(ANOVA_COL[c])
                B.append('`Pr(>F)`: the **p-value**; below .05 = the groups really differ on that outcome.')
                first = False
            for n, r in rows:
                if n == 'Residuals' or 'F value' not in r: continue
                B.append(f'Outcome {vname(resp)}: F = {f2(r["F value"])}, {fp(r.get("Pr(>F)", "nan"))}{" → the groups really differ" if small(r.get("Pr(>F)", "1")) else " → no clear difference"}.')
                if small(r.get('Pr(>F)', '1')): S_parts.append(resp)
        return B, (f'The groups differ on {", ".join(f"`{s}`" for s in S_parts)}.' if S_parts else 'No outcome shows a clear group difference.')
    # afex Type 3
    if 'Effect' in t and 'ges' in t:
        B = ['Each numbered row is one effect being tested.']
        resp = re.search(r'Response:\s*(\w+)', t)
        if resp: B.append(f'`Response:` {vname(resp.group(1))} is the outcome.')
        B.append('`df`: two degrees of freedom (effect, error). Decimals mean R applied a **sphericity correction**, a safety adjustment when the spreads of the time-to-time differences aren’t equal.')
        B.append('`MSE`: the **mean squared error**, the leftover variation used as the yardstick.')
        B.append('`F`: the effect’s variation ÷ the leftover variation (signal ÷ noise). Near 1 = no bigger than chance.')
        B.append('`ges`: **generalized eta squared**, an effect size: the share of all variation due to this effect (.01 small, .06 medium, .14 large).')
        B.append('`p.value`: the **p-value**; below .05 = a real effect.')
        sig = []
        for l in lines:
            m = re.match(r'\s*\d+\s+(\S+)\s+([\d.]+),\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\**\+?\s+([\d.]+)\s+(\S+)', l)
            if m:
                eff, d1, d2, mse, F, ges, p = m.groups()
                B.append(f'`{eff}`: F({d1}, {d2}) = {F}, ges = {ges}, {fp(p)}{" → a real effect" if small(p) else " → could be luck"}.')
                if small(p): sig.append(eff)
        if 'Sphericity correction method: GG' in t:
            B.append('`Sphericity correction method: GG`: R used the **Greenhouse-Geisser** correction, which shrinks the degrees of freedom to protect against the sphericity problem.')
        return B, (f'Real effects: {", ".join(f"`{s}`" for s in sig)}.' if sig else 'No clear effects.')
    # Univariate RM ANOVA (car), with Mauchly and GG/HF
    if 'Repeated-Measures ANOVA' in t:
        B = ['This is the full repeated-measures ANOVA printout, in three parts.']
        part1 = t.split('Mauchly')[0]
        cols, rows = parse_table([l for l in part1.split('\n') if 'Univariate' not in l])
        for c in cols:
            if c in ANOVA_COL: B.append(ANOVA_COL[c])
        for n, r in rows:
            if n == '(Intercept)':
                B.append('`(Intercept)` row: tests whether the overall average is 0, which is never the question. Skip it.'); continue
            if 'F value' in r:
                B.append(f'Part 1, row `{n}`: F = {f2(r["F value"])}, {fp(r.get("Pr(>F)", "nan"))}: assuming sphericity, {"the scores really change over time" if small(r.get("Pr(>F)", "1")) else "no clear change"}.')
        m = re.search(r'Mauchly.*?\n\s*\n?\s*Test statistic\s+p-value\s*\n\s*(\w+)\s+([\d.]+)\s+([\d.e\-+]+)', t, re.S)
        if m:
            B.append(f'Part 2, **Mauchly’s test** of sphericity (whether the spread of the differences is the same for every pair of times): statistic = {m.group(2)}, {fp(m.group(3))}. '
                     + ('Below .05, so sphericity is **violated**: don’t trust the Part 1 p-value; use Part 3.' if small(m.group(3)) else 'Above .05, so sphericity looks fine and Part 1 can be used.'))
        m = re.search(r'GG eps\s+Pr\(>F\[GG\]\)\s*\n\s*(\w+)\s+([\d.]+)\s+(<?\s*[\d.e\-+]+)', t)
        if m:
            B.append(f'Part 3, corrections: `GG eps` = {m.group(2)} is the **Greenhouse-Geisser epsilon** (1 = no problem; lower = bigger problem). R shrinks the degrees of freedom by it, and the corrected p-value is `Pr(>F[GG])`: {fp(m.group(3).replace(" ", ""))}. `HF eps` is a slightly less strict alternative (Huynh-Feldt).')
        return B, 'Report the corrected (Greenhouse-Geisser) result when Mauchly’s test is significant.'
    # MANOVA multivariate summary table (Pillai approx F num Df den Df)
    cols, rows = parse_table(lines)
    if not rows: return None
    pcol = next((c for c in cols if c.startswith('Pr(') or c == 'p.value'), None)
    fcol = next((c for c in cols if c in ('F value', 'F', 'approx F', 'Chisq', 'Deviance')), None)
    if not fcol: return None
    B = []
    if 'Levene' in t:
        B.append("The first line names the test: **Levene’s test** checks whether the groups are equally spread out (equal variances), an assumption of t-tests and ANOVA. `center = median` makes it less sensitive to outliers.")
        for n, r in rows:
            if n == 'group' and fcol in r:
                d2 = re.search(r'\n\s+(\d+)\s*\n', t)
                d = r.get('Df', '?') + (f' and {d2.group(1)}' if d2 else '')
                B.append(f'`Df` ({d}): degrees of freedom: (number of groups − 1) and (students − number of groups).')
                B.append(f'`F value` = {r[fcol]}: how much the groups’ spreads differ (near 1 = similar spreads).')
                if pcol and r.get(pcol): B.append(p_line(r[pcol], assumption=True))
                S = ('The spreads differ, so use a version of the test that doesn’t assume equal variances (such as Welch’s).' if small(r.get(pcol, '1'))
                     else 'The groups are spread out similarly enough, so this assumption looks fine.')
                return B, S
    if 'Model 1:' in t or re.search(r'^\s*npar', t, re.M):
        mods = re.findall(r'Model (\d): (.+)', t)
        if mods: B.append(('This compares two models: ' if len(mods) == 2 else 'This compares the models, each one adding to the last: ') + '; '.join(f'Model {a} predicts {md(b)}' for a, b in mods) + '. The question: does the bigger model fit **meaningfully better**?')
        else: B.append('This compares the models listed (each row is one model): does the bigger model fit **meaningfully better**?')
    else:
        resp = outcome_from(code_text, t)
        if 'Type III' in t or 'Type 3' in t:
            B.append('This is an ANOVA table with **Type III** tests: each row is tested after taking every other row into account.')
        else:
            B.append('This is an **ANOVA table**: each row is one source of differences between students.')
        if resp: B.append(f'The outcome is {vname(resp)}.')
    md_ = re.search(r'(\d+) observations? deleted due to missingness', t)
    if md_: B.append(f'`{md_.group(1)} observations deleted due to missingness`: {md_.group(1)} students skipped a question used here, so R left them out.')
    for c in cols:
        if c in ANOVA_COL and ANOVA_COL[c] not in B: B.append(ANOVA_COL[c])
    if pcol: B.append(f'`{pcol}`: the **p-value** for each row; below .05 = a real effect. The stars are a quick visual of how small it is.')
    sig = []
    for n, r in rows:
        if n == '(Intercept)':
            B.append('`(Intercept)` row: tests whether the overall average is 0, which is never the question. Skip it.'); continue
        if n == 'Residuals':
            B.append('`Residuals` row: the leftover differences between students that the model can’t explain. It’s the yardstick (noise) the other rows are compared with.'); continue
        if fcol in r and pcol and r.get(pcol):
            lab = (f'Model {n}' if n.isdigit() else rowlabel(n))
            fl = 'F' if fcol in ('F value', 'approx F') else fcol
            B.append(f'{lab}: {fl} = {f2(r[fcol])}, {fp(r[pcol])}{" → a real effect" if small(r[pcol]) else " → could be luck"}.'
                     if not n.isdigit() and n not in ('l0', 'mm0') else
                     f'{lab}: {fl} = {f2(r[fcol])}, {fp(r[pcol])}{" → the bigger model fits meaningfully better" if small(r[pcol]) else " → the bigger model isn’t meaningfully better"}.')
            if small(r[pcol]): sig.append(n)
    if 'Pillai' in cols:
        S = 'Taken together, the groups ' + ('really differ on the outcomes.' if sig else 'don’t clearly differ on the outcomes.')
    elif 'Model 1:' in t or re.search(r'^\s*npar', t, re.M):
        S = 'The bigger model fits meaningfully better.' if sig else 'The bigger model doesn’t fit meaningfully better, so keep the simpler one.'
    else:
        S = (f'Real effects: {", ".join(f"`{s}`" for s in sig)}.' if sig else 'No clear effects.')
    return B, S


def h_emmeans(t, code_text):
    lines = [l for l in t.split('\n')]
    B, S = [], None
    if re.search(r'^\s*contrast\s', t, re.M) or re.search(r'^\s*contrast\s*$', t, re.M):
        groups = re.split(r'\n(?=\w[\w ]* = [^\n]*:\s*\n)', '\n' + t)
        B.append('Each row compares two groups (the `contrast`). `control - CRMHL` means control’s average minus CRMHL’s average.'
                 if 'control - CRMHL' in t else 'Each row compares two groups (the `contrast`): the first group’s average minus the second’s.')
        B.append('`estimate`: the difference between the two averages. `SE`: its **standard error**, how much it would wobble by chance.')
        B.append('`df`: degrees of freedom. `t.ratio`: the **t-test value** = estimate ÷ SE (signal ÷ noise).')
        B.append('`p.value`: the **p-value**; below .05 = a real difference.' + (' These p-values are already **adjusted** for making several comparisons, so they’re safe to read as they are.' if 'adjustment' in t.lower() else ''))
        sig = []
        for g in groups:
            hm = re.match(r'\s*(\w[\w ]* = [^\n]*):', g)
            where = f' (when {hm.group(1)})' if hm else ''
            for l in g.split('\n'):
                m = re.match(r'\s*(.+?)\s{2,}(-?[\d.]+)\s+([\d.]+)\s+([\d.]+|Inf)\s+(-?[\d.]+)\s+(<?\.?[\d.e\-]+)\s*$', l)
                if m and not l.strip().startswith('contrast'):
                    c, est, se, df, tr, p = m.groups()
                    B.append(f'`{c.strip()}`{where}: difference = {f2(est)}, t = {f2(tr)}, {fp(p)}{" → a real difference" if small(p) else " → could be luck"}.')
                    if small(p): sig.append(f'{c.strip()}{where}')
        if 'averaged over' in t:
            av = re.search(r'averaged over the levels of:\s*(\S+)', t)
            B.append(f'`Results are averaged over the levels of: {av.group(1)}`: the comparison ignores {vname(av.group(1))} by averaging across its groups.' if av else '')
        S = (f'Real differences: {"; ".join(sig)}.' if sig else 'None of the differences is clearly real.')
        return [b for b in B if b], S
    if 'emmean' in t:
        B.append('`emmean`: the **estimated marginal mean**, each group’s average as predicted by the model (adjusted for any covariates, so groups are compared on a level playing field).')
        B.append('`SE`: its standard error. `df`: degrees of freedom. `lower.CL` and `upper.CL`: the 95% **confidence interval**, the plausible range for the true group average.')
        rows = []
        for l in lines:
            m = re.match(r'\s*(.+?)\s{2,}(-?[\d.]+)\s+([\d.]+)\s+([\d.]+|Inf)\s+(-?[\d.]+)\s+(-?[\d.]+)\s*$', l)
            if m and 'emmean' not in l:
                g, em, se, df, lo, hi = m.groups()
                rows.append((g.strip(), em))
                B.append(f'`{g.strip()}`: adjusted average {f2(em)}, plausibly between {f2(lo)} and {f2(hi)}.')
        if len(rows) == 2:
            S = f'After adjustment, {rows[0][0]} averages {f2(rows[0][1])} and {rows[1][0]} averages {f2(rows[1][1])}.'
        return B, S
    return None


def h_joint(t, code_text):
    B = ['`joint_tests` runs the ANOVA F tests separately within each group named above each block (a **simple effects** analysis): does each effect hold within that group?',
         '`model term`: the effect being tested. `df1` and `df2`: degrees of freedom (effect, error). `F.ratio`: the F value (signal ÷ noise). `p.value`: below .05 = a real effect in that group.']
    sig = []
    for g in re.split(r'\n(?=\w[\w ]* = [^\n]*:\s*\n)', '\n' + t):
        hm = re.match(r'\s*(\w[\w ]* = [^\n]*):', g)
        where = f' when {hm.group(1)}' if hm else ''
        for l in g.split('\n'):
            m = re.match(r'\s*(\S+)\s+(\d+)\s+(\d+)\s+([\d.]+)\s+(<?\.?[\d.]+)\s*$', l)
            if m:
                term, d1, d2, F, p = m.groups()
                B.append(f'`{term}`{where}: F({d1}, {d2}) = {F}, {fp(p)}{" → a real effect" if small(p) else " → could be luck"}.')
                if small(p): sig.append(f'{term}{where}')
    return B, (f'Real effects: {"; ".join(sig)}.' if sig else 'No clear effects.')


def h_named(t, code_text):
    """Small named vectors whose meaning comes from the code."""
    c = code_text or ''
    if 'partial_r' in t:
        m = re.findall(r'-?[\d.]+(?:e[-+]?\d+)?', t.split('\n', 2)[-1] if t.count('\n') > 1 else t)
        nums = re.findall(r'-?\d+\.\d+(?:e[-+]?\d+)?|\b\d+\b', [l for l in t.split('\n') if l.strip()][1])
        if len(nums) >= 4:
            r, tv, df, p = nums[:4]
            return (['This is the **partial correlation** test, laid out as four numbers:',
                     f'`partial_r` = {f2(r)}: the correlation between the two variables after removing the influence of the controlled variable (from −1 to 1).',
                     f'`t` = {f2(tv)}: the t-test value (signal ÷ noise). `df` = {round(val(df))}: degrees of freedom (students − 3).',
                     p_line(p, 'no relationship')], None)
    if 'R2_change' in t:
        nums = re.findall(r'-?\d+\.\d+(?:e[-+]?\d+)?', t)
        if nums:
            return ([f'`R2_change` = {nums[0]}: how much **R²** (the share of differences explained) goes up when the extra variable is added: {f2(val(nums[0]) * 100)} percentage points.',
                     '`sr_squared`: the **squared semipartial correlation**, the share of the outcome that this variable explains on its own. It equals the R² change, which is why the two numbers match.'], None)
    if re.search(r'exp\(\s*coef', c):
        names = [l for l in t.split('\n') if l.strip()][0].split()
        vals = [l for l in t.split('\n') if l.strip()][1].split()
        B = ['`exp(coef(...))` turns the logistic estimates (log-odds) into **odds ratios**: 1 = no effect, above 1 = higher odds, below 1 = lower odds.']
        for n_, v in zip(names, vals):
            if n_ == '(Intercept)':
                B.append(f'`(Intercept)` = {f2(v)}: the odds of the outcome for the reference group (control, with other predictors at 0): about {f2(v)} “yes” for every 1 “no”.')
            else:
                B.append(f'`{n_}` = {f2(v)}: the odds are multiplied by {f2(v)}' + (f' ({f2(v)} times as high).' if val(v) > 1 else f' ({round((1 - val(v)) * 100)}% lower).'))
        return B, None
    if re.search(r'^\s*fit\s+lwr\s+upr', t, re.M):
        pred = 'interval = "prediction"' in c or "interval = 'prediction'" in c
        return (['`fit`: the predicted score. `lwr` and `upr`: the lower and upper ends of the 95% '
                 + ('**prediction interval**: where one new student’s actual score is likely to fall (wide, because individuals vary).' if pred
                    else '**confidence interval**: where the true *average* score for students like this is likely to be.')], None)
    return None


def h_tukey(t, code_text):
    B = ['**Tukey’s HSD** (honestly significant difference) compares every pair of groups while keeping the overall risk of a false alarm at 5%.',
         '`diff`: the first group’s average minus the second’s. `lwr` and `upr`: the 95% confidence interval for that difference. `p adj`: the p-value, **adjusted** for making many comparisons.',
         'A pair really differs when its interval doesn’t include 0 (and `p adj` is below .05).']
    sig = []
    for l in t.split('\n'):
        m = re.match(r'(.+?)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+([\d.e\-]+)\s*$', l)
        if m and not l.strip().startswith('diff'):
            pair, d, lo, hi, p = m.groups()
            B.append(f'`{pair.strip()}`: difference {f2(d)} (from {f2(lo)} to {f2(hi)}), {fp(p)}{" → really differ" if small(p) else " → no clear difference"}.')
            if small(p): sig.append(pair.strip())
    return B, (f'{len(sig)} of the pairs really differ.' if sig else 'No pair clearly differs.')


def h_effsize(t, code_text):
    B = []
    m = re.search(r"(r \(rank biserial\)|Cramer's V(?: \(adj\.\))?|phi(?: \(adj\.\))?)\s*\|.*?\n-+\n\s*(-?[\d.]+)\s*\|\s*\[(-?[\d.]+),\s*(-?[\d.]+)\]", t)
    if m:
        name, v, lo, hi = m.groups(); x = abs(val(v))
        if name.startswith('r'):
            size = 'tiny' if x < .1 else 'small' if x < .3 else 'medium' if x < .5 else 'large'
            B = ['`r (rank biserial)`: the effect size for a Wilcoxon test, from −1 to 1. It compares the chance that a student in one group outranks a student in the other: 0 = an even split, ±1 = one group always ranks higher. Rough guide: .1 small, .3 medium, .5 large.',
                 f'Here r = {v}, a **{size}** effect. `95% CI` [{lo}, {hi}]: the plausible range' + ('; it includes 0, so “no effect” is plausible.' if val(lo) <= 0 <= val(hi) else '.')]
        else:
            size = 'tiny' if x < .1 else 'small' if x < .3 else 'medium' if x < .5 else 'large'
            B = [f'`{name}`: the effect size for a chi-square test, from 0 (no relationship) to 1 (perfectly related). Rough guide for a 2-column table: .1 small, .3 medium, .5 large. "adj." means it’s corrected for a small upward bias.',
                 f'Here it is {v}, a **{size}** relationship. `95% CI` [{lo}, {hi}]: the plausible range; the upper end is fixed at 1 because R only reports a lower limit.']
        return B, None
    if "Cohen's d" in t or 'Hedges' in t:
        B.append("`Cohen's d`: the difference between two averages measured in **standard deviations**, so it’s comparable across any scale. "
                 "Rough guide: 0.2 small, 0.5 medium, 0.8 large. The sign just shows direction.")
        m = re.search(r'\|\s*(-?[\d.]+)\s*\|\s*\[(-?[\d.]+),\s*(-?[\d.]+)\]', t) or re.search(r'^\s*(-?[\d.]+)\s+\|\s+\[(-?[\d.]+),\s*(-?[\d.]+)\]', t, re.M)
        if m:
            d = val(m.group(1)); size = 'small' if abs(d) < .5 else 'medium' if abs(d) < .8 else 'large'
            B.append(f'Here d = {m.group(1)}: the groups are {f2(abs(d))} standard deviations apart, a **{size}** effect. `95% CI` [{m.group(2)}, {m.group(3)}]: the plausible range for the true d.')
            return B, f'The effect is {size}.'
        return B, None
    if 'Eta2' in t or 'Omega2' in t:
        part = 'partial' in t
        B.append(f'`Eta2{" (partial)" if part else ""}`: **eta squared**, the share of the differences in the outcome that each effect accounts for, from 0 to 1. Rough guide: .01 small, .06 medium, .14 large.'
                 + (' "Partial" means each effect’s share after setting aside the other effects.' if part else ''))
        B.append('`95% CI`: the plausible range for the true value. "One-sided CIs: upper bound fixed at 1" means R only reports a lower limit; that’s normal for effect sizes that can’t go below 0.')
        for l in t.split('\n'):
            m = re.match(r'\s*(\S[^|]*?)\s*\|\s*(-?[\d.]+)\s*\|\s*\[([\d.]+),\s*([\d.]+)\]', l)
            if m and 'Parameter' not in l:
                e = val(m.group(2)); size = 'tiny' if e < .01 else 'small' if e < .06 else 'medium' if e < .14 else 'large'
                B.append(f'`{m.group(1).strip()}`: {m.group(2)} = {round(e * 100)}% of the differences, a **{size}** effect.')
        return B, None
    return None


def h_ci(t, code_text):
    B = []
    if re.search(r'\bOR\b', t.split('\n')[0] + t.split('\n')[1] if len(t.split('\n')) > 1 else t):
        B.append('`OR`: the **odds ratio** for each predictor. 1 = no effect; above 1 = higher odds of the outcome; below 1 = lower odds. For example, 1.5 means the odds are 1.5 times as high.')
        B.append('`2.5 %` and `97.5 %`: the ends of the 95% confidence interval, the plausible range for the true odds ratio. If it doesn’t include 1, the effect is real.')
        for l in t.split('\n'):
            m = re.match(r'(\S+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*$', l)
            if m and m.group(1) != '(Intercept)':
                n_, o, lo, hi = m.groups()
                inc = val(lo) <= 1 <= val(hi)
                B.append(f'`{n_}`: OR = {f2(o)} (from {f2(lo)} to {f2(hi)}): {"includes 1, so no clear effect" if inc else ("odds " + (f"{f2(o)} times as high" if val(o) > 1 else f"{round((1 - val(o)) * 100)}% lower") + "; a real effect")}.')
        return B, None
    B.append('`2.5 %` and `97.5 %`: the lower and upper ends of the **95% confidence interval** for each estimate, the range of plausible values for the true number in the population.')
    B.append('If an interval includes 0, “no effect” is still plausible; if it doesn’t, the effect is real.')
    for l in t.split('\n'):
        m = re.match(r'(\S+)\s+(-?[\d.]+(?:e[-+]?\d+)?)\s+(-?[\d.]+(?:e[-+]?\d+)?)\s*$', l)
        if m:
            n_, lo, hi = m.groups()
            if n_ == '(Intercept)':
                B.append(f'`(Intercept)`: from {f2(lo)} to {f2(hi)} (the starting point; usually not of interest).'); continue
            inc = val(lo) <= 0 <= val(hi)
            B.append(f'`{n_}`: from {f2(lo)} to {f2(hi)}: {"includes 0, so no clear effect" if inc else "doesn’t include 0, so a real effect"}.')
    return B, None


def h_summary(t, code_text):
    if not re.search(r'Min\.\s+1st Qu\.\s+Median\s+Mean\s+3rd Qu\.\s+Max\.', t): return None
    L = [l for l in t.split('\n') if l.strip()]
    i = next(i for i, l in enumerate(L) if 'Min.' in l)
    vals = L[i + 1].split() if i + 1 < len(L) else []
    names = ['Min.', '1st Qu.', 'Median', 'Mean', '3rd Qu.', 'Max.', "NA's"]
    hdr = L[i].split()
    has_na = "NA's" in L[i]
    d = dict(zip(names[:6] + (["NA's"] if has_na else []), vals))
    B = ['`summary()` gives six numbers that describe a number variable:']
    if d:
        B.append(f'`Min.` = {d.get("Min.")} and `Max.` = {d.get("Max.")}: the lowest and highest scores.')
        B.append(f'`1st Qu.` = {d.get("1st Qu.")}: the **first quartile**: a quarter of students score at or below this. `3rd Qu.` = {d.get("3rd Qu.")}: three quarters score at or below this. The middle half of students fall between the two.')
        B.append(f'`Median` = {d.get("Median")}: the middle score when everyone is lined up. `Mean` = {d.get("Mean")}: the average.'
                 + (' The mean and median are close, so the scores are fairly balanced.' if abs(val(d.get('Mean', 'nan')) - val(d.get('Median', 'nan'))) < .1 * (val(d.get('Max.', '1')) - val(d.get('Min.', '0')) or 1)
                    else ' The mean is pulled away from the median, a sign the scores are lopsided (skewed).'))
        if has_na: B.append(f"`NA's` = {d.get(chr(78) + 'A' + chr(39) + 's')}: how many students have no answer (missing).")
    return B, None


def h_str(t, code_text):
    m = re.search(r"'data\.frame':\s*(\d+) obs\. of\s+(\d+) variables?:", t)
    if not m: return None
    B = [f'`str()` shows the structure of the data: `{m.group(1)} obs.` = {m.group(1)} rows (one per student, an **observation**); `{m.group(2)} variables` = {m.group(2)} columns.',
         'Each `$` line is one column: its name, its **type**, then its first few values.',
         'Types: `int` = whole numbers, `num` = numbers that can have decimals, `chr` = text, `Factor` = categories (with the number of groups, its **levels**), `logi` = TRUE/FALSE.']
    for l in t.split('\n'):
        mm = re.match(r'\s*\$\s*(\w+)\s*:\s*(int|num|chr|Factor[^:]*|logi)', l)
        if mm: B.append(f'{vname(mm.group(1))} is stored as `{mm.group(2).strip()}`.')
    return B, None


def h_tibble(t, code_text):
    m = re.search(r'# A tibble:\s*(\d+) × (\d+)', t)
    if not m: return None
    B = [f'`# A tibble: {m.group(1)} × {m.group(2)}`: a table with {m.group(1)} rows and {m.group(2)} columns (a **tibble** is the tidyverse’s kind of data frame).',
         'The row under the column names shows each column’s type: `<chr>` = text, `<dbl>` = numbers with decimals, `<int>` = whole numbers, `<fct>` = categories, `<lgl>` = TRUE/FALSE.']
    return B, None


def h_describe(t, code_text):
    if not re.search(r'^\s*(vars\s+)?n\s+mean\s+sd', t, re.M): return None
    B = ['Each row is one variable; each column is one description of it:',
         '`n`: number of students with an answer. `mean`: the average. `sd`: the **standard deviation**, how far scores typically sit from the average.',
         '`median`: the middle score. `min` / `max`: lowest and highest.']
    if 'trimmed' in t: B.append('`trimmed`: the average after dropping the most extreme 10% at each end. `mad`: a spread measure that ignores outliers. `range`: max − min.')
    if 'skew' in t: B.append('`skew`: lopsidedness (0 = balanced; positive = a long tail of high scores; negative = a long tail of low scores). `kurtosis`: how heavy the tails are (0 = like a normal curve).')
    if ' se' in t: B.append('`se`: the **standard error** of the mean, how much the average would wobble from sample to sample.')
    return B, None


def h_cormatrix(t, code_text):
    L = [l for l in t.split('\n') if l.strip()]
    if len(L) < 3: return None
    if L[0].strip().startswith('partial correlations'): L = L[1:]
    hdr = L[0].split()
    if not hdr or any(isnum(h) for h in hdr): return None
    rows = [l.split() for l in L[1:]]
    if not all(len(r) == len(hdr) + 1 and all(isnum(x) for x in r[1:]) for r in rows): return None
    if not all(r[0] in hdr for r in rows): return None
    diag = [val(r[1 + hdr.index(r[0])]) for r in rows]
    if not all(abs(d - 1) < 1e-6 for d in diag): return None
    part = 'partial' in t
    B = [f'This is a **{"partial " if part else ""}correlation matrix**: each number is the correlation (r, from −1 to 1) between the row variable and the column variable'
         + (', after removing the influence of the controlled variable' if part else '') + '.',
         'The `1.00`s on the diagonal are each variable with itself; ignore them. The table is a mirror image, so you only need one half.',
         'Rough guide: .1 small, .3 medium, .5 large. Negative = as one goes up, the other goes down.']
    best = None
    for r in rows:
        for j, c in enumerate(hdr):
            if c != r[0] and hdr.index(c) > hdr.index(r[0]):
                x = val(r[1 + j])
                if best is None or abs(x) > abs(best[2]): best = (r[0], c, x)
    if best: B.append(f'The strongest link here: `{best[0]}` and `{best[1]}`, r = {f2(best[2])}.')
    return B, None


def h_rtest(t, code_text):
    if 'Correlation tests' not in t: return None
    m = re.search(r'(z|t) value\s+(-?[\d.]+)\s+with probability\s+<?\s*([\d.]+)', t)
    two = 'two independent' in t
    B = ['`psych::r.test` compares two correlations: ' + ('one from each of two separate groups.' if two else 'two that share a variable, from the same students.'),
         'The `Call:` line just repeats the numbers R was given (sample sizes and the correlations).']
    if m:
        B.append(f'`{m.group(1)} value {m.group(2)}`: how far apart the two correlations are, in standard errors (signal ÷ noise). Beyond about ±2 is unusual.')
        B.append(f'`with probability {m.group(3)}`: this is the **p-value** ({fp(m.group(3))}). ' + ('Below .05: the correlations really differ.' if small(m.group(3)) else 'Above .05: no clear evidence the two correlations differ.'))
    return B, None


def h_misc(t, code_text):
    if 'Non-constant Variance Score Test' in t:
        m = re.search(r'Chisquare = ([\d.]+), Df = (\d+), p = ([\d.e\-]+)', t)
        B = ['**Breusch-Pagan test** (`ncvTest`): checks whether prediction errors get bigger or smaller as the predicted score changes (**constant variance**, an assumption of regression).']
        if m:
            B.append(f'`Chisquare = {m.group(1)}`, `Df = {m.group(2)}`: the test value and its degrees of freedom.')
            B.append(p_line(m.group(3), assumption=True))
        return B, None
    if 'D-W Statistic' in t:
        m = re.search(r'\n\s*(\d+)\s+(-?[\d.]+)\s+([\d.]+)\s+([\d.]+)', t)
        B = ['**Durbin-Watson test**: checks whether neighboring rows’ errors are related (**independence**).']
        if m:
            B.append(f'`Autocorrelation` = {m.group(2)}: how related neighboring errors are (0 = not at all). `D-W Statistic` = {m.group(3)}: runs from 0 to 4; about 2 = independent.')
            B.append(p_line(m.group(4), assumption=True))
        return B, None
    if 'Loadings:' in t:
        B = ['`Loadings`: each number is how strongly a question goes with a factor (like a correlation, from −1 to 1). Each column (`ML1`, `ML2`, …) is one factor found by the analysis.',
             'Blank cells are small loadings (below 0.3) that R hides to make the pattern easier to see. Look for which questions load together: they measure the same thing.',
             'A negative loading means the question runs the opposite way (often a reverse-worded item).',
             '`SS loadings`: how much variation each factor explains. `Proportion Var`: that as a share of all the variation. `Cumulative Var`: the running total.']
        m = re.search(r'Cumulative Var\s+(.+)', t)
        if m: B.append(f'Together, the factors explain {round(val(m.group(1).split()[-1]) * 100)}% of the variation in the questions.')
        return B, None
    if re.search(r'^\s*Pillai\s+Wilks', t, re.M):
        return (['This compares the four MANOVA test values on the same data: `Pillai`, `Wilks` (Wilks’ lambda: lower = bigger differences), `Hotelling-Lawley` and `Roy`.',
                 'Each is turned into an `approx F` (signal ÷ noise). They usually agree; Pillai is the safest to report because it holds up best when assumptions are shaky.'], None)
    return None


def h_counts(t, code_text):
    """Crosstabs of counts: header of group names, rows of whole numbers."""
    L = [l for l in t.split('\n') if l.strip()]
    if len(L) < 2 or len(L) > 12: return None
    if re.search(r'[a-df-z]{3,}', ' '.join(L[1:]).split() and '' or ''): pass
    hdr = L[0].split()
    body = [l.split() for l in L[1:]]
    if not all(len(r) == len(hdr) + 1 and all(re.fullmatch(r'\d+', x) for x in r[1:]) for r in body): return None
    if len(body) < 2: return None
    return (['This is a table of **counts**: each number is how many students fall in that row-and-column combination.',
             'Rows are one variable’s groups, columns are the other’s. Compare counts across a row (or turn them into percentages) to see whether the groups differ.'], None)


HANDLERS = [h_named, h_htest, h_rtest, h_coef, h_emmeans, h_tukey, h_effsize, h_misc, h_anova, h_summary, h_str, h_tibble, h_describe, h_cormatrix, h_ci, h_counts]


def classify(t):
    if re.search(r'^\s*data:', t, re.M): return [h_htest]
    if 'Correlation tests' in t: return [h_rtest]
    if 'Tukey multiple comparisons' in t: return [h_tukey]
    if re.search(r"Cohen's d|Eta2|Hedges|rank biserial|Cramer's V|phi \(adj", t): return [h_effsize]
    if re.search(r'Estimate\s+Std\. Error', t) and 'emmean' not in t: return [h_coef]
    if re.search(r'^\s*contrast\b', t, re.M) or re.search(r'emmean', t): return [h_emmeans]
    if re.search(r'Non-constant|D-W Statistic|Loadings:|^\s*Pillai\s+Wilks', t, re.M): return [h_misc]
    if 'model term' in t: return [h_joint]
    if re.search(r'Pr\(>F\)|Pr\(>Chisq?\)|p\.value|Repeated-Measures ANOVA', t) and re.search(r'\bDf\b|\bdf\b|npar|NumDF', t): return [h_anova]
    if 'Min.' in t and '1st Qu.' in t: return [h_summary]
    if "'data.frame'" in t: return [h_str]
    if '# A tibble' in t: return [h_tibble]
    if re.search(r'^\s*(vars\s+)?n\s+mean\s+sd', t, re.M): return [h_describe]
    if re.search(r'2\.5 ?%', t): return [h_ci]
    return [h_named, h_cormatrix, h_counts]


def readout(t, code_text=''):
    for h in classify(t):
        try:
            r = h(t, code_text)
        except Exception as e:  # never break the build
            r = None
        if r and r[0]:
            return r
    return None


def render(B, S):
    items = ''.join(f'<li>{md(b)}</li>' for b in B if b)
    so = f'<p class="ro-so"><strong>In short:</strong> {md(S)}</p>' if S else ''
    return f'<div class="readout"><p class="ro-h">How to read this output</p><ul>{items}</ul>{so}</div>'


def annotate(h):
    """Add a reading box after each statistical output in a chapter's HTML."""
    out, last = [], 0
    for m in re.finditer(r'<pre class="output"[^>]*><code>(.*?)</code></pre>', h, re.S):
        t = html.unescape(re.sub('<[^>]+>', '', m.group(1)))
        before = h[max(0, m.start() - 4000):m.start()]
        cm = list(re.finditer(r'<pre class="sourceCode r">(.*?)</pre>', before, re.S))
        code_text = html.unescape(re.sub('<[^>]+>', '', cm[-1].group(1))) if cm else ''
        r = readout(t, code_text)
        out.append(h[last:m.end()])
        if r: out.append('\n' + render(*r))
        last = m.end()
    out.append(h[last:])
    return ''.join(out)
