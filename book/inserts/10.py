A = [
("Divide one by the other and you get the **test statistic**", r"""
::: {.qformula}
$$t = \frac{\bar{x}_1 - \bar{x}_2}{SE}, \qquad SE = \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}$$

| Symbol | Means | Here |
|---|---|---|
| $t$ | the test statistic: signal ÷ noise | `r f(gap / se, 2)` |
| $\bar{x}_1, \bar{x}_2$ | the two group means (control, CRMHL) | `r f(m["control"])`, `r f(m["CRMHL"])` |
| $s_1, s_2$ | each group's standard deviation | `r f(s["control"])`, `r f(s["CRMHL"])` |
| $n_1, n_2$ | how many students in each group | `r n["control"]`, `r n["CRMHL"]` |
| $SE$ | standard error: how much the gap wobbles by luck | `r f(se, 3)` |
:::
"""),
("The **p-value** is the share of luck-gaps", r"""
::: {.qformula}
$$p = \frac{\text{number of shuffles with } |\text{gap}| \ge |\text{real gap}|}{\text{number of shuffles}}$$

| Symbol | Means | Here |
|---|---|---|
| $p$ | the p-value | less than 1 ÷ 3,000 |
| $|\text{gap}|$ | size of a gap, ignoring its sign (two-tailed) | real gap = `r f(gap)` |
:::
"""),
("- **95% CI `r f(tt$conf.int[1])` to", r"""
::: {.qread}
[t = `r f(tt$statistic)`, df = `r f(tt$parameter)`, p-value = `r rp(tt$p.value)`, 95% CI `r f(tt$conf.int[1])` to `r f(tt$conf.int[2])`, means `r f(m["control"])` and `r f(m["CRMHL"])`]{.rsays}

| R says | In plain English |
|---|---|
| means `r f(m["control"])` vs `r f(m["CRMHL"])` | CRMHL students ended with about `r f(gap)` points **less** stigma on the 1–5 scale. |
| t = `r f(tt$statistic)` | That gap is about `r round(tt$statistic)` times bigger than luck alone would make it. |
| df = `r f(tt$parameter)` | Degrees of freedom: how much information the test had (Welch's version has decimals). |
| p-value = `r rp(tt$p.value)` | If the program did nothing, a gap this big would almost never happen. |
| 95% CI `r f(tt$conf.int[1])` to `r f(tt$conf.int[2])` | The real gap is believably between `r f(tt$conf.int[1])` and `r f(tt$conf.int[2])` points. |

**In APA 7:**

> Students in CRMHL schools reported less stigma (*M* = `r f(m["CRMHL"])`, *SD* = `r f(s["CRMHL"])`) than students in control schools (*M* = `r f(m["control"])`, *SD* = `r f(s["control"])`), Welch's *t*(`r f(tt$parameter)`) = `r f(abs(tt$statistic))`, *p* `r pv(tt$p.value)`, *d* = `r f(dz)`, 95% CI for the difference [`r f(tt$conf.int[1])`, `r f(tt$conf.int[2])`].
:::
"""),
("Here's why α is the false-alarm rate.", r"""
::: {.qformula}
$$\text{reject } H_0 \text{ if } p < \alpha$$

| Symbol | Means | Usually |
|---|---|---|
| $H_0$ | the null hypothesis: no effect | "the program does nothing" |
| $\alpha$ | alpha: the false-alarm rate you accept, chosen in advance | 0.05 |
| $p$ | the p-value from your test | from R |
:::
"""),
("**Power** is the chance of catching an effect", r"""
::: {.qformula}
$$\text{power} = 1 - \beta$$

| Symbol | Means | Aim for |
|---|---|---|
| $\beta$ | beta: the chance of missing a real effect (Type II error) | 0.20 or less |
| $1 - \beta$ | power: the chance of catching a real effect | 0.80 or more |
| $\alpha$ | the chance of a false alarm (Type I error) | 0.05 |
:::
"""),
("α = 0.05 protects **one** test.", r"""
::: {.qformula}
$$P(\text{at least one false alarm}) = 1 - (1 - \alpha)^k$$

| Symbol | Means | Example |
|---|---|---|
| $\alpha$ | false-alarm rate for one test | 0.05 |
| $k$ | number of tests you run | 20 |
| $(1-\alpha)^k$ | chance that **none** of the $k$ tests is a false alarm | 0.95²⁰ = 0.36 |
:::
"""),
("A p-value says **whether** there's an effect, not **how big**.", r"""
::: {.qformula}
$$d = \frac{\bar{x}_1 - \bar{x}_2}{s_{\text{pooled}}}, \qquad s_{\text{pooled}} = \sqrt{\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}}$$

| Symbol | Means | Here |
|---|---|---|
| $d$ | Cohen's *d*: the gap in standard deviations | `r f(dz)` |
| $\bar{x}_1 - \bar{x}_2$ | the gap between the means | `r f(gap)` |
| $s_{\text{pooled}}$ | the two groups' SDs averaged together | `r f(sp)` |
| $n_1, n_2$ | group sizes | `r n[1]`, `r n[2]` |
:::
"""),
]
