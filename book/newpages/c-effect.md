## Page: Effect size, and how to report correlations

:::: {.qpage}
::: {.qstep}
**r is already an effect size.** Rough guides (Cohen):

- about **.10**: small;
- about **.30**: medium;
- about **.50**: large.

So `r f(cor(cd$stigma_post, cd$help_intent))` is a **medium-to-large** relationship.
:::

::: {.qstep}
**r² (the coefficient of determination)** = `r f(cor(cd$stigma_post, cd$help_intent))`² = **`r f(cor(cd$stigma_post, cd$help_intent)^2)`**.

- **What this means:** about `r round(100 * cor(cd$stigma_post, cd$help_intent)^2)`% of the differences in willingness go along with differences in stigma; the other `r 100 - round(100 * cor(cd$stigma_post, cd$help_intent)^2)`% come from everything else.
- **Watch out:** "goes along with," not "is caused by."
:::

::: {.qstep}
**How to report.** Give *r* (no leading zero, since it can't exceed 1), the degrees of freedom (*n* − 2), the p-value and the confidence interval:

> Stigma was negatively correlated with willingness to seek help, *r*(`r nrow(cd) - 2`) = `r nz(cor(cd$stigma_post, cd$help_intent), 2)`, *p* < .001, 95% CI [`r nz(cor.test(cd$stigma_post, cd$help_intent)$conf.int[1], 2)`, `r nz(cor.test(cd$stigma_post, cd$help_intent)$conf.int[2], 2)`].

For Spearman: *r*~s~(`r nrow(cd) - 2`) = `r nz(cor(cd$stigma_post, cd$help_intent, method = "spearman"), 2)`, *p* < .001. For Kendall: τ = `r nz(cor(cd$stigma_post, cd$help_intent, method = "kendall"), 2)`, *p* < .001.
:::
::::

<details class="check"><summary>r = .40. What share of the spread in one variable goes along with the other?</summary><div>r² = .16, about 16%.</div></details>

