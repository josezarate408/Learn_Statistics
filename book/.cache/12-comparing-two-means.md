

Did the program change knowledge? Do CRMHL students differ from control students? Do our students sleep enough? All three questions compare **means**, and all three are answered by a **t-test**. This chapter covers the three versions in eight illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** every t-test is **signal ÷ noise**: a difference divided by its standard error. Pick the version that matches your design, then report the **difference**, its **CI (confidence interval)** and **Cohen's *d***.
:::

::: {.qprev}
Chapter 11 tested categories. Back to numbers: Chapter 12 covers the three t-tests for comparing means.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| t-test | a test that compares means (one group vs a number, or two groups). It gives a *t* value and a p-value. |
| *t* (t value) | the number a t-test produces: the difference divided by its noise (standard error). The farther from 0 (in either direction), the stronger the evidence. |
| df (degrees of freedom) | roughly, how much independent information a test has; set by the sample size and the number of groups. You report it in APA. |
| p-value (*p*) | how often luck alone would give a result at least this big if nothing were going on. Small (below .05) = luck is a poor explanation. |
| CI (confidence interval) | a range of believable values for the true effect, usually 95%. |
| *d* (Cohen's d) | an effect size: the difference between two means in standard-deviation units. 0.2 small, 0.5 medium, 0.8 large. |
| *M* and *SD* | APA's abbreviations for mean and standard deviation. |
:::










::: {.qproblem}
**Did the program change students?** We'll check three ways, each with the right t-test: compare to a benchmark, compare the same students before and after, and compare CRMHL with control.
:::




## Page 1: Pick the right t-test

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

With three or more groups, use ANOVA (Ch 13); with a yes/no outcome, chi-square (Ch 11).
:::

::: {.qstep}
All three compute the same thing: the **t-test value** = difference ÷ standard error of that difference.

- **What this means:** each asks "how many times bigger than luck is this difference?"
- **The only differences:** **which** difference they test, and **how** they measure its noise.
:::



::: {.qback}
Our three checks: sleep vs a 9-hour benchmark (one-sample), knowledge before vs after (paired), willingness in CRMHL vs control (independent).
:::

::: {.qnext}
You can pick the test. Next: the simplest one, one group vs a fixed number.
:::
::::

<details class="check"><summary>Stigma measured before and after the program for the same students. Which t-test?</summary><div>Paired: the same people, measured twice.</div></details>

## Page 2: One group vs a fixed number

:::: {.qpage}
::: {.qstep}
Experts recommend about **9 hours** of sleep for teenagers. Our students average **7.91 hours**.



![](figures/ch12-p2-1.png)


:::

::: {.qwhy}
**Why a one-sample t-test here?**

- ✔ **One group** of students.
- ✔ Compared with a **fixed number** (9 hours) that comes from outside the data.
:::

::: {.qstep}
Signal: −1.09 hours. Noise: the standard error of the mean. R gives t(599) = −22.4, p-value below .001.

- **What this means:** our students sleep clearly **less** than 9 hours, about 1.1 hours short. (The minus sign means "below 9.")
- **Watch out:** this describes students in general, not a program effect.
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
One group done. Next: the same people measured twice.
:::
::::

<details class="check"><summary>A one-sample t-test gives t (the t-test value) = −22.4. What does the minus sign mean?</summary><div>The sample mean is below the fixed number you compared it with.</div></details>

## Page 3: The same people twice (paired)

:::: {.qpage}
::: {.qstep}
Each line is one student's knowledge score **before** and **after** the program (40 students shown):



![](figures/ch12-p3-1.png)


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
Same people done. Next: two separate groups.
:::
::::

<details class="check"><summary>Why would an independent-samples t-test be wrong for before/after scores from the same students?</summary><div>The two sets of scores aren't independent: they come from the same people. The paired test uses each student's own change.</div></details>

## Page 4: Two separate groups (independent)

:::: {.qpage}
::: {.qstep}
Willingness to seek help (1–7) in each condition. Dots are students, the box shows the middle half, and the diamond is the mean:



![](figures/ch12-p4-1.png)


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
We know the groups differ. Next: by how much?
:::
::::

<details class="check"><summary>R lists control first and prints t (the t-test value) = −5.45. Which group has the higher mean?</summary><div>CRMHL: control − CRMHL is negative, so CRMHL is higher.</div></details>

## Page 5: How big? Cohen's d

:::: {.qpage}
::: {.qstep}
A p-value says **whether** there's a difference. **Cohen's d** says **how big**: the difference measured in standard deviations.



![](figures/ch12-p5-1.png)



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
:::

::: {.qstep}
- **Watch out:** the curves **overlap** a lot. Plenty of control students are more willing than plenty of CRMHL students. A difference in averages isn't a difference in every person.
:::



::: {.qback}
That willingness gap is Cohen's *d* = 0.47: small-to-medium.
:::

::: {.qnext}
Size and significance are covered. Next: check that the test's assumptions hold.
:::
::::

<details class="check"><summary>Group A averages 7.6, group B 5.8, pooled SD 1.0. What's Cohen's d?</summary><div>(7.6 − 5.8) ÷ 1.0 = 1.8, a very large difference.</div></details>

## Page 6: Check the assumptions

:::: {.qpage}
<!--ASSUME-->
::: {.qassume}
**✅ Check the assumptions: the three t-tests**

::: {.qa}
[Independence: each student's answer stands alone]{.qa-t}

**What it means:** No student's answer affects another's. One row per student, and no hidden groups of people who are alike.

**Why it matters:** Every test counts each row as a brand-new piece of information. If schoolmates copy each other's answers, you have less real information than the test thinks, so the p-value comes out too small. It's like asking 30 friends at the same party whether the party is fun: that's closer to one opinion than to 30.

**Check it in R:**

No test can prove independence. You check the **design**: how were students chosen and grouped?



```{.r}
length(unique(survey$school_id))                 # how many schools
```



```{.output}
[1] 20
```



```{.r}
table(survey$condition, survey$school_id)[, 1:4]  # first 4 schools
```



```{.output}
         
          S01 S02 S03 S04
  control  30  30   0  30
  CRMHL     0   0  30   0
```



**What we found:** 600 students sit in 20 schools of 30, and **whole schools** got the program. Schoolmates are a little alike (about 5% of the spread in stigma is between schools). So independence is **bent**, not broken: the p-value here is a bit too optimistic. 

**If it fails:** Use a **multilevel model** that knows students are grouped in schools (Chapter 20). It gives honest, wider uncertainty.
:::

::: {.qa}
[Roughly normal, but of the right thing]{.qa-t}

**What it means:** **One-sample:** the scores. **Paired:** each student's **change** (after − before). **Independent:** the scores in each group.

**Why it matters:** The p-value assumes the average behaves like a bell curve. With large samples this happens anyway (the central limit theorem). It's training wheels: essential for small studies, barely needed for big ones.

**Check it in R:**

A **Q-Q plot**: dots near the line = roughly normal.



```{.r}
qd <- rbind(data.frame(v = "Stigma: close to the line", y = survey$stigma_post),
            data.frame(v = "Counselor visits: curved", y = survey$counselor_visits))
ggplot(na.omit(qd), aes(sample = y)) + stat_qq(alpha = 0.4) +
  stat_qq_line(colour = "red") + facet_wrap(~v, scales = "free_y")
```



![](figures/ch12-p6-1.png)



**What we found:** Stigma hugs the line; sleep, knowledge change and willingness look the same, and every sample has hundreds of students. Counselor visits are badly curved (most students have 0), which is why Page 7 uses ranks for them.

**If it fails:** Use a rank-based test (next page).
:::

::: {.qa}
[Equal spreads (only for the independent t-test)]{.qa-t}

**What it means:** The two groups have similar spreads. Unequal spreads are called **heteroscedasticity**.

**Why it matters:** Student's t-test pools the two spreads. If they differ a lot, the pooled number is wrong for both groups.

**Check it in R:**

Compare the SDs and run **Levene's test** for willingness:



```{.r}
tapply(survey$help_intent, survey$condition, sd, na.rm = TRUE)
```



```{.output}
 control    CRMHL 
1.291135 1.229257 
```



```{.r}
car::leveneTest(help_intent ~ condition, data = survey)
```



```{.output}
Levene's Test for Homogeneity of Variance (center = median)
       Df F value Pr(>F)  
group   1  2.7425 0.0983 .
      533                 
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



**What we found:** SDs of 1.29 and 1.23, Levene's p-value .098: close. But the decision doesn't depend on it: best practice is to use **Welch's** t-test every time, rather than letting Levene's test pick the test.

**If it fails:** Nothing to switch: Welch's t-test is R's default in `t.test()`.
:::

::: {.qa}
[No extreme outliers]{.qa-t}

**What it means:** No value is wildly far from the rest.

**Why it matters:** Averages get dragged by extreme values.

**Check it in R:**

Look at the ends of the Q-Q plot or a boxplot.

**What we found:** Fine for sleep, knowledge and willingness. Counselor visits have a long tail of high values.

**If it fails:** Rank-based tests (next page).
:::

::: {.qverdict}
**Verdict:** the t-tests are trustworthy for sleep, knowledge and willingness. Counselor visits break the normality and outlier assumptions, so they get a rank-based test.
:::

::: {.qrefs}
**📚 Where these rules come from**

- Delacre, M., Lakens, D., & Leys, C. (2017). Why psychologists should by default use Welch's *t* (the t-test value)-test instead of Student's *t* (the t-test value)-test. *International Review of Social Psychology, 30*(1), 92–101. https://doi.org/10.5334/irsp.82
- Zimmerman, D. W. (2004). A note on preliminary tests of equality of variances. *British Journal of Mathematical and Statistical Psychology, 57*(1), 173–181.
- Lumley, T., Diehr, P., Emerson, S., & Chen, L. (2002). The importance of the normality assumption in large public health data sets. *Annual Review of Public Health, 23*, 151–169.
:::
:::

::: {.qnote}
**Careful with normality tests** (like Shapiro–Wilk): with big samples they flag tiny, harmless differences; with small samples they miss real problems. Trust the plot.
:::
<!--/ASSUME-->


::: {.qback}
With hundreds of students per group, the t-tests are trustworthy even if the scores aren't perfectly normal.
:::

::: {.qnext}
Last page: what to do when they don't.
:::
::::

<details class="check"><summary>A Shapiro–Wilk test on 2,000 students gives p = .01. Should you panic?</summary><div>No. With huge samples it flags tiny departures, and the central limit theorem protects the t-test. Look at the plot.</div></details>

## Page 7: When assumptions fail: use ranks

:::: {.qpage}
::: {.qstep}
Counselor visits are **very** skewed: most students had 0, a few had 15 or more.



![](figures/ch12-p7-1.png)


:::

::: {.qwhy}
**Why a rank-based test (Wilcoxon) here?**

- ✔ The outcome is **very skewed** with extreme values, so averages can mislead.
- ✔ Ranks keep a few students with many visits from dominating.
:::

::: {.qstep}
**Rank-based tests** replace each value with its place in line (1st, 2nd, 3rd…).

- **What this means:** only the order matters, not the exact values.
- **Why it helps:** it's like judging a race by **finishing places** instead of times. One runner who takes three hours is simply last and can't distort the result.
:::

::: {.qstep}
- Two separate groups: **Wilcoxon rank-sum** (Mann–Whitney), `wilcox.test(y ~ group)`.
- Paired data: **Wilcoxon signed-rank**, `wilcox.test(after, before, paired = TRUE)`.
:::

::: {.qread}

[Wilcoxon rank sum test: W = 43,969.5, p-value = 0.595]{.rsays}

| R says | In plain English |
|---|---|
| W = 43,969.5 | **W (the rank-test value):** Counts how often a control student's visits beat a CRMHL student's. Only useful for the p-value. |
| p-value = 0.595 | **p-value:** No clear evidence that one group tends to visit more. |
| medians (computed separately) | Control 0, CRMHL 0 visits: report medians with a rank test. |

**In APA 7:**

> Counselor visits did not differ significantly between control (*Mdn* = 0) and CRMHL schools (*Mdn* = 0), Wilcoxon rank-sum *W* = 43,969.5, *p* = .595.
:::



::: {.qsolved}
**Problem solved:** students sleep less than recommended (a baseline, not a program effect); knowledge rose after the program; and CRMHL students were more willing to seek help than control students (*d* = 0.47). Counselor visits didn't clearly differ.
:::

::: {.qnext}
Next chapter: t-tests compare two groups. Chapter 13's ANOVA compares three or more.

[Go to Chapter 13 →](13-anova.html)
:::
::::

<details class="check"><summary>Why does an outlier have less pull in a rank-based test?</summary><div>It only becomes the highest (or lowest) rank, no matter how extreme its actual value is.</div></details>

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





The general layout of a test printout is in Chapter 10. Here are the three *t*-test outputs you'll meet, and how each becomes an APA sentence.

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

- Every t-test is **difference / standard error**.
- **One-sample**: a mean vs a fixed value. **Paired**: the same people twice (test the differences). **Independent**: two separate groups.
- Use **t**, not z, whenever the SD comes from your sample, at any sample size.
- **Welch's t-test** (R's default) doesn't assume equal variances; prefer it over Student's.
- Report **Cohen's d** (difference in SD units) and a confidence interval, not just p.
- Assumptions: **independence** (most important), a roughly normal sampling distribution (CLT helps), and equal variances for Student's test only.
- Check shape with **Q-Q plots**; normality tests miss problems in small samples and flag trivia in large ones.
- **Wilcoxon** rank tests are sturdy alternatives for small, skewed or outlier-heavy data.
