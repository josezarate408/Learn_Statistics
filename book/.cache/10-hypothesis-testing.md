

At the end of the year, students in schools with the mental health program reported stigma about 0.42 points lower than students in comparison schools. Is that a **real** effect, or could ordinary luck produce a gap that big even if the program did nothing? **Hypothesis testing** answers that question, and its key number, the **p-value**, is in nearly every research paper. This chapter explains it in eight illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** a p-value asks, "**If nothing were going on, how often would luck alone give a result this big?**" Small p = luck is a poor explanation. Always pair it with **how big** the effect is.
:::

::: {.qprev}
Chapter 9 built intervals for the truth. Now we ask the yes/no question every study asks: is the effect real, or luck?
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| t-test | a test that compares means (one group vs a number, or two groups). It gives a *t* value and a p-value. |
| *t* (t value) | the number a t-test produces: the difference divided by its noise (standard error). The farther from 0 (in either direction), the stronger the evidence. |
| *F* (F value) | the number ANOVA and regression produce: spread between groups ÷ spread within groups. Near 1 = no difference. |
| χ² (chi-square) | the number a chi-square test produces for counts: how far the counts you saw are from the counts you'd expect. |
| *z* (z-score) | how many standard deviations (or standard errors) a value is from the mean or benchmark. |
| df (degrees of freedom) | roughly, how much independent information a test has; set by the sample size and the number of groups. You report it in APA. |
| p-value (*p*) | how often luck alone would give a result at least this big if nothing were going on. Small (below .05) = luck is a poor explanation. |
| SE (standard error) | how much an estimate would wobble from sample to sample: the 'noise' in signal ÷ noise. |
| CI (confidence interval) | a range of believable values for the true effect, usually 95%. |
| *d* (Cohen's d) | an effect size: the difference between two means in standard-deviation units. 0.2 small, 0.5 medium, 0.8 large. |
| α (alpha) | the false-alarm rate you accept, usually 0.05 (or, in Chapter 21, a reliability index). |
| H₀ (null hypothesis) | the 'nothing is going on' starting assumption a test tries to rule out. |
| *M* and *SD* | APA's abbreviations for mean and standard deviation. |
:::










::: {.qproblem}
At the end of the year, CRMHL students' stigma was 0.42 points lower than control students'. **Was that a real program effect, or could luck alone produce a gap that big?**
:::




## Page 1: The question, and the courtroom

:::: {.qpage}
::: {.qstep}
Two groups of students, two averages. <span class="k-odds">CRMHL schools</span> averaged 2.44 on stigma; <span class="k-no">control schools</span> averaged 2.86. The gap is **0.42 points**.



![](figures/ch10-p1-1.png)


:::

::: {.qstep}
But any two groups differ a little just by luck: which students happened to land in each one.

- **The problem:** a gap of 0.42 could be a real program effect, or just luck.
- **The question:** is 0.42 **bigger than luck** would produce?
:::

::: {.qstep}
Hypothesis testing works like a **courtroom**. Start by assuming innocence: the <span class="k-no">null hypothesis</span> (H~0~) says the program does **nothing**. Then ask how surprising the evidence would be if that were true.

- **What this means:** we don't try to prove the program works; we check whether "it does nothing" is hard to believe.
- **The rule:** very surprising evidence → reject "innocent." 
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

## Page 2: Signal over noise

:::: {.qpage}
::: {.qstep}
Picture hearing a friend at a loud concert. What matters isn't how loud your friend is, but how loud they are **compared with the crowd**.
:::

::: {.qstep}
The <span class="k-yes">signal</span> is the gap we found: 0.42 points. The <span class="k-no">noise</span> is the **standard error**: how much a gap would wobble from sample to sample by luck alone (0.058 points).

- **What this means:** the noise tells us how big a gap luck usually makes.



![](figures/ch10-p2-1.png)



:::

::: {.qstep}
Divide signal by noise and you get the **t-test value**: t = 0.42 ÷ 0.058 = **7.2**.

- **What this means:** the gap is about 7 times bigger than the gap luck usually makes. That's a loud, clear voice over the crowd.
- **The problem:** "7.2" still doesn't say how *unlikely* that is. The next page turns it into a chance.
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

## Page 3: Where the p-value comes from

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



![](figures/ch10-p3-1.png)


:::

::: {.qstep}
The **p-value** is the share of luck-gaps at least as big as the real one. Here: **none of 3,000**.

- **What this means:** if the program did nothing, a gap this big would almost never happen.
- **Why it helps:** it turns "how surprising?" into a number between 0 and 1. Small = surprising.
:::

::: {.qformula}
$$p = \frac{\text{number of shuffles with } |\text{gap}| \ge |\text{real gap}|}{\text{number of shuffles}}$$

| Symbol | Means | Here |
|---|---|---|
| $p$ | the p-value | less than 1 ÷ 3,000 |
| $|\text{gap}|$ | size of a gap, ignoring its sign (two-tailed) | real gap = 0.42 |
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

## Page 4: The t-test does it with math

:::: {.qpage}
::: {.qstep}
Statisticians worked out what that pile of luck-gaps looks like without shuffling: a **t distribution**. `t.test()` uses it to give the same answer in one line:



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


:::

::: {.qwhy}
**Why a t-test here?**

- ✔ The outcome (stigma) is a **number**, so we compare **averages**.
- ✔ There are exactly **two groups** (CRMHL and control).
- ✔ They're **separate students**, not the same students measured twice.

**Think of it like…** picking a kitchen tool: a measuring cup for milk, a scale for flour. Each test is the right tool for one kind of question.

| Your question | Outcome | The right tool |
|---|---|---|
| Do two groups differ on average? | a number | **t-test** (Ch 10, 12) |
| Do three or more groups differ? | a number | **ANOVA** (Ch 13) |
| Do groups differ in how often "yes" happens? | yes/no or categories | **chi-square** (Ch 11) |
| How much does one number predict another? | a number | **regression** (Ch 14) |
| How much do things predict a yes/no outcome? | yes/no | **logistic regression** (Ch 16) |
| Students grouped in schools? | any | **multilevel model** (Ch 20) |
:::

<!--ASSUME-->
::: {.qassume}
**✅ Check the assumptions: independent-samples t-test**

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



**What we found:** 600 students sit in 20 schools of 30, and **whole schools** got the program. Schoolmates are a little alike (about 5% of the spread in stigma is between schools). So independence is **bent**, not broken: the p-value here is a bit too optimistic. Chapter 20 fixes this, and the program effect still holds.

**If it fails:** Use a **multilevel model** that knows students are grouped in schools (Chapter 20). It gives honest, wider uncertainty.
:::

::: {.qa}
[Roughly normal scores in each group]{.qa-t}

**What it means:** Within each group, stigma scores pile up in a rough bell shape, without strong lopsidedness (skew).

**Why it matters:** The p-value assumes the group averages behave like a bell curve. With large groups this happens anyway (the central limit theorem), so this matters mostly for small samples. Think of it as training wheels: essential for a 5-person study, barely needed for 280 per group.

**Check it in R:**

A **Q-Q plot** lines up the data against a perfect bell curve. Dots on the line = bell-shaped.



```{.r}
ggplot(dd, aes(sample = stigma_post)) + stat_qq(alpha = 0.3) +
  stat_qq_line(colour = "red") + facet_wrap(~condition)
```



![](figures/ch10-a10b-1.png)



**What we found:** The dots hug the line in both groups, and each group has about 280 students. Normality is fine. (**Best practice:** judge normality with a plot, not a normality test like Shapiro–Wilk, which flags tiny harmless bumps in big samples and misses real problems in small ones.)

**If it fails:** With small, skewed groups, use the rank-based **Wilcoxon test** (Chapter 12).
:::

::: {.qa}
[Equal spreads (homogeneity of variance)]{.qa-t}

**What it means:** The two groups have about the same spread (SD, standard deviation). When spreads differ, statisticians call it **heteroscedasticity** ("unequal scatter").

**Why it matters:** The classic Student's t-test pools the two spreads into one. If one group is much more spread out, the pooled number is wrong for both, like using one shoe size for two people.

**Check it in R:**

Compare the SDs (rule of thumb: the larger under twice the smaller), then run **Levene's test**, which asks "are the spreads different?":



```{.r}
tapply(dd$stigma_post, dd$condition, sd)
```



```{.output}
  control     CRMHL 
0.6917392 0.6932757 
```



```{.r}
car::leveneTest(stigma_post ~ condition, data = dd)
```



```{.output}
Levene's Test for Homogeneity of Variance (center = median)
       Df F value Pr(>F)
group   1  0.0574 0.8108
      562               
```



**What we found:** SDs of 0.69 and 0.69, and Levene's p-value is .81 (no evidence of different spreads). R's `leveneTest()` centers on the median by default (the Brown–Forsythe version), which is the more robust choice.

**Best practice:** don't use Levene's test to *choose* between Student's and Welch's t-test. Research shows that two-step routine itself distorts the p-value. Use **Welch's t-test every time**: it handles unequal spreads and loses almost nothing when spreads are equal.

**If it fails:** Nothing to switch: R's `t.test()` already runs Welch's t-test by default.
:::

::: {.qa}
[No extreme outliers]{.qa-t}

**What it means:** No student is wildly far from the rest of their group.

**Why it matters:** Averages are pulled by extreme values, like one billionaire raising a town's average income.

**Check it in R:**

Look at the Q-Q plot's ends or a boxplot (Chapter 6).

**What we found:** Stigma runs from 1 to 5, so no score can be extreme.

**If it fails:** Check for typos; if the values are real, use a rank-based test.
:::

::: {.qverdict}
**Verdict:** the t-test is appropriate. Only independence is bent (school clustering), which Chapter 20 handles.
:::

::: {.qrefs}
**📚 Where these rules come from**

- Delacre, M., Lakens, D., & Leys, C. (2017). Why psychologists should by default use Welch's *t* (the t-test value)-test instead of Student's *t* (the t-test value)-test. *International Review of Social Psychology, 30*(1), 92–101. https://doi.org/10.5334/irsp.82
- Zimmerman, D. W. (2004). A note on preliminary tests of equality of variances. *British Journal of Mathematical and Statistical Psychology, 57*(1), 173–181.
- Lumley, T., Diehr, P., Emerson, S., & Chen, L. (2002). The importance of the normality assumption in large public health data sets. *Annual Review of Public Health, 23*, 151–169.
:::
:::
<!--/ASSUME-->




::: {.qstep}
Read the three key lines:

- **t (the t-test value) = 7.24:** signal ÷ noise. It's positive only because R subtracted control − CRMHL (control is listed first), so say the direction in words.
- **p-value = 1.5e-12:** tiny. Write it as p < .001. **What this means:** a gap this big would almost never happen by luck.
- **95% CI (confidence interval) 0.31 to 0.54:** the range of believable gaps. **Why it helps:** it doesn't include 0, and it shows how big the gap could be.
:::

::: {.qread}
[t = 7.24, df = 561.99, p-value = 1.5e-12, 95% CI 0.31 to 0.54, means 2.86 and 2.44]{.rsays}

| R says | In plain English |
|---|---|
| means 2.86 vs 2.44 | CRMHL students ended with about 0.42 points **less** stigma on the 1–5 scale. |
| t = 7.24 | **t (the t-test value):** That gap is about 7 times bigger than luck alone would make it. |
| df = 561.99 | Degrees of freedom: how much information the test had (Welch's version has decimals). |
| p-value = 1.5e-12 | **p-value:** If the program did nothing, a gap this big would almost never happen. |
| 95% CI 0.31 to 0.54 | **95% CI (confidence interval):** The real gap is believably between 0.31 and 0.54 points. |

**In APA 7:**

> Students in CRMHL schools reported less stigma (*M* = 2.44, *SD* = 0.69) than students in control schools (*M* = 2.86, *SD* = 0.69), Welch's *t*(561.99) = 7.24, *p* < .001, *d* = 0.61, 95% CI for the difference [0.31, 0.54].
:::

<!--THREE-->
::: {.qthree}
**📖 One finding, three steps:** is the 0.42-point stigma gap real?

[Step 1 · What R gives you first: the t-test value]{.qthree-s}

R says t (the t-test value) = **7.24**.

- **What this means:** the gap between the groups is about 7 times bigger than the gap that luck alone usually produces (its standard error).
- **The problem:** "7.24" isn't in any unit you care about, and on its own it doesn't say "real" or "luck."

[Step 2 · Translate to the p-value]{.qthree-s}

R turns the t-test value into p-value **< .001**.

- **What this means:** if the program did nothing, a gap this big would almost never happen just by luck.
- **Why it helps:** it answers the yes/no question: real or luck? Here: real.
- **Watch out:** a tiny p-value says the gap is real, not that it's **big**.

[Step 3 · Translate to the size of the gap]{.qthree-s}

Control students averaged **2.86**, CRMHL students **2.44**: a gap of **0.42** points on the 1–5 scale (95% CI (confidence interval) 0.31 to 0.54), Cohen's d = 0.61.

- **What this means:** CRMHL students ended with stigma about 0.42 points lower, a medium-sized difference.
- **Why it helps:** a gap in real points (plus its range) is what a principal can understand and act on.

:::
<!--/THREE-->



::: {.qnote}
**Why is t positive if CRMHL is lower?** R subtracts in the order it lists the groups. The sign tells you the order, not the finding.
:::



::: {.qback}
The t-test agrees: *p* (the p-value) is tiny and the 95% CI (0.31 to 0.54) doesn't include 0.
:::

::: {.qnext}
We have a p-value. Next: where do we draw the line?
:::
::::

<details class="check"><summary>A t-test prints t (the t-test value) = −2.4. What can you say about direction without looking at the means?</summary><div>Only that the second group listed has the higher mean. Check which group R listed first, then say the direction in words.</div></details>

## Page 5: Drawing the line at 0.05

:::: {.qpage}
::: {.qstep}
To make a yes/no call, pick a cutoff **before** seeing the data: the **significance level α** (alpha), usually **0.05**.

- **p below 0.05** → **statistically significant**: reject "no effect."
- **p of 0.05 or more** → not significant: the data are consistent with no effect.
- **Watch out:** "not significant" doesn't **prove** there's no effect; it means we couldn't tell.
:::

::: {.qstep}
**Why 0.05 is the false-alarm rate:** these are p-values from 3,000 fake studies where **nothing** was going on. They're spread evenly, so about <span class="k-yes">5%</span> land under 0.05 just by luck:



![](figures/ch10-p5-1.png)



:::

::: {.qformula}
$$\text{reject } H_0 \text{ if } p < \alpha$$

| Symbol | Means | Usually |
|---|---|---|
| $H_0$ | the null hypothesis: no effect | "the program does nothing" |
| $\alpha$ | alpha: the false-alarm rate you accept, chosen in advance | 0.05 |
| $p$ | the p-value from your test | from R |
:::

::: {.qstep}
**One tail or two?** A **two-tailed** test watches both doors: the program might lower *or* raise stigma.

- **The rule:** use two tails unless you chose one direction **before** seeing the data.
- **Watch out:** switching to one tail afterward doubles your false alarms.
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

## Page 6: Two ways to be wrong, and power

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



![](figures/ch10-p6-1.png)



:::

::: {.qformula}
$$\text{power} = 1 - \beta$$

| Symbol | Means | Aim for |
|---|---|---|
| $\beta$ | beta: the chance of missing a real effect (Type II error) | 0.20 or less |
| $1 - \beta$ | power: the chance of catching a real effect | 0.80 or more |
| $\alpha$ | the chance of a false alarm (Type I error) | 0.05 |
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

## Page 7: Running many tests

:::: {.qpage}
::: {.qstep}
α = 0.05 protects **one** test. **The problem:** run many tests and false alarms pile up, like buying lots of lottery tickets:



![](figures/ch10-p7-1.png)



:::

::: {.qformula}
$$P(\text{at least one false alarm}) = 1 - (1 - \alpha)^k$$

| Symbol | Means | Example |
|---|---|---|
| $\alpha$ | false-alarm rate for one test | 0.05 |
| $k$ | number of tests you run | 20 |
| $(1-\alpha)^k$ | chance that **none** of the $k$ tests is a false alarm | 0.95²⁰ = 0.36 |
:::

::: {.qstep}
**The fix:** adjust the p-values with `p.adjust()`.

- **Holm:** strict and simple. A good default.
- **False discovery rate (BH):** gentler, for exploring many outcomes.
- **Why it helps:** the whole set of tests keeps its false-alarm rate near 5%.
:::



::: {.qback}
If we had also tested 19 other outcomes, we'd adjust; stigma was our one planned outcome.
:::

::: {.qnext}
Last page: a p-value says whether, not how big, and what it doesn't mean.
:::
::::

<details class="check"><summary>You test 10 outcomes where nothing is going on. What's the chance of at least one "significant" result?</summary><div>1 − 0.95¹⁰ = 0.40, a 40% chance.</div></details>

## Page 8: How big? And what a p-value is NOT

:::: {.qpage}
::: {.qstep}
A p-value says **whether** there's an effect, not **how big** it is. With huge samples, tiny useless gaps become "significant." So always report an **effect size**.

**Cohen's d** is the gap measured in standard deviations: here d = **0.61**.

- **What this means:** the groups' averages are about 0.6 SDs apart, a medium effect (rough guide: 0.2 small, 0.5 medium, 0.8 large).
- **Why it helps:** it lets you compare effects across studies and scales.
- **Watch out:** even a medium effect leaves the two groups **overlapping a lot**.



![](figures/ch10-p8-1.png)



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
A **confidence interval** answers both questions at once.

- **What this means:** if 0 is outside the interval, the effect is significant; the interval's width shows how big the effect could be.
- **Why it helps:** it gives you the test **and** the size. Lead with it.
:::



::: {.qsolved}
**Problem solved:** the gap is very unlikely to be luck (*p* < .001), it's medium-sized (Cohen's *d* = 0.61), and the true difference is believably between 0.31 and 0.54 points. The CRMHL program lowered stigma.
:::

::: {.qnext}
Next chapter: the t-test compared means. Chapter 11 asks the same question for categories and counts.

[Go to Chapter 11 →](11-categorical.html)
:::
::::

<details class="check"><summary>A news story says p = 0.03 means "only a 3% chance the result is due to chance." What's wrong?</summary><div>The p-value is the chance of data this extreme <b>if</b> nothing were going on, not the chance that nothing is going on.</div></details>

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

- **Null hypothesis** ($H_0$): no effect. **Alternative** ($H_1$): an effect.
- **Test statistic** = signal / noise = (estimate − null value) / SE.
- **p-value**: the probability of data at least this extreme **if $H_0$ were true**. Shuffling labels (a **permutation test**) shows it directly.
- Choose **$\alpha$** (usually 0.05) in advance. $p < \alpha$ means statistically significant.
- Use **two-tailed** tests unless the direction was set beforehand.
- **Type I error**: false alarm (rate $\alpha$). **Type II error**: missed effect (rate $\beta$). **Power** = $1 - \beta$; plan it before collecting data.
- Many tests inflate false alarms: correct with **Holm** or **false discovery rate** methods.
- Always report an **effect size** (like Cohen's d) with a CI. Statistical significance is not practical importance.
- A p-value is not the probability that $H_0$ is true, and $p > 0.05$ doesn't prove no effect.
