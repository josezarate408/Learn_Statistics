A = [
("The **mean** adds them up", r"""
::: {.qformula}
$$\bar{x} = \frac{\sum x}{n}$$

| Symbol | Means | Quiz |
|---|---|---|
| $\bar{x}$ | the mean ("x-bar") | 6.6 |
| $\sum x$ | all the values added up | 4 + 6 + 7 + 7 + 9 = 33 |
| $n$ | how many values | 5 |
:::
"""),
("The **median** is the **middle** value", r"""
::: {.qformula}
$$\text{median position} = \frac{n + 1}{2}$$

| Symbol | Means | Quiz |
|---|---|---|
| $n$ | number of values, sorted low to high | 5 |
| position | which sorted value is the middle one | (5 + 1) ÷ 2 = 3rd → 7 |
:::
"""),
("The **interquartile range (IQR)**", r"""
::: {.qformula}
$$IQR = Q_3 - Q_1$$

| Symbol | Means | Sleep |
|---|---|---|
| $Q_1$ | first quartile: 25% of values are below it | `r f(quantile(sl, .25), 1)` |
| $Q_3$ | third quartile: 75% are below it | `r f(quantile(sl, .75), 1)` |
| $IQR$ | spread of the middle half | `r f(IQR(sl), 1)` hours |
:::
"""),
("Square each distance", r"""
::: {.qformula}
$$s^2 = \frac{\sum (x - \bar{x})^2}{n - 1}, \qquad s = \sqrt{s^2}$$

| Symbol | Means | Quiz |
|---|---|---|
| $x - \bar{x}$ | each value's distance from the mean | −2.6, −0.6, 0.4, 0.4, 2.4 |
| $(x - \bar{x})^2$ | squared, so negatives don't cancel | sum = 11.2 |
| $n - 1$ | one less than the number of values | 4 |
| $s^2$ | the variance | 11.2 ÷ 4 = 2.8 |
| $s$ | the standard deviation, back in the original units | √2.8 = `r f(sd(quiz))` |
:::
"""),
("Is 9 hours of sleep a lot?", r"""
::: {.qformula}
$$z = \frac{x - \bar{x}}{s}$$

| Symbol | Means | Here |
|---|---|---|
| $x$ | one value | 9 hours |
| $\bar{x}$ | the mean | `r f(mean(sl))` |
| $s$ | the standard deviation | `r f(sd(sl))` |
| $z$ | how many SDs above (+) or below (−) the mean | `r f((9 - mean(sl)) / sd(sl))` |
:::
"""),
("**Sign** = direction", r"""
::: {.qformula}
$$r = \frac{\sum z_x z_y}{n - 1}$$

| Symbol | Means | Read it |
|---|---|---|
| $z_x, z_y$ | each student's two scores as z-scores | |
| $z_x z_y$ | positive when both are above (or both below) average; negative when they split | |
| $r$ | the correlation, from −1 to +1 | stigma & willingness: `r f(cor(survey$stigma_post, survey$help_intent, use = "complete.obs"))` |
:::

::: {.qread}
```{r c5r, echo=FALSE}
ct5 <- cor.test(survey$stigma_post, survey$help_intent)
ct5
```

| R says | In plain English |
|---|---|
| cor = `r f(ct5$estimate)` | A moderate negative relationship: students with more stigma tend to be less willing to seek help. |
| t = `r f(ct5$statistic)`, df = `r ct5$parameter` | Tests whether *r* is different from 0; df = number of pairs − 2. |
| p-value = `r rp(ct5$p.value)` | A correlation this strong would almost never happen by chance if there were no relationship. |
| 95% CI `r f(ct5$conf.int[1])` to `r f(ct5$conf.int[2])` | The true correlation is believably in this range: clearly negative. |

**In APA 7:**

> Stigma was negatively correlated with willingness to seek help, *r*(`r ct5$parameter`) = `r nz(ct5$estimate)`, 95% CI [`r nz(ct5$conf.int[1])`, `r nz(ct5$conf.int[2])`], *p* `r pv(ct5$p.value)`.
:::
"""),
]
