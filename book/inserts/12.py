A = [
("Signal: `r f(mean(survey$sleep_hrs, na.rm = TRUE) - 9)` hours.", r"""
::: {.qformula}
$$t = \frac{\bar{x} - \mu_0}{s / \sqrt{n}}, \qquad df = n - 1$$

| Symbol | Means | Here |
|---|---|---|
| $\bar{x}$ | your sample's mean | `r f(mean(survey$sleep_hrs))` hours |
| $\mu_0$ | "mu-zero": the fixed number you compare with | 9 hours |
| $s$ | the sample's standard deviation | `r f(sd(survey$sleep_hrs))` |
| $n$ | sample size | `r sum(!is.na(survey$sleep_hrs))` |
| $s/\sqrt{n}$ | the standard error of the mean | `r f(sd(survey$sleep_hrs) / sqrt(600), 3)` |
:::

::: {.qread}
[One Sample t-test: t = `r f(ts1$statistic)`, df = `r ts1$parameter`, p-value = `r rp(ts1$p.value)`, 95% CI `r f(ts1$conf.int[1])` to `r f(ts1$conf.int[2])`, mean of x = `r f(ts1$estimate)`]{.rsays}

| R says | In plain English |
|---|---|
| mean of x = `r f(ts1$estimate)` | Our students average `r f(ts1$estimate)` hours of sleep. |
| t = `r f(ts1$statistic)` | That's `r f(abs(ts1$statistic), 0)` standard errors **below** 9 (minus = below). |
| p-value | If students really averaged 9 hours, a sample this low would essentially never happen. |
| 95% CI | The true average is believably `r f(ts1$conf.int[1])` to `r f(ts1$conf.int[2])` hours: well short of 9. |

**In APA 7:**

> Students slept less than the recommended 9 hours (*M* = `r f(ts1$estimate)`, *SD* = `r f(sd(survey$sleep_hrs))`), *t*(`r ts1$parameter`) = `r f(ts1$statistic)`, *p* `r pv(ts1$p.value)`, 95% CI [`r f(ts1$conf.int[1])`, `r f(ts1$conf.int[2])`].
:::
"""),
("Knowledge rose by **", r"""
::: {.qformula}
$$t = \frac{\bar{d}}{s_d / \sqrt{n}}, \qquad d_i = \text{after}_i - \text{before}_i$$

| Symbol | Means | Here |
|---|---|---|
| $d_i$ | one student's change score | after − before |
| $\bar{d}$ | "d-bar": the average change | `r f(tp$estimate)` questions |
| $s_d$ | the SD of the changes | `r f(sd(both$mhl_post - both$mhl_pre))` |
| $n$ | number of students with both scores | `r nrow(both)` |
:::

::: {.qread}
[Paired t-test: t = `r f(tp$statistic)`, df = `r tp$parameter`, p-value = `r rp(tp$p.value)`, 95% CI `r f(tp$conf.int[1])` to `r f(tp$conf.int[2])`, mean difference = `r f(tp$estimate)`]{.rsays}

| R says | In plain English |
|---|---|
| mean difference = `r f(tp$estimate)` | On average, students answered about `r f(tp$estimate, 1)` more questions correctly after the program. |
| t = `r f(tp$statistic)` | That gain is `r round(tp$statistic)` times bigger than its standard error. Positive = after is higher. |
| 95% CI | The true average gain is believably `r f(tp$conf.int[1])` to `r f(tp$conf.int[2])` questions. |

**In APA 7:**

> Mental health knowledge increased from before (*M* = `r f(mean(both$mhl_pre))`) to after the program (*M* = `r f(mean(both$mhl_post))`), *t*(`r tp$parameter`) = `r f(tp$statistic)`, *p* `r pv(tp$p.value)`, mean change = `r f(tp$estimate)`, 95% CI [`r f(tp$conf.int[1])`, `r f(tp$conf.int[2])`].
:::
"""),
("points** more willing. Welch's", r"""
::: {.qformula}
$$t = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}}$$

| Symbol | Means | Here |
|---|---|---|
| $\bar{x}_1, \bar{x}_2$ | the two group means (control, CRMHL) | `r f(mi[1])`, `r f(mi[2])` |
| $s_1, s_2$ | each group's SD | `r paste(f(tapply(survey$help_intent, survey$condition, sd, na.rm = TRUE)), collapse = ", ")` |
| $n_1, n_2$ | each group's size | `r paste(tapply(!is.na(survey$help_intent), survey$condition, sum), collapse = ", ")` |
| bottom part | the standard error of the gap (Welch: each group keeps its own SD) | `r f(abs(diff(mi)) / abs(ti$statistic), 3)` |
:::

::: {.qread}
[Welch Two Sample t-test: t = `r f(ti$statistic)`, df = `r f(ti$parameter)`, p-value = `r rp(ti$p.value)`, 95% CI `r f(ti$conf.int[1])` to `r f(ti$conf.int[2])`, means `r f(mi[1])` (control) and `r f(mi[2])` (CRMHL)]{.rsays}

| R says | In plain English |
|---|---|
| means | CRMHL students rated their willingness `r f(mi[2] - mi[1])` points higher on the 1–7 scale. |
| t = `r f(ti$statistic)` | Minus only because R did control − CRMHL. The gap is `r f(abs(ti$statistic), 1)` times its standard error. |
| 95% CI `r f(ti$conf.int[1])` to `r f(ti$conf.int[2])` | Control minus CRMHL is believably that range: CRMHL is `r f(-ti$conf.int[2])` to `r f(-ti$conf.int[1])` points higher. |
| p-value | A gap this big would almost never happen if the program made no difference. |

**In APA 7:**

> Students in CRMHL schools reported more willingness to seek help (*M* = `r f(mi[2])`) than students in control schools (*M* = `r f(mi[1])`), Welch's *t*(`r f(ti$parameter)`) = `r f(abs(ti$statistic))`, *p* `r pv(ti$p.value)`, *d* = `r f(dw)`, 95% CI for the difference [`r f(-ti$conf.int[2])`, `r f(-ti$conf.int[1])`].
:::
"""),
("For willingness, *d* = **", r"""
::: {.qformula}
$$d = \frac{\bar{x}_2 - \bar{x}_1}{s_{\text{pooled}}}$$

| Symbol | Means | Here |
|---|---|---|
| $d$ | Cohen's *d*: the gap in SD units | `r f(dw)` |
| $\bar{x}_2 - \bar{x}_1$ | the difference between the group means | `r f(mi[2] - mi[1])` |
| $s_{\text{pooled}}$ | the two groups' SDs averaged | `r f((mi[2] - mi[1]) / dw)` |
:::
"""),
("Two separate groups: **Wilcoxon rank-sum**", r"""
::: {.qread}
```{r c12w, include=FALSE}
wt <- wilcox.test(counselor_visits ~ condition, data = survey, exact = FALSE)
mdv <- tapply(survey$counselor_visits, survey$condition, median)
```
[Wilcoxon rank sum test: W = `r format(wt$statistic, big.mark = ",")`, p-value = `r rp(wt$p.value)`]{.rsays}

| R says | In plain English |
|---|---|
| W = `r format(wt$statistic, big.mark = ",")` | Counts how often a control student's visits beat a CRMHL student's. Only useful for the p-value. |
| p-value = `r rp(wt$p.value)` | `r if (wt$p.value < .05) "Visits differ between the groups more than chance would explain." else "No clear evidence that one group tends to visit more."` |
| medians (computed separately) | Control `r mdv[1]`, CRMHL `r mdv[2]` visits: report medians with a rank test. |

**In APA 7:**

> Counselor visits `r if (wt$p.value < .05) "differed" else "did not differ significantly"` between control (*Mdn* = `r mdv[1]`) and CRMHL schools (*Mdn* = `r mdv[2]`), Wilcoxon rank-sum *W* = `r format(wt$statistic, big.mark = ",")`, *p* `r pv(wt$p.value)`.
:::
"""),
]
