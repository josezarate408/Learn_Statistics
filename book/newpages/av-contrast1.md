## Page: Planned contrasts: choosing them and defining weights

:::: {.qpage}
::: {.qstep}
**Planned contrasts** test specific comparisons you decided on **before** seeing the data, based on your hypotheses.

- **Why it helps:** instead of every possible pair, you test only the few questions you care about, which keeps power high and false alarms low.
:::

::: {.qstep}
**Choosing which contrasts to do.** Think of the spread between groups as a cake you cut into pieces, one question per piece:

1. **CRMHL vs control** (both CRMHL groups against both control groups): did the program matter?
2. **First-gen vs continuing-gen, within control.**
3. **First-gen vs continuing-gen, within CRMHL.**

- **The rules:** each contrast compares **two chunks**; once a group has been singled out it isn't used again; and with k groups you get **k − 1** contrasts (here 3).
:::

::: {.qstep}
**Defining contrasts using weights.** Give each group a number (a **weight**):

| Group | Contrast 1 | Contrast 2 | Contrast 3 |
|---|---|---|---|
| control, continuing-gen | −1 | −1 | 0 |
| control, first-gen | −1 | +1 | 0 |
| CRMHL, continuing-gen | +1 | 0 | −1 |
| CRMHL, first-gen | +1 | 0 | +1 |

- **The rules:** groups in one chunk get positive weights, the other chunk negative; groups left out get **0**; and the weights **add up to 0**.
- **Orthogonal (independent) contrasts:** multiply the weights of two contrasts group by group and add them up. If you get 0, the two contrasts ask separate questions. These three are all orthogonal.
:::

::: {.qstep}
In R, attach the weights to the factor, then read the regression table:

```{r n13_contr}
contrasts(survey$group) <- cbind(CRMHLvsControl = c(-1, -1, 1, 1), GenInControl = c(-1, 1, 0, 0), GenInCRMHL = c(0, 0, -1, 1))
round(summary.lm(aov(help_intent ~ group, data = survey))$coefficients, 3)
```

- **Contrast 1:** t = `r f(summary.lm(aov(help_intent ~ group, data = survey))$coefficients[2, 3])`, p-value < .001. **What this means:** CRMHL students are more willing than control students.
- **Contrasts 2 and 3:** both p-values above .05. **What this means:** within each condition, first-gen and continuing-gen students don't clearly differ.
:::

```{r n13_reset, include=FALSE}
contrasts(survey$group) <- NULL
```
::::

<details class="check"><summary>Do the weights −1, −1, +2, 0 make a valid contrast?</summary><div>Yes: they add up to 0 and compare two chunks (the first two groups against the third), with the fourth group left out.</div></details>

