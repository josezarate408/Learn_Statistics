# New chapter id -> list of parts. ('pre',OLD) old intro; ('page',OLD,k); ('new',name); ('sec',OLD,prefix)
P = lambda o, *ks: [('page', o, k) for k in ks]
S = lambda o, *names: [('sec', o, x) for x in names]
ALL = lambda o, n: [('pre', o)] + P(o, *range(1, n + 1)) + S(o, 'Do it in R', 'Cheat sheet', 'Reading the output', 'Summary')
PLAN = {
 '00a': ALL('01', 7), '00b': ALL('03', 8), '00c': ALL('04', 8), '00d': ALL('07', 9),
 '01': [('pre', '02')] + P('02', 1, 2, 3, 7, 4, 5, 6, 8) + S('02', 'Do it in R', 'Cheat sheet', 'Reading the output', 'Summary'),
 '02': [('pre', '05')] + P('05', 1, 2, 3, 4, 5, 6) + S('05', 'Do it in R', 'Reading the output', 'Summary'),
 '03': [('new', '03-intro'), ('new', 'distribution')] + P('05', 7) + P('08', 6, 7) + [('new', '03-summary')],
 '04': [('new', '04-intro'), ('new', 'g-anatomy'), ('new', 'g-geoms'), ('new', 'g-function'),
        ('new', 'g-scatter'), ('new', 'g-overplot'), ('new', 'g-hist'), ('page', '06', 3, 'Boxplots (box-whisker diagrams)'), ('new', 'g-density'), ('new', 'g-means'),
        ('page', '06', 4, 'Bar charts for counting categories'), ('new', 'g-themes'), ('new', 'g-save'), ('page', '06', 7)] + S('06', 'Do it in R', 'Summary'),
 '05': [('new', '05-intro'), ('new', 'c-look'), ('new', 'c-cov'), ('new', 'c-std'), ('new', 'sbs-r'), ('new', 'c-data'), ('page', '05', 8, "Pearson's correlation in R"), ('new', 'c-sig'), ('new', 'c-cause'), ('new', 'c-rank'), ('new', 'c-boot'), ('new', 'c-biserial'), ('new', 'c-compare'), ('new', 'c-effect'), ('new', '05-summary')],
 '06': [('new', '06-intro'), ('new', 'r-straight'), ('page', '14', 2, 'The method of least squares'), ('page', '14', 3), ('page', '14', 4, 'The intercept, and using the model'), ('page', '14', 7, 'Assessing the goodness of fit: sums of squares, R and R²'), ('new', 'r-predictor'), ('page', '14', 5, 'Multiple regression: the basics'), ('new', 'r-dummy'), ('page', '14', 6), ('new', 'r-adj'), ('new', 'r-compare'), ('new', 'r-diag'), ('new', 'r-assume'), ('new', 'r-general'), ('new', 'r-report')] + S('14', 'Do it in R') + [('new', '06-summary')],
 '07': [('new', '07-intro'), ('new', 'pc1'), ('new', 'pc2'), ('new', 'pc3'), ('new', 'pc4'), ('new', 'pc5'), ('new', '07-summary')],
 '08': [('pre', '08')] + P('08', 1, 2, 3, 4, 5, 8) + S('08', 'Do it in R', 'Summary'),
 '09': [('new', '09-intro')] + P('09', 1, 2, 3, 4, 5) + [('new', 'tchif')] + P('10', 1, 2, 3, 4, 5, 6, 7, 8) + S('10', 'Do it in R', 'Reading the output') + [('new', '09-summary')],
 '10': [('new', '10a-intro'), ('new', 'a-what'), ('new', 'a-parametric'), ('new', 'a-normal-visual'), ('new', 'a-normal-numbers'), ('new', 'a-shapiro'), ('new', 'a-levene'), ('new', 'a-outliers'), ('new', 'a-fixes'), ('new', 'a-checklist'), ('new', '10a-summary')],
 '11': [('new', '10-intro')] + P('12', 1) + [('new', 'whyt')] + P('12', 2) + [('new', 'sbs-onet')] + P('09', 6, 7) + P('11', 1) + [('new', 'sbs-oneprop'), ('new', '10-summary')],
 '12': [('new', '11-intro'), ('new', 'tm-look'), ('new', 'tm-rationale'), ('page', '12', 4, 'The independent t-test'), ('new', 'tm-indep-eq'), ('new', 'sbs-indt'), ('page', '12', 5), ('page', '12', 3, 'The dependent (paired) t-test'), ('new', 'tm-rm-errorbars'), ('new', 'tm-dep-eq'), ('new', 'sbs-paired'), ('page', '11', 2), ('new', 'sbs-twoprop'), ('new', 'tm-which')] + S('12', 'Do it in R', 'Reading the output') + [('new', '11-summary')],
 '13': [('pre', '13')] + P('13', 1, 2, 3) + [('new', 'sbs-anova'), ('page', '13', 8, 'ANOVA as regression')] + [('new', 'av-procedure'), ('page', '13', 4, 'The main analysis: a real example'), ('new', 'av-robust'), ('page', '13', 5), ('new', 'av-contrast1'), ('new', 'av-contrast2'), ('new', 'av-posthoc'), ('page', '13', 6, "Post hoc tests in R: Tukey's HSD"), ('new', 'av-report')] + S('13', 'Do it in R', 'Reading the output', 'Summary'),
 '14': [('new', 'anc-intro'), ('new', 'anc1'), ('new', 'anc2'), ('new', 'anc3'), ('new', 'anc4'), ('new', 'anc5'), ('new', 'anc-summary')],
 '15': [('new', '13-intro'), ('page', '15', 1, 'Theory of factorial ANOVA: two factors at once'), ('page', '15', 2), ('new', 'tw-graphs'), ('new', 'tw-regression'), ('new', 'tw-ss'), ('new', 'tw-procedure'), ('page', '15', 3, 'Fitting and interpreting a two-way ANOVA'), ('page', '15', 4, 'Unequal groups'), ('new', 'tw-simple'), ('new', 'tw-report'), ('new', '13-summary')],
 '16': [('new', '14-intro'), ('new', 'f1'), ('new', 'f2'), ('new', 'f3'), ('new', 'f4'), ('new', 'f5'), ('new', '14-summary')],
 '17': [('new', '15-intro'), ('new', 'rm1'), ('new', 'rm-theory'), ('new', 'rm-sphericity'), ('new', 'rm-oneway'), ('new', 'rm-factorial'), ('new', '15-summary')],
 '18': [('new', 'mx-intro'), ('new', 'mx1'), ('new', 'mx2'), ('new', 'mx3'), ('new', 'mx4'), ('new', 'mx-summary')],
 '19': [('new', 'np-intro'), ('new', 'np1'), ('new', 'np2'), ('new', 'np3'), ('new', 'np4'), ('new', 'np5'), ('new', 'np-summary')],
 '20': [('new', '16-intro')] + P('11', 3, 4, 5) + [('new', 'sbs-chi')] + P('11', 6, 7, 8) + S('11', 'Do it in R', 'Reading the output') + [('new', '16-summary')],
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
