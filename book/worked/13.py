T = "Practice data: nine students try three apps for learning vocabulary and take a 10-word quiz. App A: **2, 3, 4**. App B: **4, 5, 6**. App C: **6, 7, 8**."
W = {
"The question ANOVA asks": T + r"""

**Problem.** Write the hypotheses, and say why one ANOVA beats three t-tests.

1. $H_0$: $\mu_A = \mu_B = \mu_C$ (all apps work equally well).
2. $H_1$: at least one app's mean differs.
3. Three t-tests (A–B, A–C, B–C) at $\alpha = .05$ each give about $1 - 0.95^3 = 14\%$ chance of at least one false alarm. One ANOVA keeps it at 5%.

**Answer:** ANOVA asks one question about all three means at once.
""",
"Splitting the variability": T + r"""

**Problem.** Compute $SS_{\text{between}}$, $SS_{\text{within}}$ and $SS_{\text{total}}$.

1. Group means: A = 3, B = 5, C = 7. Grand mean = $(3 + 5 + 7)/3 = 5$ (groups are equal size).
2. Between: each group mean's squared distance from 5 is 4, 0, 4. Times 3 students each: $3 \times (4 + 0 + 4) = 24$.
3. Within: in each group the scores are 1 below, equal to, and 1 above the group mean: $1 + 0 + 1 = 2$ per group, so $2 \times 3 = 6$.
4. Total: $24 + 6 = 30$. (Check: squared distances of all nine scores from 5 are 9, 4, 1, 1, 0, 1, 1, 4, 9 = 30.)

**Answer:** SS between 24, within 6, total 30.
""",
"The F ratio": T + r"""

**Problem.** Finish the ANOVA: mean squares, F and p.

1. $df_{\text{between}} = 3 - 1 = 2$; $MS_{\text{between}} = 24/2 = 12$.
2. $df_{\text{within}} = 9 - 3 = 6$; $MS_{\text{within}} = 6/6 = 1$.
3. $F = 12/1 = 12$ with (2, 6) df.

```{r}
apps <- data.frame(app = rep(c("A", "B", "C"), each = 3), score = c(2, 3, 4, 4, 5, 6, 6, 7, 8))
summary(aov(score ~ app, data = apps))
```

**Answer:** F(2, 6) = 12, p = .008: the apps don't all work equally well.
""",
"A real example": r"""
**Problem.** Read this R output: `group  Df 3  Sum Sq 52.7  Mean Sq 17.58  F 11.09  p 4.5e-07`; `Residuals  Df 531  Sum Sq 842.1  Mean Sq 1.586`. Check F and state the conclusion.

1. $MS_{\text{between}} = 52.7/3 = 17.57$. $MS_{\text{within}} = 842.1/531 = 1.586$.
2. $F = 17.57/1.586 = 11.08$, matching the output (rounding).
3. With df (3, 531), p is far below .001.

**Answer:** At least one of the four groups differs in willingness to seek help, F(3, 531) = 11.09, p < .001.
""",
"Effect size: eta squared": T + r"""

**Problem.** Compute $\eta^2$ for the apps example and for the real example (SS between 52.7, SS within 842.1).

1. Apps: $24/30 = 0.80$.
2. Real data: $52.7/(52.7 + 842.1) = 52.7/894.8 = 0.059$.

**Answer:** The apps explain 80% of the variation in quiz scores (tidy made-up data); the real groups explain about 6% of the variation in willingness. Real effects are usually much smaller.
""",
"Post hoc comparisons": T + r"""

**Problem.** Which pairs of apps differ? Use Tukey's HSD.

1. Differences: B − A = 2, C − A = 4, C − B = 2.
2. Tukey's critical difference: $q \times \sqrt{MS_{\text{within}}/n} = 4.34 \times \sqrt{1/3} = 4.34 \times 0.577 = 2.51$.
3. Only C − A (4) exceeds 2.51.

```{r}
apps <- data.frame(app = rep(c("A", "B", "C"), each = 3), score = c(2, 3, 4, 4, 5, 6, 6, 7, 8))
TukeyHSD(aov(score ~ app, data = apps))
```

**Answer:** Only App C vs App A differs significantly (p = .006). B sits in between and isn't clearly different from either.
""",
"Planned contrasts": T + r"""

**Problem.** Before the study, you predicted App C (the new one) beats the average of A and B. Test that contrast.

1. Weights: A = −½, B = −½, C = +1 (they sum to 0).
2. Estimate: $-\tfrac12(3) - \tfrac12(5) + 1(7) = -4 + 7 = 3$.
3. SE: $\sqrt{MS_{\text{within}} \sum w^2/n} = \sqrt{1 \times (0.25 + 0.25 + 1)/3} = \sqrt{0.5} = 0.707$.
4. $t = 3/0.707 = 4.24$ with 6 df, p ≈ .005.

**Answer:** App C scores 3 words more than the average of the old apps, t(6) = 4.24, p = .005. A focused prediction gives a sharper answer than testing every pair.
""",
"Assumptions": T + r"""

**Problem.** Check the equal-variance assumption for the apps data.

1. Each group's SD: A $\{2,3,4\}$ = 1; B = 1; C = 1.
2. Largest ÷ smallest = 1, far below the rough limit of 2.

**Answer:** Variances are equal, so the regular ANOVA is fine. If one group's SD were 3 and another's 1, you'd switch to Welch's ANOVA (`oneway.test()`).
""",
"ANOVA is a special case of regression": T + r"""

**Problem.** Fit the apps data as a regression and interpret the coefficients.

```{r}
apps <- data.frame(app = rep(c("A", "B", "C"), each = 3), score = c(2, 3, 4, 4, 5, 6, 6, 7, 8))
coef(lm(score ~ app, data = apps))
```

1. Intercept = 3 = App A's mean (the reference group).
2. `appB` = 2 = B's mean minus A's. `appC` = 4 = C's mean minus A's.
3. `anova(lm(...))` gives the same F = 12.

**Answer:** ANOVA is a regression with dummy variables for each group but one.
""",
"Reporting an ANOVA": T + r"""

**Problem.** Write the results paragraph.

**Answer:** "Quiz scores differed across the three apps, *F*(2, 6) = 12.00, *p* = .008, $\eta^2$ = .80. Tukey's HSD showed that App C (*M* = 7.0) outperformed App A (*M* = 3.0), *p* = .006; App B (*M* = 5.0) did not differ significantly from either."
""",
}
