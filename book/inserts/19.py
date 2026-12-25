A = [
("Cut off the lowest and highest 2.5%", r"""
::: {.qformula}
$$\text{95\% percentile CI} = \left[\, \theta^{*}_{(2.5\%)},\ \theta^{*}_{(97.5\%)} \,\right]$$

| Symbol | Means | Here |
|---|---|---|
| $\theta^{*}$ | "theta-star": the statistic computed on one bootstrap resample | one bootstrap median |
| $\theta^{*}_{(2.5\%)}$ | the value 2.5% of the way up the sorted bootstrap results | `r f(qm[1], 1)` |
| $\theta^{*}_{(97.5\%)}$ | the value 97.5% of the way up | `r f(qm[2], 1)` |
:::

::: {.qread}
[quantile(boot_med, c(0.025, 0.975)):  2.5% = `r qm[1]`   97.5% = `r qm[2]`]{.rsays}

| R says | In plain English |
|---|---|
| 2.5% = `r qm[1]`, 97.5% = `r qm[2]` | The true median sleep is believably between `r qm[1]` and `r qm[2]` hours. |

**In APA 7:**

> The median school-night sleep was `r f(median(sleep), 1)` hours, 95% percentile bootstrap CI [`r f(qm[1], 1)`, `r f(qm[2], 1)`], based on 5,000 resamples.
:::
"""),
("The 95% bootstrap CI is [", r"""
::: {.qread}
[estimate = `r f(mean(trt) - mean(ctl), 3)`;  2.5% = `r f(qd[1], 3)`;  97.5% = `r f(qd[2], 3)`]{.rsays}

| R says | In plain English |
|---|---|
| estimate = `r f(mean(trt) - mean(ctl))` | CRMHL students' stigma was `r f(abs(mean(trt) - mean(ctl)))` points lower (minus = CRMHL lower). |
| 2.5% to 97.5% | Re-running the study would most likely give a gap between `r f(abs(qd[2]))` and `r f(abs(qd[1]))` points. |

**In APA 7:**

> Stigma after the program was lower in CRMHL than in control schools, *M*~diff~ = `r f(mean(trt) - mean(ctl))`, 95% bootstrap CI [`r f(qd[1])`, `r f(qd[2])`], based on 5,000 resamples.
:::
"""),
("more visits, but", r"""
::: {.qformula}
$$p = \frac{\#\{\,|\text{shuffled difference}| \ge |\text{observed difference}|\,\}}{B}$$

| Symbol | Means | Here |
|---|---|---|
| $\#\{\dots\}$ | "the number of" shuffles meeting the condition | `r sum(abs(perm) >= abs(obs))` |
| $B$ | the number of shuffles | 5,000 |
| $|\cdot|$ | ignore the sign (two-tailed) | |
:::

::: {.qread}
[obs = `r f(obs, 3)`;  mean(abs(perm) >= abs(obs)) = `r f(mean(abs(perm) >= abs(obs)), 3)`]{.rsays}

| R says | In plain English |
|---|---|
| obs = `r f(obs)` | CRMHL students averaged `r f(obs)` more counselor visits. |
| `r f(mean(abs(perm) >= abs(obs)), 2)` | The permutation p-value: random reshuffling gives a gap this big `r round(100 * mean(abs(perm) >= abs(obs)))`% of the time, so it isn't convincing. |

**In APA 7:**

> A permutation test with 5,000 random reassignments of condition found no significant difference in counselor visits, mean difference = `r f(obs)` visits, *p* = `r nz(mean(abs(perm) >= abs(obs)), 2)`.
:::
"""),
("The prediction error on students the model", r"""
::: {.qformula}
$$RMSE = \sqrt{\frac{\sum (y - \hat{y})^2}{n}}$$

| Symbol | Means | Here |
|---|---|---|
| $RMSE$ | root mean squared error: typical size of a prediction miss | `r f(mean(cv_rmse), 3)` points (new students) |
| $y - \hat{y}$ | actual minus predicted willingness | |
| $n$ | students in the test part | about `r round(nrow(d) / 5)` |
:::
"""),
]
