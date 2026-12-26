
Some outcomes aren't numbers: a student sought help or didn't; speaks one home language or another. For **counts in categories**, the tool is the **chi-square (χ²) test**. It compares the counts you saw with the counts you'd expect if nothing were going on.

::: {.qnote}
**The whole chapter in one breath:** χ² adds up (saw − expected)² ÷ expected across every cell. Use it to check whether one variable matches a known mix (**goodness of fit**) or whether two variables are related (**independence**). Then find **which cells** stand out, and how **strong** the relationship is (Cramér's V).
:::

::: {.qprev}
Chapter 12 compared two groups' percentages. Chapter 13 goes further: any number of groups or categories, with counts and the chi-square test.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| χ² (chi-square) | the total of (saw − expected)² ÷ expected over all cells. |
| expected count | how many you'd expect in a cell if nothing were going on. |
| goodness of fit | does one categorical variable match a known mix? |
| test of independence | are two categorical variables related? |
| standardized residual | how far one cell is from expected, in standard errors. |
| Cramér's V | the strength of a relationship between categories, from 0 to 1. |
:::

::: {.qproblem}
**Is the program related to whether students seek help?** We'll test it, find which cells drive the result, and measure how strong it is.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**This chapter's question:** Is a student's home language related to whether they sought help?

**The variables we'll use:**

- `home_language`: main language spoken at home. *Coded:* English, Spanish, Tagalog, Vietnamese, Other
- `sought_help`: whether the student actually went for help. *Coded:* 0 = no, 1 = yes

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |home_language | sought_help|
|:----------|:-------------|-----------:|
|ID001      |Spanish       |           0|
|ID002      |English       |           1|
|ID003      |English       |          NA|
|ID004      |Tagalog       |           0|
|ID061      |English       |           0|
|ID062      |Spanish       |           0|
|ID063      |English       |           0|
|ID064      |English       |           1|


:::

::: {.qroad}
**The steps in this chapter.** You'll meet the chi-square test of independence and chi-square goodness-of-fit test. Every one of them is done in the same order:

1. **Name your variables:** which is the outcome, and is it a number or a category? *(Page 1)*
2. **Look at the data before testing:** check the variable types, the shape (normal, or a large sample), outliers, and that each student is counted once. *(Page 7)*
3. **Run the test** in R. *(Pages 2, 3)*
4. **Read the results:** the test value, p-value and confidence interval, then the effect size. *(Pages 5, 6)*
5. **Write it up.** *(Page 8)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how a test works rather than a step you do. The last page answers these questions with our real data, following the steps one by one, with the R code and output for each test.
:::

## Page 1: Idea · Saw versus expected

::: {.qwords}
**New words on this page**

- **Expected count:** How many people you'd expect in a cell if the two variables were unrelated.
:::

:::: {.qpage}
::: {.qstep}
Picture a bag of candy. The company promises equal colors, so in 60 candies you **expect** 20 of each. You open it and **see** 25, 20 and 15.



![Saw versus expected: candy colors in a bag compared with the company's claim.](figures/ch20-o11_p3-1.png)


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

**In plain English:** For every cell: (what you saw − what you expected), squared, divided by what you expected. Add them up. Big total = reality is far from "nothing going on."

**Does R calculate this for you?** Yes: `chisq.test()` calculates every expected count and adds up the pieces. `chisq.test(...)$expected` shows the E values.
:::

::: {.qstep}
Now read the result:

A **small** χ² says the bag matches the promise; a **big** χ² says it doesn't. The problem is that is 2.5 big or small? The **p-value** answers that: it's how often luck gives a χ² this big. Here p = .29, so this bag could easily be a fair one.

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

## Page 2: Step 3 · Does the sample match? (goodness of fit)

:::: {.qpage}
::: {.qstep}
Does our sample's mix of home languages match the district's? The district says 35% English, 30% Spanish, 10% Tagalog, 10% Vietnamese, 15% other. With 600 students, that's what we'd **expect**:



![Does the sample match? Observed and expected counts.](figures/ch20-o11_p4-1.png)


:::

::: {.qwhy}
**Why a goodness-of-fit test here?**

- ✔ **One** categorical variable (home language) with **several categories**.
- ✔ We compare it with a **known mix** (the district's percentages).

:::

::: {.qstep}
Add up (saw − expected)² ÷ expected across the five languages: χ²(4) = 9.78, p-value = 0.044. our sample's mix of languages differs from the district's by more than luck would explain.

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

**Does R calculate this for you?** Yes: `chisq.test()` prints `df =` for you.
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

## Page 3: Step 3 · Are two variables related? (independence)

::: {.qwords}
**New words on this page**

- **Cramér's V:** An effect size for chi-square, from 0 (no relationship) to 1 (perfect).
:::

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
- ✔ Every **expected count is at least 5** (otherwise use Fisher's exact test, Page 6).

:::

::: {.qstep}
If the two were **unrelated**, both groups would seek help at the same overall rate (31.7%). Multiply that rate by each group's size to get the **expected** count in each cell:



![Sought help by condition: the counts behind the chi-square test.](figures/ch20-o11_p5-1.png)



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

**In plain English:** If the two variables had nothing to do with each other, this is how many people you'd expect in the cell: its row total times its column total, divided by everyone.

**Does R calculate this for you?** Yes: `chisq.test(table(survey$condition, survey$sought_help))$expected` prints the whole table of expected counts.
:::

::: {.qstep}
CRMHL students sought help **more** than expected; control students **less**. Add up the four misses: χ²(1) = 13.33, p-value below .001. Condition and help-seeking **are related**: knowing a student's school type tells you something about whether they sought help. The problem is that χ² (chi-square) says *that* they're related, not *where* or *how strongly*. The next two pages answer those.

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

R says χ² (chi-square) = **13.33**. This adds up how far each cell's count is from what we'd expect if the program made no difference. The problem is that the number has no units, and it grows with sample size, so you can't read its size directly.

[Step 2 · Translate to the p-value]{.qthree-s}

R turns it into p-value **< .001**. If the program made no difference, counts this far from expected would almost never happen by luck. This helps because it answers "real or luck?" Here: real.

[Step 3 · Translate to percentages]{.qthree-s}

**39%** of CRMHL students sought help versus **25%** of control students (Cramér's V = 0.15). About 14 more students in every 100 sought help in CRMHL schools, a small-to-modest effect. This helps because percentages are what everyone understands; this is the sentence for the school board.

:::
<!--/THREE-->



::: {.qnote}
**The df (degrees of freedom) rule for a table:** (rows − 1) × (columns − 1). A 2 × 2 table has 1 df (degrees of freedom).
:::



::: {.qback}
The χ² (chi-square) test shows condition and help-seeking are related, *p* < .001.
:::

::: {.qnext}
That's the idea. Next: the chi-square test by hand, step by step, with a small table of counts.
:::
::::

<details class="check"><summary>What does "expected" mean in a test of independence?</summary><div>The count each cell would have if the two variables were unrelated: every group at the overall rate.</div></details>

## Page 4: Idea · The chi-square test by hand



:::: {.qpage}
::: {.qstep}
**When to use it.** When **both** variables are **categorical** (like condition: control or CRMHL, and sought help: yes or no) and you want to know whether they're related, you use the chi-square (χ²) test of independence.

**What's being tested.** H~0~: the two variables are **independent**, meaning unrelated: the share who sought help is the same in both conditions. The alternative: they're related.

**The formula:**

$$\chi^2 = \sum \frac{(O - E)^2}{E}$$

where *O* is the **observed** count in a cell (what you actually saw), *E* is the **expected** count (what you'd see if the variables were unrelated), and Σ means "add up over every cell."
:::

::: {.qstep}
**How to calculate it, step by step:**

1. **Make a table of the counts** (the observed counts, *O*), with row and column totals.
2. **Work out each cell's expected count**: *E* = row total × column total ÷ grand total.
3. **For each cell, calculate (O − E)² ÷ E.**
4. **Add those up.** That's the **chi-square value**.
5. **Look up the p-value** with (rows − 1) × (columns − 1) degrees of freedom; for a 2 × 2 table, that's 1.
:::

::: {.qstep}
**A worked example.** 100 control and 100 CRMHL students:

| | Sought help | Didn't | Total |
|---|---|---|---|
| Control | 20 | 80 | 100 |
| CRMHL | 35 | 65 | 100 |
| Total | 55 | 145 | 200 |

1. **Observed counts:** in the table.
2. **Expected counts:** for control and sought help, 100 × 55 ÷ 200 = **27.5**. The same for CRMHL; and 100 × 145 ÷ 200 = **72.5** for each "didn't" cell.
3. **Each cell's piece:** (20 − 27.5)² ÷ 27.5 = 2.045; (80 − 72.5)² ÷ 72.5 = 0.776; (35 − 27.5)² ÷ 27.5 = 2.045; (65 − 72.5)² ÷ 72.5 = 0.776.
4. **Chi-square value:** add them up = **5.64**.
5. **p-value:** with 1 degree of freedom, **0.018**.

**What it means:** 35% of CRMHL students sought help vs 20% of control students. If condition and help-seeking were unrelated, a gap this big would happen only about 2 times in 100, so the two are related.
:::

::: {.qstep}
**Does R calculate this for you? Yes.** In real work you skip all the steps above: one line of R does every one of them. We worked through them by hand once so you know what R is doing. Here is that line, and it gives the same answer. `correct = FALSE` turns off a small adjustment, so R matches the hand calculation.



```{.r}
counts <- matrix(c(20, 80, 35, 65), nrow = 2, byrow = TRUE)
chisq.test(counts, correct = FALSE)
```



```{.output}

	Pearson's Chi-squared test

data:  counts
X-squared = 5.6426, df = 1, p-value = 0.01753
```


:::
::: {.qnext}
The two variables are related. Next: which cells drive it?
:::
::::

<details class="check"><summary>Every observed count exactly equals its expected count. What is χ²?</summary><div>0: there's no gap anywhere between what you saw and what "unrelated" predicts.</div></details>

::: {.qtip}
**Tip:** `chisq.test(table)$expected` shows the expected count for every cell. Check that most are 5 or more before trusting the test.
:::

## Page 5: Step 4 · Which cells matter?

:::: {.qpage}
::: {.qstep}
χ² (chi-square) says the table differs from "unrelated," but not **where**. The **standardized residuals** tell you: each cell's miss, measured in standard errors.



![Which cells matter: standardized residuals for each cell.](figures/ch20-o11_p6-1.png)



:::

::: {.qstep}

Beyond **±2** is a cell that stands out. Positive = more students than expected; negative = fewer.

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

## Page 6: Step 4 · How strong is the relationship?

:::: {.qpage}
::: {.qstep}
**The problem with χ² (chi-square):** it grows with sample size. Double the students with the same percentages and χ² doubles. It's like crowd noise: a bigger stadium is louder even if each person cheers the same.
:::

::: {.qstep}
**Cramér's V** fixes that by adjusting for the crowd. It runs from **0** (no relationship) to **1** (perfect). Ours is **V = 0.15**. A real but **small** relationship. This helps because unlike χ², you can compare it across studies of different sizes.



![Cramér's V on a scale from no relationship (0) to perfect (1).](figures/ch20-o11_p7-1.png)



:::

::: {.qformula}
$$V = \sqrt{\frac{\chi^2}{N \times (m - 1)}}$$

| Symbol | Means | Here |
|---|---|---|
| $V$ | Cramér's *V*: strength from 0 (none) to 1 (perfect) | 0.15 |
| $\chi^2$ | the chi-square statistic | 13.33 |
| $N$ | total sample size | 564 |
| $m$ | the smaller of (rows, columns) | 2 |

**In plain English:** Chi-square, rescaled so it runs from 0 (no relationship) to 1 (perfect), no matter how many people you have.

**Does R calculate this for you?** Not in base R, but `cramers_v()` from **effectsize** gives it in one line, or you type the formula using the χ² from `chisq.test()`.
:::

::: {.qstep}

- **Why percentages help most:** always pair V with the numbers people understand: 39% versus 25% sought help.

:::



::: {.qback}
Cramér's *V* = 0.15: a real but small relationship.
:::

::: {.qnext}
Next: when χ² (chi-square) works, and what to use when it doesn't.
:::
::::

<details class="check"><summary>Two studies have the same percentages, but one has 10 times more students. Which has the bigger χ² (chi-square)? The bigger V?</summary><div>The bigger study has the bigger χ² (chi-square). V is about the same in both.</div></details>

## Page 7: Step 2 · Checking the assumptions

:::: {.qpage}
::: {.qnote}
**Assumptions to check:** independence; big enough expected counts; separate groups, not the same people twice. How to check each one, and what to do if one fails: [Chapter 10, Exploring assumptions](10-assumptions.html).
:::


::: {.qsolved}
**Problem solved:** yes. CRMHL students were more likely to seek help (39% vs 25%), the difference is too big to be chance (χ²(1) = 13.33, *p* < .001), and it's a small-to-modest effect. Every expected count was well above 5, so the χ² (chi-square) test was appropriate.
:::

::: {.qnext}
Next: your project: a real question, start to finish.
:::
::::

<details class="check"><summary>A 2 × 2 table has an expected count of 3 in one cell. Which test should you use?</summary><div>Fisher's exact test.</div></details>

## Page 8: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** Is a student's home language related to whether they sought help?

**Why chi-square?** Both variables are **categories** (five languages; yes or no), and we have **counts**. A two-group comparison of percentages (Chapter 12) can't handle five groups, but the chi-square test of independence can. Our hypotheses:

- **H₀:** home language and help-seeking are unrelated in the population.
- **H₁:** they're related.
- **α = .05.**

:::

::: {.qstep}
### Step 1 · Name your variables

- `home_language`: a category with five answers (English, Spanish, Tagalog, Vietnamese, Other).
- `sought_help`: a category with two answers (0 = no, 1 = yes).

:::

::: {.qstep}
### Step 2 · Look at the data before testing



```{.r}
tab20 <- table(survey$home_language, survey$sought_help)
tab20
```



```{.output}
            
               0   1
  English    124  68
  Other       44  17
  Spanish    120  66
  Tagalog     51  12
  Vietnamese  46  16
```



```{.r}
round(prop.table(tab20, 1), 3)    # the share in each row
```



```{.output}
            
                 0     1
  English    0.646 0.354
  Other      0.721 0.279
  Spanish    0.645 0.355
  Tagalog    0.810 0.190
  Vietnamese 0.742 0.258
```



**What we see:** about 35% of English- and Spanish-speaking students sought help, 28% of "Other," 26% of Vietnamese and 19% of Tagalog speakers. The question is whether gaps like these are bigger than luck would produce.

*Check: is each student in exactly one cell?* Yes: one language, one answer. **Passes.**

*Check: are the expected counts at least 5?*



```{.r}
round(chisq.test(tab20)$expected, 1)
```



```{.output}
            
                 0    1
  English    131.1 60.9
  Other       41.6 19.4
  Spanish    127.0 59.0
  Tagalog     43.0 20.0
  Vietnamese  42.3 19.7
```



**Result:** the smallest expected count is 19.4, well above 5. **Passes.**
:::

::: {.qstep}
### Step 3 · Run the test



```{.r}
chisq.test(tab20)
```



```{.output}

	Pearson's Chi-squared test

data:  tab20
X-squared = 8.5154, df = 4, p-value = 0.07442
```


:::

::: {.qstep}
### Step 4 · Read the results

**What it says:** χ²(4) = 8.52, p = .074. That's above our cutoff of .05, so we **don't reject H₀**: the gaps between languages could reasonably be luck.



```{.r}
effectsize::cramers_v(tab20)
```



```{.output}
Cramer's V (adj.) |       95% CI
--------------------------------
0.09              | [0.00, 1.00]

- One-sided CIs: upper bound fixed at [1.00].
```



```{.r}
round(chisq.test(tab20)$stdres, 2)
```



```{.output}
            
                 0     1
  English    -1.35  1.35
  Other       0.69 -0.69
  Spanish    -1.34  1.34
  Tagalog     2.30 -2.30
  Vietnamese  1.06 -1.06
```



Cramér's V = .09, a **small** relationship at most. The standardized residuals show Tagalog speakers sought help less than expected (2.30 beyond ±2). But here's an important lesson: **when the overall test isn't significant, don't go hunting through the cells for something that is.** With five languages, one cell crossing ±2 by luck isn't surprising. The honest summary is "no clear relationship," with a note that Tagalog-speaking students might be worth studying with a bigger sample.
:::

::: {.qstep}
### Step 5 · Answer the question in plain words

**Plain answer:** No clear relationship. The share who sought help varied a little by home language, but not more than luck could explain.

**Write-up (APA style):**

> Home language was not significantly related to help-seeking, χ²(4, *N* = 564) = 8.52, *p* = .074, Cramér's *V* = .09. Rates ranged from 19% (Tagalog) to 35% (English and Spanish).
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

**Chi-square test of independence**

- *Both variables are categories, and you have counts:* A numeric outcome needs a t-test or ANOVA.
- *Each student appears in exactly one cell:* The same students measured twice? Use McNemar's test: `mcnemar.test()`.
- *Expected counts large enough:* For a 2 × 2 table use Fisher's exact test (`fisher.test(tab)`); for bigger tables, combine small categories.

**Chi-square goodness-of-fit test**

- *One categorical variable with counts:* A numeric variable needs a one-sample t-test.
- *Expected counts at least 5:* Combine small categories, or use an exact test.
- *Each student counted once:* Repeated answers per person break the test.

:::
::::

::: {.qwrong}
**What could go wrong?** **Chi-square on tiny counts.** If many cells expect fewer than about 5 people, the test gets wobbly. And each person must land in exactly one cell: no double-counting.
:::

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
| OR = 1.95 | For a 2 × 2 table you can also give an odds ratio: the odds of seeking help were 1.95 times as high in CRMHL schools (see Chapter 23 for how to read ORs). |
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

- **χ²** compares the counts you saw with the counts you'd expect if nothing were going on: Σ(saw − expected)² ÷ expected.
- **Goodness of fit:** does one variable match a known mix (df = categories − 1)? **Independence:** are two variables related (df = (rows − 1)(columns − 1))?
- A significant χ² says the variables are related; **standardized residuals** beyond ±2 show which cells drive it.
- χ² grows with sample size, so report **Cramér's V** (0 to 1) and the percentages.
- Expected counts should mostly be 5 or more; otherwise use **Fisher's exact test**. Each person counts once (use McNemar's test for before–after yes/no data).
- Our data: CRMHL students sought help more often (39% vs 25%), a real but small relationship.

::: {.qnext}
**Next chapter:** Chapter 14 shows how to go back to averages and compare three or more groups at once with one-way ANOVA.

[Go to Chapter 14 →](13-one-way-anova.html)
:::
