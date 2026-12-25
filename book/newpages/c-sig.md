## Page: Is r significant? And its confidence interval

:::: {.qpage}
::: {.qstep}
**The significance of r.** Could a correlation of `r f(cor(cd$stigma_post, cd$help_intent))` happen by luck if stigma and willingness were really unrelated?

R turns *r* into a **t-test value**: t = r × √(n − 2) ÷ √(1 − r²) = **`r f(cor.test(cd$stigma_post, cd$help_intent)$statistic)`**, with `r nrow(cd) - 2` degrees of freedom.

- **What this means:** the correlation is about `r round(abs(cor.test(cd$stigma_post, cd$help_intent)$statistic))` times bigger than luck usually makes.
- **Translate to the p-value:** `r pv(cor.test(cd$stigma_post, cd$help_intent)$p.value)`. A correlation this strong would almost never appear by chance in 535 students.
:::

::: {.qformula}
$$t = \frac{r\sqrt{n - 2}}{\sqrt{1 - r^2}}, \quad df = n - 2$$

| Symbol | Means | Here |
|---|---|---|
| $r$ | the correlation | `r f(cor(cd$stigma_post, cd$help_intent))` |
| $n$ | number of students with both scores | `r nrow(cd)` |
:::

::: {.qstep}
**Confidence intervals for r.** The range of believable values for the true correlation. Because *r* can't go past ±1, R first stretches it onto an unlimited scale (**Fisher's z**), builds the interval there, then converts back.

```{r n05_ct}
cor.test(cd$stigma_post, cd$help_intent)
```

- **What this means:** the true correlation is very likely between `r f(cor.test(cd$stigma_post, cd$help_intent)$conf.int[1])` and `r f(cor.test(cd$stigma_post, cd$help_intent)$conf.int[2])`: clearly negative, and moderate.
- **Why it helps:** the interval shows how precisely we know *r*. With fewer students it would be much wider.
:::
::::

<details class="check"><summary>A study of 20 people finds r = .30, p = .20. Does that show there's no relationship?</summary><div>No. It means the data can't rule out zero; the confidence interval would be wide, including both zero and fairly strong correlations.</div></details>

