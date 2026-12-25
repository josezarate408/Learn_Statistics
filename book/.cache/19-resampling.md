

Most tests in this book rely on formulas that assume something about the data: roughly normal, large samples, a known shape for the sampling distribution. **Resampling** methods replace the formulas with computer power. You reuse your own data thousands of times to see how much a statistic would bounce around. They work for almost any statistic, including ones with no neat formula (a median, a ratio, a correlation difference), and they make the logic of inference very concrete.

## The bootstrap

Chapter 9 explained the **sampling distribution**: how an estimate would vary if you could repeat the study many times. You can't actually repeat it. The **bootstrap** pretends your sample **is** the population and draws new samples from it.

::: {.box .analogy}
The name comes from "pulling yourself up by your own bootstraps": using only the data you have to learn how uncertain your estimate is. It sounds impossible, but it works remarkably well.
:::

::: {.box .worked}
**Problem.** Your sample is 4 students' sleep: 6, 7, 8, 9. Write down three possible bootstrap samples and their means.

1. Draw 4 values **with replacement**; repeats are allowed.
2. Examples: (6, 6, 8, 9) → mean 7.25; (7, 8, 8, 8) → 7.75; (6, 7, 9, 9) → 7.75.
3. The original mean is 7.5; bootstrap means scatter around it.

**Answer:** The spread of thousands of such means estimates the standard error.
:::

### How it works

1. Draw a **bootstrap sample**: $n$ observations from your data **with replacement** (some students get picked twice, some not at all).
2. Compute your statistic on it.
3. Repeat thousands of times.
4. The spread of those values estimates the **standard error**, and their middle 95% gives a **confidence interval** (the **percentile interval**).



![Three bootstrap samples drawn from an original sample of six students. Sampling with replacement means some students appear more than once (darker) and others are left out.](figures/ch19-bootdemo-1.png)



::: {.box .worked}
**Problem.** Bootstrap the SE of the mean for 6, 7, 8, 9 and compare with the formula $s/\sqrt{n}$.



```{.r}
set.seed(19)
sl4 <- c(6, 7, 8, 9)
bmeans <- replicate(10000, mean(sample(sl4, replace = TRUE)))
sd(bmeans)
```



```{.output}
[1] 0.5602699
```



```{.r}
sd(sl4) / sqrt(4)
```



```{.output}
[1] 0.6454972
```



**The code:**

The SD of 10,000 bootstrap means is the bootstrap SE; the last line is the formula SE.


**Answer:** Bootstrap SE ≈ 0.56; formula SE = 0.65. They're close; with only 4 values the bootstrap underestimates a little (it divides by $n$, not $n - 1$, in effect).
:::

### Bootstrapping a median

How much do students sleep on a school night? Sleep hours have a few very short and very long sleepers, so the median is a sensible "typical" value. There's no simple formula for the standard error of a median, but the bootstrap doesn't care:

::: {.box .analogy}
It's the trail-mix bag from Chapter 9: refill a new bag by drawing handfuls from your own bag (putting each handful back), find the "middle" ingredient each time, and see how much it changes from bag to bag.

**Remember:** the spread of the bootstrap medians is the uncertainty of your median.
:::



```{.r}
sleep <- na.omit(survey$sleep_hrs)
median(sleep)
```



```{.output}
[1] 7.9
```



```{.r}
set.seed(19)
boot_med <- replicate(5000, median(sample(sleep, replace = TRUE)))
sd(boot_med)                               # bootstrap standard error
```



```{.output}
[1] 0.06429559
```



```{.r}
quantile(boot_med, c(0.025, 0.975))        # 95% percentile CI
```



```{.output}
 2.5% 97.5% 
  7.8   8.0 
```



::: {.box .code}
Here's what each part does:

- `na.omit()` removes missing values.
- `sample(sleep, replace = TRUE)` makes one bootstrap sample: the same size as the data, drawn with replacement.
- `replicate(5000, median(...))` repeats that 5,000 times and keeps each median.
- `sd(boot_med)` is the bootstrap standard error, and `quantile(..., c(0.025, 0.975))` gives the 95% percentile CI.
:::




```{.r}
ggplot(data.frame(m = boot_med), aes(m)) + geom_bar(fill = blue) + labs(x = "Bootstrap median sleep (hours)", y = "Count")
```



![5,000 bootstrap medians. Sleep was recorded to one decimal, so a median can only take a handful of values and the distribution is lumpy. The bootstrap shows this honestly, where a formula would pretend it is smooth.](figures/ch19-boothist-1.png)



::: {.box .code}
`geom_bar()` counts how often each bootstrap median occurred.
:::


::: {.box .worked}
**Problem.** Bootstrap a 90% CI for the median of 3, 5, 6, 7, 8, 9, 15.



```{.r}
set.seed(4)
v7 <- c(3, 5, 6, 7, 8, 9, 15)
bmed <- replicate(5000, median(sample(v7, replace = TRUE)))
quantile(bmed, c(0.05, 0.95))
```



```{.output}
 5% 95% 
  5   9 
```



**The code:**

For a 90% CI, take the 5th and 95th percentiles.


**Answer:** Roughly 5 to 9. The interval for a median follows the middle values and ignores how extreme the 15 is.
:::

### Bootstrapping a difference

Same recipe for any statistic. Here, the difference in mean stigma between conditions, resampling **within** each group:

::: {.box .analogy}
Resampling **within** each group is like refilling two separate bags of trail mix, one from each original bag, and comparing them each time. You never mix the two bags, because the question is how they differ.

**Remember:** to bootstrap a difference between groups, resample within each group.
:::



```{.r}
st <- na.omit(survey[, c("stigma_post", "condition")])
ctl <- st$stigma_post[st$condition == "control"]; trt <- st$stigma_post[st$condition == "CRMHL"]
set.seed(7)
boot_diff <- replicate(5000, mean(sample(trt, replace = TRUE)) - mean(sample(ctl, replace = TRUE)))
c(estimate = mean(trt) - mean(ctl), quantile(boot_diff, c(0.025, 0.975)))
```



```{.output}
  estimate       2.5%      97.5% 
-0.4221829 -0.5373637 -0.3070371 
```



```{.r}
t.test(trt, ctl)$conf.int
```



```{.output}
[1] -0.5367343 -0.3076314
attr(,"conf.level")
[1] 0.95
```



::: {.box .code}
Here's what each part does:

- `st` keeps students with both values, and `ctl` and `trt` hold each group's scores.
- Each repetition resamples **within** each group and records the difference in means.
- The next line prints the actual difference next to the bootstrap 95% CI.
- The last line gives the t-test's CI, for comparison.
:::


The bootstrap CI is almost identical to Welch's t interval. When the formula's assumptions hold, both agree; when they don't, the bootstrap is usually the safer choice.

::: {.box .story}


**Meet Maria and Jay.** Maria is in a CRMHL school, Jay in a control school. In our sample, the typical CRMHL student's stigma is 0.42 points lower than the typical control student's.

**What the bootstrap CI tells you:** if we could run the whole study again with new students, the gap wouldn't be exactly 0.42 again. The 95% interval, -0.54 to -0.31, is the range of gaps we'd expect to see. Every value in it is negative, so CRMHL students are lower on stigma in practically every re-run.

**Picture it:** reshuffling a deck of cards made from our own students thousands of times, and watching how much the answer wobbles.

**In plain words:** CRMHL students' stigma was about 0.42 points lower, and re-running the study would most likely give a gap between 0.31 and 0.54 points.
:::

::: {.box .mistake}
**What the bootstrap can't do.** It can't fix a biased sample: resampling a sample that misses some students just reproduces the gap. It's unreliable for very small samples (say under 15–20) and for statistics at the edges, like the maximum. And if data are **clustered** (students in schools), you must resample whole **schools**, not individual students.
:::

::: {.box .worked}
**Problem.** Group A: 5, 6, 7, 6; group B: 3, 4, 5, 4. Bootstrap a 95% CI for the difference in means.



```{.r}
set.seed(5)
ga <- c(5, 6, 7, 6); gb <- c(3, 4, 5, 4)
bd <- replicate(5000, mean(sample(ga, replace = TRUE)) - mean(sample(gb, replace = TRUE)))
quantile(bd, c(0.025, 0.975))
```



```{.output}
 2.5% 97.5% 
    1     3 
```



```{.r}
t.test(ga, gb)$conf.int
```



```{.output}
[1] 0.5872748 3.4127252
attr(,"conf.level")
[1] 0.95
```



**The code:**

Resample each group separately, record the difference, and take the middle 95%.


**Answer:** The bootstrap CI (about 1 to 3) is narrower than the t-test's (about 0.6 to 3.4), because with 4 values per group the bootstrap underestimates the spread. For tiny groups, prefer the t interval.
:::

## Permutation tests

A **permutation test** (or randomization test) asks: if the group labels didn't matter, how often would shuffling them produce a difference as big as ours?

::: {.box .analogy}
Imagine shuffling the name tags at a party and handing them out at random. If "CRMHL" and "control" don't really matter, the real tags shouldn't produce a bigger difference than the shuffled ones usually do.

**Remember:** shuffle the labels many times; the p-value is how often a shuffle beats the real result.
:::

::: {.box .worked}
**Problem.** Group A scores 8, 9; group B scores 5, 6. List every way to split the 4 scores into two groups of 2 and compute the exact permutation p-value for the observed difference.

1. Observed difference: $8.5 - 5.5 = 3$.
2. All 6 splits for group A: (8,9) → 8.5 − 5.5 = **3**; (5,6) → **−3**; (8,5) → 6.5 − 7.5 = −1; (8,6) → 7 − 7 = 0; (9,5) → 7 − 7 = 0; (9,6) → 7.5 − 6.5 = 1.
3. Splits with $|\text{difference}| \ge 3$: 2 of 6.

**Answer:** p = 2/6 = 0.33. With only 4 scores, even the most extreme split isn't convincing.
:::

### How it works

1. Compute the real difference between groups.
2. **Shuffle** the group labels randomly (keeping the outcomes as they are). This creates a world where $H_0$ is true by construction.
3. Compute the difference for the shuffled data.
4. Repeat thousands of times. The **p-value** is the share of shuffled differences at least as extreme as the real one.

::: {.box .plain}
**It's the logic of Chapter 10, done by hand.** The shuffled differences **are** the null distribution. No t, no normal curve, no degrees of freedom.
:::

### Do CRMHL students visit the counselor more?



```{.r}
cv <- na.omit(survey[, c("counselor_visits", "condition")])
obs <- with(cv, mean(counselor_visits[condition == "CRMHL"]) - mean(counselor_visits[condition == "control"]))
set.seed(11)
perm <- replicate(5000, {
  lab <- sample(cv$condition)
  mean(cv$counselor_visits[lab == "CRMHL"]) - mean(cv$counselor_visits[lab == "control"])
})
obs
```



```{.output}
[1] 0.1733333
```



```{.r}
mean(abs(perm) >= abs(obs))      # two-sided p-value
```



```{.output}
[1] 0.3958
```



::: {.box .code}
Here's what each part does:

- `obs` is the real difference in mean visits (CRMHL − control).
- Each repetition shuffles the labels (`sample(cv$condition)`) and recomputes the difference, which shows what chance alone produces.
- `obs` prints the real difference, and the last line is the p-value: the share of shuffles at least as far from 0.
:::


CRMHL students averaged about 0.17 more visits, but shuffled labels produce a gap that big about 40% of the time. So there's no good evidence that the program changed the **number** of counselor visits. That fits with Chapter 16 in an interesting way: more CRMHL students sought help **at least once**, but the average count of visits barely moved. Different measures of "help-seeking" can tell different stories, which is why you should decide your main outcome in advance (Chapter 18).

::: {.box .story}
**Meet Maria and Jay again.** Maria (CRMHL) and Jay (control) are typical of their groups. CRMHL students averaged about 0.17 more counselor visits.

**What the shuffle shows:** if we tear off the school labels and hand them out at random, so that condition can't matter, we still get a gap as big as 0.17 about 40% of the time. A gap that common under pure chance isn't convincing.

**Picture it:** flipping a coin 10 times and getting 6 heads. That happens so often with a fair coin that it isn't evidence the coin is loaded.

**In plain words:** CRMHL students visited the counselor slightly more, but a difference that size often shows up by chance, so we can't say the program changed visits.
:::



```{.r}
ggplot(data.frame(d = perm), aes(d)) + geom_histogram(bins = 40, fill = blue, colour = "white") + geom_vline(xintercept = c(-obs, obs), colour = orange, linewidth = 1.2, linetype = c(2, 1)) +
  labs(x = "Difference in mean visits after shuffling", y = "Count")
```



![The null distribution from 5,000 shuffles (blue), with the real difference (orange line). The p-value is the share of shuffles at least as far from zero as the orange line.](figures/ch19-permhist-1.png)



::: {.box .code}
Histogram of the shuffled differences, with lines at the real difference and its mirror image (both tails count).
:::


If no shuffle beats the real difference, report $p < 1/5000$ rather than 0.

::: {.box .worked}
**Problem.** The real difference was 0.17 visits, and 1,979 of 5,000 shuffles produced a gap at least that large. What's the p-value, and what's the conclusion?

1. $p = 1979/5000 = 0.40$.
2. A gap this size is common when labels are random.

**Answer:** p ≈ .40: no evidence the program changed the number of visits.
:::

### When to use permutation tests

- Small samples, skewed data, or unusual statistics.
- They need only **exchangeability**: under $H_0$, the labels could be swapped without changing anything. Random assignment guarantees this.
- With clustered designs, **shuffle at the level of randomization**. In our study, schools were randomized, so a fully honest test shuffles the condition labels **across schools**, not students:



```{.r}
sch <- aggregate(cbind(counselor_visits) ~ school_id + condition, data = survey, mean)
obs_s <- diff(tapply(sch$counselor_visits, sch$condition, mean))
set.seed(12)
perm_s <- replicate(5000, diff(tapply(sch$counselor_visits, sample(sch$condition), mean)))
c(difference = unname(obs_s), p = mean(abs(perm_s) >= abs(obs_s)))
```



```{.output}
difference          p 
 0.1733333  0.4670000 
```



::: {.box .code}
Here's what each part does:

- `aggregate()` averages visits per school, giving one row per school.
- The shuffle then swaps condition labels between **schools**, the level at which the study was randomized.
- The last line prints the observed difference and the p-value.
:::


With only 20 schools there's much less information than 600 students suggest, so the school-level test is even less certain (p ≈ 0.47). Chapter 20 explains why.

::: {.box .worked}
**Problem.** 10 schools were randomized (5 CRMHL, 5 control), with 50 students each. How many distinct ways are there to shuffle condition labels across schools? Why not shuffle the 500 students?

1. Ways to choose 5 of 10 schools: $\binom{10}{5} = 252$.
2. Students weren't randomized individually; schools were. Shuffling students would pretend you had 500 independent units.

**Answer:** 252 school-level shuffles, so the smallest possible p is 1/252 ≈ .004. Shuffle at the level where randomization happened.
:::

## Cross-validation

A third resampling idea answers a different question: **how well will a model predict new data?** In **k-fold cross-validation**, split the data into $k$ parts (often 5 or 10). Fit the model on $k - 1$ parts and test it on the part left out; rotate until every part has been the test set once.

::: {.box .analogy}
It's like studying with practice tests. If you only check yourself on questions you've already seen, you'll think you're ready. Holding some questions back and testing yourself on those tells you how you'll do on the real exam.

**Remember:** judge a model on data it didn't learn from.
:::



```{.r}
d <- na.omit(survey[, c("help_intent", "stigma_post", "family_support", "condition")])
set.seed(21); fold <- sample(rep(1:5, length.out = nrow(d)))
cv_rmse <- sapply(1:5, function(k) {
  m <- lm(help_intent ~ stigma_post + family_support + condition, data = d[fold != k, ])
  sqrt(mean((d$help_intent[fold == k] - predict(m, d[fold == k, ]))^2))
})
c(in_sample = sigma(lm(help_intent ~ stigma_post + family_support + condition, data = d)), cross_validated = mean(cv_rmse))
```



```{.output}
      in_sample cross_validated 
       1.156753        1.158813 
```



::: {.box .code}
Here's what each part does:

- `fold` randomly assigns each student to one of 5 groups (folds).
- For each fold `k`, the model is fitted on the other four folds (`fold != k`) and used to predict the held-out fold. The error is measured as RMSE: the square root of the mean squared prediction error.
- The last line compares the in-sample error (`sigma()` of the model fitted to everyone) with the average cross-validated error.
:::


The cross-validated error is slightly larger: the honest estimate of how far off predictions for new students will be. With many predictors, the gap can be large, and that gap is **overfitting** (Chapter 1).

::: {.box .worked}
**Problem.** 5-fold cross-validation gives these test-fold errors (RMSE): 1.10, 1.25, 1.18, 1.05, 1.22. The model's in-sample RMSE was 1.08. Compute the CV error and interpret the gap.

1. CV RMSE $= (1.10 + 1.25 + 1.18 + 1.05 + 1.22)/5 = 5.80/5 = 1.16$.
2. Gap: $1.16 - 1.08 = 0.08$.

**Answer:** New students' predictions will typically miss by about 1.16 points, slightly worse than the in-sample 1.08. A small gap means little overfitting.
:::

## Reading the output and writing it in APA 7





Resampling methods don't print a tidy test summary; you build the numbers yourself. That makes the **method** part of the write-up important: readers need to know what you resampled, how many times, and which kind of interval you used.

| What your code produced | What it means | In APA |
|---|---|---|
| `quantile(boot_med, c(0.025, 0.975))` | The 2.5th and 97.5th percentiles of 5,000 bootstrap medians | 95% percentile bootstrap CI [LL, UL] |
| `sd(boot_med)` | Bootstrap standard error | *SE* (optional) |
| `mean(abs(perm) >= abs(obs))` | Share of shuffles at least as extreme as the real difference | *p* (state that it's a permutation *p*) |
| `5000` inside `replicate()` | Number of resamples or shuffles | Report it: "5,000 bootstrap resamples" |
| `set.seed()` | Makes the result repeatable | Mention it in shared code, not in the text |

::: {.box .apa}
The median school-night sleep was 7.90 hours, 95% percentile bootstrap CI [7.80, 8.00], based on 5,000 resamples. Stigma after the program was lower in CRMHL than in control schools, *M*~diff~ = −0.42, 95% bootstrap CI [−0.54, −0.31]. A permutation test with 5,000 random reassignments of condition found no significant difference in counselor visits, mean difference = 0.17 visits, *p* = .40.
:::

::: {.box .mistake}
Because resampling is random, your *p* and CI limits can shift slightly each time you run the code. Set a seed, report the number of resamples, and don't report more decimals than that number supports: with 5,000 shuffles, a *p* of .3958 is better written *p* = .40.
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist, 73*(1), 3–25. https://doi.org/10.1037/amp0000191

## Summary

- **Resampling** uses your own data, reused many times, instead of formulas.
- The **bootstrap** samples **with replacement** to estimate standard errors and **percentile CIs** for almost any statistic.
- **Permutation tests** shuffle group labels to build the null distribution; p = share of shuffles as extreme as the real result.
- Resample at the **level of the design**: bootstrap or shuffle whole schools when schools were sampled or randomized.
- The bootstrap can't fix biased samples and struggles with tiny samples and extreme statistics.
- **Cross-validation** estimates how well a model predicts new data and exposes overfitting.
