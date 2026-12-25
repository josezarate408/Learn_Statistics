
Did CRMHL students end up more willing to seek help than control students? Did students know more after the program than before? Both compare **two means**: two groups of different people, or the same people measured twice. This chapter covers the t-tests for both designs, and how to show them honestly in graphs.

::: {.qnote}
**The whole chapter in one breath:** a t-test divides the **difference between two means** by its **standard error**. Different people → the **independent t-test** (use Welch's version). The same people twice → the **dependent (paired) t-test**, which works on each person's change. Report the difference, its confidence interval and **Cohen's d**.
:::

::: {.qprev}
Chapter 11 compared one sample with a fixed number. Chapter 12 compares two samples with each other.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| independent design (between groups) | different people in each group. |
| repeated measures (within subjects) | the same people measured in every condition. |
| independent t-test | compares two separate groups' means. |
| Welch's t-test | the independent t-test without assuming equal spreads; R's default. |
| dependent (paired) t-test | compares the same people's two scores, using each person's difference. |
| standard error of the difference | how much a difference between two means would wobble by luck. |
| Cohen's *d* | a difference in standard-deviation units: 0.2 small, 0.5 medium, 0.8 large. |
:::

::: {.qproblem}
**Did the program make a difference?** We'll compare CRMHL with control students on willingness, and students' knowledge before and after the program.
:::

## Page 1: Looking at differences

::: {.qwords}
**New words on this page**

- **Repeated measures:** Measuring the same people more than once, like before, after and later.
:::

:::: {.qpage}
::: {.qstep}
**Where we're going.** This chapter compares **two** groups or two time points: do CRMHL students differ from control students? Did students change from before to after the program?

There are two ways to collect data for comparing two conditions:

- **Independent design:** **different** people in each condition (CRMHL students vs control students).
- **Repeated measures:** the **same** people in both conditions (each student's knowledge before **and** after).

- **Think of it like…** testing two running shoes. You could give shoe A to one group of runners and shoe B to another (independent), or have every runner try both shoes (repeated measures). Trying both is fairer, because each runner is compared with themselves.
- **Why it matters:** the two designs need different t-tests, and different error bars.
:::

::: {.qstep}
A good first look at an independent design: each group's mean with **error bars** (95% confidence intervals).



```{.output .warn}
Warning: Removed 65 rows containing non-finite values
(`stat_summary()`).
```



![](figures/ch12-n12_eb-1.png)



- **Reading the graph:** each dot is a group's mean willingness; the line through it is the 95% confidence interval, the range where the group's true mean probably lies.
- **What this means:** the CRMHL mean is higher, and the two intervals don't overlap.
:::

::: {.qstep}
**Sampling distributions and the standard error, again.** If the program did nothing, the difference between two sample means would still bounce around zero by luck. The spread of those luck-differences is the **standard error of the difference**.

- **What this means:** it's the yardstick for "how big a difference does luck usually make?" If luck usually makes differences of about 0.2 points, a difference of 1 point stands out; a difference of 0.1 doesn't.
- **Why it helps:** every t-test is just **difference ÷ standard error of the difference**. The two designs only differ in how they measure that standard error.
:::
::: {.qnext}
Two groups differ in this sample, but is it more than luck? Next: the logic of the t-test that answers that.
:::
::::

<details class="check"><summary>Each student is tested with and without music. Independent or repeated-measures design?</summary><div>Repeated measures: the same students are in both conditions.</div></details>

## Page 2: The t-test: rationale, and the t-test as a general linear model

:::: {.qpage}
::: {.qstep}
**The rationale for the t-test**, in four steps:

1. Two samples give two means; they'll differ a little even if the program did nothing.
2. Work out how much they'd usually differ by luck: the **standard error of the difference**.
3. Divide the real difference by it: **t = difference ÷ standard error**.
4. Look up how often luck alone gives a t that big. A t of 1 means the difference is the size luck typically makes; a t of 5 means five times that. Then look it up (the t distribution, Chapter 9): the **p-value**.
:::

::: {.qstep}
**The t-test as a general linear model.** Here's a surprise that will save you a lot of learning later. Code the groups as 0 (control) and 1 (CRMHL) and fit a regression (Chapter 6). R does the 0/1 coding itself when the predictor is a category:



```{.r}
round(coef(summary(lm(help_intent ~ condition, data = survey))), 3)
```



```{.output}
               Estimate Std. Error t value Pr(>|t|)
(Intercept)       4.471      0.076  58.466        0
conditionCRMHL    0.594      0.109   5.447        0
```



- **What this means:** the intercept (4.47) is the control mean. The slope (0.59) is the **difference** between the means, and its t value (5.45) is exactly the Student's t-test.
- **Think of it like…** a Swiss Army knife: one tool that folds out into many. A **general linear model** is that tool, and the t-test is one of its blades.
- **Why it helps:** t-tests, ANOVA and regression are all the **same model** (outcome = model + error). Learn it once and every later chapter is a variation.
:::

::: {.qnote}
**Assumptions to check:** independence; roughly normal scores in each group (or a large sample); equal spreads (for Student's t only; Welch's t doesn't need it). How to check each one: [Chapter 10, Exploring assumptions](10-assumptions.html).
:::
::: {.qnext}
A t-test is signal ÷ noise. Next: running one for two separate groups of students.
:::
::::

<details class="check"><summary>In lm(outcome ~ group) with groups coded 0 and 1, what does the slope equal?</summary><div>The difference between the two groups' means.</div></details>

## Page 3: The independent t-test

::: {.qwords}
**New words on this page**

- **Independent t-test:** Compares the means of two separate groups of people.
:::

:::: {.qpage}
::: {.qstep}
Willingness to seek help (1–7) in each condition. Dots are students, the box shows the middle half, and the diamond is the mean:



![](figures/ch12-o12_p4-1.png)


:::

::: {.qwhy}
**Why an independent-samples (Welch) t-test here?**

- ✔ **Two separate groups** of students (CRMHL and control).
- ✔ A **number** outcome (willingness 1–7).
- ✔ **Welch's** version doesn't assume the groups have equal spreads, so it's the safe default.
:::

::: {.qstep}
CRMHL students are **0.59 points** more willing. Welch's t(532.87) = 5.45, p-value below .001, 95% confidence interval [0.38, 0.81].

- **What this means:** on the 1–7 scale, CRMHL students are about half a point more willing to seek help, and luck almost never makes a gap that big.
:::

::: {.qformula}
$$t = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}}$$

| Symbol | Means | Here |
|---|---|---|
| $\bar{x}_1, \bar{x}_2$ | the two group means (control, CRMHL) | 4.47, 5.06 |
| $s_1, s_2$ | each group's SD | 1.29, 1.23 |
| $n_1, n_2$ | each group's size | 272, 263 |
| bottom part | the standard error of the gap (Welch: each group keeps its own SD) | 0.109 |
:::

::: {.qread}
[Welch Two Sample t-test: t = −5.45, df = 532.87, p-value = 7.6e-08, 95% CI −0.81 to −0.38, means 4.47 (control) and 5.06 (CRMHL)]{.rsays}

| R says | In plain English |
|---|---|
| means | CRMHL students rated their willingness 0.59 points higher on the 1–7 scale. |
| t = −5.45 | **t (the t-test value):** Minus only because R did control − CRMHL. The gap is 5.5 times its standard error. |
| 95% CI −0.81 to −0.38 | **95% CI (confidence interval):** Control minus CRMHL is believably that range: CRMHL is 0.38 to 0.81 points higher. |
| p-value | **p-value:** A gap this big would almost never happen if the program made no difference. |

**In APA 7:**

> Students in CRMHL schools reported more willingness to seek help (*M* = 5.06) than students in control schools (*M* = 4.47), Welch's *t*(532.87) = 5.45, *p* < .001, *d* = 0.47, 95% CI for the difference [0.38, 0.81].
:::

<!--THREE-->
::: {.qthree}
**📖 One finding, three steps:** are CRMHL students more willing to seek help?

[Step 1 · What R gives you first: the t-test value]{.qthree-s}

R says t (the t-test value) = **−5.45**.

- **What this means:** the gap in willingness is about 5 times bigger than the gap luck usually creates. (The minus sign just means R subtracted CRMHL from control.)
- **The problem:** it's not in any unit you care about.

[Step 2 · Translate to the p-value]{.qthree-s}

p-value **< .001**.

- **What this means:** a gap this big would almost never happen by luck if the program did nothing.
- **Why it helps:** it answers "real or luck?" Here: real.

[Step 3 · Translate to the size of the gap]{.qthree-s}

Control averaged **4.47**, CRMHL **5.06** on the 1–7 scale, Cohen's d = 0.47.

- **What this means:** CRMHL students were about 0.6 points more willing to seek help, a small-to-medium effect.
- **Why it helps:** points on the real scale are what people can picture.

:::
<!--/THREE-->



::: {.qstep}
- **Watch out:** R printed t (the t-test value) = −5.45 with a **minus** sign. That's only because it subtracted control − CRMHL (control is listed first). Say the direction in words.
:::

::: {.qnote}
**Use Welch's version** (R's default). It doesn't assume the two groups have equal spreads, and it's almost never worse than the older Student's version.
:::



::: {.qback}
CRMHL students were 0.59 points more willing to seek help than control students.
:::

::: {.qnext}
R did the work. Next: what's inside the t-test value, piece by piece.
:::
::::

<details class="check"><summary>R lists control first and prints t (the t-test value) = −5.45. Which group has the higher mean?</summary><div>CRMHL: control − CRMHL is negative, so CRMHL is higher.</div></details>

## Page 4: The independent t-test equation explained

:::: {.qpage}
::: {.qstep}
The top of the equation is the **signal**: the difference between the two means. The bottom is the **noise**: the standard error of that difference, built from each group's spread and size.

- **Bigger difference** → bigger t.
- **More spread** within groups → bigger noise → smaller t.
- **More people** → smaller noise → bigger t.
- **Think of it like…** hearing a friend across a room. The difference is their voice (signal); the chatter around you is the noise. A louder voice or a quieter room makes them easier to hear.
:::

::: {.qstep}
**Two versions of the noise:**

- **Student's t-test** ("Student" was the pen name of William Gosset, who invented it while testing beer at the Guinness brewery) pools the two groups' variances into one, so it **assumes equal spreads**. df = n~1~ + n~2~ − 2.
- **Welch's t-test** keeps each group's variance separate (the formula below) and adjusts the df. It's accurate whether or not the spreads are equal, which is why it's R's default.



```{.r}
t.test(help_intent ~ condition, data = survey)                    # Welch (default)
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



```{.r}
t.test(help_intent ~ condition, data = survey, var.equal = TRUE)  # Student
```



```{.output}

	Two Sample t-test

data:  help_intent by condition
t = -5.447, df = 533, p-value = 7.833e-08
alternative hypothesis: true difference in means between group control and group CRMHL is not equal to 0
95 percent confidence interval:
 -0.8082896 -0.3798115
sample estimates:
mean in group control   mean in group CRMHL 
             4.470588              5.064639 
```



**Reading the code:** `help_intent ~ condition` compares willingness between the conditions. `var.equal = TRUE` switches to Student's version. Everything after `#` is a comment.

- **What this means:** here the two versions agree (t = −5.45 vs −5.45), because the spreads are similar. When they're not, Welch is the one to trust.
:::

::: {.qformula}
$$t_{\text{Welch}} = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}}$$

$$t_{\text{Student}} = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{s_p^2\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}$$

| Symbol | Means | Here |
|---|---|---|
| $\bar{x}_1, \bar{x}_2$ | the two group means | 4.47 and 5.06 |
| $s_1^2, s_2^2$ | each group's variance | |
| $n_1, n_2$ | each group's size | |
| $s_p^2$ | the pooled variance: both groups' variances averaged, weighted by size | |

**Reading the Welch formula in words:** the difference between the means, divided by the square root of (group 1's variance ÷ its size + group 2's variance ÷ its size).
:::
::: {.qnext}
The difference is real. Next: how **big** is it? Cohen's d answers in standard-deviation units.
:::
::::

<details class="check"><summary>Why can Welch's t-test be used even when the groups' spreads are equal?</summary><div>Because it gives almost the same answer as Student's t-test then, and stays accurate when the spreads differ.</div></details>

## Page 5: How big? Cohen's d

:::: {.qpage}
::: {.qstep}
A p-value says **whether** there's a difference. **Cohen's d** says **how big**: the difference measured in standard deviations.



![](figures/ch12-o12_p5-1.png)



:::

::: {.qstep}
For willingness, d = **0.47**.

- **What this means:** the groups' averages are about half a standard deviation apart, a small-to-medium difference (rough guide: 0.2 small, 0.5 medium, 0.8 large).
- **Why context helps:** in school prevention research, 0.2 to 0.3 is typical, so this is a solid effect for a program like this.
:::

::: {.qformula}
$$d = \frac{\bar{x}_2 - \bar{x}_1}{s_{\text{pooled}}}$$

| Symbol | Means | Here |
|---|---|---|
| $d$ | Cohen's *d*: the gap in SD units | 0.47 |
| $\bar{x}_2 - \bar{x}_1$ | the difference between the group means | 0.59 |
| $s_{\text{pooled}}$ | the two groups' SDs averaged | 1.26 |

**In plain English:** The gap between two averages, measured in standard deviations. d = 0.5 means the groups sit half a standard deviation apart.
:::

::: {.qstep}
- **Watch out:** the curves **overlap** a lot. Plenty of control students are more willing than plenty of CRMHL students. A difference in averages isn't a difference in every person.
:::



::: {.qback}
That willingness gap is Cohen's *d* = 0.47: small-to-medium.
:::

::: {.qnext}
So far the two groups were different people. Next: the same people measured twice, which needs a different t-test.
:::
::::

<details class="check"><summary>Group A averages 7.6, group B 5.8, pooled SD 1.0. What's Cohen's d?</summary><div>(7.6 − 5.8) ÷ 1.0 = 1.8, a very large difference.</div></details>

::: {.qtip}
**Tip:** R's `t.test()` uses Welch's version by default. That's a good thing: keep the default unless you have a strong reason not to.
:::

## Page 6: The dependent (paired) t-test

::: {.qwords}
**New words on this page**

- **Paired t-test:** Compares two means from the same people (like before and after).
:::

:::: {.qpage}
::: {.qstep}
Each line is one student's knowledge score **before** and **after** the program (40 students shown):



![](figures/ch12-o12_p3-1.png)


:::

::: {.qwhy}
**Why a paired t-test here?**

- ✔ The **same students** were measured **twice** (before and after).
- ✔ Their two scores are linked, so we analyze each student's **change**.

**Why not the independent t-test?** It would treat before and after as different people, wasting the pairing and adding noise.
:::

::: {.qstep}
Because it's the **same** students, compare each student with **themselves**: work out each one's change, then test whether the average change is 0.

- **What this means:** each student is their own comparison.
- **Why it helps:** differences between students (some just know more) drop out, so the test is more sensitive. Like weighing yourself before and after a vacation: what matters is **your** change.
:::

::: {.qstep}
Knowledge rose by **1.45 questions** on average, 95% confidence interval [1.25, 1.64], t(563) = 14.7, p-value below .001.

- **What this means:** students answered about 1.4 more questions correctly after the program, and the interval stays well above 0.
:::

::: {.qformula}
$$t = \frac{\bar{d}}{s_d / \sqrt{n}}$$

$$d_i = \text{after}_i - \text{before}_i$$

| Symbol | Means | Here |
|---|---|---|
| $d_i$ | one student's change score | after − before |
| $\bar{d}$ | "d-bar": the average change | 1.45 questions |
| $s_d$ | the SD of the changes | 2.33 |
| $n$ | number of students with both scores | 564 |
:::

::: {.qread}
[Paired t-test: t = 14.74, df = 563, p-value = 7.9e-42, 95% CI 1.25 to 1.64, mean difference = 1.45]{.rsays}

| R says | In plain English |
|---|---|
| mean difference = 1.45 | On average, students answered about 1.4 more questions correctly after the program. |
| t = 14.74 | **t (the t-test value):** That gain is 15 times bigger than its standard error. Positive = after is higher. |
| 95% CI | **95% CI (confidence interval):** The true average gain is believably 1.25 to 1.64 questions. |

**In APA 7:**

> Mental health knowledge increased from before (*M* = 9.83) to after the program (*M* = 11.28), *t*(563) = 14.74, *p* < .001, mean change = 1.45, 95% CI [1.25, 1.64].
:::

::: {.qnote}
**Why pairing is powerful:** big differences **between** students (some just know more) cancel out, leaving only the change. Less noise, clearer signal.
:::



::: {.qback}
Knowledge rose about 1.4 questions from before to after the program.
:::

::: {.qnext}
Paired data need special care in graphs too. Next: why ordinary error bars mislead for repeated measures.
:::
::::

<details class="check"><summary>Why would an independent-samples t-test be wrong for before/after scores from the same students?</summary><div>The two sets of scores aren't independent: they come from the same people. The paired test uses each student's own change.</div></details>

## Page 7: A problem with error bars for repeated measures

:::: {.qpage}
::: {.qstep}
Knowledge before and after the program, for the **same** 564 students, drawn with ordinary error bars:



![](figures/ch12-n12_raw-1.png)



- **Think of it like…** judging whether a diet worked by comparing the average weight of a room before and after. People's weights differ hugely from each other, so the room's average looks fuzzy. But if you compare each person with their own earlier weight, a small loss shows up clearly.
- **The problem:** these error bars include the big differences **between** students (some just know more than others). But a repeated-measures test removes those, because each student is compared with themselves. So the bars look far more uncertain than the test really is.
:::

::: {.qstep}
**The fix: adjust the scores so only the within-student differences remain.** Four steps:

1. **Each student's own mean** across the two times.
2. **The grand mean:** everyone's average across both times (10.56).
3. **The adjustment factor** for each student: grand mean − their own mean.
4. **Adjusted values:** add the adjustment to each of that student's scores.

**A tiny example:** suppose the grand mean is 10. A student who scored 6 before and 8 after has a personal mean of 7, so their adjustment is 10 − 7 = +3: their scores become 9 and 11. Their **change** (+2) is untouched; only their overall level moves to match everyone else's.



```{.r}
own   <- (both$mhl_pre + both$mhl_post) / 2           # step 1
grand <- mean(c(both$mhl_pre, both$mhl_post))          # step 2
adj   <- grand - own                                   # step 3
pre_adj  <- both$mhl_pre  + adj                        # step 4
post_adj <- both$mhl_post + adj
c(mean(pre_adj), mean(post_adj))                       # the means don't change
```



```{.output}
[1]  9.833333 11.278369
```


:::

::: {.qstep}


![](figures/ch12-n12_adjplot-1.png)



- **What this means:** each student now has the same personal average, so the differences **between** students are gone. The means are unchanged, but the error bars shrink to show the uncertainty that actually matters for the before–after comparison.
- **Why it helps:** the picture now agrees with the paired t-test (next page).
:::
::: {.qnext}
Next: what's inside the paired t-test value, and why it's usually more powerful.
:::
::::

<details class="check"><summary>Why do ordinary error bars overstate the uncertainty in a repeated-measures design?</summary><div>Because they include the differences between people, which a repeated-measures comparison removes by comparing each person with themselves.</div></details>

## Page 8: The dependent t-test equation explained

:::: {.qpage}
::: {.qstep}
**The key idea:** the dependent (paired) t-test turns two columns into one: each student's **difference** (after − before). Then it's a one-sample t-test asking whether the average difference is 0.

- **Signal:** the mean difference, 1.45 questions.
- **Noise:** the standard error of the differences = SD of the differences ÷ √n = 2.33 ÷ √564 = 0.098.
- **t** = 1.45 ÷ 0.098 = **14.74**, with df = n − 1 = 563.
:::

::: {.qstep}


```{.r}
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



**Reading the code:** the first two arguments are the after and before scores; `paired = TRUE` tells R to pair each student's two scores rather than treat them as separate groups. In the output, `mean difference` (or `mean of the differences`) is the average change.

- **What this means:** knowledge rose by about 1.4 questions, and a rise that big would essentially never happen by luck (p-value < .001).
- **Why the differences matter:** students who knew a lot before tended to know a lot after (r = 0.77), so their differences vary much less than their raw scores do. Less noise → a more sensitive test.
:::
::: {.qnext}
So far the outcome was a score. Next: comparing two groups on a yes/no outcome, as a percentage.
:::
::::

<details class="check"><summary>A paired t-test is really which simpler test, done on the differences?</summary><div>A one-sample t-test of whether the mean difference is 0.</div></details>

## Page 9: Comparing two groups' percentages




:::: {.qpage}
::: {.qstep}
Did more students seek help in CRMHL schools? <span class="k-odds">110 of 283</span> CRMHL students (39%) versus <span class="k-no">69 of 281</span> control students (25%).



![](figures/ch12-o11_p2-1.png)


:::

::: {.qwhy}
**Why a two-proportion test here?**

- ✔ The outcome is **yes or no**.
- ✔ There are **two separate groups**, and we compare their **percentages**.
:::

::: {.qstep}
`prop.test()` checks whether that 14-point gap is bigger than luck: z ≈ 3.7, p-value below .001.

- **What this means:** about 14 more students in every 100 sought help in CRMHL schools, and luck almost never makes a gap that big.
- **Why the picture helps:** the two error bars barely overlap.
:::

::: {.qformula}

$$z = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\bar{p}(1 - \bar{p})\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}}$$

| Symbol | Means | Here |
|---|---|---|
| $\hat{p}_1, \hat{p}_2$ | each group's share | 0.389 (CRMHL), 0.246 (control) |
| $\bar{p}$ | "p-bar": the share for both groups combined | 179 ÷ 564 = 0.317 |
| $n_1, n_2$ | group sizes | 283, 281 |
:::

::: {.qread}
[X-squared = 13.33, df = 1, p-value = 0.000, 95% CI 0.067 to 0.219, prop 1 = 0.389, prop 2 = 0.246]{.rsays}

| R says | In plain English |
|---|---|
| prop 1, prop 2 | 39% of CRMHL students and 25% of control students sought help. |
| 95% CI | **95% CI (confidence interval):** The real gap is believably between 7 and 22 percentage points. |
| p-value = 0.000 | **p-value:** A gap this big would almost never happen if the program made no difference. |

**In APA 7:**

> More students sought help in CRMHL schools (38.9%) than in control schools (24.6%), χ²(1, *N* = 564) = 13.33, *p* < .001, difference = 14 percentage points, 95% CI [7, 22].
:::



::: {.qback}
Splitting by condition: 39% of CRMHL students vs 25% of control students sought help.
:::

::: {.qnext}
Last page: how to decide which comparison your design needs.
:::
::::

<details class="check"><summary>45 of 100 students in one group and 30 of 100 in another sought help. What's the difference in percentage points?</summary><div>45% − 30% = 15 percentage points.</div></details>

## Page 10: Between groups or repeated measures?

:::: {.qpage}
::: {.qstep}
What happens if you analyze before–after data with the **wrong** test, the independent t-test?



```{.r}
c(paired = unname(t.test(both$mhl_post, both$mhl_pre, paired = TRUE)$statistic),
  independent = unname(t.test(both$mhl_post, both$mhl_pre)$statistic))
```



```{.output}
     paired independent 
  14.741106    7.308998 
```



**Reading the code:** it runs both tests on the same data and keeps only each test's t value (`$statistic`); `unname()` just tidies the labels. The `c()` puts the two numbers side by side.

- **What this means:** the same data give t = 14.7 with the right test but only 7.3 with the wrong one. Ignoring the pairing throws away the fact that each student is their own comparison.
- **The rule:** let the **design** choose the test, never the result.
:::

::: {.qstep}
**Choosing a design:**

- **Repeated measures** need fewer people and are more sensitive, because differences between people drop out. **The catch:** practice, tiredness or the order of conditions can affect the second measurement.
- **Independent groups** avoid order effects and suit things you can't undo (like a program), but need more people.
- **Why it helps:** knowing the trade-off lets you plan the strongest study for your question.
:::
::::

<details class="check"><summary>A study measures students' stress before and after exam week. Which t-test fits?</summary><div>The dependent (paired) t-test, because the same students are measured twice.</div></details>

::: {.qwrong}
**What could go wrong?** **Using the wrong t-test for before-and-after data.** Treating the same students' two scores as two separate groups throws away your secret weapon (each student is their own comparison). Let the design pick the test.
:::

## Do it in R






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



```{.r}
wilcox.test(counselor_visits ~ condition, data = survey)
```



```{.output}

	Wilcoxon rank sum test with continuity correction

data:  counselor_visits by condition
W = 43970, p-value = 0.595
alternative hypothesis: true location shift is not equal to 0
```



::: {.box .code}
Here's what each part does:

- `t.test(x, mu = 9)`: one-sample t-test, is the mean different from 9?
- `both` keeps students who have an after score. `t.test(after, before, paired = TRUE)`: paired t-test on each student's change (after − before).
- `t.test(y ~ group, data = ...)`: Welch's independent-samples t-test. Read `~` as "by."
- `wilcox.test(y ~ group)`: the rank-based version for skewed data.
:::

## Reading the output and writing it in APA 7





The general layout of a test printout is in Chapter 9. Here are the three *t*-test outputs you'll meet, and how each becomes an APA sentence.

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

- Two designs: **independent** (different people) and **repeated measures** (the same people twice).
- Every t-test is **difference ÷ standard error of the difference**; the t-test is also a **regression** with a 0/1 predictor.
- **Independent t-test:** use **Welch's** version (R's default); Student's pools the variances and assumes equal spreads.
- **Dependent t-test:** a one-sample t-test on each person's **difference**; more sensitive because differences between people drop out.
- Ordinary error bars overstate uncertainty for repeated measures; **adjust** the scores (grand mean − each person's mean) before plotting.
- Report the difference, its CI and **Cohen's d**; for percentages, compare two proportions with `prop.test()`.
- Let the **design** choose the test.

::: {.qnext}
**Next chapter:** Chapter 13 shows how to compare three or more groups at once with one-way ANOVA.

[Go to Chapter 13 →](13-one-way-anova.html)
:::
