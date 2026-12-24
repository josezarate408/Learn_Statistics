

You surveyed 600 students and found they sleep 7.91 hours on average. If another team surveyed a different 600 students from the same district, would they also get 7.91? Almost certainly not exactly. Maybe 7.85, maybe 8.02. So how much should you trust your number?

This chapter answers that question. It's the bridge from describing a sample (Chapter 5) to making claims about a whole population, and its two big ideas, the **standard error** and the **confidence interval**, appear in almost every research paper you'll ever read.

## Samples, populations and the unknown truth

Quick reminder from Chapter 1:

- The **population** is everyone you care about. Its true mean $\mu$ and true SD $\sigma$ are **parameters**, and you don't know them.
- Your **sample** is who you measured. Its mean $\bar{x}$ and SD $s$ are **statistics**, and you calculate them.

The job of this chapter: use $\bar{x}$ and $s$ to say something careful about $\mu$.

::: {.box .worked}
**Problem.** A district has 5,000 students. You survey 100 and find their average sleep is 7.3 hours. Label the population, the parameter, the sample and the estimate. Is the true average exactly 7.3?

1. Population: all 5,000 students. Parameter: their true average sleep, $\mu$ (unknown).
2. Sample: the 100 surveyed. Estimate: $\bar{X} = 7.3$.
3. A different 100 students would give a slightly different average, so $\mu$ is probably **near** 7.3, not exactly 7.3.

**Answer:** 7.3 is our best guess for $\mu$; the rest of this chapter is about how far off it might be.
:::

## Learning by simulation

In real research you can't see the truth, which makes it hard to check whether a method works. So we'll cheat, in a good way. We'll **build a world where we know the truth**, draw samples from it, and watch what happens. This approach is called **simulation** (or Monte Carlo simulation, after the casino), and it's the closest thing statistics has to a laboratory.

::: {.box .analogy}
Simulation is a flight simulator for statistics. Pilots practice in a world where the instructor knows exactly what's happening, so they can see whether their moves work. We build a pretend world where we **know** the true answer, then watch how well our methods find it.

**Remember:** simulate a world where you know the truth, then check whether your method finds it.
:::

For a pretend population, we'll treat all 600 survey students as "everyone." Their true average sleep is:



```{.r}
mu <- mean(survey$sleep_hrs)
mu
```



```{.output}
[1] 7.913833
```



::: {.box .code}
`mu` (the Greek letter μ, used for a population mean) stores the average of all 600 students; typing `mu` prints it.
:::


Now let's draw a random sample of 25 students and compute the sample mean:



```{.r}
set.seed(1)
one_sample <- sample(survey$sleep_hrs, 25)
mean(one_sample)
```



```{.output}
[1] 7.868
```



::: {.box .code}
`sample(survey$sleep_hrs, 25)` picks 25 students' sleep values at random; `mean()` averages them. `set.seed(1)` makes the draw repeatable.
:::


Close, but not exact. Draw another sample and you'll get a different answer. Let's do it **5,000 times** and keep every sample mean. `replicate()` repeats a command and collects the results:



```{.r}
means25 <- replicate(5000, mean(sample(survey$sleep_hrs, 25)))
head(round(means25, 2))
```



```{.output}
[1] 7.99 7.76 7.72 8.22 7.97 7.88
```



::: {.box .code}
Here's what each part does:

- Inside out: draw 25 students, average them, and `replicate(5000, ...)` repeats that 5,000 times.
- `means25` holds the 5,000 sample means; `head(round(..., 2))` shows the first six, rounded.
:::


::: {.box .worked}
**Problem.** Pretend a population's sleep is Normal(7.5, 1). Draw 5 samples of 25 students and compute each mean. How much do they vary?



```{.r}
set.seed(9)
round(replicate(5, mean(rnorm(25, mean = 7.5, sd = 1))), 2)
```



```{.output}
[1] 7.45 7.36 7.59 7.38 7.44
```



**The code:**

`rnorm(25, 7.5, 1)` makes 25 fake students; `replicate(5, mean(...))` gives five sample means.


**Answer:** The sample means land around 7.5, mostly within about ±0.2 to 0.3 of it. Simulation lets you **see** sampling variability because, unlike real life, you know the truth.
:::

## The sampling distribution

The 5,000 sample means have their own distribution, called the **sampling distribution of the mean**. It's not the distribution of students' sleep; it's the distribution of **averages of samples**.

::: {.box .analogy}
Imagine 5,000 different cooks each taking one spoonful from the same pot of soup and rating its saltiness. Their ratings won't all match, but they'll cluster around the pot's true saltiness. The spread of those 5,000 spoonful ratings is the sampling distribution.

**Remember:** the sampling distribution is what you'd get if many people took their own sample and computed the same statistic.
:::



```{.r}
ggplot(data.frame(m = means25), aes(m)) +
  geom_histogram(binwidth = 0.05, fill = blue, colour = "white") +
  geom_vline(xintercept = mu, linetype = 2, linewidth = 1) +
  labs(x = "Sample mean (hours of sleep, n = 25)", y = "Number of samples")
```



![5,000 sample means, each from a random sample of 25 students. They pile up around the true mean (dashed line) in a narrow bell shape.](figures/ch09-sampdist-1.png)



::: {.box .code}
A histogram of the 5,000 sample means. `geom_vline(xintercept = mu, linetype = 2)` adds a dashed vertical line at the true mean.
:::


Three things to notice:

1. **Center:** the sample means center on the true mean. On average, the sample mean is right. A method with this property is called **unbiased**.
2. **Spread:** individual students' sleep ranges from about 5 to 11 hours, but the sample means are bunched much more tightly. Averages are less variable than individuals.
3. **Shape:** it's a bell curve.



```{.r}
mean(means25)        # center: right on the true mean
```



```{.output}
[1] 7.91175
```



```{.r}
sd(means25)          # spread of the sample means
```



```{.output}
[1] 0.2297878
```



```{.r}
sd(survey$sleep_hrs) # spread of individual students
```



```{.output}
[1] 1.185271
```



::: {.box .code}
Here's what each part does:

- `mean(means25)` is the center of the sampling distribution.
- `sd(means25)` is how much the sample means vary: the standard error.
- The last line is how much individual students vary, for comparison.
:::


::: {.box .worked}
**Problem.** A tiny population has 4 students with sleep 6, 7, 8, 9 hours. List every possible sample of 2 (without replacement) and its mean. What's the average of those means?

1. Samples: (6,7) 6.5; (6,8) 7; (6,9) 7.5; (7,8) 7.5; (7,9) 8; (8,9) 8.5.
2. These six means **are** the sampling distribution of the mean for $n = 2$.
3. Their average: $(6.5 + 7 + 7.5 + 7.5 + 8 + 8.5)/6 = 45/6 = 7.5$.
4. The population mean: $(6 + 7 + 8 + 9)/4 = 7.5$.

**Answer:** The sample means average out to exactly the population mean (7.5): the sample mean is **unbiased**, even though any one sample may miss.
:::

## The standard error

The standard deviation of the sampling distribution has its own name: the **standard error** (SE). It tells you how much a sample mean typically misses the true mean by.

::: {.box .analogy}
The SD describes how much **individual students** differ from each other. The SE describes how much **sample averages** differ from each other: how far one spoonful's rating typically lands from the pot's true taste.

**Remember:** SD = spread of people; SE = spread of sample averages, so how far your estimate is likely to be off.
:::

::: {.box .plain}
The **SD** describes how much **individuals** vary. The **SE** describes how much **an estimate** (like a mean) would vary from sample to sample. The SE is always smaller, because averages are steadier than individuals.
:::

Here's the beautiful part: you don't need to draw 5,000 samples to know the SE. A formula gives it:

$$SE = \frac{\sigma}{\sqrt{n}}$$

In real life you don't know $\sigma$, so you plug in your sample's SD, $s$:

$$\widehat{SE} = \frac{s}{\sqrt{n}}$$

(The little hat means "estimated.") Let's check it against our simulation:



```{.r}
sd(survey$sleep_hrs) / sqrt(25)
```



```{.output}
[1] 0.2370541
```



::: {.box .code}
The SE formula, σ ÷ √n: the students' SD divided by the square root of the sample size (`sqrt()`). It should match `sd(means25)` closely.
:::


Very close to the simulated value. (It's a touch bigger because we sampled from only 600 students without putting anyone back, which removes a little variability.)

::: {.box .worked}
**Problem.** Sleep has SD 1.2 hours. What's the standard error of the mean for samples of 36 students? Of 144?

1. $SE = s/\sqrt{n}$.
2. $n = 36$: $1.2/\sqrt{36} = 1.2/6 = 0.20$ hours.
3. $n = 144$: $1.2/\sqrt{144} = 1.2/12 = 0.10$ hours.

**Answer:** 0.20 and 0.10. The SE measures how much the **sample mean** typically misses by, not how much individual students vary.
:::

### Bigger samples, smaller error, but with a catch

Because $n$ sits under a **square root**, the SE shrinks slowly. To cut the SE in half, you need **four times** as many people:

::: {.box .analogy}
Doubling your sample is like doubling the number of people guessing the weight of a cow at the county fair: the crowd's average gets better, but more slowly than you'd hope. To halve the error, you need four times the crowd.

**Remember:** to cut the SE in half, quadruple the sample.
:::



```{.r}
sims <- do.call(rbind, lapply(c(5, 25, 100), function(n) data.frame(n = paste("n =", n), m = replicate(3000, mean(sample(survey$sleep_hrs, n))))))
sims$n <- factor(sims$n, levels = c("n = 5", "n = 25", "n = 100"))
ggplot(sims, aes(m, fill = n)) + geom_density(alpha = 0.55, colour = NA) + geom_vline(xintercept = mu, linetype = 2) +
  scale_fill_manual(values = c(grey, orange, blue)) + labs(x = "Sample mean (hours)", y = "Density", fill = NULL) + theme(legend.position = "top")
```



![Sampling distributions of the mean for samples of 5, 25 and 100 students. Bigger samples give tighter distributions, but you need four times the sample to halve the spread.](figures/ch09-sizes-1.png)



::: {.box .code}
Here's what each part does:

- `lapply(c(5, 25, 100), function(n) ...)` repeats a job for each sample size: draw 3,000 samples of size n and store their means in a small table labelled "n = 5" and so on.
- `do.call(rbind, ...)` stacks the three tables into one.
- `factor(..., levels = ...)` keeps the labels in size order.
- `geom_density()` draws a smooth curve for each sample size, overlapping, with `alpha` making them see-through.
:::




```{.r}
sapply(c(5, 25, 100, 400), function(n) round(sd(survey$sleep_hrs) / sqrt(n), 3))
```



```{.output}
[1] 0.530 0.237 0.119 0.059
```



::: {.box .code}
`sapply()` runs the SE formula for each sample size and returns the four answers together.
:::


Going from 25 to 100 students halves the SE; so does going from 100 to 400. Precision gets expensive.

::: {.box .mistake}
A common error in papers: reporting "mean ± SE" in a table that should describe how spread out the people are. The SE makes the data look far less variable than they are. To describe people, report the **SD**. To describe how precise an estimate is, report the **SE** or, better, a confidence interval.
:::

::: {.box .worked}
**Problem.** With SE = 0.20 at $n = 36$, how many students do you need to cut the SE to 0.05?

1. To halve the SE you need **4 times** the students, because of the square root.
2. 0.20 → 0.10 needs $36 \times 4 = 144$; 0.10 → 0.05 needs $144 \times 4 = 576$.
3. Check: $1.2/\sqrt{576} = 1.2/24 = 0.05$.

**Answer:** 576 students, 16 times as many, for 4 times the precision. Precision gets expensive fast, and no sample size fixes a biased sample.
:::

## The central limit theorem

So far the bell shape might not surprise you, because sleep itself is bell-shaped. Here's the surprise. Counselor visits are wildly skewed: most students have zero, a few have 20. Watch what happens to the sampling distribution of the mean as the samples get bigger:

::: {.box .analogy}
Think of averaging dice. One die gives flat, equal chances for 1 to 6. Average two dice and 7 ÷ 2 becomes the most common result. Average many dice and the averages form a bell curve. It doesn't matter what one die looks like: averages of many tend toward a bell.

**Remember:** whatever the shape of the data, averages of big enough samples are close to normal.
:::



```{.r}
sims <- do.call(rbind, c(list(data.frame(n = "Individual students", m = survey$counselor_visits)),
  lapply(c(5, 30, 100), function(n) data.frame(n = paste("Means, n =", n), m = replicate(4000, mean(sample(survey$counselor_visits, n)))))))
sims$n <- factor(sims$n, levels = unique(sims$n))
ggplot(sims, aes(m)) + geom_histogram(bins = 30, fill = blue, colour = "white") + facet_wrap(~n, scales = "free", nrow = 1) +
  labs(x = "Counselor visits", y = NULL) + theme_minimal(base_size = 13) + theme(axis.text.y = element_blank())
```



![Left: counselor visits for individual students are extremely skewed. Right panels: means of samples of 5, 30 and 100 students. As samples grow, the sample means become bell-shaped.](figures/ch09-clt-1.png)



::: {.box .code}
Here's what each part does:

- The first table holds the raw counselor visits; `lapply()` adds tables of 4,000 sample means for n = 5, 30 and 100, and `do.call(rbind, ...)` stacks them.
- `levels = unique(sims$n)` keeps the panels in the order they were made.
- `facet_wrap(~n, scales = "free", nrow = 1)` draws one panel per group in a row, each with its own axis range.
- `theme(axis.text.y = element_blank())` hides the y-axis numbers.
:::


This is the **central limit theorem (CLT)**: as long as the observations are independent, the sampling distribution of the mean becomes approximately normal as $n$ grows, **whatever the shape of the original data**.

$$\bar{x} \;\dot\sim\; N\!\left(\mu,\ \frac{\sigma^2}{n}\right)$$

(The dotted tilde means "is approximately distributed as.") This is why normal-curve methods work for so many kinds of data, including yes/no answers and skewed counts, once you're averaging enough of them.

::: {.box .mistake}
You'll often hear "n = 30 is enough for the CLT." There's nothing magic about 30. Symmetric data need very few observations; heavily skewed data can need 100 or more. Look at your data, and simulate when in doubt.
:::

<details class="check"><summary>A variable is very right-skewed. Will the histogram of individual values look normal with a sample of 500? Will the sample mean's sampling distribution?</summary>

The **individual values** will still look skewed: a big sample just shows the skew more clearly. The **sampling distribution of the mean** will be close to normal, thanks to the central limit theorem.

</details>

::: {.box .worked}
**Problem.** Counselor visits are heavily right-skewed. Draw 2,000 samples of 40 students (with replacement) and look at the sample means. What shape do they have?



```{.r}
svy9 <- read.csv("school_survey.csv")
set.seed(1)
means9 <- replicate(2000, mean(sample(svy9$counselor_visits, 40, replace = TRUE)))
hist(means9, breaks = 30, main = "2,000 sample means (n = 40)", xlab = "Mean visits")
```



![](figures/ch09-wk-clt9-1.png)



**The code:**

Draw 40 students with replacement, average them, repeat 2,000 times, then draw a quick base-R histogram of the means (`breaks = 30` sets about 30 bars).


**Answer:** Even though individual visits are very skewed, the means pile up in a roughly normal bell around the population mean. That's the central limit theorem at work.
:::

## Estimating the standard deviation: why n − 1

In Chapter 5 you divided by $n - 1$ to compute a sample variance. Simulation shows why. Let's draw many small samples (n = 5) and compute the variance both ways, dividing by $n$ and by $n - 1$:

::: {.box .analogy}
Your sample's own mean sits right in the middle of your sample, closer to your data than the true mean usually is. Measuring spread from your own center is like grading your own homework: it comes out a little too kind. Dividing by n − 1 instead of n corrects for that.

**Remember:** n − 1 fixes the too-kind estimate you get from measuring spread around your own mean.
:::



```{.r}
true_var <- mean((survey$sleep_hrs - mu)^2)   # the "population" variance
v_n  <- replicate(20000, { x <- sample(survey$sleep_hrs, 5); sum((x - mean(x))^2) / 5 })
v_n1 <- replicate(20000, { x <- sample(survey$sleep_hrs, 5); sum((x - mean(x))^2) / 4 })
c(truth = true_var, divide_by_n = mean(v_n), divide_by_n_minus_1 = mean(v_n1))
```



```{.output}
              truth         divide_by_n 
           1.402525            1.126081 
divide_by_n_minus_1 
           1.409341 
```



::: {.box .code}
Here's what each part does:

- `true_var` is the variance of all 600 students: the average squared distance from `mu`.
- The curly braces `{ }` group several steps into one job: draw 5 students, then compute their sum of squared deviations divided by 5 (`v_n`) or by 4 (`v_n1`). `replicate(20000, ...)` repeats each job 20,000 times.
- The last line compares the truth with the average of each version. Dividing by n − 1 lands on the truth; dividing by n comes out too small.
:::


Dividing by $n$ is too small on average; dividing by $n - 1$ lands about right. The reason: each sample's values sit closer to their **own** mean than to the true mean, so their spread looks a bit too small. Dividing by the slightly smaller number $n - 1$ fixes that. The number $n - 1$ is called the **degrees of freedom**: once you know the mean, only $n - 1$ values are free to vary.

::: {.box .worked}
**Problem.** A sample of 3 students sleeps 6, 7 and 8 hours. Compute the variance dividing by $n$ and by $n - 1$.

1. Mean = 7. Squared deviations: 1, 0, 1. Sum = 2.
2. Divide by $n = 3$: $2/3 = 0.67$.
3. Divide by $n - 1 = 2$: $2/2 = 1.0$.

**Answer:** 0.67 vs 1.0. Deviations are measured from the **sample** mean, which sits in the middle of the sample, so they're a bit too small. Dividing by $n - 1$ corrects for that.
:::

## Confidence intervals

A single number like 7.91 hours is a **point estimate**. A **confidence interval (CI)** adds a range of plausible values around it, so the reader can see how precise it is. Nearly every CI has the same recipe:

::: {.box .analogy}
A point estimate is like throwing a single dart at an invisible bullseye. A confidence interval is like casting a net instead: wider and more likely to catch the true value. The width of the net tells readers how precise you are.

**Remember:** CI = estimate ± margin of error, a net around your best guess.
:::

$$\text{estimate} \pm \text{critical value} \times \text{standard error}$$

The critical value times the SE is the **margin of error**.

::: {.box .worked}
**Problem.** A sample of 100 students has mean sleep 7.3 hours and SD 1.0. Build a 95% confidence interval.

1. SE $= 1.0/\sqrt{100} = 0.10$.
2. Margin of error $= 1.96 \times 0.10 = 0.196$.
3. Interval: $7.3 \pm 0.196$ = **7.10 to 7.50**.

**Answer:** We're 95% confident the district average is between about 7.1 and 7.5 hours.
:::

### A confidence interval for a mean

For a mean, using the sample SD:

$$\bar{x} \pm t^{*} \times \frac{s}{\sqrt{n}}$$

For 95% confidence, the critical value $t^*$ is close to 2 (exactly 1.96 for very large samples; a bit more for small samples, as you'll see below).

::: {.box .example}
A sample of 20 students sleeps $\bar{x} = 6.8$ hours with $s = 0.85$.

- SE $= 0.85 / \sqrt{20} = 0.19$
- $t^* = 2.09$ (for 20 students; see below)
- Margin of error $= 2.09 \times 0.19 = 0.40$
- 95% CI: $6.8 \pm 0.40$, from **6.4 to 7.2 hours**.
:::

In R, `t.test()` does it in one line:



```{.r}
t.test(survey$sleep_hrs)$conf.int
```



```{.output}
[1] 7.818802 8.008865
attr(,"conf.level")
[1] 0.95
```



::: {.box .code}
`t.test()` computes a lot of things; `$conf.int` pulls out just the 95% confidence interval.
:::


With all 600 students the interval is narrow: we know the average to within about a tenth of an hour.

::: {.box .worked}
**Problem.** Six students' sleep: 6, 7, 7, 8, 8, 9. Compute a 95% CI for the mean by hand, then check in R.

1. Mean $= 45/6 = 7.5$. SD = 1.05 (squared deviations 2.25 + 0.25 + 0.25 + 0.25 + 0.25 + 2.25 = 5.5; $5.5/5 = 1.1$; $\sqrt{1.1} = 1.05$).
2. SE $= 1.05/\sqrt{6} = 0.428$.
3. With $n = 6$, use $t$ with 5 df: $t_{0.975} = 2.571$.
4. Margin: $2.571 \times 0.428 = 1.10$. CI: $7.5 \pm 1.10$ = **6.40 to 8.60**.



```{.r}
t.test(c(6, 7, 7, 8, 8, 9))$conf.int
```



```{.output}
[1] 6.399343 8.600657
attr(,"conf.level")
[1] 0.95
```



**The code:**

`t.test()` on six values; `$conf.int` shows just the CI.


**Answer:** 6.40 to 8.60 hours.
:::

### What "95% confident" really means

This part is subtle, so let's see it. The true mean is fixed; the **interval** is what changes from sample to sample. "95% confidence" describes the **method**: if you repeated the study many times and built an interval each time, about 95% of the intervals would contain the true value.

::: {.box .analogy}
Think of a fishing net cast 100 times in different spots. The fish (the true value) stays still; the net moves each time. A "95% net" is one that catches the fish in about 95 of the 100 casts. For any single cast, it either caught the fish or it didn't; the 95% describes the net, not one throw.

**Remember:** 95% describes the method: about 95 of 100 intervals built this way contain the truth.
:::



```{.r}
set.seed(4)
ci <- t(replicate(100, { x <- sample(survey$sleep_hrs, 30); t.test(x)$conf.int }))
ci <- data.frame(id = 1:100, lo = ci[, 1], hi = ci[, 2])
ci$hit <- ci$lo <= mu & ci$hi >= mu
ggplot(ci, aes(y = id, xmin = lo, xmax = hi, colour = hit)) + geom_errorbarh(height = 0, linewidth = 0.9) + geom_vline(xintercept = mu, linetype = 2) +
  scale_colour_manual(values = c(`TRUE` = blue, `FALSE` = orange), guide = "none") + labs(x = "Hours of sleep", y = "Sample number")
```



![100 confidence intervals from 100 random samples of 30 students. The dashed line is the true mean. About 95 intervals cover it; the orange ones miss.](figures/ch09-coverage-1.png)



```{.r}
sum(ci$hit)
```



```{.output}
[1] 95
```



::: {.box .code}
Here's what each part does:

- `replicate(100, {...})` draws 100 samples of 30 students and keeps each sample's CI (two numbers). `t()` flips the result so each CI is a row.
- The CIs go into a table with columns `lo` and `hi`; `ci$hit` is TRUE if the interval contains the true mean (`lo <= mu & hi >= mu`).
- `geom_errorbarh()` draws each interval as a horizontal line, coloured by whether it hit.
- `sum(ci$hit)` counts the hits.
:::


::: {.box .mistake}
A 95% CI is **not** the range where 95% of individual students fall (that range is much wider, roughly mean ± 2 SD). It's a range of plausible values for the **population mean**. Strictly speaking, once you've calculated one interval, the true value is either in it or not; the 95% describes how often the method works.
:::

::: {.box .worked}
**Problem.** A researcher computes the CI 6.40 to 8.60 and writes "there's a 95% probability the true mean is in this interval." What's the correct statement?

1. The true mean is fixed; this particular interval either contains it or it doesn't.
2. The 95% describes the **method**: if we repeated the study many times, about 95 out of 100 intervals built this way would contain the true mean.

**Answer:** "We used a method that captures the true mean 95% of the time." (Chapter 22 shows a Bayesian interval that **does** allow the probability wording.)
:::

### What makes an interval narrower

- **More data**: width shrinks with $\sqrt{n}$.
- **Less variable data**: better measurement helps.
- **Lower confidence**: a 90% interval is narrower than a 95% one, but misses more often. A 99% interval is wider.

::: {.box .worked}
**Problem.** Starting from a 95% CI with margin 0.196 (SD 1, $n = 100$), what's the margin if you (a) use 90% confidence, (b) quadruple the sample to 400, (c) the SD were 2?

1. (a) 90% uses 1.645 instead of 1.96: $1.645 \times 0.10 = 0.165$ (narrower).
2. (b) SE $= 1/\sqrt{400} = 0.05$: margin $1.96 \times 0.05 = 0.098$ (half as wide).
3. (c) SE $= 2/10 = 0.20$: margin $0.392$ (twice as wide).

**Answer:** Less confidence, more data, or less variable data make intervals narrower.
:::

## The t distribution: honest intervals for small samples

Why $t^*$ instead of 1.96? Because we estimate the SD from the sample, and in a small sample that estimate can be well off. When it comes out too small, the interval is too narrow. William Gosset, a chemist at the Guinness brewery working with tiny samples of barley, worked out the fix in 1908. Guinness didn't let employees publish under their own names, so he signed his paper "Student," and the distribution is still called **Student's t**.

::: {.box .analogy}
With a small sample, your estimate of the spread is like judging a city's weather from three days of visits: you might have caught only calm days. The t distribution adds extra width to the net to cover that extra uncertainty. With bigger samples, the extra width fades away.

**Remember:** t = the normal curve with wider tails for small samples, because the SD is uncertain too.
:::

The t distribution looks like a normal curve with **heavier tails**. How heavy depends on the **degrees of freedom**, $n - 1$ for one mean. Small samples get fatter tails and bigger critical values:



```{.r}
n <- c(5, 10, 20, 30, 100, 1000)
data.frame(n, t_star = round(qt(0.975, df = n - 1), 3))
```



```{.output}
     n t_star
1    5  2.776
2   10  2.262
3   20  2.093
4   30  2.045
5  100  1.984
6 1000  1.962
```



::: {.box .code}
`qt(0.975, df)` gives the t value with 97.5% of the curve below it (2.5% in each tail leaves 95% in the middle). `df = n - 1` gives each sample size its degrees of freedom, and `data.frame()` lays them out as a table.
:::


With 5 students the multiplier is 2.78, not 1.96. Using 1.96 with tiny samples would give intervals that catch the truth only about 88% of the time instead of 95%. As samples grow, $t^*$ shrinks toward 1.96. Since you always estimate the SD from your sample, **t is always the right choice for means**, and R's `t.test()` uses it automatically.



![The t distribution with 4 degrees of freedom (orange) has heavier tails than the normal curve (blue), so its 95% cutoffs sit farther out.](figures/ch09-tdist-1.png)



::: {.box .worked}
**Problem.** Find the critical $t$ value for a 95% interval with $n$ = 5, 10, 30 and 1,000. Compare with 1.96.



```{.r}
ns9 <- c(5, 10, 30, 1000)
round(qt(0.975, df = ns9 - 1), 3)
```



```{.output}
[1] 2.776 2.262 2.045 1.962
```



**The code:**

`qt(0.975, df)` gives the critical t for each sample size.


**Answer:** 2.776, 2.262, 2.045 and 1.962. Small samples need wider intervals because the SD itself is uncertain; by $n = 30$ the t value is close to 1.96.
:::

## Confidence intervals for proportions

A proportion is just the mean of 0s and 1s, so the same logic applies. The standard error of a sample proportion $\hat{p}$ is:

::: {.box .analogy}
A proportion is the average of a pile of 1s (yes) and 0s (no), like the share of light bulbs in a box that work. So the same recipe applies: estimate ± margin, with the SE coming from p(1 − p)/n.

**Remember:** a proportion is a mean of 0s and 1s, so CIs work the same way.
:::

$$SE(\hat{p}) = \sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}$$

and the simple 95% interval is $\hat{p} \pm 1.96 \times SE$.

::: {.box .example}
179 of 564 students sought help: $\hat{p} = 0.317$.

- SE $= \sqrt{0.317 \times 0.683 / 564} = 0.0196$
- 95% CI: $0.317 \pm 1.96 \times 0.0196$, from **0.279 to 0.356**.
:::



```{.r}
p_hat <- 179 / 564
se <- sqrt(p_hat * (1 - p_hat) / 564)
c(p_hat - 1.96 * se, p_hat + 1.96 * se)
```



```{.output}
[1] 0.2789615 0.3557903
```



```{.r}
prop.test(179, 564, correct = FALSE)$conf.int   # the Wilson interval
```



```{.output}
[1] 0.2803079 0.3569148
attr(,"conf.level")
[1] 0.95
```



::: {.box .code}
Here's what each part does:

- `p_hat` is the sample proportion (179 of 564), and `se` is its standard error, √(p(1 − p)/n).
- `c(p_hat - 1.96 * se, p_hat + 1.96 * se)` gives the lower and upper ends of the 95% CI.
- `prop.test(179, 564, correct = FALSE)$conf.int` gives R's more accurate Wilson interval.
:::


This simple formula (the **Wald** interval) fails when samples are small or the proportion is near 0 or 1; it can even give negative percentages. The **Wilson** interval from `prop.test()` fixes this and matches Wald when samples are big, so it's a good default.

::: {.box .worked}
**Problem.** In a sample of 200 students, 60 (30%) sought help. Build a 95% CI for the share in the population.

1. $\hat{p} = 60/200 = 0.30$.
2. SE $= \sqrt{\hat{p}(1 - \hat{p})/n} = \sqrt{0.30 \times 0.70 / 200} = \sqrt{0.00105} = 0.0324$.
3. Margin $= 1.96 \times 0.0324 = 0.0635$.
4. CI: $0.30 \pm 0.064$ = **0.236 to 0.364**.

**Answer:** Between about 24% and 36% of students seek help.
:::

### How big a sample do you need?

Turn the margin-of-error formula around to plan a survey. For a margin of $m$:

::: {.box .analogy}
It's like deciding how many people to ask before you trust a restaurant's reputation. Want to be within ±3 points? You need to ask about 1,000. Within ±10 points? About 100 will do. The more precision you want, the more people you need, and the cost grows fast.

**Remember:** decide how precise you need to be, then work backwards to the sample size.
:::

$$n = \frac{1.96^2\, p(1 - p)}{m^2}$$

If you don't know $p$, use 0.5 (the worst case). For a margin of ±3 percentage points:



```{.r}
1.96^2 * 0.5 * 0.5 / 0.03^2
```



```{.output}
[1] 1067.111
```



::: {.box .code}
The sample-size formula, z² × p(1 − p) ÷ margin², with `^2` meaning "squared."
:::


About 1,068 people. That's why national polls often survey about a thousand.

::: {.box .worked}
**Problem.** You want a margin of error of ±5 percentage points (95% confidence) for a proportion, with no idea what it is. How many students do you need?

1. Formula: $n = \dfrac{1.96^2 \times p(1 - p)}{E^2}$.
2. Unknown $p$: use 0.5, which gives the largest (safest) $n$.
3. $n = \dfrac{3.8416 \times 0.25}{0.05^2} = \dfrac{0.9604}{0.0025} = 384.2$.

**Answer:** Round up to 385 students.
:::

## Bootstrap intervals: when there's no formula

What about a confidence interval for a median, or some statistic with no simple SE formula? The **bootstrap** treats your sample as a stand-in for the population: draw many new samples **from your own data, with replacement**, compute the statistic each time, and take the middle 95% of the results.

::: {.box .analogy}
The bootstrap treats your sample as a mini-population. It's like taking your one bag of trail mix, refilling a new bag by drawing handfuls from it (putting each handful back), and checking how the mix changes from bag to bag. That variation tells you how uncertain your estimate is.

**Remember:** resample your own data, with replacement, many times; the spread of the results is your uncertainty.
:::



```{.r}
set.seed(10)
boot_medians <- replicate(5000, median(sample(survey$counselor_visits, replace = TRUE)))
quantile(boot_medians, c(0.025, 0.975))
```



```{.output}
 2.5% 97.5% 
    0     0 
```



```{.r}
boot_means <- replicate(5000, mean(sample(survey$counselor_visits, replace = TRUE)))
quantile(boot_means, c(0.025, 0.975))
```



```{.output}
    2.5%    97.5% 
1.178333 1.575000 
```



::: {.box .code}
Here's what each part does:

- `sample(x, replace = TRUE)` draws a new sample the same size as the data, **with replacement**, so some students appear twice and others not at all. That's one bootstrap sample.
- `replicate(5000, median(...))` does that 5,000 times and keeps each median.
- `quantile(..., c(0.025, 0.975))` takes the middle 95% of those medians: the bootstrap CI. The last two lines do the same for the mean.
:::


Chapter 19 covers the bootstrap in detail.

::: {.box .worked}
**Problem.** Bootstrap a 95% CI for the **median** sleep of the six students 6, 7, 7, 8, 8, 9.



```{.r}
set.seed(2)
sl6 <- c(6, 7, 7, 8, 8, 9)
bm <- replicate(5000, median(sample(sl6, replace = TRUE)))
quantile(bm, c(0.025, 0.975))
```



```{.output}
 2.5% 97.5% 
  6.5   8.5 
```



**The code:**

Resample the six values with replacement 5,000 times, keep each median, and take the middle 95%.


1. Resample the 6 values with replacement, take the median, repeat 5,000 times.
2. The middle 95% of those medians is the interval.

**Answer:** About 6.5 to 8.5 hours. With only 6 students the bootstrap is rough, but it works for statistics that have no SE formula.
:::

## Reading the output and writing it in APA 7



The APA number rules are in Chapter 5. Here we read the two outputs that give confidence intervals and turn them into APA sentences.

### A CI for a mean: reading `t.test()`



```{.r}
t.test(survey$sleep_hrs)
```



```{.output}

	One Sample t-test

data:  survey$sleep_hrs
t = 163.55, df = 599, p-value < 2.2e-16
alternative hypothesis: true mean is not equal to 0
95 percent confidence interval:
 7.818802 8.008865
sample estimates:
mean of x 
 7.913833 
```





| What R prints | What it means | Use it? |
|---|---|---|
| `t = 163.55, df = 599, p-value < 2.2e-16` | A test of whether the mean is **zero**. Nobody sleeps zero hours, so this test is meaningless here | **No** |
| `alternative hypothesis: true mean is not equal to 0` | Confirms what was tested (against 0) | No |
| `95 percent confidence interval: 7.82 8.01` | The plausible range for the true average | **Yes**: 95% CI [7.82, 8.01] |
| `mean of x 7.913833` | The sample mean | **Yes**: *M* = 7.91 |

::: {.box .mistake}
`t.test()` always runs a test, even when you only wanted the interval. When you're estimating a mean, report the mean and its CI and **ignore** the *t* and *p* lines, unless 0 is a value you actually care about.
:::

::: {.box .apa}
Students slept an average of 7.91 hours on a school night, 95% CI [7.82, 8.01], *SD* = 1.19, *N* = 600.
:::

### A CI for a proportion: reading `prop.test()`



```{.r}
prop.test(ys, ns, correct = FALSE)
```



```{.output}

	1-sample proportions test without continuity
	correction

data:  ys out of ns, null probability 0.5
X-squared = 75.241, df = 1, p-value < 2.2e-16
alternative hypothesis: true p is not equal to 0.5
95 percent confidence interval:
 0.2803079 0.3569148
sample estimates:
        p 
0.3173759 
```



| What R prints | What it means | Use it? |
|---|---|---|
| `X-squared = ..., null probability 0.5` | A test of whether the share is 50%, which isn't our question | No |
| `95 percent confidence interval: 0.28 0.36` | The plausible range for the true share | **Yes**, usually as percentages: [28%, 36%] |
| `p 0.3173759` | The sample proportion | **Yes**: 32% (or .32) |

::: {.box .apa}
Of the 564 students who answered, 179 (32%) had sought help from a school counselor, 95% CI [28%, 36%].
:::

Two APA details. Give the **count** with the percentage, so readers know the base. And use the % symbol after a number but the word "percentage" in a sentence without one. A proportion written as a decimal drops the leading zero (.32), because it can't exceed 1.

::: {.box .papers}
A mental health literacy trial in Welsh schools reported its effect sizes with brackets, as APA does: "*g* = 0.32, 95% CI [0.24,0.40]" (Simkiss et al., 2023). APA would add a space after the comma: [0.24, 0.40].
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

Simkiss, N. J., Gray, N. S., Kemp, A. H., Dunne, C., & Snowden, R. J. (2023). A randomised controlled trial evaluating the Guide Cymru mental health literacy intervention programme in year 9 (age 13–14) school pupils in Wales. *BMC Public Health, 23*, Article 1062. https://doi.org/10.1186/s12889-023-15922-2

## Summary

- **Statistics** (sample) estimate **parameters** (population). Simulation lets you check methods in a world where you know the truth.
- The **sampling distribution** is the distribution of a statistic across many samples. The sample mean is **unbiased**.
- The **standard error** is the SD of the sampling distribution: $SE = s / \sqrt{n}$. Quadrupling $n$ halves it. Use SD to describe people, SE to describe estimates.
- The **central limit theorem**: sample means are approximately normal for large enough $n$, whatever the data's shape. There's no magic $n = 30$.
- Divide by $n - 1$ (the **degrees of freedom**) to estimate variance without bias.
- **Confidence interval** = estimate ± critical value × SE. 95% describes the method's long-run success, not where individuals fall.
- Use the **t distribution** for means (heavier tails for small samples). `t.test()` does it for you.
- For proportions, $SE = \sqrt{\hat{p}(1-\hat{p})/n}$; prefer the **Wilson** interval. Plan sample sizes with $n = 1.96^2 p(1-p)/m^2$.
- The **bootstrap** gives intervals for statistics without formulas.
