W = {
"The shared idea": r"""
**Problem.** For each question, name the right t-test: (a) Do our students sleep less than the recommended 8 hours? (b) Did stigma drop from before to after the program, for the same students? (c) Do CRMHL and control students differ in willingness?

1. (a) One group vs a fixed number → **one-sample t-test**.
2. (b) Same people measured twice → **paired t-test**.
3. (c) Two separate groups → **independent-samples t-test**.

**Answer:** All three compute $t$ = (difference) ÷ (standard error of that difference).
""",
"The one-sample t-test": r"""
**Problem.** Six students sleep 6.5, 7, 6, 7.5, 6, 7 hours. Do they sleep less than the recommended 8?

1. Mean $= 40/6 = 6.67$; SD = 0.61; SE $= 0.61/\sqrt{6} = 0.247$.
2. $t = (6.67 - 8)/0.247 = -5.39$ with $df = 5$.
3. p ≈ 0.003.

```{r}
t.test(c(6.5, 7, 6, 7.5, 6, 7), mu = 8)
```

**Answer:** They sleep about 1.3 hours less than recommended, t(5) = −5.39, p = .003, 95% CI 6.0 to 7.3 hours.
""",
"Why not a z-test?": r"""
**Problem.** For the same six students, compare the p-value using the normal distribution ($z$) with the $t$ distribution, both for a statistic of −2.2.

```{r}
2 * pnorm(-2.2)
2 * pt(-2.2, df = 5)
```

**Answer:** z gives p = 0.028, but t gives p = 0.079. With only 6 students the SD is itself uncertain; t accounts for that, while z would be overconfident.
""",
"The paired t-test: the same people twice": r"""
**Problem.** Five students' stigma before and after the program: before 3, 4, 3, 5, 4; after 2, 3, 3, 3, 3. Did stigma drop?

1. Differences (before − after): 1, 1, 0, 2, 1. Mean $= 1.0$.
2. SD of differences = 0.71; SE $= 0.71/\sqrt{5} = 0.316$.
3. $t = 1.0/0.316 = 3.16$, $df = 4$, p ≈ 0.034.

```{r}
t.test(c(3, 4, 3, 5, 4), c(2, 3, 3, 3, 3), paired = TRUE)
```

**Answer:** Stigma dropped by 1 point on average, t(4) = 3.16, p = .034. Pairing works on the **differences**, removing each student's starting level.
""",
"The independent-samples t-test: two separate groups": r"""
**Problem.** Willingness scores: CRMHL 5, 6, 7, 6 and control 3, 4, 5, 4. Test the difference.

1. Means: 6 and 4. Difference = 2.
2. Each group's variance $= 2/3 = 0.667$. Pooled variance = 0.667.
3. SE $= \sqrt{0.667 \times (1/4 + 1/4)} = \sqrt{0.333} = 0.577$.
4. $t = 2/0.577 = 3.46$, $df = 6$.

```{r}
t.test(c(5, 6, 7, 6), c(3, 4, 5, 4))
```

**Answer:** t ≈ 3.46, p ≈ .013 (Welch's version, R's default, gives the same here because the variances are equal).
""",
"Effect size: Cohen's d": r"""
**Problem.** In the survey, CRMHL students' willingness averages 5.06 (SD 1.23) and control students' 4.47 (SD 1.29). Compute $d$.

1. Pooled SD ≈ $\sqrt{(1.23^2 + 1.29^2)/2} = \sqrt{(1.513 + 1.664)/2} = \sqrt{1.589} = 1.26$.
2. $d = (5.06 - 4.47)/1.26 = 0.59/1.26 = 0.47$.

**Answer:** d ≈ 0.47, a medium effect: the average CRMHL student scores about half an SD higher.
""",
"Checking assumptions": r"""
**Problem.** Group SDs are 1.2 and 3.1, with 20 and 60 students. Which t-test should you use?

1. Ratio of SDs: $3.1/1.2 = 2.6$, well over 2, so the variances clearly differ.
2. The groups also differ in size, which makes Student's t especially misleading.
3. Use **Welch's t-test** (R's default `t.test()`), which doesn't assume equal variances.

**Answer:** Welch's t-test. It's a safe default in almost every case.
""",
"Looking at shape": r"""
**Problem.** A Q-Q plot of control students' willingness bends away from the line at both ends, but there are 280 students. Is that a problem for the t-test?

1. Willingness is capped at 1 and 7, so the tails are short; that's the bend.
2. With 280 students, the central limit theorem makes the **mean** close to normal anyway.

**Answer:** Not a problem. Shape matters most with small groups (say under 15–20) or strong skew.
""",
"Normality tests: use with caution": r"""
**Problem.** Run Shapiro–Wilk on 10 and on 5,000 values from a very slightly skewed distribution.

```{r}
set.seed(12)
shapiro.test(rgamma(10, shape = 20))$p.value
shapiro.test(rgamma(5000, shape = 20))$p.value
```

**Answer:** With 10 values the test usually can't detect anything; with 5,000 it flags a tiny, harmless skew. Use plots and judgment, not just the p-value.
""",
"When assumptions fail: rank-based tests": r"""
**Problem.** Visits: group A 1, 2, 3, 4, 10 and group B 5, 6, 7, 8, 9. The 10 is an outlier. Use the Wilcoxon rank-sum (Mann–Whitney) test.

1. Rank all 10 values: A gets ranks 1, 2, 3, 4, 10; B gets 5, 6, 7, 8, 9.
2. Rank sum for A $= 1 + 2 + 3 + 4 + 10 = 20$. R reports $W = 20 - 5 \times 6/2 = 5$.
3. The outlier only counts as "rank 10," not as a value of 10.

```{r}
wilcox.test(c(1, 2, 3, 4, 10), c(5, 6, 7, 8, 9))
```

**Answer:** W = 5, p = 0.15: no clear difference with groups this small.
""",
"Reporting a t-test": r"""
**Problem.** Write the results sentence for the paired example above (before mean 3.8, after mean 2.8, t(4) = 3.16, p = .034, 95% CI 0.12 to 1.88).

1. Say what was compared and the direction.
2. Give the means, test, df, p and the CI of the difference.

**Answer:** "Stigma was lower after the program (M = 2.8) than before (M = 3.8), a mean decrease of 1.0 point, 95% CI [0.12, 1.88], paired *t*(4) = 3.16, *p* = .034."
""",
}
