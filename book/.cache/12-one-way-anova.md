
What if you have **more than two** groups? CRMHL vs control, crossed with first-generation vs continuing-generation, gives four groups of students. **Analysis of variance (ANOVA)** compares all their means at once. This chapter explains it in eight illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** ANOVA asks **one** question: are the group means farther apart than the spread **inside** the groups would explain? That ratio is the **F-test value (F)**. If F is big, follow up to find **which** groups differ.
:::

::: {.qprev}
Chapter 12 compared two groups. Now we compare three or more with one test: ANOVA.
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

## Page 1: One question for many groups

:::: {.qpage}
::: {.qstep}
Three study methods, four students each, one quiz:



![](figures/ch12-o13_p1-1.png)


:::

::: {.qwhy}
**Why ANOVA here?**

- ✔ The outcome is a **number** (quiz score; later, willingness).
- ✔ There are **three or more groups**.
- ✔ We want **one** test of "do any groups differ?" instead of many t-tests that pile up false alarms.
:::

::: {.qstep}
You *could* run a t-test for every pair: 3 tests.

- **The problem:** every test is a lottery ticket for a false alarm. 3 tests at 0.05 give about a **14%** chance of at least one.
- **Why ANOVA helps:** it asks **one** question about all the groups at once, so the false-alarm chance stays at 5%.
:::

::: {.qstep}
The <span class="k-no">null hypothesis</span>: every group has the same true average. The alternative: **at least one** differs.

- **Watch out:** ANOVA won't say *which* group differs; that comes on Page 6.
:::



::: {.qback}
Four groups means six pairwise t-tests; ANOVA asks one question first.
:::

::: {.qnext}
One question for many groups. Next: how ANOVA splits the spread to answer it.
:::
::::

<details class="check"><summary>Why not just run a t-test for every pair of groups?</summary><div>Each test adds a chance of a false alarm. ANOVA asks one question about all the groups, keeping the false-alarm rate at 5%.</div></details>

## Page 2: Splitting the spread

:::: {.qpage}
::: {.qstep}
Each student's distance from **everyone's average** splits into two parts:



![](figures/ch12-o13_p2-1.png)


:::

::: {.qstep}
Two parts:

- <span style="color:#d64545;font-weight:700">Between groups</span>: how far your **group's** average is from everyone's. **What this means:** the part the study method explains.
- <span class="k-no">Within groups</span>: how far **you** are from your own group's average. **What this means:** noise. Students differ even when they study the same way.
:::

::: {.qstep}
Think of commute times. Part of the difference is **which neighborhood** you live in (between), and part is personal: when you leave, which route you take (within).

Square and add the distances and you get **sums of squares**. Here: between = 32, within = 6, total = 38.

- **What this means:** most of the spread (32 of 38) comes from which method students used.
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
:::



::: {.qback}
Willingness varies **between** our four groups and **within** each group; ANOVA compares the two.
:::

::: {.qnext}
The spread splits in two. Next: compare the parts with the F ratio.
:::
::::

<details class="check"><summary>A student scores 9; their group averages 8; everyone averages 7. Split their distance of 2.</summary><div>Between: 8 − 7 = 1. Within: 9 − 8 = 1.</div></details>

## Page 3: The F ratio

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
:::

::: {.qstep}
- **What this means:** it's signal ÷ noise again. If the method didn't matter, the two would be about the same size and **F ≈ 1**. Here the groups are 24 times more spread out than the noise inside them.
- **Translate to the p-value:** below .001. Differences this big almost never happen by luck.



![](figures/ch12-o13_p3-1.png)



:::

::: {.qnote}
**Reminder:** F ≈ 1 means the groups differ about as much as luck would make them. Big F (the F-test value) = real differences somewhere.
:::



::: {.qback}
The F ratio will tell us whether the four group means are farther apart than students within each group are.
:::

::: {.qnext}
The idea works on toy data. Next: a real example.
:::
::::

<details class="check"><summary>An ANOVA gives F (the F-test value) = 1.1. What does that suggest?</summary><div>The group means differ about as much as you'd expect from the spread inside the groups: no evidence of a real difference.</div></details>

## Page 4: A real example

:::: {.qpage}
::: {.qstep}
Willingness to seek help (1–7) in four groups. Dots are means; bars are 95% CIs:



![](figures/ch12-o13_p4-1.png)


:::

::: {.qstep}
The ANOVA: F(3, 531) = 11.09, p-value below .001.

- **What this means:** at least one group's average willingness differs from the others, by more than luck would explain.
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

R says F (the F-test value) = **11.09**.

- **What this means:** the spread **between** the four group averages is about 11 times the spread you'd expect from differences **inside** the groups.
- **The problem:** it says nothing about **which** groups differ, or by how much.

[Step 2 · Translate to the p-value]{.qthree-s}

p-value **< .001**.

- **What this means:** differences this big among four group averages would almost never happen by luck.
- **Why it helps:** it tells you there's something real to look for.
- **Watch out:** "at least one group differs" is all it says.

[Step 3 · Translate to group averages and size]{.qthree-s}

Averages: control, continuing-gen 4.33; control, first-gen 4.60; CRMHL, continuing-gen 5.00; CRMHL, first-gen 5.11. η² (eta squared, an effect size) = 0.06.

- **What this means:** the two CRMHL groups are more willing than the two control groups, and group membership explains about 6% of the differences in willingness (Tukey's test on Page 6 shows exactly which pairs differ).
- **Why it helps:** averages and a percentage are what readers can actually use.

:::
<!--/THREE-->



::: {.qnote}
**Reading the ANOVA table:** the `group` row is "between," the `Residuals` row is "within." F is their mean squares divided. Df comes in two numbers: (groups − 1, students − groups).
:::



::: {.qback}
*F*(3, 531) = 11.09, *p* < .001: at least one group differs.
:::

::: {.qnext}
Groups differ. Next: how much do they explain?
:::
::::

<details class="check"><summary>An ANOVA compares 4 groups of 150 students. What are the two degrees of freedom?</summary><div>4 − 1 = 3, and 600 − 4 = 596.</div></details>

## Page 5: How big? Eta squared

:::: {.qpage}
::: {.qstep}
**η²** (eta squared) is the share of all the spread that the groups explain: between ÷ total. Ours is **η² = 0.059**.



![](figures/ch12-o13_p5-1.png)



:::

::: {.qformula}
$$\eta^2 = \frac{SS_{\text{between}}}{SS_{\text{total}}}$$

| Symbol | Means | Here |
|---|---|---|
| $\eta^2$ | eta squared: share of the spread explained by the groups | 0.059 |
| $SS_{\text{between}}$ | spread between the group means | 52.7 |
| $SS_{\text{total}}$ | all the spread (between + within) | 894.9 |
:::

::: {.qstep}
- **What this means:** about 6% of why students differ in willingness comes from which group they're in; the rest is everything else about them.
- **Why it helps:** the p-value said the differences are real; η² (eta squared, an effect size) says how much they matter. Rough guide: .01 small, .06 medium, .14 large.
:::



::: {.qback}
The groups explain about 6% of the spread in willingness.
:::

::: {.qnext}
Something differs, but what? Next: find which groups.
:::
::::

<details class="check"><summary>SS between = 32 and SS total = 38. What's η² (eta squared, an effect size)?</summary><div>32 ÷ 38 = 0.84: the groups explain 84% of the spread.</div></details>

## Page 6: Which groups differ?

:::: {.qpage}
::: {.qstep}
A big F is a **smoke alarm**: there's smoke somewhere in the house. **Post hoc tests** walk room to room. **Tukey's HSD** compares every pair of groups while keeping the false-alarm rate at 5%:



![](figures/ch12-o13_p6-1.png)



:::

::: {.qwhy}
**Why Tukey's HSD here?**

- ✔ ANOVA said **something** differs, and now we compare **every pair**.
- ✔ Tukey keeps the false-alarm rate at 5% across all those comparisons.
:::

::: {.qstep}
Each row is one pair (first group minus second).

- **What this means:** <span class="k-odds">blue</span> intervals miss 0: a real difference. <span class="k-no">Grey</span> ones cross 0: can't tell.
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
We found them. Next: check the assumptions.
:::
::::

<details class="check"><summary>A Tukey interval for one pair runs from −0.12 to 0.66. Is that pair significantly different?</summary><div>No: the interval includes 0.</div></details>

## Page 7: Check the assumptions

:::: {.qpage}
<!--ASSUME-->
::: {.qassume}
**✅ Check the assumptions: one-way ANOVA**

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
[Roughly normal residuals]{.qa-t}

**What it means:** A **residual** is each student's distance from their own group's mean. Those distances should pile up in a rough bell shape.

**Why it matters:** The F-test p-value assumes bell-shaped residuals. With groups of 100+ students the central limit theorem protects you, like training wheels you barely need.

**Check it in R:**

Q-Q plot of the residuals:



```{.r}
fit <- aov(help_intent ~ group, data = survey)
ggplot(data.frame(r = resid(fit)), aes(sample = r)) +
  stat_qq(alpha = 0.3) + stat_qq_line(colour = "red")
```



![](figures/ch12-o13_a13b-1.png)



**What we found:** The dots follow the line (the steps come from the 1–7 scale), and every group has 105–158 students.

**If it fails:** For small, skewed groups use **Kruskal–Wallis**, `kruskal.test()`, which uses ranks.
:::

::: {.qa}
[Equal spreads in every group (homogeneity of variance)]{.qa-t}

**What it means:** Each group has about the same spread. Unequal spreads are **heteroscedasticity**.

**Why it matters:** ANOVA's "spread inside the groups" is one pooled number. If one group is far more spread out, that number misrepresents everyone, and the F-test can raise false alarms, especially when group sizes differ.

**Check it in R:**

Compare the SDs (largest under twice the smallest) and run **Levene's test**:



```{.r}
tapply(survey$help_intent, survey$group, sd, na.rm = TRUE)
```



```{.output}
control, continuing-gen      control, first-gen 
               1.270131                1.301908 
  CRMHL, continuing-gen        CRMHL, first-gen 
               1.278521                1.197585 
```



```{.r}
car::leveneTest(help_intent ~ group, data = survey)
```



```{.output}
Levene's Test for Homogeneity of Variance (center = median)
       Df F value Pr(>F)
group   3  1.0708  0.361
      531               
```



**What we found:** The SDs are similar, and Levene's p-value is .36: no evidence of unequal spreads.

**Best practice:** as with t-tests, don't let Levene's test decide for you. A simple safeguard is to also run **Welch's ANOVA**, which doesn't assume equal spreads, and check the answer is the same:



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



Welch's F (about 11.3) matches the ordinary F (about 11.1), both with p < .001. Same conclusion.

**If it fails:** Report **Welch's ANOVA** and use the Games–Howell follow-up instead of Tukey.
:::

::: {.qverdict}
**Verdict:** all ANOVA assumptions hold, apart from the usual school clustering.
:::

::: {.qrefs}
**📚 Where these rules come from**

- Zimmerman, D. W. (2004). A note on preliminary tests of equality of variances. *British Journal of Mathematical and Statistical Psychology, 57*(1), 173–181.
- Lumley, T., Diehr, P., Emerson, S., & Chen, L. (2002). The importance of the normality assumption in large public health data sets. *Annual Review of Public Health, 23*, 151–169.
:::
:::
<!--/ASSUME-->


::: {.qback}
The four groups' SDs are similar, so the ANOVA assumptions hold.
:::

::: {.qnext}
Last page: ANOVA turns out to be regression in disguise.
:::
::::

<details class="check"><summary>Group SDs are 0.8, 1.0 and 2.1. Which test?</summary><div>Welch's ANOVA: the largest SD is more than twice the smallest.</div></details>

## Page 8: ANOVA is regression in disguise

:::: {.qpage}
::: {.qstep}
With **two** groups, ANOVA and the t-test are the same test: **F (the F-test value) = t²**. For stigma by condition, 52.4 = 7.24².

- **What this means:** you'd reach the same conclusion either way.
:::

::: {.qstep}
With more groups, ANOVA is a regression with **one dummy variable per group** (except the reference group).

- **What this means:** each coefficient is that group's average minus the reference group's average.
- **Why it helps:** one tool (regression) covers t-tests, ANOVA and more. Chapter 14 builds on this.
:::

::: {.qnote}
**Big picture:** t-tests, ANOVA and regression are one family: the **general linear model**. Learn regression and you've learned them all.
:::



::: {.qsolved}
**Problem solved:** willingness differs across the four groups (*F*(3, 531) = 11.09, *p* < .001). The differences come from the program, not from first-generation status: CRMHL students were more willing whether or not they were first-generation.
:::

::: {.qnext}
Next chapter: if ANOVA is regression, let's learn regression itself. Chapter 14 is the heart of the book.

[Go to Chapter 14 →](14-regression.html)
:::
::::

<details class="check"><summary>A t-test gives t (the t-test value) = 3. What would a one-way ANOVA on the same two groups give?</summary><div>F (the F-test value) = 3² = 9.</div></details>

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
