## Page: The independent t-test, step by step

```{r s12i_data, include=FALSE}
c12 <- c(3, 4, 4, 5, 3, 5); t12 <- c(5, 6, 4, 6, 5, 6)
se12 <- sqrt(var(c12) / 6 + var(t12) / 6); ti12 <- (mean(t12) - mean(c12)) / se12
tw12 <- t.test(t12, c12)
```

:::: {.qpage}
::: {.qstep}
**When to use it.** When you compare the averages of **two separate groups of people** (no one is in both) on a numeric variable, you use the independent t-test. For example: are CRMHL students more willing to seek help than control students?

**What's being tested.** H~0~: μ~1~ = μ~2~, the two population averages are equal (the program makes no difference). The alternative: μ~1~ ≠ μ~2~.

**The formula** (Welch's version, R's default):

$$t = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}}$$

where $\bar{x}_1$ and $\bar{x}_2$ are the two group averages, $s_1^2$ and $s_2^2$ are their variances (standard deviations squared), and *n*~1~ and *n*~2~ are the group sizes.

**Why a t-test again?** Same reason as in Chapter 11: we only have **samples** of CRMHL and control students, so each group's spread (*s*~1~ and *s*~2~) is an estimate of the true spread in the population. The t distribution builds in a little extra caution for those estimates.

:::

::: {.qstep}
**How to calculate it, step by step:**

1. **Calculate each group's average.**
2. **Find the difference** between the two averages.
3. **Calculate each group's variance**, and divide each by its group size.
4. **Add those two numbers and take the square root.** That's the standard error of the difference.
5. **Divide step 2 by step 4.** That's the **t-test value**.
6. **Look up the p-value** (R works out the degrees of freedom and does this for you).
:::

::: {.qstep}
**A worked example.** Six control students and six CRMHL students rate their willingness to seek help (1–7):

| | Scores | Average | Variance |
|---|---|---|---|
| Control | `r paste(c12, collapse = ", ")` | `r f(mean(c12))` | `r f(var(c12))` |
| CRMHL | `r paste(t12, collapse = ", ")` | `r f(mean(t12))` | `r f(var(t12))` |

1. **Averages:** `r f(mean(c12))` (control) and `r f(mean(t12))` (CRMHL).
2. **Difference:** `r f(mean(t12))` − `r f(mean(c12))` = **`r f(mean(t12) - mean(c12))`**.
3. **Variance ÷ size:** `r f(var(c12))` ÷ 6 = `r f(var(c12)/6, 3)` and `r f(var(t12))` ÷ 6 = `r f(var(t12)/6, 3)`.
4. **Standard error:** √(`r f(var(c12)/6, 3)` + `r f(var(t12)/6, 3)`) = **`r f(se12, 3)`**.
5. **t-test value:** `r f(mean(t12) - mean(c12))` ÷ `r f(se12, 3)` = **`r f(ti12)`**.
6. **p-value** `r pv(tw12$p.value)`, with about `r f(tw12$parameter, 1)` degrees of freedom.

**What it means:** the CRMHL students average `r f(mean(t12) - mean(c12))` points higher, about `r f(ti12, 1)` standard errors: more than luck usually produces, even with only six students per group.
:::

::: {.qstep}
**Checking it in R:**

```{r s12i_r}
t.test(c(5, 6, 4, 6, 5, 6), c(3, 4, 4, 5, 3, 5))
```
:::
::::

<details class="check"><summary>Which part of the calculation gets smaller when you add more students to each group?</summary><div>The standard error (step 4), because each variance is divided by a bigger group size. A smaller standard error makes the t-test value bigger.</div></details>
