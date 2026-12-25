Did CRMHL students' stigma drop after the program, and did it **stay** down six months later? When the **same people** are measured three or more times, you need **repeated-measures ANOVA**. It's more sensitive than comparing separate groups, but it comes with one extra assumption: **sphericity**.

::: {.qnote}
**The whole chapter in one breath:** repeated-measures ANOVA removes the differences **between** people and tests whether the means change across conditions or times. Check **sphericity** with epsilon and correct the degrees of freedom (Greenhouse–Geisser), or use a multilevel model, which doesn't need it. Report the corrected F and generalized η².
:::

::: {.qprev}
Chapter 15 crossed several between-group factors. Chapter 16 measures the same people repeatedly.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| repeated measures (within subjects) | the same people measured under every condition or at every time. |
| sphericity | the differences between every pair of conditions have about the same spread. |
| epsilon (ε) | how far from sphericity the data are: 1 = perfect; lower = worse. |
| Greenhouse–Geisser correction | shrinks the degrees of freedom by ε to fix a sphericity violation. |
| SS~W~ (within-participant) | spread of each person's scores around their own mean. |
| generalized η² (ges) | an effect size that can be compared across designs. |
:::

::: {.qproblem}
**Did CRMHL students' stigma change over time, and did the change last?** We'll analyze stigma before, after and 6 months later for the same students.
:::

