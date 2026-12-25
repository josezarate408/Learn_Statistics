## Page: Calculating the effect size, and reporting one-way ANOVA

:::: {.qpage}
::: {.qstep}
**Effect sizes for ANOVA:**

**Why an effect size?** The p-value says the groups differ; the effect size says by **how much**. With hundreds of students, even a trivial difference can be significant.

- **η² (eta squared)** = between-group SS ÷ total SS = `r f(eta, 3)`: the share of spread explained in **this** sample.
- **ω² (omega squared)** = `r f((at[["Sum Sq"]][1] - at$Df[1] * at[["Mean Sq"]][2]) / (sum(at[["Sum Sq"]]) + at[["Mean Sq"]][2]), 3)`: a less biased estimate for the **population**, slightly smaller than η².
- **What this means:** group membership explains about `r round(100 * (at[["Sum Sq"]][1] - at$Df[1] * at[["Mean Sq"]][2]) / (sum(at[["Sum Sq"]]) + at[["Mean Sq"]][2]))`% of the differences in willingness: a small-to-medium effect (rough guide: .01 small, .06 medium, .14 large).
- **For a contrast or pair,** report Cohen's *d* or *r*.
:::

::: {.qformula}
$$\omega^2 = \frac{SS_{\text{between}} - df_{\text{between}} \times MS_{\text{within}}}{SS_{\text{total}} + MS_{\text{within}}}$$

| Symbol | Means | Here |
|---|---|---|
| $SS_{\text{between}}$ | spread between group means | `r f(at[["Sum Sq"]][1], 1)` |
| $df_{\text{between}}$ | number of groups − 1 | `r at$Df[1]` |
| $MS_{\text{within}}$ | average spread inside groups | `r f(at[["Mean Sq"]][2])` |
| $SS_{\text{total}}$ | all the spread | `r f(sum(at[["Sum Sq"]]), 1)` |
:::

::: {.qstep}
**Reporting** in APA style. *F*(3, df) is the F-test value with its two degrees of freedom (groups − 1, and students − groups):

> Willingness to seek help differed across the four groups, *F*(`r at$Df[1]`, `r at$Df[2]`) = `r f(at[["F value"]][1])`, *p* < .001, ω² = `r nz((at[["Sum Sq"]][1] - at$Df[1] * at[["Mean Sq"]][2]) / (sum(at[["Sum Sq"]]) + at[["Mean Sq"]][2]), 2)`. A planned contrast showed that CRMHL students were more willing than control students, *t*(`r at$Df[2]`) = `r f(summary.lm(aov(help_intent ~ group, data = within(survey, contrasts(group) <- cbind(c(-1, -1, 1, 1), c(-1, 1, 0, 0), c(0, 0, -1, 1)))))$coefficients[2, 3])`, *p* < .001, whereas first-generation and continuing-generation students did not differ within either condition (both *p*s > .05).
:::
::::

<details class="check"><summary>Why is ω² usually a little smaller than η²?</summary><div>Because η² describes the sample and overestimates the population effect; ω² corrects for that bias.</div></details>

