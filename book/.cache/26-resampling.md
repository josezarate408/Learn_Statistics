
Most tests in this book rely on formulas that assume things about the data. **Resampling** swaps the formulas for computer power: reuse your own data thousands of times to see how much a result would bounce around. It works for almost any statistic, even ones with no neat formula, like a median. Here it is in six illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** **bootstrap** (resample with replacement) to see how uncertain an estimate is. **Shuffle labels** (permutation test) to see what "no effect" looks like. **Hold data back** (cross-validation) to see how well a model predicts new people.
:::

::: {.qprev}
Chapter 26 warned about flexible analyses. Now a sturdy, assumption-light toolkit: resampling.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| t-test | a test that compares means (one group vs a number, or two groups). It gives a *t* value and a p-value. |
| p-value (*p*) | how often luck alone would give a result at least this big if nothing were going on. Small (below .05) = luck is a poor explanation. |
| CI (confidence interval) | a range of believable values for the true effect, usually 95%. |
:::









::: {.qproblem}
**Is the program's effect solid even if we drop formula assumptions?** We'll recheck it by resampling.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** How sure can we be about our results without relying on formulas?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)
- `sleep_hrs`: hours of sleep on a school night. *Coded:* hours, e.g. 7.5

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition | help_intent| sleep_hrs|
|:----------|:---------|-----------:|---------:|
|ID001      |control   |           4|       6.4|
|ID002      |control   |           5|       8.5|
|ID003      |control   |          NA|      10.0|
|ID004      |control   |           4|       8.9|
|ID061      |CRMHL     |           5|       8.8|
|ID062      |CRMHL     |           5|       7.1|
|ID063      |CRMHL     |           3|       6.5|
|ID064      |CRMHL     |           7|       8.2|


:::

## Page 1: The bootstrap: pull yourself up

:::: {.qpage}
::: {.qstep}
You can't repeat your study, so **pretend your sample is the population** and draw new samples from it, **with replacement**: the same student can be picked twice, and others not at all. <span class="k-yes">Orange</span> = picked more than once.



![The bootstrap: resampling your own data, with replacement.](figures/ch26-o19_p1-1.png)




<span class="k-yes">Orange</span> = picked more than once.
:::

::: {.qwhy}
**Why the bootstrap here?**

- ✔ We want an interval for a statistic with **no simple formula** (like a median), or
- ✔ we don't trust the formula's assumptions (skewed data).

:::

::: {.qnote}
**Assumptions to check:** independence (still needed!); the sample represents the population; exchangeability (permutation tests). How to check each one, and what to do if one fails: [Chapter 11, Exploring assumptions](10-assumptions.html).
:::




::: {.qstep}
Compute your statistic (a mean, a median…) on each resample, and do it **thousands** of times. The spread of those results shows how much your estimate would wobble if you could repeat the study. This helps because you get the uncertainty from your own data, without a formula.

:::

::: {.qnote}
**"Pulling yourself up by your own bootstraps":** using only the data you have to learn how uncertain your estimate is. It sounds impossible, but it works remarkably well.
:::



::: {.qback}
We'll resample our own students thousands of times to see how much results would wobble.
:::

::: {.qnext}
The bootstrap idea. Next: use it for a median, which has no simple formula.
:::
::::

<details class="check"><summary>Why must a bootstrap sample with replacement?</summary><div>Without replacement you'd just get the same sample back in a different order. With replacement, each resample is a plausible new sample.</div></details>

## Page 2: A CI for a median

:::: {.qpage}
::: {.qstep}
There's no simple formula for the uncertainty of a **median**. The bootstrap doesn't care. Here are 5,000 bootstrap medians of sleep:



![Bootstrap medians of sleep, with the middle 95% marked.](figures/ch26-o19_p2-1.png)


:::

::: {.qstep}
Cut off the lowest and highest 2.5%. What's left is the **95% percentile confidence interval**: [7.8, 8.0] hours, around the median of 7.9. The true median sleep is very likely in that range.

- **Why the shape is lumpy:** sleep was recorded to one decimal, so medians can only take a few values. That's honest, not a mistake.

:::


::: {.qread}
[quantile(boot_med, c(0.025, 0.975)):  2.5% = 7.8   97.5% = 8]{.rsays}

| R says | In plain English |
|---|---|
| 2.5% = 7.8, 97.5% = 8 | **95% CI (confidence interval):** The true median sleep is believably between 7.8 and 8 hours. |

**In APA 7:**

> The median school-night sleep was 7.9 hours, 95% percentile bootstrap CI [7.8, 8.0], based on 5,000 resamples.
:::



::: {.qback}
Warm-up: a CI (confidence interval) for median sleep, which has no simple formula.
:::

::: {.qnext}
One group done. Next: a difference between groups.
:::
::::

<details class="check"><summary>How do you get a 95% percentile CI (confidence interval) from 5,000 bootstrap results?</summary><div>Take the 2.5th and 97.5th percentiles: quantile(results, c(0.025, 0.975)).</div></details>

## Page 3: A CI for a difference

:::: {.qpage}
::: {.qstep}
Resample the CRMHL students and the control students **separately**, and compute the difference each time:



![Bootstrap differences between the conditions.](figures/ch26-o19_p3-1.png)


:::

::: {.qstep}
The 95% bootstrap confidence interval is [−0.54, −0.31]. CRMHL students' stigma is very likely between 0.31 and 0.54 points lower, and the range is nowhere near 0. This helps because it's almost identical to the t-test's interval. When a formula's assumptions hold, both agree; when they don't, the bootstrap still works.

:::

::: {.qread}
[estimate = −0.422;  2.5% = −0.537;  97.5% = −0.307]{.rsays}

| R says | In plain English |
|---|---|
| estimate = −0.42 | CRMHL students' stigma was 0.42 points lower (minus = CRMHL lower). |
| 2.5% to 97.5% | **95% CI (confidence interval):** Re-running the study would most likely give a gap between 0.31 and 0.54 points. |

**In APA 7:**

> Stigma after the program was lower in CRMHL than in control schools, *M*~diff~ = −0.42, 95% bootstrap CI [−0.54, −0.31], based on 5,000 resamples.
:::

<!--THREE-->
::: {.qthree}
**📖 One finding, three steps:** how sure are we about the stigma gap?

[Step 1 · What R gives you first: 5,000 bootstrap differences]{.qthree-s}

R resampled the students 5,000 times and computed the CRMHL − control gap each time. Each of those numbers is what the gap might have been with a slightly different sample. The problem is that 5,000 numbers is too many to report.

[Step 2 · Translate to the middle 95%]{.qthree-s}

The 2.5th and 97.5th percentiles: **−0.54 to −0.31**. 95% of the bootstrap gaps fall in this range: our 95% confidence interval. This helps because one range summarizes all 5,000, without assuming a bell curve.

[Step 3 · Translate to plain words]{.qthree-s} CRMHL students' stigma is very likely between 0.31 and 0.54 points lower, and the range never gets close to 0. This helps because a plain range is what readers can use. Be careful, though: the bootstrap still assumes students are independent; school clustering makes this range a bit too narrow.

:::
<!--/THREE-->





::: {.qback}
The bootstrap CI (confidence interval) for the stigma difference, −0.54 to −0.31, matches the t-test's almost exactly.
:::

::: {.qnext}
The bootstrap shows uncertainty. Next: shuffling labels tests 'no effect.'
:::
::::

<details class="check"><summary>A bootstrap CI (confidence interval) for a difference runs from −0.54 to −0.31. Is the difference significant?</summary><div>Yes: the interval doesn't include 0.</div></details>

## Page 4: Permutation tests: shuffle the labels

:::: {.qpage}
::: {.qstep}
If the program did nothing, the condition labels would be meaningless. So **shuffle them**, recompute the difference, and repeat 5,000 times. The shuffled differences show what "no effect" looks like. (You saw this in Chapter 10.)

:::

::: {.qwhy}
**Why a permutation test here?**

- ✔ We test "no effect" **without** assuming a bell curve.
- ✔ The design randomly assigned conditions, so shuffling the labels mimics the study itself.

:::

::: {.qstep}
Do CRMHL students visit the counselor more?



![Differences after shuffling the labels, with the real difference marked.](figures/ch26-o19_p4-1.png)


:::

::: {.qstep}
CRMHL students averaged 0.17 more visits, but 40% of shuffles gave a gap at least that big: p-value = 0.40. A gap that common under pure luck isn't convincing evidence that the program changed counselor visits.

:::

::: {.qformula}
$$\small p = \frac{\#\{\,|\text{shuffled difference}| \ge |\text{observed difference}|\,\}}{B}$$

| Symbol | Means | Here |
|---|---|---|
| $\#\{\dots\}$ | "the number of" shuffles meeting the condition | 1979 |
| $B$ | the number of shuffles | 5,000 |
| $|\cdot|$ | ignore the sign (two-tailed) | |

**Does R calculate this for you?** Not one built-in command, but a short `replicate()` + `sample()` loop does all the shuffling (shown in this chapter). Packages like **coin** do it for you.
:::

::: {.qread}
[obs = 0.173;  mean(abs(perm) >= abs(obs)) = 0.396]{.rsays}

| R says | In plain English |
|---|---|
| obs = 0.17 | CRMHL students averaged 0.17 more counselor visits. |
| 0.40 | The permutation p-value: random reshuffling gives a gap this big 40% of the time, so it isn't convincing. |

**In APA 7:**

> A permutation test with 5,000 random reassignments of condition found no significant difference in counselor visits, mean difference = 0.17 visits, *p* = .40.
:::

::: {.qnote}
**Shuffle at the level of the design.** Schools were randomized, so the fully honest test shuffles labels **across schools**. With only 20 schools, that test is even less certain (Chapter 28 explains why).
:::



::: {.qback}
For counselor visits, a permutation test finds no convincing difference.
:::

::: {.qnext}
Bootstrap and permutation judge uncertainty and luck. Next: a third resampling idea, judging how well a model predicts new people.
:::
::::

<details class="check"><summary>A permutation test gives p = .40. What does that mean?</summary><div>Shuffling the labels at random produced a difference at least as big as the real one 40% of the time: no evidence of a real effect.</div></details>

::: {.qtip}
**Tip:** Always use `set.seed()` before bootstrapping or shuffling, so you (and anyone else) get exactly the same answer next time.
:::

## Page 5: Cross-validation: practice tests

:::: {.qpage}
::: {.qstep}
How well will a model predict **new** students? The problem is that judging it on the students it learned from is like studying with the answer key: you'll think you're ready when you aren't.

:::

::: {.qstep}
**The fix: 5-fold cross-validation.** Split the data into 5 parts. Fit the model on 4 parts and test it on the 5th. Rotate until every part has been the test once. This helps because every prediction is made on students the model hadn't seen.



![Five-fold cross-validation: each part of the data takes a turn as the test set.](figures/ch26-o19_p5-1.png)



:::

::: {.qstep}
The prediction error on students the model **hadn't seen** was 1.159 points, slightly worse than the 1.157 it scores on its own training data. Expect predictions for new students to miss by about 1.2 points on the 1–7 scale. This helps because that honest number is what you'd actually get with new students.

:::




::: {.qback}
Cross-validation shows our willingness model predicts new students almost as well as old ones.
:::

::: {.qnext}
Next: what resampling can't fix.
:::
::::

<details class="check"><summary>Why is a model's error on its own training data too optimistic?</summary><div>The model was tuned to fit those exact students, including their noise. New students don't share that noise.</div></details>

## Page 6: Limits

:::: {.qpage}
::: {.qstep}
**Garbage in, garbage out.** The bootstrap only resamples what you have. It can't fix a biased sample.

:::

::: {.qstep}
**Tiny samples and extremes.** With 5 students, or for the maximum of a sample, bootstrap intervals can be badly off.
:::

::: {.qstep}
**Respect the design.** When whole **schools** were sampled or randomized, resample (or shuffle) whole schools, not individual students. This matters because otherwise the interval is too narrow, just like an ordinary test that ignores schools.

:::

::: {.qnote}
**Always report** how many resamples you used: "5,000 bootstrap resamples."
:::



::: {.qsolved}
**Problem solved:** without any formula assumptions, the program's effect on stigma holds up (bootstrap CI (confidence interval) −0.54 to −0.31), the effect on counselor visits doesn't, and our prediction model isn't overfit.
:::

::::

<details class="check"><summary>A survey only reached students who attended a wellness fair. Can bootstrapping fix that?</summary><div>No: the bootstrap resamples the biased sample; it can't add the students who were never reached.</div></details>

## Do it in R



```{.r}
sleep <- na.omit(survey$sleep_hrs)
boot_med <- replicate(5000, median(sample(sleep, replace = TRUE)))
quantile(boot_med, c(0.025, 0.975))
```



```{.output}
 2.5% 97.5% 
  7.8   8.0 
```



```{.r}
perm <- replicate(5000, {
  lab <- sample(cv$condition)
  mean(cv$counselor_visits[lab == "CRMHL"]) - mean(cv$counselor_visits[lab == "control"])
})
mean(abs(perm) >= abs(obs))
```



```{.output}
[1] 0.4004
```



::: {.box .code}
Here's what each part does:

- `sample(x, replace = TRUE)` draws a bootstrap sample. `replicate(5000, ...)` repeats it 5,000 times, keeping each median.
- `quantile(..., c(0.025, 0.975))` gives the 95% percentile CI (confidence interval).
- `sample(cv$condition)` shuffles the labels; each repetition recomputes the difference.
- `mean(abs(perm) >= abs(obs))` is the permutation p-value: the share of shuffles at least as extreme as the real difference (`obs`).

:::

## Reading the output and writing it in APA 7





Resampling methods don't print a tidy test summary; you build the numbers yourself. That makes the **method** part of the write-up important: readers need to know what you resampled, how many times, and which kind of interval you used.

| What your code produced | What it means | In APA |
|---|---|---|
| `quantile(boot_med, c(0.025, 0.975))` | The 2.5th and 97.5th percentiles of 5,000 bootstrap medians | 95% percentile bootstrap CI [LL, UL] |
| `sd(boot_med)` | Bootstrap standard error | *SE* (optional) |
| `mean(abs(perm) >= abs(obs))` | Share of shuffles at least as extreme as the real difference | *p* (state that it's a permutation *p*) |
| `5000` inside `replicate()` | Number of resamples or shuffles | Report it: "5,000 bootstrap resamples" |
| `set.seed()` | Makes the result repeatable | Mention it in shared code, not in the text |

::: {.box .apa}
The median school-night sleep was 7.90 hours, 95% percentile bootstrap CI [7.80, 8.00], based on 5,000 resamples. Stigma after the program was lower in CRMHL than in control schools, *M*~diff~ = −0.42, 95% bootstrap CI [−0.54, −0.31]. A permutation test with 5,000 random reassignments of condition found no significant difference in counselor visits, mean difference = 0.17 visits, *p* = .40.
:::

::: {.box .mistake}
Because resampling is random, your *p* and CI limits can shift slightly each time you run the code. Set a seed, report the number of resamples, and don't report more decimals than that number supports: with 5,000 shuffles, a *p* of .3958 is better written *p* = .40.
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist, 73*(1), 3–25. https://doi.org/10.1037/amp0000191

## Page 7: Worked examples by hand: a tiny bootstrap and a complete permutation test



:::: {.qpage}
::: {.qstep}
**A bootstrap by hand.** Five students slept 6.4, 8.5, 10, 8.9, 9.2 hours (mean 8.60). A **bootstrap sample** draws 5 values **with replacement** from these same 5, so some values repeat and some are left out. Three bootstrap samples:

| Sample | Values | Mean |
|---|---|---|
| 1 | 8.9, 10, 10, 6.4, 8.9 | 8.84 |
| 2 | 8.5, 8.9, 9.2, 10, 8.5 | 9.02 |
| 3 | 10, 8.9, 10, 9.2, 8.9 | 9.40 |

Each bootstrap mean is a little different. Repeat this thousands of times, and the spread of the bootstrap means estimates the **standard error**; the middle 95% of them gives a **95% confidence interval**, with no formula needed:



```{.r}
x5 <- survey |> slice(1:5) |> pull(sleep_hrs)
set.seed(1)
boot_means <- replicate(5000, mean(sample(x5, replace = TRUE)))
c(se = sd(boot_means), quantile(boot_means, c(.025, .975)))
```



```{.output}
     se    2.5%   97.5% 
0.54081 7.46000 9.54000 
```



(With only 5 students, the interval is wide and rough; the bootstrap works best with bigger samples.)
:::

::: {.qstep}
**A complete permutation test by hand.** Three CRMHL students scored 6, 6, 6 on willingness and three control students scored 5, 5, 1. The observed difference in means is 2.33.

If condition made no difference, the group labels are arbitrary: any 3 of the 6 scores could have been "CRMHL." There are only `choose(6, 3)` = **20** ways to split 6 scores into two groups of 3, so we can list every one and compute each difference:



```{.r}
ga <- survey |> filter(condition == "CRMHL", !is.na(help_intent)) |> slice(8:10) |> pull(help_intent)    # 3 CRMHL students
gb <- survey |> filter(condition == "control", !is.na(help_intent)) |> slice(8:10) |> pull(help_intent)  # 3 control students
allv <- c(ga, gb); obs <- mean(ga) - mean(gb)
splits <- combn(6, 3)                                            # all 20 ways to pick the "CRMHL" three
diffs <- apply(splits, 2, function(i) mean(allv[i]) - mean(allv[-i]))
sort(round(diffs, 2))
```



```{.output}
 [1] -2.33 -1.67 -1.67 -1.67 -1.67 -1.67 -1.67 -1.00 -1.00
[10] -1.00  1.00  1.00  1.00  1.67  1.67  1.67  1.67  1.67
[19]  1.67  2.33
```



```{.r}
mean(abs(diffs) >= abs(obs) - 1e-9)                              # two-sided p-value
```



```{.output}
[1] 0.1
```



2 of the 20 splits give a difference at least as big (in either direction) as the one we saw, so p = 2 ÷ 20 = 0.10. With bigger groups there are too many splits to list, so we shuffle randomly a few thousand times instead.
:::

::: {.qnote}
**Analogy:** a permutation test is like reshuffling name tags at a party. If the tags don't matter, the "real" arrangement should look like just another random shuffle.
:::
::::

## Page 8: Practice problems



**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. A bootstrap sample is drawn from the data \_\_\_\_\_ replacement.</summary><div>with</div></details>

<details class="check"><summary>b. The standard deviation of the bootstrap estimates estimates the \_\_\_\_\_.</summary><div>standard error</div></details>

<details class="check"><summary>c. A permutation test shuffles the \_\_\_\_\_ to see what differences chance alone produces.</summary><div>group labels</div></details>

<details class="check"><summary>d. Cross-validation tests a model on data it was \_\_\_\_\_.</summary><div>not fitted to (held out)</div></details>

<details class="check"><summary>e. Resampling can't fix a sample that is \_\_\_\_\_.</summary><div>biased (unrepresentative) or too small</div></details>

**2. Median counselor visits.** Bootstrap a 95% CI for the median number of counselor visits among CRMHL students (5,000 resamples, `set.seed(2)`).

<details class="check"><summary>Answer</summary><div>



`v <- survey$counselor_visits[survey$condition == "CRMHL"]; set.seed(2); bm <- replicate(5000, median(sample(v, replace = TRUE))); quantile(bm, c(.025, .975))` gives 0 to 1. With so many zeros, the median barely moves, so the interval is very narrow; a median is a coarse summary for data like this.

</div></details>

**3. Permutation test.** Test whether willingness differs between conditions with 5,000 random shuffles (`set.seed(3)`). Compare with the t-test.

<details class="check"><summary>Answer</summary><div>



Observed difference (CRMHL − control) = 0.59. In 5,000 shuffles, the largest difference by chance was about 0.42, so none reached 0.59: p < 1/5000 = .0002. The t-test also gives p < .001.

</div></details>

::: {.qwrong}
**What could go wrong?** **Bootstrapping the wrong thing.** If students are grouped in schools, resampling single students pretends they're independent. Resample whole schools instead (or use a multilevel model).
:::

## Summary

- **Resampling** uses your own data, reused many times, instead of formulas.
- The **bootstrap** samples **with replacement** to estimate standard errors and **percentile CIs** for almost any statistic.
- **Permutation tests** shuffle group labels to build the null distribution; p = share of shuffles as extreme as the real result.
- Resample at the **level of the design**: bootstrap or shuffle whole schools when schools were sampled or randomized.
- The bootstrap can't fix biased samples and struggles with tiny samples and extreme statistics.
- **Cross-validation** estimates how well a model predicts new data and exposes overfitting.

::: {.qnext}
**Next chapter:** Chapter 28 shows how to handle students grouped in schools (multilevel models).

[Go to Chapter 28 →](27-multilevel.html)
:::
