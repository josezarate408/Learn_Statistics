## Page: Comparing two independent conditions: the Wilcoxon rank-sum test

:::: {.qpage}
::: {.qstep}
**Theory.** This is the rank version of the independent t-test (Chapter 12). Put all students from both groups in one line, sorted by counselor visits, and rank them (ties share the average rank). Then add up the ranks in each group.

**A tiny example:** control students score 1, 3, 4 and CRMHL students 2, 5, 6. In one line: 1 (control) gets rank 1, 2 (CRMHL) rank 2, 3 rank 3, 4 rank 4, 5 rank 5, 6 rank 6. Control's rank sum = 1 + 3 + 4 = 8; CRMHL's = 2 + 5 + 6 = 13. CRMHL's ranks are higher, but with so few students that could easily be luck.

- **What this means:** if the program made no difference, both groups' ranks would be mixed together and their rank sums would match their sizes. If one group's ranks are mostly high, its sum is too big to be luck.
- R reports *W*, a rank-sum statistic (the same test is also called the **Mann–Whitney** test).
:::

::: {.qstep}
**Inputting data and provisional analysis.** Long format (group column + score column). Look at the medians first; `group_by()` and `summarise()` calculate a summary for each group. (Counselor visits are very skewed: most students have 0, a few have many, which is exactly when ranks help.)

```{r n19_med}
survey |>
  group_by(condition) |>
  summarise(median = median(counselor_visits), mean = mean(counselor_visits))
```

**Running the analysis.** `wilcox.test()` runs it; `exact = FALSE` uses a quick approximation for the p-value, needed when many students share the same score:

```{r n19_rs}
wr <- wilcox.test(counselor_visits ~ condition, data = survey, exact = FALSE)
wr
```

- **What this means:** W = `r format(wr$statistic, big.mark = ",")`, p-value = `r f(wr$p.value, 2)`. No evidence the program changed how often students visited the counselor; both groups' medians are 0.
:::

::: {.qstep}
**Calculating an effect size:** turn the p-value into a z-score, then *r* = z ÷ √N (N = total number of students). `qnorm()` finds the z-score that matches a probability; dividing the p-value by 2 handles the two tails:

```{r n19_r}
z <- qnorm(wr$p.value / 2); abs(z) / sqrt(nrow(survey))
```

- **What this means:** *r* = `r f(abs(qnorm(wr$p.value / 2)) / sqrt(600), 2)`, essentially zero.

**Writing the results:**

> Counselor visits did not differ between CRMHL (*Mdn* = 0) and control students (*Mdn* = 0), *W* = `r format(wr$statistic, big.mark = ",")`, *p* = `r nz(wr$p.value, 2)`, *r* = `r nz(abs(qnorm(wr$p.value / 2)) / sqrt(600), 2)`.
:::
::::

<details class="check"><summary>For a rank-sum test, which summary should you report for each group: the mean or the median?</summary><div>The median, since the test is based on ranks rather than means.</div></details>

