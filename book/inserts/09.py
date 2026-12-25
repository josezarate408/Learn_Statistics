A = [
("The spread of that pile is the **standard error**", r"""
::: {.qformula}
$$SE = \frac{s}{\sqrt{n}}$$

| Symbol | Means | Here |
|---|---|---|
| $SE$ | standard error: typical distance between a sample mean and the truth | `r f(sd(survey$sleep_hrs) / 5, 3)` hours |
| $s$ | the standard deviation of individual students | `r f(sd(survey$sleep_hrs))` |
| $n$ | sample size | 25 |
| $\sqrt{n}$ | square root of *n*: why 4× the sample only halves the SE | √25 = 5 |
:::
"""),
("**Why n − 1 in the SD?**", r"""
::: {.qformula}
$$s = \sqrt{\frac{\sum (x - \bar{x})^2}{n - 1}}$$

| Symbol | Means | Read it |
|---|---|---|
| $s$ | the sample standard deviation | estimates the population's $\sigma$ (sigma) |
| $x - \bar{x}$ | each value's distance from the sample mean | squared so negatives don't cancel |
| $n - 1$ | one less than the sample size | corrects for using $\bar{x}$ instead of the true $\mu$ |
:::
"""),
("Since 95% of sample means land within about **2 SE**", r"""
::: {.qformula}
$$\bar{x} \pm t^{*} \times \frac{s}{\sqrt{n}}$$

| Symbol | Means | Here (all 600 students) |
|---|---|---|
| $\bar{x}$ | the sample mean | `r f(mean(survey$sleep_hrs))` |
| $t^{*}$ | "t-star": the multiplier for 95% (about 2) | `r f(qt(0.975, 599), 3)` |
| $s/\sqrt{n}$ | the standard error | `r f(sd(survey$sleep_hrs) / sqrt(600), 3)` |
| $\pm$ | go that far below and above | [`r f(t.test(survey$sleep_hrs)$conf.int[1])`, `r f(t.test(survey$sleep_hrs)$conf.int[2])`] |
:::

::: {.qread}
[95 percent confidence interval: `r f(t.test(survey$sleep_hrs)$conf.int[1], 4)` `r f(t.test(survey$sleep_hrs)$conf.int[2], 4)`]{.rsays}

| R says | In plain English |
|---|---|
| `r f(t.test(survey$sleep_hrs)$conf.int[1])` to `r f(t.test(survey$sleep_hrs)$conf.int[2])` | Students like these believably average between `r f(t.test(survey$sleep_hrs)$conf.int[1])` and `r f(t.test(survey$sleep_hrs)$conf.int[2])` hours of sleep. |
| 95 percent | Intervals built this way catch the true average 95% of the time. |

**In APA 7:**

> Students slept an average of `r f(mean(survey$sleep_hrs))` hours on school nights (*SD* = `r f(sd(survey$sleep_hrs))`), 95% CI [`r f(t.test(survey$sleep_hrs)$conf.int[1])`, `r f(t.test(survey$sleep_hrs)$conf.int[2])`].
:::
"""),
("The multiplier is about", r"""
::: {.qformula}
$$df = n - 1, \qquad t^{*} = \texttt{qt(0.975, df)}$$

| Symbol | Means | Examples |
|---|---|---|
| $df$ | degrees of freedom | 5 students → 4 |
| $t^{*}$ | the 95% multiplier from the t distribution | `r f(qt(0.975, 4), 2)` (df 4), `r f(qt(0.975, 29), 2)` (df 29), `r f(qt(0.975, 999), 2)` (df 999) |
:::
"""),
("179 of 564 students sought help", r"""
::: {.qformula}
$$\hat{p} \pm 1.96 \sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}$$

| Symbol | Means | Here |
|---|---|---|
| $\hat{p}$ | the sample proportion | `r f(179/564, 3)` |
| $n$ | sample size | 564 |
| square-root part | the standard error of a proportion | `r f(sqrt(179/564 * (1 - 179/564) / 564), 3)` |
| $1.96$ | the 95% multiplier from the normal curve | |
:::

::: {.qread}
```{r c9p, include=FALSE}
pt9c <- prop.test(179, 564, correct = FALSE)
```
[95 percent confidence interval: `r f(pt9c$conf.int[1], 4)` `r f(pt9c$conf.int[2], 4)`; sample estimate p = `r f(pt9c$estimate, 4)`]{.rsays}

| R says | In plain English |
|---|---|
| p = `r f(pt9c$estimate, 3)` | 31.7% of students sought help. |
| CI `r f(pt9c$conf.int[1], 3)` to `r f(pt9c$conf.int[2], 3)` | The true share is believably `r pc(pt9c$conf.int[1])` to `r pc(pt9c$conf.int[2])`. |

**In APA 7:**

> Of the 564 students, 179 (31.7%) sought help from a counselor, 95% CI [`r pc(pt9c$conf.int[1], 1)`, `r pc(pt9c$conf.int[2], 1)`].
:::
"""),
("**How many people do you need?**", r"""
::: {.qformula}
$$n = \frac{z^2 \, p(1 - p)}{E^2}$$

| Symbol | Means | Poll example |
|---|---|---|
| $n$ | the sample size you need | about 1,068 |
| $z$ | the multiplier for your confidence level | 1.96 for 95% |
| $p$ | your best guess of the proportion (0.5 is the safest) | 0.5 |
| $E$ | the margin of error you want | 0.03 (±3 points) |
:::
"""),
("That's the **bootstrap**", r"""
::: {.qformula}
$$95\%\ \text{CI} = [\,2.5\text{th percentile},\ 97.5\text{th percentile}\,] \text{ of the bootstrap results}$$

| Symbol | Means | Here |
|---|---|---|
| bootstrap results | the statistic from each of thousands of resamples | 5,000 medians |
| 2.5th / 97.5th percentile | cut off the lowest and highest 2.5% | `quantile(results, c(0.025, 0.975))` |
:::
"""),
]
