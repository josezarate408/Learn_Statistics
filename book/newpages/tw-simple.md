## Page: Simple effects analysis and post hoc tests

:::: {.qpage}
::: {.qstep}
**Simple effects analysis** looks at one factor's effect **within each level** of the other. It's the natural follow-up to an interaction, and still informative when there isn't one.

```{r n14_simple}
library(emmeans)
fit_lm <- lm(help_intent ~ condition * fg, data = survey)
pairs(emmeans(fit_lm, ~ condition | fg))
```

- **What this means:** the program raised willingness by about `r f(-summary(pairs(emmeans(lm(help_intent ~ condition * fg, data = survey), ~ condition | fg)))$estimate[1])` points for continuing-gen students and `r f(-summary(pairs(emmeans(lm(help_intent ~ condition * fg, data = survey), ~ condition | fg)))$estimate[2])` for first-gen students, and **both** effects are significant.
- **Why it helps:** it shows the program works in each group, not just on average.
:::

::: {.qstep}
**Post hoc analysis.** To compare **every** cell with every other, ask emmeans for all pairs with a correction:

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

