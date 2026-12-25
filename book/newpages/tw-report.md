## Page: Robust factorial ANOVA, effect sizes and reporting

:::: {.qpage}
::: {.qstep}
**Robust factorial ANOVA.** (Robust = trustworthy even when assumptions are bent; residuals = each student's distance from their cell's mean.) If the residuals are badly non-normal or spreads differ a lot between cells:

- use **robust (HC3) standard errors**, which don't assume equal spreads: `car::Anova(fit_lm, type = 2, white.adjust = "hc3")`;
- compare **trimmed means** with the WRS2 package (`t2way()`);
- or **bootstrap** the effects (Chapter 26).

```{r n14_hc3, warning=FALSE}
car::Anova(fit_lm, type = 2, white.adjust = "hc3")
```

- **What this means:** the same conclusions with robust standard errors, so unequal spreads aren't driving the result.
:::

::: {.qstep}
**Effect sizes.** For each effect, **partial η²** = its SS ÷ (its SS + residual SS):

- condition: `r f(pes[1], 3)`; family background: `r f(pes[2], 3)`; interaction: `r f(pes[3], 3)`.
- **What this means:** the program explains about `r round(100 * pes[1])`% of the variance it could explain; the other two explain almost nothing.
- **For the key comparisons,** report the difference and Cohen's *d* from the simple effects.
:::

::: {.qstep}
**Reporting a two-way ANOVA.** "Between-subjects" means each student is in only one cell:

> A 2 (condition) × 2 (family background) between-subjects ANOVA on willingness to seek help showed a main effect of condition, *F*(1, `r tb$Df[4]`) = `r f(tb[["F value"]][1])`, *p* < .001, partial η² = `r nz(pes[1], 2)`, with CRMHL students more willing than control students. Neither the main effect of family background, *F*(1, `r tb$Df[4]`) = `r f(tb[["F value"]][2])`, *p* `r pf(tb[["Pr(>F)"]][2])`, nor the interaction, *F*(1, `r tb$Df[4]`) = `r f(tb[["F value"]][3])`, *p* `r pf(tb[["Pr(>F)"]][3])`, was significant. Simple effects showed the program raised willingness for both continuing-generation and first-generation students (both *p*s < .001).
:::
::::

<details class="check"><summary>What does partial η² leave out of the denominator, compared with η²?</summary><div>The other effects' sums of squares: it's this effect's SS divided by (this effect's SS + residual SS).</div></details>

