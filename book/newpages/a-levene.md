## Page: Testing for homogeneity of variance

:::: {.qpage}
::: {.qstep}
**Homogeneity of variance** means each group has about the same spread. When spreads differ, it's called **heteroscedasticity**.

- **Why it matters:** the classic t-test and ANOVA pool the groups' spreads into one number. If one group is much more spread out, that pooled number is wrong for everyone, like using one shoe size for a whole family.
:::

::: {.qstep}
**Levene's test** (named after the statistician Howard Levene) asks: "are the groups' spreads different?" Null hypothesis: the spreads are equal. So a small p-value says "unequal spreads."

```{r n10_lev}
car::leveneTest(help_intent ~ condition, data = survey)
```

**Reading the code:** `help_intent ~ condition` means "willingness, split by condition." `car::` tells R to use `leveneTest()` from the **car** package.

- **What R gives you:** F(`r car::leveneTest(help_intent ~ condition, data = survey)$Df[1]`, `r car::leveneTest(help_intent ~ condition, data = survey)$Df[2]`) = `r f(car::leveneTest(help_intent ~ condition, data = survey)[1, "F value"])`, p-value = `r f(car::leveneTest(help_intent ~ condition, data = survey)[1, "Pr(>F)"], 3)`.
- **What this means:** no clear evidence that the two groups' spreads differ.
- **Note:** `leveneTest()` uses the median by default (the Brown–Forsythe version), which is sturdier when data are skewed.
:::

::: {.qstep}
**Reporting Levene's test:**

> The variances of willingness were similar across conditions, *F*(`r car::leveneTest(help_intent ~ condition, data = survey)$Df[1]`, `r car::leveneTest(help_intent ~ condition, data = survey)$Df[2]`) = `r f(car::leveneTest(help_intent ~ condition, data = survey)[1, "F value"])`, *p* = `r nz(car::leveneTest(help_intent ~ condition, data = survey)[1, "Pr(>F)"], 3)`.
:::

::: {.qstep}
**Hartley's F~max~: the variance ratio.** Divide the largest group variance by the smallest. (The **variance** is the SD squared.) In the code, `group_by(condition)` splits the students by condition, and `summarise(variance = var(help_intent, na.rm = TRUE))` computes each group's variance while skipping missing answers:

```{r n10_fmax}
v <- survey |>
  group_by(condition) |>                                   # one row per condition
  summarise(variance = var(help_intent, na.rm = TRUE))     # each group's variance
v
max(v$variance) / min(v$variance)                          # largest ÷ smallest
```

- **What this means:** the ratio is `r f(max(tapply(survey$help_intent, survey$condition, var, na.rm = TRUE)) / min(tapply(survey$help_intent, survey$condition, var, na.rm = TRUE)))`. A common rough guide: under **2** is usually fine. (Hartley's table gives exact cut-offs, which get stricter as groups get bigger.)
- **Why it helps:** it's a **size**, so unlike Levene's test it doesn't depend on sample size.
:::

::: {.qnote}
**Best practice:** don't use Levene's test to *choose* between Student's and Welch's t-test; that two-step routine distorts p-values. Use **Welch's t-test** (R's default) and **Welch's ANOVA** routinely; they handle unequal spreads and lose almost nothing when spreads are equal.
:::
::::

<details class="check"><summary>Group variances are 4.9 and 7.0. What is Hartley's Fmax, and is it worrying?</summary><div>7.0 ÷ 4.9 ≈ 1.4, under the rough guide of 2, so the spreads are similar enough.</div></details>

