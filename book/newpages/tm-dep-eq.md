## Page: The dependent t-test equation explained

:::: {.qpage}
::: {.qstep}
The dependent (paired) t-test turns two columns into one: each student's **difference** (after − before). Then it's a one-sample t-test asking whether the average difference is 0.

- **Signal:** the mean difference, `r f(mean(both$mhl_post - both$mhl_pre))` questions.
- **Noise:** the standard error of the differences = SD of the differences ÷ √n = `r f(sd(both$mhl_post - both$mhl_pre))` ÷ √`r nrow(both)` = `r f(sd(both$mhl_post - both$mhl_pre) / sqrt(nrow(both)), 3)`.
- **t** = `r f(mean(both$mhl_post - both$mhl_pre))` ÷ `r f(sd(both$mhl_post - both$mhl_pre) / sqrt(nrow(both)), 3)` = **`r f(tp$statistic)`**, with df = n − 1 = `r nrow(both) - 1`.
:::

::: {.qstep}
```{r n12_paired}
t.test(both$mhl_post, both$mhl_pre, paired = TRUE)
```

- **What this means:** knowledge rose by about `r f(mean(both$mhl_post - both$mhl_pre), 1)` questions, and a rise that big would essentially never happen by luck (p-value < .001).
- **Why the differences matter:** students who knew a lot before tended to know a lot after (r = `r f(cor(both$mhl_pre, both$mhl_post))`), so their differences vary much less than their raw scores do. Less noise → a more sensitive test.
:::
::::

<details class="check"><summary>A paired t-test is really which simpler test, done on the differences?</summary><div>A one-sample t-test of whether the mean difference is 0.</div></details>

