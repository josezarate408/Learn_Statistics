## Page: Simple effects analysis and post hoc tests

:::: {.qpage}
::: {.qstep}
**Where we are.** The two-way ANOVA told us about each factor on average (the main effects) and whether they combine (the interaction). Now we zoom in.

A **simple effects analysis** looks at one factor's effect **within each level** of the other: "Did the program help **continuing-gen** students? Did it help **first-gen** students?" It's the natural follow-up to an interaction, and still informative when there isn't one.

**Think of it like…** a weather report. "It rained 2 inches across the state" is the main effect. "It rained 4 inches in the north and none in the south" is the simple effects: the same total, broken down by region.

R's **emmeans** package does this. Its name stands for **estimated marginal means**: the group means the model predicts, which you can then compare.

```{r n14_simple}
library(emmeans)
fit_lm <- lm(help_intent ~ condition * fg, data = survey)
pairs(emmeans(fit_lm, ~ condition | fg))
```

- **What this means:** the program raised willingness by about `r f(-summary(pairs(emmeans(lm(help_intent ~ condition * fg, data = survey), ~ condition | fg)))$estimate[1])` points for continuing-gen students and `r f(-summary(pairs(emmeans(lm(help_intent ~ condition * fg, data = survey), ~ condition | fg)))$estimate[2])` for first-gen students, and **both** effects are significant.
- **Why it helps:** it shows the program works in each group, not just on average.
:::

::: {.qstep}
**Post hoc analysis.** Each combination of the two factors (like "CRMHL, first-gen") is called a **cell**. With 2 × 2 = 4 cells, there are 6 pairs. To compare **every** cell with every other, ask emmeans for all pairs, with a correction for running many tests (Chapter 13):

```{r n14_posthoc}
pairs(emmeans(fit_lm, ~ condition * fg), adjust = "holm")
```

- **What this means:** six comparisons. The significant ones compare CRMHL cells with control cells; same-condition cells don't differ.
:::

::: {.qstep}
**Overall conclusions:** the program raises willingness; family background doesn't clearly matter; and the program's effect is similar for both groups (no interaction).
:::
::::

<details class="check"><summary>The interaction is significant. Which follow-up tells you where the effect of factor A holds?</summary><div>A simple effects analysis: the effect of A within each level of B.</div></details>

