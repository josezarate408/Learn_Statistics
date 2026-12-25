## Page: Assessing fit, comparing models and covariance structures

:::: {.qpage}
::: {.qstep}
**Assessing the fit.** Multilevel models are fitted by **maximum likelihood**, so fit is judged with:

- **−2 log-likelihood** (the deviance): smaller = better;
- **AIC** and **BIC**: smaller = better, penalizing extra parameters.

**Comparing models:** for two **nested** models (one is the other plus extra terms), the drop in −2LL is a **likelihood-ratio** χ² test, with df = number of extra parameters. Fit models with `REML = FALSE` (ML) when comparing **fixed** effects; REML (the default) gives better variance estimates for the final model.
:::

::: {.qstep}
**Types of covariance structures** describe how random effects (or repeated measurements) relate:

- **Variance components** (independent random effects): the simplest.
- **Unstructured:** random intercepts and slopes can correlate (lme4's default for `(1 + x | group)`).
- **For repeated measures:** structures like **AR(1)** (measurements closer in time correlate more), available in the **nlme** package.
- **What this means:** pick the simplest structure that fits; compare options with AIC or likelihood-ratio tests.
:::
::::

<details class="check"><summary>When comparing two models with different fixed effects, should you fit them with REML or ML?</summary><div>ML (REML = FALSE): REML likelihoods aren't comparable across different fixed effects.</div></details>

