## Page: Two-way ANOVA: behind the scenes

:::: {.qpage}
```{r n14_toy, include=FALSE}
toy2 <- data.frame(tutoring = factor(rep(rep(c("No", "Yes"), each = 4), 2)), prior = factor(rep(c("Low", "High"), each = 8), levels = c("Low", "High")),
                   score = c(48, 52, 50, 50, 58, 62, 60, 60, 68, 72, 70, 70, 88, 92, 90, 90))
tt2 <- summary(aov(score ~ tutoring * prior, data = toy2))[[1]]
```

::: {.qstep}
**A page about what happens inside.** Like one-way ANOVA (Chapter 13), a two-way ANOVA splits all the differences between students into pieces, one for each question. We'll use a tiny made-up example so you can see the pieces clearly.

A small example: 16 students, tutoring (no/yes) × prior achievement (low/high), 4 per cell. Cell means: low/no 50, low/yes 60, high/no 70, high/yes 90.

**Total sum of squares (SS~T~):** every score's squared distance from the grand mean (`r f(mean(toy2$score), 1)`): **`r f(sum((toy2$score - mean(toy2$score))^2), 0)`**. **What this means:** all the spread there is to explain.
:::

::: {.qstep}
**The model sum of squares (SS~M~):** each **cell** mean's squared distance from the grand mean, times the cell size: **`r f(sum(tt2[["Sum Sq"]][1:3]), 0)`**. In a two-way ANOVA it splits into three pieces:

- **SS~A~ (tutoring):** how far the tutoring means are from the grand mean: `r f(tt2[["Sum Sq"]][1], 0)`.
- **SS~B~ (prior):** how far the prior-achievement means are: `r f(tt2[["Sum Sq"]][2], 0)`.
- **SS~A×B~ (interaction):** whatever cell differences are left after the two main effects (the part that only makes sense by looking at the **combination** of the two factors): `r f(tt2[["Sum Sq"]][3], 0)`.
:::

::: {.qstep}
**The residual sum of squares (SS~R~):** each student's distance from their **own cell's** mean: `r f(tt2[["Sum Sq"]][4], 0)`. **What this means:** differences the model can't explain.

**Think of it like…** splitting a restaurant bill. The total (SS~T~) is divided into what each person ordered (each effect) plus a leftover tip that nobody claims (the residual).

**The F-ratios:** divide each SS by its df (degrees of freedom) to get a mean square, an average amount of spread, then divide by the residual mean square:

```{r n14_toyaov}
summary(aov(score ~ tutoring * prior, data = toy2))
```

- **What this means:** all three effects are large here. Tutoring helps, prior achievement matters, and tutoring helps the high-prior group **more** (10 points vs 20), which is the interaction.
:::

::: {.qformula}
$$SS_T = SS_A + SS_B + SS_{A \times B} + SS_R, \qquad F_A = \frac{SS_A / df_A}{SS_R / df_R}$$

| Symbol | Means | Here |
|---|---|---|
| $df_A$, $df_B$ | levels − 1 for each factor | 1 and 1 |
| $df_{A \times B}$ | $df_A \times df_B$ | 1 |
| $df_R$ | people − number of cells | 16 − 4 = 12 |
:::
::::

<details class="check"><summary>In a 3 × 2 design, how many degrees of freedom does the interaction have?</summary><div>(3 − 1) × (2 − 1) = 2.</div></details>

