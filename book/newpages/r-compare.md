## Page: Comparing models, and standardized betas

:::: {.qpage}
::: {.qstep}
**Comparing models (hierarchical regression).** Model 1 (`fit1`): stigma only. Model 2 (`fit2`): add family support and condition. Does Model 2 explain more? `anova()` compares two models fitted to the same students:

**Think of it like…** hiring a second employee. They'll always get *some* work done, but are they worth the cost? The test asks whether the extra predictors explain more than extra predictors would by chance alone.

```{r n06_anova}
anova(fit1, fit2)
```

- **What R gives you:** F(`r anova(fit1, fit2)$Df[2]`, `r fit2$df.residual`) = `r f(anova(fit1, fit2)$F[2])`, p-value = `r nz(anova(fit1, fit2)[2, "Pr(>F)"], 3)`.
- **Reading the output:** row 1 is Model 1 and row 2 is Model 2. `RSS` is each model's residual sum of squares (total squared misses; smaller = better), `Df` is how many predictors were added, and `F` with `Pr(>F)` tests whether the drop in misses is bigger than chance.
- **What this means:** the two extra predictors improve the model beyond stigma alone. (**Δ**, the Greek letter delta, means "change in.") R² rises from `r f(summary(fit1)$r.squared, 3)` to `r f(summary(fit2)$r.squared, 3)` (**ΔR²** = `r f(summary(fit2)$r.squared - summary(fit1)$r.squared, 3)`).
- **Why it helps:** it tests whether a set of new predictors is worth adding, as a block.
:::

::: {.qstep}
**Standardized betas (β).** Slopes depend on units, so stigma (1–5) and family support (1–5, but different spread) aren't directly comparable. Standardize everything to z-scores first. In the code, `scale()` turns each variable into z-scores (mean 0, SD 1), and `coef()` prints just the coefficients:

```{r n06_beta}
coef(lm(scale(help_intent) ~ scale(stigma_post) + scale(family_support), data = d))
```

- **What this means:** β for stigma is about `r f(coef(lm(scale(help_intent) ~ scale(stigma_post) + scale(family_support), data = d))[2])`: a 1-SD rise in stigma goes with a `r f(abs(coef(lm(scale(help_intent) ~ scale(stigma_post) + scale(family_support), data = d))[2]))`-SD drop in willingness. Family support's β is near 0.
- **Think of it like…** comparing a runner's 100-meter time with a swimmer's 100-meter time. The raw numbers aren't comparable, but "how many SDs faster than average" is.
- **Why it helps:** it puts predictors on one ruler, so you can see which matters most.
:::
::::

<details class="check"><summary>What does anova(model1, model2) test?</summary><div>Whether the predictors added in model 2 explain significantly more of the outcome than model 1 (the change in R²).</div></details>

