

"Is the average different?" is the most common question in research. Do students sleep less than the recommended 9 hours? Did knowledge go up from the start to the end of the year? Do program students report less stigma than comparison students? All three are answered by members of one family: the **t-tests**. This chapter covers all three versions, the effect sizes that should go with them, their assumptions, and what to do when the assumptions fail.

## The shared idea

Every t-test is signal divided by noise (Chapter 10):

$$t = \frac{\text{difference}}{\text{standard error of the difference}}$$

The three versions differ only in **what** difference you're looking at and **how** its standard error is calculated.

| Question | Test | R |
|---|---|---|
| Is one group's mean different from a fixed number? | One-sample t-test | `t.test(x, mu = 9)` |
| Did the **same people** change between two measurements? | Paired t-test | `t.test(after, before, paired = TRUE)` |
| Do **two separate groups** differ? | Independent-samples (Welch) t-test | `t.test(y ~ group)` |

## The one-sample t-test

Sleep experts recommend about 9 hours a night for middle schoolers. Do our students get that much?

$$t = \frac{\bar{x} - \mu_0}{s / \sqrt{n}}, \qquad df = n - 1$$



```{.r}
t.test(survey$sleep_hrs, mu = 9)
```



```{.output}

	One Sample t-test

data:  survey$sleep_hrs
t = -22.447, df = 599, p-value < 2.2e-16
alternative hypothesis: true mean is not equal to 9
95 percent confidence interval:
 7.818802 8.008865
sample estimates:
mean of x 
 7.913833 
```



Students average 7.91 hours, about an hour short, and the difference is many standard errors from zero ($t(599) \approx -22.5$). The 95% CI says the true average is between about 7.8 and 8.0 hours: confidently below 9.

### Why not a z-test?

Some textbooks teach a **z-test** first, dividing by $\sigma / \sqrt{n}$ and comparing with the normal curve. That's only correct if you **know** the population SD $\sigma$, which almost never happens with real data. As soon as you estimate the SD from your sample, the right reference is the t distribution, **at every sample size**. The old rule "use z when n > 30" comes from the days of printed tables; with software, there's no reason to switch. Use t.

## The paired t-test: the same people twice

When each person is measured twice (before and after), the two sets of scores are linked: a student who knew a lot in September probably still knows a lot in May. The paired t-test uses that link. It works on each person's **difference**:

$$d_i = \text{after}_i - \text{before}_i, \qquad t = \frac{\bar{d}}{s_d / \sqrt{n}}, \qquad df = n - 1$$

It's simply a one-sample t-test asking whether the average difference is zero.



```{.r}
both <- survey[!is.na(survey$mhl_post), ]
t.test(both$mhl_post, both$mhl_pre, paired = TRUE)
```



```{.output}

	Paired t-test

data:  both$mhl_post and both$mhl_pre
t = 14.741, df = 563, p-value < 2.2e-16
alternative hypothesis: true mean difference is not equal to 0
95 percent confidence interval:
 1.252491 1.637580
sample estimates:
mean difference 
       1.445035 
```



Mental health knowledge rose by about 1.45 points on average, $t(563) = 14.7$.



```{.r}
set.seed(3); s40 <- both[sample(nrow(both), 40), ]
d <- data.frame(id = rep(1:40, 2), time = factor(rep(c("Before", "After"), each = 40), levels = c("Before", "After")), score = c(s40$mhl_pre, s40$mhl_post))
library(patchwork, warn.conflicts = FALSE)
p1 <- ggplot(d, aes(time, score, group = id)) + geom_line(alpha = 0.4, colour = blue) + geom_point(colour = blue) + labs(x = NULL, y = "Knowledge (0–20)") + theme_minimal(base_size = 14)
p2 <- ggplot(data.frame(ch = s40$mhl_post - s40$mhl_pre), aes(ch)) + geom_histogram(binwidth = 1, fill = orange, colour = "white") + geom_vline(xintercept = 0, linetype = 2) + labs(x = "Change (after − before)", y = "Students") + theme_minimal(base_size = 14)
p1 + p2
```



![Left: knowledge scores before and after for 40 students; each line is one student. Right: each student's change. Pairing works because it compares each student with themselves.](figures/ch12-paired-1.png)



::: {.box .plain}
Pairing is powerful because each student is their own control. Big, stable differences **between** students (some always score high, some low) cancel out, leaving just the change.
:::

::: {.box .mistake}
A significant before-after change doesn't prove the program caused it. Students also mature, learn from other sources and get used to the survey (Chapter 2). That's why the CRMHL study has a comparison group: the causal question is answered by comparing **groups**, not by a before-after change in the program group alone.
:::

## The independent-samples t-test: two separate groups

To compare two different groups of people, divide the difference in means by its standard error. There are two versions.

**Student's t-test** assumes both groups have the same population variance and pools them:

$$s_p = \sqrt{\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}}, \qquad t = \frac{\bar{x}_1 - \bar{x}_2}{s_p\sqrt{\frac{1}{n_1} + \frac{1}{n_2}}}$$

**Welch's t-test** drops that assumption and uses each group's own variance:

$$t = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}}$$

When the groups have similar spreads and sizes, the two give nearly identical answers. When they don't, Student's test can be badly wrong while Welch's stays accurate. That's why **Welch's test is R's default** and the recommended choice.



```{.r}
t.test(help_intent ~ condition, data = survey)
```



```{.output}

	Welch Two Sample t-test

data:  help_intent by condition
t = -5.4515, df = 532.87, p-value = 7.648e-08
alternative hypothesis: true difference in means between group control and group CRMHL is not equal to 0
95 percent confidence interval:
 -0.8081126 -0.3799885
sample estimates:
mean in group control   mean in group CRMHL 
             4.470588              5.064639 
```



Students in CRMHL schools rated their willingness to seek help higher (about 5.1 vs 4.5 on a 1–7 scale). Here's the Student version for comparison:



```{.r}
t.test(help_intent ~ condition, data = survey, var.equal = TRUE)$statistic
```



```{.output}
        t 
-5.447034 
```



Nearly identical, because the two groups are similar in size and spread.



```{.r}
ggplot(subset(survey, !is.na(help_intent)), aes(condition, help_intent)) +
  geom_jitter(width = 0.2, height = 0.15, alpha = 0.25, colour = blue) + geom_boxplot(width = 0.3, fill = NA, outlier.shape = NA) +
  stat_summary(fun = mean, geom = "point", shape = 18, size = 6, colour = orange) + labs(x = NULL, y = "Would seek help (1–7)")
```



![Willingness to seek help in each condition: individual students (dots), box plots and group means (diamonds).](figures/ch12-groups-1.png)



## Effect size: Cohen's d

The t statistic grows with sample size, so it doesn't tell you how big the effect is. **Cohen's d** expresses the difference in standard deviation units:

$$d = \frac{\bar{x}_1 - \bar{x}_2}{s_p}$$



```{.r}
cohens_d <- function(y, g) {
  g <- droplevels(factor(g)); ok <- !is.na(y); y <- y[ok]; g <- g[ok]
  m <- tapply(y, g, mean); s <- tapply(y, g, sd); n <- tapply(y, g, length)
  sp <- sqrt(sum((n - 1) * s^2) / (sum(n) - 2))
  unname((m[2] - m[1]) / sp)
}
cohens_d(survey$help_intent, survey$condition)
```



```{.output}
[1] 0.4710583
```



```{.r}
cohens_d(survey$stigma_post, survey$condition)
```



```{.output}
[1] -0.6096411
```



The program raised help-seeking intention by about half a standard deviation and lowered stigma by about 0.6 SD. Cohen's rough labels are 0.2 small, 0.5 medium and 0.8 large, but always compare with similar programs: school-based prevention effects of 0.2 to 0.3 are common and can matter a lot at scale.

Two notes. In small samples, d slightly overestimates; **Hedges' g** applies a small correction. For paired data, people often report $d_z = \bar{d} / s_d$, which isn't directly comparable with a between-groups d, so say which one you used.

## Checking assumptions

t-tests assume:

1. **Independence.** The most important assumption and the one no test can check for you. Students in the same school or class are not independent; Chapter 20 shows how to handle that.
2. **Roughly normal sampling distribution of the mean.** Not that the raw data are perfectly normal! For moderate or large samples, the central limit theorem takes care of this (Chapter 9). With small samples, look at the data for strong skew or outliers.
3. **Equal variances** (Student's test only). Welch's test doesn't need it, which is another reason to use Welch.

### Looking at shape

Two numbers summarize shape. **Skewness** is 0 for symmetric data, positive for a long right tail. **Excess kurtosis** is 0 for a normal curve, positive for heavy tails. But plots tell you more. The most useful is the **Q-Q plot**: if the points follow the line, the data are close to normal.



```{.r}
par(mfrow = c(1, 2), mar = c(4, 4, 2, 1))
qqnorm(survey$stigma_post, main = "Stigma (after)"); qqline(survey$stigma_post, col = "red")
qqnorm(survey$counselor_visits, main = "Counselor visits"); qqline(survey$counselor_visits, col = "red")
```



![Q-Q plots of post-program stigma (left: close to the line) and counselor visits (right: strongly curved, right-skewed).](figures/ch12-qq-1.png)



### Normality tests: use with caution

The **Shapiro–Wilk test** tests whether data come from a normal distribution:



```{.r}
shapiro.test(survey$stigma_post[survey$condition == "CRMHL"])
```



```{.output}

	Shapiro-Wilk normality test

data:  survey$stigma_post[survey$condition == "CRMHL"]
W = 0.97963, p-value = 0.0004582
```



It says "not normal" (p < .01), even though the Q-Q plot looks fine. Why? Stigma is an average of four 1–5 items, so it only takes a few distinct values, and with 280 students the test detects those small steps. That's the problem with normality tests: with **small** samples (where normality matters most) they miss real problems, and with **large** samples (where it matters least, thanks to the CLT) they flag trivial ones.

::: {.box .remember}
Look at plots, think about your sample size, and choose your test **in advance**. Don't use the two-step routine "run a normality test, then pick t or Wilcoxon"; it distorts your error rates.
:::

## When assumptions fail: rank-based tests

For small samples with strong skew or outliers, **rank-based** (nonparametric) tests are a sturdy alternative. They replace each value with its rank (1st, 2nd, 3rd...), so extreme values can't dominate.

- **Wilcoxon rank-sum test** (also called Mann–Whitney): two independent groups. It asks whether values in one group tend to be larger than in the other.
- **Wilcoxon signed-rank test**: paired data or one sample.

Counselor visits are strongly skewed, a good case for ranks:



```{.r}
wilcox.test(counselor_visits ~ condition, data = survey)
```



```{.output}

	Wilcoxon rank sum test with continuity correction

data:  counselor_visits by condition
W = 43970, p-value = 0.595
alternative hypothesis: true location shift is not equal to 0
```



```{.r}
wilcox.test(both$mhl_post, both$mhl_pre, paired = TRUE)$p.value
```



```{.output}
[1] 1.544253e-36
```



No evidence that the program changed the number of counselor visits within the school year.

::: {.box .plain}
A rank test asks: "If I picked one student at random from each group, how often would the program student be higher?" If the groups are the same, that happens about half the time.
:::

## Reporting a t-test

A complete report includes the means and SDs, the test, the effect size and the confidence interval:

> Students in CRMHL schools reported greater willingness to seek help (M = 5.06, SD = 1.23) than students in control schools (M = 4.47, SD = 1.29), Welch's *t*(533) = 5.45, *p* < .001, *d* = 0.47, 95% CI for the difference [0.38, 0.81].



```{.r}
tapply(survey$help_intent, survey$condition, function(x) round(c(M = mean(x, na.rm = TRUE), SD = sd(x, na.rm = TRUE)), 2))
```



```{.output}
$control
   M   SD 
4.47 1.29 

$CRMHL
   M   SD 
5.06 1.23 
```



## Summary

- Every t-test is **difference / standard error**.
- **One-sample**: a mean vs a fixed value. **Paired**: the same people twice (test the differences). **Independent**: two separate groups.
- Use **t**, not z, whenever the SD comes from your sample, at any sample size.
- **Welch's t-test** (R's default) doesn't assume equal variances; prefer it over Student's.
- Report **Cohen's d** (difference in SD units) and a confidence interval, not just p.
- Assumptions: **independence** (most important), a roughly normal sampling distribution (CLT helps), and equal variances for Student's test only.
- Check shape with **Q-Q plots**; normality tests miss problems in small samples and flag trivia in large ones.
- **Wilcoxon** rank tests are sturdy alternatives for small, skewed or outlier-heavy data.
