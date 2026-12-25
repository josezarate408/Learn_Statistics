## Page: How do we measure relationships? A detour into covariance

:::: {.qpage}
::: {.qstep}
Start with each student's distance from the mean on **both** variables. If a student is above average on stigma **and** below average on willingness, the two distances have opposite signs.

Multiply the two distances: a **cross-product**.

- **Same signs** (both above, or both below average) → a **positive** cross-product.
- **Opposite signs** → a **negative** cross-product.
:::

::: {.qstep}
Average the cross-products (dividing by *n* − 1) and you get the **covariance**:

```{r n05_cov}
cov(cd$stigma_post, cd$help_intent)
```

- **What this means:** it's negative, so most students who are above average on one are below average on the other.
- **The problem:** its size depends on the **units**. Measure willingness on a 1–100 scale instead of 1–7 and the covariance gets much bigger, even though the relationship is exactly the same. So you can't tell whether `r f(cov(cd$stigma_post, cd$help_intent))` is strong or weak.
:::

::: {.qformula}
$$\text{cov}(x, y) = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{n - 1}$$

| Symbol | Means | Here |
|---|---|---|
| $x_i - \bar{x}$ | a student's distance from the mean stigma | e.g. 4 − `r f(mean(cd$stigma_post))` |
| $y_i - \bar{y}$ | the same student's distance from the mean willingness | e.g. 3 − `r f(mean(cd$help_intent))` |
| $\sum$ | add up the cross-products for every student | |
| $n - 1$ | number of students minus 1 | `r nrow(cd) - 1` |
:::
::::

<details class="check"><summary>Why can't you compare a covariance between height in cm and weight in kg with one between height in inches and weight in pounds?</summary><div>Because the covariance depends on the units; the same relationship gives different covariances in different units.</div></details>

