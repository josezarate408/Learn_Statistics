### What the numbers mean in plain words

```{r plain11, include=FALSE}
or11 <- (tab11a[2, 2] / tab11a[2, 1]) / (tab11a[1, 2] / tab11a[1, 1])
```

::: {.box .meaning}
Here's each number from the chi-square analysis, decoded:

| Number | Plain-English meaning |
|---|---|
| `r round(100 * pr11[2, 2])`% vs `r round(100 * pr11[1, 2])`% | About `r round(100 * pr11[2, 2])` of every 100 CRMHL students sought help, compared with about `r round(100 * pr11[1, 2])` of every 100 control students. |
| Difference = `r round(100 * (pr11[2, 2] - pr11[1, 2]))` **percentage points** | Subtract the percentages: `r round(100 * pr11[2, 2])` − `r round(100 * pr11[1, 2])`. Out of every 100 students, about `r round(100 * (pr11[2, 2] - pr11[1, 2]))` more sought help in CRMHL schools. |
| `r round(100 * (pr11[2, 2] / pr11[1, 2] - 1))`% **higher** (relative) | Divide instead: CRMHL students were `r f(pr11[2, 2] / pr11[1, 2])` times as likely to seek help. Same data, bigger-sounding number. |
| χ² = `r f(ch11$statistic)`, *p* `r pv(ch11$p.value)` | The help-seeking rates differ by more than chance would explain. χ² tells you **whether**, not **how much**. |
| *V* = `r nz(V11)` | A small-to-moderate relationship between condition and help-seeking (0 = none, 1 = perfect). |
| OR = `r f(or11)` | For a 2 × 2 table you can also give an odds ratio: the odds of seeking help were `r f(or11)` times as high in CRMHL schools (see Chapter 16 for how to read ORs). |
:::

::: {.box .analogy}
"Percent" and "percentage points" are like a price rise from \$10 to \$15. It went up **\$5** (the percentage-point idea: a plain difference) and up **50%** (the percent idea: relative to where it started). Both are true; they answer different questions.

**Remember:** subtract percentages → percentage points; divide them → percent change.
:::
