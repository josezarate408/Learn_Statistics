

You almost never get to measure everyone, so you measure a sample and make an educated guess about the population. How good is that guess? This chapter answers with the most important idea in statistics, the **sampling distribution**, and turns it into **confidence intervals**, in eight illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** a sample mean wobbles from sample to sample. The **standard error** measures how much. Bigger samples wobble less. A **95% confidence interval** = estimate ± about 2 standard errors.
:::

::: {.qprev}
Chapter 8 described chance. Now we use it to ask how close a sample's answer is to the truth.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| t-test | a test that compares means (one group vs a number, or two groups). It gives a *t* value and a p-value. |
| *t* (t value) | the number a t-test produces: the difference divided by its noise (standard error). The farther from 0 (in either direction), the stronger the evidence. |
| df (degrees of freedom) | roughly, how much independent information a test has; set by the sample size and the number of groups. You report it in APA. |
| p-value (*p*) | how often luck alone would give a result at least this big if nothing were going on. Small (below .05) = luck is a poor explanation. |
| SE (standard error) | how much an estimate would wobble from sample to sample: the 'noise' in signal ÷ noise. |
| CI (confidence interval) | a range of believable values for the true effect, usually 95%. |
| *M* and *SD* | APA's abbreviations for mean and standard deviation. |
:::









::: {.qproblem}
**How much do middle school students like ours really sleep?** We can't measure everyone, so we'll estimate it from a sample and say how sure we are.
:::




## Page 1: The truth is unknown

:::: {.qpage}
::: {.qstep}
Let's **pretend** our 600 students are the whole population, so we know the truth: average sleep **μ = 7.91 hours**. Now do what real researchers do: measure only **25** students.
:::

::: {.qstep}
One sample of 25 gave a mean of 7.87 hours. Another gave 7.99. Another 7.76.

- **What this means:** every sample tells a slightly different story, just by the luck of who got picked.
- **The problem:** in real life you only get **one** sample. How far off might it be?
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



![](figures/ch09-p2-1.png)


:::

::: {.qstep}
This pile is the **sampling distribution**: every mean you *could* have gotten.

- **What this means:** it's **centered on the truth** (samples aren't biased up or down), and it's **much narrower** than the spread of individual students (SD 0.23 vs 1.19).
- **Why it helps:** averages are calmer than individuals, so one sample mean is usually close to the truth.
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
The spread of that pile has a name: the **standard error**. It's the typical distance between a sample's average and the truth. You don't need 4,000 samples to find it: **SE (standard error) = SD ÷ √n** = 1.19 ÷ √25 = **0.237** hours.

- **What this means:** a sample of 25 students usually lands within about 0.24 hours of the true average.
- **Why it helps:** it puts a size on the luck of sampling, from just one sample.
:::

::: {.qformula}
$$SE = \frac{s}{\sqrt{n}}$$

| Symbol | Means | Here |
|---|---|---|
| $SE$ | standard error: typical distance between a sample mean and the truth | 0.237 hours |
| $s$ | the standard deviation of individual students | 1.19 |
| $n$ | sample size | 25 |
| $\sqrt{n}$ | square root of *n*: why 4× the sample only halves the SE | √25 = 5 |
:::

::: {.qstep}
Bigger samples, smaller error:



![](figures/ch09-p3-1.png)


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

:::: {.qpage}
::: {.qstep}
Counselor visits are wildly skewed. But look at the **means** of samples of 30:



![](figures/ch09-p4-1.png)


:::

::: {.qstep}
This is the **central limit theorem**: whatever shape the data have, **averages of enough values** pile up in a bell curve.

- **What this means:** even though counselor visits are lopsided, their sample averages are bell-shaped.
- **Why it helps:** it's why the bell curve (and the tests built on it) works even when the data themselves aren't bell-shaped.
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
About 95% of sample means land within **2 standard errors** of the truth. So if you go 2 SEs either way from your estimate, you'll catch the truth about 95% of the time. That range, **estimate ± 2 SE (standard error)**, is a **95% confidence interval**.

- **What this means:** it's a range of believable values for the true average.
- **Why it helps:** a single number hides its uncertainty; a range shows it.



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

**Why not something else?** For a **percentage** (yes/no data) we use a proportion interval (Page 7). For a **median**, the bootstrap (Page 8).
:::

<!--ASSUME-->
::: {.qassume}
**✅ Check the assumptions: confidence intervals**

::: {.qa}
[A random (representative) sample]{.qa-t}

**What it means:** The students in the data are a fair picture of the students you want to talk about.

**Why it matters:** A confidence interval only covers **sampling luck**. It can't fix a biased sample. It's like a scale that's precise but zeroed wrong: every weighing is consistent and consistently off.

**Check it in R:**

No R test for this: check how students were recruited (Chapter 2).

**What we found:** Our students come from 20 schools in one district, so the interval describes students like these, not all students everywhere.

**If it fails:** Say who the results apply to, or weight the data to match the population.
:::

::: {.qa}
[Independence]{.qa-t}

**What it means:** Students don't influence each other's answers.

**Why it matters:** Every test counts each row as a brand-new piece of information. If schoolmates copy each other's answers, you have less real information than the test thinks, so the p-value comes out too small. It's like asking 30 friends at the same party whether the party is fun: that's closer to one opinion than to 30.

**Check it in R:**

Check the design: 600 students in 20 schools.

**What we found:** Schoolmates are a little alike, so the interval is slightly too narrow.

**If it fails:** A multilevel model (Chapter 20) gives an honest, wider interval.
:::

::: {.qa}
[The average behaves like a bell curve]{.qa-t}

**What it means:** If you drew many samples, their averages would pile up in a bell shape. This is true when the data are roughly symmetric **or** the sample is large (the central limit theorem).

**Why it matters:** The *t* (the t-test value) multiplier (about 1.96) comes from the bell shape. If the averages aren't bell-shaped, the 95% interval may really be a 90% interval.

**Check it in R:**

Look at the shape and the sample size:



```{.r}
sum(!is.na(survey$sleep_hrs))   # how many students
```



```{.output}
[1] 600
```



```{.r}
summary(survey$sleep_hrs)       # mean and median close = roughly symmetric
```



```{.output}
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
  4.500   7.100   7.900   7.914   8.800  12.000 
```



**What we found:** 600 students, and the mean and median of sleep are nearly equal (roughly symmetric). The bell shape is safe.

**If it fails:** Use the **bootstrap** (Page 8 and Chapter 19).
:::

::: {.qa}
[For a percentage: enough yes and no answers]{.qa-t}

**What it means:** At least about **10 "yes" and 10 "no"** answers.

**Why it matters:** The simple percentage interval assumes a bell shape. With very few yes answers, it can even go below 0%.

**Check it in R:**

Count the answers:



```{.r}
table(survey$sought_help)
```



```{.output}

  0   1 
385 179 
```



**What we found:** 179 yes and 385 no: plenty of both.

**If it fails:** Use the Wilson interval, which `prop.test()` gives you.
:::

::: {.qverdict}
**Verdict:** all three intervals are trustworthy, with the caveat that school clustering makes them slightly too narrow.
:::
:::
<!--/ASSUME-->





::: {.qformula}
$$\bar{x} \pm t^{*} \times \frac{s}{\sqrt{n}}$$

| Symbol | Means | Here (all 600 students) |
|---|---|---|
| $\bar{x}$ | the sample mean | 7.91 |
| $t^{*}$ | "t-star": the multiplier for 95% (about 2) | 1.964 |
| $s/\sqrt{n}$ | the standard error | 0.048 |
| $\pm$ | go that far below and above | [7.82, 8.01] |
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

R says the mean is **7.91** hours.

- **What this means:** the 600 students in our sample slept about 7.9 hours on average.
- **The problem:** a different 600 students would give a slightly different average. How far off could ours be?

[Step 2 · Translate to the standard error]{.qthree-s}

R works out SE (standard error) = SD ÷ √n = 0.048 hours.

- **What this means:** averages from samples this size typically miss the true average by about 3 minutes.
- **Why it helps:** it puts a size on the luck of sampling.

[Step 3 · Translate to a range: the 95% confidence interval]{.qthree-s}

About 2 SEs either side: **7.82 to 8.01** hours.

- **What this means:** the true average for students like these is very likely between about 7.8 and 8.0 hours.
- **Why it helps:** a range is honest: it says both what we think and how sure we are.

:::
<!--/THREE-->



::: {.qstep}
**Watch out:** "95% confident" describes the **method**, not one interval. Here are 100 intervals from 100 samples of 30. About 95 catch the true mean (blue) and about 5 miss (orange):



![](figures/ch09-p5-1.png)



:::

::: {.qnote}
**Like throwing a ring at a peg** you can't see: a good ring-toss method lands around the peg 95% of the time. Any single throw either got it or didn't.
:::



::: {.qback}
The 95% confidence interval for average sleep is 7.82 to 8.01 hours.
:::

::: {.qnext}
We have intervals. Next: what makes them narrower, and the t distribution for small samples.
:::
::::

<details class="check"><summary>A 95% CI (confidence interval) is [7.8, 8.0]. Is it right to say "there's a 95% chance the true mean is in this interval"?</summary><div>Not strictly: the method catches the truth 95% of the time. (A Bayesian credible interval, Chapter 22, does mean that.)</div></details>

## Page 6: Narrower intervals, and the t distribution

:::: {.qpage}
::: {.qstep}
An interval gets **narrower** (more precise) with:

- **more data** (the standard error shrinks);
- **less spread** in the data;
- **less confidence** (a 90% interval is narrower than a 95% one, but misses more often).
:::

::: {.qstep}
We have to estimate the SD from the sample too, which adds a little extra uncertainty. So instead of the normal curve we use the **t distribution**, which has heavier tails for small samples.

- **What this means:** the multiplier is about **2.78** with 5 students, **2.05** with 30, and **1.96** with 1,000.
- **Why it helps:** small samples get the wider intervals they deserve; with big samples, it hardly matters.



![](figures/ch09-p6-1.png)



:::




::: {.qback}
With 600 students, *t* (the t-test multiplier) is almost exactly 1.96; with a sample of 5 we'd need a much wider interval.
:::

::: {.qnext}
Means are covered. Next: intervals for percentages, and how many people you need.
:::
::::

<details class="check"><summary>Why is the t multiplier bigger for small samples?</summary><div>With few data, the SD estimate itself is shaky, so the interval needs extra width.</div></details>

## Page 7: Intervals for proportions, and sample size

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
**How many people do you need?** For a poll with a margin of error of ±3 percentage points: n = 1.96² × 0.5 × 0.5 ÷ 0.03² ≈ **1,068**.

- **What this means:** to pin a percentage down to ±3 points, you need about 1,000 people.
- **Why it helps:** it's why national polls survey about 1,000 people.
:::




::: {.qback}
The same logic gives a 95% CI (confidence interval) for the share who sought help: 28% to 36%.
:::

::: {.qnext}
Last page: an interval when there's no formula at all.
:::
::::

<details class="check"><summary>To halve a poll's margin of error, how much bigger must the sample be?</summary><div>About 4 times bigger (the square root again).</div></details>

## Page 8: Bootstrap intervals

:::: {.qpage}
::: {.qstep}
No formula for a median's CI (confidence interval)? **Resample** your own data thousands of times (with replacement), compute the median each time, and take the middle 95%:



```{.r}
boot_medians <- replicate(5000, median(sample(survey$counselor_visits, replace = TRUE)))
quantile(boot_medians, c(0.025, 0.975))
```



```{.output}
 2.5% 97.5% 
    0     0 
```


:::

::: {.qwhy}
**Why the bootstrap here?**

- ✔ We want an interval for a **median**, which has no simple formula.
- ✔ The data (counselor visits) are **very skewed**, so formulas built on bell curves are shaky.
:::

::: {.qstep}
That's the **bootstrap**: treat your sample as a stand-in for the population and resample from it.

- **What this means:** the middle 95% of those resampled medians is a 95% confidence interval for the median.
- **Why it helps:** it works for statistics that have no simple formula. Chapter 19 covers it in depth.
:::




::: {.qsolved}
**Problem solved:** students like ours sleep about 7.91 hours a night, and we're 95% confident the true average is between 7.82 and 8.01 hours, well short of the recommended 9.
:::

::: {.qnext}
Next chapter: an interval says where the truth is likely to be. Chapter 10 asks a yes/no question: is the effect real?

[Go to Chapter 10 →](10-hypothesis-testing.html)
:::
::::

<details class="check"><summary>What does sample(x, replace = TRUE) do?</summary><div>Draws a sample the same size as x, where the same value can be picked more than once: one bootstrap resample.</div></details>

## Do it in R



```{.r}
sd(survey$sleep_hrs) / sqrt(25)
```



```{.output}
[1] 0.2370541
```



```{.r}
t.test(survey$sleep_hrs)$conf.int
```



```{.output}
[1] 7.818802 8.008865
attr(,"conf.level")
[1] 0.95
```



```{.r}
prop.test(179, 564, correct = FALSE)$conf.int
```



```{.output}
[1] 0.2803079 0.3569148
attr(,"conf.level")
[1] 0.95
```



::: {.box .code}
Here's what each part does:

- `sd(x) / sqrt(n)` is the standard error of a mean.
- `t.test(x)$conf.int` gives the 95% confidence interval for the mean (using the t distribution).
- `prop.test(yes, n, correct = FALSE)$conf.int` gives the 95% CI (confidence interval) for a proportion.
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
