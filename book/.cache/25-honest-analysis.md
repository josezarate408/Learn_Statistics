
A p-value only means something if the analysis was decided **before** looking at the results. Researchers make dozens of small choices along the way: which outcome, which students to drop, when to stop collecting. If those choices drift toward *p* < .05, even without meaning to, "significant" results can be mostly noise. This chapter shows how that happens, how to guard against it, and how to report results honestly, in six illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** every extra analysis is another lottery ticket for a false alarm. **Decide your plan in advance**, report **everything** you tested, and describe results by their **size**, not just "significant."
:::

::: {.qprev}
Chapter 25 covered bias in the data. Now the bias in us, the analysts, and how to stay honest.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| p-value (*p*) | how often luck alone would give a result at least this big if nothing were going on. Small (below .05) = luck is a poor explanation. |
| CI (confidence interval) | a range of believable values for the true effect, usually 95%. |
| *d* (Cohen's d) | an effect size: the difference between two means in standard-deviation units. 0.2 small, 0.5 medium, 0.8 large. |
:::


::: {.qproblem}
**How do we report the program's effect on willingness honestly, so readers can trust it?**
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** If we test many outcomes, how do we avoid fooling ourselves with lucky results?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)
- `mhl_post`: mental health literacy: a knowledge quiz score, after the program. *Coded:* 0 to 20
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)
- `sleep_hrs`: hours of sleep on a school night. *Coded:* hours, e.g. 7.5

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition | stigma_post| mhl_post| help_intent| sleep_hrs|
|:----------|:---------|-----------:|--------:|-----------:|---------:|
|ID001      |control   |        2.75|        7|           4|       6.4|
|ID002      |control   |        4.00|        9|           5|       8.5|
|ID003      |control   |          NA|       NA|          NA|      10.0|
|ID004      |control   |        2.00|       13|           4|       8.9|
|ID061      |CRMHL     |        2.25|       10|           5|       8.8|
|ID062      |CRMHL     |        1.50|       12|           5|       7.1|
|ID063      |CRMHL     |        3.00|       10|           3|       6.5|
|ID064      |CRMHL     |        2.25|       13|           7|       8.2|


:::

## Page 1: The garden of forking paths

:::: {.qpage}
::: {.qstep}
Flip a coin and call "heads" only **after** you see how it lands. You'll be right every time, and it means nothing. Choosing your analysis after seeing the data is a quieter version of the same thing.
:::

::: {.qstep}
Each small choice splits the path. Two outcomes × two outlier rules × two covariate sets × two subgroups = **16 analyses**:



![The garden of forking paths: many analysis choices, many chances for a fluke.](figures/ch25-o18_p1-1.png)


:::

::: {.qstep}
Even if nothing is real, 16 tries give about a **56%** chance that at least one path crosses *p* < .05. Report only that one and it looks like a discovery. That's **p-hacking**, and it rarely feels like cheating in the moment.
:::

::: {.qformula}
$$P(\text{at least one false alarm}) = 1 - (1 - \alpha)^k$$

| Symbol | Means | Here |
|---|---|---|
| $\alpha$ | false-alarm rate per test | 0.05 |
| $k$ | number of analyses tried | 16 |
| result | chance at least one "works" by luck | 1 − 0.95¹⁶ = 0.56 |

**In plain English:** Each test has a 95% chance of no false alarm. Run k tests and those 95%s multiply together, shrinking fast. Whatever's left over is your chance of at least one false alarm.

**Does R calculate this for you?** It's one line of arithmetic, `1 - (1 - 0.05)^k`. To protect against it, `p.adjust(pvals, method = "holm")` corrects a set of p-values for you.
:::



::: {.qback}
We picked willingness and stigma as outcomes **before** looking, so we didn't wander the garden of forking paths.
:::

::: {.qnext}
Many paths raise false alarms. Next: watch it happen with fake data.
:::
::::

<details class="check"><summary>3 outcomes × 2 exclusion rules × 2 subgroups. How many analyses?</summary><div>3 × 2 × 2 = 12.</div></details>

## Page 2: Going fishing

:::: {.qpage}
::: {.qstep}
An experiment: give every student a **random** "group" by coin flip, so groups truly can't differ. Then test 20 outcomes:



![Testing 20 outcomes when nothing is going on: one or two look significant by chance.](figures/ch25-o18_p2-1.png)


:::

::: {.qstep}
2 of the 20 came out "significant" by luck alone. Publish just those and you've "found" an effect of a coin flip.
:::

::: {.qstep}
The fix: **adjust** for the number of tests with `p.adjust()` (Holm or BH, Chapter 10). After adjusting, the smallest p-value here is 0.75: nothing survives.
:::



::: {.qback}
If we had tested 20 outcomes and reported only the winners, we'd mislead readers.
:::

::: {.qnext}
Fishing finds flukes. Next: so does peeking.
:::
::::

<details class="check"><summary>A study tests 20 outcomes and reports the 1 that was significant. Why be skeptical?</summary><div>With 20 tests, about one "significant" result is expected by chance even if nothing is real.</div></details>

## Page 3: Peeking at the data

:::: {.qpage}
::: {.qstep}
**Optional stopping**: check the p-value every time 10 more students come in, and stop as soon as it dips below .05.
:::

::: {.qstep}
We simulated 500 studies with **no** real effect, peeking after every 10 students:



![Peeking at the data and stopping when p < .05 inflates false alarms.](figures/ch25-o18_p3-1.png)



The false-alarm rate jumps from 5% to about **23%**.
:::

::: {.qnote}
**Fix:** decide the sample size in advance (a power analysis), or use a method built for checking as you go (sequential designs).
:::



::: {.qback}
We fixed the sample size in advance; no peeking.
:::

::: {.qnext}
Now you know the traps. Next: habits that keep you honest.
:::
::::

<details class="check"><summary>Why does checking the p-value repeatedly inflate false alarms?</summary><div>The p-value wanders by chance as data come in; stopping the first time it dips below .05 catches those random dips.</div></details>

## Page 4: How to stay honest

:::: {.qpage}
::: {.qstep}
**Pre-register.** Write your hypotheses, outcomes, exclusions and analysis plan **before** seeing the data, with a timestamp. Like a magician's **sealed prediction envelope**: nobody can say you changed the plan after the trick.
:::

::: {.qstep}
**Label your analyses.** **Confirmatory** = planned. **Exploratory** = found along the way. Exploring is fine; dressing exploration up as confirmation isn't.
:::

::: {.qstep}
**Report everything** you measured and every test you ran. Lead with **effect sizes and CIs**. **Share data and code**. Show the result holds under other reasonable choices (**robustness checks**).
:::

::: {.qnote}
**The replication crisis:** when big teams repeated famous psychology findings, many didn't come out the same, and the effects were usually smaller. These habits are the field's response.
:::



::: {.qback}
We'd pre-register the plan, label anything extra as exploratory and share the code.
:::

::: {.qnext}
Honest analysis needs honest reporting. Next: numbers and graphs.
:::
::::

<details class="check"><summary>What's the difference between confirmatory and exploratory analyses?</summary><div>Confirmatory analyses were planned before seeing the data; exploratory ones were found along the way and should be labeled as such.</div></details>

::: {.qtip}
**Tip:** Write your analysis plan down (even in a dated email to yourself) before you look at the results. It's the easiest protection against fooling yourself.
:::

## Page 5: Honest numbers and honest graphs

:::: {.qpage}
::: {.qstep}
**Absolute vs relative.** A program cuts a problem from 2% to 1%. "Risk **halved**!" (relative) sounds huge; "**1 percentage point** lower" (absolute) is the honest size. Give both. The **number needed to treat** here is 1 ÷ 0.01 = **100** students per prevented case.
:::

::: {.qformula}
$$ARR = p_c - p_t$$

$$RRR = \frac{p_c - p_t}{p_c}$$

$$NNT = \frac{1}{ARR}$$

| Symbol | Means | Here |
|---|---|---|
| $p_c$ | rate in the control group | 0.02 |
| $p_t$ | rate in the program group | 0.01 |
| $ARR$ | absolute risk reduction | 0.01 (1 point) |
| $RRR$ | relative risk reduction | 0.50 ("halved") |
| $NNT$ | number needed to treat to prevent one case | 100 |

**In plain English:** The control group's rate minus the treatment group's rate. If 20% of controls and 15% of treated students struggle, the program cut the risk by 5 percentage points.

**Does R calculate this for you?** It's one line of arithmetic once you have the two percentages, e.g. from `prop.table(table(group, outcome), 1)`. `prop.test()` gives a confidence interval for the difference.
:::

::: {.qstep}
**Bars start at zero.** Same two means, two pictures:



![The same data drawn misleadingly (left) and honestly (right).](figures/ch25-o18_p5-1.png)



The cut-off axis makes a 0.6-point gap look enormous. Show the full scale and the uncertainty.
:::



::: {.qback}
We'll show the full 1–7 scale with error bars, and give absolute numbers.
:::

::: {.qnext}
Next: significant isn't the same as important.
:::
::::

<details class="check"><summary>Bars of 62% and 65% on an axis starting at 60%. How much bigger does the second bar look, and how much bigger is it?</summary><div>It looks 2.5 times bigger (5 vs 2) but is only about 5% bigger.</div></details>

## Page 6: Significant isn't the same as important

:::: {.qpage}
::: {.qstep}
A bathroom scale accurate to 0.01 pounds can reliably show you gained 0.05 pounds. Real, yes. Worth changing your life over? No.
:::

::: {.qstep}
With 20,000 students per group, willingness of 4.50 vs 4.53 is "significant" (*p* (the p-value) ≈ .02) but *d* = 0.02: **meaningless**. Always ask: is it big enough to matter, and for whom?
:::

::: {.qstep}
**Write the sentence like a weather report**: direction, size in real units, uncertainty, test.

> Students in CRMHL schools reported more willingness to seek help than students in control schools (about 0.6 points higher on a 1–7 scale, 95% CI 0.4 to 0.8; *d* = 0.47).

Compare "The program was significant (*p* < .001)," which tells the reader almost nothing.
:::



::: {.qsolved}
**Problem solved — the honest sentence:** "Students in CRMHL schools reported more willingness to seek help than students in control schools (about 0.6 points higher on a 1–7 scale, 95% CI (confidence interval) 0.4 to 0.8; *d* = 0.47), a pre-registered primary outcome."
:::

::::

<details class="check"><summary>Rewrite "The intervention was significant (p = .004)" given: means 3.9 vs 3.4 on a 1–5 scale, 95% CI (confidence interval) [0.17, 0.83], d = 0.45.</summary><div>"Students in the intervention reported a stronger sense of belonging (M = 3.9) than control students (M = 3.4), a difference of 0.5 points on a 1–5 scale, 95% CI (confidence interval) [0.17, 0.83], d = 0.45, p = .004."</div></details>

## Do it in R



```{.r}
p5 <- c(0.003, 0.012, 0.020, 0.040, 0.300)
rbind(holm = p.adjust(p5, "holm"), BH = p.adjust(p5, "BH"))
```



```{.output}
      [,1]  [,2]       [,3] [,4] [,5]
holm 0.015 0.048 0.06000000 0.08  0.3
BH   0.015 0.030 0.03333333 0.05  0.3
```



```{.r}
p_control <- 0.02; p_program <- 0.01
c(relative = (p_control - p_program) / p_control, absolute = p_control - p_program,
  NNT = 1 / (p_control - p_program))
```



```{.output}
relative absolute      NNT 
   5e-01    1e-02    1e+02 
```



::: {.box .code}
Here's what each part does:

- `p.adjust(p, "holm")` and `p.adjust(p, "BH")` correct a set of p-values for running several tests. `rbind()` shows them as two rows.
- The last lines compute the **relative** reduction (50%), the **absolute** reduction (1 percentage point) and the **number needed to treat** (100).

:::

## Page 7: A worked example by hand: how fast false alarms add up

::: {.qwords}
**New words on this page**

- **Multiple comparisons:** Running many tests at once, which raises the chance that at least one is a false alarm.
:::

:::: {.qpage}
::: {.qstep}
If every null hypothesis is true and you run k independent tests at α = .05, the chance of **at least one** false alarm is

$$1 - (1 - .05)^k$$

| Tests (k) | 1 | 5 | 10 | 20 | 50 |
|---|---|---|---|---|---|
| Chance of ≥ 1 false alarm | .05 | .23 | .40 | .64 | .92 |

With 20 tests, a "significant" result is more likely than not, even when nothing is going on.

**The Bonferroni correction** divides α by the number of tests: with 10 tests, use .05 ÷ 10 = .005 for each. Then the overall chance stays at or below .05: 1 − (1 − .005)¹⁰ = .049.
:::

::: {.qstep}
**See it happen.** Give every student 20 columns of pure random noise and correlate each with willingness to seek help. Nothing is real, yet:



```{.r}
set.seed(25)
noise <- replicate(20, rnorm(nrow(survey)))                       # 20 made-up variables
p <- apply(noise, 2, function(z) cor.test(z, survey$help_intent)$p.value)
round(sort(p), 3)                                                # the 20 p-values, smallest first
```



```{.output}
 [1] 0.050 0.158 0.161 0.254 0.321 0.337 0.351 0.351 0.403
[10] 0.423 0.471 0.486 0.503 0.514 0.621 0.716 0.782 0.835
[19] 0.849 0.914
```



```{.r}
sum(p < .05)                                                     # how many look "significant"
```



```{.output}
[1] 1
```



```{.r}
sum(p.adjust(p, method = "bonferroni") < .05)                    # after Bonferroni
```



```{.output}
[1] 0
```



Any "significant" result here is a false alarm, by design. Report how many tests you ran, decide your main tests in advance, and correct for multiple comparisons.
:::

::: {.qnote}
**Analogy:** flipping a coin 5 times and getting 5 heads is surprising. Watch 100 people each do it, and someone will; that person's coin isn't special.
:::
::::

## Page 8: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. Trying many analyses until one is significant is called \_\_\_\_\_.</summary><div>p-hacking</div></details>

<details class="check"><summary>b. Writing down hypotheses and analyses before collecting data is called \_\_\_\_\_.</summary><div>preregistration</div></details>

<details class="check"><summary>c. Checking the p-value repeatedly and stopping when it's below .05 \_\_\_\_\_ the false-alarm rate.</summary><div>inflates (raises)</div></details>

<details class="check"><summary>d. With 8 tests, the Bonferroni-corrected α is \_\_\_\_\_.</summary><div>.05 ÷ 8 = .00625</div></details>

<details class="check"><summary>e. A tiny effect can be significant in a \_\_\_\_\_ sample, so always report an \_\_\_\_\_.</summary><div>large; effect size (with a confidence interval)</div></details>

**2. Big sample, small effect.** With all students, test whether boys and girls differ on `sleep_hrs`. Report p and Cohen's d. Is it important?

<details class="check"><summary>Answer</summary><div>



`t.test(sleep_hrs ~ gender, data = ...)`: *t* = −0.58, *p* = .564, *d* = 0.05. Not significant, and a *d* this size is tiny: the difference is a few minutes of sleep at most, too small to matter in practice.

</div></details>

**3. Forking paths.** List three choices a researcher could make differently when analyzing "does CRMHL raise willingness?" that could change the result.

<details class="check"><summary>Answer</summary><div>For example: which outcome (willingness, help-seeking, counselor visits); which students to drop as outliers; whether to adjust for covariates (start-of-year scores, gender, grade); whether to analyze subgroups; how to handle missing data; and which test to use. Decide these in advance (preregister), or report all the reasonable versions.</div></details>

::: {.qwrong}
**What could go wrong?** **The forking-paths trap.** Try enough analyses and one will "work" by luck. Decide your plan in advance, and report everything you tried.
:::

## Summary

- **p-hacking**: steering analysis choices toward $p < .05$; it produces false findings even without bad intent.
- Running $m$ tests: $P(\ge 1 \text{ false positive}) = 1 - 0.95^m$. Correct with **Holm**, **Bonferroni** or **FDR**.
- **Optional stopping** inflates false positives unless planned.
- Defenses: **pre-registration**, registered reports, labelling exploratory work, reporting everything, effect sizes, power analysis, open data and code, robustness checks.
- Communicate **absolute** as well as relative effects; **NNT** = 1 / absolute risk difference.
- Honest graphs: zero baselines for bars, show uncertainty.
- **Statistical significance ≠ practical importance.** Write results with direction, size, uncertainty and test.

::: {.qnext}
**Next chapter:** Chapter 27 shows how to replace formulas with computer power (resampling).

[Go to Chapter 27 →](26-resampling.html)
:::
