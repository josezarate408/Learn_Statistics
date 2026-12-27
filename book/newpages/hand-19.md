## Page: Worked examples by hand: ranking the scores

```{r h19, include=FALSE}
set.seed(5); a <- sample(na.omit(survey$sleep_hrs[survey$condition == "CRMHL"]), 5); b <- sample(na.omit(survey$sleep_hrs[survey$condition == "control"]), 5)
rk <- rank(c(a, b)); Ra <- sum(rk[1:5]); Rb <- sum(rk[6:10]); U <- Ra - 5 * 6 / 2
k8 <- survey |> filter(condition == "CRMHL") |> select(mhl_pre, mhl_post) |> drop_na() |> slice(1:8)
dd <- k8$mhl_post - k8$mhl_pre; nz <- dd[dd != 0]; rr <- rank(abs(nz)); Tp <- sum(rr[nz > 0]); Tm <- sum(rr[nz < 0])
```

:::: {.qpage}
::: {.qstep}
**Mann–Whitney U by hand.** Five CRMHL and five control students' sleep hours:

- CRMHL: `r paste(a, collapse = ", ")`
- Control: `r paste(b, collapse = ", ")`

**Step 1:** rank all 10 values together, from smallest (1) to largest (10). Tied values get the average of their ranks.

| Hours | `r paste(c(a, b)[order(c(a, b))], collapse = " | ")` |
|---|`r paste(rep("---", 10), collapse = "|")`|
| Group | `r paste(rep(c("CRMHL", "control"), each = 5)[order(c(a, b))], collapse = " | ")` |
| Rank | `r paste(sort(rk), collapse = " | ")` |

**Step 2:** add up each group's ranks: CRMHL R~1~ = `r Ra`, control R~2~ = `r Rb`. (They must total n(n + 1)/2 = 10 × 11 ÷ 2 = 55.)

**Step 3:** U = R~1~ − n~1~(n~1~ + 1)/2 = `r Ra` − 5 × 6 ÷ 2 = **`r U`**.

If the groups were mixed evenly, U would be near n~1~ × n~2~ ÷ 2 = 12.5. R calls U "W":

```{r h19u}
set.seed(5)
a <- survey |> filter(condition == "CRMHL") |> slice_sample(n = 5) |> pull(sleep_hrs)
b <- survey |> filter(condition == "control") |> slice_sample(n = 5) |> pull(sleep_hrs)
wilcox.test(a, b)
```

W = `r U`, p = `r f(wilcox.test(a, b)$p.value, 3)`: with only 5 per group, a gap like this could easily be chance.
:::

::: {.qstep}
**Wilcoxon signed-rank by hand.** Eight CRMHL students' knowledge before and after. Their changes (after − before) are: `r paste(dd, collapse = ", ")`.

1. Drop any zero changes (`r sum(dd == 0)` here).
2. Rank the remaining changes by size, **ignoring the sign**: `r paste(rr, collapse = ", ")`.
3. Add the ranks of the positive changes (T+ = **`r Tp`**) and the negative ones (T− = **`r Tm`**).

If knowledge didn't change, T+ and T− would be about equal. Here nearly all the rank total is positive: knowledge went up. R reports V = T+:

```{r h19w, warning=FALSE}
k8 <- survey |> filter(condition == "CRMHL") |> select(mhl_pre, mhl_post) |> drop_na() |> slice(1:8)
wilcox.test(k8$mhl_post, k8$mhl_pre, paired = TRUE, exact = FALSE)
```
:::

::: {.qnote}
**Analogy:** ranking is like a race where only finishing places count, not times. One runner being far ahead counts as just "1st," so extreme scores can't dominate.
:::
::::
