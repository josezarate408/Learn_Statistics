## Page: Bootstrapping correlations

:::: {.qpage}
::: {.qstep}
The usual confidence interval for *r* assumes roughly normal data. The **bootstrap** (Chapter 26) doesn't: resample the students with replacement thousands of times, compute *r* each time, and keep the middle 95%.

**What "resample with replacement" means:** imagine each student's two scores on a slip of paper in a hat. Draw a slip, write it down, **put it back**, and repeat until you have as many slips as students. Some students get drawn twice, some not at all. That new pretend sample gives a slightly different r. Do it 2,000 times and you see how much r wobbles.

**Think of it like…** pulling yourself up by your own bootstraps: you use only your own data to judge how uncertain your answer is, with no formula.

**Reading the code:**

- `set.seed(1)` makes the random draws repeatable, so you get the same answer every time you run it.
- `replicate(2000, {...})` repeats the code in the curly brackets 2,000 times.
- `sample(nrow(cd), replace = TRUE)` draws row numbers at random, with replacement.
- `cor(...[i], ...[i])` computes r for that pretend sample.
- `quantile(boot_r, c(0.025, 0.975))` finds the values that cut off the lowest 2.5% and highest 2.5%, leaving the middle 95%: the confidence interval.

```{r n05_boot}
set.seed(1)
boot_r <- replicate(2000, {
  boot <- slice_sample(cd, prop = 1, replace = TRUE)   # resample the students, with replacement
  cor(boot$stigma_post, boot$help_intent)
})
quantile(boot_r, c(0.025, 0.975))
```
:::

::: {.qstep}
```{r n05_bootplot, echo=FALSE, fig.height=2.4}
ggplot(data.frame(r = boot_r), aes(r)) + geom_histogram(bins = 35, fill = blue, colour = cream) +
  geom_vline(xintercept = quantile(boot_r, c(0.025, 0.975)), colour = orange, linewidth = 1.1, linetype = 2) +
  labs(x = "Bootstrapped r", y = NULL)
```

- **Reading the graph:** each bar counts how many of the 2,000 pretend samples gave an r in that range. The dashed orange lines mark the middle 95%.
- **What this means:** the bootstrap interval, `r f(quantile(boot_r, 0.025))` to `r f(quantile(boot_r, 0.975))`, almost matches the formula's `r f(cor.test(cd$stigma_post, cd$help_intent)$conf.int[1])` to `r f(cor.test(cd$stigma_post, cd$help_intent)$conf.int[2])`.
- **Why it helps:** when the data are skewed or the sample is small, the bootstrap still gives an honest range, and it works for Spearman and Kendall too.
:::
::::

<details class="check"><summary>Why do the bootstrap and formula intervals agree so closely here?</summary><div>Because the data are well-behaved and the sample is large, so the formula's assumptions hold. They'd differ more with skewed data or small samples.</div></details>

