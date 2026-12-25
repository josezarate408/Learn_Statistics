A = [
("compare the yeses with the **nos**", r"""
::: {.qformula}
$$\text{odds} = \frac{p}{1 - p}, \qquad p = \frac{\text{odds}}{1 + \text{odds}}$$

| Symbol | Means | Here |
|---|---|---|
| $p$ | the chance (probability) of "yes" | 1 ÷ 4 = 0.25 |
| $1 - p$ | the chance of "no" | 0.75 |
| odds | yeses per no | 0.25 ÷ 0.75 = 0.33 |
:::
"""),
("Why bother? Look at the ranges.", r"""
::: {.qformula}
$$\ln\!\left(\frac{p}{1 - p}\right) = b_0 + b_1 x_1 + b_2 x_2 + \dots, \qquad p = \frac{1}{1 + e^{-(b_0 + b_1 x_1 + \dots)}}$$

| Symbol | Means | Here |
|---|---|---|
| $\ln$ | the natural log | turns odds into log odds |
| $\ln(p/(1-p))$ | the log odds (logit) | Jay: `r f(L(3))` |
| $b_0, b_1, \dots$ | the coefficients in R's `Estimate` column | stigma: `r f(b["stigma_pre"])` |
| $e$ | Euler's number, about 2.718 | `exp()` in R |
| second formula | turns log odds back into a chance | Jay: `r pc(plogis(L(3)))` |
:::
"""),
("scale, that same step **multiplies** the odds", r"""
::: {.qformula}
$$OR = e^{b}, \qquad \text{percent change in odds} = (OR - 1) \times 100$$

| Symbol | Means | Here (stigma) |
|---|---|---|
| $b$ | a coefficient (log odds per 1-point step) | `r f(b["stigma_pre"])` |
| $OR$ | odds ratio: what the odds get **multiplied** by per step | `r f(orr["stigma_pre"])` |
| $(OR - 1) \times 100$ | the same thing as a percent | `r round(100 * (orr["stigma_pre"] - 1))`% |
:::
"""),
("an odds ratio of `r f(orr[\"conditionCRMHL\"])` does **not** mean", r"""
::: {.qread}
```{r c16a, echo=FALSE}
round(cbind(OR = exp(coef(fit)), exp(confint.default(fit))), 2)
```

| R says | In plain English |
|---|---|
| (Intercept) `r f(orr[1])` | Odds for the reference student (control, all numbers 0). Not interpreted on its own. |
| conditionCRMHL `r f(orr[2])` [`r f(ci[2, 1])`, `r f(ci[2, 2])`] | CRMHL students' odds of seeking help were `r f(orr[2])` times control students', about `r round(100 * (orr[2] - 1))`% higher. The CI misses 1. |
| stigma_pre `r f(orr[3])` [`r f(ci[3, 1])`, `r f(ci[3, 2])`] | Each extra point of baseline stigma multiplied the odds by `r f(orr[3])`: `r round(100 * (1 - orr[3]))`% lower. |
| family_support `r f(orr[4])` [`r f(ci[4, 1])`, `r f(ci[4, 2])`] | The CI crosses 1: no clear effect. |
| predicted chances (from `predict()`) | A typical control student: `r pc(plogis(L(3)))`; a typical CRMHL student: `r pc(plogis(L(3, "CRMHL")))`. |

**In APA 7:**

> Holding baseline stigma and family support constant, students in CRMHL schools had higher odds of seeking help than students in control schools, OR = `r f(orr[2])`, 95% CI [`r f(ci[2, 1])`, `r f(ci[2, 2])`], *p* `r pv(sf[2, 4])`, and each one-point increase in baseline stigma lowered the odds, OR = `r f(orr[3])`, 95% CI [`r f(ci[3, 1])`, `r f(ci[3, 2])`], *p* `r pv(sf[3, 4])`. For a typical student, the predicted probability of seeking help was `r pc(plogis(L(3)))` in control schools and `r pc(plogis(L(3, "CRMHL")))` in CRMHL schools.
:::
"""),
("If the interval **doesn't touch 1**", r"""
::: {.qformula}
$$95\%\ \text{CI for } OR = e^{\,b \,\pm\, 1.96 \times SE}$$

| Symbol | Means | Here (CRMHL) |
|---|---|---|
| $b$ | the coefficient | `r f(b[2])` |
| $SE$ | its standard error | `r f(sf[2, 2])` |
| $1.96$ | how many SEs cover the middle 95% | |
| result | the CI for the odds ratio | [`r f(ci[2, 1])`, `r f(ci[2, 2])`] |
:::
"""),
]
