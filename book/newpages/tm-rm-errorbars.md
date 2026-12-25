## Page: A problem with error bars for repeated measures

:::: {.qpage}
::: {.qstep}
Knowledge before and after the program, for the **same** `r nrow(both)` students, drawn with ordinary error bars:

```{r n12_raw, echo=FALSE, fig.height=2.6}
kk <- data.frame(time = factor(rep(c("Before", "After"), each = nrow(both)), c("Before", "After")), score = c(both$mhl_pre, both$mhl_post))
ggplot(kk, aes(time, score)) + stat_summary(fun.data = mean_cl_normal, geom = "pointrange", colour = orange, size = 0.8, linewidth = 1.2) +
  labs(x = NULL, y = "Mean knowledge score", title = "Ordinary error bars")
```

- **Think of it like…** judging whether a diet worked by comparing the average weight of a room before and after. People's weights differ hugely from each other, so the room's average looks fuzzy. But if you compare each person with their own earlier weight, a small loss shows up clearly.
- **The problem:** these error bars include the big differences **between** students (some just know more than others). But a repeated-measures test removes those, because each student is compared with themselves. So the bars look far more uncertain than the test really is.
:::

::: {.qstep}
**The fix: adjust the scores so only the within-student differences remain.** Four steps:

1. **Each student's own mean** across the two times.
2. **The grand mean:** everyone's average across both times (`r f(mean(c(both$mhl_pre, both$mhl_post)))`).
3. **The adjustment factor** for each student: grand mean − their own mean.
4. **Adjusted values:** add the adjustment to each of that student's scores.

**A tiny example:** suppose the grand mean is 10. A student who scored 6 before and 8 after has a personal mean of 7, so their adjustment is 10 − 7 = +3: their scores become 9 and 11. Their **change** (+2) is untouched; only their overall level moves to match everyone else's.

```{r n12_adj}
own   <- (both$mhl_pre + both$mhl_post) / 2           # step 1
grand <- mean(c(both$mhl_pre, both$mhl_post))          # step 2
adj   <- grand - own                                   # step 3
pre_adj  <- both$mhl_pre  + adj                        # step 4
post_adj <- both$mhl_post + adj
c(mean(pre_adj), mean(post_adj))                       # the means don't change
```
:::

::: {.qstep}
```{r n12_adjplot, echo=FALSE, fig.height=2.6}
ka <- data.frame(time = factor(rep(c("Before", "After"), each = nrow(both)), c("Before", "After")), score = c(pre_adj, post_adj))
ggplot(ka, aes(time, score)) + stat_summary(fun.data = mean_cl_normal, geom = "pointrange", colour = blue, size = 0.8, linewidth = 1.2) +
  coord_cartesian(ylim = range(ggplot_build(ggplot(kk, aes(time, score)) + stat_summary(fun.data = mean_cl_normal))$data[[1]][, c("ymin", "ymax")])) +
  labs(x = NULL, y = "Mean knowledge score", title = "Adjusted error bars")
```

- **What this means:** each student now has the same personal average, so the differences **between** students are gone. The means are unchanged, but the error bars shrink to show the uncertainty that actually matters for the before–after comparison.
- **Why it helps:** the picture now agrees with the paired t-test (next page).
:::
::::

<details class="check"><summary>Why do ordinary error bars overstate the uncertainty in a repeated-measures design?</summary><div>Because they include the differences between people, which a repeated-measures comparison removes by comparing each person with themselves.</div></details>

