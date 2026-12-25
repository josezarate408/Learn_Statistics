## Page: How to report logistic regression

:::: {.qpage}
::: {.qstep}
Report the model comparison, the fit and each predictor's odds ratio (*OR*), each with its 95% confidence interval:

> A logistic regression predicted seeking help from condition (step 1), then starting stigma and family support (step 2). Step 2 improved the model, χ²(2) = `r f(m1$deviance - fit$deviance)`, *p* = `r nz(anova(m1, fit, test = "Chisq")[2, "Pr(>Chi)"], 3)`; Nagelkerke *R*² = `r nz(r2s(fit)["NK"], 2)`. CRMHL students had higher odds of seeking help, *OR* = `r f(orr[2])`, 95% CI [`r f(ci[2, 1])`, `r f(ci[2, 2])`], and each point of starting stigma lowered the odds, *OR* = `r f(orr[3])`, 95% CI [`r f(ci[3, 1])`, `r f(ci[3, 2])`]. Family support was not a significant predictor, *OR* = `r f(orr[4])`, 95% CI [`r f(ci[4, 1])`, `r f(ci[4, 2])`].
:::

::: {.qstep}
**As a table:**

| Predictor | *b* (SE) | *OR* | 95% CI for *OR* | *p* |
|---|---|---|---|---|
| CRMHL | `r f(sf[2, 1])` (`r f(sf[2, 2])`) | `r f(orr[2])` | [`r f(ci[2, 1])`, `r f(ci[2, 2])`] | `r nz(sf[2, 4], 3)` |
| Stigma before | `r f(sf[3, 1])` (`r f(sf[3, 2])`) | `r f(orr[3])` | [`r f(ci[3, 1])`, `r f(ci[3, 2])`] | `r nz(sf[3, 4], 3)` |
| Family support | `r f(sf[4, 1])` (`r f(sf[4, 2])`) | `r f(orr[4])` | [`r f(ci[4, 1])`, `r f(ci[4, 2])`] | `r nz(sf[4, 4], 2)` |
:::
::::

<details class="check"><summary>Which effect size goes in each row of a logistic regression table?</summary><div>The odds ratio and its 95% confidence interval.</div></details>

