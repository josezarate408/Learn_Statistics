A = [
("The paired t-test: the same people twice@@Mental health knowledge rose by about", r"""
```{r st12a, include=FALSE}
pp12 <- survey[!is.na(survey$mhl_post), ]
```

**Meet Maria.** Before the program she answered `r round(mean(pp12$mhl_pre))` of the 20 knowledge questions correctly (about average). After it, she's predicted to answer about `r f(mean(pp12$mhl_post - pp12$mhl_pre), 1)` more questions correctly: the average change across students.

**Why a paired test?** We compare each student **with herself**, before and after, not with other students. That removes the big differences between students (some just know more than others) and focuses on change.

**Picture it:** weighing yourself before and after a vacation. What matters is **your** change, not how your weight compares with someone else's.

**Why is the difference positive?** R computed after − before (the first column minus the second). Scores went up, so the difference is positive.

**In plain words:** on average, students answered about `r f(mean(pp12$mhl_post - pp12$mhl_pre), 1)` more knowledge questions correctly after the program than before it.
"""),
("The independent-samples t-test: two separate groups@@Nearly identical, because", r"""
```{r st12b, include=FALSE}
m12s <- tapply(survey$help_intent, survey$condition, mean, na.rm = TRUE)
```

**Meet Maria and Jay.** Maria is in a CRMHL school, Jay in a control school. The typical CRMHL student rates their willingness to seek help at `r f(m12s["CRMHL"])` on the 1–7 scale; the typical control student at `r f(m12s["control"])`. CRMHL students are about `r f(m12s["CRMHL"] - m12s["control"])` points **higher**: more willing.

**Why is R's *t* negative if CRMHL is higher?** R subtracted control − CRMHL (control is listed first). Control is lower, so the result is negative. The minus sign is about the order, not the direction of the finding; say the direction in words.

**Why would CRMHL students be more willing?** The program aims to lower stigma and teach students where to get help, so it makes sense that they'd be readier to ask.

**Careful:** these are averages. Plenty of control students are more willing than plenty of CRMHL students.

**In plain words:** students in CRMHL schools were, on average, about `r f(m12s["CRMHL"] - m12s["control"])` points more willing to seek help than students in control schools.
"""),
]
