## Page: Interpreting F, and is ANOVA robust?

:::: {.qpage}
::: {.qstep}
**Interpreting F.** A significant F says the group means are not all equal.

- **What it tells you:** at least one group differs from at least one other, by more than luck would explain.
- **What it doesn't tell you:** **which** groups differ, or by how much. That's the job of planned contrasts and post hoc tests (next pages).
- **Think of it like…** a car's "check engine" light: it tells you something is wrong somewhere, not which part.
- **Watch out:** a non-significant F doesn't prove the means are equal. It only says the data can't show a difference; with more students, one might appear.
:::

::: {.qstep}
**Is ANOVA robust?** "Robust" means it still gives roughly correct p-values when assumptions are bent.

- **Non-normality:** fairly robust, especially with equal group sizes and decent samples (the central limit theorem helps).
- **Unequal spreads:** much less robust when group sizes **differ**. The F-test can raise too many false alarms (if the bigger groups have smaller spreads) or miss real effects.
- **Independence:** not robust at all. Clustered data (students grouped in schools) need a multilevel model (Chapter 27).
:::

::: {.qstep}
**The safeguard: Welch's ANOVA** doesn't assume equal spreads. It's the ANOVA version of Welch's t-test (Chapter 12), and `oneway.test()` runs it:

```{r n13_welch}
oneway.test(help_intent ~ group, data = survey)
```

- **What this means:** Welch's F (`r f(oneway.test(help_intent ~ group, data = survey)$statistic)`) matches the ordinary F (`r f(at[["F value"]][1])`). Same conclusion, so the equal-spread assumption isn't driving the result.
:::

::: {.qnote}
**Assumptions to check:** independence; roughly normal residuals; equal spreads in every group (homogeneity of variance). How to check each one: [Chapter 10, Exploring assumptions](10-assumptions.html).
:::
::::

<details class="check"><summary>F is significant. Can you now say the CRMHL first-gen group differs from the control first-gen group?</summary><div>Not yet. A significant F only says at least one pair differs; you need contrasts or post hoc tests to say which.</div></details>

