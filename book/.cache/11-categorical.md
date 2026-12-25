

Many important questions have **category** answers. Did the student seek help? Which language do they speak at home? You can't average "Spanish" and "English," so you work with **counts**: how many people land in each category. This chapter shows how to test claims about counts in eight illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** compare the counts you **saw** with the counts you'd **expect** if nothing were going on. The bigger the gap, the bigger **χ²** and the smaller the p-value. Then report **how strong** the relationship is and the **percentages**.
:::

::: {.qprev}
Chapter 10 tested means. Many outcomes are categories instead (sought help: yes or no), so now we test counts.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| t-test | a test that compares means (one group vs a number, or two groups). It gives a *t* value and a p-value. |
| χ² (chi-square) | the number a chi-square test produces for counts: how far the counts you saw are from the counts you'd expect. |
| *z* (z-score) | how many standard deviations (or standard errors) a value is from the mean or benchmark. |
| df (degrees of freedom) | roughly, how much independent information a test has; set by the sample size and the number of groups. You report it in APA. |
| p-value (*p*) | how often luck alone would give a result at least this big if nothing were going on. Small (below .05) = luck is a poor explanation. |
| SE (standard error) | how much an estimate would wobble from sample to sample: the 'noise' in signal ÷ noise. |
| CI (confidence interval) | a range of believable values for the true effect, usually 95%. |
:::










::: {.qproblem}
Lower stigma is good, but **did the program change what students actually did: did more of them seek help from a counselor?** That's a yes/no outcome, so we work with counts.
:::




## Page 1: One proportion against a benchmark

:::: {.qpage}
::: {.qstep}
District records say about **25%** of students seek help from a counselor each year. In our sample, **179 of 564** did: **31.7%**.

- **The question:** is 31.7% a real increase over 25%, or just luck?



![](figures/ch11-p1-1.png)



:::

::: {.qwhy}
**Why a one-proportion test here?**

- ✔ The outcome is **yes or no** (sought help), so we're working with a **percentage**.
- ✔ We compare **one group** against a **known benchmark** (25%).

**Why not a t-test?** A t-test compares averages of scores. Yes/no answers are counts, so we test the percentage.
:::

::: {.qstep}
Think of a basketball player who usually makes **25%** of their three-pointers and this season is hitting **31.7%**. Hot streak or real improvement? Same logic as Chapter 10: signal ÷ noise.

- **What R gives you:** the gap is 6.7 points and the noise (standard error) is 1.8 points, so z ≈ **3.7** and the p-value is below .001.
- **What this means:** the gap is almost 4 times bigger than luck usually makes, so a jump this big would almost never happen by chance.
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
One group vs a benchmark. Next: two groups' percentages.
:::
::::

<details class="check"><summary>A one-proportion test compares your sample's share with what?</summary><div>A known benchmark value, like the district's usual 25%.</div></details>

## Page 2: Comparing two groups' percentages

:::: {.qpage}
::: {.qstep}
Did more students seek help in CRMHL schools? <span class="k-odds">110 of 283</span> CRMHL students (39%) versus <span class="k-no">69 of 281</span> control students (25%).



![](figures/ch11-p2-1.png)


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
Two groups are easy. Next: the χ² (chi-square) idea that handles any number of categories.
:::
::::

<details class="check"><summary>45 of 100 students in one group and 30 of 100 in another sought help. What's the difference in percentage points?</summary><div>45% − 30% = 15 percentage points.</div></details>

## Page 3: The χ² idea: saw versus expected

:::: {.qpage}
::: {.qstep}
Picture a bag of candy. The company promises equal colors, so in 60 candies you **expect** 20 of each. You open it and **see** 25, 20 and 15.



![](figures/ch11-p3-1.png)


:::

::: {.qstep}
For each color, square the miss and divide by what you expected. Then add them up: χ² (chi-square) = (25−20)²/20 + (20−20)²/20 + (15−20)²/20 = 1.25 + 0 + 1.25 = **2.5**

- **Why square?** So every miss counts as positive.
- **Why divide by "expected"?** A miss of 5 is a big deal when you expected 20, and tiny when you expected 2,000.
:::

::: {.qformula}
$$\chi^2 = \sum \frac{(O - E)^2}{E}$$

| Symbol | Means | Here (red candies) |
|---|---|---|
| $\chi^2$ | chi-square: total distance between what you saw and expected | 2.5 for the whole bag |
| $O$ | observed: the count you saw | 25 |
| $E$ | expected: the count if the claim were true | 20 |
| $\sum$ | add this up over every category | red + green + blue |
:::

::: {.qstep}
Now read the result:

- **What this means:** a **small** χ² says the bag matches the promise; a **big** χ² says it doesn't.
- **The problem:** is 2.5 big or small? The **p-value** answers that: it's how often luck gives a χ² this big. Here p = .29, so this bag could easily be a fair one.
:::

::: {.qnote}
**Reminder:** χ² (chi-square) = Σ (saw − expected)² ÷ expected. Every χ² (chi-square) test in this chapter uses this one recipe.
:::



::: {.qback}
To test that gap with χ² (chi-square), we compare the counts we saw with the counts we'd expect if the program made no difference.
:::

::: {.qnext}
χ² (chi-square) compares saw vs expected. Next: does a sample match a known mix?
:::
::::

<details class="check"><summary>You expect 50 and see 60 in one category. What does that category add to χ² (chi-square)?</summary><div>(60 − 50)² ÷ 50 = 100 ÷ 50 = 2.</div></details>

## Page 4: Does the sample match? (goodness of fit)

:::: {.qpage}
::: {.qstep}
Does our sample's mix of home languages match the district's? The district says 35% English, 30% Spanish, 10% Tagalog, 10% Vietnamese, 15% other. With 600 students, that's what we'd **expect**:



![](figures/ch11-p4-1.png)


:::

::: {.qwhy}
**Why a goodness-of-fit test here?**

- ✔ **One** categorical variable (home language) with **several categories**.
- ✔ We compare it with a **known mix** (the district's percentages).
:::

::: {.qstep}
Add up (saw − expected)² ÷ expected across the five languages: χ²(4) = 9.78, p-value = 0.044.

- **What this means:** our sample's mix of languages differs from the district's by more than luck would explain.
- **The df (degrees of freedom)** is the number of categories minus 1: once you know four of the five counts, the fifth is fixed.
:::

::: {.qformula}
$$df = k - 1$$

$$E = N \times \text{expected share}$$

| Symbol | Means | Here |
|---|---|---|
| $df$ | degrees of freedom | 5 − 1 = 4 |
| $k$ | number of categories | 5 languages |
| $N$ | total sample size | 600 |
| $E$ | expected count in a category | English: 600 × 0.35 = 210 |
:::

::: {.qread}
[Chi-squared test for given probabilities: X-squared = 9.78, df = 4, p-value = 0.044]{.rsays}

| R says | In plain English |
|---|---|
| X-squared = 9.78 | **X-squared (the chi-square value, χ²):** The total distance between our sample's language mix and the district's. |
| df = 4 | **df (degrees of freedom):** 5 languages − 1. |
| p-value = 0.044 | **p-value:** A mismatch this big is unlikely by chance: our sample's mix differs from the district's. |

**In APA 7:**

> A chi-square goodness-of-fit test compared students' home languages with district proportions, χ²(4, *N* = 600) = 9.78, *p* = .044.
:::

::: {.qstep}
- **Why the picture helps:** the test only says **whether** the sample differs from the district. The bars show **where**.
:::



::: {.qback}
The same recipe checks whether our sample's language mix matches the district's (so our results aren't from an unusual sample).
:::

::: {.qnext}
That was one variable. Next: are two categorical variables related?
:::
::::

<details class="check"><summary>A goodness-of-fit test has 5 categories. What are its degrees of freedom?</summary><div>5 − 1 = 4.</div></details>

## Page 5: Are two variables related? (independence)

:::: {.qpage}
::: {.qstep}
Is **condition** related to **seeking help**? Make a table of counts:

| | Didn't seek help | Sought help |
|---|---|---|
| **Control** | 212 | 69 |
| **CRMHL** | 173 | 110 |
:::

::: {.qwhy}
**Why a chi-square test of independence here?**

- ✔ **Two categorical variables** (condition and sought help).
- ✔ We ask whether they're **related**: does knowing one tell you about the other?
- ✔ Every **expected count is at least 5** (otherwise use Fisher's exact test, Page 8).
:::

::: {.qstep}
If the two were **unrelated**, both groups would seek help at the same overall rate (31.7%). Multiply that rate by each group's size to get the **expected** count in each cell:



![](figures/ch11-p5-1.png)



:::

::: {.qformula}
$$E = \frac{\text{row total} \times \text{column total}}{N}$$

$$df = (r - 1)(c - 1)$$

| Symbol | Means | Here (CRMHL, sought help) |
|---|---|---|
| $E$ | expected count in a cell if the variables were unrelated | 89.8 |
| row total | everyone in that row (CRMHL students) | 283 |
| column total | everyone in that column (sought help) | 179 |
| $N$ | everyone in the table | 564 |
| $r, c$ | number of rows and columns | 2 and 2, so *df* = 1 |
:::

::: {.qstep}
CRMHL students sought help **more** than expected; control students **less**. Add up the four misses: χ²(1) = 13.33, p-value below .001.

- **What this means:** condition and help-seeking **are related**: knowing a student's school type tells you something about whether they sought help.
- **The problem:** χ² (chi-square) says *that* they're related, not *where* or *how strongly*. The next two pages answer those.
:::

::: {.qread}
[Pearson's Chi-squared test: X-squared = 13.33, df = 1, p-value = 0.000]{.rsays}

| R says | In plain English |
|---|---|
| X-squared = 13.33 | **X-squared (the chi-square value, χ²):** The four cells are far from what "unrelated" predicts. |
| df = 1 | **df (degrees of freedom):** (2 − 1) × (2 − 1). |
| p-value = 0.000 | **p-value:** If condition and help-seeking were unrelated, a table this lopsided would almost never happen. |
| V = 0.15 (computed separately) | The relationship is real but small. |

**In APA 7:**

> Condition and help-seeking were related, χ²(1, *N* = 564) = 13.33, *p* < .001, Cramér's *V* = .15: 38.9% of CRMHL students sought help compared with 24.6% of control students.
:::

<!--THREE-->
::: {.qthree}
**📖 One finding, three steps:** did more CRMHL students seek help?

[Step 1 · What R gives you first: the chi-square value]{.qthree-s}

R says χ² (chi-square) = **13.33**.

- **What this means:** this adds up how far each cell's count is from what we'd expect if the program made no difference.
- **The problem:** the number has no units, and it grows with sample size, so you can't read its size directly.

[Step 2 · Translate to the p-value]{.qthree-s}

R turns it into p-value **< .001**.

- **What this means:** if the program made no difference, counts this far from expected would almost never happen by luck.
- **Why it helps:** it answers "real or luck?" Here: real.

[Step 3 · Translate to percentages]{.qthree-s}

**39%** of CRMHL students sought help versus **25%** of control students (Cramér's V = 0.15).

- **What this means:** about 14 more students in every 100 sought help in CRMHL schools, a small-to-modest effect.
- **Why it helps:** percentages are what everyone understands; this is the sentence for the school board.

:::
<!--/THREE-->



::: {.qnote}
**The df (degrees of freedom) rule for a table:** (rows − 1) × (columns − 1). A 2 × 2 table has 1 df (degrees of freedom).
:::



::: {.qback}
The χ² (chi-square) test shows condition and help-seeking are related, *p* < .001.
:::

::: {.qnext}
They're related. Next: which cells drive it?
:::
::::

<details class="check"><summary>What does "expected" mean in a test of independence?</summary><div>The count each cell would have if the two variables were unrelated: every group at the overall rate.</div></details>

## Page 6: Which cells matter?

:::: {.qpage}
::: {.qstep}
χ² (chi-square) says the table differs from "unrelated," but not **where**. The **standardized residuals** tell you: each cell's miss, measured in standard errors.



![](figures/ch11-p6-1.png)



:::

::: {.qstep}
- **What this means:** beyond **±2** is a cell that stands out. Positive = more students than expected; negative = fewer.
- **Here:** CRMHL students who sought help are well above expected, and control students who sought help are well below.
:::




::: {.qback}
The cells that stand out: CRMHL students who sought help (more than expected) and control students who sought help (fewer).
:::

::: {.qnext}
We know where. Next: how strong is the relationship?
:::
::::

<details class="check"><summary>A cell's standardized residual is −2.8. What does it mean?</summary><div>That cell has clearly fewer people than you'd expect if the variables were unrelated (beyond −2).</div></details>

## Page 7: How strong is the relationship?

:::: {.qpage}
::: {.qstep}
**The problem with χ² (chi-square):** it grows with sample size. Double the students with the same percentages and χ² doubles. It's like crowd noise: a bigger stadium is louder even if each person cheers the same.
:::

::: {.qstep}
**Cramér's V** fixes that by adjusting for the crowd. It runs from **0** (no relationship) to **1** (perfect). Ours is **V = 0.15**.

- **What this means:** a real but **small** relationship.
- **Why it helps:** unlike χ², you can compare it across studies of different sizes.



![](figures/ch11-p7-1.png)



:::

::: {.qformula}
$$V = \sqrt{\frac{\chi^2}{N \times (m - 1)}}$$

| Symbol | Means | Here |
|---|---|---|
| $V$ | Cramér's *V*: strength from 0 (none) to 1 (perfect) | 0.15 |
| $\chi^2$ | the chi-square statistic | 13.33 |
| $N$ | total sample size | 564 |
| $m$ | the smaller of (rows, columns) | 2 |
:::

::: {.qstep}
- **Why percentages help most:** always pair V with the numbers people understand: 39% versus 25% sought help.
:::



::: {.qback}
Cramér's *V* = 0.15: a real but small relationship.
:::

::: {.qnext}
Last page: when χ² (chi-square) works, and what to use when it doesn't.
:::
::::

<details class="check"><summary>Two studies have the same percentages, but one has 10 times more students. Which has the bigger χ² (chi-square)? The bigger V?</summary><div>The bigger study has the bigger χ² (chi-square). V is about the same in both.</div></details>

## Page 8: Check the assumptions

:::: {.qpage}
<!--ASSUME-->
::: {.qassume}
**✅ Check the assumptions: chi-square and proportion tests**

::: {.qa}
[Independence: each student counts once, in one cell]{.qa-t}

**What it means:** Every student lands in exactly one cell of the table, and students don't influence each other.

**Why it matters:** Every test counts each row as a brand-new piece of information. If schoolmates copy each other's answers, you have less real information than the test thinks, so the p-value comes out too small. It's like asking 30 friends at the same party whether the party is fun: that's closer to one opinion than to 30.

**Check it in R:**

Check the design: one row per student, students grouped in 20 schools, whole schools assigned to the program.

**What we found:** Each student is counted once. School clustering makes the p-value a bit optimistic.

**If it fails:** Use a multilevel logistic model (Chapters 16 and 20).
:::

::: {.qa}
[Big enough expected counts]{.qa-t}

**What it means:** If nothing were going on, how many students would each cell be **expected** to hold? The classic guide (Cochran's rule): **no more than 20% of cells below 5, and none below 1**. Many textbooks simplify this to "every cell at least 5," which is stricter than needed.

**Why it matters:** The chi-square p-value is an approximation that only works with decent counts. It's like a kitchen scale that's fine for cups of flour but not for a pinch of salt.

**Check it in R:**

Ask R for the expected counts:



```{.r}
tab <- table(survey$condition, survey$sought_help)
round(chisq.test(tab, correct = FALSE)$expected, 1)
```



```{.output}
         
              0    1
  control 191.8 89.2
  CRMHL   193.2 89.8
```



**What we found:** Every expected count is far above 5 (the smallest is close to 90).

**If it fails:** Use **Fisher's exact test**, `fisher.test(tab)`, which works with any counts, or combine small categories when that makes sense.
:::

::: {.qa}
[Separate groups, not the same people twice]{.qa-t}

**What it means:** The groups being compared are different students.

**Why it matters:** Yes/no answers from the **same** students before and after are linked, so the test would count the same people twice.

**Check it in R:**

Check the design: are the rows different people?

**What we found:** Yes: CRMHL and control students are different people.

**If it fails:** For before/after yes-no data, use **McNemar's test**, `mcnemar.test()`.
:::

::: {.qverdict}
**Verdict:** the chi-square test is appropriate; only school clustering bends independence.
:::

::: {.qrefs}
**📚 Where these rules come from**

- Kroonenberg, P. M., & Verbeek, A. (2018). The tale of Cochran's rule: My contingency table has so many expected values smaller than 5, what am I to do? *The American Statistician, 72*(2), 175–183.
:::
:::
<!--/ASSUME-->


::: {.qsolved}
**Problem solved:** yes. CRMHL students were more likely to seek help (39% vs 25%), the difference is too big to be chance (χ²(1) = 13.33, *p* < .001), and it's a small-to-modest effect. Every expected count was well above 5, so the χ² (chi-square) test was appropriate.
:::

::: {.qnext}
Next chapter: back to numeric outcomes. Chapter 12 shows the three versions of the t-test.

[Go to Chapter 12 →](12-comparing-two-means.html)
:::
::::

<details class="check"><summary>A 2 × 2 table has an expected count of 3 in one cell. Which test should you use?</summary><div>Fisher's exact test.</div></details>

## Do it in R



```{.r}
prop.test(c(110, 69), c(283, 281), correct = FALSE)
```



```{.output}

	2-sample test for equality of proportions without
	continuity correction

data:  c(110, 69) out of c(283, 281)
X-squared = 13.335, df = 1, p-value = 0.0002605
alternative hypothesis: two.sided
95 percent confidence interval:
 0.06726005 0.21902191
sample estimates:
   prop 1    prop 2 
0.3886926 0.2455516 
```



```{.r}
tab <- table(survey$condition, survey$sought_help)
chi <- chisq.test(tab, correct = FALSE)
chi
```



```{.output}

	Pearson's Chi-squared test

data:  tab
X-squared = 13.335, df = 1, p-value = 0.0002605
```



```{.r}
round(chi$expected, 1)
```



```{.output}
         
              0    1
  control 191.8 89.2
  CRMHL   193.2 89.8
```



```{.r}
round(chi$stdres, 2)
```



```{.output}
         
              0     1
  control  3.65 -3.65
  CRMHL   -3.65  3.65
```



::: {.box .code}
Here's what each part does:

- `prop.test(c(yes1, yes2), c(n1, n2))` compares two percentages. `correct = FALSE` turns off a small adjustment so it matches the hand calculation.
- `table(a, b)` counts every combination of two categorical variables.
- `chisq.test(tab)` runs the test of independence. `$expected` shows the expected counts and `$stdres` the standardized residuals.
- For goodness of fit, give one set of counts and the expected shares: `chisq.test(counts, p = shares)`. For small counts, use `fisher.test(tab)`.
:::

## Reading the output and writing it in APA 7





### Reading `chisq.test()` output



```{.r}
tab11a <- table(Condition = d11$condition, Sought_help = d11$sought_help)
tab11a
```



```{.output}
         Sought_help
Condition   0   1
  control 212  69
  CRMHL   173 110
```



```{.r}
chisq.test(tab11a, correct = FALSE)
```



```{.output}

	Pearson's Chi-squared test

data:  tab11a
X-squared = 13.335, df = 1, p-value = 0.0002605
```



| What R prints | What it means | How it appears in APA |
|---|---|---|
| The table of counts | How many students fall in each cell (0 = no, 1 = yes) | Give counts and percentages for each group |
| `X-squared = 13.335` | The χ² statistic. R writes X because plain text has no χ | χ² = 13.33 (Greek letter, **not** italic) |
| `df = 1` | (rows − 1) × (columns − 1) | Inside the parentheses |
| `p-value = 0.0002605` | Same as 2.605 × 10⁻⁴, i.e. 0.00026 | *p* < .001 |
| (not printed) | The total sample size | *N* = 564 goes inside the parentheses too |
| (not printed) | Cramér's *V*, the effect size; compute it yourself | *V* = .15 |

APA's format for chi-square puts **both** the degrees of freedom and the sample size in the parentheses: χ²(df, *N* = total) = value.

::: {.box .apa}
Students in CRMHL schools were more likely to seek help from a counselor (110 of 283, 39%) than students in control schools (69 of 281, 25%), χ²(1, *N* = 564) = 13.33, *p* < .001, *V* = .15.
:::

::: {.box .mistake}
`p-value = 0.0002605` looks like it's "about 0.0003," which is right, but beginners often misread similar numbers in scientific notation. `2.605e-04` and `0.0002605` are the same number. Anything below .001 is written *p* < .001.
:::

### A chi-square table in APA 7

For several categorical comparisons, APA papers use a table with counts and percentages for each group, then the test:

**Table 2**

*Help-Seeking by Program Condition*

| Sought help | Control *n* | Control % | CRMHL *n* | CRMHL % | χ²(1) | *p* |
|---|---|---|---|---|---|---|
| Yes | 69 | 25 | 110 | 39 | 13.33 | <.001 |
| No | 212 | 75 | 173 | 61 | | |

*Note.* *N* = 564 students who answered the help-seeking item. Percentages are within condition.

### What the numbers mean in plain words



::: {.box .meaning}
Here's each number from the chi-square analysis, decoded:

| Number | Plain-English meaning |
|---|---|
| 39% vs 25% | About 39 of every 100 CRMHL students sought help, compared with about 25 of every 100 control students. |
| Difference = 14 **percentage points** | Subtract the percentages: 39 − 25. Out of every 100 students, about 14 more sought help in CRMHL schools. |
| 58% **higher** (relative) | Divide instead: CRMHL students were 1.58 times as likely to seek help. Same data, bigger-sounding number. |
| χ² = 13.33, *p* < .001 | The help-seeking rates differ by more than chance would explain. χ² tells you **whether**, not **how much**. |
| *V* = .15 | A small-to-moderate relationship between condition and help-seeking (0 = none, 1 = perfect). |
| OR = 1.95 | For a 2 × 2 table you can also give an odds ratio: the odds of seeking help were 1.95 times as high in CRMHL schools (see Chapter 16 for how to read ORs). |
:::

::: {.box .analogy}
"Percent" and "percentage points" are like a price rise from \$10 to \$15. It went up **\$5** (the percentage-point idea: a plain difference) and up **50%** (the percent idea: relative to where it started). Both are true; they answer different questions.

**Remember:** subtract percentages → percentage points; divide them → percent change.
:::

::: {.box .readmore}
[McHugh (2013)](https://doi.org/10.11613/BM.2013.018) walks through a chi-square test of independence from a table of counts to the result. It explains:

- why χ² tells you only whether there's a relationship, so you should follow it with Cramér's *V* for strength;
- the assumptions: counts rather than percentages, each person in one cell only, independent groups;
- how to see which categories drive the difference.

**Use it to read:** the `X-squared`, `df` and `p-value` line, and the residuals.
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

American Psychological Association. (2022). *APA Style numbers and statistics guide*. https://apastyle.apa.org/instructional-aids/numbers-statistics-guide.pdf

McHugh, M. L. (2013). The chi-square test of independence. *Biochemia Medica, 23*(2), 143–149. https://doi.org/10.11613/BM.2013.018

## Summary

- Categorical data are analyzed with **counts** and **proportions**.
- **One proportion**: $z = (\hat{p} - p_0) / \sqrt{p_0(1-p_0)/n}$, or `binom.test()` for small samples.
- **Two proportions**: pool under $H_0$; `prop.test()`.
- **Chi-square** = $\sum (O - E)^2 / E$. **Goodness of fit** compares one variable to expected shares (df = categories − 1). **Independence** tests a contingency table (df = (r − 1)(c − 1)); expected counts are row total × column total / N.
- For 2×2 tables, $\chi^2 = z^2$.
- **Standardized residuals** show which cells drive a significant result.
- Report effect sizes: **Cramér's V**, or the risk difference, relative risk and odds ratio.
- Assumptions: independence and expected counts ≥ 5. Use **Fisher's exact test** for small counts and **McNemar's test** for paired yes/no data.
