"""Cross-reference helpers: map old (v1) chapter numbers to the final book, and chapter bridges."""
import re
V1 = {'1': '0.1', '2': '1', '3': '0.2', '4': '0.3', '5': '2', '6': '4', '7': '0.4', '8': '8', '9': '9', '10': '9',
      '11': '20', '12': '12', '13': '13', '14': '6', '15': '15', '16': '23', '17': '24', '18': '25', '19': '26',
      '20': '27', '21': '28', '22': '29'}
FILES = {'01-why-statistics': '00a-why-statistics', '02-research-design': '01-basic-concepts',
         '03-getting-started-r': '00b-getting-started-r', '04-more-r': '00c-more-r', '05-descriptives': '02-descriptives',
         '06-graphs': '04-graphs', '07-cleaning': '00d-cleaning', '08-probability': '08-probability',
         '09-estimation': '09-sampling-inference', '10-hypothesis-testing': '09-sampling-inference',
         '11-categorical': '20-chi-square', '12-comparing-two-means': '12-two-sample', '13-anova': '13-one-way-anova',
         '14-regression': '06-linear-regression', '15-factorial-anova': '15-two-way-anova', '16-logistic': '23-logistic',
         '17-bias-causation': '24-bias-causation', '18-honest-analysis': '25-honest-analysis',
         '19-resampling': '26-resampling', '20-multilevel': '27-multilevel',
         '21-missing-measurement': '28-missing-measurement', '22-bayesian': '29-bayesian'}
# phrase-level fixes where the topic moved to a different chapter than the rest of its old chapter
PHRASES = [
    ("Chapter 7's z-scores", "Chapter 3's z-scores"), ("(Chapter 8's 68% rule)", "(Chapter 3's 68% rule)"),
    ("estimated from the sample (Chapters 9, 12)", "estimated from the sample (Chapters 9 and 11)"),
    ("for ANOVA and regression (Chapters 13–14)", "for ANOVA and regression (Chapters 6 and 13)"),
    ("Wilcoxon test** (Chapter 12)", "Wilcoxon test** (Chapter 19)"),
    ("(or, in Chapter 21, a reliability index)", "(or, in Chapter 22, a reliability index)"),
    ("Chapters 10–16 found relationships", "Chapters 5–23 found relationships"),
    ("(Chapters 16 and 20)", "(Chapters 23 and 27)"),
]

def remap_v1(t):
    for a, b in PHRASES:
        t = t.replace(a, '\x00' + b.replace('Chapter', 'Ch\x01'))
    t = re.sub(r'\bChapter (\d+)\b(?!\.\d)', lambda m: 'Chapter ' + V1.get(m.group(1), m.group(1)), t)
    t = re.sub(r'\bCh (\d+)\b(?!\.\d)', lambda m: 'Ch ' + V1.get(m.group(1), m.group(1)), t)
    t = re.sub(r'\bChapters (\d+)( and |, |–)(\d+)\b', lambda m: f"Chapters {V1.get(m.group(1), m.group(1))}{m.group(2)}{V1.get(m.group(3), m.group(3))}", t)
    t = re.sub(r'\]\((\d\d-[a-z-]+)\.html', lambda m: '](' + FILES.get(m.group(1), m.group(1)) + '.html', t)
    return t.replace('\x00', '').replace('Ch\x01', 'Chapter')

NEXT = {
 '00a': "start using R, the free program we'll use to analyze data",
 '00b': "move from single commands to whole data files and projects",
 '00c': "clean a messy data file, step by step",
 '00d': "meet the basic ideas of statistics: variables, samples and study designs",
 '01': "describe a set of scores with a few numbers",
 '02': "place a score inside its distribution with z-scores and the normal curve",
 '03': "draw graphs that show what numbers hide",
 '04': "explore a new data set before testing anything: exploratory data analysis",
 '04b': "measure how two variables move together with Pearson's correlation",
 '05': "predict one variable from others with linear regression",
 '06': "find the link between two variables while holding a third steady (partial correlation)",
 '07': "learn the language of chance: probability",
 '08': "learn about a whole population from one sample",
 '09': "check the assumptions that every test leans on",
 '10': "test one group against a known value",
 '11': "compare two groups or two time points",
 '12': "test categories and counts with chi-square, for more than two groups or any two categorical variables",
 '13': "compare groups after accounting for a covariate (ANCOVA)",
 '14': "study two factors at once and how they combine (two-way ANOVA)",
 '15': "go further, to three or more factors (factorial ANOVA)",
 '16': "analyze the same people measured several times (repeated-measures ANOVA)",
 '17': "mix between-group and repeated-measures factors (mixed designs)",
 '18': "use tests that rely on ranks when assumptions fail (non-parametric tests)",
 '19': "analyze several outcomes at once (MANOVA)",
 '20': "go back to averages and compare three or more groups at once with one-way ANOVA",
 '21': "find the hidden factors behind a set of questions, and check reliability",
 '22': "predict yes/no outcomes with logistic regression",
 '23': "ask when a relationship really means cause and effect",
 '24': "avoid fooling yourself during analysis",
 '25': "replace formulas with computer power (resampling)",
 '26': "handle students grouped in schools (multilevel models)",
 '27': "deal with missing answers and measurement error",
 '28': "answer the same questions the Bayesian way",
}

QPREV = {
 '00b': "Chapter 0.1 showed why statistics matters. Now we learn R, the program that will analyze all of it.",
 '00d': "Chapter 0.3 loaded whole data files. Real files are messy, so here's how to clean one, in the right order.",
 '01': "Part 0 got R ready and the data clean. Good numbers start with good design, so that's where we go now.",
 '02': "Chapter 1 covered variables, samples and designs. Now we describe the data: the middle, the spread, the shape and the connections.",
 '08': "Chapters 1–7 described data and relationships. Now we need the language of chance that every test uses: probability.",
 '10': "Chapter 9 explained p-values and confidence intervals. Before using them in real tests (Chapters 11–23 and beyond), we check that the tests' assumptions hold.",
 '15': "Chapters 13 and 14 compared groups defined by one variable. Chapter 15 crosses two variables.",
 '16': "Chapter 15 crossed two factors. Chapter 16 adds a third, and shows how the same logic extends to any number.",
 '17': "Chapters 13–16 compared groups of different people. Chapter 17 measures the same people repeatedly.",
 '20': "Chapter 12 compared two groups' percentages. Chapter 20 goes further: any number of groups or categories, with counts and the chi-square test.",
 '13': "Chapter 12 compared two groups' averages, and Chapter 20 handled categories. Now we compare the averages of three or more groups with one test: ANOVA.",
 '23': "Chapter 22 combined questionnaire items into measures. Now the outcome is yes or no: did the student seek help?",
}

# Chi-square moved from Chapter 20 to Chapter 13; Chapters 13-19 move up one. Sources keep the old numbers.
# Then Exploratory data analysis was added as Chapter 5, so every chapter from 5 on moves up one more.
_OLD = {13: 14, 14: 15, 15: 16, 16: 17, 17: 18, 18: 19, 19: 20, 20: 13}
NEWNUM = {k: (lambda d: d + 1 if d >= 5 else d)(_OLD.get(k, k)) for k in range(5, 30)}
def _n(a): return NEWNUM.get(a, a)
def _range(a, b, dash):
    s = sorted({_n(k) for k in range(a, b + 1)})
    if s == list(range(s[0], s[-1] + 1)): return f"{s[0]}{dash}{s[-1]}"
    return f"{_n(a)}{dash}{_n(b)}"
def renum(t):
    t = re.sub(r'\b(Chapters )(\d+)(–|-)(\d+)\b(?!\.\d)', lambda m: m.group(1) + _range(int(m.group(2)), int(m.group(4)), m.group(3)), t)
    def lst(m):
        nums = re.split(r'(, | and | or )', m.group(2))
        return m.group(1) + ''.join(str(_n(int(p))) if p.isdigit() else p for p in nums)
    t = re.sub(r'\b(Chapters )(\d+(?:(?:, | and | or )\d+)+)\b(?!\.\d|–)', lst, t)
    t = re.sub(r'\b(Chapter |Ch\.? )(\d+)\b(?!\.\d|–|-\d)', lambda m: m.group(1) + str(_n(int(m.group(2)))), t)
    return t
