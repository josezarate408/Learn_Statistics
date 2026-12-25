## Page: Assessing each predictor: the z-statistic, and methods of logistic regression

:::: {.qpage}
::: {.qstep}
**The z-statistic** (also called the Wald statistic) tests whether each predictor's coefficient differs from 0: z = b ÷ SE. It's the logistic version of the t-test value in ordinary regression: the coefficient divided by its typical wobble (standard error).

```{r n23_z}
round(coef(summary(fit)), 3)
```

**Reading the output:** `Estimate` is each coefficient (on the log-odds scale), `Std. Error` its standard error, `z value` the z-statistic and `Pr(>|z|)` the p-value.

- **What this means:** condition (z = `r f(sf[2, 3])`) and stigma (z = `r f(sf[3, 3])`) are significant; family support (z = `r f(sf[4, 3])`) is not.
- **Watch out:** when a coefficient is very large, its SE inflates and z becomes too **small** (a known flaw). If in doubt, test that predictor with a likelihood-ratio test (previous page), which is more trustworthy.
:::

::: {.qstep}
**Methods of logistic regression.** As in linear regression (Chapter 6):

- **Forced entry:** all predictors at once, chosen by theory. A good default.
- **Hierarchical:** add predictors in blocks by theory (condition first, then stigma and family support), comparing models with likelihood-ratio tests.
- **Stepwise:** let the computer choose by AIC. **Watch out:** it capitalizes on chance; avoid it for testing ideas.
:::
::::

<details class="check"><summary>A predictor has b = 20 and z = 0.1. Should you conclude it doesn't matter?</summary><div>Not necessarily: very large coefficients inflate the standard error and shrink z. Check with a likelihood-ratio test (and look for separation).</div></details>

