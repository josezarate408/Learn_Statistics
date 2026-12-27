"""'The study' box that opens every chapter: the CRMHL study, this chapter's question,
the variables (with coding) and the first rows of the raw data."""
import re, os
from databox import CODEBOOK, EXTRA

STORY = ("A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** "
         "helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught "
         "the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept "
         "the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 "
         "to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the "
         "start and end of the year; school records added counselor visits, and students were surveyed once more six months later. "
         "Notice that the program was given to **whole schools**, not to individual students.")

Q = {
 '00a': "With 600 students' answers in hand, can we tell whether the program worked just by looking? Why do we need statistics at all?",
 '00b': "How do we get the survey into R and take a first look at it?",
 '00c': "How do we pick out, sort and summarize just the parts of the survey we need?",
 '00d': "The survey came back from the online form messy: extra header rows, typos and impossible values. How do we clean it into data we can trust?",
 '01': "How was this study designed, and what kinds of variables did it measure?",
 '02': "What does a typical student look like, and how much do students differ from one another?",
 '03': "How unusual is one student's score, and how can we compare scores measured on different scales?",
 '04': "How can pictures show the patterns in the survey at a glance?",
 '04b': "Before testing anything, what's in the survey: what's missing, what's unusual, and which questions are worth asking?",
 '08': "If we pick a student at random, how likely are different outcomes, such as that they sought help?",
 '09': "If we had surveyed a different 600 students, how different would our results be?",
 '10': "Before we trust a test, are our variables shaped the way the tests expect?",
 '24': "Can we really say the program caused the changes we see? What else could explain them?",
 '25': "If we test many outcomes, how do we avoid fooling ourselves with lucky results?",
 '26': "How sure can we be about our results without relying on formulas?",
 '28': "Some students skipped questions. What do we do about missing answers, and are our measures trustworthy?",
 '29': "Instead of a p-value, how strongly should the data change our belief that the program helps?",
}
COLS = {
 '00a': ["condition", "stigma_post", "help_intent"], '00b': ["school_id", "condition", "grade", "gender"],
 '00c': ["condition", "grade", "sleep_hrs", "help_intent"], '01': ["condition", "gender", "grade", "stigma_post", "sought_help"],
 '02': ["condition", "sleep_hrs", "help_intent", "counselor_visits"], '03': ["stigma_post", "mhl_post"],
 '04': ["condition", "stigma_post", "help_intent", "sleep_hrs"], '04b': ["school_id", "condition", "stigma_post", "help_intent", "counselor_visits"], '05': ["stigma_post", "help_intent"],
 '06': ["condition", "stigma_post", "family_support", "help_intent"], '07': ["family_support", "stigma_post", "help_intent"],
 '08': ["condition", "gender", "sought_help"], '09': ["sleep_hrs", "stigma_post"], '10': ["condition", "sleep_hrs", "counselor_visits", "help_intent"],
 '11': ["sleep_hrs", "sought_help"], '12': ["condition", "help_intent", "mhl_pre", "mhl_post", "sought_help"],
 '20': ["home_language", "sought_help"], '13': ["condition", "first_gen", "help_intent"], '14': ["condition", "stigma_pre", "stigma_post"],
 '15': ["condition", "first_gen", "help_intent"], '16': ["condition", "first_gen", "grade", "help_intent"],
 '19': ["condition", "counselor_visits"], '21': ["condition", "stigma_post", "mhl_post", "help_intent"],
 '23': ["condition", "stigma_pre", "family_support", "sought_help"], '24': ["school_id", "condition", "stigma_pre", "stigma_post"],
 '25': ["condition", "stigma_post", "mhl_post", "help_intent", "sleep_hrs"], '26': ["condition", "help_intent", "sleep_hrs"],
 '27': ["school_id", "condition", "stigma_post"], '28': ["stig1", "stig2", "stigma_post", "mhl_post", "help_intent"],
 '29': ["condition", "sought_help", "help_intent"],
}
SPECIAL_CODE = {
 '00d': 'raw0 <- read.csv("school_survey_raw.csv", check.names = FALSE)[-(1:2), ]\nknitr::kable(head(raw0[, c("Student ID", "Condition", "Grade", "Sleep", "HelpIntent")], 8), row.names = FALSE)',
 '17': 'f0 <- merge(survey[, c("student_id", "condition", "stigma_pre", "stigma_post")], read.csv("school_followup.csv"), by = "student_id")\nknitr::kable(head(f0[f0$condition == "CRMHL", ], 8), row.names = FALSE)',
 '18': 'f0 <- merge(survey[, c("student_id", "condition", "stigma_pre", "stigma_post")], read.csv("school_followup.csv"), by = "student_id")\nknitr::kable(head(f0, 8), row.names = FALSE)',
 '22': 'knitr::kable(head(read.csv("school_attitudes.csv")[, 1:7], 8), row.names = FALSE)',
}
SPECIAL_VARS = {
 '00d': "The same survey, but straight from the online form: column names like `Sleep` and `HelpIntent`, two extra header rows, and some typos you'll find and fix.",
 '17': None, '18': None, '22': None,
}

def project_questions(cid):
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "projects", f"{cid}.md")
    return re.findall(r"\*\*Our question:\*\* (.+)", open(p).read()) if os.path.exists(p) else []

def var_lines(cols, cid):
    book = {n: (lab, what, vals) for lab, names, what, vals in CODEBOOK for n in names}
    for lab, ents in EXTRA.values():
        for l, names, what, vals in ents: book.setdefault(names[0], (l, what, vals))
    extra = {'stigma_followup': ('stigma_followup', 'Stigma six months after the program', '1 to 5'),
             'stig1': ('stig1 to stig4', 'The four stigma statements, after the program', '1 to 5 each'),
             'open1': ('open1 to open4', 'Openness to talking about mental health', '1 to 5 each'),
             'peer1': ('peer1 to peer4', 'What students think their friends believe', '1 to 5 each')}
    seen, out = set(), []
    for c in cols:
        lab, what, vals = extra.get(c) or book.get(c, (c, c, ''))
        if lab in seen: continue
        seen.add(lab)
        out.append(f"- `{lab}`: {what[0].lower() + what[1:]}. *Coded:* {vals}")
    return out

def studybox(cid, body):
    qs = project_questions(cid) or ([Q[cid]] if cid in Q else [])
    if cid in ('17', '18'): cols = ["condition", "stigma_pre", "stigma_post", "stigma_followup"]
    elif cid == '22': cols = ["stig1", "open1", "peer1"]
    else: cols = COLS.get(cid, [])
    if not qs and not cols: return body
    out = ["::: {.qstudy}", "**The study**", "", STORY, ""]
    if cid not in ("00a", "00b"):
        out += ["**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as \"and then\").", ""]
    if qs:
        if len(qs) == 1: out += [f"**This chapter's question:** {qs[0]}", ""]
        else: out += ["**This chapter's questions:**", ""] + [f"{i}. {q}" for i, q in enumerate(qs, 1)] + [""]
    if cid in SPECIAL_VARS and SPECIAL_VARS[cid]:
        out += [f"**The variables:** {SPECIAL_VARS[cid]}", ""]
    elif cols:
        out += ["**The variables we'll use:**", ""] + var_lines(cols, cid) + [""]
    if cid == '01':
        out += [":::", ""]
        box = "\n".join(out); m = re.search(r'(?m)^## ', body)
        return body[:m.start()] + box + "\n" + body[m.start():] if m else body
    n = {'17': "first 8 CRMHL students", '00d': "first 8 rows of the raw file", '22': "first 8 of 600 students"}.get(cid, "8 of the 600 students, 4 from control schools and 4 from CRMHL schools")
    out += [f"**The raw data** ({n}; `NA` means the student skipped that question):", ""]
    code = SPECIAL_CODE.get(cid) or ('knitr::kable(survey[c(1:4, which(survey$condition == "CRMHL")[1:4]), c("student_id", ' + ", ".join(f'"{c}"' for c in cols) + ')], row.names = FALSE)')
    out += ["```{r study_" + cid + ", echo=FALSE}", code, "```", ":::", ""]
    box = "\n".join(out)
    m = re.search(r'(?m)^## ', body)
    if not m: return body.rstrip() + "\n\n" + box
    return body[:m.start()] + box + "\n" + body[m.start():]
