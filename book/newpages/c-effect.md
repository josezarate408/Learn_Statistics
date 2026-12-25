## Page: Effect size, and how to report correlations

:::: {.qpage}
::: {.qstep}
**What's an effect size?** A p-value says whether a relationship is likely real; an **effect size** says how **big** it is. With thousands of students, even a tiny, unimportant correlation can be "significant," so always report the size too.

**r is already an effect size.** Rough guides (Cohen):

- about **.10**: small;
- about **.30**: medium;
- about **.50**: large.

So `r f(cor(cd$stigma_post, cd$help_intent))` is a **medium-to-large** relationship.
:::

::: {.qstep}
**r² (the coefficient of determination)** is simply r multiplied by itself: = `r f(cor(cd$stigma_post, cd$help_intent))`² = **`r f(cor(cd$stigma_post, cd$help_intent)^2)`**.

- **What this means:** about `r round(100 * cor(cd$stigma_post, cd$help_intent)^2)`% of the differences in willingness go along with differences in stigma; the other `r 100 - round(100 * cor(cd$stigma_post, cd$help_intent)^2)`% come from everything else.
- **Think of it like…** a pie chart of all the differences in willingness between students. r² is the slice that lines up with stigma; the rest of the pie is everything else (family, friends, past experiences).
- **Watch out:** "goes along with," not "is caused by."
:::

::: {.qstep}
**How to report** in APA style (the American Psychological Association's format, used across the social sciences). Give *r* (no leading zero, since it can't exceed 1), the degrees of freedom (*n* − 2), the p-value and the confidence interval:

> Stigma was negatively correlated with willingness to seek help, *r*(`r nrow(cd) - 2`) = `r nz(cor(cd$stigma_post, cd$help_intent), 2)`, *p* < .001, 95% CI [`r nz(cor.test(cd$stigma_post, cd$help_intent)$conf.int[1], 2)`, `r nz(cor.test(cd$stigma_post, cd$help_intent)$conf.int[2], 2)`].

**Reading the sentence:** *r*(533) means r with 533 degrees of freedom; "95% CI [ , ]" is the confidence interval.

For Spearman: *r*~s~(`r nrow(cd) - 2`) = `r nz(cor(cd$stigma_post, cd$help_intent, method = "spearman"), 2)`, *p* < .001. For Kendall: τ = `r nz(cor(cd$stigma_post, cd$help_intent, method = "kendall"), 2)`, *p* < .001.
:::
::::

<details class="check"><summary>r = .40. What share of the spread in one variable goes along with the other?</summary><div>r² = .16, about 16%.</div></details>

