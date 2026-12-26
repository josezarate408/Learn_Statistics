
We only ever see a **sample**, but we want to know about **everyone** like them. This chapter explains how samples vary (the **sampling distribution**), how to put a range on an estimate (**confidence intervals**) and how to decide whether a result is bigger than luck (**hypothesis testing**). Every test in the rest of the book uses these ideas.

::: {.qnote}
**The whole chapter in one breath:** sample averages vary in a predictable, bell-shaped way, and their typical miss is the **standard error**. Estimate ± about 2 standard errors gives a **95% confidence interval**. Divide a result by its standard error and you get a **test statistic**, whose tail area under its distribution (t, χ² or F) is the **p-value**.
:::

::: {.qprev}
Chapter 8 introduced probability and distributions. Chapter 9 uses them to learn about a population from one sample.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| population / sample | everyone you want to know about / the people you actually measured. |
| sampling distribution | how an estimate (like a mean) would vary across many samples. |
| standard error (SE) | the typical distance between a sample's estimate and the truth. |
| confidence interval (CI) | a range of believable values for the true value, usually 95%. |
| null hypothesis (H~0~) | the "nothing is going on" claim a test checks. |
| test statistic | a result divided by its noise: *t*, χ² or *F*. |
| p-value | how often luck alone would give a result at least this big if H~0~ were true. |
| α (alpha) | the cut-off for "significant," usually .05. |
| power | the chance of detecting an effect that's really there. |
:::

::: {.qproblem}
**Is the 0.42-point stigma gap between CRMHL and control students real, or luck?** We'll build every tool needed to answer that, and answer it.
:::

::: {.qdata}
**The data in this chapter**

We use `survey`, our school mental-health survey (the file `school_survey.csv`): **600 students** from **20 middle schools**, one row per student and one column per variable. Half the schools taught the CRMHL program and half didn't (control). This chapter uses these columns:

- `school_id`: which school the student attends (20 schools, 30 students each). *Values:* S01 to S20
- `condition`: which program the student's school got. *Values:* "control" or "CRMHL"
- `first_gen`: whether the student is first-generation (parents did not go to college). *Values:* TRUE or FALSE
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Values:* 1 to 5 (higher = more stigma)
- `help_intent`: willingness to seek help if struggling. *Values:* 1 to 7 (higher = more willing)
- `sought_help`: whether the student actually went for help. *Values:* 0 = no, 1 = yes
- `sleep_hrs`: hours of sleep on a school night. *Values:* hours, e.g. 7.5
- `counselor_visits`: visits to the school counselor this year. *Values:* 0, 1, 2, …

A few answers are missing (shown as `NA` in R), mostly from students who left before the end of the year.

**Samples from our dataset.** In real research you only get one sample. To *see* what sampling does, this chapter flips it around: we **pretend our 600 students are the whole population** (so we know the true answer) and use R's `sample()` to draw many small samples, such as 25 students at a time, from the dataset. Then we watch how those samples bounce around the truth.
:::

## Page 1: The truth is unknown

:::: {.qpage}
::: {.qstep}
Let's **pretend** our 600 students are the whole population, so we know the truth: average sleep **μ = 7.91 hours**. Now do what real researchers do: measure only **25** students.
:::

::: {.qstep}
One sample of 25 gave a mean of 7.87 hours. Another gave 7.99. Another 7.76. Every sample tells a slightly different story, just by the luck of who got picked. The problem is that in real life you only get **one** sample. How far off might it be?

:::

::: {.qnote}
**Remember the soup:** each spoonful tastes a little different, but they all cluster around the pot's true taste.
:::



::: {.qback}
One sample of 25 gives one answer; another gives a slightly different one. Which is right?
:::

::: {.qnext}
Every sample tells a different story. Next: pile up those stories and see their shape.
:::
::::

<details class="check"><summary>Why do two random samples from the same population give different means?</summary><div>Luck of the draw: different students end up in each sample.</div></details>

## Page 2: The sampling distribution

:::: {.qpage}
::: {.qstep}
Take 4,000 samples of 25, compute each mean, and pile them up:



![The sampling distribution: means of many random samples of 25 students.](figures/ch09-o09_p2-1.png)


:::

::: {.qstep}
This pile is the **sampling distribution**: every mean you *could* have gotten. It's **centered on the truth** (samples aren't biased up or down), and it's **much narrower** than the spread of individual students (SD 0.23 vs 1.19). This helps because averages are calmer than individuals, so one sample mean is usually close to the truth.

:::



::: {.qback}
The pile of sample means is centered on the truth: our estimate isn't biased, just noisy.
:::

::: {.qnext}
The pile has a spread. Next: measure it with one number, the standard error.
:::
::::

<details class="check"><summary>What does the sampling distribution of the mean show?</summary><div>All the sample means you could get from repeated samples, and how much they vary.</div></details>

## Page 3: The standard error

:::: {.qpage}
::: {.qstep}
The spread of that pile has a name: the **standard error**. It's the typical distance between a sample's average and the truth. You don't need 4,000 samples to find it: **SE (standard error) = SD ÷ √n** = 1.19 ÷ √25 = **0.237** hours. A sample of 25 students usually lands within about 0.24 hours of the true average. This helps because it puts a size on the luck of sampling, from just one sample.

:::

::: {.qformula}
$$SE = \frac{s}{\sqrt{n}}$$

| Symbol | Means | Here |
|---|---|---|
| $SE$ | standard error: typical distance between a sample mean and the truth | 0.237 hours |
| $s$ | the standard deviation of individual students | 1.19 |
| $n$ | sample size | 25 |
| $\sqrt{n}$ | square root of *n*: why 4× the sample only halves the SE | √25 = 5 |

**In plain English:** How much would your average wobble from sample to sample? Take the spread of the scores and divide by the square root of the sample size. Four times the people = half the wobble.

**Does R calculate this for you?** Not as its own base-R function, but it's one line: `sd(x) / sqrt(length(x))`. Every test output also prints standard errors for you, for example the `Std. Error` column of `summary(lm(...))`.
:::

::: {.qstep}
Bigger samples, smaller error:



![Means of small and large samples. Bigger samples give means that wobble less.](figures/ch09-o09_p3-1.png)


:::

::: {.qnote}
**The catch:** because of the square root, **4 times** the sample only **halves** the error. Going from 100 to 400 students buys less than going from 25 to 100.
:::



::: {.qback}
With all 600 students, the standard error is only 0.048 hours: a very precise estimate.
:::

::: {.qnext}
The SE (standard error) shrinks with sample size. Next: why the pile is bell-shaped even when data aren't.
:::
::::

<details class="check"><summary>SD = 10 and n = 100. What's the standard error?</summary><div>10 ÷ √100 = 1.</div></details>

## Page 4: The central limit theorem

::: {.qwords}
**New words on this page**

- **Central limit theorem:** The fact that sample means form a bell shape when samples are big enough, even if the raw data aren't bell-shaped.
:::

:::: {.qpage}
::: {.qstep}
Counselor visits are wildly skewed. But look at the **means** of samples of 30:



![The central limit theorem: counselor visits are very skewed, but means of samples of 30 form a bell shape.](figures/ch09-o09_p4-1.png)


:::

::: {.qstep}
This is the **central limit theorem**: whatever shape the data have, **averages of enough values** pile up in a bell curve. Even though counselor visits are lopsided, their sample averages are bell-shaped. This helps because it's why the bell curve (and the tests built on it) works even when the data themselves aren't bell-shaped.

:::

::: {.qnote}
**Why n − 1 in the SD?** A sample's values sit closer to their own mean than to the true mean, so dividing by *n* underestimates the spread. Dividing by *n* − 1 fixes it.
:::

::: {.qformula}
$$s = \sqrt{\frac{\sum (x - \bar{x})^2}{n - 1}}$$

| Symbol | Means | Read it |
|---|---|---|
| $s$ | the sample standard deviation | estimates the population's $\sigma$ (sigma) |
| $x - \bar{x}$ | each value's distance from the sample mean | squared so negatives don't cancel |
| $n - 1$ | one less than the sample size | corrects for using $\bar{x}$ instead of the true $\mu$ |

**In plain English:** The standard deviation: square each distance from average, add them, divide by n − 1, then take the square root to get back to the original units.

**Does R calculate this for you?** Yes: `sd(x)`.
:::



::: {.qback}
Even though some variables are skewed, our average sleep behaves like a bell curve, so the usual formulas work.
:::

::: {.qnext}
Means are bell-shaped. Next: turn that into a range that catches the truth.
:::
::::

<details class="check"><summary>The data are strongly skewed. Can the sample mean still have a roughly normal sampling distribution?</summary><div>Yes, with a large enough sample: that's the central limit theorem.</div></details>

## Page 5: Confidence intervals

:::: {.qpage}
::: {.qstep}
About 95% of sample means land within **2 standard errors** of the truth. So if you go 2 SEs either way from your estimate, you'll catch the truth about 95% of the time. That range, **estimate ± 2 SE (standard error)**, is a **95% confidence interval**. It's a range of believable values for the true average. This helps because a single number hides its uncertainty; a range shows it.



```{.r}
t.test(survey$sleep_hrs)$conf.int
```



```{.output}
[1] 7.818802 8.008865
attr(,"conf.level")
[1] 0.95
```



:::

::: {.qwhy}
**Why a t-based confidence interval here?**

- ✔ We're estimating an **average** of a **number** (hours of sleep).
- ✔ We estimate the spread from the sample, so we use the *t* (the t-test value) distribution, not the normal.

**Why not something else?** For a **percentage** (yes/no data) we use a proportion interval (Chapter 11). For a **median**, the bootstrap (Chapter 26).
:::

::: {.qnote}
**Assumptions to check:** a random (representative) sample; independence; the average behaves like a bell curve; for a percentage. How to check each one, and what to do if one fails: [Chapter 10, Exploring assumptions](10-assumptions.html).
:::





::: {.qformula}
$$\bar{x} \pm t^{*} \times \frac{s}{\sqrt{n}}$$

| Symbol | Means | Here (all 600 students) |
|---|---|---|
| $\bar{x}$ | the sample mean | 7.91 |
| $t^{*}$ | "t-star": the multiplier for 95% (about 2) | 1.964 |
| $s/\sqrt{n}$ | the standard error | 0.048 |
| $\pm$ | go that far below and above | [7.82, 8.01] |

**Does R calculate this for you?** Yes: `t.test(survey$sleep_hrs)` prints the 95% confidence interval. `qt(0.975, df)` gives *t*\* if you ever want it.
:::

::: {.qread}
[95 percent confidence interval: 7.8188 8.0089]{.rsays}

| R says | In plain English |
|---|---|
| 7.82 to 8.01 | Students like these believably average between 7.82 and 8.01 hours of sleep. |
| 95 percent | **95% CI (confidence interval):** Intervals built this way catch the true average 95% of the time. |

**In APA 7:**

> Students slept an average of 7.91 hours on school nights (*SD* = 1.19), 95% CI [7.82, 8.01].
:::

<!--THREE-->
::: {.qthree}
**📖 One finding, three steps:** how much students sleep

[Step 1 · What R gives you first: the sample average]{.qthree-s}

R says the mean is **7.91** hours. The 600 students in our sample slept about 7.9 hours on average. The problem is that a different 600 students would give a slightly different average. How far off could ours be?

[Step 2 · Translate to the standard error]{.qthree-s}

R works out SE (standard error) = SD ÷ √n = 0.048 hours. Averages from samples this size typically miss the true average by about 3 minutes. This helps because it puts a size on the luck of sampling.

[Step 3 · Translate to a range: the 95% confidence interval]{.qthree-s}

About 2 SEs either side: **7.82 to 8.01** hours. The true average for students like these is very likely between about 7.8 and 8.0 hours. This helps because a range is honest: it says both what we think and how sure we are.

:::
<!--/THREE-->



::: {.qstep}
Be careful, though: "95% confident" describes the **method**, not one interval. Here are 100 intervals from 100 samples of 30. About 95 catch the true mean (blue) and about 5 miss (orange):.



![Confidence intervals from 50 samples. About 95% of them catch the true mean.](figures/ch09-o09_p5-1.png)



:::

::: {.qnote}
**Like throwing a ring at a peg** you can't see: a good ring-toss method lands around the peg 95% of the time. Any single throw either got it or didn't.
:::



::: {.qback}
The 95% confidence interval for average sleep is 7.82 to 8.01 hours.
:::

::: {.qnext}
Confidence intervals for means use the t distribution. Next: meet the t distribution and its cousins, χ² and F, which every test in this book uses.
:::
::::

<details class="check"><summary>A 95% CI (confidence interval) is [7.8, 8.0]. Is it right to say "there's a 95% chance the true mean is in this interval"?</summary><div>Not strictly: the method catches the truth 95% of the time. (A Bayesian credible interval, Chapter 29, does mean that.)</div></details>

## Page 6: The t, chi-square and F distributions

::: {.qwords}
**New words on this page**

- **Test statistic:** The single number a test produces (t, F or χ²): signal divided by noise.
:::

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
- **χ² (chi-square):** only positive values, skewed right. **Used for:** counts in categories (Chapter 13).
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

## Page 7: The question, and the courtroom

::: {.qwords}
**New words on this page**

- **Null hypothesis:** The 'nothing is going on' starting assumption (no difference, no relationship) that a test tries to rule out.
:::




:::: {.qpage}
::: {.qstep}
Two groups of students, two averages. <span class="k-odds">CRMHL schools</span> averaged 2.44 on stigma; <span class="k-no">control schools</span> averaged 2.86. The gap is **0.42 points**.



![Stigma after the program in control and CRMHL schools.](figures/ch09-o10_p1-1.png)


:::

::: {.qstep}
But any two groups differ a little just by luck: which students happened to land in each one. The problem is that a gap of 0.42 could be a real program effect, or just luck.

- **The question:** is 0.42 **bigger than luck** would produce?

:::

::: {.qstep}
Hypothesis testing works like a **courtroom**. Start by assuming innocence: the <span class="k-no">null hypothesis</span> (H~0~) says the program does **nothing**. Then ask how surprising the evidence would be if that were true. We don't try to prove the program works; we check whether "it does nothing" is hard to believe. The rule of thumb: very surprising evidence → reject "innocent."

:::

::: {.qnote}
**Remember:** a big p-value doesn't prove innocence (no effect). It means the evidence isn't strong enough to convict.
:::



::: {.qback}
We start by assuming the program did nothing (the null hypothesis) and ask how surprising our gap would be.
:::

::: {.qnext}
We need a way to measure evidence. Next: signal over noise.
:::
::::

<details class="check"><summary>What does the null hypothesis say for the CRMHL study?</summary><div>That the program has no effect: the two groups' true average stigma is the same.</div></details>

::: {.qtip}
**Tip:** When you read "p < .05," immediately ask: how big is the effect, and how wide is the confidence interval? The p-value alone never tells the whole story.
:::

## Page 8: Signal over noise

:::: {.qpage}
::: {.qstep}
Picture hearing a friend at a loud concert. What matters isn't how loud your friend is, but how loud they are **compared with the crowd**.
:::

::: {.qstep}
The <span class="k-yes">signal</span> is the gap we found: 0.42 points. The <span class="k-no">noise</span> is the **standard error**: how much a gap would wobble from sample to sample by luck alone (0.058 points). The noise tells us how big a gap luck usually makes.



![A test statistic is signal divided by noise.](figures/ch09-o10_p2-1.png)



:::

::: {.qstep}
Divide signal by noise and you get the **t-test value**: t = 0.42 ÷ 0.058 = **7.2**. The gap is about 7 times bigger than the gap luck usually makes. That's a loud, clear voice over the crowd. The problem is that "7.2" still doesn't say how *unlikely* that is. The next page turns it into a chance.

:::

::: {.qformula}
$$t = \frac{\bar{x}_1 - \bar{x}_2}{SE}$$

$$SE = \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}$$

| Symbol | Means | Here |
|---|---|---|
| $t$ | the test statistic: signal ÷ noise | 7.24 |
| $\bar{x}_1, \bar{x}_2$ | the two group means (control, CRMHL) | 2.86, 2.44 |
| $s_1, s_2$ | each group's standard deviation | 0.69, 0.69 |
| $n_1, n_2$ | how many students in each group | 281, 283 |
| $SE$ | standard error: how much the gap wobbles by luck | 0.058 |

**In plain English:** Signal ÷ noise. The gap between the two averages, divided by how big a gap luck usually makes. t = 5 means "five times bigger than luck's usual wobble."

**Does R calculate this for you?** Yes: `t.test()` calculates the difference, the standard error and the t-test value, then prints `t =`, `df =` and the p-value.
:::

::: {.qnote}
**Reminder:** test statistic = signal ÷ noise. Most tests in this book (*t*, *z* (the z-score), *F* (the F-test value), χ² (chi-square)) have this same shape.
:::



::: {.qback}
The gap is 7.2 times its standard error: a strong signal.
:::

::: {.qnext}
A big ratio is strong evidence. Next: how big is 'big'? The p-value answers by shuffling.
:::
::::

<details class="check"><summary>Two studies find the same 0.4-point gap. Study A has SE (standard error) 0.2, study B has SE (standard error) 0.05. Which gives stronger evidence?</summary><div>Study B: t (the t-test value) = 0.4 ÷ 0.05 = 8, versus 2 for study A. Same signal, much less noise.</div></details>

## Page 9: Where the p-value comes from

::: {.qwords}
**New words on this page**

- **One- vs two-tailed:** Two-tailed tests look for a difference in either direction; one-tailed tests look in only one direction.
:::

:::: {.qpage}
::: {.qstep}
If the program did **nothing**, the "CRMHL" and "control" labels would be meaningless. So **shuffle the labels** at random and recompute the gap. That's one gap that pure luck produced.
:::

::: {.qstep}
Do it thousands of times. The grey pile shows every gap luck produced. The <span class="k-yes">real gap</span> is way out on its own:



```{.output .warn}
Warning: Removed 2 rows containing missing values
(`geom_bar()`).
```



```{.output .warn}
Warning: Removed 1 rows containing missing values
(`geom_vline()`).
```



```{.output .warn}
Warning: Removed 1 rows containing missing values
(`geom_text()`).
```



```{.output .warn}
Warning: Removed 1 rows containing missing values
(`geom_curve()`).
```



![Gaps between groups after shuffling the labels many times. The real gap is far out in the tail.](figures/ch09-o10_p3-1.png)


:::

::: {.qstep}
The **p-value** is the share of luck-gaps at least as big as the real one. Here: **none of 3,000**. If the program did nothing, a gap this big would almost never happen. This helps because it turns "how surprising?" into a number between 0 and 1. Small = surprising.

:::

::: {.qformula}
$$p = \frac{\text{number of shuffles with } |\text{gap}| \ge |\text{real gap}|}{\text{number of shuffles}}$$

| Symbol | Means | Here |
|---|---|---|
| $p$ | the p-value | less than 1 ÷ 3,000 |
| $|\text{gap}|$ | size of a gap, ignoring its sign (two-tailed) | real gap = 0.42 |

**In plain English:** Shuffle the group labels lots of times. The p-value is simply the share of shuffles that produced a gap at least as big as the real one.

**Does R calculate this for you?** Not in one built-in command, but a short loop with `sample()` does all the shuffling for you (Chapter 26 shows it). Ordinary tests like `t.test()` give a p-value directly.
:::

::: {.qnote}
**The p-value in one sentence:** how often pure luck would match or beat your result, **if nothing were going on**.
:::



::: {.qback}
Shuffling the condition labels never produced a gap as big as ours.
:::

::: {.qnext}
Shuffling shows the idea. Next: the t-test does the same thing with math.
:::
::::

<details class="check"><summary>You shuffle 1,000 times and 40 shuffled gaps are at least as big as yours. What's the p-value?</summary><div>40 ÷ 1,000 = 0.04.</div></details>

## Page 10: The t-test does it with math

::: {.qwords}
**New words on this page**

- **Cohen's d:** The difference between two means in standard-deviation units: 0.2 small, 0.5 medium, 0.8 large.
- **Welch's t-test:** A version of the t-test that doesn't assume the two groups have equal spreads; R's default.
- **Multilevel model:** A model for grouped data (students in schools) that knows schoolmates are a bit alike.
:::

:::: {.qpage}
::: {.qstep}
Statisticians worked out what that pile of luck-gaps looks like without shuffling: a **t distribution**. `t.test()` uses it to give the same answer in one line:



```{.output}

	Welch Two Sample t-test

data:  stigma_post by condition
t = -7.2391, df = 561.99, p-value = 1.492e-12
alternative hypothesis: true difference in means between group CRMHL and group control is not equal to 0
95 percent confidence interval:
 -0.5367343 -0.3076314
sample estimates:
  mean in group CRMHL mean in group control 
             2.441696              2.863879 
```


:::

::: {.qwhy}
**Why a t-test here?**

- ✔ The outcome (stigma) is a **number**, so we compare **averages**.
- ✔ There are exactly **two groups** (CRMHL and control).
- ✔ They're **separate students**, not the same students measured twice.

Think of it like picking a kitchen tool: a measuring cup for milk, a scale for flour. Each test is the right tool for one kind of question.

| Your question | Outcome | The right tool |
|---|---|---|
| Do two groups differ on average? | a number | **t-test** (Ch 9, 12) |
| Do three or more groups differ? | a number | **ANOVA** (Ch 14) |
| Do groups differ in how often "yes" happens? | yes/no or categories | **chi-square** (Ch 13) |
| How much does one number predict another? | a number | **regression** (Ch 6) |
| How much do things predict a yes/no outcome? | yes/no | **logistic regression** (Ch 23) |
| Students grouped in schools? | any | **multilevel model** (Ch 27) |
:::

::: {.qnote}
**Assumptions to check:** independence; roughly normal scores in each group; equal spreads (homogeneity of variance); no extreme outliers. How to check each one, and what to do if one fails: [Chapter 10, Exploring assumptions](10-assumptions.html).
:::




::: {.qstep}
Read the three key lines:

- **t (the t-test value) = −7.24:** signal ÷ noise. It's positive only because R subtracted control − CRMHL (control is listed first), so say the direction in words.
- **p-value = 1.5e-12:** tiny. Write it as p < .001. **What this means:** a gap this big would almost never happen by luck.
- **95% CI (confidence interval) −0.54 to −0.31:** the range of believable gaps. **Why it helps:** it doesn't include 0, and it shows how big the gap could be.

:::

::: {.qread}
[t = −7.24, df = 561.99, p-value = 1.5e-12, 95% CI −0.54 to −0.31, means 2.86 and 2.44]{.rsays}

| R says | In plain English |
|---|---|
| means 2.86 vs 2.44 | CRMHL students ended with about 0.42 points **less** stigma on the 1–5 scale. |
| t = −7.24 | **t (the t-test value):** That gap is about -7 times bigger than luck alone would make it. |
| df = 561.99 | Degrees of freedom: how much information the test had (Welch's version has decimals). |
| p-value = 1.5e-12 | **p-value:** If the program did nothing, a gap this big would almost never happen. |
| 95% CI −0.54 to −0.31 | **95% CI (confidence interval):** The real gap is believably between −0.54 and −0.31 points. |

**In APA 7:**

> Students in CRMHL schools reported less stigma (*M* = 2.44, *SD* = 0.69) than students in control schools (*M* = 2.86, *SD* = 0.69), Welch's *t*(561.99) = 7.24, *p* < .001, *d* = 0.61, 95% CI for the difference [−0.54, −0.31].
:::

<!--THREE-->
::: {.qthree}
**📖 One finding, three steps:** is the 0.42-point stigma gap real?

[Step 1 · What R gives you first: the t-test value]{.qthree-s}

R says t (the t-test value) = **−7.24**. The gap between the groups is about 7 times bigger than the gap that luck alone usually produces (its standard error). The problem is that "−7.24" isn't in any unit you care about, and on its own it doesn't say "real" or "luck."

[Step 2 · Translate to the p-value]{.qthree-s}

R turns the t-test value into p-value **< .001**. If the program did nothing, a gap this big would almost never happen just by luck. This helps because it answers the yes/no question: real or luck? Here: real. Be careful, though: a tiny p-value says the gap is real, not that it's **big**.

[Step 3 · Translate to the size of the gap]{.qthree-s}

Control students averaged **2.86**, CRMHL students **2.44**: a gap of **0.42** points on the 1–5 scale (95% CI (confidence interval) −0.54 to −0.31), Cohen's d = 0.61. CRMHL students ended with stigma about 0.42 points lower, a medium-sized difference. This helps because a gap in real points (plus its range) is what a principal can understand and act on.

:::
<!--/THREE-->



::: {.qnote}
**Why is t positive if CRMHL is lower?** R subtracts in the order it lists the groups. The sign tells you the order, not the finding.
:::



::: {.qback}
The t-test agrees: *p* (the p-value) is tiny and the 95% CI (−0.54 to −0.31) doesn't include 0.
:::

::: {.qnext}
We have a p-value. Next: where do we draw the line?
:::
::::

<details class="check"><summary>A t-test prints t (the t-test value) = −2.4. What can you say about direction without looking at the means?</summary><div>Only that the second group listed has the higher mean. Check which group R listed first, then say the direction in words.</div></details>

## Page 11: Drawing the line at 0.05

::: {.qwords}
**New words on this page**

- **Alpha (α):** The cut-off for the p-value, usually .05: the false-alarm rate you agree to accept.
:::

:::: {.qpage}
::: {.qstep}
To make a yes/no call, pick a cutoff **before** seeing the data: the **significance level α** (alpha), usually **0.05**.

- **p below 0.05** → **statistically significant**: reject "no effect."
- **p of 0.05 or more** → not significant: the data are consistent with no effect.

Be careful, though: "not significant" doesn't **prove** there's no effect; it means we couldn't tell.

:::

::: {.qstep}
**Why 0.05 is the false-alarm rate:** these are p-values from 3,000 fake studies where **nothing** was going on. They're spread evenly, so about <span class="k-yes">5%</span> land under 0.05 just by luck:



![p-values from many studies when nothing is going on: about 5% fall below .05 by chance.](figures/ch09-o10_p5-1.png)



:::

::: {.qformula}
$$\text{reject } H_0 \text{ if } p < \alpha$$

| Symbol | Means | Usually |
|---|---|---|
| $H_0$ | the null hypothesis: no effect | "the program does nothing" |
| $\alpha$ | alpha: the false-alarm rate you accept, chosen in advance | 0.05 |
| $p$ | the p-value from your test | from R |

**In plain English:** If the p-value is below your cut-off (usually .05), you stop believing "nothing is going on." That's the whole decision rule.

**Does R calculate this for you?** R gives you the p-value. The decision is yours: you compare it with 0.05 (your α). R never decides for you.
:::

::: {.qstep}
**One tail or two?** A **two-tailed** test watches both doors: the program might lower *or* raise stigma. The rule of thumb: use two tails unless you chose one direction **before** seeing the data. Be careful, though: switching to one tail afterward doubles your false alarms.

:::

::: {.qnote}
**Remember:** report the exact p (like *p* = .022), not just which side of 0.05 it fell. 0.049 and 0.051 are nearly the same evidence.
:::



::: {.qback}
*p* (the p-value) is far below our pre-set α of 0.05: statistically significant.
:::

::: {.qnext}
Every line can be crossed by mistake. Next: the two ways to be wrong, and power.
:::
::::

<details class="check"><summary>With α = 0.05, decide: p = 0.022, p = 0.051, p = 0.0004.</summary><div>Significant, not significant, significant. But 0.051 is nearly the same evidence as 0.049, so report exact values.</div></details>

## Page 12: Two ways to be wrong, and power

::: {.qwords}
**New words on this page**

- **Type I error:** A false alarm: concluding there's an effect when there isn't.
- **Type II error:** A miss: failing to find an effect that is really there.
:::

:::: {.qpage}
::: {.qstep}
Think of a **smoke alarm**.

| | No real fire | Real fire |
|---|---|---|
| **Alarm sounds** | <span class="k-yes">Type I error</span>: false alarm (rate α) | Correct! (power) |
| **Silent** | Correct | <span class="k-no">Type II error</span>: missed fire |
:::

::: {.qstep}
**Power** is the chance of catching an effect that's really there. Aim for at least 80%. Power grows with **bigger effects** and **more students**:



![Power: the chance of detecting a real effect grows with effect size and sample size.](figures/ch09-o10_p6-1.png)



:::

::: {.qformula}
$$\text{power} = 1 - \beta$$

| Symbol | Means | Aim for |
|---|---|---|
| $\beta$ | beta: the chance of missing a real effect (Type II error) | 0.20 or less |
| $1 - \beta$ | power: the chance of catching a real effect | 0.80 or more |
| $\alpha$ | the chance of a false alarm (Type I error) | 0.05 |

**In plain English:** β (beta) is the chance of missing a real effect. Power is the opposite: the chance you'll catch it. Power of .80 = an 80% chance of spotting a real effect.

**Does R calculate this for you?** Yes: `power.t.test()` calculates power, or the sample size you need for a chosen power, for t-tests.
:::

::: {.qstep}
**The problem with small studies:** they miss real effects, and when they *do* reach significance they tend to **exaggerate** the effect.

- **The fix:** plan the sample size **before** collecting data with `power.t.test()`.
- **What this means in practice:** for a medium effect (0.5 SD), you need about **64 students per group**.

:::



::: {.qback}
With about 280 students per group, our power to detect an effect this size was very high, so a miss was unlikely.
:::

::: {.qnext}
One test has a 5% false-alarm rate. Next: what happens when you run many.
:::
::::

<details class="check"><summary>A study has 30% power. What does that mean?</summary><div>If the effect is real, the study will detect it only 30% of the time: it misses it 7 times out of 10.</div></details>

## Page 13: Running many tests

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
Last page: a p-value says whether, not how big, and what it doesn't mean.
:::
::::

<details class="check"><summary>You test 10 outcomes where nothing is going on. What's the chance of at least one "significant" result?</summary><div>1 − 0.95¹⁰ = 0.40, a 40% chance.</div></details>

## Page 14: How big? And what a p-value is NOT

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
| $n_1, n_2$ | group sizes | 283, 281 |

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
**Problem solved:** the gap is very unlikely to be luck (*p* < .001), it's medium-sized (Cohen's *d* = 0.61), and the true difference is believably between −0.54 and −0.31 points. The CRMHL program lowered stigma.
:::

::::

<details class="check"><summary>A news story says p = 0.03 means "only a 3% chance the result is due to chance." What's wrong?</summary><div>The p-value is the chance of data this extreme <b>if</b> nothing were going on, not the chance that nothing is going on.</div></details>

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
t = -7.2391, df = 561.99, p-value = 1.492e-12
alternative hypothesis: true difference in means between group CRMHL and group control is not equal to 0
95 percent confidence interval:
 -0.5367343 -0.3076314
sample estimates:
  mean in group CRMHL mean in group control 
             2.441696              2.863879 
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

- We measure a **sample** to learn about a **population**. Sample estimates vary; their **sampling distribution** is centered on the truth and much narrower than the data.
- The **standard error** (SD ÷ √n) is an estimate's typical miss. Thanks to the **central limit theorem**, averages are bell-shaped even when data aren't.
- A **95% confidence interval** is roughly estimate ± 2 SE. "95%" describes the method: about 95 of 100 such intervals catch the truth.
- **Hypothesis testing:** assume no effect (H~0~), turn the result into a test statistic (signal ÷ noise) and find the **p-value**: the tail area of its **t, χ² or F** distribution.
- Below **α = .05** → statistically significant. Watch for both errors (false alarms and misses), aim for **80% power**, adjust for **many tests** and always report an **effect size** and a CI.
- A p-value is **not** the chance the null is true, and p > .05 doesn't prove no effect.

::: {.qnext}
**Next chapter:** Chapter 10 shows how to check the assumptions that every test leans on.

[Go to Chapter 10 →](10-assumptions.html)
:::
