A = [
("The **intraclass correlation** (ICC)", r"""
::: {.qformula}
$$ICC = \frac{\tau^2}{\tau^2 + \sigma^2}$$

| Symbol | Means | Here |
|---|---|---|
| $\tau^2$ | "tau squared": how much school averages differ (between-school variance) | `r f(vc$vcov[1], 3)` |
| $\sigma^2$ | "sigma squared": how much students differ within a school | `r f(vc$vcov[2], 3)` |
| $ICC$ | the share of all differences that lies between schools | `r f(icc, 3)` |
:::
"""),
("DEFF = 1 + (students per school", r"""
::: {.qformula}
$$DEFF = 1 + (m - 1) \times ICC, \qquad n_{\text{eff}} = \frac{n}{DEFF}$$

| Symbol | Means | Here |
|---|---|---|
| $DEFF$ | design effect: how much clustering inflates the variance | `r f(deff)` |
| $m$ | students per school | 30 |
| $n$ | total students | 600 |
| $n_{\text{eff}}$ | effective sample size: the independent-student equivalent | `r round(600 / deff)` |
:::
"""),
("adds the random intercept", r"""
::: {.qformula}
$$y_{ij} = \gamma_{0} + \gamma_{1}\,\text{CRMHL}_j + u_j + e_{ij}$$

| Symbol | Means | Here |
|---|---|---|
| $y_{ij}$ | stigma for student *i* in school *j* | |
| $\gamma_0$ | "gamma-zero": average stigma for a typical control school | `r f(fixef(m)[1])` |
| $\gamma_1$ | the program effect (CRMHL − control) | `r f(fixef(m)[2])` |
| $u_j$ | school *j*'s own bump up or down (the random intercept) | SD `r f(sqrt(vc$vcov[1]), 3)` |
| $e_{ij}$ | the student's own leftover difference | SD `r f(sqrt(vc$vcov[2]), 3)` |
:::
"""),
("And the real comparison is 20 schools", r"""
::: {.qread}
```{r c20a, echo=FALSE}
round(summary(m)$coefficients, 3)
as.data.frame(VarCorr(m))[, c("grp", "vcov", "sdcor")]
```

| R says | In plain English |
|---|---|
| (Intercept) `r f(fixef(m)[1])` | A typical control school's average stigma. |
| conditionCRMHL `r f(fixef(m)[2])` | A typical CRMHL school averages `r f(abs(fixef(m)[2]))` points **lower**. |
| Std. Error `r f(cm[2], 3)` | Bigger than ordinary regression's: it counts schools honestly. |
| t value `r f(t_val)` | Compare with a t distribution with about 18 df (20 schools − 2). |
| school_id variance `r f(vc$vcov[1], 3)` | Schools differ a little (ICC = `r f(icc, 3)`). |

**In APA 7:**

> A multilevel model with a random intercept for school (20 schools, 600 students) showed lower stigma in CRMHL schools, *b* = `r f(fixef(m)[2])`, *SE* = `r f(cm[2])`, *t*(18) = `r f(t_val)`, *p* `r pv(2 * pt(-abs(t_val), 18))`. The intraclass correlation was `r nz(icc)`.
:::
"""),
]
