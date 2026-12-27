

Chapter 10 showed the logic of testing a hypothesis about a population, but it cheated a little: it treated the sample's standard deviation as if it were the population's. This chapter fixes that, using the **t distribution**, and then does the same kind of test for **proportions** (percentages of "yes" answers). It's called **single-sample inference** because each test uses one sample to learn about one population value. Chapter 13 compares two samples.

::: {.qnote}
**The whole chapter in one breath:** when we estimate the population SD from a sample, our test statistic follows a **t distribution** instead of the normal curve. The t distribution has fatter tails, especially for small samples, so results have to be a bit more extreme to count. The **one-sample t-test** compares a sample mean with a fixed number. For proportions, the **binomial test** and the **large-sample z-test** compare a sample's share of "yes" answers with a fixed share.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's questions:**

1. On school nights, do our students sleep the 9 hours that sleep guidelines recommend for this age (9 to 12 hours)?
2. Suppose a national report says 25% of middle-school students have sought help for their mental health. Is the share in our district different? (Here, 25% is just the comparison value we chose to test against.)

**The variables we'll use:**

- `sleep_hrs`: hours of sleep on a school night. *Coded:* hours, e.g. 7.5
- `sought_help`: whether the student actually went for help. *Coded:* 0 = no, 1 = yes

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id | sleep_hrs| sought_help|
|:----------|---------:|-----------:|
|ID001      |       6.4|           0|
|ID002      |       8.5|           1|
|ID003      |      10.0|          NA|
|ID004      |       8.9|           0|
|ID061      |       8.8|           0|
|ID062      |       7.1|           0|
|ID063      |       6.5|           0|
|ID064      |       8.2|           1|


:::

::: {.qroad}
**The steps in this chapter.** You'll meet the one-sample t-test and one-proportion z-test. Every one of them is done in the same order:

1. **Name your variables:** which is the outcome, and is it a number or a category? *(Page 1)*
2. **Look at the data before testing:** check the variable types, the shape (normal, or a large sample), outliers, and that each student is counted once. *(Page 5)*
3. **Run the test** in R. *(Pages 7, 8, 9)*
4. **Read the results:** the test value, p-value and confidence interval, then the effect size. *(Pages 5, 6, 7)*
5. **Write it up.** *(Page 12)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how a test works rather than a step you do. The last page answers these questions with our real data, following the steps one by one, with the R code and output for each test.
:::

## Page 1: Step 1 · Which test fits your variables?

:::: {.qpage}
::: {.qstep}
Ask one question about your design, and it tells you which test to use:

<svg class="qfig" viewBox="0 0 360 250" role="img" aria-label="Decision tree for choosing a t-test">
<g font-family="Comic Neue, Comic Relief, sans-serif" font-size="14" text-anchor="middle">
<rect x="70" y="8" width="220" height="40" rx="12" fill="#fff" stroke="#323232" stroke-width="2"/>
<text x="180" y="33" font-weight="700">What are you comparing?</text>
<path d="M120 48 Q70 70 60 100" fill="none" stroke="#323232" stroke-width="1.8" stroke-dasharray="4 4"/>
<path d="M180 48 L180 100" fill="none" stroke="#323232" stroke-width="1.8" stroke-dasharray="4 4"/>
<path d="M240 48 Q290 70 300 100" fill="none" stroke="#323232" stroke-width="1.8" stroke-dasharray="4 4"/>
<text x="60" y="118" fill="#646464">one group vs</text><text x="60" y="134" fill="#646464">a fixed number</text>
<text x="180" y="118" fill="#646464">same people,</text><text x="180" y="134" fill="#646464">measured twice</text>
<text x="300" y="118" fill="#646464">two separate</text><text x="300" y="134" fill="#646464">groups</text>
<rect x="8" y="150" width="104" height="52" rx="12" fill="#e9f3f9" stroke="#2f86b8" stroke-width="2.5"/>
<rect x="128" y="150" width="104" height="52" rx="12" fill="#fdf1e3" stroke="#e07b00" stroke-width="2.5"/>
<rect x="248" y="150" width="104" height="52" rx="12" fill="#e8f6ee" stroke="#1f9d55" stroke-width="2.5"/>
<text x="60" y="173" font-weight="700" fill="#2f86b8">One-sample</text><text x="60" y="191" fill="#2f86b8">t-test</text>
<text x="180" y="173" font-weight="700" fill="#e07b00">Paired</text><text x="180" y="191" fill="#e07b00">t-test</text>
<text x="300" y="173" font-weight="700" fill="#1f9d55">Independent</text><text x="300" y="191" fill="#1f9d55">(Welch) t-test</text>
<text x="60" y="226" font-size="12" fill="#646464">sleep vs 9 hours</text>
<text x="180" y="226" font-size="12" fill="#646464">knowledge before</text><text x="180" y="241" font-size="12" fill="#646464">and after</text>
<text x="300" y="226" font-size="12" fill="#646464">CRMHL vs control</text>
</g></svg>
:::

::: {.qwhy}
**Why a t-test at all?**

- ✔ The outcome is a **number** (sleep hours, knowledge score, willingness 1–7).
- ✔ We're comparing **averages**.
- ✔ There are at most **two** groups or **two** time points.

With three or more groups, use ANOVA (Ch 15); with a yes/no outcome, chi-square (Ch 14).
:::

::: {.qstep}
All three compute the same thing: the **t-test value** = difference ÷ standard error of that difference. Each asks "how many times bigger than luck is this difference?"

- **The only differences:** **which** difference they test, and **how** they measure its noise.

:::



::: {.qback}
Our three checks: sleep vs a 9-hour benchmark (one-sample), knowledge before vs after (paired), willingness in CRMHL vs control (independent).
:::

::: {.qnext}
You can pick the test. Next: why all three are *t*-tests rather than z-tests. (Short answer: because we only have a sample.)
:::
::::

<details class="check"><summary>Stigma measured before and after the program for the same students. Which t-test?</summary><div>Paired: the same people, measured twice.</div></details>

## Page 2: Idea · Why a t-test? Because we only have a sample

:::: {.qpage}
::: {.qstep}
Every test in the rest of the book follows the same four steps from Chapter 10. The details change; the logic doesn't.

**Testing a hypothesis:**

1. State the null hypothesis (H₀) and the alternative (H~A~), and choose an α level (usually .05).
2. Get a random (or at least representative) sample from the population.
3. Use the sampling distribution of your statistic to find how likely your sample result would be if H₀ were true (the p-value).
4. If that probability is less than α, reject H₀. Otherwise, don't reject it.

**Estimating a population value with a confidence interval:**

1. Get a random or representative sample, and choose a confidence level (like 90% or 95%).
2. Compute the statistic that estimates the population value (like the sample mean).
3. Use the sampling distribution of that statistic to build the interval around it.
:::

::: {.qnote}
**Analogy:** these steps are like a recipe you'll cook over and over with different ingredients. Once you know the recipe, each new test is just a new ingredient.
:::
::::

## Page 3: Step 3 · One group vs a fixed number

:::: {.qpage}
::: {.qstep}
The Central Limit Theorem says the standard error of the mean is σ/√n, where σ is the **population** SD. But we almost never know σ. (If we knew everything about the population, we wouldn't need a sample!) So we estimate it from the sample with ŝ ("s-hat"), the sample SD that divides by n − 1, which is what R's `sd()` gives. That gives the **estimated standard error of the mean**:

$$s_{\bar{X}} = \frac{\hat{s}}{\sqrt{n}}$$

The new symbol s~X̄~ replaces σ~X̄~ as a reminder that it's an **estimate**.
:::

::: {.qstep}
**Why that matters.** Compare the two versions of the test statistic:

- With the true standard error: (X̄ − μ) ÷ σ~X̄~. The bottom is a fixed number, the same for every sample, so this follows the normal curve.
- With the estimated standard error: (X̄ − μ) ÷ s~X̄~. Now the bottom **changes from sample to sample**, because each sample gives a slightly different SD.

Sometimes the estimate is too small, which makes the result look bigger than it should; sometimes it's too big. All that extra wobble piles up more values in the middle **and** in the tails. The result follows a different curve: the **t distribution**. It was worked out by William Gosset, a chemist at the Guinness brewery in Dublin, who published under the pen name "Student," so it's often called **Student's t**.



![The normal curve compared with two t distributions. Small samples (n = 5) give a t curve with a lower peak and fatter tails; with n = 10 it's already closer to normal.](figures/ch11-c11_t-1.png)



The t distribution is centered on 0 like the normal curve, but it's a bit "pointier" with more area out in the tails (statisticians call that **leptokurtic**). The smaller the sample, the fatter the tails. As samples get bigger, the sample SD gets more stable, and the t curve gets closer to normal; by about n = 25 the two are almost the same.
:::

::: {.qnote}
**Analogy:** measuring with a ruler you made yourself, instead of an official one. Your ruler is probably close, but it might be a little off, so you allow extra room for error. The t distribution's fatter tails are that extra room.
:::
::::

<details class="check"><summary>Why does the t distribution have fatter tails than the normal curve?</summary><div>Because the standard error is estimated from the sample, and that estimate is sometimes too small, which pushes some results farther out into the tails.</div></details>

## Page 4: Idea · The one-sample t-test by hand

:::: {.qpage}
::: {.qstep}
The exact shape of a t distribution depends on its **degrees of freedom (df)**: the number of values in the sample that are **free to vary** when estimating something.

Take 5 students' sleep hours. To estimate the mean, all 5 values contribute freely, so the mean is based on 5 independent pieces of information. Now estimate the SD. First we find each student's distance from the sample mean:



```{.r}
sl5 <- survey |> slice(1:5) |> pull(sleep_hrs)   # the first 5 students' sleep
sl5
```



```{.output}
[1]  6.4  8.5 10.0  8.9  9.2
```



```{.r}
dev <- sl5 - mean(sl5)                          # each student's distance from the mean
round(dev, 2)
```



```{.output}
[1] -2.2 -0.1  1.4  0.3  0.6
```



```{.r}
sum(dev)                                        # the distances always add up to 0
```



```{.output}
[1] 1.776357e-15
```



The distances from the mean **always add up to 0**. So once you know any 4 of them, the fifth is fixed: it has to be whatever makes the total 0. Only 4 are free to vary. The SD is based on n − 1 = **4 degrees of freedom**.
:::

::: {.qstep}
For a one-sample t-test, **df = n − 1**. In other tests, df can be n − 2, n − 3 and so on, depending on how many things are estimated from the data along the way. The rule of thumb: df = the sample size minus the number of things you had to estimate first.
:::

::: {.qnote}
**Analogy:** five friends split a $50 bill. Once four have said what they're paying, the fifth has no choice; their share is whatever's left. Four friends were "free to choose."
:::
::::

<details class="check"><summary>A sample has 20 students. What are the degrees of freedom for a one-sample t-test?</summary><div>20 − 1 = 19.</div></details>

## Page 5: Step 4 · Reading the interval: the t distribution

:::: {.qpage}
::: {.qstep}
::: {.qstudy}
**Living up to the claim?**

The CRMHL program's developers claim that students who complete it score, on average, **at least 5.0** on willingness to seek help (a 1-to-7 scale). This claim is made up for the example. A counselor at CRMHL school S12 doubts it. She takes the first 14 students from her school who answered the survey:

4, 3, 5, 6, 5, 7, 3, 4, 5, 4, 4, 5, 2, 4

Mean X̄ = 4.36, SD ŝ = 1.28, n = 14.
:::
:::

::: {.qstep}
**Assumptions.** The t-test needs:

1. **Numerical data:** willingness is a number. ✓
2. **A random sample** from the population. These 14 students aren't a random sample of all CRMHL students, so the results apply most clearly to this school.
3. **A roughly normal population.** With small samples, it helps if the scores aren't heavily lopsided. One-peaked, not-too-skewed data are usually fine.

**Step 1: hypotheses.** The counselor only wants to know whether students score **below** the claim, so she uses directional hypotheses, with α = .05:

- **H₀:** μ ≥ 5.0
- **H~A~:** μ < 5.0

:::

::: {.qstep}
**Steps 2–3: the test statistic.** First the estimated standard error:

$$s_{\bar{X}} = \frac{\hat{s}}{\sqrt{n}} = \frac{1.28}{\sqrt{14}} = 0.341$$

Then the t-test value, written t~X̄~ because it tests a sample mean:

$$t_{\bar{X}} = \frac{\bar{X} - \mu_{H_0}}{s_{\bar{X}}} = \frac{4.36 - 5.00}{0.341} = −1.88$$
:::

::: {.qstep}
**Step 4: compare with the critical value.** Now we need the cut-off from a t distribution with df = 14 − 1 = 13. Older books use a printed table; R uses `qt()` ("quantile of t"):



```{.r}
qt(0.05, df = 13)       # one-tailed cut-off: the lowest 5% of the t distribution
```



```{.output}
[1] -1.770933
```



```{.r}
qt(0.975, df = 13)      # two-tailed cut-off: 2.5% in each tail
```



```{.output}
[1] 2.160369
```



The one-tailed cut-off is **−1.77**. That's farther out than the normal curve's −1.65, because the t distribution's fatter tails mean you have to go farther to reach the most extreme 5%. Our t = −1.88 goes past −1.77 (Figure 11.2), so the counselor **rejects H₀**: students at her school seem to score below the claimed 5.0.



![The t distribution with df = 13. The shaded area is the lowest 5% (the area of rejection); the orange line is the counselor's t-test value.](figures/ch11-c11_rej-1.png)



Notice that with a **two-tailed** test, the cut-off would be ±2.16, and −1.88 wouldn't reach it. The choice of hypotheses, made **before** looking at the data, decided the outcome.
:::

::: {.qnote}
**Analogy:** the critical value is a finish line. With a small sample (a less reliable ruler), the finish line moves a little farther away, so your result has to run farther to cross it.
:::
::::

<details class="check"><summary>For a one-tailed t-test with df = 13 and α = .05, what t-test value do you need to pass?</summary><div>−1.77 (in the predicted direction).</div></details>

## Page 6: Step 4 · Intervals for percentages, and sample size

:::: {.qpage}
::: {.qstep}
Having rejected the claim, the counselor wants an estimate of her school's actual average. The sample mean, 4.36, is the point estimate. For a 90% confidence interval, Chapter 10 used X̄ ± 1.65 × σ~X̄~. Now that the standard error is estimated, we swap in the t distribution's cut-off (for df = 13, two-tailed, 90%) instead of 1.65:

$$CI = \bar{X} \pm t \times s_{\bar{X}}$$



```{.r}
qt(0.95, df = 13)       # t cut-off for a 90% interval (5% in each tail)
```



```{.output}
[1] 1.770933
```



90% CI = 4.36 ± 1.77 × 0.341 = 4.36 ± 0.60 = **3.75 to 4.96**

We can be 90% confident that the interval from 3.75 to 4.96 includes her school's true average. The interval doesn't include 5.0, which matches rejecting H₀ with the one-tailed test at α = .05.
:::

::: {.qnote}
**Analogy:** the same fishing net as before, but cast a little wider because we're less sure of the water (we had to estimate the SD).
:::
::::

::: {.qtip}
**Tip:** `t.test(x, mu = 9)` tests whether the average of x differs from 9. Change `mu` to whatever benchmark you care about.
:::

## Page 7: Step 3 · One percentage vs a benchmark

:::: {.qpage}
::: {.qstep}
R does all of this in one line with `t.test()`. Here's a second school: 8 students from CRMHL school S10, tested against the same claim.



```{.r}
s10 <- survey |>
  filter(school_id == "S10", !is.na(help_intent)) |>   # school S10, students who answered
  slice(1:8) |>                                         # the first 8
  pull(help_intent)
s10
```



```{.output}
[1] 3 5 4 7 1 5 5 4
```



```{.r}
mean(s10); sd(s10)
```



```{.output}
[1] 4.25
```



```{.output}
[1] 1.752549
```



```{.r}
t.test(s10, mu = 5, alternative = "less")    # H0: mu >= 5, HA: mu < 5
```



```{.output}

	One Sample t-test

data:  s10
t = -1.2104, df = 7, p-value = 0.1327
alternative hypothesis: true mean is less than 5
95 percent confidence interval:
     -Inf 5.423918
sample estimates:
mean of x 
     4.25 
```



- `mu = 5` is the value in H₀.
- `alternative = "less"` makes it a one-tailed test in the "below" direction. Use `"greater"` for above, or leave it out for two-tailed.
- For a 90% interval, add `conf.level = 0.90`. (With a one-tailed test, R reports a one-sided interval, which is why one end shows `-Inf`; leave out `alternative` to get the usual two-sided one.)

This time t = −1.21 and p = .133, above .05, so we **don't reject H₀**. School S10's average of 4.25 is below 5.0, but with only 8 students, a gap like that could easily be chance. Not rejecting H₀ doesn't prove the claim is true; it means this small sample can't tell.
:::

::: {.qnote}
**Analogy:** a blurry photo of a far-off sign. You can't make out what it says, but that doesn't mean the sign is blank. A bigger sample is a sharper camera.
:::
::::

## Page 8: Idea · The one-proportion z-test by hand

:::: {.qpage}
::: {.qstep}
Some questions are about **percentages**, not averages: what share of students sought help? When a variable has just two values (yes/no), the **sample proportion** is

$$P = \frac{\text{number in the category}}{\text{total number of cases}}$$

The share in the other category is Q = 1 − P. In the population, the matching values are written with small letters, p and q. (Don't mix up this p, the population proportion, with a p-value!)
:::

::: {.qstep}
::: {.qstudy}
**More students reaching out?**

Suppose a national survey found that **25%** of middle-school students sought help for a mental health concern in a year (a made-up figure for this example). Do CRMHL students differ? We take a random sample of 60 CRMHL students: **24** of them sought help, so P = 24/60 = **.400**.
:::

- **H₀:** p = .25
- **H~A~:** p ≠ .25 (two-tailed, because a difference either way would interest us)
- α = .05

The **binomial test** (Chapter 9's binomial theorem) computes the exact probability of results like ours if p really were .25. It assumes the students' answers are independent of each other.



```{.r}
binom.test(24, n = 60, p = 0.25, conf.level = 0.90)   # 24 "yes" out of 60, tested against .25
```



```{.output}

	Exact binomial test

data:  24 and 60
number of successes = 24, number of trials = 60,
p-value = 0.01064
alternative hypothesis: true probability of success is not equal to 0.25
90 percent confidence interval:
 0.2933249 0.5143509
sample estimates:
probability of success 
                   0.4 
```



p = .011, below .05, so we **reject H₀**: CRMHL students seem to seek help more often than the 25% benchmark. The 90% interval for their true proportion runs from .293 to .514.
:::

::: {.qnote}
**Analogy:** if a coin that should land heads 25% of the time lands heads 24 times in 60 flips (40%), you'd start to suspect the coin. The binomial test says exactly how suspicious to be.
:::
::::

## Page 9: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
With a big enough sample, the sampling distribution of P is close to a normal curve, so we can use a z-test. The big advantage: you only need the sample proportion and n, not the raw data. "Big enough" means both n × p and n × q are above 5. Here 60 × .25 = 15 and 60 × .75 = 45. ✓

If H₀ is true, the sampling distribution of P has mean p and standard deviation

$$\sigma_P = \sqrt{\frac{p \times q}{n}} = \sqrt{\frac{.25 \times .75}{60}} = .056$$

and the test statistic is

$$z_P = \frac{P - p}{\sigma_P} = \frac{.400 - .25}{.056} = 2.68$$

z = 2.68 is beyond ±1.96, so we **reject H₀**, the same decision as the binomial test.
:::

::: {.qstep}
**A confidence interval for p.** Having rejected p = .25, we can't use .25 to build the interval. Instead we estimate the standard error from the sample, using P and Q:

$$s_P = \sqrt{\frac{P \times Q}{n}} = \sqrt{\frac{.400 \times .600}{60}} = .063$$

90% CI = P ± 1.65 × s~P~ = .400 ± 1.65 × .063 = **.296 to .504**

Check that n × P and n × Q are both above 5 (24 and 36). ✓ The interval is close to the binomial test's.



```{.r}
prop.test(24, n = 60, p = 0.25, correct = FALSE, conf.level = 0.90)   # the z-test (R reports χ², which is z squared)
```



```{.output}

	1-sample proportions test without continuity
	correction

data:  24 out of 60, null probability 0.25
X-squared = 7.2, df = 1, p-value = 0.00729
alternative hypothesis: true p is not equal to 0.25
90 percent confidence interval:
 0.3024626 0.5061668
sample estimates:
  p 
0.4 
```



R's `prop.test()` reports `X-squared`, which is just z²: 2.68² = 7.20.
:::

::: {.qnote}
**Analogy:** the binomial test counts every possible outcome exactly, like counting every grain of sand. The large-sample test approximates with a smooth curve, like estimating the sand by the bucketful. With enough sand, the bucket estimate is plenty accurate.
:::
::::

## Page 10: Intervals for proportions, and sample size




:::: {.qpage}
::: {.qstep}
179 of 564 students sought help, so the sample proportion is **p̂ = 0.317** (about 32%). Its standard error is √(p̂(1 − p̂) ÷ n), and `prop.test()` gives a good interval:



```{.r}
prop.test(179, 564, correct = FALSE)$conf.int
```



```{.output}
[1] 0.2803079 0.3569148
attr(,"conf.level")
[1] 0.95
```



:::

::: {.qwhy}
**Why a proportion interval here?**

- ✔ The outcome is **yes or no** (sought help), so the number we estimate is a **percentage**, not an average of scores.

:::


::: {.qformula}
$$\hat{p} \pm 1.96 \sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}$$

| Symbol | Means | Here |
|---|---|---|
| $\hat{p}$ | the sample proportion | 0.317 |
| $n$ | sample size | 564 |
| square-root part | the standard error of a proportion | 0.020 |
| $1.96$ | the 95% multiplier from the normal curve | |

**Does R calculate this for you?** Yes: `prop.test(x, n)` or `binom.test(x, n)` prints a confidence interval for a percentage (theirs are slightly more accurate than this simple formula).
:::

::: {.qread}

[95 percent confidence interval: 0.2803 0.3569; sample estimate p = 0.3174]{.rsays}

| R says | In plain English |
|---|---|
| p = 0.317 | 31.7% of students sought help. |
| CI 0.280 to 0.357 | The true share is believably 28% to 36%. |

**In APA 7:**

> Of the 564 students, 179 (31.7%) sought help from a counselor, 95% CI [28.0%, 35.7%].
:::

::: {.qstep}
**How many people do you need?** For a poll with a margin of error of ±3 percentage points: n = 1.96² × 0.5 × 0.5 ÷ 0.03² ≈ **1,068**. To pin a percentage down to ±3 points, you need about 1,000 people. This helps because it's why national polls survey about 1,000 people.

:::




::: {.qback}
The same logic gives a 95% CI (confidence interval) for the share who sought help: 28% to 36%.
:::

::: {.qnext}
We can put an interval around a percentage. Next: testing a percentage against a benchmark.
:::
::::

<details class="check"><summary>To halve a poll's margin of error, how much bigger must the sample be?</summary><div>About 4 times bigger (the square root again).</div></details>

## Page 11: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. In the four steps of hypothesis testing, the third step uses the \_\_\_\_\_ of the statistic.</summary><div>sampling distribution</div></details>

<details class="check"><summary>b. The problem glossed over in Chapter 10 was that we didn't know \_\_\_\_\_.</summary><div>σ, the population standard deviation</div></details>

<details class="check"><summary>c. When σ~X̄~ is estimated from ŝ and n is small, (X̄ − μ) ÷ s~X̄~ is not \_\_\_\_\_ in shape.</summary><div>normal</div></details>

<details class="check"><summary>d. Compared with the normal curve, the t distribution is \_\_\_\_\_, because \_\_\_\_\_.</summary><div>leptokurtic (pointier, with fatter tails); the estimated standard error varies from sample to sample</div></details>

<details class="check"><summary>e. In estimating μ from a sample, df = \_\_\_\_\_; in estimating σ, df = \_\_\_\_\_.</summary><div>n; n − 1, because the distances from the mean must add up to 0</div></details>

<details class="check"><summary>f. For a two-tailed test, t = 2.06 with df = 7 and α = .05. Do you reject H₀?</summary><div>No: the critical value for df = 7 is ±2.36 (`qt(0.975, 7)`).</div></details>

<details class="check"><summary>g. In a binomial test, P = \_\_\_\_\_ and Q = \_\_\_\_\_.</summary><div>the share in the category of interest; 1 − P</div></details>

<details class="check"><summary>h. The main advantage of the large-sample test of a proportion is \_\_\_\_\_.</summary><div>you only need the sample proportion and n, not the raw data</div></details>

**2. Sleep.** A school pamphlet claims middle-school students sleep only 7.5 hours a night (a made-up claim). Take a random sample of 16 students: `set.seed(16); x <- sample(survey$sleep_hrs, 16)`. (a) Test H₀: μ = 7.5 at α = .05 (two-tailed). (b) Give the 90% confidence interval.

<details class="check"><summary>Answer</summary><div>



The sample mean is 8.49 (SD 1.21). `t.test(x, mu = 7.5)` gives t(15) = 3.26, p = .005: reject H₀; these students sleep a different amount than the pamphlet says. `t.test(x, conf.level = 0.90)` gives a 90% interval of 7.96 to 9.02.

</div></details>

**3. Counselor visits.** Using all students, test whether the average number of counselor visits differs from 1.0. Describe the data first. Is a t-test reasonable here?

<details class="check"><summary>Answer</summary><div>

Counselor visits average 1.37 (SD 2.44) and are very right-skewed. With 600 students, the Central Limit Theorem makes the sampling distribution of the mean close to normal, so the t-test is still reasonable. `t.test(survey$counselor_visits, mu = 1)` gives t = 3.68, p = .000. (For a small, skewed sample, use a rank-based test instead: Chapter 21.)

</div></details>

**4. A proportion.** Of the 283 CRMHL students who answered, 110 sought help. A district goal is 30% (made up). (a) Write non-directional hypotheses. (b) Check n × p and n × q. (c) Run the large-sample test and give the 90% CI.

<details class="check"><summary>Answer</summary><div>



(a) H₀: p = .30; H~A~: p ≠ .30. (b) 283 × .30 = 84.9 and 283 × .70 = 198.1, both above 5. (c) P = .389, z = (.389 − .30) ÷ .027 = 3.26: reject H₀. 90% CI: .341 to .436. In R: `prop.test(kc, nc, p = 0.30, correct = FALSE, conf.level = 0.90)`.

</div></details>

## Summary

- The **four steps** of a test and the **three steps** of a confidence interval stay the same for every test in the book.
- We almost never know σ, so we estimate it with ŝ and get the **estimated standard error**, s~X̄~ = ŝ/√n.
- With an estimated standard error, the test statistic follows the **t distribution**: centered on 0 like the normal curve, but with fatter tails, especially for small samples. Its shape depends on the **degrees of freedom**; for one sample, df = n − 1. By about n = 25, it's almost normal.
- The **one-sample t-test**: t = (X̄ − μ) ÷ s~X̄~, compared with a cut-off from `qt()`. In R: `t.test(x, mu = ...)`, adding `alternative = "less"` or `"greater"` for a one-tailed test.
- A confidence interval for μ: X̄ ± t × s~X̄~, with t from the t distribution instead of 1.65 or 1.96.
- For **proportions**: P = number in the category ÷ n, and Q = 1 − P. The **binomial test** (`binom.test()`) gives an exact p-value. With a big enough sample (n × p and n × q both above 5), the **large-sample z-test** works: z = (P − p) ÷ √(pq/n). Its interval is P ± z × √(PQ/n). In R: `prop.test(..., correct = FALSE)`.
- Not rejecting H₀ doesn't prove it's true; small samples often can't tell.

## Page 12: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
This chapter has two tests, so there are two short projects, each following the same five steps.
:::

::: {.qstep}
### Project A: Do our students get 9 hours of sleep?

**Our question:** On school nights, do our students sleep the 9 hours that sleep guidelines recommend for this age (9 to 12 hours)?

**Why a one-sample t-test?** One group, one **number** (hours of sleep), and a **fixed number** to compare with (9). Our hypotheses:

- **H₀:** the population's average sleep is 9 hours (μ, "mu", = 9).
- **H₁:** it isn't 9 hours (μ ≠ 9).
- **α = .05.**

**Step 1 · Name your variables.** `sleep_hrs`, a number (hours). The benchmark is 9.

**Step 2 · Look at the data before testing.**



```{.r}
summary(survey$sleep_hrs)
```



```{.output}
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
  4.500   7.100   7.900   7.914   8.800  12.000 
```



```{.r}
par(mfrow = c(1, 2))
ggplot(survey, aes(sleep_hrs)) + geom_histogram(binwidth = 0.5) + labs(x = "Hours of sleep", y = "Students")
```



![](figures/ch11-p11_a-1.png)



```{.r}
qqnorm(survey$sleep_hrs, main = ""); qqline(survey$sleep_hrs)
par(mfrow = c(1, 1))
```



![](figures/ch11-p11_a-2.png)



**What we see:** all 600 students answered. Sleep runs from 4.5 to 12 hours, with no impossible values like 24. The histogram is hill-shaped and the Q-Q points sit close to the line, so the data are roughly normal (and with 600 students, mild skew wouldn't matter anyway). Each student is counted once. All checks **pass**.

**Step 3 · Run the test.**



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



**Step 4 · Read the results.** The average is 7.91 hours (SD = 1.19). The t-test value is −22.45 with 599 degrees of freedom, and p < .001. The 95% confidence interval for the average, 7.82 to 8.01 hours, is nowhere near 9. We **reject H₀**.

How big is the gap?



```{.r}
effectsize::cohens_d(survey$sleep_hrs, mu = 9)
```



```{.output}
Cohen's d |         95% CI
--------------------------
-0.92     | [-1.01, -0.82]

- Deviation from a difference of 9.
```



d = −0.92, a **large** effect: students sleep almost a full standard deviation less than recommended.

**Step 5 · Answer the question in plain words.** No. On average, our students sleep about 7.9 hours on school nights, about an hour short of the recommended 9.

> Students slept less than the recommended 9 hours (*M* = 7.91, *SD* = 1.19), *t*(599) = −22.45, *p* < .001, 95% CI [7.82, 8.01], *d* = −0.92.
:::

::: {.qstep}
### Project B: Is the share who sought help different from 25%?

**Our question:** Suppose a national report says 25% of middle-school students have sought help for their mental health. Is the share in our district different? (Here, 25% is just the comparison value we chose to test against.)

**Why a one-proportion z-test?** One group, one **yes/no** variable, and a **benchmark percentage**. Our hypotheses:

- **H₀:** the population share is 25% (*p* = .25).
- **H₁:** it isn't.
- **α = .05.**

**Step 1 · Name your variables.** `sought_help`, yes/no (0 = no, 1 = yes). The benchmark is 0.25.

**Step 2 · Look at the data before testing.**



```{.r}
table(survey$sought_help, useNA = "ifany")
```



```{.output}

   0    1 <NA> 
 385  179   36 
```



```{.r}
n <- sum(!is.na(survey$sought_help))
c(expected_yes = n * 0.25, expected_no = n * 0.75)
```



```{.output}
expected_yes  expected_no 
         141          423 
```



**What we see:** 179 students said yes and 385 said no; 36 didn't answer. If the benchmark were true, we'd expect about 141 yeses and 423 nos. Both are well above 10, so the test's condition **passes**. Each student is counted once.

**Step 3 · Run the test.**



```{.r}
x <- sum(survey$sought_help == 1, na.rm = TRUE)
prop.test(x, n, p = 0.25, correct = FALSE)
```



```{.output}

	1-sample proportions test without continuity
	correction

data:  x out of n, null probability 0.25
X-squared = 13.655, df = 1, p-value = 0.0002197
alternative hypothesis: true p is not equal to 0.25
95 percent confidence interval:
 0.2803079 0.3569148
sample estimates:
        p 
0.3173759 
```



**Step 4 · Read the results.** 31.7% of our students had sought help. The test gives χ²(1) = 13.65 (that's the z-test value squared), p < .001. The 95% confidence interval for the share runs from 28.0% to 35.7%, which doesn't include 25%. We **reject H₀**.

**Step 5 · Answer the question in plain words.** Yes. About 32% of our students had sought help, noticeably more than the 25% benchmark.

> 31.7% of students (179 of 564) had sought help, more than the 25% benchmark, χ²(1) = 13.65, *p* < .001, 95% CI [28.0%, 35.7%].
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

**One-sample t-test**

- *The variable is numeric:* A yes/no variable needs the one-proportion test (next workflow).
- *Roughly normal, or a large sample:* Small sample and strongly skewed? Use the Wilcoxon signed-rank test: `wilcox.test(survey$sleep_hrs, mu = 9)` (Chapter 21).
- *No extreme outliers:* Check for typos first (Chapter 0.4).
- *Each student counted once (independence):* Clustered data need a multilevel model (Chapter 28).

**One-proportion z-test**

- *The variable is yes/no:* A numeric variable needs the one-sample t-test.
- *Enough yeses and nos expected:* Use the exact binomial test: `binom.test(x, n, p = 0.25)`.
- *Each student counted once (independence):* Clustered data need a multilevel logistic model.

:::
::::

::: {.qwrong}
**What could go wrong?** **Comparing with the wrong yardstick.** Testing your students against a national average only makes sense if that average was measured the same way, on similar people. Otherwise you're comparing apples with oranges.
:::

::: {.qnext}
**Next chapter:** Chapter 13 shows how to compare two groups or two time points.

[Go to Chapter 13 →](12-two-sample.html)
:::
