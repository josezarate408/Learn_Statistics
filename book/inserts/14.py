A = [
("The cloud slopes **downhill**", r"""
::: {.qformula}
$$r = \frac{\sum z_x z_y}{n - 1}, \qquad z_x = \frac{x - \bar{x}}{s_x}, \quad z_y = \frac{y - \bar{y}}{s_y}$$

| Symbol | Means | Here |
|---|---|---|
| $r$ | the correlation, from −1 to +1 | `r f(r1)` |
| $z_x, z_y$ | each student's stigma and willingness as z-scores | both above average → positive product |
| $\sum z_x z_y$ | add up every student's product | mostly negative here: high stigma with low willingness |
| $n$ | number of students | `r nrow(d)` |
:::
"""),
("The **best** line is the one that makes", r"""
::: {.qformula}
$$e_i = y_i - \hat{y}_i, \qquad \text{least squares makes } \sum e_i^2 \text{ as small as possible}$$

| Symbol | Means | Example |
|---|---|---|
| $y_i$ | one student's actual willingness | 5 |
| $\hat{y}_i$ | "y-hat": the line's prediction for that student | 4.3 |
| $e_i$ | the residual (miss) | 5 − 4.3 = 0.7 |
| $\sum e_i^2$ | all the squared misses added up | the line R picks makes this smallest |
:::
"""),
("students, R finds the line", r"""
::: {.qformula}
$$\hat{y} = b_0 + b_1 x$$

| Symbol | Means | Here |
|---|---|---|
| $\hat{y}$ | predicted willingness | Jay: `r f(p1f(3))` |
| $b_0$ | the intercept: prediction when *x* = 0 | `r f(co1[1])` |
| $b_1$ | the slope: change in $\hat{y}$ for **each 1-point increase** in *x* | `r f(co1[2])` |
| $x$ | the predictor (stigma) | Jay: 3 |
:::
"""),
("To **predict**, plug in a value.", r"""
::: {.qread}
```{r c14a, echo=FALSE}
round(summary(fit1)$coefficients, 3)
```

| R says | In plain English |
|---|---|
| (Intercept) Estimate `r f(co1[1])` | Predicted willingness for stigma 0 (not a real student: just where the line starts). |
| stigma_post Estimate `r f(co1[2])` | Each 1-point increase in stigma goes with `r f(abs(co1[2]))` points **lower** predicted willingness. |
| Std. Error `r f(summary(fit1)$coefficients[2, 2], 3)` | How much the slope would wobble from sample to sample. |
| t value `r f(summary(fit1)$coefficients[2, 3])` | Slope ÷ its SE: far from 0. |
| Pr(>\|t\|) | The p-value: a slope this steep would almost never happen if stigma and willingness were unrelated. |
| R² = `r f(summary(fit1)$r.squared)` (bottom of `summary()`) | Stigma explains about `r round(100 * summary(fit1)$r.squared)`% of the differences in willingness. |

**In APA 7:**

> Stigma predicted willingness to seek help, *b* = `r f(co1[2])`, *SE* = `r f(summary(fit1)$coefficients[2, 2])`, *t*(`r fit1$df.residual`) = `r f(summary(fit1)$coefficients[2, 3])`, *p* `r pv(summary(fit1)$coefficients[2, 4])`, *R*² = `r nz(summary(fit1)$r.squared)`: each one-point increase in stigma was associated with a `r f(abs(co1[2]))`-point decrease in predicted willingness.
:::
"""),
("(CRMHL) and **Leo** (control) have the same stigma", r"""
::: {.qformula}
$$\hat{y} = b_0 + b_1 x_1 + b_2 x_2 + b_3 x_3$$

| Symbol | Means | Here |
|---|---|---|
| $x_1, x_2, x_3$ | the predictors | stigma, family support, CRMHL (1 = yes, 0 = control) |
| $b_1$ | change for 1 more point of stigma, others held constant | `r f(co2["stigma_post"])` |
| $b_2$ | change for 1 more point of family support | `r f(co2["family_support"])` |
| $b_3$ | CRMHL minus control, others held constant | `r f(co2["conditionCRMHL"])` |
| $b_0$ | prediction when every predictor is 0 (a reference point) | `r f(co2[1])` |
:::

::: {.qread}
```{r c14b, echo=FALSE}
round(summary(fit2)$coefficients, 3)
```

| R says | In plain English |
|---|---|
| stigma_post `r f(co2["stigma_post"])` | Comparing students alike on family support and condition, 1 more point of stigma goes with `r f(abs(co2["stigma_post"]))` points lower willingness. |
| family_support `r f(co2["family_support"])` | 1 more point of family support goes with `r f(co2["family_support"])` points higher willingness (p = `r f(summary(fit2)$coefficients["family_support", 4], 2)`: `r if (summary(fit2)$coefficients["family_support", 4] < .05) "significant" else "not clearly different from 0"`). |
| conditionCRMHL `r f(co2["conditionCRMHL"])` | CRMHL students are `r f(co2["conditionCRMHL"])` points more willing than similar control students. |
| R² = `r f(summary(fit2)$r.squared)` | Together, the three predictors explain about `r round(100 * summary(fit2)$r.squared)`% of the differences in willingness. |

**In APA 7:**

> A multiple regression with stigma, family support and condition explained `r round(100 * summary(fit2)$r.squared)`% of the variance in willingness, *R*² = `r nz(summary(fit2)$r.squared)`, *F*(`r summary(fit2)$fstatistic[2]`, `r summary(fit2)$fstatistic[3]`) = `r f(summary(fit2)$fstatistic[1])`, *p* < .001. Holding the other predictors constant, stigma was negatively associated with willingness, *b* = `r f(co2["stigma_post"])`, *p* `r pv(summary(fit2)$coefficients["stigma_post", 4])`, and students in CRMHL schools reported higher willingness, *b* = `r f(co2["conditionCRMHL"])`, *p* `r pv(summary(fit2)$coefficients["conditionCRMHL", 4])`.
:::
"""),
("students: misses from the mean", r"""
::: {.qformula}
$$R^2 = \frac{SS_{\text{mean}} - SS_{\text{fit}}}{SS_{\text{mean}}}, \qquad R^2_{\text{adj}} = 1 - (1 - R^2)\frac{n - 1}{n - k - 1}$$

| Symbol | Means | Here |
|---|---|---|
| $SS_{\text{mean}}$ | squared misses when you predict everyone with the mean | `r f(ssm, 0)` |
| $SS_{\text{fit}}$ | squared misses from the fitted line | `r f(ssf, 0)` |
| $R^2$ | share of the misses the line removes | `r f(1 - ssf / ssm)` |
| $n, k$ | number of students and number of predictors | `r nrow(d)`, 1 |
| $R^2_{\text{adj}}$ | R² with a small penalty for each extra predictor | `r f(summary(fit1)$adj.r.squared)` |
:::
"""),
]
