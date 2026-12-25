"""'The data in this chapter' box: the dataset and the exact variables each chapter uses."""
import re
CODEBOOK = [
 ('student_id', ['student_id'], "Each student's ID code", 'ID001 to ID600'),
 ('school_id', ['school_id'], 'Which school the student attends (20 schools, 30 students each)', 'S01 to S20'),
 ('condition', ['condition'], "Which program the student's school got", '"control" or "CRMHL"'),
 ('grade', ['grade'], 'The student\'s grade', '6, 7 or 8'),
 ('gender', ['gender'], 'The student\'s gender', 'girl, boy, nonbinary'),
 ('home_language', ['home_language'], 'Main language spoken at home', 'English, Spanish, Tagalog, Vietnamese, Other'),
 ('first_gen', ['first_gen'], 'Whether the student is first-generation (parents did not go to college)', 'TRUE or FALSE'),
 ('family_support', ['family_support'], 'How supported the student feels at home', '1 to 5 (higher = more support)'),
 ('stigma_pre', ['stigma_pre'], 'Stigma about mental health, before the program', '1 to 5 (higher = more stigma)'),
 ('mhl_pre', ['mhl_pre'], 'Mental health literacy: a knowledge quiz score, before the program', '0 to 20 (higher = more knowledge)'),
 ('stig1 to stig4', ['stig1', 'stig2', 'stig3', 'stig4'], 'The four stigma questions, after the program', '1 to 5 each'),
 ('stigma_post', ['stigma_post'], 'Stigma after the program (the average of stig1 to stig4)', '1 to 5 (higher = more stigma)'),
 ('mhl_post', ['mhl_post'], 'Mental health literacy: a knowledge quiz score, after the program', '0 to 20'),
 ('help_intent', ['help_intent'], 'Willingness to seek help if struggling', '1 to 7 (higher = more willing)'),
 ('sought_help', ['sought_help'], 'Whether the student actually went for help', '0 = no, 1 = yes'),
 ('sleep_hrs', ['sleep_hrs'], 'Hours of sleep on a school night', 'hours, e.g. 7.5'),
 ('counselor_visits', ['counselor_visits'], 'Visits to the school counselor this year', '0, 1, 2, …'),
]
EXTRA = {
 'followup': ('`school_followup.csv` adds one column, matched by `student_id`:',
              [('stigma_followup', ['stigma_followup'], 'Stigma six months after the program', '1 to 5')]),
 'attitudes': ('`school_attitudes.csv` (`att` in the code) holds twelve questionnaire items for each student:',
               [('stig1 to stig4', ['stig1', 'stig2', 'stig3', 'stig4'], 'Stigma questions', '1 to 5 each'),
                ('open1 to open4', ['open1'], 'Openness to talking about mental health', '1 to 5 each (open4 is worded backwards)'),
                ('peer1 to peer4', ['peer1'], "What the student thinks friends believe about mental health", '1 to 5 each')]),
}
# chapters that make claims about a population from our sample (p-values, confidence intervals)
INFER = {'05', '06', '07', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '27', '28', '29'}
SAMPLE_NOTE = ("**Sample, not population.** These 600 students are a **sample**: the students we actually measured. "
               "The **population** is everyone we care about: all middle-school students like them. We can't survey them all, "
               "so every p-value and confidence interval in this chapter uses the sample to make an educated guess about the population.")
SPECIAL = {
 '09': ("**Samples from our dataset.** In real research you only get one sample. To *see* what sampling does, this chapter flips it around: "
        "we **pretend our 600 students are the whole population** (so we know the true answer) and use R's `sample()` to draw many small "
        "samples, such as 25 students at a time, from the dataset. Then we watch how those samples bounce around the truth."),
 '26': ("**Samples from our sample.** The 600 students are already a sample from a bigger population. Resampling treats this sample as a "
        "stand-in for the population and uses R's `sample()` to draw thousands of new samples **from our own dataset**, to see how much "
        "a result would wobble from sample to sample."),
 '25': ("**Sample, not population.** Our 600 students are a sample. When you run many analyses on one sample, some results look "
        "important just by the luck of who happened to be in it; this chapter shows how that fools people."),
}
def used_in(text):
    code = ' '.join(re.findall(r'```\{r[^}]*\}\n(.*?)\n```', text, re.S)) + ' ' + ' '.join(re.findall(r'`([^`\n]+)`', text))
    return lambda names: any(re.search(r'\b' + n + r'\b', code) for n in names)
def rows(entries, has):
    return [item(label, what, vals) for label, names, what, vals in entries if has(names)]
def item(label, what, vals):
    return f'- `{label}`: {what[0].lower() + what[1:]}. *Values:* {vals}'
def databox(cid, body):
    has = used_in(body)
    main = rows(CODEBOOK, has)
    if 'school_attitudes' in body or re.search(r'\batt\b', body):
        main = [r for r in main if not r.startswith('- `stig1')]
    if not main and 'school_attitudes' not in body: return body
    raw = 'school_survey_raw' in body
    out = ['::: {.qdata}', '**The data in this chapter**', '']
    if raw:
        out.append('We start from `school_survey_raw.csv`, the **messy** version of our school mental-health survey, and clean it into `survey`: '
                   '**600 students** from **20 middle schools**, one row per student. The columns are:')
    elif not main:
        out.append('We use the same **600 students** from **20 middle schools** as the rest of the book, one row per student. '
                   'This chapter needs their answers to each questionnaire item, which live in a separate file.')
    else:
        out.append('We use `survey`, our school mental-health survey (the file `school_survey.csv`): **600 students** from **20 middle schools**, '
                   'one row per student and one column per variable. Half the schools taught the CRMHL program and half didn\'t (control). '
                   'This chapter uses these columns:')
    if main:
        out += [''] + main
    for key, (intro, ents) in EXTRA.items():
        r = rows(ents, has) if key == 'followup' else ([item(l, w, v) for l, n, w, v in ents] if ('school_attitudes' in body) else [])
        if r: out += ['', intro, ''] + r
    if any(n in body for n in ('help_intent', 'stigma_post', 'mhl_post')) and not raw:
        out += ['', 'A few answers are missing (shown as `NA` in R), mostly from students who left before the end of the year.']
    note = SPECIAL.get(cid) or (SAMPLE_NOTE if cid in INFER else '')
    if note: out += ['', note]
    out += [':::', '']
    box = '\n'.join(out)
    m = re.search(r'(?m)^## ', body)
    if not m: return body.rstrip() + '\n\n' + box
    return body[:m.start()] + box + '\n' + body[m.start():]
