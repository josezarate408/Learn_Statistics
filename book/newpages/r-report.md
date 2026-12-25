## Page: How to report multiple regression

:::: {.qpage}
::: {.qstep}
Report three things: the **overall model**, **each predictor**, and the **checks**.

**Decoding the symbols:** *F*(3, df) is the test of the whole model, with 3 predictors; *R*² is the share of differences explained; *b* is each predictor's slope (in raw units); 95% CI is the believable range for each slope; *p* is each p-value; SE is the standard error; *t* is the slope ÷ its SE.

> A multiple regression predicted willingness to seek help from stigma, family support and condition. The model was significant, *F*(3, `r fit2$df.residual`) = `r f(summary(fit2)$fstatistic[1])`, *p* < .001, *R*² = `r nz(summary(fit2)$r.squared, 2)`, adjusted *R*² = `r nz(summary(fit2)$adj.r.squared, 2)`. Higher stigma predicted lower willingness, *b* = `r f(co2["stigma_post"])`, 95% CI [`r f(confint(fit2)[2, 1])`, `r f(confint(fit2)[2, 2])`], *p* < .001, and CRMHL students were more willing than control students, *b* = `r f(co2["conditionCRMHL"])`, 95% CI [`r f(confint(fit2)[4, 1])`, `r f(confint(fit2)[4, 2])`], *p* = `r nz(coef(summary(fit2))[4, 4], 3)`. Family support did not add significantly, *b* = `r f(co2["family_support"])`, *p* = `r nz(coef(summary(fit2))[3, 4], 2)`. Residual diagnostics showed no influential cases or assumption violations.
:::

::: {.qstep}
With several predictors, a **table** is clearer:

| Predictor | *b* | 95% CI | SE | *t* | *p* |
|---|---|---|---|---|---|
| Intercept | `r f(co2[1])` | [`r f(confint(fit2)[1, 1])`, `r f(confint(fit2)[1, 2])`] | `r f(coef(summary(fit2))[1, 2])` | `r f(coef(summary(fit2))[1, 3])` | < .001 |
| Stigma | `r f(co2[2])` | [`r f(confint(fit2)[2, 1])`, `r f(confint(fit2)[2, 2])`] | `r f(coef(summary(fit2))[2, 2])` | `r f(coef(summary(fit2))[2, 3])` | < .001 |
| Family support | `r f(co2[3])` | [`r f(confint(fit2)[3, 1])`, `r f(confint(fit2)[3, 2])`] | `r f(coef(summary(fit2))[3, 2])` | `r f(coef(summary(fit2))[3, 3])` | `r nz(coef(summary(fit2))[3, 4], 2)` |
| CRMHL | `r f(co2[4])` | [`r f(confint(fit2)[4, 1])`, `r f(confint(fit2)[4, 2])`] | `r f(coef(summary(fit2))[4, 2])` | `r f(coef(summary(fit2))[4, 3])` | `r nz(coef(summary(fit2))[4, 4], 3)` |

- **Why it helps:** readers can see every predictor's size, precision and significance at a glance.
:::
::::

<details class="check"><summary>Which three parts belong in a regression write-up?</summary><div>The overall model (F, p, R²), each predictor (b, CI, p) and the diagnostic checks.</div></details>

