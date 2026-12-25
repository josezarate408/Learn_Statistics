Counselor visits are badly skewed: most students have none, a few have many. Willingness is a 1–7 rating, where the gap between 3 and 4 may not equal the gap between 6 and 7. When data like these break the assumptions of t-tests and ANOVA, **non-parametric tests** step in. They work on **ranks**, so extreme values and odd shapes can't distort them.

::: {.qnote}
**The whole chapter in one breath:** replace every score with its **rank**, then run the familiar comparison on the ranks. Two independent groups → **Wilcoxon rank-sum**; the same people twice → **Wilcoxon signed-rank**; three or more groups → **Kruskal–Wallis**; the same people three or more times → **Friedman's ANOVA**. Report an effect size with each.
:::

::: {.qprev}
Chapter 18 combined between and within factors in ANOVA. Chapter 19 covers the rank-based versions of these comparisons, for data that ANOVA's assumptions don't fit.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| non-parametric test | a test that doesn't assume a normal distribution; usually works on ranks. |
| rank | a value's place in line: 1st, 2nd, 3rd… Ties share the average rank. |
| Wilcoxon rank-sum (Mann–Whitney) | compares two independent groups. Gives *W*. |
| Wilcoxon signed-rank | compares the same people's two scores. Gives *V*. |
| Kruskal–Wallis | compares three or more independent groups. Gives *H* (a χ² value). |
| Friedman's ANOVA | compares three or more related measurements. Gives χ²~F~. |
| effect size *r* | *z* ÷ √N: 0.1 small, 0.3 medium, 0.5 large. |
:::

::: {.qproblem}
**Do the program's effects hold up without assuming normal data?** We'll re-test visits, knowledge, willingness and stigma with rank-based tests.
:::

