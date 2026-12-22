

You surveyed 600 students and found they sleep 7.91 hours on average. If another team surveyed a different 600 students from the same district, would they also get 7.91? Almost certainly not exactly. Maybe 7.85, maybe 8.02. So how much should you trust your number?

This chapter answers that question. It's the bridge from describing a sample (Chapter 5) to making claims about a whole population, and its two big ideas, the **standard error** and the **confidence interval**, appear in almost every research paper you'll ever read.

## Samples, populations and the unknown truth

Quick reminder from Chapter 1:

- The **population** is everyone you care about. Its true mean $\mu$ and true SD $\sigma$ are **parameters**, and you don't know them.
- Your **sample** is who you measured. Its mean $\bar{x}$ and SD $s$ are **statistics**, and you calculate them.

The job of this chapter: use $\bar{x}$ and $s$ to say something careful about $\mu$.

## Learning by simulation

In real research you can't see the truth, which makes it hard to check whether a method works. So we'll cheat, in a good way. We'll **build a world where we know the truth**, draw samples from it, and watch what happens. This approach is called **simulation** (or Monte Carlo simulation, after the casino), and it's the closest thing statistics has to a laboratory.

For a pretend population, we'll treat all 600 survey students as "everyone." Their true average sleep is:



```{.r}
mu <- mean(survey$sleep_hrs)
mu
```



```{.output}
[1] 7.913833
```



Now let's draw a random sample of 25 students and compute the sample mean:



```{.r}
set.seed(1)
one_sample <- sample(survey$sleep_hrs, 25)
mean(one_sample)
```



```{.output}
[1] 7.868
```



Close, but not exact. Draw another sample and you'll get a different answer. Let's do it **5,000 times** and keep every sample mean. `replicate()` repeats a command and collects the results:



```{.r}
means25 <- replicate(5000, mean(sample(survey$sleep_hrs, 25)))
head(round(means25, 2))
```



```{.output}
[1] 7.99 7.76 7.72 8.22 7.97 7.88
```



## The sampling distribution

The 5,000 sample means have their own distribution, called the **sampling distribution of the mean**. It's not the distribution of students' sleep; it's the distribution of **averages of samples**.



```{.r}
ggplot(data.frame(m = means25), aes(m)) +
  geom_histogram(binwidth = 0.05, fill = blue, colour = "white") +
  geom_vline(xintercept = mu, linetype = 2, linewidth = 1) +
  labs(x = "Sample mean (hours of sleep, n = 25)", y = "Number of samples")
```



![5,000 sample means, each from a random sample of 25 students. They pile up around the true mean (dashed line) in a narrow bell shape.](figures/ch09-sampdist-1.png)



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



## The standard error

The standard deviation of the sampling distribution has its own name: the **standard error** (SE). It tells you how much a sample mean typically misses the true mean by.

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



Very close to the simulated value. (It's a touch bigger because we sampled from only 600 students without putting anyone back, which removes a little variability.)

### Bigger samples, smaller error, but with a catch

Because $n$ sits under a **square root**, the SE shrinks slowly. To cut the SE in half, you need **four times** as many people:



```{.r}
sims <- do.call(rbind, lapply(c(5, 25, 100), function(n) data.frame(n = paste("n =", n), m = replicate(3000, mean(sample(survey$sleep_hrs, n))))))
sims$n <- factor(sims$n, levels = c("n = 5", "n = 25", "n = 100"))
ggplot(sims, aes(m, fill = n)) + geom_density(alpha = 0.55, colour = NA) + geom_vline(xintercept = mu, linetype = 2) +
  scale_fill_manual(values = c(grey, orange, blue)) + labs(x = "Sample mean (hours)", y = "Density", fill = NULL) + theme(legend.position = "top")
```



![Sampling distributions of the mean for samples of 5, 25 and 100 students. Bigger samples give tighter distributions, but you need four times the sample to halve the spread.](figures/ch09-sizes-1.png)





```{.r}
sapply(c(5, 25, 100, 400), function(n) round(sd(survey$sleep_hrs) / sqrt(n), 3))
```



```{.output}
[1] 0.530 0.237 0.119 0.059
```



Going from 25 to 100 students halves the SE; so does going from 100 to 400. Precision gets expensive.

::: {.box .mistake}
A common error in papers: reporting "mean ± SE" in a table that should describe how spread out the people are. The SE makes the data look far less variable than they are. To describe people, report the **SD**. To describe how precise an estimate is, report the **SE** or, better, a confidence interval.
:::

## The central limit theorem

So far the bell shape might not surprise you, because sleep itself is bell-shaped. Here's the surprise. Counselor visits are wildly skewed: most students have zero, a few have 20. Watch what happens to the sampling distribution of the mean as the samples get bigger:



```{.r}
sims <- do.call(rbind, c(list(data.frame(n = "Individual students", m = survey$counselor_visits)),
  lapply(c(5, 30, 100), function(n) data.frame(n = paste("Means, n =", n), m = replicate(4000, mean(sample(survey$counselor_visits, n)))))))
sims$n <- factor(sims$n, levels = unique(sims$n))
ggplot(sims, aes(m)) + geom_histogram(bins = 30, fill = blue, colour = "white") + facet_wrap(~n, scales = "free", nrow = 1) +
  labs(x = "Counselor visits", y = NULL) + theme_minimal(base_size = 13) + theme(axis.text.y = element_blank())
```



![Left: counselor visits for individual students are extremely skewed. Right panels: means of samples of 5, 30 and 100 students. As samples grow, the sample means become bell-shaped.](figures/ch09-clt-1.png)



This is the **central limit theorem (CLT)**: as long as the observations are independent, the sampling distribution of the mean becomes approximately normal as $n$ grows, **whatever the shape of the original data**.

$$\bar{x} \;\dot\sim\; N\!\left(\mu,\ \frac{\sigma^2}{n}\right)$$

(The dotted tilde means "is approximately distributed as.") This is why normal-curve methods work for so many kinds of data, including yes/no answers and skewed counts, once you're averaging enough of them.

::: {.box .mistake}
You'll often hear "n = 30 is enough for the CLT." There's nothing magic about 30. Symmetric data need very few observations; heavily skewed data can need 100 or more. Look at your data, and simulate when in doubt.
:::

<details class="check"><summary>A variable is very right-skewed. Will the histogram of individual values look normal with a sample of 500? Will the sample mean's sampling distribution?</summary>

The **individual values** will still look skewed: a big sample just shows the skew more clearly. The **sampling distribution of the mean** will be close to normal, thanks to the central limit theorem.

</details>

## Estimating the standard deviation: why n − 1

In Chapter 5 you divided by $n - 1$ to compute a sample variance. Simulation shows why. Let's draw many small samples (n = 5) and compute the variance both ways, dividing by $n$ and by $n - 1$:



```{.r}
true_var <- mean((survey$sleep_hrs - mu)^2)   # the "population" variance
v_n  <- replicate(20000, { x <- sample(survey$sleep_hrs, 5); sum((x - mean(x))^2) / 5 })
v_n1 <- replicate(20000, { x <- sample(survey$sleep_hrs, 5); sum((x - mean(x))^2) / 4 })
c(truth = true_var, divide_by_n = mean(v_n), divide_by_n_minus_1 = mean(v_n1))
```



```{.output}
              truth         divide_by_n 
           1.402525            1.126653 
divide_by_n_minus_1 
           1.396422 
```



Dividing by $n$ is too small on average; dividing by $n - 1$ lands about right. The reason: each sample's values sit closer to their **own** mean than to the true mean, so their spread looks a bit too small. Dividing by the slightly smaller number $n - 1$ fixes that. The number $n - 1$ is called the **degrees of freedom**: once you know the mean, only $n - 1$ values are free to vary.

## Confidence intervals

A single number like 7.91 hours is a **point estimate**. A **confidence interval (CI)** adds a range of plausible values around it, so the reader can see how precise it is. Nearly every CI has the same recipe:

$$\text{estimate} \pm \text{critical value} \times \text{standard error}$$

The critical value times the SE is the **margin of error**.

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



With all 600 students the interval is narrow: we know the average to within about a tenth of an hour.

### What "95% confident" really means

This part is subtle, so let's see it. The true mean is fixed; the **interval** is what changes from sample to sample. "95% confidence" describes the **method**: if you repeated the study many times and built an interval each time, about 95% of the intervals would contain the true value.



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



::: {.box .mistake}
A 95% CI is **not** the range where 95% of individual students fall (that range is much wider, roughly mean ± 2 SD). It's a range of plausible values for the **population mean**. Strictly speaking, once you've calculated one interval, the true value is either in it or not; the 95% describes how often the method works.
:::

### What makes an interval narrower

- **More data**: width shrinks with $\sqrt{n}$.
- **Less variable data**: better measurement helps.
- **Lower confidence**: a 90% interval is narrower than a 95% one, but misses more often. A 99% interval is wider.

## The t distribution: honest intervals for small samples

Why $t^*$ instead of 1.96? Because we estimate the SD from the sample, and in a small sample that estimate can be well off. When it comes out too small, the interval is too narrow. William Gosset, a chemist at the Guinness brewery working with tiny samples of barley, worked out the fix in 1908. Guinness didn't let employees publish under their own names, so he signed his paper "Student," and the distribution is still called **Student's t**.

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



With 5 students the multiplier is 2.78, not 1.96. Using 1.96 with tiny samples would give intervals that catch the truth only about 88% of the time instead of 95%. As samples grow, $t^*$ shrinks toward 1.96. Since you always estimate the SD from your sample, **t is always the right choice for means**, and R's `t.test()` uses it automatically.



![The t distribution with 4 degrees of freedom (orange) has heavier tails than the normal curve (blue), so its 95% cutoffs sit farther out.](figures/ch09-tdist-1.png)



## Confidence intervals for proportions

A proportion is just the mean of 0s and 1s, so the same logic applies. The standard error of a sample proportion $\hat{p}$ is:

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



This simple formula (the **Wald** interval) fails when samples are small or the proportion is near 0 or 1; it can even give negative percentages. The **Wilson** interval from `prop.test()` fixes this and matches Wald when samples are big, so it's a good default.

### How big a sample do you need?

Turn the margin-of-error formula around to plan a survey. For a margin of $m$:

$$n = \frac{1.96^2\, p(1 - p)}{m^2}$$

If you don't know $p$, use 0.5 (the worst case). For a margin of ±3 percentage points:



```{.r}
1.96^2 * 0.5 * 0.5 / 0.03^2
```



```{.output}
[1] 1067.111
```



About 1,068 people. That's why national polls often survey about a thousand.

## Bootstrap intervals: when there's no formula

What about a confidence interval for a median, or some statistic with no simple SE formula? The **bootstrap** treats your sample as a stand-in for the population: draw many new samples **from your own data, with replacement**, compute the statistic each time, and take the middle 95% of the results.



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



Chapter 19 covers the bootstrap in detail.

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
