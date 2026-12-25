A = [
("The spread **between** the 20 answers", r"""
::: {.qformula}
$$\bar{Q} = \frac{1}{m}\sum Q_j, \qquad T = \bar{W} + \left(1 + \frac{1}{m}\right) B$$

| Symbol | Means | Here |
|---|---|---|
| $m$ | number of imputed data sets | 20 |
| $Q_j$ | the estimate from data set *j* | 20 program effects |
| $\bar{Q}$ | the pooled estimate: their average | `r f(summary(pooled)$estimate[2])` |
| $\bar{W}$ | average uncertainty **within** each data set | |
| $B$ | how much the 20 estimates differ **between** data sets | uncertainty about the missing values |
| $T$ | total variance; its square root is the pooled SE | SE = `r f(summary(pooled)$std.error[2])` |
:::

::: {.qread}
```{r c21a, echo=FALSE}
s21 <- summary(pooled); s21[, c("term", "estimate", "std.error", "p.value")]
```

| R says | In plain English |
|---|---|
| conditionCRMHL estimate `r f(s21$estimate[2])` | After filling the missing answers 20 times and pooling, CRMHL students were `r f(s21$estimate[2])` points more willing. |
| std.error `r f(s21$std.error[2])` | Includes the extra uncertainty from the missing answers. |
| p.value | `r if (s21$p.value[2] < .001) "Far below .05: a clear difference." else paste("p =", f(s21$p.value[2], 3))` |

**In APA 7:**

> Missing willingness scores (`r sum(is.na(survey$help_intent))` students, `r round(100 * mean(is.na(survey$help_intent)))`%) were handled with multiple imputation (20 data sets). Students in CRMHL schools reported higher willingness than students in control schools, *b* = `r f(s21$estimate[2])`, *SE* = `r f(s21$std.error[2])`, *p* `r pv(s21$p.value[2])`.
:::
"""),
("sums up how much the items agree", r"""
::: {.qformula}
$$\alpha = \frac{k}{k - 1}\left(1 - \frac{\sum s^2_{\text{item}}}{s^2_{\text{total}}}\right)$$

| Symbol | Means | Here |
|---|---|---|
| $\alpha$ | Cronbach's alpha: how consistently the items measure one thing | `r f(a$total$raw_alpha)` |
| $k$ | number of items | 4 |
| $s^2_{\text{item}}$ | each item's variance | added up over the 4 items |
| $s^2_{\text{total}}$ | variance of the total score | big when items move together |
:::

::: {.qread}
[psych::alpha(items): raw_alpha = `r f(a$total$raw_alpha, 3)`, std.alpha = `r f(a$total$std.alpha, 3)`, average_r = `r f(a$total$average_r, 3)`]{.rsays}

| R says | In plain English |
|---|---|
| raw_alpha = `r f(a$total$raw_alpha)` | The four stigma items agree well: the scale score is mostly signal, not noise. |
| average_r = `r f(a$total$average_r)` | On average, any two items correlate `r f(a$total$average_r)`. |

**In APA 7:**

> Internal consistency of the four-item stigma scale was acceptable, Cronbach's α = `r nz(a$total$raw_alpha)`.
:::
"""),
("**Fit indices** say whether", r"""
::: {.qformula}
$$\text{item} = \lambda \times \text{factor} + e, \qquad \text{variance explained} = \lambda^2$$

| Symbol | Means | Here (item 4) |
|---|---|---|
| $\lambda$ | "lambda": the standardized loading | `r f(ld[4])` |
| $\lambda^2$ | share of the item's variance the factor explains | `r f(ld[4]^2)` |
| $e$ | the item's own error | `r f(1 - ld[4]^2)` of its variance |
:::

::: {.qread}
[cfi = `r f(fm["cfi"], 3)`, tli = `r f(fm["tli"], 3)`, rmsea = `r f(fm["rmsea"], 3)`, srmr = `r f(fm["srmr"], 3)`; loadings `r paste(f(ld), collapse = ", ")`]{.rsays}

| R says | In plain English |
|---|---|
| loadings | All four items reflect the stigma factor about equally and strongly. |
| CFI, TLI near 1 | The one-factor model reproduces how the items correlate. |
| RMSEA, SRMR near 0 | Little misfit left over. |

**In APA 7:**

> A one-factor confirmatory factor analysis fit the four stigma items well, CFI = `r f(fm["cfi"], 3)`, TLI = `r f(fm["tli"], 3)`, RMSEA = `r f(fm["rmsea"], 3)`, SRMR = `r f(fm["srmr"], 3)`, with standardized loadings from `r nz(min(ld))` to `r nz(max(ld))`.
:::
"""),
("**indirect effect** = a × b", r"""
::: {.qformula}
$$\text{indirect} = a \times b, \qquad \text{total} = c + a \times b$$

| Symbol | Means | Here |
|---|---|---|
| $a$ | program → stigma | `r f(ps["a", "est"])` |
| $b$ | stigma → willingness (holding the program constant) | `r f(ps["b", "est"])` |
| $c$ | program → willingness by other routes (direct effect) | `r f(ps["c", "est"])` |
| $a \times b$ | the part of the program's effect that travels **through** stigma | `r f(ps["indirect", "est"])` |
:::

::: {.qread}
```{r c21b, echo=FALSE}
ps[, c("label", "est", "se", "pvalue", "ci.lower", "ci.upper")]
```

| R says | In plain English |
|---|---|
| a `r f(ps["a", "est"])` | The program lowered the stigma factor. |
| b `r f(ps["b", "est"])` | Less stigma went with more willingness. |
| indirect `r f(ps["indirect", "est"])`, CI [`r f(ps["indirect", "ci.lower"])`, `r f(ps["indirect", "ci.upper"])`] | Part of the program's effect on willingness ran through lower stigma; the CI misses 0. |
| c `r f(ps["c", "est"])` | Some of the effect came through other routes. |

**In APA 7:**

> In a structural equation model (FIML for missing data), the program reduced latent stigma, *a* = `r f(ps["a", "est"])`, *p* `r pv(ps["a", "pvalue"])`, and lower stigma predicted greater willingness, *b* = `r f(ps["b", "est"])`, *p* `r pv(ps["b", "pvalue"])`. The indirect effect was significant, *ab* = `r f(ps["indirect", "est"])`, 95% CI [`r f(ps["indirect", "ci.lower"])`, `r f(ps["indirect", "ci.upper"])`], and the direct effect was *c* = `r f(ps["c", "est"])`, *p* `r pv(ps["c", "pvalue"])`.
:::
"""),
]
