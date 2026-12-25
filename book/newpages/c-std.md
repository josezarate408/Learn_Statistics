## Page: Standardization and the correlation coefficient

:::: {.qpage}
::: {.qstep}
To remove the units, divide the covariance by both standard deviations. That's **standardizing**, just like z-scores in Chapter 3. The result is **Pearson's correlation coefficient**, *r*:

r = covariance ÷ (SD of stigma × SD of willingness) = `r f(cov(cd$stigma_post, cd$help_intent), 3)` ÷ (`r f(sd(cd$stigma_post), 3)` × `r f(sd(cd$help_intent), 3)`) = **`r f(cor(cd$stigma_post, cd$help_intent))`**

- **What this means:** it's the same relationship as the covariance, now on a fixed scale from **−1 to +1**. Think of r as a **togetherness score**: +1 = the two always move up together, −1 = one always goes down as the other goes up, 0 = no straight-line togetherness at all.
- **Think of it like…** converting every price into one currency before comparing. Dividing by the standard deviations converts the covariance into a "universal currency" that doesn't depend on the units.
- **Why it helps:** you can compare it across studies and units.
:::

::: {.qstep}
Reading *r*:

- **Sign:** + = the two rise together; − = one rises as the other falls.
- **Size:** 0 = no straight-line link; ±1 = the dots sit exactly on a line.
- **A common rough guide** (from the statistician Jacob Cohen): about ±0.1 is small, ±0.3 medium and ±0.5 large. These are only rules of thumb; what counts as big depends on the field.
- **Here:** `r f(cor(cd$stigma_post, cd$help_intent))` is a moderate negative relationship.
- **Reading the five panels below:** each shows 120 made-up dots with a different r. The closer r is to ±1, the more tightly the dots hug a line.

```{r n05_rgrid, echo=FALSE, fig.height=2.3}
set.seed(7); rs <- c(-0.9, -0.44, 0, 0.44, 0.9)
gr <- do.call(rbind, lapply(rs, function(r) { x <- rnorm(120); data.frame(r = paste("r =", r), x = x, y = r * x + sqrt(1 - r^2) * rnorm(120)) }))
gr$r <- factor(gr$r, paste("r =", rs))
ggplot(gr, aes(x, y)) + geom_point(size = 0.8, alpha = 0.5, colour = blue) + facet_wrap(~r, nrow = 1) +
  labs(x = NULL, y = NULL) + theme(axis.text = element_blank())
```
:::

::: {.qformula}
$$r = \frac{\text{cov}(x, y)}{s_x \, s_y}$$

| Symbol | Means | Here |
|---|---|---|
| $\text{cov}(x, y)$ | the covariance | `r f(cov(cd$stigma_post, cd$help_intent), 3)` |
| $s_x$, $s_y$ | the two standard deviations | `r f(sd(cd$stigma_post), 3)` and `r f(sd(cd$help_intent), 3)` |
| $r$ | Pearson's correlation | `r f(cor(cd$stigma_post, cd$help_intent))` |
:::
::::

<details class="check"><summary>Converting willingness from a 1–7 scale to a 1–100 scale changes the covariance. Does it change r?</summary><div>No. Dividing by the standard deviations removes the units, so r stays the same.</div></details>

