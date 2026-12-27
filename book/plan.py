# New chapter id -> list of parts. ('pre',OLD) old intro; ('page',OLD,k); ('new',name); ('sec',OLD,prefix)
P = lambda o, *ks: [('page', o, k) for k in ks]
S = lambda o, *names: [('sec', o, x) for x in names]
ALL = lambda o, n: [('pre', o)] + P(o, *range(1, n + 1)) + S(o, 'Do it in R', 'Cheat sheet', 'Reading the output', 'Summary')
PLAN = {
 '00a': ALL('01', 7), '00b': ALL('03', 8), '00c': ALL('04', 8), '00d': ALL('07', 9),
 '01': [('pre', '02')] + [('new', f'c1-0{i}') for i in range(1, 10)] + S('02', 'Do it in R', 'Summary'),
 '02': [('pre', '05')] + P('05', 1, 2, 3, 4, 5, 6) + S('05', 'Do it in R', 'Reading the output', 'Summary'),
 '03': [('new', '03-intro')] + [('new', f'c3-{i:02d}') for i in range(1, 11)] + [('new', '03-summary')],
 '04b': [('new', 'eda-intro')] + [('new', f'eda-{i:02d}') for i in range(1, 9)] + [('new', 'eda-pr'), ('new', 'eda-summary')],
 '04': [('new', '04-intro'), ('new', 'g-anatomy'), ('new', 'g-geoms'), ('new', 'g-function'),
        ('new', 'g-scatter'), ('new', 'g-overplot'), ('new', 'g-hist'), ('page', '06', 3, 'Boxplots (box-whisker diagrams)'), ('new', 'g-density'), ('new', 'g-means'),
        ('page', '06', 4, 'Bar charts for counting categories'), ('new', 'g-themes'), ('new', 'g-save'), ('page', '06', 7)] + S('06', 'Do it in R', 'Summary'),
 '05': [('new', '05-intro'), ('new', 'c5-01'), ('new', 'c5-02'), ('new', 'c5-03'), ('page', '05', 8, "Pearson's correlation in R"), ('new', 'c-sig'), ('new', 'c5-04'), ('new', 'c5-05'), ('new', 'c5-06'), ('new', 'c5-07'), ('new', 'c5-08'), ('new', 'c-boot'), ('new', 'c-compare'), ('new', 'c-effect'), ('new', 'c5-09'), ('new', '05-summary')],
 '06': [('new', '06-intro'), ('new', 'c6-01'), ('new', 'c6-02'), ('new', 'c6-03'), ('new', 'r-predictor'), ('new', 'c6-04'), ('new', 'c6-05'), ('new', 'c6-06'), ('new', 'c6-07'), ('new', 'c6-08'), ('new', 'r-dummy'), ('new', 'r-compare'), ('new', 'r-diag'), ('new', 'r-assume'), ('new', 'r-general'), ('new', 'r-report'), ('new', 'c6-09')] + S('14', 'Do it in R') + [('new', '06-summary')],
 '07': [('new', '07-intro'), ('new', 'c7-01'), ('new', 'c7-02'), ('new', 'c7-03'), ('new', 'c7-04'), ('new', 'c7-05'), ('new', 'c7-06'), ('new', 'c7-07'), ('new', '07-summary')],
 '08': [('new', '08-intro')] + [('new', f'c8-0{i}') for i in range(1, 9)] + P('08', 4, 8) + [('new', 'c8-09')] + S('08', 'Do it in R') + [('new', '08-summary')],
 '09': [('new', '09-intro')] + [('new', f'c9-{i:02d}') for i in range(1, 10)] + [('new', 'tchif')] + P('10', 7, 8) + [('new', 'c9-real'), ('new', 'c9-10')] + S('10', 'Do it in R', 'Reading the output') + [('new', '09-summary')],
 '10': [('new', '10a-intro'), ('new', 'a-what'), ('new', 'a-parametric'), ('new', 'a-normal-visual'), ('new', 'a-normal-numbers'), ('new', 'a-shapiro'), ('new', 'a-levene'), ('new', 'a-outliers'), ('new', 'a-fixes'), ('new', 'a-checklist'), ('new', '10a-summary')],
 '11': [('new', 'c11-intro')] + P('12', 1) + [('new', f'c11-0{i}') for i in range(1, 9)] + P('09', 7) + [('new', 'c11-09'), ('new', 'c11-summary')],
 '12': [('new', 'c12-intro')] + [('new', f'c12-{i:02d}') for i in range(1, 12)] + [('new', 'c12-summary')],
 '13': [('new', 'c13-intro')] + [('new', f'c13-{i:02d}') for i in range(1, 9)] + [('new', 'av-contrast1'), ('new', 'av-contrast2'), ('new', 'c13-09'), ('new', 'c13-summary')],
 '14': [('new', 'anc-intro'), ('new', 'anc1'), ('new', 'anc2'), ('new', 'anc3'), ('new', 'anc4'), ('new', 'anc5'), ('new', 'anc-summary')],
 '15': [('new', '13-intro'), ('page', '15', 1, 'Theory of factorial ANOVA: two factors at once'), ('page', '15', 2), ('new', 'tw-graphs'), ('new', 'tw-regression'), ('new', 'tw-ss'), ('new', 'tw-procedure'), ('page', '15', 3, 'Fitting and interpreting a two-way ANOVA'), ('page', '15', 4, 'Unequal groups'), ('new', 'tw-simple'), ('new', 'tw-report'), ('new', '13-summary')],
 '16': [('new', 'c16-intro')] + [('new', f'c16-{i:02d}') for i in range(1, 8)] + [('new', 'c16-summary')],
 '17': [('new', 'c17-intro')] + [('new', f'c17-{i:02d}') for i in range(1, 8)] + [('new', 'c17-summary')],
 '18': [('new', 'mx-intro'), ('new', 'mx1'), ('new', 'mx2'), ('new', 'mx3'), ('new', 'mx4'), ('new', 'mx-summary')],
 '19': [('new', 'np-intro'), ('new', 'np1'), ('new', 'np2'), ('new', 'np3'), ('new', 'np4'), ('new', 'np5'), ('new', 'np-summary')],
 '20': [('new', 'c20-intro')] + [('new', f'c20-{i:02d}') for i in range(1, 8)] + [('new', 'c20-summary')],
 '21': [('new', 'mv-intro'), ('new', 'mv1'), ('new', 'mv2'), ('new', 'mv3'), ('new', 'mv4'), ('new', 'mv5'), ('new', 'mv-summary')],
 '22': [('new', 'fa-intro'), ('new', 'fa1'), ('new', 'fa2'), ('new', 'fa3'), ('new', 'fa4'), ('new', 'fa5'), ('new', 'fa6'), ('new', 'fa-summary')],
 '23': [('pre', '16')] + P('16', 1, 2, 3, 4, 5, 6) + [('new', 'lg-fit'), ('new', 'lg-z'), ('new', 'lg-models')] + [('new', 'lg-assume'), ('new', 'lg-diag'), ('page', '16', 8), ('new', 'lg-report'), ('new', 'lg-multi')] + S('16', 'Do it in R', 'Reading the output', 'Summary'), '24': ALL('17', 7), '25': ALL('18', 6), '26': ALL('19', 6),
 '27': [('pre', '20')] + P('20', 1, 2, 3) + [('new', 'ml-theory')] + P('20', 4, 5, 6, 7) + [('new', 'ml-fit'), ('new', 'ml-practical'), ('new', 'ml-steps'), ('new', 'ml-growth'), ('new', 'ml-report')] + S('20', 'Do it in R', 'Reading the output', 'Summary'), '28': ALL('21', 9), '29': ALL('22', 6),
}

# Step-by-step workflow page for each inferential chapter, placed before the end-of-chapter sections
import os as _os
for _cid in ['05', '06', '07', '11', '12', '20', '13', '14', '15', '16', '17', '18', '19', '21', '22', '23', '27']:
    if _os.path.exists(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), 'newpages', f'wf-{_cid}.md')) and ('new', f'wf-{_cid}') not in PLAN[_cid]:
        _items = PLAN[_cid]
        _k = next((i for i, it in enumerate(_items) if it[0] == 'sec'), len(_items))
        PLAN[_cid] = _items[:_k] + [('new', f'wf-{_cid}')] + _items[_k:]

# Extra pages (worked examples by hand, practice problems) added to older chapters,
# placed before the project page or the summary, whichever comes first.
EXTRA = {}
def _add_extra(cid, names):
    items = PLAN[cid]
    def stop(it):
        return ((it[0] == 'new' and (it[1].startswith('wf-') or 'summary' in it[1])) or
                (it[0] == 'sec' and it[2] == 'Summary'))
    k = next((i for i, it in enumerate(items) if stop(it)), len(items))
    PLAN[cid] = items[:k] + [('new', n) for n in names] + items[k:]
_dir = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), 'newpages')
for _cid in list(PLAN):
    _names = [n for n in (f'hand-{_cid}', f'pr-{_cid}') if _os.path.exists(_os.path.join(_dir, n + '.md'))]
    if _names and not any(('new', n) in PLAN[_cid] for n in _names):
        EXTRA[_cid] = _names
        _add_extra(_cid, _names)
