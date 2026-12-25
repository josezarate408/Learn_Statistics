## Page: A worked example: model 1 and model 2

:::: {.qpage}
::: {.qstep}
**Preparing the data:** the outcome must be coded 0/1 (or a factor whose **second** level is "yes"); predictors can be numbers or factors. Our outcome: `sought_help` (1 = yes).

**Model 1: intervention only.** `summary(m1)$coefficients` shows the coefficients on the log-odds scale; `exp(coef(m1))` converts them to **odds ratios** (`exp()` undoes the log, Chapter 23 Page 3):

```{r n23_m1}
summary(m1)$coefficients
exp(coef(m1))
```

- **What this means:** CRMHL students' odds of seeking help were `r f(exp(coef(m1))[2])` times control students' odds. Converted to chances: `r pc(plogis(sum(coef(m1))))` vs `r pc(plogis(coef(m1)[1]))`.
:::

::: {.qstep}
**Model 2: intervention plus stigma and family support.** The code puts each odds ratio (`OR`) next to its 95% confidence interval. `cbind()` joins the columns, and `confint.default()` gives the intervals on the log-odds scale, which `exp()` converts:

```{r n23_m2}
round(cbind(OR = exp(coef(fit)), exp(confint.default(fit))), 2)
```

- **How to read an odds ratio:** 1 = no effect; above 1 = higher odds (1.5 = 50% higher); below 1 = lower odds (0.74 = 26% lower).
- **What this means:** holding the other predictors constant, CRMHL raises the odds by about `r round(100 * (orr[2] - 1))`%, each extra point of starting stigma lowers them by about `r round(100 * (1 - orr[3]))`%, and family support makes no clear difference (its interval includes 1).
- **Did model 2 help?** Yes: the likelihood-ratio test showed a significant improvement (χ²(2) = `r f(m1$deviance - fit$deviance)`, p-value = `r nz(anova(m1, fit, test = "Chisq")[2, "Pr(>Chi)"], 3)`).
:::
::::

<details class="check"><summary>The odds ratio for a predictor is 0.70 with a 95% CI of 0.55 to 0.89. Interpret it.</summary><div>Each one-unit increase multiplies the odds of "yes" by 0.70 (30% lower odds), and the interval excludes 1, so the effect is significant.</div></details>

