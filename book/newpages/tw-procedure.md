## Page: Factorial ANOVA in R: procedure, data and contrasts

:::: {.qpage}
::: {.qstep}
**Packages:** **car** (`Anova()` for Type II/III sums of squares), **emmeans** (simple effects and follow-ups), **ggplot2** (interaction plots).

**General procedure:**

1. **Enter the data:** long format, with one factor column per factor and one score column.
2. **Explore:** cell means, SDs and sizes, and an interaction plot.
3. **Choose contrasts** (and sums of squares type).
4. **Fit the model** with `*` between the factors (main effects **and** interaction).
5. **Check the fitted model:** residuals roughly normal and similar spread in every cell (Page 10 has the fixes). Do this before reading any results.
6. **Interpret** the interaction first, then the main effects.
7. **Follow up** with simple effects or post hoc tests, and **report**.
:::

::: {.qstep}
**Exploring the data.** `with(survey, ...)` lets us name columns without writing `survey$` each time. `tapply(help_intent, list(condition, fg), mean, na.rm = TRUE)` makes a table of mean willingness for each cell; `table(condition, fg)` counts students in each cell:

```{r n14_cells}
with(survey, tapply(help_intent, list(condition, fg), mean, na.rm = TRUE))
with(survey, table(condition, fg))
```

- **What this means:** CRMHL means are higher in both backgrounds, and the cells have unequal sizes, which matters for the next point.
:::

::: {.qstep}
**Choosing contrasts and sums of squares.** This is a technical point, so here's the gist: when cells have different numbers of students, the two factors overlap a little, and there's more than one way to split the spread between them. The "type" of sums of squares is which way you choose. With unequal cells, the order of factors changes R's default (Type I) results. Two safe options:

- **Type II** (`car::Anova(fit, type = 2)`): tests each main effect after the other, assuming no interaction. Good when the interaction isn't significant.
- **Type III** (`car::Anova(fit, type = 3)`): tests each effect after **all** others; requires **sum-to-zero contrasts**, set with `options(contrasts = c("contr.sum", "contr.poly"))`.
- **Why it matters:** with Type III and R's default treatment contrasts, the main effects come out wrong.
:::

::: {.qnote}
**Assumptions to check:** independence; roughly normal residuals; equal spreads in every cell. How to check each one: [Chapter 10, Exploring assumptions](10-assumptions.html).
:::
::::

<details class="check"><summary>You want Type III sums of squares in R. What must you set first?</summary><div>Sum-to-zero contrasts, for example <code>options(contrasts = c("contr.sum", "contr.poly"))</code>.</div></details>

