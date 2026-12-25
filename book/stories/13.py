A = [
("Post hoc comparisons@@Each row is one pair:", r"""
```{r st13, include=FALSE}
m13s <- tapply(survey$help_intent, survey$group, mean, na.rm = TRUE)
```

**Meet four students, one from each group:** a continuing-generation student in a control school (typical willingness `r f(m13s["control, continuing-gen"])`), a first-generation student in a control school (`r f(m13s["control, first-gen"])`), a continuing-generation student in a CRMHL school (`r f(m13s["CRMHL, continuing-gen"])`) and a first-generation student in a CRMHL school (`r f(m13s["CRMHL, first-gen"])`).

**What *F* told us:** somewhere among these four, at least one group's average is different. It didn't say which.

**What Tukey adds:** it compares every pair. The CRMHL continuing-generation student is about `r f(m13s["CRMHL, continuing-gen"] - m13s["control, continuing-gen"])` points more willing than the control continuing-generation student. `diff` is always the first-named group minus the second, so a positive `diff` means the first group is higher.

**Picture it:** a smoke alarm going off (*F* is significant) tells you there's smoke somewhere in the house. Tukey walks room to room to find where.

**In plain words:** students in CRMHL schools were more willing to seek help than students in control schools with the same family background, whether or not they were first-generation.
"""),
]
