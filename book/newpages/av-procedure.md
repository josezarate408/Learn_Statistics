## Page: One-way ANOVA in R: the general procedure

:::: {.qpage}
::: {.qstep}
**Packages:** base R's `aov()`, `lm()` and `oneway.test()`; **car** for `leveneTest()` and `Anova()`; **emmeans** for contrasts and follow-ups.

**Our data.** Four groups of students: control and CRMHL schools, each split into continuing-generation and first-generation students (first in their family to go to college). The outcome is willingness to seek help (1–7).

**General procedure** (the same six steps for any ANOVA in this book):

1. **Enter the data** in **long format**: one row per student, one column saying which group they're in, one column for the score.
2. **Explore:** each group's mean, SD and size, plus a plot.
3. **Check assumptions** (Chapter 10), especially equal spreads.
4. **Run the main analysis:** the ANOVA (and Welch's ANOVA if spreads differ).
5. **Follow up:** planned contrasts **or** post hoc tests.
6. **Report** F, df, p and an effect size.
:::

::: {.qstep}
**Entering the data.** Long format looks like this; `group` must be a **factor** (R's word for a category with a fixed set of levels, like the four groups):

| student_id | group | help_intent |
|---|---|---|
| ID001 | control, first-gen | 4 |
| ID002 | CRMHL, continuing-gen | 6 |
| … | … | … |
:::

::: {.qstep}
**Exploring the data:**

```{r n13_explore}
survey |>
  filter(!is.na(help_intent)) |>
  group_by(group) |>
  summarise(mean = mean(help_intent), sd = sd(help_intent), n = n())
```

**Reading the code:** take the survey, **and then** drop students who skipped the question, **and then** split them by group, **and then** summarise each group: its mean, SD and number of students (`n()`).

- **What this means:** the two CRMHL groups have higher means, and all four SDs are similar (about 1.2 to 1.4), a good sign for the equal-spread assumption.
:::

::: {.qstep}
**The main analysis:**

```{r n13_main}
fit <- aov(help_intent ~ group, data = survey)
summary(fit)
```

**Reading the code:** `aov()` ("analysis of variance") fits the ANOVA, and we store it as `fit`. `summary(fit)` prints the ANOVA table: the `group` row holds the spread between the groups, the `Residuals` row the spread inside them, and `F value` with `Pr(>F)` the test. The next pages read this table line by line.
:::
::::

<details class="check"><summary>What format should data be in for aov(): one column per group, or one column for group membership?</summary><div>Long format: one column saying which group each person is in, and one column for the score.</div></details>

