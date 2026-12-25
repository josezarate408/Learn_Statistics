A = [
("Square and add the distances", r"""
::: {.qformula}
$$SS_{\text{between}} = \sum n_g (\bar{x}_g - \bar{x})^2, \qquad SS_{\text{within}} = \sum (x - \bar{x}_g)^2$$

| Symbol | Means | Here |
|---|---|---|
| $SS$ | "sum of squares": squared distances added up | between 32, within 6 |
| $\bar{x}_g$ | a group's mean | flashcards 7, rereading 5, practice tests 9 |
| $\bar{x}$ | everyone's mean (the grand mean) | 7 |
| $n_g$ | students in that group | 4 |
| $x$ | one student's score | e.g., 8 |
:::
"""),
("Turn each sum of squares into an average", r"""
::: {.qformula}
$$F = \frac{MS_{\text{between}}}{MS_{\text{within}}}, \qquad MS = \frac{SS}{df}, \qquad df_{\text{between}} = k - 1, \quad df_{\text{within}} = N - k$$

| Symbol | Means | Here |
|---|---|---|
| $MS$ | "mean square": a sum of squares divided by its df | 32 ÷ 2 = 16; 6 ÷ 9 = 0.67 |
| $k$ | number of groups | 3 |
| $N$ | total number of students | 12 |
| $F$ | between-group spread ÷ within-group spread | 24 |
:::
"""),
("The ANOVA: *F*(", r"""
::: {.qread}
```{r c13o, echo=FALSE}
summary(fit)
```

| R says | In plain English |
|---|---|
| group row | The **between-groups** part: how far apart the four group means are. |
| Residuals row | The **within-groups** part: how much students differ inside their own group. |
| F value = `r f(at[["F value"]][1])` | The group means are `r f(at[["F value"]][1], 1)` times more spread out than luck predicts. |
| Df `r at$Df[1]` and `r at$Df[2]` | (4 groups − 1) and (students − 4 groups). Both go in the write-up. |
| Pr(>F) = `r rp(at[["Pr(>F)"]][1])` | At least one group's mean really differs. |

**In APA 7:**

> Willingness to seek help differed across the four groups, *F*(`r at$Df[1]`, `r at$Df[2]`) = `r f(at[["F value"]][1])`, *p* `r pv(at[["Pr(>F)"]][1])`, η² = `r nz(eta)`.
:::
"""),
("(eta squared) is the share of all the spread", r"""
::: {.qformula}
$$\eta^2 = \frac{SS_{\text{between}}}{SS_{\text{total}}}$$

| Symbol | Means | Here |
|---|---|---|
| $\eta^2$ | eta squared: share of the spread explained by the groups | `r f(eta, 3)` |
| $SS_{\text{between}}$ | spread between the group means | `r f(at[["Sum Sq"]][1], 1)` |
| $SS_{\text{total}}$ | all the spread (between + within) | `r f(sum(at[["Sum Sq"]]), 1)` |
:::
"""),
("Each row is one pair (first group minus second).", r"""
::: {.qread}
```{r c13t, include=FALSE}
tkr <- TukeyHSD(fit)$group["CRMHL, continuing-gen-control, continuing-gen", ]
```
```{r c13p, echo=FALSE}
round(TukeyHSD(fit)$group[2:3, ], 3)
```

| R says | In plain English |
|---|---|
| diff = `r f(tkr["diff"])` | Continuing-gen students in CRMHL schools were `r f(tkr["diff"])` points more willing than continuing-gen students in control schools. |
| lwr, upr | The true gap is believably `r f(tkr["lwr"])` to `r f(tkr["upr"])`; it doesn't include 0. |
| p adj = `r f(tkr["p adj"], 3)` | The p-value, already adjusted for making 6 comparisons. |

**In APA 7:**

> Tukey's HSD tests showed that continuing-generation students in CRMHL schools reported more willingness than those in control schools, *M*~diff~ = `r f(tkr["diff"])`, 95% CI [`r f(tkr["lwr"])`, `r f(tkr["upr"])`], *p*~adj~ `r pv(tkr["p adj"])`.
:::
"""),
]
