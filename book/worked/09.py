W = {
"Samples, populations and the unknown truth": r"""
**Problem.** A district has 5,000 students. You survey 100 and find their average sleep is 7.3 hours. Label the population, the parameter, the sample and the estimate. Is the true average exactly 7.3?

1. Population: all 5,000 students. Parameter: their true average sleep, $\mu$ (unknown).
2. Sample: the 100 surveyed. Estimate: $\bar{X} = 7.3$.
3. A different 100 students would give a slightly different average, so $\mu$ is probably **near** 7.3, not exactly 7.3.

**Answer:** 7.3 is our best guess for $\mu$; the rest of this chapter is about how far off it might be.
""",
"Learning by simulation": r"""
**Problem.** Pretend a population's sleep is Normal(7.5, 1). Draw 5 samples of 25 students and compute each mean. How much do they vary?

```{r}
set.seed(9)
round(replicate(5, mean(rnorm(25, mean = 7.5, sd = 1))), 2)
```

**Answer:** The sample means land around 7.5, mostly within about ±0.2 to 0.3 of it. Simulation lets you **see** sampling variability because, unlike real life, you know the truth.
""",
"The sampling distribution": r"""
**Problem.** A tiny population has 4 students with sleep 6, 7, 8, 9 hours. List every possible sample of 2 (without replacement) and its mean. What's the average of those means?

1. Samples: (6,7) 6.5; (6,8) 7; (6,9) 7.5; (7,8) 7.5; (7,9) 8; (8,9) 8.5.
2. These six means **are** the sampling distribution of the mean for $n = 2$.
3. Their average: $(6.5 + 7 + 7.5 + 7.5 + 8 + 8.5)/6 = 45/6 = 7.5$.
4. The population mean: $(6 + 7 + 8 + 9)/4 = 7.5$.

**Answer:** The sample means average out to exactly the population mean (7.5): the sample mean is **unbiased**, even though any one sample may miss.
""",
"The standard error": r"""
**Problem.** Sleep has SD 1.2 hours. What's the standard error of the mean for samples of 36 students? Of 144?

1. $SE = s/\sqrt{n}$.
2. $n = 36$: $1.2/\sqrt{36} = 1.2/6 = 0.20$ hours.
3. $n = 144$: $1.2/\sqrt{144} = 1.2/12 = 0.10$ hours.

**Answer:** 0.20 and 0.10. The SE measures how much the **sample mean** typically misses by, not how much individual students vary.
""",
"Bigger samples, smaller error, but with a catch": r"""
**Problem.** With SE = 0.20 at $n = 36$, how many students do you need to cut the SE to 0.05?

1. To halve the SE you need **4 times** the students, because of the square root.
2. 0.20 → 0.10 needs $36 \times 4 = 144$; 0.10 → 0.05 needs $144 \times 4 = 576$.
3. Check: $1.2/\sqrt{576} = 1.2/24 = 0.05$.

**Answer:** 576 students, 16 times as many, for 4 times the precision. Precision gets expensive fast, and no sample size fixes a biased sample.
""",
"The central limit theorem": r"""
**Problem.** Counselor visits are heavily right-skewed. Draw 2,000 samples of 40 students (with replacement) and look at the sample means. What shape do they have?

```{r wk-clt9, fig.height=3}
svy9 <- read.csv("school_survey.csv")
set.seed(1)
means9 <- replicate(2000, mean(sample(svy9$counselor_visits, 40, replace = TRUE)))
hist(means9, breaks = 30, main = "2,000 sample means (n = 40)", xlab = "Mean visits")
```

**Answer:** Even though individual visits are very skewed, the means pile up in a roughly normal bell around the population mean. That's the central limit theorem at work.
""",
"Estimating the standard deviation: why n − 1": r"""
**Problem.** A sample of 3 students sleeps 6, 7 and 8 hours. Compute the variance dividing by $n$ and by $n - 1$.

1. Mean = 7. Squared deviations: 1, 0, 1. Sum = 2.
2. Divide by $n = 3$: $2/3 = 0.67$.
3. Divide by $n - 1 = 2$: $2/2 = 1.0$.

**Answer:** 0.67 vs 1.0. Deviations are measured from the **sample** mean, which sits in the middle of the sample, so they're a bit too small. Dividing by $n - 1$ corrects for that.
""",
"Confidence intervals": r"""
**Problem.** A sample of 100 students has mean sleep 7.3 hours and SD 1.0. Build a 95% confidence interval.

1. SE $= 1.0/\sqrt{100} = 0.10$.
2. Margin of error $= 1.96 \times 0.10 = 0.196$.
3. Interval: $7.3 \pm 0.196$ = **7.10 to 7.50**.

**Answer:** We're 95% confident the district average is between about 7.1 and 7.5 hours.
""",
"A confidence interval for a mean": r"""
**Problem.** Six students' sleep: 6, 7, 7, 8, 8, 9. Compute a 95% CI for the mean by hand, then check in R.

1. Mean $= 45/6 = 7.5$. SD = 1.05 (squared deviations 2.25 + 0.25 + 0.25 + 0.25 + 0.25 + 2.25 = 5.5; $5.5/5 = 1.1$; $\sqrt{1.1} = 1.05$).
2. SE $= 1.05/\sqrt{6} = 0.428$.
3. With $n = 6$, use $t$ with 5 df: $t_{0.975} = 2.571$.
4. Margin: $2.571 \times 0.428 = 1.10$. CI: $7.5 \pm 1.10$ = **6.40 to 8.60**.

```{r}
t.test(c(6, 7, 7, 8, 8, 9))$conf.int
```

**Answer:** 6.40 to 8.60 hours.
""",
"What \"95% confident\" really means": r"""
**Problem.** A researcher computes the CI 6.40 to 8.60 and writes "there's a 95% probability the true mean is in this interval." What's the correct statement?

1. The true mean is fixed; this particular interval either contains it or it doesn't.
2. The 95% describes the **method**: if we repeated the study many times, about 95 out of 100 intervals built this way would contain the true mean.

**Answer:** "We used a method that captures the true mean 95% of the time." (Chapter 22 shows a Bayesian interval that **does** allow the probability wording.)
""",
"What makes an interval narrower": r"""
**Problem.** Starting from a 95% CI with margin 0.196 (SD 1, $n = 100$), what's the margin if you (a) use 90% confidence, (b) quadruple the sample to 400, (c) the SD were 2?

1. (a) 90% uses 1.645 instead of 1.96: $1.645 \times 0.10 = 0.165$ (narrower).
2. (b) SE $= 1/\sqrt{400} = 0.05$: margin $1.96 \times 0.05 = 0.098$ (half as wide).
3. (c) SE $= 2/10 = 0.20$: margin $0.392$ (twice as wide).

**Answer:** Less confidence, more data, or less variable data make intervals narrower.
""",
"The t distribution: honest intervals for small samples": r"""
**Problem.** Find the critical $t$ value for a 95% interval with $n$ = 5, 10, 30 and 1,000. Compare with 1.96.

```{r}
ns9 <- c(5, 10, 30, 1000)
round(qt(0.975, df = ns9 - 1), 3)
```

**Answer:** 2.776, 2.262, 2.045 and 1.962. Small samples need wider intervals because the SD itself is uncertain; by $n = 30$ the t value is close to 1.96.
""",
"Confidence intervals for proportions": r"""
**Problem.** In a sample of 200 students, 60 (30%) sought help. Build a 95% CI for the share in the population.

1. $\hat{p} = 60/200 = 0.30$.
2. SE $= \sqrt{\hat{p}(1 - \hat{p})/n} = \sqrt{0.30 \times 0.70 / 200} = \sqrt{0.00105} = 0.0324$.
3. Margin $= 1.96 \times 0.0324 = 0.0635$.
4. CI: $0.30 \pm 0.064$ = **0.236 to 0.364**.

**Answer:** Between about 24% and 36% of students seek help.
""",
"How big a sample do you need?": r"""
**Problem.** You want a margin of error of ±5 percentage points (95% confidence) for a proportion, with no idea what it is. How many students do you need?

1. Formula: $n = \dfrac{1.96^2 \times p(1 - p)}{E^2}$.
2. Unknown $p$: use 0.5, which gives the largest (safest) $n$.
3. $n = \dfrac{3.8416 \times 0.25}{0.05^2} = \dfrac{0.9604}{0.0025} = 384.2$.

**Answer:** Round up to 385 students.
""",
"Bootstrap intervals: when there's no formula": r"""
**Problem.** Bootstrap a 95% CI for the **median** sleep of the six students 6, 7, 7, 8, 8, 9.

```{r}
set.seed(2)
sl6 <- c(6, 7, 7, 8, 8, 9)
bm <- replicate(5000, median(sample(sl6, replace = TRUE)))
quantile(bm, c(0.025, 0.975))
```

1. Resample the 6 values with replacement, take the median, repeat 5,000 times.
2. The middle 95% of those medians is the interval.

**Answer:** About 6.5 to 8.5 hours. With only 6 students the bootstrap is rough, but it works for statistics that have no SE formula.
""",
}
