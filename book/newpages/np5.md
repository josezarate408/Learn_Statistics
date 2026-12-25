## Page: Differences between several related groups: Friedman's ANOVA

:::: {.qpage}
```{r n19_fdata, include=FALSE}
fu19 <- read.csv("school_followup.csv")
w19 <- na.omit(merge(survey[, c("student_id", "condition", "stigma_pre", "stigma_post")], fu19, by = "student_id"))
m19 <- as.matrix(w19[w19$condition == "CRMHL", c("stigma_pre", "stigma_post", "stigma_followup")])
```

::: {.qstep}
**Theory.** This is the rank version of repeated-measures ANOVA (Chapter 17). Rank each student's scores **within that student** (1 = their lowest, 3 = their highest), then compare the **average rank** of each time. If nothing changed, each time would average a rank of about 2.

**A tiny example:** a student scores 3.5 before, 2.0 after and 2.5 later. Their ranks are 3, 1 and 2: highest before, lowest after.

- **What this means:** it's a repeated-measures ANOVA on within-person ranks, so it needs no sphericity or normality.
:::

::: {.qstep}
**Inputting data:** `friedman.test()` takes a **wide** matrix: one row per person, one column per time.

```{r n19_fr}
fr <- friedman.test(m19)
fr
colMeans(t(apply(m19, 1, rank)))   # average within-student rank at each time
```

**Reading the code:** `friedman.test(m19)` runs the test on the matrix (one row per CRMHL student, columns = before, after, later). The second line ranks each student's three scores (`apply(m19, 1, rank)` works row by row), then averages the ranks for each time.

- **What this means:** χ²~F~(2) = `r f(fr$statistic)`, p-value < .001: CRMHL students' stigma changed over time. "Before" has the highest average rank.
:::

::: {.qstep}
**Post hoc tests:** paired signed-rank tests between each pair of times, with a correction:

```{r n19_frph}
pairwise.wilcox.test(c(m19), rep(c("Before", "After", "Later"), each = nrow(m19)), paired = TRUE, p.adjust.method = "holm", exact = FALSE)
```

- **What this means:** stigma fell from before to after, rose slightly from after to later, and stayed below its starting point: the same story as the repeated-measures ANOVA (Chapter 17).
:::

::: {.qstep}
**Calculating an effect size: Kendall's W** (for "coefficient of concordance": how much students agree in their pattern of change) = χ²~F~ ÷ [N × (k − 1)] = `r f(fr$statistic / (nrow(m19) * 2), 2)`, from 0 (no change) to 1 (everyone changes the same way). **What this means:** a small-to-moderate effect.

**Writing and interpreting the results:**

> CRMHL students' stigma changed across the three time points, χ²~F~(2) = `r f(fr$statistic)`, *p* < .001, Kendall's *W* = `r nz(fr$statistic / (nrow(m19) * 2), 2)`. Holm-corrected Wilcoxon signed-rank tests showed lower stigma after the program and six months later than before.
:::
::::

<details class="check"><summary>In Friedman's ANOVA, are scores ranked across all people or within each person?</summary><div>Within each person, across the conditions or times.</div></details>

