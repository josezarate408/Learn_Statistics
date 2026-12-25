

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

::: {.box .worked}
**Problem.** For each question, name the right t-test: (a) Do our students sleep less than the recommended 8 hours? (b) Did stigma drop from before to after the program, for the same students? (c) Do CRMHL and control students differ in willingness?

1. (a) One group vs a fixed number → **one-sample t-test**.
2. (b) Same people measured twice → **paired t-test**.
3. (c) Two separate groups → **independent-samples t-test**.

**Answer:** All three compute $t$ = (difference) ÷ (standard error of that difference).
:::

## The one-sample t-test

Sleep experts recommend about 9 hours a night for middle schoolers. Do our students get that much?

::: {.box .analogy}
It's like checking a bakery's claim that its loaves weigh 500 grams. You weigh a sample of loaves. If they average 470 g, is the bakery short-changing customers, or did you happen to pick light ones? The one-sample t-test compares your sample's mean with the claimed value.

**Remember:** one-sample t = your mean versus a fixed benchmark.
:::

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



::: {.box .code}
A one-sample t-test: is average sleep different from 9 hours? `mu = 9` sets the comparison value. The output gives t, df, the p-value, a 95% CI for the mean and the sample mean.
:::


Students average 7.91 hours, about an hour short, and the difference is many standard errors from zero ($t(599) \approx -22.5$). The 95% CI says the true average is between about 7.8 and 8.0 hours: confidently below 9.

::: {.box .worked}
**Problem.** Six students sleep 6.5, 7, 6, 7.5, 6, 7 hours. Do they sleep less than the recommended 8?

1. Mean $= 40/6 = 6.67$; SD = 0.61; SE $= 0.61/\sqrt{6} = 0.247$.
2. $t = (6.67 - 8)/0.247 = -5.39$ with $df = 5$.
3. p ≈ 0.003.



```{.r}
t.test(c(6.5, 7, 6, 7.5, 6, 7), mu = 8)
```



```{.output}

	One Sample t-test

data:  c(6.5, 7, 6, 7.5, 6, 7)
t = -5.3936, df = 5, p-value = 0.002958
alternative hypothesis: true mean is not equal to 8
95 percent confidence interval:
 6.031202 7.302132
sample estimates:
mean of x 
 6.666667 
```



**The code:**

Six values tested against 8.


**Answer:** They sleep about 1.3 hours less than recommended, t(5) = −5.39, p = .003, 95% CI 6.0 to 7.3 hours.
:::

### Why not a z-test?

Some textbooks teach a **z-test** first, dividing by $\sigma / \sqrt{n}$ and comparing with the normal curve. That's only correct if you **know** the population SD $\sigma$, which almost never happens with real data. As soon as you estimate the SD from your sample, the right reference is the t distribution, **at every sample size**. The old rule "use z when n > 30" comes from the days of printed tables; with software, there's no reason to switch. Use t.

::: {.box .analogy}
A z-test assumes you know exactly how much loaves vary in weight, as if the bakery handed you the true number. You almost never have that. You estimate the spread from your sample, and the t distribution adds the extra width that guesswork deserves.

**Remember:** estimated SD → t-test, at any sample size.
:::

::: {.box .worked}
**Problem.** For the same six students, compare the p-value using the normal distribution ($z$) with the $t$ distribution, both for a statistic of −2.2.



```{.r}
2 * pnorm(-2.2)
```



```{.output}
[1] 0.0278069
```



```{.r}
2 * pt(-2.2, df = 5)
```



```{.output}
[1] 0.0790939
```



**The code:**

`pnorm()` uses the normal curve, `pt(..., df = 5)` the t curve; doubling gives two tails.


**Answer:** z gives p = 0.028, but t gives p = 0.079. With only 6 students the SD is itself uncertain; t accounts for that, while z would be overconfident.
:::

## The paired t-test: the same people twice

When each person is measured twice (before and after), the two sets of scores are linked: a student who knew a lot in September probably still knows a lot in May. The paired t-test uses that link. It works on each person's **difference**:

::: {.box .analogy}
Think of weighing yourself before and after a vacation. What matters is **your** change, not how your weight compares with other people's. The paired t-test looks at each person's own before-to-after change, which removes the big differences between people.

**Remember:** paired = the same people measured twice; test each person's change.
:::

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



::: {.box .code}
Here's what each part does:

- `both` keeps students who have a post-test score.
- `paired = TRUE` tells R that the two columns come from the same students, so it tests each student's after − before difference.
:::


Mental health knowledge rose by about 1.45 points on average, $t(563) = 14.7$.

::: {.box .story}


**Meet Maria.** Before the program she answered 10 of the 20 knowledge questions correctly (about average). After it, she's predicted to answer about 1.4 more questions correctly: the average change across students.

**Why a paired test?** We compare each student **with herself**, before and after, not with other students. That removes the big differences between students (some just know more than others) and focuses on change.

**Picture it:** weighing yourself before and after a vacation. What matters is **your** change, not how your weight compares with someone else's.

**Why is the difference positive?** R computed after − before (the first column minus the second). Scores went up, so the difference is positive.

**In plain words:** on average, students answered about 1.4 more knowledge questions correctly after the program than before it.
:::



```{.r}
set.seed(3); s40 <- both[sample(nrow(both), 40), ]
d <- data.frame(id = rep(1:40, 2), time = factor(rep(c("Before", "After"), each = 40), levels = c("Before", "After")), score = c(s40$mhl_pre, s40$mhl_post))
library(patchwork, warn.conflicts = FALSE)
p1 <- ggplot(d, aes(time, score, group = id)) + geom_line(alpha = 0.4, colour = blue) + geom_point(colour = blue) + labs(x = NULL, y = "Knowledge (0–20)") + theme_minimal(base_size = 14)
p2 <- ggplot(data.frame(ch = s40$mhl_post - s40$mhl_pre), aes(ch)) + geom_histogram(binwidth = 1, fill = orange, colour = "white") + geom_vline(xintercept = 0, linetype = 2) + labs(x = "Change (after − before)", y = "Students") + theme_minimal(base_size = 14)
p1 + p2
```



![Left: knowledge scores before and after for 40 students; each line is one student. Right: each student's change. Pairing works because it compares each student with themselves.](figures/ch12-paired-1.png)



::: {.box .code}
Here's what each part does:

- Line 1 picks 40 random students so the plot isn't crowded.
- Line 2 reshapes them into a long table: one row per student per time point (`rep()` repeats IDs and labels).
- `library(patchwork)` lets you place two ggplots side by side with `p1 + p2`.
- `p1` joins each student's before and after scores with a line (`group = id`); `p2` is a histogram of each student's change.
:::


::: {.box .plain}
Pairing is powerful because each student is their own control. Big, stable differences **between** students (some always score high, some low) cancel out, leaving just the change.
:::

::: {.box .mistake}
A significant before-after change doesn't prove the program caused it. Students also mature, learn from other sources and get used to the survey (Chapter 2). That's why the CRMHL study has a comparison group: the causal question is answered by comparing **groups**, not by a before-after change in the program group alone.
:::

::: {.box .worked}
**Problem.** Five students' stigma before and after the program: before 3, 4, 3, 5, 4; after 2, 3, 3, 3, 3. Did stigma drop?

1. Differences (before − after): 1, 1, 0, 2, 1. Mean $= 1.0$.
2. SD of differences = 0.71; SE $= 0.71/\sqrt{5} = 0.316$.
3. $t = 1.0/0.316 = 3.16$, $df = 4$, p ≈ 0.034.



```{.r}
t.test(c(3, 4, 3, 5, 4), c(2, 3, 3, 3, 3), paired = TRUE)
```



```{.output}

	Paired t-test

data:  c(3, 4, 3, 5, 4) and c(2, 3, 3, 3, 3)
t = 3.1623, df = 4, p-value = 0.03411
alternative hypothesis: true mean difference is not equal to 0
95 percent confidence interval:
 0.122011 1.877989
sample estimates:
mean difference 
              1 
```



**The code:**

`paired = TRUE`: the 1st value in each vector is the same person, and so on.


**Answer:** Stigma dropped by 1 point on average, t(4) = 3.16, p = .034. Pairing works on the **differences**, removing each student's starting level.
:::

## The independent-samples t-test: two separate groups

To compare two different groups of people, divide the difference in means by its standard error. There are two versions.

::: {.box .analogy}
Two different classes take the same test. You compare their averages, but students in each class vary a lot, so you need to know whether the gap between classes is big compared with that variation. Welch's version doesn't assume the two classes vary by the same amount.

**Remember:** independent t = two different groups; use Welch unless you have a reason not to.
:::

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



::: {.box .code}
`outcome ~ group` compares the two groups. By default R runs **Welch's** t-test, which doesn't assume equal spreads.
:::


Students in CRMHL schools rated their willingness to seek help higher (about 5.1 vs 4.5 on a 1–7 scale). Here's the Student version for comparison:



```{.r}
t.test(help_intent ~ condition, data = survey, var.equal = TRUE)$statistic
```



```{.output}
        t 
-5.447034 
```



::: {.box .code}
`var.equal = TRUE` switches to Student's t-test; `$statistic` prints just the t value, for comparison.
:::


Nearly identical, because the two groups are similar in size and spread.

::: {.box .story}


**Meet Maria and Jay.** Maria is in a CRMHL school, Jay in a control school. The typical CRMHL student rates their willingness to seek help at 5.06 on the 1–7 scale; the typical control student at 4.47. CRMHL students are about 0.59 points **higher**: more willing.

**Why is R's *t* negative if CRMHL is higher?** R subtracted control − CRMHL (control is listed first). Control is lower, so the result is negative. The minus sign is about the order, not the direction of the finding; say the direction in words.

**Why would CRMHL students be more willing?** The program aims to lower stigma and teach students where to get help, so it makes sense that they'd be readier to ask.

**Careful:** these are averages. Plenty of control students are more willing than plenty of CRMHL students.

**In plain words:** students in CRMHL schools were, on average, about 0.59 points more willing to seek help than students in control schools.
:::



```{.r}
ggplot(subset(survey, !is.na(help_intent)), aes(condition, help_intent)) +
  geom_jitter(width = 0.2, height = 0.15, alpha = 0.25, colour = blue) + geom_boxplot(width = 0.3, fill = NA, outlier.shape = NA) +
  stat_summary(fun = mean, geom = "point", shape = 18, size = 6, colour = orange) + labs(x = NULL, y = "Would seek help (1–7)")
```



![Willingness to seek help in each condition: individual students (dots), box plots and group means (diamonds).](figures/ch12-groups-1.png)



::: {.box .code}
Here's what each part does:

- `subset(survey, !is.na(help_intent))` drops missing answers.
- `geom_jitter()` draws every student; `geom_boxplot(fill = NA, outlier.shape = NA)` adds a hollow box on top.
- `stat_summary(fun = mean, geom = "point", shape = 18)` calculates each group's mean and draws it as a diamond (shape 18).
:::


::: {.box .worked}
**Problem.** Willingness scores: CRMHL 5, 6, 7, 6 and control 3, 4, 5, 4. Test the difference.

1. Means: 6 and 4. Difference = 2.
2. Each group's variance $= 2/3 = 0.667$. Pooled variance = 0.667.
3. SE $= \sqrt{0.667 \times (1/4 + 1/4)} = \sqrt{0.333} = 0.577$.
4. $t = 2/0.577 = 3.46$, $df = 6$.



```{.r}
t.test(c(5, 6, 7, 6), c(3, 4, 5, 4))
```



```{.output}

	Welch Two Sample t-test

data:  c(5, 6, 7, 6) and c(3, 4, 5, 4)
t = 3.4641, df = 6, p-value = 0.0134
alternative hypothesis: true difference in means is not equal to 0
95 percent confidence interval:
 0.5872748 3.4127252
sample estimates:
mean of x mean of y 
        6         4 
```



**The code:**

Two vectors give a two-group (Welch) t-test.


**Answer:** t ≈ 3.46, p ≈ .013 (Welch's version, R's default, gives the same here because the variances are equal).
:::

## Effect size: Cohen's d

The t statistic grows with sample size, so it doesn't tell you how big the effect is. **Cohen's d** expresses the difference in standard deviation units:

::: {.box .analogy}
Cohen's d is like measuring a height difference in "head heights" instead of inches. Saying one group is "half a head taller" means something whether you're comparing kids or giraffes. d expresses the gap in SD units, so effects from different scales can be compared.

**Remember:** d = difference in means ÷ SD. About 0.2 is small, 0.5 medium and 0.8 large.
:::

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



::: {.box .code}
This builds your own function, `cohens_d()`, then uses it twice.

- `function(y, g) { ... }` defines a function with two inputs: scores `y` and groups `g`. Everything between the braces runs each time you call it.
- Line 2 tidies the inputs: `factor()` and `droplevels()` make clean groups, and `ok` drops students with missing scores.
- Line 3 gets each group's mean, SD and count with `tapply()`.
- Line 4 computes the pooled SD.
- Line 5 returns d = (mean₂ − mean₁) ÷ pooled SD.
- The last two lines call the function for two outcomes.
:::


The program raised help-seeking intention by about half a standard deviation and lowered stigma by about 0.6 SD. Cohen's rough labels are 0.2 small, 0.5 medium and 0.8 large, but always compare with similar programs: school-based prevention effects of 0.2 to 0.3 are common and can matter a lot at scale.

Two notes. In small samples, d slightly overestimates; **Hedges' g** applies a small correction. For paired data, people often report $d_z = \bar{d} / s_d$, which isn't directly comparable with a between-groups d, so say which one you used.

::: {.box .worked}
**Problem.** In the survey, CRMHL students' willingness averages 5.06 (SD 1.23) and control students' 4.47 (SD 1.29). Compute $d$.

1. Pooled SD ≈ $\sqrt{(1.23^2 + 1.29^2)/2} = \sqrt{(1.513 + 1.664)/2} = \sqrt{1.589} = 1.26$.
2. $d = (5.06 - 4.47)/1.26 = 0.59/1.26 = 0.47$.

**Answer:** d ≈ 0.47, a medium effect: the average CRMHL student scores about half an SD higher.
:::

## Checking assumptions

t-tests assume:

::: {.box .analogy}
Assumptions are like the conditions on a warranty: "valid if used indoors, not dropped." The t-test's guarantee (correct p-values) holds when the observations are independent and the data aren't wildly skewed in small samples. Break the conditions and the guarantee may not hold.

**Remember:** check independence first, then shape (especially in small samples).
:::

1. **Independence.** The most important assumption and the one no test can check for you. Students in the same school or class are not independent; Chapter 20 shows how to handle that.
2. **Roughly normal sampling distribution of the mean.** Not that the raw data are perfectly normal! For moderate or large samples, the central limit theorem takes care of this (Chapter 9). With small samples, look at the data for strong skew or outliers.
3. **Equal variances** (Student's test only). Welch's test doesn't need it, which is another reason to use Welch.

::: {.box .worked}
**Problem.** Group SDs are 1.2 and 3.1, with 20 and 60 students. Which t-test should you use?

1. Ratio of SDs: $3.1/1.2 = 2.6$, well over 2, so the variances clearly differ.
2. The groups also differ in size, which makes Student's t especially misleading.
3. Use **Welch's t-test** (R's default `t.test()`), which doesn't assume equal variances.

**Answer:** Welch's t-test. It's a safe default in almost every case.
:::

### Looking at shape

Two numbers summarize shape. **Skewness** is 0 for symmetric data, positive for a long right tail. **Excess kurtosis** is 0 for a normal curve, positive for heavy tails. But plots tell you more. The most useful is the **Q-Q plot**: if the points follow the line, the data are close to normal.



```{.r}
par(mfrow = c(1, 2), mar = c(4, 4, 2, 1))
qqnorm(survey$stigma_post, main = "Stigma (after)"); qqline(survey$stigma_post, col = "red")
qqnorm(survey$counselor_visits, main = "Counselor visits"); qqline(survey$counselor_visits, col = "red")
```



![Q-Q plots of post-program stigma (left: close to the line) and counselor visits (right: strongly curved, right-skewed).](figures/ch12-qq-1.png)



::: {.box .code}
Two Q-Q plots side by side (`par(mfrow = c(1, 2))`). `qqnorm()` plots the points and `qqline()` adds the line that normal data would follow.
:::


::: {.box .worked}
**Problem.** A Q-Q plot of control students' willingness bends away from the line at both ends, but there are 280 students. Is that a problem for the t-test?

1. Willingness is capped at 1 and 7, so the tails are short; that's the bend.
2. With 280 students, the central limit theorem makes the **mean** close to normal anyway.

**Answer:** Not a problem. Shape matters most with small groups (say under 15–20) or strong skew.
:::

### Normality tests: use with caution

The **Shapiro–Wilk test** tests whether data come from a normal distribution:

::: {.box .analogy}
A normality test is like a metal detector that gets more sensitive the more people walk through. With big samples it beeps at tiny harmless differences; with small samples it misses real problems. That's backwards from what you need, so look at plots instead.

**Remember:** judge normality with plots, not just a test's p-value.
:::



```{.r}
shapiro.test(survey$stigma_post[survey$condition == "CRMHL"])
```



```{.output}

	Shapiro-Wilk normality test

data:  survey$stigma_post[survey$condition == "CRMHL"]
W = 0.97963, p-value = 0.0004582
```



::: {.box .code}
`shapiro.test()` tests normality. The square brackets keep only the CRMHL students' scores. A small p-value means "not normal."
:::


It says "not normal" (p < .01), even though the Q-Q plot looks fine. Why? Stigma is an average of four 1–5 items, so it only takes a few distinct values, and with 280 students the test detects those small steps. That's the problem with normality tests: with **small** samples (where normality matters most) they miss real problems, and with **large** samples (where it matters least, thanks to the CLT) they flag trivial ones.

::: {.box .remember}
Look at plots, think about your sample size, and choose your test **in advance**. Don't use the two-step routine "run a normality test, then pick t or Wilcoxon"; it distorts your error rates.
:::

::: {.box .worked}
**Problem.** Run Shapiro–Wilk on 10 and on 5,000 values from a very slightly skewed distribution.



```{.r}
set.seed(12)
shapiro.test(rgamma(10, shape = 20))$p.value
```



```{.output}
[1] 0.8287842
```



```{.r}
shapiro.test(rgamma(5000, shape = 20))$p.value
```



```{.output}
[1] 1.475852e-19
```



**The code:**

`rgamma(n, shape = 20)` makes slightly skewed random values; the test is run on 10 and then on 5,000 of them.


**Answer:** With 10 values the test usually can't detect anything; with 5,000 it flags a tiny, harmless skew. Use plots and judgment, not just the p-value.
:::

## When assumptions fail: rank-based tests

For small samples with strong skew or outliers, **rank-based** (nonparametric) tests are a sturdy alternative. They replace each value with its rank (1st, 2nd, 3rd...), so extreme values can't dominate.

::: {.box .analogy}
Rank tests are like judging a race by finishing places instead of times. One runner who takes three hours can't distort the comparison: they're simply last.

**Remember:** rank-based tests swap values for ranks, so outliers lose their pull.
:::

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



::: {.box .code}
Here's what each part does:

- `wilcox.test(y ~ group)` is the rank-based (Mann–Whitney) version of the two-group t-test.
- With two columns and `paired = TRUE` it becomes the Wilcoxon signed-rank test, the rank-based paired test.
:::


No evidence that the program changed the number of counselor visits within the school year.

::: {.box .plain}
A rank test asks: "If I picked one student at random from each group, how often would the program student be higher?" If the groups are the same, that happens about half the time.
:::

::: {.box .worked}
**Problem.** Visits: group A 1, 2, 3, 4, 10 and group B 5, 6, 7, 8, 9. The 10 is an outlier. Use the Wilcoxon rank-sum (Mann–Whitney) test.

1. Rank all 10 values: A gets ranks 1, 2, 3, 4, 10; B gets 5, 6, 7, 8, 9.
2. Rank sum for A $= 1 + 2 + 3 + 4 + 10 = 20$. R reports $W = 20 - 5 \times 6/2 = 5$.
3. The outlier only counts as "rank 10," not as a value of 10.



```{.r}
wilcox.test(c(1, 2, 3, 4, 10), c(5, 6, 7, 8, 9))
```



```{.output}

	Wilcoxon rank sum exact test

data:  c(1, 2, 3, 4, 10) and c(5, 6, 7, 8, 9)
W = 5, p-value = 0.1508
alternative hypothesis: true location shift is not equal to 0
```



**The code:**

The rank test on two small groups.


**Answer:** W = 5, p = 0.15: no clear difference with groups this small.
:::

## Reading the output and writing it in APA 7





The general layout of a test printout is in Chapter 10. Here are the three *t*-test outputs you'll meet, and how each becomes an APA sentence.

### Independent-samples *t* test



```{.r}
t.test(help_intent ~ condition, data = d12)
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



| What R prints | What it means | In APA |
|---|---|---|
| `Welch Two Sample t-test` | Welch's version (doesn't assume equal SDs), R's default | "Welch's *t*" |
| `t = -5.45` | Signal ÷ noise. Negative because R subtracts CRMHL **from** control (control is listed first) | *t* = 5.45 with the direction in words |
| `df = 532.87` | Welch's adjusted df (has decimals) | *t*(532.87) |
| `p-value = 7.648e-08` | 0.00000007648 | *p* < .001 |
| `95 percent confidence interval: -0.81 -0.38` | CI for control − CRMHL | Flip the signs if you describe CRMHL − control: [0.38, 0.81] |
| `mean in group control 4.47 … CRMHL 5.06` | Group means | *M* for each group |

R doesn't print the SDs or Cohen's *d*. Get them yourself (the SDs with `tapply()`, *d* as shown earlier in this chapter).

::: {.box .apa}
Students in CRMHL schools reported greater willingness to seek help (*M* = 5.06, *SD* = 1.23) than students in control schools (*M* = 4.47, *SD* = 1.29), Welch's *t*(532.87) = 5.45, *p* < .001, *d* = 0.47, 95% CI for the difference [0.38, 0.81].
:::

### Paired *t* test



```{.r}
t.test(pp$mhl_post, pp$mhl_pre, paired = TRUE)
```



```{.output}

	Paired t-test

data:  pp$mhl_post and pp$mhl_pre
t = 14.741, df = 563, p-value < 2.2e-16
alternative hypothesis: true mean difference is not equal to 0
95 percent confidence interval:
 1.252491 1.637580
sample estimates:
mean difference 
       1.445035 
```



The printout has one estimate, the **mean difference** (after − before), because a paired test works on each student's change. The df is *n* − 1. The effect size for paired data is often written *d*~z~: the mean difference ÷ the SD of the differences.

::: {.box .apa}
Mental health literacy scores rose from before the program (*M* = 9.83, *SD* = 2.93) to after it (*M* = 11.28, *SD* = 3.67), a mean increase of 1.45 points, 95% CI [1.25, 1.64], paired *t*(563) = 14.74, *p* < .001, *d*~z~ = 0.62.
:::

### Rank-based test: Wilcoxon–Mann–Whitney



```{.r}
wilcox.test(counselor_visits ~ condition, data = d12)
```



```{.output}

	Wilcoxon rank sum test with continuity correction

data:  counselor_visits by condition
W = 43970, p-value = 0.595
alternative hypothesis: true location shift is not equal to 0
```



The statistic is *W* (some software calls the same test *U*). Report **medians**, because the test compares ranks. When most values are 0, as here, adding the means helps readers see the shape:

::: {.box .apa}
Counselor visits did not differ significantly between control (*Mdn* = 0, *M* = 1.28) and CRMHL schools (*Mdn* = 0, *M* = 1.45), Wilcoxon rank-sum *W* = 43,970, *p* = .595.
:::

::: {.box .papers}
The Guide Cymru trial reported its *t* tests in nearly the same pattern: "*t*(755) = 8.22, *p* < 0.001, *g* = 0.32, 95% CI [0.24,0.40]" (Simkiss et al., 2023). Two small differences from APA 7: APA drops the leading zero on *p* (*p* < .001), and puts a space after the comma inside the brackets. Hedges' *g* is a version of *d* corrected for small samples; it is reported the same way.
:::

### What the numbers mean in plain words

::: {.box .meaning}
Here's each number from the three tests, decoded:

| Number | Plain-English meaning |
|---|---|
| Difference = 0.59 points (independent *t*) | On the 1–7 scale, CRMHL students were on average 0.59 points **more** willing to seek help than control students. |
| R's CI [−0.81, −0.38] is negative | Not a contradiction: R subtracted CRMHL **from** control (control − CRMHL), so CRMHL being higher shows up as a minus. Flip the signs when you describe CRMHL − control: [0.38, 0.81]. |
| *d* = 0.47 | The gap is about half an SD. The average CRMHL student was more willing than about 68% of control students. |
| Paired: mean difference = 1.45 | Students' mental health literacy rose by 1.45 points on average from before to after. Positive because R computed after − before (the first column minus the second). |
| *d*~z~ = 0.62 | The typical student's change was 0.62 times the spread of changes, a sizeable and consistent improvement. |
| Wilcoxon *p* = .595 | No clear difference in counselor visits; students in the two conditions had similar ranks. |
:::

::: {.box .analogy}
The sign of *t* and of the CI is like reading a thermometer in a doorway: "5 degrees warmer inside" and "−5 degrees going outside" describe the same gap. R picks one direction (the first group minus the second), so always check the order before you read the sign.

**Remember:** the sign depends on which group R subtracts from which; say the direction in words.
:::

::: {.box .readmore}
Two free articles:

- [T. K. Kim (2015)](https://doi.org/10.4097/kjae.2015.68.6.540) explains where the *t* statistic comes from (the *t* distribution, used when the population SD is unknown), when to use the independent versus the paired test, and its assumptions.
- [Lakens (2013)](https://doi.org/10.3389/fpsyg.2013.00863) is a practical guide to calculating and reporting effect sizes such as Cohen's *d* for *t* tests, for designs with separate groups and with repeated measures.

**Use them to read:** the `t`, `df` and `p-value` line, and to add the effect size R doesn't print.
:::

### Practice

::: {.box .worked}
**Problem.** Write the results sentence for the paired example above (before mean 3.8, after mean 2.8, t(4) = 3.16, p = .034, 95% CI 0.12 to 1.88).

1. Say what was compared and the direction.
2. Give the means, test, df, p and the CI of the difference.

**Answer:** "Stigma was lower after the program (*M* = 2.80) than before (*M* = 3.80), a mean decrease of 1.00 point, 95% CI [0.12, 1.88], paired *t*(4) = 3.16, *p* = .034." Every symbol is italic, the means keep two decimals, and the CI is in brackets.
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

Simkiss, N. J., Gray, N. S., Kemp, A. H., Dunne, C., & Snowden, R. J. (2023). A randomised controlled trial evaluating the Guide Cymru mental health literacy intervention programme in year 9 (age 13–14) school pupils in Wales. *BMC Public Health, 23*, Article 1062. https://doi.org/10.1186/s12889-023-15922-2

Kim, T. K. (2015). T test as a parametric statistic. *Korean Journal of Anesthesiology, 68*(6), 540–546. https://doi.org/10.4097/kjae.2015.68.6.540

Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology, 4*, Article 863. https://doi.org/10.3389/fpsyg.2013.00863

## Summary

- Every t-test is **difference / standard error**.
- **One-sample**: a mean vs a fixed value. **Paired**: the same people twice (test the differences). **Independent**: two separate groups.
- Use **t**, not z, whenever the SD comes from your sample, at any sample size.
- **Welch's t-test** (R's default) doesn't assume equal variances; prefer it over Student's.
- Report **Cohen's d** (difference in SD units) and a confidence interval, not just p.
- Assumptions: **independence** (most important), a roughly normal sampling distribution (CLT helps), and equal variances for Student's test only.
- Check shape with **Q-Q plots**; normality tests miss problems in small samples and flag trivia in large ones.
- **Wilcoxon** rank tests are sturdy alternatives for small, skewed or outlier-heavy data.
