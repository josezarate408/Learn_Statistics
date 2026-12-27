

Everything so far has described the students we actually measured. From here on, the question changes: **what can our sample tell us about students we didn't measure?** That's called **statistical inference**. It rests on one idea, the **sampling distribution**. A sampling distribution shows how much a number like the average would bounce around if we drew sample after sample, just by chance.

This is the chapter that makes the rest of the book work. If it clicks, you understand the logic behind every t-test, ANOVA and regression that follows. Take it slowly; it's normal to read it twice.

::: {.qnote}
**The whole chapter in one breath:** a **sampling distribution** shows the values a statistic takes across many random samples. The **Central Limit Theorem** says the sampling distribution of the mean is roughly normal, centered on the population mean, with SD = σ/√n (the **standard error**). **Hypothesis testing** asks: would a sample like ours be unusual if nothing were going on? **Confidence intervals** give a range of believable values for the whole population. Both can be wrong (**Type I** and **Type II errors**), and **power** is the chance of catching a real effect.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** If we had surveyed a different 600 students, how different would our results be?

**The variables we'll use:**

- `sleep_hrs`: hours of sleep on a school night. *Coded:* hours, e.g. 7.5
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id | sleep_hrs| stigma_post|
|:----------|---------:|-----------:|
|ID001      |       6.4|        2.75|
|ID002      |       8.5|        4.00|
|ID003      |      10.0|          NA|
|ID004      |       8.9|        2.00|
|ID061      |       8.8|        2.25|
|ID062      |       7.1|        1.50|
|ID063      |       6.5|        3.00|
|ID064      |       8.2|        2.25|


:::

## Page 1: A sampling distribution you can see all of

:::: {.qpage}
::: {.qstep}
Imagine a tiny "population" of just three students from school S01, and their willingness-to-seek-help scores: `ID020` = 3, `ID001` = 4 and `ID002` = 5. For a **population**, statisticians write the mean as μ ("mu") and the standard deviation as σ ("sigma"). Here μ = 4.00 and σ ≈ .816. (In the formulas, Σ, "sigma," means "add them all up.")

$$\mu = \frac{\sum X}{N} = \frac{12}{3} = 4.00 \qquad \sigma = \sqrt{\frac{\sum (X - \mu)^2}{N}} = \sqrt{\frac{2}{3}} \approx .816$$

Now draw a random sample of **3** scores **with replacement** (a student can be picked more than once) and compute its mean. How many different samples are possible? 3 × 3 × 3 = 27. R lists them all:



```{.r}
tiny <- c(3, 4, 5)   # the three scores
samples <- expand.grid(d1 = tiny, d2 = tiny, d3 = tiny)    # all 27 samples
samples$mean <- rowMeans(samples)   # the mean of each sample
head(samples)   # show the first 6 samples
```



```{.output}
  d1 d2 d3     mean
1  3  3  3 3.000000
2  4  3  3 3.333333
3  5  3  3 3.666667
4  3  4  3 3.333333
5  4  4  3 3.666667
6  5  4  3 4.000000
```



```{.r}
table(round(samples$mean, 2))                               # how often each mean occurs
```



```{.output}

   3 3.33 3.67    4 4.33 4.67    5 
   1    3    6    7    6    3    1 
```


:::

::: {.qstep}
Turning those counts into probabilities gives the **sampling distribution of the mean** for samples of 3:



|Sample mean | Probability|
|:-----------|-----------:|
|3           | 1/27 = .037|
|3.33        | 3/27 = .111|
|3.67        | 6/27 = .222|
|4           | 7/27 = .259|
|4.33        | 6/27 = .222|
|4.67        | 3/27 = .111|
|5           | 1/27 = .037|



The mean of these 27 sample means is **4.000**, exactly μ. Their standard deviation (treating the 27 as the whole set) is **0.471**, smaller than σ = .816, because averages bounce around less than single scores.

A **sampling distribution** is a probability distribution in which the "event" is a statistic: here, the mean of a random sample of a given size. We could make one for any statistic (the median, the range, the SD...), and each sample size gives a different one.
:::

::: {.qstep}
What's it good for? It gives the chance of getting different sample values. For example, the chance of a sample mean **above 4.00** is the sum for 4.33, 4.67 and 5.00: 6/27 + 3/27 + 1/27 = 10/27 ≈ .37.

The catch: real populations are huge, and we never know all their values, so we can't list every sample. That's where theory comes in.
:::
::::

<details class="check"><summary>From a population of 4 scores, how many samples of size 2 are possible with replacement?</summary><div>4 × 4 = 16.</div></details>

## Page 2: The Central Limit Theorem

::: {.qwords}
**New words on this page**

- **Central limit theorem:** The fact that sample means form a bell shape when samples are big enough, even if the raw data aren't bell-shaped.
:::

:::: {.qpage}
::: {.qstep}
For real populations, mathematicians worked out what the sampling distribution of the mean looks like, from just the population's mean and SD. It's the **Central Limit Theorem (CLT)**:

1. **Shape:** the sample means form a normal (bell) curve if the population is normal. Even if the population **isn't** normal, the sample means still **head toward a bell shape**, more and more as samples get bigger.
2. **Center:** the average of all the sample means equals the population mean. (In symbols: μ~X̄~ = μ, where X̄, "X-bar," stands for a sample mean.)
3. **Spread:** the standard deviation of the sample means is called the **standard error of the mean**. It equals the population SD divided by the square root of the sample size. (In symbols: σ~X̄~ = σ / √n.)
:::

::: {.qformula}
$$\sigma_{\bar{X}} = \frac{\sigma}{\sqrt{n}}$$

| Symbol | Means | Tiny population |
|---|---|---|
| $\sigma$ | the population's standard deviation | .816 |
| $n$ | the sample size | 3 |
| $\sigma_{\bar{X}}$ | the standard error: how much sample means vary | .816 ÷ √3 = .471 |

**In plain English:** sample means vary less than single scores, and the bigger the sample, the less they vary.

**Does R calculate this for you?** Yes, for a sample: `sd(x) / sqrt(length(x))`.
:::

::: {.qstep}
Check it on the tiny population: .816 ÷ √3 = **.471**, exactly the SD of the 27 sample means.

**Now a real, lopsided population.** Treat all 600 students as the population and look at **counselor visits**, which are very skewed (most students have 0 or 1). R draws 5,000 random samples of 5, 15 and 50 students and plots the means (Figure 9.1):



![Counselor visits: the population (top) is very lopsided, but the means of random samples become bell-shaped as n grows, and narrower.](figures/ch09-c9_clt-1.png)





```{.r}
cv <- survey$counselor_visits   # the whole "population" of 600
c(population_mean = mean(cv), population_sd = sd(cv))   # the true mean and SD
```



```{.output}
population_mean   population_sd 
       1.366667        2.441753 
```



```{.r}
means50 <- replicate(5000, mean(sample(cv, 50)))   # 5,000 times: pick 50 students at random, take their mean
c(mean_of_means = mean(means50), sd_of_means = sd(means50), theory = sd(cv) / sqrt(50))   # compare with the CLT's prediction
```



```{.output}
mean_of_means   sd_of_means        theory 
    1.3692480     0.3241357     0.3453161 
```



The sample means center on the population mean, and their SD matches σ/√n, just as the CLT says, even though the population is nowhere near normal. With a roughly one-peaked population, samples of 10–15 are often enough for a near-normal sampling distribution.
:::

::: {.qnote}
**Analogy:** one student's answer is like one coin flip, wildly unpredictable. The average of 50 students is like the share of heads in 50 flips: it settles near the truth, and its wobble follows a bell curve.
:::
::::

<details class="check"><summary>A population has σ = 12. What is the standard error for samples of 36?</summary><div>12 ÷ √36 = 2.</div></details>

## Page 3: Hypothesis testing: the counselor's question

:::: {.qpage}
::: {.qstep}
::: {.qstudy}
**The counselor's question**

Last year's district health survey found that middle-school students slept **8.2 hours** a night on average (a made-up figure for this example). This year, the district started a "no phones at bedtime" campaign, and the counselor wonders whether students are now sleeping a different amount. She draws a **random sample of 100 students** from our survey and finds:

X̄ = 7.90 hours, s = 1.19 hours.
:::

Her sample mean is lower than 8.2. But samples bounce around. Is 7.90 a difference that could easily happen by chance, or a sign that the population has really changed?
:::

::: {.qstep}
**The hypotheses.** A **hypothesis** is a testable statement about a population. The one we test is the **null hypothesis**, H₀ ("H-zero"): the "nothing has changed" statement. Its logical opposite is the **alternative hypothesis**, H~A~ (or H₁). They always come together:

- **H₀:** μ = 8.2 hours (this year's population mean is the same)
- **H~A~:** μ ≠ 8.2 hours (it's different, in either direction)

"Null" doesn't mean empty or unimportant; H₀ is the starting point of inference. And notice: we can **reject** H₀, or **fail to reject** it, but we can never prove it's true.
:::

::: {.qstep}
**The logic** (read this twice):

> **If H₀ were true** and the population mean really were 8.2, is a sample mean of 7.90, from 100 students, likely to occur through random sampling? If it's a value that could easily happen by chance, we have no reason to reject H₀. If it's a value that would rarely happen if H₀ were true, we conclude H₀ is probably wrong and reject it.

To decide what's "likely," we need the sampling distribution of the mean **if H₀ were true**. The CLT gives it: a normal curve centered on μ = 8.2, with standard error σ/√n. We don't know σ, so for now we use the sample SD as a stand-in (Chapter 12 handles this properly with the t-test):

σ~X̄~ = 1.19 ÷ √100 = **0.119** hours
:::

::: {.qnote}
**Analogy:** a courtroom. H₀ is "innocent." The evidence (the sample) has to be very unlikely under innocence before we convict, and "not guilty" isn't the same as "proven innocent."
:::
::::

<details class="check"><summary>A researcher tests whether a new program changes average test scores from 70. Write H₀ and H_A.</summary><div>H₀: μ = 70; H_A: μ ≠ 70.</div></details>

## Page 4: The α level, areas of rejection and the z-test

::: {.qwords}
**New words on this page**

- **Test statistic:** The single number a test produces (t, F or χ²): signal divided by noise.
- **Area of rejection:** The extreme tail(s) of a sampling distribution. If a result lands there, we reject the null hypothesis.
:::

:::: {.qpage}
::: {.qstep}
How unlikely is "unlikely enough"? We set a **criterion of unlikeliness** in advance, called the **alpha level (α)**. The usual choices are **.05** and **.01**. With α = .05, we reject H₀ if our sample mean is among the most extreme 5% of values that would occur if H₀ were true.

Those extreme values are in the **tails** of the sampling distribution. Because H~A~ says "different in either direction," we split the 5% into 2.5% in each tail. These are the **areas of rejection** (Figure 9.2):



![The sampling distribution of the mean if H₀ (μ = 8.2) were true, with 2.5% areas of rejection in each tail. The orange line is the counselor's sample mean.](figures/ch09-c9_rej-1.png)



The cut-offs are 1.96 standard errors either side of 8.2 (because 95% of a normal curve lies within ±1.96 SDs):

- Lower: 8.2 − 1.96 × 0.119 = **7.97**
- Upper: 8.2 + 1.96 × 0.119 = **8.43**

The counselor's 7.90 falls below 7.97, in the lower area of rejection.
:::

::: {.qstep}
**The quicker way: a z-test.** Instead of finding the cut-offs, turn the sample mean into a z-score on the sampling distribution, and compare it with ±1.96:

$$z_{\bar{X}} = \frac{\bar{X} - \mu_{H_0}}{\sigma_{\bar{X}}} = \frac{7.90 - 8.20}{0.119} = −2.50$$



```{.r}
set.seed(5); sl100 <- sample(survey$sleep_hrs, 100)   # the counselor's random sample
se <- sd(sl100) / sqrt(100)   # standard error = SD ÷ √n
z <- (mean(sl100) - 8.2) / se   # how many standard errors from 8.2?
z   # print it
```



```{.output}
[1] -2.497171
```



```{.r}
2 * pnorm(-abs(z))                                     # two-tailed p-value
```



```{.output}
[1] 0.01251887
```



In the formula, μ~H₀~ is the population mean that H₀ claims (8.2), and σ~X̄~ is the standard error. z = −2.50 is beyond −1.96, and the p-value (0.013) is below .05. When a number like z is used to make this kind of decision, it's called a **test statistic**.

**Decision:** reject H₀. Students seem to sleep less this year than last year's 8.2 hours.
:::

::: {.qstep}
**"Significant" doesn't mean "important."** We say the sample mean differs **significantly** from 8.2. In statistics that only means "unlikely to be chance": H₀ was rejected. Whether 0.30 hours (about 18 minutes) less sleep matters in practice is a separate question, for the counselor and the students, not for the p-value.
:::

::: {.qnote}
**Analogy:** α is like the bar a high jumper has to clear before we believe they're special. We set it at the most extreme 5% of what chance alone would produce.
:::
::::

::: {.qnote}
**With your own data:** this z-test pretends we know σ. In a real data set you won't, so you'd run `t.test(x, mu = 8.2)` instead, which uses the sample SD and the t distribution. With 100 students the answer is almost identical; the page "From theory to your own data" at the end of this chapter shows both.
:::

<details class="check"><summary>With α = .05 and a two-tailed test, a z-test gives z = 1.50. What do you decide?</summary><div>Fail to reject H₀: 1.50 doesn't reach ±1.96.</div></details>

## Page 5: Directional hypotheses: one-tailed tests

::: {.qwords}
**New words on this page**

- **One- vs two-tailed:** Two-tailed tests look for a difference in either direction; one-tailed tests look in only one direction.
:::

:::: {.qpage}
::: {.qstep}
Our hypotheses were **non-directional** ("different"), so an unusual mean **either** below or above 8.2 could reject H₀. That's a **two-tailed test**.

Suppose instead the counselor only cared whether students sleep **less**. Then the hypotheses are **directional**:

- **H₀:** μ ≥ 8.2 hours
- **H~A~:** μ < 8.2 hours

Now H₀ can only be rejected by a mean that's **lower** than 8.2; no mean above 8.2, however high, counts. So the whole 5% area of rejection goes in the **lower tail**, and the cut-off is 1.645 standard errors below the mean instead of 1.96 (Figure 9.3):



![A one-tailed test: all 5% of the area of rejection is in the lower tail.](figures/ch09-c9_one-1.png)



- Two-tailed cut-off: 8.2 − 1.96 × 0.119 = 7.97
- One-tailed cut-off: 8.2 − 1.645 × 0.119 = 8.01

A one-tailed test needs a **less extreme** sample mean to reject H₀, so it's more **powerful**: better at detecting a real difference in the predicted direction. In R: `pnorm(z)` gives the one-tailed p-value for "less than."
:::

::: {.qwrong}
**What could go wrong?** Deciding on a one-tailed test **after** seeing which way the data went. That quietly doubles your real α from .05 to .10. Choose one- or two-tailed **before** collecting data; when in doubt, use two tails.
:::

::: {.qnote}
**Analogy:** a one-tailed test is like a smoke detector watching only one room. It's more sensitive in that room, but it can't detect a fire anywhere else.
:::
::::

<details class="check"><summary>For a one-tailed test at α = .05, what z-score must you pass?</summary><div>1.645 in the predicted direction (−1.645 for "less than").</div></details>

## Page 6: Confidence intervals: estimating the population mean

:::: {.qpage}
::: {.qstep}
Rejecting H₀ says the mean probably isn't 8.2. So what **is** it? Our best single guess, the **point estimate**, is the sample mean, 7.90. A **confidence interval** adds a range around it that has a known chance of including the population mean.

**The 90% confidence interval.** Ask: how low or how high could the population mean be, and still make our sample mean of 7.90 a fairly ordinary result? Figure 9.4 answers with two curves:

- The **left curve** shows samples from the lowest believable population mean. Only 5% of its samples come out higher than 7.90.
- The **right curve** shows samples from the highest believable population mean. Only 5% of its samples come out lower than 7.90.

The centers of those two curves are the ends of the interval. If the population mean were any farther out, our sample would have been a rare, unlucky result.



![The logic of the 90% confidence interval: the lowest and highest population means that would still make our sample mean a fairly ordinary result.](figures/ch09-c9_ci-1.png)



$$90\%\ CI = \bar{X} \pm 1.645\,\sigma_{\bar{X}} = 7.90 \pm 1.645(0.119) = 7.71 \text{ to } 8.10$$
:::

::: {.qstep}
**The 95% confidence interval** uses 1.96 instead:

$$95\%\ CI = \bar{X} \pm 1.96\,\sigma_{\bar{X}} = 7.67 \text{ to } 8.14$$

In general: **CI = X̄ ± z × σ~X̄~**, where z is the two-tailed cut-off for the level you want (1.645 for 90%, 1.96 for 95%, 2.58 for 99%). More confidence means a **wider** interval.



```{.r}
mean(sl100) + c(-1, 1) * qnorm(0.975) * se    # 95% CI; qnorm(0.975) = 1.96
```



```{.output}
[1] 7.671677 8.136323
```



Notice that 8.2 is **outside** the 95% interval, which matches our decision to reject H₀ at α = .05.
:::

::: {.qstep}
**Two points about wording.** First, the population mean is fixed; it's the **interval** that changes from sample to sample. So we say the interval "includes" the population mean, rather than the mean "falling inside" it. Second, "95%" describes the **method**, not one interval. If we drew many samples and built an interval from each, about 95 out of 100 of those intervals would include the true mean. Any one interval either includes it or doesn't. Opinion polls use the same idea to estimate the percentage of voters who hold some view (Chapter 12 shows how).

Because we used all 600 students as our "population," we can check: the real mean sleep of all 600 is 7.91, inside both intervals.
:::

::: {.qnote}
**Analogy:** a confidence interval is like a fishing net. A 95% net is built so that 95 out of 100 casts catch the fish (the true population mean).
:::
::::

::: {.qnote}
**With your own data:** use the t cut-off instead of 1.96, because the SD comes from the sample. `t.test(sl100)$conf.int` gives 7.67 to 8.14, a hair wider than the z version. With small samples, the difference is bigger.
:::

<details class="check"><summary>A sample has X̄ = 50 and standard error 2. What is the 95% confidence interval?</summary><div>50 ± 1.96 × 2 = 46.08 to 53.92.</div></details>

## Page 7: Two ways to be wrong: Type I and Type II errors

::: {.qwords}
**New words on this page**

- **Type I error:** A false alarm: concluding there's an effect when there isn't.
- **Type II error:** A miss: failing to find an effect that is really there.
:::

:::: {.qpage}
::: {.qstep}
Any decision about H₀ can be wrong.

**Type I error: rejecting H₀ when it's actually true.** The counselor's sample mean of 7.90 would be unlikely if the population mean were really 8.2, but not impossible. She might just have drawn one of those rare, unusual samples. The chance of a Type I error is the α level itself:

$$\alpha = p(\text{rejecting } H_0 \mid H_0 \text{ is true})$$

With α = .05, if H₀ is true, 5% of samples will lead us to reject it wrongly. You can lower that risk by choosing α = .01 or .001. But there's a catch.
:::

::: {.qstep}
**Type II error: failing to reject H₀ when it's false.** Its chance is called **β** ("beta"):

$$\beta = p(\text{not rejecting } H_0 \mid H_0 \text{ is false})$$

Suppose the counselor's sample mean had been **8.05** instead. Then z = (8.05 − 8.2) ÷ 0.119 = −1.27: not past −1.96, so she wouldn't reject H₀. If the population really had changed, that's a Type II error. How likely is it?

Here's how to find out. Suppose the true population mean really is 8.05. Then, step by step:

1. Real samples would vary around 8.05, not around 8.2. That's the blue "true situation" curve in Figure 9.5.
2. But the counselor's test still uses the cut-offs worked out from 8.2: 7.97 and 8.43.
3. Any sample mean that lands **between** those cut-offs leads her to keep H₀, which would be a mistake.
4. So β is the share of the blue curve that falls between the cut-offs (the shaded part).



![Grey: the sampling distribution if H₀ (μ = 8.2) were true. Blue: the true situation (μ = 8.05). The shaded blue area, between the H₀ cut-offs, is β, the chance of a Type II error.](figures/ch09-c9_beta-1.png)





```{.r}
lower <- 8.2 - 1.96 * se; upper <- 8.2 + 1.96 * se    # the H0 cut-offs
pnorm(upper, mean = 8.05, sd = se) - pnorm(lower, mean = 8.05, sd = se)   # beta
```



```{.output}
[1] 0.7556999
```



About **0.76**: if the true mean were 8.05, the counselor would miss the change roughly 76% of the time. Discouraging, and typical: β is usually unknown and often large.
:::

::: {.qstep}
**How β changes.** Imagine sliding the blue curve. The closer the true mean is to 8.2, the more the two curves overlap, and the bigger β gets (up to .95): tiny differences are almost never detected. The farther away it is, the smaller β gets, down toward 0. There's also a trade-off: making α stricter (fewer Type I errors) makes β bigger (more Type II errors).
:::
::::

<details class="check"><summary>A study fails to find an effect that really exists. Which error is that?</summary><div>A Type II error.</div></details>

::: {.qtip}
**Tip:** When you read "p < .05," immediately ask: how big is the effect, and how wide is the confidence interval? The p-value alone never tells the whole story.
:::

## Page 8: Statistical power, and what controls it

:::: {.qpage}
::: {.qstep}
Rather than dwell on errors, researchers talk about **power**: the probability of correctly rejecting H₀ when it's false.

$$\text{Power} = p(\text{rejecting } H_0 \mid H_0 \text{ is false}) = 1 - \beta$$

In the last example, power = 1 − 0.76 = **0.24**. Five things control it:

1. **How wrong H₀ is.** Big differences are easier to find than small ones. The farther the true mean is from 8.2, the less the two curves overlap, and the higher the power.
2. **How much scores vary in the population (σ).** Less variation means narrower sampling distributions and less overlap. Careful, consistent measurement reduces the "noise."
3. **Sample size.** Larger n makes σ/√n smaller, so the curves get skinnier. This is the factor researchers control most easily.
4. **The α level.** A stricter α (like .01) pushes the cut-offs out and **lowers** power. α = .05 is a balance between too many Type I errors and too little power.
5. **One- vs. two-tailed.** A one-tailed test in the correct direction has more power; in the wrong direction, almost none.
:::

::: {.qstep}
**Sample size and power** for the counselor's problem, if the true mean were 8.05 (a 0.15-hour difference):



![Power to detect a true mean of 8.05 (vs. 8.2) at α = .05, two-tailed, as the sample grows. Power rises quickly at first, then levels off.](figures/ch09-c9_pow-1.png)



With 100 students, power is about 0.24; it takes roughly 500 students to reach .80. Power rises steeply for small samples and then flattens, so very high power gets expensive. In R, `power.t.test()` does these calculations for t-tests.

Very large samples bring the opposite problem: they can detect differences so small they don't matter (a few minutes of sleep), which is why "significant" never means "important" on its own.
:::

::: {.qnote}
**Analogy:** power is like a flashlight in a dark room. A bigger sample is a brighter beam, and a bigger effect is a bigger object to find.
:::
::::

<details class="check"><summary>Name two things a researcher can do to increase power.</summary><div>Use a larger sample; measure more consistently (smaller σ); use α = .05 rather than .01; use a one-tailed test if the direction was predicted in advance.</div></details>

## Page 9: Good estimators: bias and precision

::: {.qwords}
**New words on this page**

- **Bias (in estimation):** An unbiased statistic is right on average across many samples; a biased one is systematically too high or too low.
- **Expected value:** The average a statistic would have across all possible samples.
:::

:::: {.qpage}
::: {.qstep}
A statistic used to estimate a population value should be **unbiased** and **precise**.

**Bias.** A statistic is an **unbiased estimator** if its **expected value** (its average across all possible samples) equals the population value. The sample mean is unbiased: in the tiny population, the average of the 27 sample means was exactly μ = 4.00.

The variance is trickier. Remember that the variance is the SD squared; the tiny population's variance is .816² ≈ .666. There are two ways to compute a sample's variance. One divides by n (called S²); the other divides by n − 1 (called ŝ², "s-hat squared"). Let's compute both for all 27 samples and see which one averages out to the true .666:



```{.r}
v_n  <- apply(samples[, 1:3], 1, function(x) sum((x - mean(x))^2) / 3)   # S², divide by n
v_n1 <- apply(samples[, 1:3], 1, var)                                     # ŝ², divide by n − 1
c(mean_S2 = mean(v_n), mean_s2hat = mean(v_n1), population = 2 / 3)   # average of each version vs the true variance
```



```{.output}
   mean_S2 mean_s2hat population 
 0.4444444  0.6666667  0.6666667 
```



Dividing by n comes out **too small** on average (0.444 instead of .666), so it's **biased**. Dividing by n − 1 hits .666 exactly. That's why R's `var()` and `sd()` divide by n − 1.
:::

::: {.qstep}
**Precision.** A statistic is **precise** if its sampling distribution is **narrow**, so any one sample's value is likely close to the truth. Compare the mean and the median in the tiny population:



```{.r}
meds <- apply(samples[, 1:3], 1, median)   # the median of each sample (apply(..., 1, ...) works row by row)
c(sd_of_means = sqrt(mean((samples$mean - 4)^2)), sd_of_medians = sqrt(mean((meds - 4)^2)))   # how much means vs medians bounce around 4
```



```{.output}
  sd_of_means sd_of_medians 
    0.4714045     0.7200823 
```



Both are unbiased (both average 4.00), but sample medians bounce around more (0.720 vs .471). The mean is the more precise estimator, one reason it's used so much.
:::

::: {.qnote}
**Analogy:** bias is like a bathroom scale that always reads 2 pounds too light. Precision is how much the reading jumps around each time you step on it.
:::
::::

<details class="check"><summary>Why do R's sd() and var() divide by n − 1?</summary><div>Because dividing by n underestimates the population variance on average; n − 1 makes the sample variance an unbiased estimator.</div></details>

## Page 10: The t, chi-square and F distributions

:::: {.qpage}
::: {.qstep}
Every test turns your result into a **test statistic**: a result measured against its noise. Then it asks: **if nothing were going on, how often would luck give a statistic this big?** To answer, each statistic has its own **distribution**: the pile of values luck alone would produce.

Think of it like a "normal range" on a medical test. A doctor knows what values healthy people usually get; a result far outside that range stands out. Each distribution below is the "normal range" for a test statistic when nothing is going on, so we can see whether our result stands out.

Three distributions cover almost every test in this book.
:::

::: {.qstep}


![The t, chi-square and F distributions, which describe what luck alone produces.](figures/ch09-n09_dists-1.png)


:::

::: {.qstep}
How they differ:

- **t:** symmetric like the normal curve, but with **fatter tails** when samples are small, because the spread is estimated from the data. With large samples it's almost the normal curve. **Used for:** comparing one or two means, correlations and regression slopes.
- **χ² (chi-square):** only positive values, skewed right. **Used for:** counts in categories (Chapter 14).
- **F:** only positive values, skewed right; it's a ratio of two variances. **Used for:** comparing several means (ANOVA) and comparing models.
- **Reading the graphs:** the higher a curve at some value, the more often luck alone produces that value. In the top panel, the grey dashed line is the normal curve; the t curves look like it but with more room in the tails.
- **Degrees of freedom (df)** set each curve's exact shape. They come from the sample size and the number of groups.

:::

::: {.qstep}
**The p-value is a tail area.** The **tail** is the thin end of a curve, far from the middle. The p-value is the share of the curve's area that lies beyond your result: the share of "luck-only" results that would be at least as extreme as yours. Our real results, placed on their distributions:

- the stigma gap: t(562) = 7.24. **What this means:** far out in the tail, where luck almost never reaches, so p-value < .001.
- seeking help by condition: χ²(1) = 13.33, also deep in the tail: p-value < .001.
- willingness across four groups: F(3, 531) = 11.09: p-value < .001.

This helps because every test in the book works the same way. Only the distribution changes.

:::

::: {.qnote}
**Remember:** these are **sampling distributions of test statistics**: what luck alone would produce. Your data don't need to look like them.
:::
::: {.qnext}
These distributions tell us what luck alone looks like. Next: the logic of using them to test a claim.
:::
::::

<details class="check"><summary>Which distribution would you use for a test comparing four groups' means?</summary><div>The F distribution (one-way ANOVA).</div></details>

## Page 11: Running many tests

::: {.qwords}
**New words on this page**

- **Holm correction:** A step-by-step version of Bonferroni that keeps false alarms down but misses fewer real effects.
- **Adjusted p-value:** A p-value made bigger (stricter) to make up for running many tests, so it can still be compared with .05.
:::

:::: {.qpage}
::: {.qstep}
α = 0.05 protects **one** test. **The problem:** run many tests and false alarms pile up, like buying lots of lottery tickets:



![The chance of at least one false alarm grows quickly with the number of tests.](figures/ch09-o10_p7-1.png)



:::

::: {.qformula}
$$P(\text{at least one false alarm}) = 1 - (1 - \alpha)^k$$

| Symbol | Means | Example |
|---|---|---|
| $\alpha$ | false-alarm rate for one test | 0.05 |
| $k$ | number of tests you run | 20 |
| $(1-\alpha)^k$ | chance that **none** of the $k$ tests is a false alarm | 0.95²⁰ = 0.36 |

**In plain English:** Each test has a 95% chance of no false alarm. Run k tests and those 95%s multiply together, shrinking fast. Whatever's left over is your chance of at least one false alarm.

**Does R calculate this for you?** It's one line of arithmetic, `1 - (1 - 0.05)^k`. To protect against it, `p.adjust(pvals, method = "holm")` corrects a set of p-values for you.
:::

::: {.qstep}
**The fix:** adjust the p-values with `p.adjust()`.

- **Holm:** strict and simple. A good default.
- **False discovery rate (BH):** gentler, for exploring many outcomes.

This helps because the whole set of tests keeps its false-alarm rate near 5%.

:::



::: {.qback}
If we had also tested 19 other outcomes, we'd adjust; stigma was our one planned outcome.
:::

::: {.qnext}
Next: a p-value says whether, not how big, and what it doesn't mean.
:::
::::

<details class="check"><summary>You test 10 outcomes where nothing is going on. What's the chance of at least one "significant" result?</summary><div>1 − 0.95¹⁰ = 0.40, a 40% chance.</div></details>

## Page 12: How big? And what a p-value is NOT

::: {.qwords}
**New words on this page**

- **Cohen's d:** The difference between two means in standard-deviation units: 0.2 small, 0.5 medium, 0.8 large.
:::

:::: {.qpage}
::: {.qstep}
A p-value says **whether** there's an effect, not **how big** it is. With huge samples, tiny useless gaps become "significant." So always report an **effect size**.

**Cohen's d** is the gap measured in standard deviations: here d = **0.61**. The groups' averages are about 0.6 SDs apart, a medium effect (rough guide: 0.2 small, 0.5 medium, 0.8 large). This helps because it lets you compare effects across studies and scales. Be careful, though: even a medium effect leaves the two groups **overlapping a lot**.



![The stigma difference between conditions, in standard-deviation units.](figures/ch09-o10_p8-1.png)



:::

::: {.qformula}
$$d = \frac{\bar{x}_1 - \bar{x}_2}{s_{\text{pooled}}}$$

$$s_{\text{pooled}} = \sqrt{\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}}$$

| Symbol | Means | Here |
|---|---|---|
| $d$ | Cohen's *d*: the gap in standard deviations | 0.61 |
| $\bar{x}_1 - \bar{x}_2$ | the gap between the means | 0.42 |
| $s_{\text{pooled}}$ | the two groups' SDs averaged together | 0.69 |
| $n_1, n_2$ | group sizes | 281, 283 |

**In plain English:** The gap between two averages, measured in standard deviations. d = 0.5 means the groups sit half a standard deviation apart.

**Does R calculate this for you?** Not in base R, but `cohen.d()` from the **effsize** package does it in one line. The book also shows the two-line hand version.
:::

::: {.qstep}
A p-value is **not**:

- the chance the null hypothesis is true;
- the chance your result is a fluke;
- the chance it will replicate;
- a measure of how big or important the effect is.

And p > 0.05 does **not** prove "no effect." 
:::

::: {.qstep}
A **confidence interval** answers both questions at once. If 0 is outside the interval, the effect is significant; the interval's width shows how big the effect could be. This helps because it gives you the test **and** the size. Lead with it.

:::



::: {.qsolved}
**Problem solved:** the gap is very unlikely to be luck (*p* < .001), it's medium-sized (Cohen's *d* = 0.61), and the true difference is believably between 0.31 and 0.54 points. The CRMHL program lowered stigma.
:::

::: {.qnext}
Next: from theory to your own data: you only have a sample.
:::
::::

<details class="check"><summary>A news story says p = 0.03 means "only a 3% chance the result is due to chance." What's wrong?</summary><div>The p-value is the chance of data this extreme <b>if</b> nothing were going on, not the chance that nothing is going on.</div></details>

## Page 13: From theory to your own data: you only have a sample

:::: {.qpage}
::: {.qstep}
This chapter explained inference with the population's σ, because it makes the logic easier to see. **In real research you only have a sample.** You never know μ or σ; you estimate them. Here's what changes when you move from the theory to your own data set:

| In the theory (population known) | With your real data (sample only) |
|---|---|
| Population mean, μ | Sample mean, X̄ (R: `mean(x)`) |
| Population SD, σ | Sample SD, ŝ, dividing by n − 1 (R: `sd(x)`) |
| Standard error σ/√n | Estimated standard error ŝ/√n |
| z-test, cut-off ±1.96 | **t-test**, cut-off from the t distribution with df = n − 1 (R: `t.test()`) |
| CI = X̄ ± 1.96 × σ/√n | CI = X̄ ± t × ŝ/√n (R: `t.test(x)$conf.int`) |

**Does it matter?** With large samples, hardly; with small ones, a lot. Here is the counselor's test from this chapter done the real-data way, with the same 100 students:



```{.r}
t.test(sl100, mu = 8.2)       # sample SD and the t distribution: what you'd actually run
```



```{.output}

	One Sample t-test

data:  sl100
t = -2.4972, df = 99, p-value = 0.01417
alternative hypothesis: true mean is not equal to 8.2
95 percent confidence interval:
 7.668803 8.139197
sample estimates:
mean of x 
    7.904 
```



```{.r}
qt(0.975, df = 99)            # t cut-off for n = 100: almost 1.96
```



```{.output}
[1] 1.984217
```



```{.r}
qt(0.975, df = 9)             # for n = 10: much bigger
```



```{.output}
[1] 2.262157
```



With 100 students, the t cut-off (1.984) is almost the same as 1.96, so the z-test answer and the t-test answer barely differ (t = −2.50, p = 0.014). With 10 students, the cut-off is 2.26: using 1.96 would give too many false alarms.

**The rule for your own work:** whenever you estimate the SD from your data (which is always), use the t-based tools: `t.test()`, `lm()`, `aov()`. They do this automatically. The rest of the book does exactly that; Chapter 12 explains the t distribution in detail.
:::

::: {.qnote}
**Analogy:** learning to drive in a simulator (the population is known) before driving on real roads (only a sample). The rules are the same, but on real roads you allow a bit more room for the unexpected; the t distribution is that extra room.
:::
::::

## Page 14: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. The key to statistical inference is the concept of \_\_\_\_\_.</summary><div>the sampling distribution</div></details>

<details class="check"><summary>b. For the population {5, 7, 9}, μ = \_\_\_\_\_ and σ = \_\_\_\_\_.</summary><div>7; √(8/3) ≈ 1.63</div></details>

<details class="check"><summary>c. The sampling distribution of X̄ for that population with n = 4 has \_\_\_\_\_ samples.</summary><div>3⁴ = 81</div></details>

<details class="check"><summary>d. According to the CLT, σ_X̄ = \_\_\_\_\_.</summary><div>σ / √n</div></details>

<details class="check"><summary>e. H₀ is called the \_\_\_\_\_, and its logical opposite is \_\_\_\_\_.</summary><div>null hypothesis; the alternative hypothesis (H_A)</div></details>

<details class="check"><summary>f. The criterion of unlikeliness is called the \_\_\_\_\_ and is usually set at \_\_\_\_\_ or \_\_\_\_\_.</summary><div>alpha level (α); .05; .01</div></details>

<details class="check"><summary>g. The most unlikely values fall in the \_\_\_\_\_ of a sampling distribution.</summary><div>tails</div></details>

<details class="check"><summary>h. If α = .05, z must exceed \_\_\_\_\_ to reject a non-directional H₀.</summary><div>±1.96</div></details>

<details class="check"><summary>i. p(rejecting H₀ | H₀ is true) is a \_\_\_\_\_, and its probability is \_\_\_\_\_.</summary><div>Type I error; α</div></details>

<details class="check"><summary>j. p(not rejecting H₀ | H₀ is false) is a \_\_\_\_\_, symbolized \_\_\_\_\_.</summary><div>Type II error; β</div></details>

<details class="check"><summary>k. 1 − β is the \_\_\_\_\_ of a test.</summary><div>power</div></details>

<details class="check"><summary>l. The three power factors under the researcher's control are \_\_\_\_\_.</summary><div>sample size, the α level, and one- vs. two-tailed testing (and, partly, measurement precision)</div></details>

<details class="check"><summary>m. An unbiased estimator is one whose \_\_\_\_\_ equals the parameter.</summary><div>expected value (average across all samples)</div></details>

<details class="check"><summary>n. The median is an unbiased estimator of the population median, but not as \_\_\_\_\_ as the mean.</summary><div>precise</div></details>

**2. Sleep by gender.** Treat each group below as a random sample, and use its SD as σ (as on the z-test page). Then check each answer the real-data way with `t.test(x, mu = 8.2)`; with groups this large, the two agree.



|Group |   n| Mean|   SD|
|:-----|---:|----:|----:|
|girl  | 302| 7.95| 1.22|
|boy   | 276| 7.89| 1.16|



(a) Write non-directional hypotheses for each group, testing whether the mean is 8.2 hours. (b) Test each at α = .05. (c) Give the 90% confidence interval for each.

<details class="check"><summary>Answer</summary><div>



|Group |Std. error |z     |Decision  |90% CI       |t-test p (real-data way) |
|:-----|:----------|:-----|:---------|:------------|:------------------------|
|girl  |0.070      |−3.60 |reject H₀ |7.83 to 8.06 |< .001                   |
|boy   |0.070      |−4.46 |reject H₀ |7.78 to 8.00 |< .001                   |



(a) For each group, H₀: μ = 8.2 and H_A: μ ≠ 8.2. In R, for girls: `x <- survey$sleep_hrs[survey$gender == "girl"]; se <- sd(x) / sqrt(length(x)); (mean(x) - 8.2) / se`. A group is significantly different from 8.2 when |z| > 1.96; equivalently, 8.2 falls outside its 95% interval. The last column shows `t.test(x, mu = 8.2)`, the version you'd run on real data: it leads to the same decisions.

</div></details>

::: {.qwrong}
**What could go wrong?** **Misreading the p-value.** It is not the chance that nothing is going on, and p > .05 does not prove there's no effect (you may just need more data). A p-value only says how surprising your data would be if nothing were going on.
:::

## Do it in R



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



```{.r}
power.t.test(delta = 0.5, sd = 1, power = 0.80)$n
```



```{.output}
[1] 63.76576
```



```{.r}
p.adjust(c(0.001, 0.012, 0.021, 0.04, 0.30), method = "holm")
```



```{.output}
[1] 0.005 0.048 0.063 0.080 0.300
```



::: {.box .code}
Here's what each part does:

- `t.test(outcome ~ group, data = ...)` compares the outcome between two groups. Read `~` as "by." It prints *t*, df (degrees of freedom), the p-value, a 95% CI (confidence interval) and the group means.
- `power.t.test()` solves for whatever you leave out. Here `n` is missing, so it gives the students needed per group to detect a 0.5-SD effect with 80% power.
- `p.adjust(p, method = "holm")` corrects a set of p-values for running several tests. Compare each adjusted value with 0.05.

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

- A **sampling distribution** shows the values a statistic takes across all possible random samples of a given size. For a tiny population you can list them all; for real ones, theory takes over.
- The **Central Limit Theorem:** the sampling distribution of the mean tends toward normal (even for skewed data), is centered on μ, and has a **standard error** of σ/√n.
- **Hypothesis testing**, step by step: (1) state the null hypothesis (H₀, "nothing has changed") and the alternative (H~A~); (2) choose α, usually .05; (3) ask where your sample result would fall if H₀ were true, for example with a **z-test**; (4) if it lands in the extreme tails (the **area of rejection**), reject H₀. A two-tailed test watches both tails; a one-tailed test watches one, and must be chosen before seeing the data.
- **Confidence interval:** sample mean ± z × standard error (z = 1.645 for 90%, 1.96 for 95%). It gives a range of believable values for the population mean. "95%" means 95 out of 100 intervals built this way would include the true mean.
- A **Type I error** is a false alarm (rejecting H₀ when it's true); its chance is α. A **Type II error** is a miss (keeping H₀ when it's false); its chance is β. **Power** (1 − β) is the chance of catching a real effect. It goes up with bigger effects, less spread in the scores, bigger samples, a less strict α, and a correctly chosen one-tailed test.
- Good estimators are **unbiased** (the mean; variance with n − 1) and **precise** (the mean beats the median).
- "Significant" means unlikely to be chance, not important. Always report an **effect size** and a confidence interval, and adjust when running **many tests**.
- **With real data you only have a sample:** you never know σ, so you estimate it with the sample SD (ŝ, dividing by n − 1) and use the t distribution: `t.test()` for tests and confidence intervals. With large samples, t and z give almost the same answer; with small samples, only t is right.

::: {.qnext}
**Next chapter:** Chapter 11 shows how to check the assumptions that every test leans on.

[Go to Chapter 11 →](10-assumptions.html)
:::
