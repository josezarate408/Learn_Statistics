## Page: MANOVA using R

:::: {.qpage}
::: {.qstep}
**Packages:** base R's `manova()`, **MASS** for discriminant analysis (`lda()`), **rstatix** for Box's M. **General procedure:** enter data (one row per person, one column per outcome, one group column) → explore → check assumptions → fit with `manova(cbind(y1, y2, y3) ~ group)` → choose a test statistic → follow up → report.
:::

::: {.qstep}
**Exploring the data:** means of each outcome per group:

```{r n21_means}
aggregate(cbind(stigma_post, mhl_post, help_intent) ~ grp, data = md, function(x) round(mean(x), 2))
```

- **What this means:** CRMHL groups have lower stigma, more knowledge and more willingness than control groups.
:::

::: {.qstep}
**The MANOVA model:**

```{r n21_model}
mv <- manova(cbind(stigma_post, mhl_post, help_intent) ~ grp, data = md)
summary(mv, test = "Pillai")
```

- **What this means:** Pillai's trace V = `r f(summary(mv, test = "Pillai")$stats[1, 2], 3)`, F(`r summary(mv)$stats[1, 4]`, `r summary(mv)$stats[1, 5]`) = `r f(summary(mv)$stats[1, 3])`, p-value < .001: the groups differ on the combination of outcomes.
- **Setting contrasts:** as in ANOVA, set contrasts on `grp` before fitting to test planned comparisons across all outcomes at once.
:::

::: {.qstep}
**Follow-up: univariate tests**, one ANOVA per outcome:

```{r n21_uni}
summary.aov(mv)
```

- **What this means:** each outcome differs across groups on its own too. Apply a correction (for example Bonferroni: .05 ÷ 3) when judging these.
:::
::::

<details class="check"><summary>How do you tell manova() that there are three outcomes?</summary><div>Combine them on the left of the formula with <code>cbind(y1, y2, y3)</code>.</div></details>

