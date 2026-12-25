## Page: Comparing two independent conditions: the Wilcoxon rank-sum test

:::: {.qpage}
::: {.qstep}
**Theory.** Put all students from both groups in one line, sorted by counselor visits, and rank them (ties share the average rank). Then add up the ranks in each group.

- **What this means:** if the program made no difference, both groups' ranks would be mixed together and their rank sums would match their sizes. If one group's ranks are mostly high, its sum is too big to be luck.
- R reports *W*, a rank-sum statistic (the same test is also called the **Mann–Whitney** test).
:::

::: {.qstep}
**Inputting data and provisional analysis.** Long format (group column + score column). Look at the medians first:

```{r n19_med}
tapply(survey$counselor_visits, survey$condition, median)
tapply(survey$counselor_visits, survey$condition, mean)
```

**Running the analysis:**

```{r n19_rs}
wr <- wilcox.test(counselor_visits ~ condition, data = survey, exact = FALSE)
wr
```

- **What this means:** W = `r format(wr$statistic, big.mark = ",")`, p-value = `r f(wr$p.value, 2)`. No evidence the program changed how often students visited the counselor; both groups' medians are 0.
:::

::: {.qstep}
**Calculating an effect size:** turn the p-value into a z-score, then *r* = z ÷ √N:

```{r n19_r}
z <- qnorm(wr$p.value / 2); abs(z) / sqrt(nrow(survey))
```

- **What this means:** *r* = `r f(abs(qnorm(wr$p.value / 2)) / sqrt(600), 2)`, essentially zero.

**Writing the results:**

> Counselor visits did not differ between CRMHL (*Mdn* = 0) and control students (*Mdn* = 0), *W* = `r format(wr$statistic, big.mark = ",")`, *p* = `r nz(wr$p.value, 2)`, *r* = `r nz(abs(qnorm(wr$p.value / 2)) / sqrt(600), 2)`.
:::
::::

<details class="check"><summary>For a rank-sum test, which summary should you report for each group: the mean or the median?</summary><div>The median, since the test is based on ranks rather than means.</div></details>

