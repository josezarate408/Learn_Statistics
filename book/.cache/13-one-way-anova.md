
What if you have **more than two** groups? CRMHL vs control, crossed with first-generation vs continuing-generation, gives four groups of students. **Analysis of variance (ANOVA)** compares all their means at once. This chapter explains it in eight illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** ANOVA asks **one** question: are the group means farther apart than the spread **inside** the groups would explain? That ratio is the **F-test value (F)**. If F is big, follow up to find **which** groups differ.
:::

::: {.qprev}
Chapter 12 compared two groups' averages, and Chapter 13 handled categories. Now we compare the averages of three or more groups with one test: ANOVA.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| t-test | a test that compares means (one group vs a number, or two groups). It gives a *t* value and a p-value. |
| *F* (F value) | the number ANOVA and regression produce: spread between groups ÷ spread within groups. Near 1 = no difference. |
| df (degrees of freedom) | roughly, how much independent information a test has; set by the sample size and the number of groups. You report it in APA. |
| p-value (*p*) | how often luck alone would give a result at least this big if nothing were going on. Small (below .05) = luck is a poor explanation. |
| CI (confidence interval) | a range of believable values for the true effect, usually 95%. |
| η² (eta squared) | an effect size: the share of all the spread that the groups explain. |
| H₀ (null hypothesis) | the 'nothing is going on' starting assumption a test tries to rule out. |
:::











::: {.qproblem}
**Does willingness to seek help differ across four groups: control or CRMHL, crossed with first-generation or continuing-generation?** ANOVA answers it with one test.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**This chapter's question:** Does willingness to seek help differ across four groups of students: control or CRMHL, each split into continuing- and first-generation students?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `first_gen`: whether the student is first-generation (parents did not go to college). *Coded:* TRUE or FALSE
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition |first_gen | help_intent|
|:----------|:---------|:---------|-----------:|
|ID001      |control   |TRUE      |           4|
|ID002      |control   |FALSE     |           5|
|ID003      |control   |FALSE     |          NA|
|ID004      |control   |TRUE      |           4|
|ID061      |CRMHL     |TRUE      |           5|
|ID062      |CRMHL     |TRUE      |           5|
|ID063      |CRMHL     |FALSE     |           3|
|ID064      |CRMHL     |FALSE     |           7|


:::

::: {.qroad}
**The steps in this chapter.** Here's the order you'll work in for one-way ANOVA:

1. **Name your variables:** `help_intent` (numeric outcome); `group` (four separate groups). *(Page 1)*
2. **Look at the data before fitting anything:** the outcome is numeric and the groups are separate students; roughly normal within each group, or large groups; similar spread in every group; no extreme outliers; each student counted once (independence). *(Pages 6, 8)*
3. **Run the test** in R, then **read the results**. *(Pages 7, 8)*
4. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Pages 9 to 13)*
5. **Write it up.** *(Page 14)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

## Page 1: Step 1 · One question for many groups

::: {.qwords}
**New words on this page**

- **Post hoc test:** Latin for 'after this': tests run after a significant ANOVA to find which groups differ, with a correction for doing many comparisons.
- **Planned contrast:** A specific comparison you decide on before seeing the data, like 'CRMHL vs both control groups'.
:::

:::: {.qpage}
::: {.qstep}
Three study methods, four students each, one quiz:



![Quiz scores in three groups.](figures/ch13-o13_p1-1.png)


:::

::: {.qwhy}
**Why ANOVA here?**

- ✔ The outcome is a **number** (quiz score; later, willingness).
- ✔ There are **three or more groups**.
- ✔ We want **one** test of "do any groups differ?" instead of many t-tests that pile up false alarms.

:::

::: {.qstep}
You *could* run a t-test for every pair: 3 tests. The problem is that every test is a lottery ticket for a false alarm. 3 tests at 0.05 give about a **14%** chance of at least one.

- **Why ANOVA helps:** it asks **one** question about all the groups at once, so the false-alarm chance stays at 5%.

:::

::: {.qstep}
The <span class="k-no">null hypothesis</span>: every group has the same true average. The alternative: **at least one** differs. Be careful, though: ANOVA won't say *which* group differs; that comes later in this chapter (planned contrasts and post hoc tests, Pages 9–12).

:::



::: {.qback}
Four groups means six pairwise t-tests; ANOVA asks one question first.
:::

::: {.qnext}
One question for many groups. Next: how ANOVA splits the spread to answer it.
:::
::::

<details class="check"><summary>Why not just run a t-test for every pair of groups?</summary><div>Each test adds a chance of a false alarm. ANOVA asks one question about all the groups, keeping the false-alarm rate at 5%.</div></details>

## Page 2: Idea · Splitting the spread

:::: {.qpage}
::: {.qstep}
Each student's distance from **everyone's average** splits into two parts:



![Splitting the spread: differences between group means versus differences within groups.](figures/ch13-o13_p2-1.png)


:::

::: {.qstep}
Two parts:

- <span style="color:#d64545;font-weight:700">Between groups</span>: how far your **group's** average is from everyone's. **What this means:** the part the study method explains.
- <span class="k-no">Within groups</span>: how far **you** are from your own group's average. **What this means:** noise. Students differ even when they study the same way.

:::

::: {.qstep}
Think of commute times. Part of the difference is **which neighborhood** you live in (between), and part is personal: when you leave, which route you take (within).

Square and add the distances and you get **sums of squares**. Here: between = 32, within = 6, total = 38. Most of the spread (32 of 38) comes from which method students used.

:::

::: {.qformula}
$$SS_{\text{between}} = \sum n_g (\bar{x}_g - \bar{x})^2$$

$$SS_{\text{within}} = \sum (x - \bar{x}_g)^2$$

| Symbol | Means | Here |
|---|---|---|
| $SS$ | "sum of squares": squared distances added up | between 32, within 6 |
| $\bar{x}_g$ | a group's mean | flashcards 7, rereading 5, practice tests 9 |
| $\bar{x}$ | everyone's mean (the grand mean) | 7 |
| $n_g$ | students in that group | 4 |
| $x$ | one student's score | e.g., 8 |

**In plain English:** How far is each group's average from the overall average? Square those distances, weight each by the group's size, add them up.

**Does R calculate this for you?** Yes: `summary(aov(help_intent ~ group, data = survey))` prints every sum of squares (the `Sum Sq` column). You never add them up yourself.
:::



::: {.qback}
Willingness varies **between** our four groups and **within** each group; ANOVA compares the two.
:::

::: {.qnext}
The spread splits in two. Next: compare the parts with the F ratio.
:::
::::

<details class="check"><summary>A student scores 9; their group averages 8; everyone averages 7. Split their distance of 2.</summary><div>Between: 8 − 7 = 1. Within: 9 − 8 = 1.</div></details>

## Page 3: Idea · The F ratio

::: {.qwords}
**New words on this page**

- **Mean square (MS):** A sum of squares divided by its degrees of freedom: an average amount of spread.
- **Between-groups:** About differences between separate groups: a design with different people in each group, or (in ANOVA) the spread between the group means.
- **Within-groups:** About differences inside: a design measuring the same people more than once, or (in ANOVA) the spread of scores inside each group.
:::

:::: {.qpage}
::: {.qstep}
Turn each sum of squares into an average (divide by its degrees of freedom) and compare them. That's the **F-test value**:

F = between-group variance ÷ within-group variance = (32 ÷ 2) ÷ (6 ÷ 9) = 16 ÷ 0.67 = **24**
:::

::: {.qformula}
$$F = \frac{MS_{\text{between}}}{MS_{\text{within}}}$$

$$MS = \frac{SS}{df}$$

$$df_{\text{between}} = k - 1$$

$$df_{\text{within}} = N - k$$

| Symbol | Means | Here |
|---|---|---|
| $MS$ | "mean square": a sum of squares divided by its df | 32 ÷ 2 = 16; 6 ÷ 9 = 0.67 |
| $k$ | number of groups | 3 |
| $N$ | total number of students | 12 |
| $F$ | between-group spread ÷ within-group spread | 24 |

**In plain English:** Spread between the group averages ÷ spread inside the groups. Around 1 = the groups differ no more than people within a group do. Way bigger than 1 = something's going on.

**Does R calculate this for you?** Yes: the same `aov()` table prints `Mean Sq`, the `F value` and its p-value (`Pr(>F)`).
:::

::: {.qstep}

It's signal ÷ noise again. If the method didn't matter, the two would be about the same size and **F ≈ 1**. Here the groups are 24 times more spread out than the noise inside them.

- **Translate to the p-value:** below .001. Differences this big almost never happen by luck.



![The F distribution, with our F-test value marked.](figures/ch13-o13_p3-1.png)



:::

::: {.qnote}
**Reminder:** F ≈ 1 means the groups differ about as much as luck would make them. Big F (the F-test value) = real differences somewhere.
:::



::: {.qback}
The F ratio will tell us whether the four group means are farther apart than students within each group are.
:::

::: {.qnext}
F compares the spread between groups with the spread inside them. Next: calculating F by hand, step by step, with three small groups.
:::
::::

<details class="check"><summary>An ANOVA gives F (the F-test value) = 1.1. What does that suggest?</summary><div>The group means differ about as much as you'd expect from the spread inside the groups: no evidence of a real difference.</div></details>

## Page 4: Idea · One-way ANOVA by hand



:::: {.qpage}
::: {.qstep}
**When to use it.** When you compare the averages of **three or more separate groups** on a numeric variable, you use one-way ANOVA. (With exactly two groups, you'd use the independent t-test; ANOVA gives the same answer then.)

**What's being tested.** H~0~: all the population averages are equal (μ~1~ = μ~2~ = μ~3~). The alternative: at least one average differs from the others. Notice the alternative doesn't say **which** one; that's a job for follow-up tests later in the chapter.

**The formula:**

$$F = \frac{SS_{\text{between}} / (k - 1)}{SS_{\text{within}} / (N - k)}$$

where SS~between~ is how spread out the group averages are, SS~within~ is how spread out the scores are inside each group, *k* is the number of groups and *N* is the total number of people. Each SS divided by its degrees of freedom is called a **mean square** (MS).
:::

::: {.qstep}
**How to calculate it, step by step:**

1. **Find each group's average, and the grand average** (everyone together).
2. **Calculate SS~between~**: for each group, (group average − grand average)², times the group size; add them up.
3. **Calculate SS~within~**: for each person, (their score − their group's average)²; add them all up.
4. **Turn each into a mean square**: MS~between~ = SS~between~ ÷ (*k* − 1); MS~within~ = SS~within~ ÷ (*N* − *k*).
5. **Divide MS~between~ by MS~within~.** That's the **F-test value**. Then look up its p-value with (*k* − 1, *N* − *k*) degrees of freedom.
:::

::: {.qstep}
**A worked example.** Three groups of four students rate something on a 1–7 scale:

| Group | Scores | Group average |
|---|---|---|
| A | 2, 3, 3, 4 | 3.00 |
| B | 4, 5, 5, 6 | 5.00 |
| C | 5, 6, 7, 6 | 6.00 |

1. **Averages:** groups 3.00, 5.00 and 6.00; grand average **4.67**.
2. **SS~between~:** 4 × (3.00 − 4.67)² + 4 × (5.00 − 4.67)² + 4 × (6.00 − 4.67)² = **18.67**.
3. **SS~within~:** group A contributes 2.00, B 2.00 and C 2.00, for a total of **6.00**.
4. **Mean squares:** MS~between~ = 18.67 ÷ 2 = **9.33**; MS~within~ = 6.00 ÷ 9 = **0.667**.
5. **F-test value:** 9.33 ÷ 0.667 = **14.0**, with 2 and 9 degrees of freedom, so p-value = .002.

**What it means:** the group averages are far more spread out than the scores inside each group, so at least one group really differs.
:::

::: {.qstep}
**Does R calculate this for you? Yes.** In real work you skip all the steps above: one line of R does every one of them. We worked through them by hand once so you know what R is doing. Here is that line, and it gives the same answer. the data go in long format, one row per student.



```{.r}
toy <- data.frame(group = rep(c("A", "B", "C"), each = 4), score = c(2, 3, 3, 4, 4, 5, 5, 6, 5, 6, 7, 6))
summary(aov(score ~ group, data = toy))
```



```{.output}
            Df Sum Sq Mean Sq F value  Pr(>F)   
group        2  18.67   9.333      14 0.00173 **
Residuals    9   6.00   0.667                   
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```


:::
::: {.qnext}
You can calculate F by hand. Next: a surprise. ANOVA is just regression in disguise.
:::
::::

<details class="check"><summary>If all three groups had exactly the same average, what would SS between be, and what would F be?</summary><div>SS between would be 0, so F would be 0: no spread at all between the group averages.</div></details>

## Page 5: Idea · ANOVA as regression

::: {.qwords}
**New words on this page**

- **Dummy variable:** A 0/1 column that lets a category (like control vs CRMHL) go into a regression.
:::

:::: {.qpage}
::: {.qstep}
With **two** groups, ANOVA and the t-test are the same test: **F (the F-test value) = t²**. For stigma by condition, 52.4 = 7.24². You'd reach the same conclusion either way.

:::

::: {.qstep}
With more groups, ANOVA is a regression with **one dummy variable per group** (except the reference group). Each coefficient is that group's average minus the reference group's average. This helps because one tool (regression) covers t-tests, ANOVA and more. Chapter 6 builds on this.

:::

::: {.qnote}
**Big picture:** t-tests, ANOVA and regression are one family: the **general linear model**. Learn regression and you've learned them all.
:::



::: {.qsolved}
**Problem solved:** willingness differs across the four groups (*F*(3, 531) = 11.09, *p* < .001). The differences come from the program, not from first-generation status: CRMHL students were more willing whether or not they were first-generation.
:::

::: {.qnext}
We understand what ANOVA does. Next: the routine for running one in R, from data to write-up.
:::
::::

<details class="check"><summary>A t-test gives t (the t-test value) = 3. What would a one-way ANOVA on the same two groups give?</summary><div>F (the F-test value) = 3² = 9.</div></details>

## Page 6: Steps 1–3 in R: the general procedure

::: {.qwords}
**New words on this page**

- **Estimated marginal means:** The group means a model predicts (after any adjustments), which you can then compare; R's emmeans package computes them.
:::

:::: {.qpage}
::: {.qstep}
**Packages:** base R's `aov()`, `lm()` and `oneway.test()`; **car** for `leveneTest()` and `Anova()`; **emmeans** for contrasts and follow-ups.

**Our data.** Four groups of students: control and CRMHL schools, each split into continuing-generation and first-generation students (first in their family to go to college). The outcome is willingness to seek help (1–7).

**General procedure** (the same six steps for any ANOVA in this book):

1. **Enter the data** in **long format**: one row per student, one column saying which group they're in, one column for the score.
2. **Explore:** each group's mean, SD and size, plus a plot.
3. **Check assumptions** (Chapter 10), especially equal spreads.
4. **Run the main analysis:** the ANOVA (and Welch's ANOVA if spreads differ).
5. **Follow up:** planned contrasts **or** post hoc tests.
6. **Report** F, df, p and an effect size.
:::

::: {.qstep}
**Entering the data.** Long format looks like this; `group` must be a **factor** (R's word for a category with a fixed set of levels, like the four groups):

| student_id | group | help_intent |
|---|---|---|
| ID001 | control, first-gen | 4 |
| ID002 | CRMHL, continuing-gen | 6 |
| … | … | … |
:::

::: {.qstep}
**Exploring the data:**



```{.r}
aggregate(help_intent ~ group, data = survey, function(x) c(mean = mean(x), sd = sd(x), n = length(x)))
```



```{.output}
                    group help_intent.mean help_intent.sd
1 control, continuing-gen         4.333333       1.270131
2      control, first-gen         4.600000       1.301908
3   CRMHL, continuing-gen         5.000000       1.278521
4        CRMHL, first-gen         5.107595       1.197585
  help_intent.n
1    132.000000
2    140.000000
3    105.000000
4    158.000000
```



In the code, `aggregate(help_intent ~ group, ...)` splits willingness by group and applies the function at the end to each piece; that function returns the mean, SD and number of students (`length()`). The two CRMHL groups have higher means, and all four SDs are similar (about 1.2 to 1.4), a good sign for the equal-spread assumption.

:::

::: {.qstep}
**The main analysis:**



```{.r}
fit <- aov(help_intent ~ group, data = survey)
summary(fit)
```



```{.output}
             Df Sum Sq Mean Sq F value   Pr(>F)    
group         3   52.7  17.583   11.09 4.54e-07 ***
Residuals   531  842.1   1.586                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
65 observations deleted due to missingness
```



In the code, `aov()` ("analysis of variance") fits the ANOVA, and we store it as `fit`. `summary(fit)` prints the ANOVA table: the `group` row holds the spread between the groups, the `Residuals` row the spread inside them, and `F value` with `Pr(>F)` the test. The next pages read this table line by line.
:::
::: {.qnext}
That's the plan. Next: following it with our real data.
:::
::::

<details class="check"><summary>What format should data be in for aov(): one column per group, or one column for group membership?</summary><div>Long format: one column saying which group each person is in, and one column for the score.</div></details>

## Page 7: Step 3 · Running it: a real example

::: {.qwords}
**New words on this page**

- **Tukey's HSD:** A post hoc test that compares every pair of groups while keeping the overall false-alarm rate at 5%.
- **Eta squared (η²):** An effect size: the share of all the spread that the groups explain.
:::

:::: {.qpage}
::: {.qstep}
Willingness to seek help (1–7) in four groups. Dots are means; bars are 95% CIs:



![Mean willingness to seek help in the four groups, with 95% confidence intervals.](figures/ch13-o13_p4-1.png)


:::

::: {.qstep}
The ANOVA: F(3, 531) = 11.09, p-value below .001. At least one group's average willingness differs from the others, by more than luck would explain.

- **The picture adds:** the two CRMHL groups seem to sit higher.

:::

::: {.qread}


```{.output}
             Df Sum Sq Mean Sq F value   Pr(>F)    
group         3   52.7  17.583   11.09 4.54e-07 ***
Residuals   531  842.1   1.586                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
65 observations deleted due to missingness
```



| R says | In plain English |
|---|---|
| group row | The **between-groups** part: how far apart the four group means are. |
| Residuals row | The **within-groups** part: how much students differ inside their own group. |
| F value = 11.09 | **F (the F-test value):** The group means are 11.1 times more spread out than luck predicts. |
| Df 3 and 531 | **Df (degrees of freedom):** (4 groups − 1) and (students − 4 groups). Both go in the write-up. |
| Pr(>F) = 4.5e-07 | **p-value:** At least one group's mean really differs. |

**In APA 7:**

> Willingness to seek help differed across the four groups, *F*(3, 531) = 11.09, *p* < .001, η² = .06.
:::

<!--THREE-->
::: {.qthree}
**📖 One finding, three steps:** do the four groups differ in willingness?

[Step 1 · What R gives you first: the F-test value]{.qthree-s}

R says F (the F-test value) = **11.09**. The spread **between** the four group averages is about 11 times the spread you'd expect from differences **inside** the groups. The problem is that it says nothing about **which** groups differ, or by how much.

[Step 2 · Translate to the p-value]{.qthree-s}

p-value **< .001**. Differences this big among four group averages would almost never happen by luck. This helps because it tells you there's something real to look for. Be careful, though: "at least one group differs" is all it says.

[Step 3 · Translate to group averages and size]{.qthree-s}

Averages: control, continuing-gen 4.33; control, first-gen 4.60; CRMHL, continuing-gen 5.00; CRMHL, first-gen 5.11. η² (eta squared, an effect size) = 0.06. The two CRMHL groups are more willing than the two control groups, and group membership explains about 6% of the differences in willingness (Tukey's test on Page 12 shows exactly which pairs differ). This helps because averages and a percentage are what readers can actually use.

:::
<!--/THREE-->



::: {.qnote}
**Reading the ANOVA table:** the `group` row is "between," the `Residuals` row is "within." F is their mean squares divided. Df comes in two numbers: (groups − 1, students − groups).
:::



::: {.qback}
*F*(3, 531) = 11.09, *p* < .001: at least one group differs.
:::

::: {.qnext}
We have F and its p-value. Next: what F does and doesn't tell you, and how well ANOVA copes with broken assumptions.
:::
::::

<details class="check"><summary>An ANOVA compares 4 groups of 150 students. What are the two degrees of freedom?</summary><div>4 − 1 = 3, and 600 − 4 = 596.</div></details>

::: {.qtip}
**Tip:** Decide which comparisons you care about before you look at the data. Then you can use planned contrasts, which are more powerful than testing every pair.
:::

## Page 8: Step 3 · Reading F, and when ANOVA is robust

:::: {.qpage}
::: {.qstep}
**Interpreting F.** A significant F says the group means are not all equal.

- **What it tells you:** at least one group differs from at least one other, by more than luck would explain.
- **What it doesn't tell you:** **which** groups differ, or by how much. That's the job of planned contrasts and post hoc tests (next pages).

Think of it like a car's "check engine" light: it tells you something is wrong somewhere, not which part. Be careful, though: a non-significant F doesn't prove the means are equal. It only says the data can't show a difference; with more students, one might appear.

:::

::: {.qstep}
**Is ANOVA robust?** "Robust" means it still gives roughly correct p-values when assumptions are bent.

- **Non-normality:** fairly robust, especially with equal group sizes and decent samples (the central limit theorem helps).
- **Unequal spreads:** much less robust when group sizes **differ**. The F-test can raise too many false alarms (if the bigger groups have smaller spreads) or miss real effects.
- **Independence:** not robust at all. Clustered data (students grouped in schools) need a multilevel model (Chapter 27).

:::

::: {.qstep}
**The safeguard: Welch's ANOVA** doesn't assume equal spreads. It's the ANOVA version of Welch's t-test (Chapter 12), and `oneway.test()` runs it:



```{.r}
oneway.test(help_intent ~ group, data = survey)
```



```{.output}

	One-way analysis of means (not assuming equal
	variances)

data:  help_intent and group
F = 11.256, num df = 3.00, denom df = 282.14,
p-value = 5.357e-07
```



Welch's F (11.26) matches the ordinary F (11.09). Same conclusion, so the equal-spread assumption isn't driving the result.

:::

::: {.qnote}
**Assumptions to check:** independence; roughly normal residuals; equal spreads in every group (homogeneity of variance). How to check each one: [Chapter 10, Exploring assumptions](10-assumptions.html).
:::
::: {.qnext}
F says groups differ. Next: by how much? Eta squared measures the size of the effect.
:::
::::

<details class="check"><summary>F is significant. Can you now say the CRMHL first-gen group differs from the control first-gen group?</summary><div>Not yet. A significant F only says at least one pair differs; you need contrasts or post hoc tests to say which.</div></details>

## Page 9: Step 4 · How big? Eta squared

:::: {.qpage}
::: {.qstep}
**η²** (eta squared) is the share of all the spread that the groups explain: between ÷ total. Ours is **η² = 0.059**.



![Eta squared: the share of all the spread in willingness explained by group.](figures/ch13-o13_p5-1.png)



:::

::: {.qformula}
$$\eta^2 = \frac{SS_{\text{between}}}{SS_{\text{total}}}$$

| Symbol | Means | Here |
|---|---|---|
| $\eta^2$ | eta squared: share of the spread explained by the groups | 0.059 |
| $SS_{\text{between}}$ | spread between the group means | 52.7 |
| $SS_{\text{total}}$ | all the spread (between + within) | 894.9 |

**In plain English:** Of all the differences between students, what share lines up with which group they're in? η² = .10 means 10%.

**Does R calculate this for you?** Not printed by `aov()`, but `eta_squared()` from the **effectsize** package gives it in one line, or you divide two numbers from the `Sum Sq` column.
:::

::: {.qstep}

About 6% of why students differ in willingness comes from which group they're in; the rest is everything else about them. This helps because the p-value said the differences are real; η² (eta squared, an effect size) says how much they matter. Rough guide: .01 small, .06 medium, .14 large.

:::



::: {.qback}
The groups explain about 6% of the spread in willingness.
:::

::: {.qnext}
We still don't know **which** groups differ. Next: the first way to find out, planned contrasts, for when you have predictions.
:::
::::

<details class="check"><summary>SS between = 32 and SS total = 38. What's η² (eta squared, an effect size)?</summary><div>32 ÷ 38 = 0.84: the groups explain 84% of the spread.</div></details>

## Page 10: Step 4 · Planned contrasts

::: {.qwords}
**New words on this page**

- **Orthogonal:** Contrasts that don't overlap, so each asks a separate question.
:::

:::: {.qpage}
::: {.qstep}
**Where we are.** A significant F says "some groups differ." There are two ways to find out **which**:

1. **Planned contrasts** (this page): you decide, **before** looking at the data, the few specific comparisons your hypotheses are about.
2. **Post hoc tests** (a few pages on): you compare **every** pair afterwards, because you had no specific prediction.

Think of it like shopping with a list vs wandering every aisle. With a list (planned contrasts) you check only the shelves you came for. Wandering every aisle (post hoc tests) means you'll see more, but you're also more likely to pick up something you didn't need: a false alarm. This helps because testing only a few planned questions keeps **power** high (you're more likely to find a real effect) and keeps false alarms low, because you run fewer tests.

- **Our four groups:** control continuing-gen, control first-gen, CRMHL continuing-gen and CRMHL first-gen ("first-gen" = first in their family to go to college).

:::

::: {.qstep}
**Choosing which contrasts to do.** Think of the spread between groups as a cake you cut into pieces, one question per piece:

1. **CRMHL vs control** (both CRMHL groups against both control groups): did the program matter?
2. **First-gen vs continuing-gen, within control.**
3. **First-gen vs continuing-gen, within CRMHL.**

- **The rules:** each contrast compares **two chunks**; once a group has been singled out it isn't used again; and with k groups you get **k − 1** contrasts (here 3).

:::

::: {.qstep}
**Defining contrasts using weights.** To tell R which groups to compare, give each group a number (a **weight**). Groups on one side of the comparison get plus signs, groups on the other side get minus signs, and groups you're ignoring get 0:

| Group | Contrast 1 | Contrast 2 | Contrast 3 |
|---|---|---|---|
| control, continuing-gen | −1 | −1 | 0 |
| control, first-gen | −1 | +1 | 0 |
| CRMHL, continuing-gen | +1 | 0 | −1 |
| CRMHL, first-gen | +1 | 0 | +1 |

- **The rules:** groups in one chunk get positive weights, the other chunk negative; groups left out get **0**; and the weights **add up to 0**.
- **Why add up to 0?** Think of a see-saw. The plus side and the minus side must balance, so that if every group had the same mean, the contrast would come out as exactly 0: "no difference." A contrast that isn't balanced would show a "difference" even when there isn't one.
- **Orthogonal (independent) contrasts:** multiply the weights of two contrasts group by group and add them up. If you get 0, the two contrasts ask separate questions. These three are all orthogonal.

:::

::: {.qstep}
In R, attach the weights to the factor, then read the regression table. Each contrast gets its own row, with a **t-test value** (signal ÷ noise) and a **p-value**:



```{.r}
contrasts(survey$group) <- cbind(CRMHLvsControl = c(-1, -1, 1, 1), GenInControl = c(-1, 1, 0, 0), GenInCRMHL = c(0, 0, -1, 1))
round(summary.lm(aov(help_intent ~ group, data = survey))$coefficients, 3)
```



```{.output}
                    Estimate Std. Error t value Pr(>|t|)
(Intercept)            4.760      0.055  86.476    0.000
groupCRMHLvsControl    0.294      0.055   5.333    0.000
groupGenInControl      0.133      0.076   1.745    0.081
groupGenInCRMHL        0.054      0.079   0.679    0.498
```



- **Contrast 1:** t = 5.33, p-value < .001. **What this means:** CRMHL students are more willing than control students.
- **Contrasts 2 and 3:** both p-values above .05. **What this means:** within each condition, first-gen and continuing-gen students don't clearly differ.

:::


::: {.qnext}
Next: more kinds of contrasts, including R's ready-made ones and trends across ordered groups.
:::
::::

<details class="check"><summary>Do the weights −1, −1, +2, 0 make a valid contrast?</summary><div>Yes: they add up to 0 and compare two chunks (the first two groups against the third), with the fourth group left out.</div></details>

## Page 11: Step 4 · More kinds of contrasts

::: {.qwords}
**New words on this page**

- **Trend analysis:** Testing whether group means rise or fall in a straight line (linear) or a curve (quadratic) across ordered groups.
:::

:::: {.qpage}
::: {.qstep}
**Orthogonal** contrasts (last page) each ask a **separate** question, like cutting a cake into slices that don't overlap. **Non-orthogonal** comparisons overlap: they reuse the same groups, so their answers aren't independent (for example, comparing each CRMHL group with the **same** control group means that control group is used twice). They're fine to run, but the more overlapping tests you do, the more false alarms pile up, so adjust the p-values (for example with Holm's method).

:::

::: {.qstep}
**Standard contrasts.** Some comparisons are so common that R has them ready-made, so you don't have to type the weights. Set them with `contrasts(factor) <- ...`:

- **Treatment (dummy)** `contr.treatment`: each group vs a reference group. R's default.
- **Helmert** `contr.helmert`: each group vs the average of the ones before it.
- **Sum (deviation)** `contr.sum`: each group vs the grand mean.
- **Polynomial** `contr.poly`: trends across **ordered** groups (below).

This helps because you don't have to type weights for common questions.

:::

::: {.qstep}
**Polynomial contrasts: trend analysis.** When groups have a natural **order**, like grade 6, 7, 8, you can ask about the **shape** of the change, not just whether groups differ. ("Polynomial" just means a line that can be straight or curved.)

Think of it like describing a hike: is the trail a steady climb (linear), or does it go up and then down again (quadratic)?

- **Linear trend:** a steady rise or fall.
- **Quadratic trend:** one bend (up then down, or down then up).



```{.r}
survey$grade_o <- factor(survey$grade, ordered = TRUE)   # ordered factor -> polynomial contrasts
round(summary.lm(aov(help_intent ~ grade_o, data = survey))$coefficients, 3)
```



```{.output}
            Estimate Std. Error t value Pr(>|t|)
(Intercept)    4.766      0.056  84.674    0.000
grade_o.L     -0.061      0.098  -0.628    0.530
grade_o.Q      0.122      0.097   1.249    0.212
```



R gives you `.L` is the linear trend and `.Q` the quadratic trend. Neither is significant, so willingness doesn't change steadily or bend across grades 6–8.

:::



```{.output .warn}
Warning: Removed 65 rows containing non-finite values
(`stat_summary()`).
Removed 65 rows containing non-finite values
(`stat_summary()`).
```



![Mean willingness to seek help across grades 6, 7 and 8.](figures/ch13-n13_trendplot-1.png)


::: {.qnext}
Contrasts need predictions made in advance. Next: what to do when you had none: post hoc tests.
:::
::::

<details class="check"><summary>Groups are low, medium and high doses. Scores rise from low to medium and then flatten. Which trend would be significant?</summary><div>Probably both a linear trend (overall rise) and a quadratic trend (the bend where it flattens).</div></details>

## Page 12: Step 4 · Post hoc tests: which groups differ?

::: {.qwords}
**New words on this page**

- **Bonferroni correction:** A strict fix for many tests: divide .05 by the number of tests (or multiply each p-value by it).
- **Games–Howell test:** A post hoc test for when groups have unequal spreads or sizes.
- **Conservative test:** A cautious test: it raises fewer false alarms but misses more real effects.
- **Liberal test:** A less cautious test: it finds more real effects but raises more false alarms.
:::

:::: {.qpage}
::: {.qstep}
**Where we are.** The ANOVA said "yes, at least one group is different" (a significant F). But it didn't say **which** groups. We have four groups, so there are six possible pairs to compare:

- control continuing-gen vs control first-gen
- control continuing-gen vs CRMHL continuing-gen
- … and four more pairs like these.

A **post hoc test** compares those pairs. "Post hoc" is Latin for **"after this"**: you run these tests **after** the ANOVA, when you had no specific prediction about which pairs would differ.

Think of it like a smoke alarm. The ANOVA is the alarm: it tells you there's smoke somewhere in the house. Post hoc tests walk from room to room to find the fire.
:::

::: {.qstep}
**The problem: many tests pile up false alarms.** Each test at the .05 level has a 5% chance of a **false alarm** (a Type I error: calling a difference real when it's just luck). Run one test and you accept a 5% risk. Run six, and the risks add up:

- chance of **no** false alarm in one test = 0.95
- chance of no false alarm in six tests = 0.95 × 0.95 × 0.95 × 0.95 × 0.95 × 0.95 ≈ 0.74
- so the chance of **at least one** false alarm ≈ 1 − 0.74 = **0.26**, or about 26%.

Think of it like buying lottery tickets. One ticket rarely wins. Buy six and your chance of "winning" (here, a false alarm) goes way up. If you test every pair at .05 with no correction, about one study in four would report a "difference" that isn't there.

:::

::: {.qstep}
**The fix: make each test stricter.** Post hoc methods raise the bar for each pair so that the risk across **all** the pairs stays near 5%. They do it by **adjusting** the p-values: making each one bigger so it can still be compared with .05.

- **Bonferroni:** the simplest. Multiply each p-value by the number of tests (here 6). A pair with p = .02 becomes .12: no longer significant.
- **Holm:** a smarter version of Bonferroni. It sorts the p-values from smallest to largest and multiplies the smallest by 6, the next by 5, then 4, and so on. It protects just as well but misses fewer real differences, so it's a good default.
- **Tukey's HSD** ("honestly significant difference"): built specially for comparing every pair of group means. Best when groups have similar spreads and sizes.
- **Games–Howell:** like Tukey, but safe when the groups have **different spreads or sizes**.

**The trade-off.** A stricter test raises fewer false alarms but **misses** more real differences (a Type II error). Every method picks a balance between the two. A **conservative** test leans toward caution; a **liberal** test leans toward finding things.
:::

::: {.qstep}
**Which one should you use?**

| Your situation | Use |
|---|---|
| Comparing every pair, groups have similar spreads and sizes | **Tukey's HSD** |
| Comparing every pair, spreads or group sizes differ | **Games–Howell** |
| Only a few comparisons, or a mix of tests | **Holm** (or Bonferroni if you want the simplest) |
| You predicted specific comparisons **before** seeing the data | Not post hoc: use **planned contrasts** (the previous pages) |
:::

::: {.qstep}
**Post hoc tests in R.** `pairwise.t.test()` runs a t-test for every pair and adjusts the p-values:



```{.r}
pairwise.t.test(survey$help_intent, survey$group, p.adjust.method = "holm")
```



```{.output}

	Pairwise comparisons using t tests with pooled SD 

data:  survey$help_intent and survey$group 

                      control, continuing-gen
control, first-gen    0.1630                 
CRMHL, continuing-gen 0.0003                 
CRMHL, first-gen      1.6e-06                
                      control, first-gen
control, first-gen    -                 
CRMHL, continuing-gen 0.0426            
CRMHL, first-gen      0.0022            
                      CRMHL, continuing-gen
control, first-gen    -                    
CRMHL, continuing-gen -                    
CRMHL, first-gen      0.4977               

P value adjustment method: holm 
```



Here's how to read it: it's a grid. Find one group along the side and another along the top; the number where they meet is the **adjusted p-value** for that pair. The pairs below .05 are all **CRMHL vs control** pairs. Within each condition, first-gen and continuing-gen students don't differ. The program made the difference; family background didn't.

:::
::: {.qnext}
Next: the most popular post hoc test, Tukey's HSD, step by step in R.
:::
::::

<details class="check"><summary>You compare 4 pairs and one has p = .03 before any correction. With Bonferroni, is it still significant?</summary><div>No. Bonferroni multiplies it by the number of tests: .03 × 4 = .12, which is above .05.</div></details>

<details class="check"><summary>Your four groups have quite different sizes and spreads. Which post hoc test fits best?</summary><div>Games–Howell, which doesn't assume equal spreads or group sizes.</div></details>

## Page 13: Step 4 · Post hoc tests in R: Tukey's HSD

:::: {.qpage}
::: {.qstep}
A big F is a **smoke alarm**: there's smoke somewhere in the house. **Post hoc tests** walk room to room. **Tukey's HSD** compares every pair of groups while keeping the false-alarm rate at 5%:



![Tukey's HSD: each pair of groups' difference with its 95% confidence interval.](figures/ch13-o13_p6-1.png)



:::

::: {.qwhy}
**Why Tukey's HSD here?**

- ✔ ANOVA said **something** differs, and now we compare **every pair**.
- ✔ Tukey keeps the false-alarm rate at 5% across all those comparisons.

:::

::: {.qstep}
Each row is one pair (first group minus second). <span class="k-odds">blue</span> intervals miss 0: a real difference. <span class="k-no">Grey</span> ones cross 0: can't tell.

- **Here:** three pairs are clearly different, all CRMHL vs control. Within the same condition, first-generation and continuing-generation students barely differ.

:::

::: {.qread}



```{.output}
                                               diff   lwr
CRMHL, continuing-gen-control, continuing-gen 0.667 0.242
CRMHL, first-gen-control, continuing-gen      0.774 0.392
                                                upr p adj
CRMHL, continuing-gen-control, continuing-gen 1.091     0
CRMHL, first-gen-control, continuing-gen      1.157     0
```



| R says | In plain English |
|---|---|
| diff = 0.67 | Continuing-gen students in CRMHL schools were 0.67 points more willing than continuing-gen students in control schools. |
| lwr, upr | The true gap is believably 0.24 to 1.09; it doesn't include 0. |
| p adj = 0.000 | The p-value, already adjusted for making 6 comparisons. |

**In APA 7:**

> Tukey's HSD tests showed that continuing-generation students in CRMHL schools reported more willingness than those in control schools, *M*~diff~ = 0.67, 95% CI [0.24, 1.09], *p*~adj~ < .001.
:::

::: {.qnote}
**Planned contrasts** are the alternative when you decided your comparisons **in advance** (like "CRMHL groups vs control groups"). Fewer tests, more power.
:::



::: {.qback}
Tukey's tests show the clear differences are all CRMHL vs control; generation status barely matters.
:::

::: {.qnext}
Last page: a better effect size for small samples, and how to report the whole analysis.
:::
::::

<details class="check"><summary>A Tukey interval for one pair runs from −0.12 to 0.66. Is that pair significantly different?</summary><div>No: the interval includes 0.</div></details>

## Page 14: Step 5 · Effect size and writing it up

::: {.qwords}
**New words on this page**

- **Omega squared (ω²):** A less biased version of eta squared, better for small samples.
:::

:::: {.qpage}
::: {.qstep}
**Effect sizes for ANOVA:**

**Why an effect size?** The p-value says the groups differ; the effect size says by **how much**. With hundreds of students, even a trivial difference can be significant.

- **η² (eta squared)** = between-group SS ÷ total SS = 0.059: the share of spread explained in **this** sample.
- **ω² (omega squared)** = 0.054: a less biased estimate for the **population**, slightly smaller than η².

Group membership explains about 5% of the differences in willingness: a small-to-medium effect (rough guide: .01 small, .06 medium, .14 large).

- **For a contrast or pair,** report Cohen's *d* or *r*.

:::

::: {.qformula}
$$\omega^2 = \frac{SS_{\text{between}} - df_{\text{between}} \times MS_{\text{within}}}{SS_{\text{total}} + MS_{\text{within}}}$$

| Symbol | Means | Here |
|---|---|---|
| $SS_{\text{between}}$ | spread between group means | 52.7 |
| $df_{\text{between}}$ | number of groups − 1 | 3 |
| $MS_{\text{within}}$ | average spread inside groups | 1.59 |
| $SS_{\text{total}}$ | all the spread | 894.9 |

**In plain English:** Eta squared, but with a small honesty tax: it subtracts the bit that groups would explain by luck alone, so it doesn't oversell the effect.

**Does R calculate this for you?** Yes, with a package: `omega_squared()` from **effectsize**. Base R doesn't print it.
:::

::: {.qstep}
**Reporting** in APA style. *F*(3, df) is the F-test value with its two degrees of freedom (groups − 1, and students − groups):

> Willingness to seek help differed across the four groups, *F*(3, 531) = 11.09, *p* < .001, ω² = .05. A planned contrast showed that CRMHL students were more willing than control students, *t*(531) = 5.33, *p* < .001, whereas first-generation and continuing-generation students did not differ within either condition (both *p*s > .05).
:::
::::

<details class="check"><summary>Why is ω² usually a little smaller than η²?</summary><div>Because η² describes the sample and overestimates the population effect; ω² corrects for that bias.</div></details>

## Page 15: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** Does willingness to seek help differ across four groups of students: control or CRMHL, each split into continuing- and first-generation students?

**Why one-way ANOVA?** The outcome is a **number**, and we're comparing **more than two separate groups**. Running a t-test for every pair would pile up false alarms (Chapter 9), so one ANOVA tests all four at once. Our hypotheses:

- **H₀:** all four groups have the same average willingness in the population.
- **H₁:** at least one group differs.
- **α = .05.**

:::

::: {.qstep}
### Step 1 · Name your variables

- `help_intent`: the outcome (1 to 7).
- `group`: four separate groups (control or CRMHL × continuing- or first-generation), made at the start of this chapter.

:::

::: {.qstep}
### Step 2 · Look at the data before testing



```{.r}
round(tapply(survey$help_intent, survey$group, mean, na.rm = TRUE), 2)
```



```{.output}
control, continuing-gen      control, first-gen 
                   4.33                    4.60 
  CRMHL, continuing-gen        CRMHL, first-gen 
                   5.00                    5.11 
```



```{.r}
round(tapply(survey$help_intent, survey$group, sd, na.rm = TRUE), 2)
```



```{.output}
control, continuing-gen      control, first-gen 
                   1.27                    1.30 
  CRMHL, continuing-gen        CRMHL, first-gen 
                   1.28                    1.20 
```



```{.r}
table(survey$group[!is.na(survey$help_intent)])
```



```{.output}

control, continuing-gen      control, first-gen 
                    132                     140 
  CRMHL, continuing-gen        CRMHL, first-gen 
                    105                     158 
```



```{.r}
boxplot(help_intent ~ group, data = survey, las = 2, xlab = "", ylab = "Willingness", cex.axis = 0.7)
```



![](figures/ch13-p13_a-1.png)



**What we see:** the averages run from 4.33 (control, continuing-gen) to 5.11 (CRMHL, first-gen). Each group has 105 to 158 students, and the boxes show no wild outliers.

*Check: roughly normal in each group?* With over 100 students per group, mild skew is fine. **Passes.**

*Check: similar spread?*



```{.r}
car::leveneTest(help_intent ~ group, data = survey)
```



```{.output}
Levene's Test for Homogeneity of Variance (center = median)
       Df F value Pr(>F)
group   3  1.0708  0.361
      531               
```



**Result:** the SDs are all between 1.20 and 1.30, and Levene's test gives p = .36. **Passes**, so we can use the ordinary ANOVA (rather than Welch's).

*Check: each student in one group?* Yes. **Passes.**
:::

::: {.qstep}
### Step 3 · Run the test and read the results



```{.r}
fit13 <- aov(help_intent ~ group, data = survey)
summary(fit13)
```



```{.output}
             Df Sum Sq Mean Sq F value   Pr(>F)    
group         3   52.7  17.583   11.09 4.54e-07 ***
Residuals   531  842.1   1.586                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
65 observations deleted due to missingness
```



**What it says:** F(3, 531) = 11.09, p < .001. We **reject H₀**: at least one group's average differs. But F doesn't say *which* groups, so we need a follow-up.
:::

::: {.qstep}
### Step 4 · How big, and which groups differ?



```{.r}
effectsize::eta_squared(fit13)
```



```{.output}
# Effect Size for ANOVA

Parameter | Eta2 |       95% CI
-------------------------------
group     | 0.06 | [0.03, 1.00]

- One-sided CIs: upper bound fixed at [1.00].
```



```{.r}
TukeyHSD(fit13)
```



```{.output}
  Tukey multiple comparisons of means
    95% family-wise confidence level

Fit: aov(formula = help_intent ~ group, data = survey)

$group
                                                   diff
control, first-gen-control, continuing-gen    0.2666667
CRMHL, continuing-gen-control, continuing-gen 0.6666667
CRMHL, first-gen-control, continuing-gen      0.7742616
CRMHL, continuing-gen-control, first-gen      0.4000000
CRMHL, first-gen-control, first-gen           0.5075949
CRMHL, first-gen-CRMHL, continuing-gen        0.1075949
                                                      lwr
control, first-gen-control, continuing-gen    -0.12707798
CRMHL, continuing-gen-control, continuing-gen  0.24226826
CRMHL, first-gen-control, continuing-gen       0.39155612
CRMHL, continuing-gen-control, first-gen      -0.01899184
CRMHL, first-gen-control, first-gen            0.13089395
CRMHL, first-gen-CRMHL, continuing-gen        -0.30104035
                                                    upr
control, first-gen-control, continuing-gen    0.6604113
CRMHL, continuing-gen-control, continuing-gen 1.0910651
CRMHL, first-gen-control, continuing-gen      1.1569671
CRMHL, continuing-gen-control, first-gen      0.8189918
CRMHL, first-gen-control, first-gen           0.8842959
CRMHL, first-gen-CRMHL, continuing-gen        0.5162302
                                                  p adj
control, first-gen-control, continuing-gen    0.3012551
CRMHL, continuing-gen-control, continuing-gen 0.0003445
CRMHL, first-gen-control, continuing-gen      0.0000016
CRMHL, continuing-gen-control, first-gen      0.0674617
CRMHL, first-gen-control, first-gen           0.0031193
CRMHL, first-gen-CRMHL, continuing-gen        0.9052147
```



**What it says:** η² (eta squared) = .06, so group explains 6% of the spread in willingness: a **medium** effect. Tukey's test compares every pair while keeping the overall false-alarm rate at 5%:

- Both CRMHL groups score higher than control continuing-gen students (by 0.67 and 0.77 points, both p < .001).
- CRMHL first-gen students also score higher than control first-gen students (by 0.51, p = .003).
- CRMHL continuing-gen vs control first-gen is close but not significant (0.40, p = .07).
- Within each condition, first-gen and continuing-gen students don't differ (p = .91 and p = .30).

The pattern is about **condition**, not generation status. Chapter 16 tests that idea directly with a two-way ANOVA.
:::

::: {.qstep}
### Step 5 · Answer the question in plain words

**Plain answer:** Yes. The groups differed, and the difference came from the program: CRMHL students were more willing to seek help whether or not they were first-generation, while generation status itself made little difference.

**Write-up (APA style):**

> Willingness to seek help differed across the four groups, *F*(3, 531) = 11.09, *p* < .001, η² = .06. Tukey tests showed that CRMHL students scored higher than control students (differences of 0.51 to 0.77 points, *p*s ≤ .003, except CRMHL continuing-generation vs control first-generation, *p* = .07), while first- and continuing-generation students did not differ within either condition.
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

- *The outcome is numeric and the groups are separate students:* The same students in every condition? Use repeated-measures ANOVA (Chapter 18).
- *Roughly normal within each group, or large groups:* Small groups and strong skew? Use the Kruskal–Wallis test: `kruskal.test(help_intent ~ group, data = survey)` (Chapter 20).
- *Similar spread in every group:* Use Welch's ANOVA: `oneway.test(help_intent ~ group, data = survey)`, and the Games–Howell post hoc test.
- *No extreme outliers:* Check for typos; report with and without them.
- *Each student counted once (independence):* Clustered in schools: multilevel model (Chapter 27).

:::
::::

::: {.qwrong}
**What could go wrong?** **Testing every pair with no correction.** With 4 groups there are 6 pairs, and six uncorrected tests give about a 1-in-4 chance of a false alarm. That's not science; that's a lottery. Use contrasts or a post hoc test.
:::

## Do it in R



```{.r}
fit <- aov(help_intent ~ group, data = survey)
summary(fit)
```



```{.output}
             Df Sum Sq Mean Sq F value   Pr(>F)    
group         3   52.7  17.583   11.09 4.54e-07 ***
Residuals   531  842.1   1.586                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
65 observations deleted due to missingness
```



```{.r}
TukeyHSD(fit)
```



```{.output}
  Tukey multiple comparisons of means
    95% family-wise confidence level

Fit: aov(formula = help_intent ~ group, data = survey)

$group
                                                   diff
control, first-gen-control, continuing-gen    0.2666667
CRMHL, continuing-gen-control, continuing-gen 0.6666667
CRMHL, first-gen-control, continuing-gen      0.7742616
CRMHL, continuing-gen-control, first-gen      0.4000000
CRMHL, first-gen-control, first-gen           0.5075949
CRMHL, first-gen-CRMHL, continuing-gen        0.1075949
                                                      lwr
control, first-gen-control, continuing-gen    -0.12707798
CRMHL, continuing-gen-control, continuing-gen  0.24226826
CRMHL, first-gen-control, continuing-gen       0.39155612
CRMHL, continuing-gen-control, first-gen      -0.01899184
CRMHL, first-gen-control, first-gen            0.13089395
CRMHL, first-gen-CRMHL, continuing-gen        -0.30104035
                                                    upr
control, first-gen-control, continuing-gen    0.6604113
CRMHL, continuing-gen-control, continuing-gen 1.0910651
CRMHL, first-gen-control, continuing-gen      1.1569671
CRMHL, continuing-gen-control, first-gen      0.8189918
CRMHL, first-gen-control, first-gen           0.8842959
CRMHL, first-gen-CRMHL, continuing-gen        0.5162302
                                                  p adj
control, first-gen-control, continuing-gen    0.3012551
CRMHL, continuing-gen-control, continuing-gen 0.0003445
CRMHL, first-gen-control, continuing-gen      0.0000016
CRMHL, continuing-gen-control, first-gen      0.0674617
CRMHL, first-gen-control, first-gen           0.0031193
CRMHL, first-gen-CRMHL, continuing-gen        0.9052147
```



```{.r}
oneway.test(help_intent ~ group, data = survey)
```



```{.output}

	One-way analysis of means (not assuming equal
	variances)

data:  help_intent and group
F = 11.256, num df = 3.00, denom df = 282.14,
p-value = 5.357e-07
```



::: {.box .code}
Here's what each part does:

- `aov(outcome ~ group, data = ...)` fits a one-way ANOVA. `summary()` prints the table: the `group` row is between groups, `Residuals` is within.
- `TukeyHSD(fit)` compares every pair of groups: `diff` is the difference, `lwr`/`upr` the 95% CI (confidence interval), `p adj` the adjusted p-value.
- `oneway.test()` is Welch's ANOVA for unequal spreads. `kruskal.test()` is the rank-based version.

:::

## Reading the output and writing it in APA 7





### Reading the ANOVA table



```{.r}
summary(aov(help_intent ~ group, data = survey))
```



```{.output}
             Df Sum Sq Mean Sq F value   Pr(>F)    
group         3   52.7  17.583   11.09 4.54e-07 ***
Residuals   531  842.1   1.586                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
65 observations deleted due to missingness
```



| What R prints | What it means | In APA |
|---|---|---|
| Row `group`, column `Df` (3) | Between-groups df: number of groups − 1 | First number in *F*(3, 531) |
| Row `Residuals`, column `Df` (531) | Within-groups df: *N* − number of groups | Second number in *F*(3, 531) |
| `Sum Sq` | Sums of squares (between and within) | Used to compute η² |
| `Mean Sq` | Sum Sq ÷ Df | Rarely reported in text |
| `F value` 11.09 | Between-groups Mean Sq ÷ within-groups Mean Sq | *F* = 11.09 |
| `Pr(>F)` 4.54e-07 | The *p* value, in scientific notation | *p* < .001 |
| `***` and `Signif. codes` | Stars marking *p* below .001, .01, .05 | Don't copy the stars into the text; give the exact *p* |
| `65 observations deleted due to missingness` | Students without a `help_intent` score were dropped | Report the *N* actually analyzed (535) |

R doesn't print η². Compute it from the sums of squares, as earlier in this chapter: between ÷ total.

### Reading Tukey's HSD



```{.r}
TukeyHSD(aov(help_intent ~ group, data = survey))
```



```{.output}
  Tukey multiple comparisons of means
    95% family-wise confidence level

Fit: aov(formula = help_intent ~ group, data = survey)

$group
                                                   diff
control, first-gen-control, continuing-gen    0.2666667
CRMHL, continuing-gen-control, continuing-gen 0.6666667
CRMHL, first-gen-control, continuing-gen      0.7742616
CRMHL, continuing-gen-control, first-gen      0.4000000
CRMHL, first-gen-control, first-gen           0.5075949
CRMHL, first-gen-CRMHL, continuing-gen        0.1075949
                                                      lwr
control, first-gen-control, continuing-gen    -0.12707798
CRMHL, continuing-gen-control, continuing-gen  0.24226826
CRMHL, first-gen-control, continuing-gen       0.39155612
CRMHL, continuing-gen-control, first-gen      -0.01899184
CRMHL, first-gen-control, first-gen            0.13089395
CRMHL, first-gen-CRMHL, continuing-gen        -0.30104035
                                                    upr
control, first-gen-control, continuing-gen    0.6604113
CRMHL, continuing-gen-control, continuing-gen 1.0910651
CRMHL, first-gen-control, continuing-gen      1.1569671
CRMHL, continuing-gen-control, first-gen      0.8189918
CRMHL, first-gen-control, first-gen           0.8842959
CRMHL, first-gen-CRMHL, continuing-gen        0.5162302
                                                  p adj
control, first-gen-control, continuing-gen    0.3012551
CRMHL, continuing-gen-control, continuing-gen 0.0003445
CRMHL, first-gen-control, continuing-gen      0.0000016
CRMHL, continuing-gen-control, first-gen      0.0674617
CRMHL, first-gen-control, first-gen           0.0031193
CRMHL, first-gen-CRMHL, continuing-gen        0.9052147
```



Each row is one pair: `diff` is the first-named group's mean minus the second's, `lwr` and `upr` are a 95% CI for that difference (adjusted for the number of comparisons), and `p adj` is the adjusted *p* value. A pair whose CI doesn't include 0 differs significantly.

::: {.box .apa}
Willingness to seek help differed across the four groups, *F*(3, 531) = 11.09, *p* < .001, η² = .06. Tukey's HSD tests showed that CRMHL continuing-generation students (*M* = 5.00, *SD* = 1.28) were more willing than control continuing-generation students (*M* = 4.33, *SD* = 1.27), *p* < .001, and that CRMHL first-generation students (*M* = 5.11, *SD* = 1.20) were more willing than control first-generation students (*M* = 4.60, *SD* = 1.30), *p* = .003.
:::

### An APA ANOVA table

With several groups, put the descriptives in a table and the *F* test in the text or the note:

**Table 3**

*Willingness to Seek Help by Condition and Family Background*

| Group | *n* | *M* | *SD* |
|---|---|---|---|
| Control, continuing-generation | 132 | 4.33 | 1.27 |
| Control, first-generation | 140 | 4.60 | 1.30 |
| CRMHL, continuing-generation | 105 | 5.00 | 1.28 |
| CRMHL, first-generation | 158 | 5.11 | 1.20 |

*Note.* Willingness was rated 1–7. *F*(3, 531) = 11.09, *p* < .001, η² = .06.

::: {.box .mistake}
η² can't exceed 1, so it drops the leading zero (η² = .06). And it's a Greek letter, so it isn't italic.
:::

### What the numbers mean in plain words

::: {.box .meaning}
Here's each number from the ANOVA and Tukey tests, decoded:

| Number | Plain-English meaning |
|---|---|
| *F* = 11.09, *p* < .001 | The four group means differ by more than chance would explain, but *F* doesn't say **which** groups differ. |
| η² = .06 | Knowing which group a student is in explains about 6% of the differences in willingness. The other 94% are differences between students in the same group. |
| Tukey `diff` = 0.67 | CRMHL continuing-generation students scored 0.67 points **higher** than control continuing-generation students. Tukey's `diff` is always the first-named group minus the second. |
| Its CI [0.24, 1.09] | The true gap is plausibly in this range; it doesn't include 0, so the difference is clear. |
| A pair with `p adj` above .05 | No clear difference between those two groups, which isn't proof they're identical. |
:::

::: {.box .readmore}
Two short articles by H.-Y. Kim:

- [Kim (2014a)](https://doi.org/10.5395/rde.2014.39.1.74) explains why comparing several means is called analysis of **variance**: *F* compares the variation **between** groups with the variation **within** them, and running many *t* tests instead inflates false alarms.
- [Kim (2015)](https://doi.org/10.5395/rde.2015.40.2.172) compares post-hoc procedures, including Tukey's, and when each is used.

**Use them to read:** the `Sum Sq`, `Mean Sq` and `F value` columns, and the `TukeyHSD()` table.
:::

### Practice

::: {.box .worked}
Practice data: nine students try three apps for learning vocabulary and take a 10-word quiz. App A: **2, 3, 4**. App B: **4, 5, 6**. App C: **6, 7, 8**.

**Problem.** Write the results paragraph.

**Answer:** "Quiz scores differed across the three apps, *F*(2, 6) = 12.00, *p* = .008, $\eta^2$ = .80. Tukey's HSD showed that App C (*M* = 7.0) outperformed App A (*M* = 3.0), *p* = .006; App B (*M* = 5.0) did not differ significantly from either."
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

American Psychological Association. (n.d.). *Sample tables*. APA Style. https://apastyle.apa.org/style-grammar-guidelines/tables-figures/sample-tables

Kim, H.-Y. (2014a). Analysis of variance (ANOVA) comparing means of more than two groups. *Restorative Dentistry & Endodontics, 39*(1), 74–77. https://doi.org/10.5395/rde.2014.39.1.74

Kim, H.-Y. (2015). Statistical notes for clinical researchers: Post-hoc multiple comparisons. *Restorative Dentistry & Endodontics, 40*(2), 172–176. https://doi.org/10.5395/rde.2015.40.2.172

## Summary

- **ANOVA** tests whether several group means are all equal, with one test instead of many t-tests.
- It splits variability: $SS_{\text{total}} = SS_{\text{between}} + SS_{\text{within}}$.
- $F = MS_{\text{between}} / MS_{\text{within}}$: about 1 if $H_0$ is true, large if groups really differ. df = $(k - 1, N - k)$.
- **Eta squared** = $SS_{\text{between}} / SS_{\text{total}}$, the share of variation explained.
- A significant F needs follow-up: **Tukey's HSD** for all pairs, or **planned contrasts** for specific questions.
- Assumptions: independence, roughly normal residuals, equal variances. Alternatives: **Welch's ANOVA** (`oneway.test`) and **Kruskal–Wallis**.
- With two groups, $F = t^2$. ANOVA is a special case of regression.

::: {.qnext}
**Next chapter:** Chapter 15 shows how to compare groups after accounting for a covariate (ANCOVA).

[Go to Chapter 15 →](14-ancova.html)
:::
