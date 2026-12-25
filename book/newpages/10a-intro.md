Every test in the rest of this book makes a few promises about your data: that scores are roughly bell-shaped, that groups are equally spread out, that students don't influence each other. These promises are called **assumptions**. This chapter shows how to check them, how to report the checks, and what to do when one breaks.

::: {.qnote}
**The whole chapter in one breath:** check assumptions mostly with **pictures** (histograms, Q-Q plots, box plots) and **sizes** (skew, variance ratios), not just with p-values. When an assumption fails, fix the data only if it's wrong, then reach for a sturdier tool: Welch's tests, rank tests, the bootstrap or a transformation.
:::

::: {.qprev}
Chapter 9 explained p-values and confidence intervals. Before using them in real tests (Chapters 11–24), we check that the tests' assumptions hold.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| assumption | a condition a test needs for its p-values and intervals to be trustworthy. |
| parametric test | a test built on the normal distribution (t-tests, ANOVA, regression). |
| normality | values (or residuals) piling up in a rough bell shape. |
| homogeneity of variance | groups having about the same spread. Its opposite is **heteroscedasticity**. |
| independence | no student's score affects another's. |
| outlier | a value far away from the rest. |
| Shapiro–Wilk test | a test of whether data look normal. |
| Levene's test | a test of whether groups have equal spreads. |
| transformation | applying the same math (like a log) to every value to change the shape. |
:::

::: {.qproblem}
**Can we trust a t-test on counselor visits?** By the end of the chapter we'll have checked every assumption for visits and for willingness, and chosen what to do about the problems.
:::

