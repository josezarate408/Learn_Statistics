## Page: How do we measure relationships? A detour into covariance

:::: {.qpage}
::: {.qstep}
Start with each student's distance from the mean on **both** variables. If a student is above average on stigma **and** below average on willingness, the two distances have opposite signs.

Multiply the two distances: a **cross-product**.

**A tiny example.** Say average stigma is 3 and average willingness is 4.

- Student A: stigma 4 (1 **above** average), willingness 3 (1 **below**). Cross-product = (+1) × (−1) = **−1**.
- Student B: stigma 2 (1 below), willingness 6 (2 above). Cross-product = (−1) × (+2) = **−2**.
- Student C: stigma 4 (1 above), willingness 5 (1 above). Cross-product = (+1) × (+1) = **+1**.

Most cross-products here are negative, so overall the two variables move in **opposite** directions.

- **Same signs** (both above, or both below average) → a **positive** cross-product.
- **Opposite signs** → a **negative** cross-product.
:::

::: {.qstep}
Average the cross-products (dividing by *n* − 1, the number of students minus 1, for the same reason as the standard deviation in Chapter 2) and you get the **covariance** ("co-variance": how two variables vary **together**). In R, `cov()` does all of this in one step:

```{r n05_cov}
cov(cd$stigma_post, cd$help_intent)
```

- **What this means:** it's negative, so most students who are above average on one are below average on the other.
- **The problem:** its size depends on the **units**. Measure willingness on a 1–100 scale instead of 1–7 and the covariance gets much bigger, even though the relationship is exactly the same. **Think of it like…** comparing prices in different currencies: 100 yen and 100 dollars are the same number but very different amounts. The covariance has the same problem: its size depends on the units. So you can't tell whether `r f(cov(cd$stigma_post, cd$help_intent))` is strong or weak.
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

