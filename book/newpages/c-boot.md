## Page: Bootstrapping correlations

:::: {.qpage}
::: {.qstep}
The usual confidence interval for *r* assumes roughly normal data. The **bootstrap** (Chapter 26) doesn't: resample the students with replacement thousands of times, compute *r* each time, and keep the middle 95%.

```{r n05_boot}
set.seed(1)
boot_r <- replicate(2000, {
  i <- sample(nrow(cd), replace = TRUE)
  cor(cd$stigma_post[i], cd$help_intent[i])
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

- **What this means:** the bootstrap interval, `r f(quantile(boot_r, 0.025))` to `r f(quantile(boot_r, 0.975))`, almost matches the formula's `r f(cor.test(cd$stigma_post, cd$help_intent)$conf.int[1])` to `r f(cor.test(cd$stigma_post, cd$help_intent)$conf.int[2])`.
- **Why it helps:** when the data are skewed or the sample is small, the bootstrap still gives an honest range, and it works for Spearman and Kendall too.
:::
::::

<details class="check"><summary>Why do the bootstrap and formula intervals agree so closely here?</summary><div>Because the data are well-behaved and the sample is large, so the formula's assumptions hold. They'd differ more with skewed data or small samples.</div></details>

