A = [
("**Parallel lines** (left)", r"""
::: {.qformula}
$$y = \mu + \alpha_A + \beta_B + (\alpha\beta)_{AB} + e$$

| Symbol | Means | In the tutoring study |
|---|---|---|
| $\mu$ | "mu": the overall average | everyone's mean score |
| $\alpha_A$ | main effect of factor A | tutoring vs no tutoring |
| $\beta_B$ | main effect of factor B | behind vs on track |
| $(\alpha\beta)_{AB}$ | the interaction: an extra push only for certain combinations | tutoring helps "behind" students extra |
| $e$ | each student's own leftover difference | noise |
:::
"""),
("The ANOVA table agrees:", r"""
::: {.qread}
```{r c15a, echo=FALSE}
summary(fit)
```

| R says | In plain English |
|---|---|
| condition: F = `r f(tb[["F value"]][1])`, Pr = `r rp(tb[["Pr(>F)"]][1])` | Averaging over family background, the program raised willingness. |
| fg: F = `r f(tb[["F value"]][2])`, Pr = `r f(tb[["Pr(>F)"]][2], 3)` | First-gen and continuing-gen students didn't clearly differ overall. |
| condition:fg: F = `r f(tb[["F value"]][3])`, Pr = `r f(tb[["Pr(>F)"]][3], 3)` | The program's boost was about the same for both groups (no interaction). |
| Residuals Df = `r tb$Df[4]` | The second df for every *F*. |

**In APA 7:**

> A 2 (condition) × 2 (generation status) ANOVA showed a main effect of condition, *F*(1, `r tb$Df[4]`) = `r f(tb[["F value"]][1])`, *p* `r pv(tb[["Pr(>F)"]][1])`, η²~p~ = `r nz(pes[1], 3)`; no main effect of generation status, *F*(1, `r tb$Df[4]`) = `r f(tb[["F value"]][2])`, *p* `r pv(tb[["Pr(>F)"]][2])`; and no interaction, *F*(1, `r tb$Df[4]`) = `r f(tb[["F value"]][3])`, *p* `r pv(tb[["Pr(>F)"]][3])`.
:::
"""),
("**Effect size:** partial η²", r"""
::: {.qformula}
$$\eta^2_p = \frac{SS_{\text{effect}}}{SS_{\text{effect}} + SS_{\text{error}}}$$

| Symbol | Means | Here (condition) |
|---|---|---|
| $\eta^2_p$ | partial eta squared: share explained by one effect, setting the others aside | `r f(pes[1], 3)` |
| $SS_{\text{effect}}$ | that effect's sum of squares | `r f(ss[1], 1)` |
| $SS_{\text{error}}$ | the residual (within-cell) sum of squares | `r f(ss[4], 1)` |
:::
"""),
("interaction is what matters", r"""
::: {.qread}
```{r c15b, echo=FALSE}
at
```

| R says | In plain English |
|---|---|
| condition | Averaging over time, the groups differ (this mixes before and after, so it's not the main question). |
| time | Averaging over groups, stigma changed over time. |
| condition:time, F = `r f(at["condition:time", "F"])` | **The key result:** the change over time was different in CRMHL and control schools. |
| num Df, den Df with decimals | The sphericity correction (Greenhouse–Geisser) was applied. |
| ges | Generalized eta squared: an effect size. |

**In APA 7:**

> A 2 (condition) × 3 (time) mixed ANOVA with Greenhouse–Geisser correction showed a condition × time interaction, *F*(`r f(at["condition:time", "num Df"])`, `r f(at["condition:time", "den Df"], 1)`) = `r f(at["condition:time", "F"])`, *p* `r pv(at["condition:time", "Pr(>F)"])`: stigma in CRMHL schools fell from `r f(tm["CRMHL", 1])` to `r f(tm["CRMHL", 2])` and was `r f(tm["CRMHL", 3])` at six months, while control schools stayed near `r f(mean(tm["control", ]))`.
:::
"""),
]
