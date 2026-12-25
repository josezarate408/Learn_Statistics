## Page: Planned contrasts: choosing them and defining weights

:::: {.qpage}
::: {.qstep}
**Where we are.** A significant F says "some groups differ." There are two ways to find out **which**:

1. **Planned contrasts** (this page): you decide, **before** looking at the data, the few specific comparisons your hypotheses are about.
2. **Post hoc tests** (a few pages on): you compare **every** pair afterwards, because you had no specific prediction.

**Think of it like…** shopping with a list vs wandering every aisle. With a list (planned contrasts) you check only the shelves you came for. Wandering every aisle (post hoc tests) means you'll see more, but you're also more likely to pick up something you didn't need: a false alarm.

- **Why it helps:** testing only a few planned questions keeps **power** high (you're more likely to find a real effect) and keeps false alarms low, because you run fewer tests.
- **Our four groups:** control continuing-gen, control first-gen, CRMHL continuing-gen and CRMHL first-gen ("first-gen" = first in their family to go to college).
:::

::: {.qstep}
**Choosing which contrasts to do.** Think of the spread between groups as a cake you cut into pieces, one question per piece:

1. **CRMHL vs control** (both CRMHL groups against both control groups): did the program matter?
2. **First-gen vs continuing-gen, within control.**
3. **First-gen vs continuing-gen, within CRMHL.**

- **The rules:** each contrast compares **two chunks**; once a group has been singled out it isn't used again; and with k groups you get **k − 1** contrasts (here 3).
:::

::: {.qstep}
**Defining contrasts using weights.** To tell R which groups to compare, give each group a number (a **weight**). Groups on one side of the comparison get plus signs, groups on the other side get minus signs, and groups you're ignoring get 0:

| Group | Contrast 1 | Contrast 2 | Contrast 3 |
|---|---|---|---|
| control, continuing-gen | −1 | −1 | 0 |
| control, first-gen | −1 | +1 | 0 |
| CRMHL, continuing-gen | +1 | 0 | −1 |
| CRMHL, first-gen | +1 | 0 | +1 |

- **The rules:** groups in one chunk get positive weights, the other chunk negative; groups left out get **0**; and the weights **add up to 0**.
- **Why add up to 0?** Think of a see-saw. The plus side and the minus side must balance, so that if every group had the same mean, the contrast would come out as exactly 0: "no difference." A contrast that isn't balanced would show a "difference" even when there isn't one.
- **Orthogonal (independent) contrasts:** multiply the weights of two contrasts group by group and add them up. If you get 0, the two contrasts ask separate questions. These three are all orthogonal.
:::

::: {.qstep}
In R, attach the weights to the factor, then read the regression table. Each contrast gets its own row, with a **t-test value** (signal ÷ noise) and a **p-value**:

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

