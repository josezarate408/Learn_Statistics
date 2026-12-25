A = [
("Think of a basketball player who usually makes", r"""
::: {.qformula}
```{r c11a, include=FALSE}
p1t <- prop.test(179, 564, p = 0.25, correct = FALSE); se1 <- sqrt(0.25 * 0.75 / 564)
```
$$z = \frac{\hat{p} - p_0}{SE}, \qquad SE = \sqrt{\frac{p_0(1 - p_0)}{n}}$$

| Symbol | Means | Here |
|---|---|---|
| $\hat{p}$ | "p-hat": the share in your sample | 179 ÷ 564 = `r f(179/564, 3)` |
| $p_0$ | the benchmark you compare with | 0.25 |
| $n$ | sample size | 564 |
| $SE$ | how much a sample share wobbles if the benchmark is true | `r f(se1, 3)` |
| $z$ | how many SEs your share is from the benchmark | `r f((179/564 - 0.25) / se1)` |
:::

::: {.qread}
[prop.test(179, 564, p = 0.25): X-squared = `r f(p1t$statistic)`, df = 1, p-value = `r rp(p1t$p.value)`, sample estimate p = `r f(p1t$estimate, 3)`]{.rsays}

| R says | In plain English |
|---|---|
| p = `r f(p1t$estimate, 3)` | 31.7% of our students sought help. |
| X-squared = `r f(p1t$statistic)` | This is *z*² (`r f(sqrt(p1t$statistic))`² ≈ `r f(p1t$statistic)`): the same test written another way. |
| p-value = `r rp(p1t$p.value)` | If the true rate were 25%, a sample this high would be very rare. |

**In APA 7:**

> Of the 564 students, 179 (31.7%) sought help, more than the district benchmark of 25%, χ²(1, *N* = 564) = `r f(p1t$statistic)`, *p* `r pv(p1t$p.value)`.
:::
"""),
("`prop.test()` tests whether that 14-point gap", r"""
::: {.qformula}
```{r c11b, include=FALSE}
p2t <- prop.test(c(110, 69), c(283, 281), correct = FALSE)
```
$$z = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\bar{p}(1 - \bar{p})\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}}$$

| Symbol | Means | Here |
|---|---|---|
| $\hat{p}_1, \hat{p}_2$ | each group's share | `r f(110/283, 3)` (CRMHL), `r f(69/281, 3)` (control) |
| $\bar{p}$ | "p-bar": the share for both groups combined | 179 ÷ 564 = `r f(179/564, 3)` |
| $n_1, n_2$ | group sizes | 283, 281 |
:::

::: {.qread}
[X-squared = `r f(p2t$statistic)`, df = 1, p-value = `r rp(p2t$p.value)`, 95% CI `r f(p2t$conf.int[1], 3)` to `r f(p2t$conf.int[2], 3)`, prop 1 = `r f(p2t$estimate[1], 3)`, prop 2 = `r f(p2t$estimate[2], 3)`]{.rsays}

| R says | In plain English |
|---|---|
| prop 1, prop 2 | `r pc(p2t$estimate[1])` of CRMHL students and `r pc(p2t$estimate[2])` of control students sought help. |
| 95% CI | The real gap is believably between `r round(100 * p2t$conf.int[1])` and `r round(100 * p2t$conf.int[2])` percentage points. |
| p-value = `r rp(p2t$p.value)` | A gap this big would almost never happen if the program made no difference. |

**In APA 7:**

> More students sought help in CRMHL schools (`r pc(p2t$estimate[1], 1)`) than in control schools (`r pc(p2t$estimate[2], 1)`), χ²(1, *N* = 564) = `r f(p2t$statistic)`, *p* `r pv(p2t$p.value)`, difference = `r round(100 * diff(rev(p2t$estimate)))` percentage points, 95% CI [`r round(100 * p2t$conf.int[1])`, `r round(100 * p2t$conf.int[2])`].
:::
"""),
("For each color, square the miss", r"""
::: {.qformula}
$$\chi^2 = \sum \frac{(O - E)^2}{E}$$

| Symbol | Means | Here (red candies) |
|---|---|---|
| $\chi^2$ | chi-square: total distance between what you saw and expected | 2.5 for the whole bag |
| $O$ | observed: the count you saw | 25 |
| $E$ | expected: the count if the claim were true | 20 |
| $\sum$ | add this up over every category | red + green + blue |
:::
"""),
("Add up (saw − expected)² ÷ expected across the five languages", r"""
::: {.qformula}
$$df = k - 1, \qquad E = N \times \text{expected share}$$

| Symbol | Means | Here |
|---|---|---|
| $df$ | degrees of freedom | 5 − 1 = 4 |
| $k$ | number of categories | 5 languages |
| $N$ | total sample size | 600 |
| $E$ | expected count in a category | English: 600 × 0.35 = 210 |
:::

::: {.qread}
[Chi-squared test for given probabilities: X-squared = `r f(gof$statistic)`, df = `r gof$parameter`, p-value = `r rp(gof$p.value)`]{.rsays}

| R says | In plain English |
|---|---|
| X-squared = `r f(gof$statistic)` | The total distance between our sample's language mix and the district's. |
| df = `r gof$parameter` | 5 languages − 1. |
| p-value = `r rp(gof$p.value)` | `r if (gof$p.value < .05) "A mismatch this big is unlikely by chance: our sample's mix differs from the district's." else "The difference could easily be chance: our sample's mix is consistent with the district's."` |

**In APA 7:**

> A chi-square goodness-of-fit test compared students' home languages with district proportions, χ²(`r gof$parameter`, *N* = `r sum(obsL)`) = `r f(gof$statistic)`, *p* `r pv(gof$p.value)`.
:::
"""),
("If the two were **unrelated**, both groups would seek help", r"""
::: {.qformula}
$$E = \frac{\text{row total} \times \text{column total}}{N}, \qquad df = (r - 1)(c - 1)$$

| Symbol | Means | Here (CRMHL, sought help) |
|---|---|---|
| $E$ | expected count in a cell if the variables were unrelated | `r f(chi$expected[2, 2], 1)` |
| row total | everyone in that row (CRMHL students) | `r sum(tab[2, ])` |
| column total | everyone in that column (sought help) | `r sum(tab[, 2])` |
| $N$ | everyone in the table | `r sum(tab)` |
| $r, c$ | number of rows and columns | 2 and 2, so *df* = 1 |
:::
"""),
("CRMHL students sought help **more** than expected", r"""
::: {.qread}
[Pearson's Chi-squared test: X-squared = `r f(chi$statistic)`, df = 1, p-value = `r rp(chi$p.value)`]{.rsays}

| R says | In plain English |
|---|---|
| X-squared = `r f(chi$statistic)` | The four cells are far from what "unrelated" predicts. |
| df = 1 | (2 − 1) × (2 − 1). |
| p-value = `r rp(chi$p.value)` | If condition and help-seeking were unrelated, a table this lopsided would almost never happen. |
| V = `r f(V)` (computed separately) | The relationship is real but small. |

**In APA 7:**

> Condition and help-seeking were related, χ²(1, *N* = `r sum(tab)`) = `r f(chi$statistic)`, *p* `r pv(chi$p.value)`, Cramér's *V* = `r nz(V)`: `r pc(pr["CRMHL"], 1)` of CRMHL students sought help compared with `r pc(pr["control"], 1)` of control students.
:::
"""),
("Rule of thumb: beyond **±2** is a cell that stands out.", r"""
::: {.qformula}
$$\text{residual} = \frac{O - E}{\sqrt{E\,(1 - \text{row share})(1 - \text{column share})}}$$

| Symbol | Means | Read it |
|---|---|---|
| $O - E$ | how many more (or fewer) people than expected | positive = more |
| bottom part | the standard error of that miss | puts every cell on the same scale |
| residual | the miss in standard-error units | beyond ±2 = stands out |
:::
"""),
("**Cramér's V** adjusts for the crowd.", r"""
::: {.qformula}
$$V = \sqrt{\frac{\chi^2}{N \times (m - 1)}}$$

| Symbol | Means | Here |
|---|---|---|
| $V$ | Cramér's *V*: strength from 0 (none) to 1 (perfect) | `r f(V)` |
| $\chi^2$ | the chi-square statistic | `r f(chi$statistic)` |
| $N$ | total sample size | `r sum(tab)` |
| $m$ | the smaller of (rows, columns) | 2 |
:::
"""),
]
