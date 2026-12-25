A = [
("Test of independence: are two variables related?@@Expected: about 89.8 CRMHL students", r"""
```{r st11, include=FALSE}
pr11s <- prop.table(table(survey$condition, survey$sought_help), 1)[, "1"]
```

**Meet Maria and Jay.** Maria is in a CRMHL school; Jay is in a control school. Out of every 100 students like Maria, about `r round(100 * pr11s["CRMHL"])` sought help from a counselor. Out of every 100 like Jay, about `r round(100 * pr11s["control"])` did.

**What "independent" would mean:** if the program made no difference, knowing a student's school would tell you nothing about whether they sought help, and both groups would sit near the overall rate (about 32%). Instead, CRMHL students sought help more often, so the two variables are **related**.

**Picture it:** a weather forecast. A `r round(100 * pr11s["CRMHL"])`% chance of rain versus a `r round(100 * pr11s["control"])`% chance. Neither tells you for sure whether it will rain on a given day, but one is clearly more likely.

**Careful:** χ² tells you the rates differ by more than chance; it doesn't say how big the difference is. That's what the percentages (and Cramér's *V*) are for. And it doesn't tell you whether Maria herself will seek help.

**In plain words:** students in CRMHL schools were more likely to seek help (about `r round(100 * pr11s["CRMHL"])` in 100 vs about `r round(100 * pr11s["control"])` in 100), and that difference is too large to be chance.
"""),
]
