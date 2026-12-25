## Page: Partial correlation using R

:::: {.qpage}
::: {.qstep}
**The idea, step by step.** Remove stigma from each variable with a regression, keep the **residuals** (what stigma couldn't predict), then correlate the residuals:

```{r n07_resid}
fs_left <- resid(lm(family_support ~ stigma_post, data = pd))   # family support without stigma
hw_left <- resid(lm(help_intent ~ stigma_post, data = pd))      # willingness without stigma
cor(fs_left, hw_left)
```

- **What this means:** after removing stigma from both, the correlation drops from `r f(r_fw)` to **`r f(cor(resid(lm(family_support ~ stigma_post, data = pd)), resid(lm(help_intent ~ stigma_post, data = pd))))`**.
:::

::: {.qstep}
**The shortcut.** The same number straight from the three correlations, or from **psych**:

```{r n07_psych}
psych::partial.r(pd, x = c("family_support", "help_intent"), y = "stigma_post")
```

```r
# In your own R, the ppcor package also gives the p-value in one line:
# ppcor::pcor.test(pd$family_support, pd$help_intent, pd$stigma_post)
```
:::

::: {.qformula}
$$r_{XY \cdot Z} = \frac{r_{XY} - r_{XZ}\, r_{YZ}}{\sqrt{(1 - r_{XZ}^2)(1 - r_{YZ}^2)}}$$

| Symbol | Means | Here |
|---|---|---|
| $r_{XY}$ | correlation of family support (X) and willingness (Y) | `r f(r_fw)` |
| $r_{XZ}$ | correlation of family support and stigma (Z) | `r f(r_fs)` |
| $r_{YZ}$ | correlation of willingness and stigma | `r f(r_sw)` |
| $r_{XY \cdot Z}$ | the partial correlation ("XY, controlling Z") | `r f((r_fw - r_fs * r_sw) / sqrt((1 - r_fs^2) * (1 - r_sw^2)))` |
:::

::: {.qstep}
**Is it significant?** Test it like an ordinary correlation, but with one fewer degree of freedom for each control variable: df = n − 2 − (number of controls) = `r nrow(pd) - 3`.

```{r n07_test}
rp_fw <- cor(fs_left, hw_left); dfp <- nrow(pd) - 3
t_p <- rp_fw * sqrt(dfp / (1 - rp_fw^2)); p_p <- 2 * pt(-abs(t_p), dfp)
c(partial_r = rp_fw, t = t_p, df = dfp, p = p_p)
```

- **What this means:** the plain correlation of `r f(r_fw)` was significant (p-value `r pv(cor.test(pd$family_support, pd$help_intent)$p.value)`), but the partial correlation of `r f(rp_fw)` is **not** (p-value = `r f(p_p, 2)`).
- **The answer to our problem:** once you compare students with the same stigma, family support no longer clearly goes with willingness. Much of its link was traveling through stigma.
:::
::::

<details class="check"><summary>A plain correlation is .30, but the partial correlation controlling for Z is .02. What does that suggest?</summary><div>That most of the relationship between X and Y is shared with Z: X and Y move together mainly because both are related to Z.</div></details>

