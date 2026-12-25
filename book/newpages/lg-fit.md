## Page: Assessing the model: log-likelihood, deviance, R² and information criteria

:::: {.qpage}
```{r n23_models, include=FALSE}
m0 <- glm(sought_help ~ 1, family = binomial, data = d)
m1 <- glm(sought_help ~ condition, family = binomial, data = d)
r2s <- function(m) { n <- nrow(d); chi <- m$null.deviance - m$deviance
  c(HL = chi / m$null.deviance, CS = 1 - exp(-chi / n), NK = (1 - exp(-chi / n)) / (1 - exp(-m$null.deviance / n))) }
```

::: {.qstep}
In ordinary regression, fit is judged by squared misses. Logistic regression uses **likelihood** instead: how probable the actual yes/no answers are under the model.

- **The log-likelihood** (LL) adds up the log of the probability the model gave each student's actual answer. It's always negative; **closer to 0 = better fit**. Ours: `r f(as.numeric(logLik(fit)), 1)`.
- **The deviance** = −2 × LL = `r f(deviance(fit), 1)`. **What this means:** the logistic version of "leftover misses": smaller = better.
:::

::: {.qstep}
**Comparing models with the deviance.** The drop in deviance from a simpler model to a fuller one follows a χ² distribution (the **likelihood-ratio test**):

```{r n23_lr}
anova(m0, m1, fit, test = "Chisq")
```

- **What this means:** condition alone improves on no predictors (χ²(1) = `r f(m0$deviance - m1$deviance)`, p-value < .001), and adding stigma and family support improves it again (χ²(2) = `r f(m1$deviance - fit$deviance)`, p-value = `r nz(anova(m1, fit, test = "Chisq")[2, "Pr(>Chi)"], 3)`).
:::

::: {.qstep}
**R and R² for logistic regression.** There's no single R²; three common versions:

```{r n23_r2}
round(r2s(fit), 3)
```

- **Hosmer–Lemeshow R²~L~:** the share of the deviance removed. **Cox–Snell:** never reaches 1, even for a perfect model. **Nagelkerke:** Cox–Snell rescaled to reach 1.
- **What this means:** all are small (Nagelkerke `r f(r2s(fit)["NK"], 2)`): the predictors are real but explain only a little of who sought help. That's common for behaviors with many causes.
:::

::: {.qstep}
**Information criteria.** **AIC** and **BIC** penalize extra predictors; smaller is better, and only differences between models on the same data matter. Model with condition only: AIC = `r f(AIC(m1), 1)`; full model: AIC = `r f(AIC(fit), 1)`. **What this means:** AIC prefers the full model; BIC, which penalizes extra predictors more, slightly prefers the simpler one (`r f(BIC(m1), 1)` vs `r f(BIC(fit), 1)`).
:::
::::

<details class="check"><summary>Model A has deviance 640 and model B (one extra predictor) has deviance 630. How do you test whether B is better?</summary><div>A likelihood-ratio test: the drop of 10 is compared with a χ² distribution with 1 df (p < .01).</div></details>

