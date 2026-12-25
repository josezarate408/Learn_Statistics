## Page: One-way ANOVA in R: the general procedure

:::: {.qpage}
::: {.qstep}
**Packages:** base R's `aov()`, `lm()` and `oneway.test()`; **car** for `leveneTest()` and `Anova()`; **emmeans** for contrasts and follow-ups.

**General procedure:**

1. **Enter the data** in **long format**: one row per student, one column saying which group they're in, one column for the score.
2. **Explore:** each group's mean, SD and size, plus a plot.
3. **Check assumptions** (Chapter 10), especially equal spreads.
4. **Run the main analysis:** the ANOVA (and Welch's ANOVA if spreads differ).
5. **Follow up:** planned contrasts **or** post hoc tests.
6. **Report** F, df, p and an effect size.
:::

::: {.qstep}
**Entering the data.** Long format looks like this; `group` must be a **factor**:

| student_id | group | help_intent |
|---|---|---|
| ID001 | control, first-gen | 4 |
| ID002 | CRMHL, continuing-gen | 6 |
| … | … | … |
:::

::: {.qstep}
**Exploring the data:**

```{r n13_explore}
aggregate(help_intent ~ group, data = survey, function(x) c(mean = mean(x), sd = sd(x), n = length(x)))
```

- **What this means:** the two CRMHL groups have higher means, and all four SDs are similar (about 1.2 to 1.4), a good sign for the equal-spread assumption.
:::

::: {.qstep}
**The main analysis:**

```{r n13_main}
fit <- aov(help_intent ~ group, data = survey)
summary(fit)
```

The next pages read this table line by line.
:::
::::

<details class="check"><summary>What format should data be in for aov(): one column per group, or one column for group membership?</summary><div>Long format: one column saying which group each person is in, and one column for the score.</div></details>

