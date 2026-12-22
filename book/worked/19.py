W = {
"The bootstrap": r"""
**Problem.** Your sample is 4 students' sleep: 6, 7, 8, 9. Write down three possible bootstrap samples and their means.

1. Draw 4 values **with replacement**; repeats are allowed.
2. Examples: (6, 6, 8, 9) → mean 7.25; (7, 8, 8, 8) → 7.75; (6, 7, 9, 9) → 7.75.
3. The original mean is 7.5; bootstrap means scatter around it.

**Answer:** The spread of thousands of such means estimates the standard error.
""",
"How it works": r"""
**Problem.** Bootstrap the SE of the mean for 6, 7, 8, 9 and compare with the formula $s/\sqrt{n}$.

```{r}
set.seed(19)
sl4 <- c(6, 7, 8, 9)
bmeans <- replicate(10000, mean(sample(sl4, replace = TRUE)))
sd(bmeans)
sd(sl4) / sqrt(4)
```

**Answer:** Bootstrap SE ≈ 0.56; formula SE = 0.65. They're close; with only 4 values the bootstrap underestimates a little (it divides by $n$, not $n - 1$, in effect).
""",
"Bootstrapping a median": r"""
**Problem.** Bootstrap a 90% CI for the median of 3, 5, 6, 7, 8, 9, 15.

```{r}
set.seed(4)
v7 <- c(3, 5, 6, 7, 8, 9, 15)
bmed <- replicate(5000, median(sample(v7, replace = TRUE)))
quantile(bmed, c(0.05, 0.95))
```

**Answer:** Roughly 5 to 9. The interval for a median follows the middle values and ignores how extreme the 15 is.
""",
"Bootstrapping a difference": r"""
**Problem.** Group A: 5, 6, 7, 6; group B: 3, 4, 5, 4. Bootstrap a 95% CI for the difference in means.

```{r}
set.seed(5)
ga <- c(5, 6, 7, 6); gb <- c(3, 4, 5, 4)
bd <- replicate(5000, mean(sample(ga, replace = TRUE)) - mean(sample(gb, replace = TRUE)))
quantile(bd, c(0.025, 0.975))
t.test(ga, gb)$conf.int
```

**Answer:** The bootstrap CI (about 1 to 3) is narrower than the t-test's (about 0.6 to 3.4), because with 4 values per group the bootstrap underestimates the spread. For tiny groups, prefer the t interval.
""",
"Permutation tests": r"""
**Problem.** Group A scores 8, 9; group B scores 5, 6. List every way to split the 4 scores into two groups of 2 and compute the exact permutation p-value for the observed difference.

1. Observed difference: $8.5 - 5.5 = 3$.
2. All 6 splits for group A: (8,9) → 8.5 − 5.5 = **3**; (5,6) → **−3**; (8,5) → 6.5 − 7.5 = −1; (8,6) → 7 − 7 = 0; (9,5) → 7 − 7 = 0; (9,6) → 7.5 − 6.5 = 1.
3. Splits with $|\text{difference}| \ge 3$: 2 of 6.

**Answer:** p = 2/6 = 0.33. With only 4 scores, even the most extreme split isn't convincing.
""",
"Do CRMHL students visit the counselor more?": r"""
**Problem.** The real difference was 0.17 visits, and 1,979 of 5,000 shuffles produced a gap at least that large. What's the p-value, and what's the conclusion?

1. $p = 1979/5000 = 0.40$.
2. A gap this size is common when labels are random.

**Answer:** p ≈ .40: no evidence the program changed the number of visits.
""",
"When to use permutation tests": r"""
**Problem.** 10 schools were randomized (5 CRMHL, 5 control), with 50 students each. How many distinct ways are there to shuffle condition labels across schools? Why not shuffle the 500 students?

1. Ways to choose 5 of 10 schools: $\binom{10}{5} = 252$.
2. Students weren't randomized individually; schools were. Shuffling students would pretend you had 500 independent units.

**Answer:** 252 school-level shuffles, so the smallest possible p is 1/252 ≈ .004. Shuffle at the level where randomization happened.
""",
"Cross-validation": r"""
**Problem.** 5-fold cross-validation gives these test-fold errors (RMSE): 1.10, 1.25, 1.18, 1.05, 1.22. The model's in-sample RMSE was 1.08. Compute the CV error and interpret the gap.

1. CV RMSE $= (1.10 + 1.25 + 1.18 + 1.05 + 1.22)/5 = 5.80/5 = 1.16$.
2. Gap: $1.16 - 1.08 = 0.08$.

**Answer:** New students' predictions will typically miss by about 1.16 points, slightly worse than the in-sample 1.08. A small gap means little overfitting.
""",
}
