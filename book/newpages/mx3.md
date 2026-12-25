## Page: Mixed designs as a GLM, and following up

:::: {.qpage}
::: {.qstep}
**Mixed designs as a GLM.** The same analysis is a **multilevel regression** (Chapter 27 covers these fully): each student gets their own starting level (a random intercept), and the factors and interactions are fixed effects.

```{r n18_lmer, message=FALSE}
library(lmerTest)
mx_lmm <- lmer(stigma ~ condition * fg * time + (1 | id), data = l18)
anova(mx_lmm)
```

**Reading the code:** `condition * fg * time` fits all three factors and their interactions; `(1 | id)` gives each student their own starting level. `anova()` prints an F-test for each effect.

- **What this means:** the same pattern of results: a strong condition × time interaction, nothing involving background. **Why it helps:** it doesn't assume sphericity and handles students who missed a time point.
:::

::: {.qstep}
**Setting contrasts and following up the interaction.** Compare the conditions **at each time** (a simple effects analysis, Chapter 15). `condition | time` means "compare conditions, separately at each time":

```{r n18_simple}
pairs(emmeans(mx, ~ condition | time), adjust = "holm")
```

- **Before:** no clear difference (as expected after random assignment).
- **After:** CRMHL stigma about `r f(abs(summary(pairs(emmeans(mx, ~ condition | time)))$estimate[2]))` points lower.
- **Later:** still about `r f(abs(summary(pairs(emmeans(mx, ~ condition | time)))$estimate[3]))` points lower.
- **Conclusions:** the program lowered stigma, the effect lasted six months (shrinking a little), and it worked the same for first-generation and continuing-generation students.
:::
::::

<details class="check"><summary>Why is "no difference before the program" good news in this analysis?</summary><div>It shows the groups started out similar, so later differences can be credited to the program.</div></details>

