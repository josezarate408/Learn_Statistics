T = "Practice data: average test scores in a 2 × 2 tutoring study. On track: **no tutoring 71, tutoring 81**. Started behind: **no tutoring 56, tutoring 76**. (Two students per cell; scores within each cell are 1 point either side of the mean.)"
W = {
"Two factors at once": T + r"""

**Problem.** Compute both main effects.

1. Tutoring main effect: average with tutoring $= (81 + 76)/2 = 78.5$; without $= (71 + 56)/2 = 63.5$. Effect $= 78.5 - 63.5 = 15$ points.
2. Starting-level main effect: on track $= (71 + 81)/2 = 76$; behind $= (56 + 76)/2 = 66$. Effect $= 10$ points.

**Answer:** Averaging over the other factor, tutoring adds 15 points and being on track adds 10.
""",
"What an interaction looks like": T + r"""

**Problem.** Is there an interaction? Compute the "difference of differences."

1. Tutoring effect for on-track students: $81 - 71 = 10$.
2. Tutoring effect for students who started behind: $76 - 56 = 20$.
3. Difference of differences: $20 - 10 = 10$. If it were 0, the lines would be parallel.

```{r wk-int15, fig.height=3}
cm <- data.frame(tut = rep(c("No tutoring", "Tutoring"), 2), start = rep(c("On track", "Behind"), each = 2), score = c(71, 81, 56, 76))
ggplot(cm, aes(tut, score, colour = start, group = start)) + geom_line(linewidth = 1.2) + geom_point(size = 3) +
  scale_colour_manual(values = c(orange, blue), name = NULL) + labs(x = NULL, y = "Mean score")
```

**Answer:** Yes: tutoring helps students who started behind twice as much (20 vs 10 points). The lines aren't parallel.
""",
"The model": T + r"""

**Problem.** Run the two-way ANOVA on the 8 scores.

```{r}
tut15 <- data.frame(tut = rep(c("no", "yes"), each = 2, times = 2), start = rep(c("on", "behind"), each = 4),
                    score = c(70, 72, 80, 82, 55, 57, 75, 77))
summary(aov(score ~ tut * start, data = tut15))
```

1. Each effect has its own SS, F and p.
2. Within-cell variability is tiny ($MS_{\text{within}} = 2$), so every effect is significant, including the interaction, F(1, 4) = 25, p = .007.

**Answer:** Main effects of tutoring and starting level, plus a significant interaction.
""",
"A real two-way ANOVA": r"""
**Problem.** The survey's cell means for willingness are: control continuing-gen 4.33, control first-gen 4.60, CRMHL continuing-gen 5.00, CRMHL first-gen 5.11. Compute the program effect in each group and the difference of differences.

1. Continuing-gen: $5.00 - 4.33 = 0.67$.
2. First-gen: $5.11 - 4.60 = 0.51$.
3. Difference: $0.67 - 0.51 = 0.16$, small.

**Answer:** The program helps both groups by roughly the same amount, which matches the non-significant interaction (p = .47).
""",
"Effect sizes": T + r"""

**Problem.** With SS tutoring = 450, SS start = 200, SS interaction = 50 and SS within = 8, compute partial $\eta^2$ for each.

1. Tutoring: $450/(450 + 8) = 0.98$.
2. Start: $200/(200 + 8) = 0.96$.
3. Interaction: $50/(50 + 8) = 0.86$.

**Answer:** All huge, because the made-up within-cell noise is tiny. Real data rarely look like this.
""",
"Unbalanced designs": r"""
**Problem.** Why does the order of factors in `aov()` matter when cells have different sizes?

1. With unequal cells, the two factors are correlated (e.g., more first-gen students in one condition).
2. Type I SS gives the **first** factor credit for any overlap.
3. Swap the order and the overlap moves to the other factor, changing both SSs.

**Answer:** Use Type II SS (`car::Anova(model, type = 2)`) so each main effect is tested after the other, and the order no longer matters.
""",
"Following up": T + r"""

**Problem.** The interaction is significant. Test the simple effect of tutoring separately for each starting level.

```{r}
tut15 <- data.frame(tut = rep(c("no", "yes"), each = 2, times = 2), start = rep(c("on", "behind"), each = 4),
                    score = c(70, 72, 80, 82, 55, 57, 75, 77))
emmeans::emmeans(lm(score ~ tut * start, data = tut15), pairwise ~ tut | start)$contrasts
```

**Answer:** Tutoring adds 20 points for students who started behind and 10 for on-track students; both effects are significant here. Report the simple effects, not just "tutoring helps by 15."
""",
"Repeated measures: the same people over time": r"""
**Problem.** Four students rate stress at three times:

| Student | Week 1 | Week 2 | Week 3 |
|---|---|---|---|
| 1 | 3 | 2 | 2 |
| 2 | 4 | 3 | 3 |
| 3 | 2 | 2 | 1 |
| 4 | 3 | 2 | 2 |

Compute the time means. Why not use a regular one-way ANOVA?

1. Week means: $12/4 = 3$, $9/4 = 2.25$, $8/4 = 2$.
2. Student 2 is high every week, student 3 low every week. A regular ANOVA would count those stable person differences as noise.

**Answer:** Means 3, 2.25, 2. Repeated-measures ANOVA removes each student's baseline, so it can detect the drop with only 4 students.
""",
"Getting the data into long format": r"""
**Problem.** Reshape the 4 × 3 stress table into long format.

```{r}
stress <- data.frame(id = 1:4, wk1 = c(3, 4, 2, 3), wk2 = c(2, 3, 2, 2), wk3 = c(2, 3, 1, 2))
stress_long <- tidyr::pivot_longer(stress, c(wk1, wk2, wk3), names_to = "week", values_to = "stress")
head(stress_long, 6)
nrow(stress_long)
```

**Answer:** 12 rows: one per student per week, with columns `id`, `week`, `stress`.
""",
"A mixed design": r"""
**Problem.** Run the repeated-measures ANOVA on the stress data.

```{r}
stress <- data.frame(id = 1:4, wk1 = c(3, 4, 2, 3), wk2 = c(2, 3, 2, 2), wk3 = c(2, 3, 1, 2))
stress_long <- tidyr::pivot_longer(stress, c(wk1, wk2, wk3), names_to = "week", values_to = "stress")
summary(aov(stress ~ week + Error(factor(id) / week), data = stress_long))
```

1. The "Error: factor(id)" stratum holds the differences **between** students (SS 4.25), set aside.
2. The week effect is tested against the much smaller within-student error: F(2, 6) = 13, p = .007.

**Answer:** Stress dropped significantly over the three weeks. Add a between-subjects factor (like condition) to make it a mixed design.
""",
"Sphericity": r"""
**Problem.** For the stress data, compute the variance of each pair of week differences.

1. Wk1 − wk2: 1, 1, 0, 1 → variance 0.25.
2. Wk2 − wk3: 0, 0, 1, 0 → variance 0.25.
3. Wk1 − wk3: 1, 1, 1, 1 → variance 0.

**Answer:** The variances (0.25, 0.25, 0) aren't equal, so sphericity is questionable. Software applies the Greenhouse–Geisser correction, which shrinks the df and makes the test more cautious.
""",
"Follow-up comparisons": r"""
**Problem.** Which weeks differ? Use paired t-tests (and remember to correct for multiple comparisons, e.g. with `p.adjust(..., "holm")`).

```{r}
stress <- data.frame(wk1 = c(3, 4, 2, 3), wk2 = c(2, 3, 2, 2), wk3 = c(2, 3, 1, 2))
p_raw <- c(w1_w2 = t.test(stress$wk1, stress$wk2, paired = TRUE)$p.value,
           w2_w3 = t.test(stress$wk2, stress$wk3, paired = TRUE)$p.value,
           w1_w3 = NA)
p_raw
```

1. Week 1 vs week 3: every student dropped exactly 1 point, so the differences have zero spread and a t-test can't even be computed (a perfectly consistent drop).
2. Week 1 vs 2 (p ≈ .06) and week 2 vs 3 (p ≈ .39) are not significant on their own with 4 students.

**Answer:** The clear change is week 1 to week 3. With so few students, the overall ANOVA is more convincing than any one pairwise test.
""",
"When assumptions fail: the Friedman test": r"""
**Problem.** Use the Friedman test on the stress data.

```{r}
friedman.test(as.matrix(data.frame(wk1 = c(3, 4, 2, 3), wk2 = c(2, 3, 2, 2), wk3 = c(2, 3, 1, 2))))
```

1. Within each student, rank the three weeks (1 = lowest).
2. Week 1 gets the highest rank for every student; the test asks whether rank sums differ more than chance allows.

**Answer:** $\chi^2(2) = 6.5$, p = .039: stress changed over time, without assuming normality.
""",
"Reporting": T + r"""

**Problem.** Write the results for the tutoring study.

**Answer:** "A 2 (tutoring) × 2 (starting level) ANOVA showed main effects of tutoring, *F*(1, 4) = 225, *p* < .001, and starting level, *F*(1, 4) = 100, *p* < .001, qualified by an interaction, *F*(1, 4) = 25, *p* = .007. Tutoring raised scores by 20 points for students who started behind and by 10 points for students on track."
""",
}
