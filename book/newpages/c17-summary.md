## Summary

- In **repeated-measures ANOVA**, the same cases appear in every condition (**within subjects**). It removes stable **individual differences** from the error term, so it's usually much more powerful than a between-groups ANOVA of the same scores.
- Sums of squares: SS~Total~ = SS~Condition~ + SS~Participants~ + SS~Resid~. The residual is the participant × condition interaction. F = (SS~Cond~ ÷ (C − 1)) ÷ (SS~Resid~ ÷ [(P − 1)(C − 1)]). There's no F test for participants.
- Effect sizes: η² (partial, without individual differences) and **generalized η² (η²~G~)**, which keeps them in and is fairer for comparing studies.
- Design issues: **carryover** effects (handle with **counterbalancing**), or use **matched groups** (a **randomized blocks design**).
- Extra assumptions: **homogeneity of covariance** and **sphericity** (equal variances of all the pairwise differences). The test is **not robust** to violations. Check with **Mauchly's W**; correct with **Greenhouse-Geisser** or **Huynh-Feldt**. Collapsing levels or bigger samples can help.
- **Mixed designs** have both between-subjects and within-subjects factors. Between-subjects effects are tested against differences between participants; within-subjects effects against the residual.
- In R: `afex::aov_ez(id = , dv = , data = , within = , between = )`, with `emmeans` for follow-ups.
