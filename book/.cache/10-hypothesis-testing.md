

At the end of the year, students in schools that got the mental health program reported stigma scores about 0.42 points lower than students in comparison schools. Is that a real effect of the program? Or could ordinary chance produce a gap that big even if the program did nothing? Any two groups of students will differ a little, after all.

**Hypothesis testing** is the most widely used way of answering that question. Its key number, the **p-value**, appears in nearly every research paper. It is also the most misunderstood number in science, so this chapter goes slowly and shows you exactly what it does and doesn't mean.

## The logic: proof by surprise

Hypothesis testing works like a courtroom. The defendant is presumed innocent, and the prosecution has to show the evidence would be very surprising if they were innocent.

1. **Assume nothing is going on.** This is the **null hypothesis**, written $H_0$: the program has no effect, so the two groups' true average stigma is the same, $\mu_{\text{CRMHL}} = \mu_{\text{control}}$.
2. State what you suspect instead, the **alternative hypothesis** $H_1$: the averages differ, $\mu_{\text{CRMHL}} \neq \mu_{\text{control}}$.
3. Measure how far your data are from what $H_0$ predicts, using a **test statistic**.
4. Ask: **if $H_0$ were true, how often would chance alone produce data at least this extreme?** That probability is the **p-value**.
5. If the p-value is small, the data would be surprising in a no-effect world, so you have evidence against $H_0$.

::: {.box .analogy}
"Innocent until proven guilty." The null hypothesis is the presumption of innocence. A small p-value is like evidence that would be very hard to explain if the defendant were innocent. A large p-value doesn't prove innocence; it means the evidence isn't strong enough to convict.
:::

::: {.box .worked}
**Problem.** A friend claims a coin is fair. You flip it 10 times and get 9 heads. Walk through the logic of a hypothesis test.

1. **Null hypothesis** $H_0$: the coin is fair ($p = 0.5$).
2. If $H_0$ were true, how surprising is 9 or more heads (or 9 or more tails)? $P = 2 \times (10 + 1)/1024 = 22/1024 = 0.021$.
3. That's rare under $H_0$, so it counts as evidence **against** it.



```{.r}
binom.test(9, 10, p = 0.5)$p.value
```



```{.output}
[1] 0.02148438
```



**The code:**

`binom.test(9, 10, p = 0.5)` asks how surprising 9 out of 10 is if the true chance is 0.5; `$p.value` shows just the p-value.


**Answer:** p ≈ 0.021. We don't prove the coin is unfair; we say results this extreme would be surprising if it were fair.
:::

## The test statistic: signal over noise

Most test statistics have the same shape:

::: {.box .analogy}
Think of trying to hear a friend at a loud concert. What matters isn't how loud your friend is, but how loud they are **compared with the crowd**. A test statistic is your friend's voice (the difference you found) divided by the crowd noise (the standard error).

**Remember:** test statistic = signal ÷ noise. Big ratio, clear message.
:::

$$\text{test statistic} = \frac{\text{what you found} - \text{what } H_0 \text{ predicts}}{\text{standard error}} = \frac{\text{signal}}{\text{noise}}$$

The difference between the groups is the **signal**; the standard error (Chapter 9) is the **noise**, how much the difference would bounce around by chance. A difference of 0.42 points means nothing on its own. Is it big relative to the noise?



```{.r}
m <- tapply(survey$stigma_post, survey$condition, mean, na.rm = TRUE)
s <- tapply(survey$stigma_post, survey$condition, sd, na.rm = TRUE)
n <- tapply(!is.na(survey$stigma_post), survey$condition, sum)
diff <- m["CRMHL"] - m["control"]
se <- sqrt(s["CRMHL"]^2 / n["CRMHL"] + s["control"]^2 / n["control"])
c(difference = unname(diff), SE = unname(se), t = unname(diff / se))
```



```{.output}
 difference          SE           t 
-0.42218289  0.05831982 -7.23909801 
```



::: {.box .code}
Here's what each part does:

- `tapply(x, group, mean, na.rm = TRUE)` averages `x` separately for each group, so `m` holds two means: control and CRMHL. The next line does the same for SDs (`s`).
- `n` counts students with a score in each group: `!is.na()` is TRUE for answered, and `sum` counts the TRUEs.
- `m["CRMHL"]` picks one group's value by name. `diff` is the difference in means (the signal).
- `se` is the standard error of that difference, √(s₁²/n₁ + s₂²/n₂) (the noise).
- The last line prints the difference, the SE and t = signal ÷ noise. `unname()` drops the leftover "CRMHL" labels so the output is tidy.
:::


The difference is more than **seven standard errors** away from zero. That's a strong signal.

::: {.box .worked}
**Problem.** Two study methods: method A scores 7, 8, 6, 9, 8 (mean 7.6) and method B scores 5, 6, 5, 7, 6 (mean 5.8). Compute the signal, the noise and their ratio.

1. **Signal**: difference in means $= 7.6 - 5.8 = 1.8$.
2. **Noise**: variances are 1.3 (A) and 0.7 (B). Pooled variance $= (1.3 + 0.7)/2 = 1.0$. SE of the difference $= \sqrt{1.0 \times (1/5 + 1/5)} = \sqrt{0.4} = 0.632$.
3. **Ratio**: $t = 1.8/0.632 = 2.85$.

**Answer:** $t = 2.85$: the difference is almost 3 times bigger than the noise we'd expect.
:::

## Where the p-value comes from: shuffling

To turn the test statistic into a p-value, we need to know what differences chance alone produces when $H_0$ is true. The most intuitive way to find out is a **permutation test**.

::: {.box .analogy}
It's like checking whether a coin is loaded by watching what a fair coin does. Shuffling the group labels shows the differences you'd see if the program did nothing at all. If your real difference sits far out beyond almost all the shuffled ones, chance is a poor explanation.

**Remember:** the p-value asks how often pure chance would beat your result.
:::

If the program truly did nothing, then the "CRMHL" and "control" labels are meaningless: every student would have had the same score whichever group they were in. So let's **shuffle the labels at random**, recompute the difference, and repeat thousands of times. The shuffled differences show what chance alone looks like.



```{.r}
d <- survey[!is.na(survey$stigma_post), ]
obs <- diff(tapply(d$stigma_post, d$condition, mean))
set.seed(1)
shuffled <- replicate(5000, diff(tapply(d$stigma_post, sample(d$condition), mean)))
ggplot(data.frame(shuffled), aes(shuffled)) + geom_histogram(bins = 40, fill = grey, colour = "white") +
  geom_vline(xintercept = obs, colour = orange, linewidth = 1.4) +
  labs(x = "Difference in mean stigma (CRMHL − control)", y = "Number of shuffles")
```



![5,000 differences after shuffling the condition labels (what chance alone produces). The real difference (orange line) is far outside anything shuffling produced.](figures/ch10-perm-1.png)



```{.r}
mean(abs(shuffled) >= abs(obs))   # share of shuffles at least as extreme
```



```{.output}
[1] 0
```



::: {.box .code}
Here's what each part does:

- `d` keeps only students with a post-test score.
- `obs` is the real difference: `tapply()` gives each group's mean and `diff()` subtracts them.
- `sample(d$condition)` shuffles the group labels at random. Recomputing the difference with shuffled labels, 5,000 times (`replicate`), shows what chance alone produces.
- The histogram shows the shuffled differences, with the real one as an orange line.
- The last line is the p-value: the share of shuffles at least as far from 0 as the real difference (`abs()` ignores the sign).
:::


Not one of the 5,000 shuffles came close to the real difference, so the p-value is less than 1 in 5,000. If the program did nothing, a gap this large would almost never happen by chance.

::: {.box .worked}
**Problem.** Using the same scores, shuffle the "A"/"B" labels 10,000 times. How often is the shuffled difference at least as big as 1.8?



```{.r}
sc <- c(7, 8, 6, 9, 8, 5, 6, 5, 7, 6); grp <- rep(c("A", "B"), each = 5)
set.seed(10)
sh <- replicate(10000, { g <- sample(grp); mean(sc[g == "A"]) - mean(sc[g == "B"]) })
mean(abs(sh) >= 1.8)
```



```{.output}
[1] 0.008
```



**The code:**

Each repetition shuffles the labels (`sample(grp)`) and recomputes mean A − mean B. The last line is the share at least as extreme as 1.8.


**Answer:** Fewer than 1 in 100 shuffles (p ≈ 0.008). If method didn't matter, a gap of 1.8 would be very unusual.
:::

### The usual way: the t-test

Statisticians worked out mathematically what that shuffled distribution looks like: under $H_0$ (and some assumptions), the test statistic follows a **t distribution** (Chapter 9). The p-value is the area in the tails beyond your result. `t.test()` does it all:



```{.r}
t.test(stigma_post ~ condition, data = survey)
```



```{.output}

	Welch Two Sample t-test

data:  stigma_post by condition
t = 7.2391, df = 561.99, p-value = 1.492e-12
alternative hypothesis: true difference in means between group control and group CRMHL is not equal to 0
95 percent confidence interval:
 0.3076314 0.5367343
sample estimates:
mean in group control   mean in group CRMHL 
             2.863879              2.441696 
```



::: {.box .code}
`t.test(outcome ~ group, data = ...)` compares the outcome between the two groups. Read `~` as "by": stigma by condition. The output shows t, the degrees of freedom, the p-value, a 95% CI for the difference and each group's mean.
:::


Read the output: $t = 7.24$ (R puts control first, so its sign is positive here), $df \approx 562$, and the p-value is tiny ($1.5 \times 10^{-12}$). The 95% confidence interval for the difference runs from about 0.31 to 0.54 points. In a paper you'd write: *t*(562) = 7.24, *p* < .001.

::: {.box .story}


**Meet Maria and Jay.** Maria's school got the CRMHL program; Jay's school is a control school. The typical CRMHL student's stigma score is 2.44 and the typical control student's is 2.86: the CRMHL group is 0.42 points **lower** on the 1–5 scale.

**Why is the CRMHL group lower?** The program teaches students about mental health, which is meant to reduce negative beliefs. Because schools were **randomly** assigned, the program is the best explanation for the gap, so here we can say the program **lowered** stigma.

**Why is *t* positive if CRMHL is lower?** R subtracted in the order it lists the groups: control − CRMHL. Control is higher, so the difference (and *t*) comes out positive. The sign shows the subtraction order; say the direction in words.

**What *t* = 7.24 means:** the gap between the groups is about 7 times bigger than the gap you'd expect from the luck of which students happened to be sampled. Like hearing a friend's voice clearly over the noise of a crowd.

**Careful:** this compares **averages**. Some control students have lower stigma than some CRMHL students, so Jay could still have lower stigma than Maria.

**In plain words:** on average, students in CRMHL schools ended the program with less stigma than students in control schools, and the gap is far too big to be luck.
:::

::: {.box .worked}
**Problem.** Run the t-test on the same scores and compare with the hand calculation and the shuffle.



```{.r}
t.test(c(7, 8, 6, 9, 8), c(5, 6, 5, 7, 6), var.equal = TRUE)
```



```{.output}

	Two Sample t-test

data:  c(7, 8, 6, 9, 8) and c(5, 6, 5, 7, 6)
t = 2.846, df = 8, p-value = 0.02161
alternative hypothesis: true difference in means is not equal to 0
95 percent confidence interval:
 0.3415549 3.2584451
sample estimates:
mean of x mean of y 
      7.6       5.8 
```



**The code:**

Two vectors give a two-group t-test; `var.equal = TRUE` uses the classic pooled-variance version, matching the hand calculation.


1. $t = 2.85$, matching the hand calculation, with $df = 5 + 5 - 2 = 8$.
2. $p = 0.022$. The shuffle gave 0.008. With only 10 scores the two methods can disagree a little, but both say a gap this big is unlikely to be chance.

**Answer:** Formula and shuffle tell the same story: method A scores reliably higher (difference 1.8, 95% CI 0.34 to 3.26).
:::

## Significance levels: drawing a line

To make a yes/no decision, researchers pick a threshold called the **significance level**, $\alpha$ (alpha), **before** looking at the data. It's usually 0.05.

::: {.box .analogy}
α is like setting the bar height before a high jump. You agree in advance that clearing 0.05 counts. Moving the bar after seeing the jump makes the contest meaningless.

**Remember:** choose α before you look at the data, and stick to it.
:::

- If $p < \alpha$: **reject $H_0$**. The result is called **statistically significant**.
- If $p \geq \alpha$: **fail to reject $H_0$**. The data are consistent with no effect (though they may be consistent with an effect too).

$\alpha$ is the false-alarm rate you're willing to accept. If $H_0$ is true, you'll wrongly reject it 5% of the time. Simulation shows this: when there's truly no effect, p-values are spread evenly between 0 and 1, so 5% of them land below 0.05 by chance.



```{.r}
set.seed(2)
p_null <- replicate(5000, t.test(rnorm(30), rnorm(30))$p.value)
ggplot(data.frame(p = p_null), aes(p, fill = p < 0.05)) + geom_histogram(binwidth = 0.025, boundary = 0, colour = "white") +
  scale_fill_manual(values = c(grey, orange), guide = "none") + labs(x = "p-value", y = "Number of studies")
```



![P-values from 5,000 studies where there is truly no effect. They're spread evenly from 0 to 1; about 5% fall below 0.05 (orange) by chance.](figures/ch10-nulldist-1.png)



```{.r}
mean(p_null < 0.05)
```



```{.output}
[1] 0.0474
```



::: {.box .code}
Here's what each part does:

- `rnorm(30)` makes 30 random values with mean 0. Two such groups truly don't differ, so H₀ is true.
- Each repetition runs a t-test and keeps only `$p.value`; `replicate(5000, ...)` does 5,000 fake studies.
- `fill = p < 0.05` colours the bars below 0.05 differently.
- `mean(p_null < 0.05)` is the share of false alarms, close to 5%.
:::


::: {.box .worked}
**Problem.** With $\alpha = 0.05$, decide for each: (a) $p = 0.022$; (b) $p = 0.051$; (c) $p = 0.0004$.

1. (a) 0.022 < 0.05 → reject $H_0$ ("statistically significant").
2. (b) 0.051 > 0.05 → don't reject. But 0.051 and 0.049 are nearly identical evidence.
3. (c) 0.0004 < 0.05 → reject, with very strong evidence.

**Answer:** reject, don't reject, reject. Report the exact p-value, not just which side of 0.05 it fell on.
:::

## One-tailed and two-tailed tests

A **two-tailed** test counts surprising results in **both** directions (the program might lower *or* raise stigma). A **one-tailed** test only counts one direction and gives half the p-value.

::: {.box .analogy}
A two-tailed test is a security guard watching both doors of a building. A one-tailed test watches only one door. Watching one door makes it easier to catch someone coming that way, but anyone who comes through the other door goes unnoticed, even if they're carrying something important.

**Remember:** two-tailed watches both directions; one-tailed only if you truly don't care about the other.
:::

Two-tailed is the default, and for good reason: if a program made things worse, you'd want to know. A one-tailed test is only acceptable when the direction was decided **before** seeing the data and a result in the other direction would be treated exactly like no effect. Switching to one-tailed after seeing p = 0.08 doubles your real false-alarm rate. Many reviewers treat unplanned one-tailed tests as a red flag.



```{.r}
t.test(survey$sleep_hrs, mu = 8)$p.value                            # two-tailed: is mean sleep different from 8?
```



```{.output}
[1] 0.07546377
```



```{.r}
t.test(survey$sleep_hrs, mu = 8, alternative = "less")$p.value      # one-tailed: is it less than 8?
```



```{.output}
[1] 0.03773189
```



::: {.box .code}
Here's what each part does:

- `mu = 8` tests whether the mean differs from 8.
- `alternative = "less"` makes it a one-tailed test: is the mean **less** than 8?
:::


Same data, opposite conclusions at $\alpha = 0.05$. That's exactly why the tail must be chosen in advance.

::: {.box .worked}
**Problem.** A two-tailed test gives $t = 1.80$ with 30 df, $p = 0.082$. What would the one-tailed p be if you had predicted, in advance, that the difference would be positive?

1. Two-tailed p counts both tails: $0.082$.
2. One-tailed p counts only the predicted tail: $0.082/2 = 0.041$.



```{.r}
2 * pt(-1.80, df = 30)
```



```{.output}
[1] 0.08192507
```



```{.r}
pt(-1.80, df = 30)
```



```{.output}
[1] 0.04096253
```



**The code:**

`pt(-1.80, df = 30)` is the area below t = −1.80 (one tail); doubling it gives the two-tailed p.


**Answer:** 0.041. A one-tailed test is only honest if the direction was chosen **before** seeing the data, and you'd ignore a result in the other direction.
:::

## Two ways to be wrong

Every test can be wrong in two ways:

| | No real effect ($H_0$ true) | Real effect ($H_0$ false) |
|---|---|---|
| **Reject $H_0$** | **Type I error** (false alarm), probability $\alpha$ | Correct! Probability = **power** |
| **Don't reject** | Correct | **Type II error** (missed effect), probability $\beta$ |

::: {.box .analogy}
A smoke alarm. A **Type I error** is the alarm going off when you're just making toast. A **Type II error** is the alarm staying silent during a real fire. Make the alarm less sensitive and you get fewer false alarms but miss more fires. The only way to reduce both is a better alarm: in statistics, more data and better measurement.
:::

::: {.box .worked}
**Problem.** A school tests 100 programs that truly do **nothing**, each at $\alpha = 0.05$. Separately, it tests 100 programs that truly work, with power 0.80. How many errors of each kind?

1. Type I errors (false alarms) among the useless programs: $0.05 \times 100 = 5$.
2. Type II errors (misses) among the working programs: $(1 - 0.80) \times 100 = 20$.

**Answer:** About 5 useless programs look "effective," and about 20 real ones are missed.
:::

### Power: the chance of catching a real effect

**Power** is the probability of detecting an effect that really exists, $1 - \beta$. Researchers usually aim for at least 80%. Power depends on four linked things:

::: {.box .analogy}
Power is like a metal detector's sensitivity. A cheap detector (small sample) only beeps for big objects buried near the surface (big effects). A better detector (bigger sample, less noisy measurement) can find small coins buried deeper.

**Remember:** power = the chance of finding an effect that's really there; more data, better detector.
:::

- **Effect size**: bigger effects are easier to detect.
- **Sample size**: more data, more power.
- **$\alpha$**: a stricter threshold (0.01) means less power.
- **Noise**: more variable data means less power.

R's `power.t.test()` connects them. How many students per group do you need for 80% power to detect a small-to-medium effect (a difference of 0.3 SDs)?



```{.r}
power.t.test(delta = 0.3, sd = 1, power = 0.80, sig.level = 0.05)
```



```{.output}

     Two-sample t test power calculation 

              n = 175.3851
          delta = 0.3
             sd = 1
      sig.level = 0.05
          power = 0.8
    alternative = two.sided

NOTE: n is number in *each* group
```



::: {.box .code}
Give `power.t.test()` everything except one quantity and it solves for the missing one. Here n is missing: `delta` is the difference you hope to detect, `sd` the spread, `power` the chance of detecting it and `sig.level` the α.
:::


About 176 per group. And if you only had 50 per group?



```{.r}
power.t.test(n = 50, delta = 0.3, sd = 1, sig.level = 0.05)$power
```



```{.output}
[1] 0.3175171
```



::: {.box .code}
Now n is given and power is missing, so R calculates power; `$power` prints just that number.
:::


Only about 32% power: you'd miss a real effect two times out of three.



```{.r}
grid <- expand.grid(d = seq(0, 1, by = 0.02), n = c(20, 50, 200))
grid$power <- mapply(function(d, n) power.t.test(n = n, delta = d, sd = 1)$power, grid$d, grid$n)
ggplot(grid, aes(d, power, colour = factor(n))) + geom_hline(yintercept = 0.8, linetype = 2) + geom_line(linewidth = 1.3) +
  scale_colour_manual(values = c(grey, orange, blue)) + labs(x = "True effect size (SD units)", y = "Power", colour = "Per group") + theme(legend.position = "top")
```



![Power to detect effects of different sizes (in SD units) with 20, 50 and 200 students per group. Small effects need big samples.](figures/ch10-powercurve-1.png)



::: {.box .code}
Here's what each part does:

- `expand.grid()` makes every combination of effect size (0 to 1 in steps of 0.02) and sample size (20, 50, 200).
- `mapply()` runs `power.t.test()` on each row's pair of `d` and `n` and stores the power.
- The plot draws one power curve per sample size, with a dashed line at 80%.
:::


::: {.box .mistake}
Low-powered studies don't just miss effects. When they do reach significance, they tend to **exaggerate** the effect, because only lucky overestimates cross the line (the winner's curse from Chapter 1). Plan sample sizes with a power analysis **before** collecting data. Chapter 20 shows how clustering (students in schools) reduces power even more.
:::

::: {.box .worked}
**Problem.** You expect a medium effect ($d = 0.5$). How many students per group do you need for 80% power at $\alpha = 0.05$?



```{.r}
power.t.test(delta = 0.5, sd = 1, power = 0.80)$n
```



```{.output}
[1] 63.76576
```



**The code:**

Leave out `n` and R solves for it; round up to whole students.


**Answer:** 63.8, so round up to **64 per group** (128 total). For a small effect ($d = 0.2$) you'd need about 394 per group.
:::

## Running many tests

$\alpha = 0.05$ controls false alarms for **one** test. Most studies run many: several outcomes, several grades, several subgroups. If every null hypothesis is true and you run $k$ independent tests, the chance of **at least one** false alarm is:

::: {.box .analogy}
Buy one lottery ticket and you'll almost certainly lose. Buy 20 tickets and your chances of a small win go up. Running 20 tests is buying 20 tickets in the "false alarm" lottery: one "significant" result is quite likely by chance alone.

**Remember:** the more tests you run, the more likely at least one false alarm.
:::

$$1 - (1 - 0.05)^k$$



```{.r}
k <- c(1, 5, 10, 20)
data.frame(tests = k, chance_of_a_false_alarm = round(1 - 0.95^k, 2))
```



```{.output}
  tests chance_of_a_false_alarm
1     1                    0.05
2     5                    0.23
3    10                    0.40
4    20                    0.64
```



::: {.box .code}
`1 - 0.95^k` is the chance of at least one false alarm in k tests; `data.frame()` lays the results out as a table.
:::


With 20 tests, a "significant" result is more likely than not even if nothing is real. The fixes:

- **Bonferroni**: test each at $\alpha / k$. Simple but strict.
- **Holm**: a step-by-step version that's never worse than Bonferroni. Use it instead.
- **False discovery rate (Benjamini–Hochberg)**: controls the share of false findings among your discoveries; good for exploratory work with many tests.



```{.r}
p <- c(0.001, 0.012, 0.021, 0.04, 0.30)
round(p.adjust(p, method = "bonferroni"), 3)
```



```{.output}
[1] 0.005 0.060 0.105 0.200 1.000
```



```{.r}
round(p.adjust(p, method = "holm"), 3)
```



```{.output}
[1] 0.005 0.048 0.063 0.080 0.300
```



```{.r}
round(p.adjust(p, method = "BH"), 3)
```



```{.output}
[1] 0.005 0.030 0.035 0.050 0.300
```



::: {.box .code}
`p.adjust()` corrects p-values for running several tests. `method` picks the correction: Bonferroni, Holm or Benjamini–Hochberg (`"BH"`). Compare each adjusted p with 0.05.
:::


::: {.box .worked}
**Problem.** You run 10 independent tests where nothing is going on, each at $\alpha = 0.05$. What's the chance of at least one false positive? What Bonferroni threshold would fix it?

1. Chance none are false positives: $0.95^{10} = 0.599$.
2. At least one: $1 - 0.599 = 0.401$.
3. Bonferroni: $0.05/10 = 0.005$ per test.

**Answer:** 40% chance of a false alarm; use 0.005 per test to keep the overall rate near 5%.
:::

## Effect sizes: how big, not just whether

A p-value tells you whether an effect is distinguishable from zero, **not how big it is**. With a huge sample, a tiny, useless difference can be "significant." So always report an **effect size** with its confidence interval.

::: {.box .analogy}
A p-value is like a smoke detector: it tells you there's smoke, not whether it's a candle or a house fire. The effect size tells you how big the fire is.

**Remember:** p-value = "is there something?"; effect size = "how big is it?"
:::

For two means, the most common effect size is **Cohen's d**: the difference in standard deviation units.

$$d = \frac{\bar{x}_1 - \bar{x}_2}{s_{\text{pooled}}}$$



```{.r}
s_pooled <- sqrt(((n[1] - 1) * s[1]^2 + (n[2] - 1) * s[2]^2) / (sum(n) - 2))
unname(diff / s_pooled)
```



```{.output}
[1] -0.6096411
```



::: {.box .code}
Here's what each part does:

- The pooled SD formula, using the counts `n` and SDs `s` from earlier. `n[1]` and `s[1]` are the first group's values, `n[2]` and `s[2]` the second's.
- `diff / s_pooled` is Cohen's d: the difference in SD units.
:::


The program lowered stigma by about 0.6 standard deviations. Cohen's rough guide calls 0.2 small, 0.5 medium and 0.8 large, but compare with similar programs in your field: in school prevention research, effects of 0.2 to 0.3 are typical and can matter a lot when a whole district is involved.

::: {.box .remember}
**Statistically significant** means "probably not zero." **Practically significant** means "big enough to matter." A drug that lowers blood pressure by 0.1 points could be statistically significant in a study of 100,000 people and medically useless. Always ask: how big is it, and does that size matter?
:::

::: {.box .worked}
**Problem.** Compute Cohen's $d$ for method A (mean 7.6) vs method B (mean 5.8), pooled SD 1.0.

1. $d = (\bar{X}_A - \bar{X}_B)/s_{pooled} = 1.8/1.0 = 1.8$.
2. Rules of thumb: 0.2 small, 0.5 medium, 0.8 large.

**Answer:** $d = 1.8$, a very large effect (in real education research, effects this big are rare, which is a hint to double-check small studies).
:::

## What a p-value is not

The American Statistical Association issued a formal statement in 2016 because p-values are misread so often. A p-value is **not**:

::: {.box .analogy}
A p-value is like the chance of rolling at least this many sixes **if the die is fair**. It isn't the chance the die is fair, and it says nothing about how loaded the die is.

**Remember:** a p-value is "how surprising if nothing's going on," not "the chance nothing's going on."
:::

- the probability that the null hypothesis is true;
- the probability that your result is a fluke;
- the probability that you'd get the same result if you repeated the study;
- a measure of how big or important the effect is.

And $p > 0.05$ does **not** prove there's no effect. With a small sample, a real effect can easily produce a large p-value. "Absence of evidence is not evidence of absence."

<details class="check"><summary>A study finds p = 0.03. A news story says "there's only a 3% chance the result is due to chance." What's wrong?</summary>

The p-value is the probability of data this extreme **if** the null hypothesis were true, not the probability that the null is true. That's the $P(A \mid B)$ vs $P(B \mid A)$ mix-up from Chapter 8.

</details>

::: {.box .worked}
**Problem.** A study reports $p = 0.03$. Which statements are correct? (a) There's a 3% chance $H_0$ is true. (b) If $H_0$ were true, data this extreme would happen about 3% of the time. (c) The effect is large. (d) There's a 97% chance the result will replicate.

1. (a) Wrong: p assumes $H_0$ is true; it can't give the probability that it is.
2. (b) **Correct**.
3. (c) Wrong: p says nothing about size; check the effect size.
4. (d) Wrong: replication chances are often much lower.

**Answer:** Only (b).
:::

## Confidence intervals and tests agree

A 95% confidence interval and a two-tailed test at $\alpha = 0.05$ always agree: the test is significant exactly when the interval excludes the "no effect" value. But the interval tells you much more. Compare three studies, all with $p > 0.05$:

::: {.box .analogy}
A test gives you a yes/no answer: "Is zero in the net?" The confidence interval shows you the net itself: where it landed and how wide it is. You can read the test's answer off the net, but not the other way around.

**Remember:** the CI contains the test's answer and much more.
:::

| 95% CI for the effect | What it tells you |
|---|---|
| −0.05 to 0.04 | The effect is close to zero. |
| −0.80 to 0.70 | The study learned almost nothing; it's too small. |
| −0.02 to 0.60 | A possibly meaningful effect; a bigger study is needed. |

A p-value treats all three the same. That's why many researchers now lead with estimates and confidence intervals.

::: {.box .worked}
**Problem.** The 95% CI for the difference between methods A and B is 0.34 to 3.26. Without running a test, is $p$ below 0.05? What about $H_0$: difference = 3?

1. 0 is **outside** the interval → the difference is significantly different from 0 at $\alpha = 0.05$ (indeed $p = 0.022$).
2. 3 is **inside** the interval → a true difference of 3 is still plausible; we can't reject it.

**Answer:** Yes for 0, no for 3. A 95% CI is the set of values a two-tailed test at 0.05 would **not** reject.
:::

## Reading the output and writing it in APA 7



Most tests in R print the same layout. Learn to read it once here and you can read `t.test()`, `chisq.test()`, `cor.test()`, `wilcox.test()` and more.



### The anatomy of a test printout



```{.r}
t.test(stigma_post ~ condition, data = d10)
```



```{.output}

	Welch Two Sample t-test

data:  stigma_post by condition
t = 7.2391, df = 561.99, p-value = 1.492e-12
alternative hypothesis: true difference in means between group control and group CRMHL is not equal to 0
95 percent confidence interval:
 0.3076314 0.5367343
sample estimates:
mean in group control   mean in group CRMHL 
             2.863879              2.441696 
```



Read it from top to bottom:

1. **The title** (`Welch Two Sample t-test`) names the test. Use that name in your write-up.
2. **`data:`** shows which variables went in. Check it's what you meant.
3. **The test line** (t = 7.24, df = 561.99, p-value = 0) holds the test statistic, its degrees of freedom and the *p* value.
4. **`alternative hypothesis:`** tells you the direction tested (two-sided here) and, importantly, the **order** of the groups. "control − CRMHL" is why the CI is positive.
5. **`95 percent confidence interval:`** is the CI for the difference.
6. **`sample estimates:`** gives the group means.

::: {.box .analogy}
A test printout is like a nutrition label: always the same layout, so once you know where calories and sugar live, you can read any package. Title = what it is, test line = the headline numbers, CI = the range, estimates = the ingredients.

**Remember:** name, data, test line, direction, CI, estimates, in that order.
:::

### From printout to APA sentence

A complete inferential result in APA 7 has these parts. The JARS-Quant standards ask for exact *p* values together with effect sizes and confidence intervals, not just "significant" (Appelbaum et al., 2018):

| Part | Example |
|---|---|
| What was compared, in words, with the direction | Stigma was lower in CRMHL schools than in control schools |
| Descriptives for each group | (*M* = 2.44, *SD* = 0.69 vs. *M* = 2.86, *SD* = 0.69) |
| Test name, statistic and df | Welch's *t*(561.99) = 7.24 |
| Exact *p* (or *p* < .001) | *p* < .001 |
| Effect size | *d* = 0.61 |
| CI for the effect | 95% CI [0.31, 0.54] |

::: {.box .apa}
Students in CRMHL schools reported less stigma after the program (*M* = 2.44, *SD* = 0.69) than students in control schools (*M* = 2.86, *SD* = 0.69), Welch's *t*(561.99) = 7.24, *p* < .001, *d* = 0.61. The difference was 0.42 points on the 1–5 scale, 95% CI [0.31, 0.54].
:::

A few choices in that sentence are worth noticing:

- **Welch's df** has decimals (561.99). Report them to two decimals; for Student's *t* the df is a whole number.
- The **sign** of *t* depends only on which group R lists first. Write the direction in words and report |*t*| (the size without the sign), or keep the sign and explain the order. Don't leave readers guessing.
- **"Statistically significant"** is optional. Exact *p* values say more, and APA recommends them (APA, 2020).

::: {.box .mistake}
Don't write *p* = .000 (copied from software that rounds), *p* = 1.49e-12 (scientific notation) or "*p* < .05" when you know the exact value. Write *p* < .001 for anything below .001, and the exact value otherwise.
:::

### When results aren't significant

Report them the same way. A non-significant result with its CI tells readers how big the effect **could** be. For example, sleep in the two conditions:



::: {.box .apa}
Sleep did not differ significantly between control and CRMHL schools, Welch's *t*(591.56) = 0.53, *p* = .594, 95% CI for the difference [−0.14, 0.24] hours.
:::

Never write "there was no difference": write "did not differ significantly," and let the CI show the range.

### What the numbers mean in plain words

::: {.box .meaning}
Here's how to say each part of a test result in plain English:

| Number | Plain-English meaning |
|---|---|
| Difference = 0.42 points, 95% CI [0.31, 0.54] | On average, CRMHL students scored 0.42 points **lower** in stigma than control students. The true gap is plausibly between 0.31 and 0.54 points. |
| *t* = 7.24 | The gap is about 7 times bigger than the gap you'd expect from sampling noise alone. |
| *p* < .001 | If the program truly did nothing, a gap this big would almost never happen by chance. It is **not** the chance that the program does nothing. |
| *d* = 0.61 | The gap is about 0.61 of a standard deviation: a medium-sized difference. The average CRMHL student had lower stigma than about 73% of control students. |
| Sleep: *p* = .594, CI [−0.14, 0.24] | No clear difference. The CI includes 0, so the true difference could be slightly positive, zero or slightly negative. |
:::

The last row of *d* uses a handy translation: for a difference of *d* SDs, the average person in one group scores beyond about `pnorm(d)` × 100% of the other group (assuming roughly normal scores).

::: {.box .readmore}
[Schober, Bossers and Schwarte (2018)](https://doi.org/10.1213/ANE.0000000000002798) explain *p* values and confidence intervals in words rather than formulas. They also separate **statistical** significance (is there an effect?) from **practical** importance (is it big enough to matter?).

**Use it to read:** the *p*-value and 95% CI lines of any test printout.
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist, 73*(1), 3–25. https://doi.org/10.1037/amp0000191

Schober, P., Bossers, S. M., & Schwarte, L. A. (2018). Statistical significance versus clinical importance of observed effect sizes: What do P values and confidence intervals really represent? *Anesthesia & Analgesia, 126*(3), 1068–1072. https://doi.org/10.1213/ANE.0000000000002798

## Summary

- **Null hypothesis** ($H_0$): no effect. **Alternative** ($H_1$): an effect.
- **Test statistic** = signal / noise = (estimate − null value) / SE.
- **p-value**: the probability of data at least this extreme **if $H_0$ were true**. Shuffling labels (a **permutation test**) shows it directly.
- Choose **$\alpha$** (usually 0.05) in advance. $p < \alpha$ means statistically significant.
- Use **two-tailed** tests unless the direction was set beforehand.
- **Type I error**: false alarm (rate $\alpha$). **Type II error**: missed effect (rate $\beta$). **Power** = $1 - \beta$; plan it before collecting data.
- Many tests inflate false alarms: correct with **Holm** or **false discovery rate** methods.
- Always report an **effect size** (like Cohen's d) with a CI. Statistical significance is not practical importance.
- A p-value is not the probability that $H_0$ is true, and $p > 0.05$ doesn't prove no effect.
