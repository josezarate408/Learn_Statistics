## Page: One-way repeated-measures ANOVA in R

:::: {.qpage}
::: {.qstep}
**Where we are.** We know what sphericity is and how to correct for it. Now let's run a whole repeated-measures ANOVA on the CRMHL students' stigma scores at three times: before, after and six months later.

**Packages** (add-on toolkits for R):

- **afex:** runs the ANOVA with `aov_ez()` and applies the sphericity correction automatically;
- **emmeans:** compares the times afterwards;
- **lme4**/**lmerTest:** fit the multilevel alternative (end of this page).

```{r n16_afex, message=FALSE}
library(afex)
rm16 <- aov_ez(id = "id", dv = "stigma", data = l16, within = "time")
rm16
summary(rm16)$pval.adjustments[, c("GG eps", "HF eps")]
```

- **What R gives you:** F with Greenhouse–Geisser-corrected df (`r f(rm16$anova_table$"num Df", 2)` and `r f(rm16$anova_table$"den Df", 1)` instead of 2 and `r 2 * (nrow(w16) - 1)`), and ε ≈ `r f(summary(rm16)$pval.adjustments[1, "GG eps"])`.
- **What this means:** even after the correction, stigma clearly changed over time (p-value < .001). The **ges** column (generalized eta squared, an effect size: the share of the spread explained by time, about `r f(rm16$anova_table$ges, 3)`) is the effect size.
:::

::: {.qstep}
**Choosing contrasts.** With times, two natural follow-ups:

```{r n16_contr}
library(emmeans)
pairs(emmeans(rm16, ~ time), adjust = "holm")   # every pair of times
contrast(emmeans(rm16, ~ time), "poly")         # linear and quadratic trends
```

- **What this means:** stigma fell from before to after, rose slightly from after to later, and was still well below its starting point later. The strong **quadratic** trend is that "drop, then level off" shape.
:::

::: {.qstep}
**Two ways to analyse repeated measures.** The multilevel model (Chapter 27) treats each student as having their own starting level and needs no sphericity:

```{r n16_lmer, message=FALSE}
m0 <- lme4::lmer(stigma ~ 1 + (1 | id), data = l16, REML = FALSE)
m1 <- lme4::lmer(stigma ~ time + (1 | id), data = l16, REML = FALSE)
anova(m0, m1)
```

- **What this means:** adding time improves the model enormously (χ²(2) = `r f(anova(m0, m1)$Chisq[2], 1)`, p-value < .001). Same conclusion, no sphericity assumption, and it copes with students who missed a time point.
- **Robust options:** a rank-based **Friedman** test (Chapter on non-parametric tests) or trimmed-mean methods (WRS2's `rmanova()`).
:::

::: {.qstep}
**Reporting a one-way repeated-measures ANOVA:**

> Mauchly's test indicated that sphericity was violated, so degrees of freedom were corrected with Greenhouse–Geisser estimates (ε = `r nz(summary(rm16)$pval.adjustments[1, "GG eps"], 2)`). CRMHL students' stigma changed over time, *F*(`r f(rm16$anova_table$"num Df", 2)`, `r f(rm16$anova_table$"den Df", 1)`) = `r f(rm16$anova_table$F)`, *p* < .001, η²~G~ = `r nz(rm16$anova_table$ges, 2)`. Holm-corrected comparisons showed stigma fell from before to after the program and stayed below its starting level six months later.
:::
::::

<details class="check"><summary>Which analysis of repeated measures doesn't assume sphericity and handles missing time points?</summary><div>A multilevel (mixed-effects) model.</div></details>

