
Do our students sleep enough? Do more of them seek help than the district's usual 25%? Both questions compare **one sample** with a **fixed number** from outside the data. This chapter covers the tests and intervals for that: the one-sample t-test for a mean and the one-proportion test for a percentage.

::: {.qnote}
**The whole chapter in one breath:** compare your sample's mean (or percentage) with a benchmark by dividing the gap by its standard error. Use the **t distribution** for means (because the spread is estimated from the sample) and report the gap with its **confidence interval**.
:::

::: {.qprev}
Chapter 10 checked the assumptions tests need. Chapter 11 runs the simplest tests: one sample against a fixed number.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| benchmark (μ~0~ or *p*~0~) | the fixed number you compare with, from outside your data. |
| one-sample t-test | tests whether a mean differs from a benchmark. |
| one-proportion test | tests whether a percentage differs from a benchmark. |
| t distribution | a bell curve with fatter tails, used when the SD is estimated from the sample. |
| p̂ ("p-hat") | the proportion in your sample. |
| margin of error | half the width of a confidence interval. |
:::

::: {.qproblem}
**How do our students compare with outside benchmarks?** We'll test their sleep against the recommended 9 hours and their help-seeking against the district's 25%.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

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
2. **Look at the data before testing:** check the variable types, the shape (normal, or a large sample), outliers, and that each student is counted once. *(Page 9)*
3. **Run the test** in R. *(Pages 3, 7)*
4. **Read the results:** the test value, p-value and confidence interval, then the effect size. *(Pages 5, 6)*
5. **Write it up.** *(Page 9)*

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

With three or more groups, use ANOVA (Ch 14); with a yes/no outcome, chi-square (Ch 13).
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

::: {.qwords}
**New words on this page**

- **Paired t-test:** Compares two means from the same people (like before and after).
:::



:::: {.qpage}
::: {.qstep}
Every test in this chapter starts from the same honest admission: **we didn't measure everyone.** Our 600 students are a **sample**. The question we really care about is about the **population**: all middle-school students like them. A test uses the sample to make an educated guess about that population, and the t-test is the tool for doing that with averages.

Here's why it's a *t*-test rather than a *z*-test. Every test of an average is built the same way, as **signal ÷ noise**:

$$\text{test value} = \frac{\text{difference we found}}{\text{standard error}}$$

The **standard error** (the noise) depends on how spread out students are, measured by the **standard deviation (SD)**. And that's the catch. To use a z-test, you need the **population SD**, written σ ("sigma"): the true spread for *every* student in the population. We never know σ. All we have is the SD of the students we measured, written *s*, which is an **estimate** of σ.
:::

::: {.qstep}
**Using an estimate adds a second layer of luck.** Our sample's average might be a little off by chance, and so might our sample's SD. If *s* happens to come out too small, the standard error looks too small, and the test value looks bigger and more impressive than it should. The **t distribution** is the normal curve's more cautious cousin: it has slightly **fatter tails**, so you need a bit more evidence before calling a result "real." That extra caution is exactly the price of estimating the spread instead of knowing it.

Think of it like measuring a room. A z-test is like measuring with a certified steel ruler: you trust every mark. A t-test is like measuring with a ruler you made yourself out of cardboard. It's probably close, but you leave a little extra margin in case your marks are slightly off. The more carefully made your ruler (the more students you measured), the less margin you need.

**How much extra caution?** It depends on the **degrees of freedom (df)**, which for one group is the number of students minus 1. The table shows the cutoff a test value has to pass to reach p < .05 (two-sided). The z-test's cutoff is always 1.96.

| Students measured (*n*) | Degrees of freedom (*n* − 1) | t-test cutoff | z-test cutoff |
|---|---|---|---|
| 6 | 5 | 2.57 | 1.96 |
| 11 | 10 | 2.23 | 1.96 |
| 31 | 30 | 2.04 | 1.96 |
| 101 | 100 | 1.98 | 1.96 |
| 600 | 599 | 1.96 | 1.96 |

With 6 students, the t-test demands a test value above 2.57, a much higher bar than 1.96. With our 600 students, the two cutoffs are practically the same (1.964 vs 1.960), because an SD estimated from 600 people is very close to the truth. So the t-test is never *wrong* for averages: with small samples it protects you, and with big samples it costs you nothing.
:::

::: {.qnote}
**Remember: which test, when?**

- **The average of one group, compared with a number** (sleep vs 9 hours): **one-sample t-test.** We estimate the SD from our sample.
- **The same students measured twice** (knowledge before vs after): **paired t-test.** We estimate the SD of the changes from our sample.
- **Two separate groups** (CRMHL vs control): **independent (Welch) t-test**, in Chapter 12. We estimate each group's SD from our sample.
- **A percentage** (the share who sought help): **z-test for a proportion**, later in this chapter. A percentage's spread comes straight from the percentage itself, so nothing extra is estimated, and z is the right tool.
- **An average when the population SD is truly known** (rare, such as a test designed to have SD = 15 in the population): a z-test. In real research you'll almost never be in this situation, which is why R's `t.test()` is the everyday tool and base R doesn't even include a z-test function for averages.

:::

::: {.qstep}
**In our data.** Our students' sleep has a sample SD of *s* = 1.19 hours. That number is our best guess at σ, the spread for all students. Because it's a guess, every average we test in this chapter gets a t-test, and R's output will always say `t =` and `df =`.
:::

::: {.qnext}
Next: the simplest t-test, one group vs a fixed number.
:::
::::

<details class="check"><summary>Why do we usually use a t-test instead of a z-test to test an average?</summary><div>Because we only have a sample, so the population's standard deviation (σ) is unknown. We estimate it with the sample's SD (s), and the t distribution adds a little extra caution for that guess. With large samples, t and z give almost the same answer.</div></details>

## Page 3: Step 3 · One group vs a fixed number

:::: {.qpage}
::: {.qstep}
Experts recommend about **9 hours** of sleep for teenagers. Our students average **7.91 hours**.



![Our students' sleep compared with a benchmark.](figures/ch11-o12_p2-1.png)


:::

::: {.qwhy}
**Why a one-sample t-test here?**

- ✔ **One group** of students.
- ✔ Compared with a **fixed number** (9 hours) that comes from outside the data.

:::

::: {.qstep}
Signal: −1.09 hours. Noise: the standard error of the mean. R gives t(599) = −22.4, p-value below .001. Our students sleep clearly **less** than 9 hours, about 1.1 hours short. (The minus sign means "below 9.") Be careful, though: this describes students in general, not a program effect.

:::

::: {.qformula}
$$t = \frac{\bar{x} - \mu_0}{s / \sqrt{n}}$$

$$df = n - 1$$

| Symbol | Means | Here |
|---|---|---|
| $\bar{x}$ | your sample's mean | 7.91 hours |
| $\mu_0$ | "mu-zero": the fixed number you compare with | 9 hours |
| $s$ | the sample's standard deviation | 1.19 |
| $n$ | sample size | 600 |
| $s/\sqrt{n}$ | the standard error of the mean | 0.048 |

**Does R calculate this for you?** Yes: `t.test(survey$sleep_hrs, mu = 9)` does the whole calculation and prints `t =`, `df =` and the p-value.
:::

::: {.qread}
[One Sample t-test: t = −22.45, df = 599, p-value = 1.9e-81, 95% CI 7.82 to 8.01, mean of x = 7.91]{.rsays}

| R says | In plain English |
|---|---|
| mean of x = 7.91 | Our students average 7.91 hours of sleep. |
| t = −22.45 | **t (the t-test value):** That's 22 standard errors **below** 9 (minus = below). |
| p-value | **p-value:** If students really averaged 9 hours, a sample this low would essentially never happen. |
| 95% CI | **95% CI (confidence interval):** The true average is believably 7.82 to 8.01 hours: well short of 9. |

**In APA 7:**

> Students slept less than the recommended 9 hours (*M* = 7.91, *SD* = 1.19), *t*(599) = −22.45, *p* < .001, 95% CI [7.82, 8.01].
:::

::: {.qnote}
**Why t and not z?** A z-test assumes you **know** the population's spread, which almost never happens. You estimate it from your sample, and the t distribution adds a little extra width for that guesswork, at **any** sample size.
:::



::: {.qback}
First, a baseline fact about our students: they sleep less than the recommended 9 hours.
:::

::: {.qnext}
That's the idea. Next: the one-sample t-test, step by step, with eight students you could work out on paper.
:::
::::

<details class="check"><summary>A one-sample t-test gives t (the t-test value) = −22.4. What does the minus sign mean?</summary><div>The sample mean is below the fixed number you compared it with.</div></details>

## Page 4: Idea · The one-sample t-test by hand



:::: {.qpage}
::: {.qstep}
**When to use it.** When you've measured **one group** on a **numeric variable** and want to know whether the group's average differs from a **known or claimed number** (a benchmark), you use the one-sample t-test. For example, sleep experts recommend about 9 hours a night for teenagers. Do our students' sleep averages fall short?

**What's being tested.** The **null hypothesis** says the population average equals the benchmark: in symbols, H~0~: μ = μ~0~, where μ ("mu") is the true average for all students and μ~0~ is the benchmark (here, 9 hours). The **alternative hypothesis** says it doesn't: μ ≠ 9 (or, if you only care about one direction, μ < 9).

**The formula:**

$$t = \frac{\bar{x} - \mu_0}{s / \sqrt{n}}$$

where $\bar{x}$ is your sample's average, μ~0~ is the benchmark, *s* is the sample's standard deviation and *n* is the number of people. The bottom, *s* ÷ √*n*, is the **standard error**: how much the average would wobble from sample to sample.
:::

::: {.qstep}
**How to calculate it, step by step:**

1. **Calculate the sample average**, x̄, by adding up the scores and dividing by *n*.
2. **Find x̄ − μ~0~**, the gap between your average and the benchmark.
3. **Calculate the standard error**, *s* ÷ √*n*.
4. **Divide step 2 by step 3.** That's the **t-test value**: how many standard errors your average sits from the benchmark.
5. **Look up the p-value** for that t-test value, with *n* − 1 degrees of freedom (R does this for you).
:::

::: {.qstep}
**A worked example.** Eight students report their hours of sleep: 7.5, 8, 6.5, 7, 9, 6, 7.5, 8.

1. **Average:** x̄ = 59.50 ÷ 8 = **7.438** hours.
2. **Gap:** 7.438 − 9 = **−1.562** hours.
3. **Standard error:** the standard deviation is *s* = 0.943, so SE = 0.943 ÷ √8 = **0.333**.
4. **t-test value:** −1.562 ÷ 0.333 = **−4.69**.
5. **Look up the p-value:** with 7 degrees of freedom, p-value = .002.

**What it means:** these students average about 1.6 hours less than the recommended 9, and a gap that big would be very unlikely if the true average really were 9.
:::

::: {.qstep}
**Does R calculate this for you? Yes.** In real work you skip all the steps above: one line of R does every one of them. We worked through them by hand once so you know what R is doing. Here is that line, and it gives the same answer. `mu = 9` sets the benchmark.



```{.r}
t.test(c(7.5, 8, 6.5, 7, 9, 6, 7.5, 8), mu = 9)
```



```{.output}

	One Sample t-test

data:  c(7.5, 8, 6.5, 7, 9, 6, 7.5, 8)
t = -4.6888, df = 7, p-value = 0.002238
alternative hypothesis: true mean is not equal to 9
95 percent confidence interval:
 6.649512 8.225488
sample estimates:
mean of x 
   7.4375 
```


:::
::: {.qnext}
You can test an average against a benchmark. Next: what makes a confidence interval narrower, and why small samples use the t distribution.
:::
::::

<details class="check"><summary>A one-sample t-test gives t = 0.4. In plain words, what does that mean?</summary><div>The sample average is only 0.4 standard errors from the benchmark: well within what luck alone usually produces, so there's no real evidence of a difference.</div></details>

::: {.qtip}
**Tip:** `t.test(x, mu = 9)` tests whether the average of x differs from 9. Change `mu` to whatever benchmark you care about.
:::

## Page 5: Step 4 · Reading the interval: the t distribution




:::: {.qpage}
::: {.qstep}
An interval gets **narrower** (more precise) with:

- **more data** (the standard error shrinks);
- **less spread** in the data;
- **less confidence** (a 90% interval is narrower than a 95% one, but misses more often).

:::

::: {.qstep}
We have to estimate the SD from the sample too, which adds a little extra uncertainty. So instead of the normal curve we use the **t distribution**, which has heavier tails for small samples. The multiplier is about **2.78** with 5 students, **2.05** with 30, and **1.96** with 1,000. This helps because small samples get the wider intervals they deserve; with big samples, it hardly matters.



![The t distribution has fatter tails than the normal curve when samples are small.](figures/ch11-o09_p6-1.png)



:::




::: {.qback}
With 600 students, *t* (the t-test multiplier) is almost exactly 1.96; with a sample of 5 we'd need a much wider interval.
:::

::: {.qnext}
Means are covered. Next: intervals for percentages, and how many people you need.
:::
::::

<details class="check"><summary>Why is the t multiplier bigger for small samples?</summary><div>With few data, the SD estimate itself is shaky, so the interval needs extra width.</div></details>

## Page 6: Step 4 · Intervals for percentages, and sample size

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

## Page 7: Step 3 · One percentage vs a benchmark




:::: {.qpage}
::: {.qstep}
District records say about **25%** of students seek help from a counselor each year. In our sample, **179 of 564** did: **31.7%**.

- **The question:** is 31.7% a real increase over 25%, or just luck?



![The share of students who sought help, compared with a benchmark.](figures/ch11-o11_p1-1.png)



:::

::: {.qwhy}
**Why a one-proportion test here?**

- ✔ The outcome is **yes or no** (sought help), so we're working with a **percentage**.
- ✔ We compare **one group** against a **known benchmark** (25%).

**Why not a t-test?** A t-test compares averages of scores. Yes/no answers are counts, so we test the percentage.
:::

::: {.qstep}
Think of a basketball player who usually makes **25%** of their three-pointers and this season is hitting **31.7%**. Hot streak or real improvement? Same logic as Chapter 9: signal ÷ noise. R gives you the gap is 6.7 points and the noise (standard error) is 1.8 points, so z ≈ **3.7** and the p-value is below .001. The gap is almost 4 times bigger than luck usually makes, so a jump this big would almost never happen by chance.

:::

::: {.qformula}

$$z = \frac{\hat{p} - p_0}{SE}$$

$$SE = \sqrt{\frac{p_0(1 - p_0)}{n}}$$

| Symbol | Means | Here |
|---|---|---|
| $\hat{p}$ | "p-hat": the share in your sample | 179 ÷ 564 = 0.317 |
| $p_0$ | the benchmark you compare with | 0.25 |
| $n$ | sample size | 564 |
| $SE$ | how much a sample share wobbles if the benchmark is true | 0.018 |
| $z$ | how many SEs your share is from the benchmark | 3.70 |

**Does R calculate this for you?** Yes: `prop.test(179, 564, p = 0.25, correct = FALSE)` runs this test. It reports χ², which is simply this z-test value squared, plus the p-value and a confidence interval.
:::

::: {.qread}
[prop.test(179, 564, p = 0.25): X-squared = 13.65, df = 1, p-value = 0.000, sample estimate p = 0.317]{.rsays}

| R says | In plain English |
|---|---|
| p = 0.317 | 31.7% of our students sought help. |
| X-squared = 13.65 | **X-squared (the chi-square value, χ²):** This is *z*² (3.70² ≈ 13.65): the same test written another way. |
| p-value = 0.000 | **p-value:** If the true rate were 25%, a sample this high would be very rare. |

**In APA 7:**

> Of the 564 students, 179 (31.7%) sought help, more than the district benchmark of 25%, χ²(1, *N* = 564) = 13.65, *p* < .001.
:::

::: {.qstep}
**Why it helps to look:** the error bar (the 95% confidence interval) sits entirely above 25%. That's what a significant result looks like.
:::



::: {.qback}
Overall, 31.7% of our students sought help, more than the district's usual 25%.
:::

::: {.qnext}
That's the idea for percentages. Last page: the one-proportion z-test, step by step.
:::
::::

<details class="check"><summary>A one-proportion test compares your sample's share with what?</summary><div>A known benchmark value, like the district's usual 25%.</div></details>

## Page 8: Idea · The one-proportion z-test by hand



:::: {.qpage}
::: {.qstep}
**When to use it.** When the variable is **categorical** with two answers (sought help: yes or no) and you're studying **one group**, you use this test to check a claim about the **population proportion**: the share of everyone in the population who has that characteristic. For example, suppose a national report says **25%** of students have sought help for their mental health. Is the share in our district different?

**What's being tested.** The null hypothesis is H~0~: *p* = *p*~0~, where *p* is the true proportion in the population and *p*~0~ is the claimed value. If the claim is 25%, *p*~0~ = 0.25. The alternative is one of *p* > *p*~0~, *p* < *p*~0~ or *p* ≠ *p*~0~.

**The formula:**

$$z = \frac{\hat{p} - p_0}{\sqrt{\dfrac{p_0(1 - p_0)}{n}}}$$

where $\hat{p}$ ("p-hat") is the proportion in your sample with the characteristic, *p*~0~ is the claimed value, *n* is the sample size, and *z* is a value on the standard normal curve (Chapter 3).
:::

::: {.qstep}
**How to calculate it, step by step:**

1. **Calculate the sample proportion**, $\hat{p}$: the number of people in the sample with the characteristic, divided by *n*.
2. **Find** $\hat{p}$ − *p*~0~, the gap between your sample and the claim.
3. **Calculate the standard error**: √[*p*~0~ × (1 − *p*~0~) ÷ *n*].
4. **Divide step 2 by step 3.** That's the **z-value**.
5. **Look up the p-value** for that z-value on the normal curve.

**A condition to check first:** this formula works when *n* × *p*~0~ and *n* × (1 − *p*~0~) are both at least 10. Here, 50 × 0.25 = 12.5 and 50 × 0.75 = 37.5. Good to go.
:::

::: {.qstep}
**A worked example.** We survey 50 students; 18 say they've sought help.

1. **Sample proportion:** $\hat{p}$ = 18 ÷ 50 = **0.36**.
2. **Gap:** 0.36 − 0.25 = **0.11**.
3. **Standard error:** √(0.25 × 0.75 ÷ 50) = **0.061**.
4. **z-value:** 0.11 ÷ 0.061 = **1.80**.
5. **p-value** (two-sided): **0.072**.

**What it means:** 36% is higher than the claimed 25%, but with only 50 students, a gap this size could fairly easily happen by luck (p-value above .05). We can't say our district differs from the national figure.
:::

::: {.qstep}
**Does R calculate this for you? Yes.** In real work you skip all the steps above: one line of R does every one of them. We worked through them by hand once so you know what R is doing. Here is that line, and it gives the same answer. `prop.test()` does the same test (it reports χ², which is simply z²):



```{.r}
prop.test(x = 18, n = 50, p = 0.25, correct = FALSE)
```



```{.output}

	1-sample proportions test without continuity
	correction

data:  18 out of 50, null probability 0.25
X-squared = 3.2267, df = 1, p-value = 0.07245
alternative hypothesis: true p is not equal to 0.25
95 percent confidence interval:
 0.2413875 0.4985898
sample estimates:
   p 
0.36 
```


:::
::::

<details class="check"><summary>Why does the standard error use p₀ (the claimed value) instead of p̂?</summary><div>Because the test asks how surprising your sample would be if the claim were true, so it uses the spread you'd expect under that claim.</div></details>

## Summary

- A **single-sample** test compares one sample with a fixed **benchmark** from outside the data.
- **Mean:** the one-sample t-test, t = (sample mean − benchmark) ÷ (SD ÷ √n), with df = n − 1. Our students sleep clearly less than 9 hours.
- **Percentage:** the one-proportion test, z = (p̂ − p~0~) ÷ its SE; `prop.test()` gives the test and a good interval. More of our students sought help than the district's 25%.
- The **t distribution** gives intervals the extra width they need when the SD is estimated; intervals narrow with more data, less spread or lower confidence.
- Plan sample size before collecting data: about 1,000 people pin a percentage to ±3 points.

## Page 9: Your project: a real question, start to finish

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
hist(survey$sleep_hrs, main = "", xlab = "Hours of sleep")
qqnorm(survey$sleep_hrs, main = ""); qqline(survey$sleep_hrs)
```



![](figures/ch11-p11_a-1.png)



```{.r}
par(mfrow = c(1, 1))
```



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
- *Roughly normal, or a large sample:* Small sample and strongly skewed? Use the Wilcoxon signed-rank test: `wilcox.test(survey$sleep_hrs, mu = 9)` (Chapter 20).
- *No extreme outliers:* Check for typos first (Chapter 0.4).
- *Each student counted once (independence):* Clustered data need a multilevel model (Chapter 27).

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
**Next chapter:** Chapter 12 shows how to compare two groups or two time points.

[Go to Chapter 12 →](12-two-sample.html)
:::
