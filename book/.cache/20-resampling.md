
Most tests in this book rely on formulas that assume things about the data. **Resampling** swaps the formulas for computer power: reuse your own data thousands of times to see how much a result would bounce around. It works for almost any statistic, even ones with no neat formula, like a median. Here it is in six illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** **bootstrap** (resample with replacement) to see how uncertain an estimate is. **Shuffle labels** (permutation test) to see what "no effect" looks like. **Hold data back** (cross-validation) to see how well a model predicts new people.
:::

::: {.qprev}
Chapter 18 warned about flexible analyses. Now a sturdy, assumption-light toolkit: resampling.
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

## Page 1: The bootstrap: pull yourself up

:::: {.qpage}
::: {.qstep}
You can't repeat your study, so **pretend your sample is the population** and draw new samples from it, **with replacement**: the same student can be picked twice, and others not at all. <span class="k-yes">Orange</span> = picked more than once.



![](figures/ch20-o19_p1-1.png)




<span class="k-yes">Orange</span> = picked more than once.
:::

::: {.qwhy}
**Why the bootstrap here?**

- ✔ We want an interval for a statistic with **no simple formula** (like a median), or
- ✔ we don't trust the formula's assumptions (skewed data).
:::

<!--ASSUME-->
::: {.qassume}
**✅ Check the assumptions: bootstrap and permutation tests**

::: {.qa}
[Independence (still needed!)]{.qa-t}

**What it means:** Each row is an independent draw. Resampling does **not** remove this assumption.

**Why it matters:** The bootstrap resamples **rows**, pretending each is an independent student. If schoolmates are alike, the bootstrap underestimates uncertainty just like a formula would.

**Check it in R:**



```{.r}
length(unique(survey$school_id))
```



```{.output}
[1] 20
```



**What we found:** Students are grouped in 20 schools, so plain bootstraps are a bit too confident.

**If it fails:** Resample **whole schools** (a cluster bootstrap), or use a multilevel model (Chapter 20).
:::

::: {.qa}
[The sample represents the population]{.qa-t}

**What it means:** Your sample looks like the population, so resampling it mimics drawing new samples.

**Why it matters:** The bootstrap treats your sample as the population. A weird or tiny sample gives a weird answer, like guessing a whole pizza's toppings from one corner slice.

**Check it in R:**

Check the design and size: 600 students from 20 schools.

**What we found:** Large enough, from one district.

**If it fails:** Collect more or better data; small samples (under about 20) make bootstraps unreliable.
:::

::: {.qa}
[Exchangeability (permutation tests)]{.qa-t}

**What it means:** If the program did nothing, the condition labels could be swapped between students without changing anything.

**Why it matters:** The permutation test works by shuffling labels. If labels were assigned to whole schools, shuffling them between individual students mimics a different study.

**Check it in R:**

Check how labels were assigned: here, whole schools got the program.

**What we found:** Shuffling individual students' labels is a simplification. Shuffling **whole schools'** labels would match the real design.

**If it fails:** Permute at the level where the treatment was assigned (schools).
:::

::: {.qa}
[Not needed: normality]{.qa-t}

**What it means:** Bootstraps and permutation tests don't assume bell-shaped data.

**Why it matters:** That's their main advantage for skewed data like counselor visits or medians.

**Check it in R:**

Nothing to check.

**What we found:** —

**If it fails:** —
:::

::: {.qverdict}
**Verdict:** resampling frees you from the bell curve, but not from independence. School clustering still matters here.
:::
:::
<!--/ASSUME-->




::: {.qstep}
Compute your statistic (a mean, a median…) on each resample, and do it **thousands** of times.

- **What this means:** the spread of those results shows how much your estimate would wobble if you could repeat the study.
- **Why it helps:** you get the uncertainty from your own data, without a formula.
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



![](figures/ch20-o19_p2-1.png)


:::

::: {.qstep}
Cut off the lowest and highest 2.5%. What's left is the **95% percentile confidence interval**: [7.8, 8.0] hours, around the median of 7.9.

- **What this means:** the true median sleep is very likely in that range.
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



![](figures/ch20-o19_p3-1.png)


:::

::: {.qstep}
The 95% bootstrap confidence interval is [−0.54, −0.31].

- **What this means:** CRMHL students' stigma is very likely between 0.31 and 0.54 points lower, and the range is nowhere near 0.
- **Why it helps:** it's almost identical to the t-test's interval. When a formula's assumptions hold, both agree; when they don't, the bootstrap still works.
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

R resampled the students 5,000 times and computed the CRMHL − control gap each time.

- **What this means:** each of those numbers is what the gap might have been with a slightly different sample.
- **The problem:** 5,000 numbers is too many to report.

[Step 2 · Translate to the middle 95%]{.qthree-s}

The 2.5th and 97.5th percentiles: **−0.54 to −0.31**.

- **What this means:** 95% of the bootstrap gaps fall in this range: our 95% confidence interval.
- **Why it helps:** one range summarizes all 5,000, without assuming a bell curve.

[Step 3 · Translate to plain words]{.qthree-s}

- **What this means:** CRMHL students' stigma is very likely between 0.31 and 0.54 points lower, and the range never gets close to 0.
- **Why it helps:** a plain range is what readers can use.
- **Watch out:** the bootstrap still assumes students are independent; school clustering makes this range a bit too narrow.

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
If the program did nothing, the condition labels would be meaningless. So **shuffle them**, recompute the difference, and repeat 5,000 times.

- **What this means:** the shuffled differences show what "no effect" looks like. (You saw this in Chapter 10.)
:::

::: {.qwhy}
**Why a permutation test here?**

- ✔ We test "no effect" **without** assuming a bell curve.
- ✔ The design randomly assigned conditions, so shuffling the labels mimics the study itself.
:::

::: {.qstep}
Do CRMHL students visit the counselor more?



![](figures/ch20-o19_p4-1.png)


:::

::: {.qstep}
CRMHL students averaged 0.17 more visits, but 40% of shuffles gave a gap at least that big: p-value = 0.40.

- **What this means:** a gap that common under pure luck isn't convincing evidence that the program changed counselor visits.
:::

::: {.qformula}
$$\small p = \frac{\#\{\,|\text{shuffled difference}| \ge |\text{observed difference}|\,\}}{B}$$

| Symbol | Means | Here |
|---|---|---|
| $\#\{\dots\}$ | "the number of" shuffles meeting the condition | 1979 |
| $B$ | the number of shuffles | 5,000 |
| $|\cdot|$ | ignore the sign (two-tailed) | |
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
**Shuffle at the level of the design.** Schools were randomized, so the fully honest test shuffles labels **across schools**. With only 20 schools, that test is even less certain (Chapter 20 explains why).
:::



::: {.qback}
For counselor visits, a permutation test finds no convincing difference.
:::

::: {.qnext}
Next: a third resampling idea, judging predictions on new people.
:::
::::

<details class="check"><summary>A permutation test gives p = .40. What does that mean?</summary><div>Shuffling the labels at random produced a difference at least as big as the real one 40% of the time: no evidence of a real effect.</div></details>

## Page 5: Cross-validation: practice tests

:::: {.qpage}
::: {.qstep}
How well will a model predict **new** students?

- **The problem:** judging it on the students it learned from is like studying with the answer key: you'll think you're ready when you aren't.
:::

::: {.qstep}
**The fix: 5-fold cross-validation.** Split the data into 5 parts. Fit the model on 4 parts and test it on the 5th. Rotate until every part has been the test once.

- **Why it helps:** every prediction is made on students the model hadn't seen.



![](figures/ch20-o19_p5-1.png)



:::

::: {.qstep}
The prediction error on students the model **hadn't seen** was 1.159 points, slightly worse than the 1.157 it scores on its own training data.

- **What this means:** expect predictions for new students to miss by about 1.2 points on the 1–7 scale.
- **Why it helps:** that honest number is what you'd actually get with new students.
:::




::: {.qback}
Cross-validation shows our willingness model predicts new students almost as well as old ones.
:::

::: {.qnext}
Last page: what resampling can't fix.
:::
::::

<details class="check"><summary>Why is a model's error on its own training data too optimistic?</summary><div>The model was tuned to fit those exact students, including their noise. New students don't share that noise.</div></details>

## Page 6: Limits

:::: {.qpage}
::: {.qstep}
**Garbage in, garbage out.** The bootstrap only resamples what you have.

- **What this means:** it can't fix a biased sample.
:::

::: {.qstep}
**Tiny samples and extremes.** With 5 students, or for the maximum of a sample, bootstrap intervals can be badly off.
:::

::: {.qstep}
**Respect the design.** When whole **schools** were sampled or randomized, resample (or shuffle) whole schools, not individual students.

- **Why it matters:** otherwise the interval is too narrow, just like an ordinary test that ignores schools.
:::

::: {.qnote}
**Always report** how many resamples you used: "5,000 bootstrap resamples."
:::



::: {.qsolved}
**Problem solved:** without any formula assumptions, the program's effect on stigma holds up (bootstrap CI (confidence interval) −0.54 to −0.31), the effect on counselor visits doesn't, and our prediction model isn't overfit.
:::

::: {.qnext}
Next chapter: resampling taught us to respect the design. Chapter 20 handles the biggest design issue: students in schools.

[Go to Chapter 20 →](20-multilevel.html)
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

## Summary

- **Resampling** uses your own data, reused many times, instead of formulas.
- The **bootstrap** samples **with replacement** to estimate standard errors and **percentile CIs** for almost any statistic.
- **Permutation tests** shuffle group labels to build the null distribution; p = share of shuffles as extreme as the real result.
- Resample at the **level of the design**: bootstrap or shuffle whole schools when schools were sampled or randomized.
- The bootstrap can't fix biased samples and struggles with tiny samples and extreme statistics.
- **Cross-validation** estimates how well a model predicts new data and exposes overfitting.
