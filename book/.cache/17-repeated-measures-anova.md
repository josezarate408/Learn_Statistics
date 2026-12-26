
Did CRMHL students' stigma drop after the program, and did it **stay** down six months later? When the **same people** are measured three or more times, you need **repeated-measures ANOVA**. It's more sensitive than comparing separate groups, but it comes with one extra assumption: **sphericity**.

::: {.qnote}
**The whole chapter in one breath:** repeated-measures ANOVA removes the differences **between** people and tests whether the means change across conditions or times. Check **sphericity** with epsilon and correct the degrees of freedom (Greenhouse–Geisser), or use a multilevel model, which doesn't need it. Report the corrected F and generalized η².
:::

::: {.qprev}
Chapters 14–17 compared groups of different people. Chapter 18 measures the same people repeatedly.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| repeated measures (within subjects) | the same people measured under every condition or at every time. |
| sphericity | the differences between every pair of conditions have about the same spread. |
| epsilon (ε) | how far from sphericity the data are: 1 = perfect; lower = worse. |
| Greenhouse–Geisser correction | shrinks the degrees of freedom by ε to fix a sphericity violation. |
| SS~W~ (within-participant) | spread of each person's scores around their own mean. |
| generalized η² (ges) | an effect size that can be compared across designs. |
:::

::: {.qproblem}
**Did CRMHL students' stigma change over time, and did the change last?** We'll analyze stigma before, after and 6 months later for the same students.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**This chapter's question:** In CRMHL schools, did students' stigma change from before the program, to right after it, to six months later?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `stigma_pre`: stigma about mental health, before the program. *Coded:* 1 to 5 (higher = more stigma)
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)
- `stigma_followup`: stigma six months after the program. *Coded:* 1 to 5

**The raw data** (first 8 CRMHL students; `NA` means the student skipped that question):



|student_id |condition | stigma_pre| stigma_post| stigma_followup|
|:----------|:---------|----------:|-----------:|---------------:|
|ID061      |CRMHL     |       2.50|        2.25|            2.50|
|ID062      |CRMHL     |       2.25|        1.50|            1.50|
|ID063      |CRMHL     |       1.75|        3.00|            2.75|
|ID064      |CRMHL     |       2.50|        2.25|            2.00|
|ID065      |CRMHL     |       2.75|        2.25|            3.00|
|ID066      |CRMHL     |       3.50|        3.00|            2.75|
|ID067      |CRMHL     |       2.75|        2.00|            1.75|
|ID068      |CRMHL     |       1.75|        1.00|            1.00|


:::

::: {.qroad}
**The steps in this chapter.** Here's the order you'll work in for repeated-measures ANOVA:

1. **Name your variables:** `stigma` (numeric outcome, in long format); `time` (within-subjects factor: before, after, 6 months); `id` (student ID). *(Page 1)*
2. **Look at the data before fitting anything:** data in long format, with every student measured at every time; roughly normal at each time point, or many students; no extreme outliers. *(Page 4)*
3. **Fit the model** in R. You need it first, because the next checks are run on the fitted model. *(Page 4)*
4. **Check the fitted model:** sphericity: the differences between every pair of times have similar spread. *(Page 3)*
5. **Read the results:** only once the checks pass (or you've switched to the fix they point to). *(Page 4)*
6. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Page 4)*
7. **Write it up.** *(Page 6)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

::: {.qwords}
**New words on this page**

- **Sphericity:** Repeated-measures ANOVA's assumption that the differences between every pair of time points are equally spread.
:::

## Page 1: Step 1 · What repeated measures means

:::: {.qpage}


::: {.qstep}
In a **repeated-measures** design, every person is measured under **every** condition. Here: 266 CRMHL students, each measured **before** the program, right **after**, and **later** (6 months on). Each student is compared with themselves, like the paired t-test (Chapter 12) but with three or more measurements. Think of it like tracking your own weight on the same scale every week instead of comparing yourself with other people. Your own starting point is built in, so even small changes show up. This helps because differences between students (some always hold more stigma) drop out of the error, so the test is more sensitive and needs fewer people.

:::

::: {.qstep}
**Entering the data.** Data usually arrive **wide** (one row per student, one column per time). Most R tools need **long** format (one row per student per time):



```{.r}
head(w16[, c("student_id", "stigma_pre", "stigma_post", "stigma_followup")], 3)   # wide
```



```{.output}
   student_id stigma_pre stigma_post stigma_followup
61      ID061       2.50        2.25            2.50
62      ID062       2.25        1.50            1.50
63      ID063       1.75        3.00            2.75
```



```{.r}
head(l16[order(l16$id), ], 6)                                                     # long
```



```{.output}
       id   time stigma
1   ID061 Before   2.50
267 ID061  After   2.25
533 ID061  Later   2.50
2   ID062 Before   2.25
268 ID062  After   1.50
534 ID062  Later   1.50
```



In the code, `head(..., 3)` shows the first 3 rows of the wide data; `head(l16[order(l16$id), ], 6)` sorts the long data by student and shows the first 6 rows (2 students × 3 times). 3 measurements per student → 3 rows per student in long format. `tidyr::pivot_longer()` does the reshaping in one line.

:::

::: {.qstep}
**Exploring the data:**



```{.r}
ggplot(l16, aes(time, stigma, group = 1)) + stat_summary(fun = mean, geom = "line", colour = blue, linewidth = 1.2) +
  stat_summary(fun.data = mean_cl_normal, geom = "pointrange", colour = blue) + labs(x = NULL, y = "Mean stigma (1–5)")
```



![CRMHL students' mean stigma before, after and six months after the program.](figures/ch17-n16_plot-1.png)



Stigma dropped after the program and rose only slightly by the follow-up. (These error bars include differences between students, so they overstate the uncertainty; see Chapter 12.)

:::
::: {.qnext}
Measuring the same students repeatedly lets us remove the differences between students. Next: how the ANOVA does that, step by step with a tiny example.
:::
::::

<details class="check"><summary>30 students are each measured at 4 times. How many rows does the long-format data have?</summary><div>30 × 4 = 120.</div></details>

## Page 2: Idea · How repeated-measures ANOVA works

:::: {.qpage}


::: {.qstep}
**A page about what happens inside**, using a tiny example so you can follow every number. The big idea: split all the differences between scores into pieces, and throw the "some students are just different" piece away.

A small example: 5 students rate their stress at 3 times. Scores: T1 = 8, 9, 6, 5, 7; T2 = 6, 8, 4, 4, 5; T3 = 5, 6, 3, 3, 3.

**The total sum of squares (SS~T~):** every score's squared distance from the grand mean (5.47): **51.73**.

**The between-participant sum of squares (SS~B~):** how much the **students' own averages** differ: 27.73. **What this means:** individual differences (some students are just more stressed).
:::

::: {.qstep}
**The within-participant sum of squares (SS~W~)** = SS~T~ − SS~B~ = 24.00: each score's distance from **that student's own** mean. **What this means:** how much students change across the times. It splits in two:

- **The model sum of squares (SS~M~):** how far the **time** means are from the grand mean: 22.53. **What this means:** the change we're testing.
- **The residual sum of squares (SS~R~)** = SS~W~ − SS~M~ = 1.47: changes that differ from student to student. **What this means:** noise.

This helps because SS~B~ is removed from the noise entirely. That's what makes repeated measures so sensitive.

:::

::: {.qstep}
**The mean squares and the F-ratio:**

- MS~M~ = SS~M~ ÷ (conditions − 1) = 22.53 ÷ 2 = 11.27
- MS~R~ = SS~R~ ÷ [(conditions − 1)(people − 1)] = 1.47 ÷ 8 = 0.183
- **F = MS~M~ ÷ MS~R~ = 61.5**

In the code, `Error(id / time)` is how `aov()` is told that each student (`id`) was measured at several times: it makes R separate the between-student piece from the rest.



```{.r}
summary(aov(score ~ time + Error(id / time), data = toy16))
```



```{.output}

Error: id
          Df Sum Sq Mean Sq F value Pr(>F)
Residuals  4  27.73   6.933               

Error: id:time
          Df Sum Sq Mean Sq F value   Pr(>F)    
time       2 22.533  11.267   61.45 1.39e-05 ***
Residuals  8  1.467   0.183                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



R agrees: the change over time is large compared with the student-to-student noise in that change.

:::

::: {.qformula}
$$SS_T = SS_B + SS_W, \qquad SS_W = SS_M + SS_R, \qquad F = \frac{SS_M / (k - 1)}{SS_R / [(k - 1)(n - 1)]}$$

| Symbol | Means | Here |
|---|---|---|
| $k$ | number of conditions or times | 3 |
| $n$ | number of people | 5 |

**In plain English:** First set aside the differences between people (they're just who they are). From what's left, split off the change over time (the signal) from the inconsistent bits (the noise). F = signal ÷ noise.

**Does R calculate this for you?** Yes: `aov_ez()` from the **afex** package (or `ezANOVA()`) splits the sums of squares and prints F, df and p, plus the sphericity check and correction.
:::
::: {.qnext}
That design brings one extra assumption. Next: sphericity, what it means and how to correct for it.
:::
::::

<details class="check"><summary>Why does removing SS_B make a repeated-measures test more sensitive than a between-groups test?</summary><div>Because differences between people no longer count as noise; only inconsistent changes within people do.</div></details>

## Page 3: Step 4 · Checking sphericity

::: {.qwords}
**New words on this page**

- **Mauchly's test:** A test of sphericity. A small p-value says the assumption is broken.
- **Greenhouse–Geisser correction:** A fix for broken sphericity that shrinks the degrees of freedom, making the test more cautious.
- **Huynh–Feldt correction:** A milder fix for broken sphericity than Greenhouse–Geisser.
- **MANOVA:** Multivariate ANOVA: compares groups on several outcomes at once.
- **Epsilon (ε):** How badly sphericity is broken, from 1 (not at all) down to its lowest possible value; used to shrink the degrees of freedom.
:::

:::: {.qpage}
::: {.qstep}
**Where we are.** Repeated-measures ANOVA has one extra assumption that ordinary ANOVA doesn't: **sphericity**. It sounds intimidating, but the idea is simple.

**What is sphericity?** Take every pair of times and work out each student's **difference** (after − before, later − after, later − before). Sphericity means those differences all have about the **same spread** (variance).



```{.r}
c(after_minus_before = var(w16$stigma_post - w16$stigma_pre),
  later_minus_after  = var(w16$stigma_followup - w16$stigma_post),
  later_minus_before = var(w16$stigma_followup - w16$stigma_pre))
```



```{.output}
after_minus_before  later_minus_after later_minus_before 
         0.4584808          0.1120310          0.5569513 
```



The variances are very different (about 0.11 up to 0.56), so sphericity is clearly broken. Students changed by different amounts from before to after, but barely changed between after and later. This matters because like a ruler whose markings are evenly spaced at one end and stretched at the other, the F-test misjudges how much information it has.

:::

::: {.qstep}
**How is sphericity measured?**

- **Mauchly's test** tests it (p-value below .05 = violated). **Watch out:** it over-flags in big samples, misses problems in small ones and breaks down with non-normal data, so don't rely on it alone.
- **Epsilon (ε)**, a Greek letter, measures **how severe** the violation is. 1 = perfect sphericity; the lowest possible is 1 ÷ (number of conditions − 1), here 0.5. Think of ε as a "trust score" for the F-test: 1 = trust it fully, 0.5 = trust it much less.
  - **Greenhouse–Geisser ε:** the most common estimate; slightly **conservative** (cautious: it may correct a bit too much).
  - **Huynh–Feldt ε:** slightly more **liberal** (less cautious: it may correct a bit too little).
:::

::: {.qstep}
**What is the effect of violating sphericity?** The F-test acts as if it had more information than it does, so it raises **too many false alarms**. The bigger the violation, the worse.

**What do you do?**

1. **Correct the degrees of freedom:** multiply both df (degrees of freedom, the test's "amount of information") by ε (Greenhouse–Geisser). Fewer degrees of freedom make the test more cautious, which cancels out its overconfidence. R's afex package does this by default. A common guide: use Greenhouse–Geisser when ε is below about .75, Huynh–Feldt when it's above.
2. **Use a multilevel model** (next pages), which doesn't assume sphericity.
3. **Use a multivariate test (MANOVA)**, which also doesn't assume it.
:::
::: {.qnext}
We know how to check and correct sphericity. Next: running the whole analysis in R.
:::
::::

<details class="check"><summary>Greenhouse–Geisser ε = 0.98. Is sphericity a problem?</summary><div>No: ε close to 1 means the data are close to sphericity, so the correction barely changes anything.</div></details>

::: {.qtip}
**Tip:** Use `afex::aov_ez()` for repeated-measures ANOVA. It applies the sphericity correction for you, so you can't forget it.
:::

## Page 4: Steps 3–5 · Repeated-measures ANOVA in R

::: {.qwords}
**New words on this page**

- **Non-parametric test:** A test that works with ranks instead of raw scores, so it doesn't need normal data.
- **Friedman's ANOVA:** A rank-based replacement for repeated-measures ANOVA.
- **Generalized eta squared:** An effect size for repeated-measures designs that can be compared across different study designs.
:::

:::: {.qpage}
::: {.qstep}
**Where we are.** We know what sphericity is and how to correct for it. Now let's run a whole repeated-measures ANOVA on the CRMHL students' stigma scores at three times: before, after and six months later.

**Packages** (add-on toolkits for R):

- **afex:** runs the ANOVA with `aov_ez()` and applies the sphericity correction automatically;
- **emmeans:** compares the times afterwards;
- **lme4**/**lmerTest:** fit the multilevel alternative (end of this page).



```{.r}
library(afex)
rm16 <- aov_ez(id = "id", dv = "stigma", data = l16, within = "time")
rm16
```



```{.output}
Anova Table (Type 3 tests)

Response: stigma
  Effect           df  MSE         F  ges p.value
1   time 1.32, 349.71 0.28 61.51 *** .049   <.001
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '+' 0.1 ' ' 1

Sphericity correction method: GG 
```



```{.r}
summary(rm16)$pval.adjustments[, c("GG eps", "HF eps")]
```



```{.output}
   GG eps    HF eps 
0.6598255 0.6618376 
```



R gives you F with Greenhouse–Geisser-corrected df (1.32 and 349.7 instead of 2 and 530), and ε ≈ 0.66. Even after the correction, stigma clearly changed over time (p-value < .001). The **ges** column (generalized eta squared, an effect size: the share of the spread explained by time, about 0.049) is the effect size.

:::

::: {.qstep}
**Choosing contrasts.** With times, two natural follow-ups:



```{.r}
library(emmeans)
pairs(emmeans(rm16, ~ time), adjust = "holm")   # every pair of times
```



```{.output}
 contrast       estimate     SE  df t.ratio p.value
 Before - After   0.3863 0.0415 265   9.304  <.0001
 Before - Later   0.3289 0.0458 265   7.189  <.0001
 After - Later   -0.0573 0.0205 265  -2.794  0.0056

P value adjustment: holm method for 3 tests 
```



```{.r}
contrast(emmeans(rm16, ~ time), "poly")         # linear and quadratic trends
```



```{.output}
 contrast  estimate     SE  df t.ratio p.value
 linear      -0.329 0.0458 265  -7.189  <.0001
 quadratic    0.444 0.0469 265   9.467  <.0001
```



Stigma fell from before to after, rose slightly from after to later, and was still well below its starting point later. The strong **quadratic** trend is that "drop, then level off" shape.

:::

::: {.qstep}
**Two ways to analyse repeated measures.** The multilevel model (Chapter 27) treats each student as having their own starting level and needs no sphericity:



```{.r}
m0 <- lme4::lmer(stigma ~ 1 + (1 | id), data = l16, REML = FALSE)
m1 <- lme4::lmer(stigma ~ time + (1 | id), data = l16, REML = FALSE)
anova(m0, m1)
```



```{.output}
Data: l16
Models:
m0: stigma ~ 1 + (1 | id)
m1: stigma ~ time + (1 | id)
   npar    AIC    BIC  logLik deviance  Chisq Df
m0    3 1563.8 1577.9 -778.91   1557.8          
m1    5 1456.8 1480.2 -723.39   1446.8 111.04  2
   Pr(>Chisq)    
m0               
m1  < 2.2e-16 ***
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



Adding time improves the model enormously (χ²(2) = 111.0, p-value < .001). Same conclusion, no sphericity assumption, and it copes with students who missed a time point.

- **Robust options:** a rank-based **Friedman** test (Chapter on non-parametric tests) or trimmed-mean methods (WRS2's `rmanova()`).

:::

::: {.qstep}
**Reporting a one-way repeated-measures ANOVA:**

> Mauchly's test indicated that sphericity was violated, so degrees of freedom were corrected with Greenhouse–Geisser estimates (ε = .66). CRMHL students' stigma changed over time, *F*(1.32, 349.7) = 61.51, *p* < .001, η²~G~ = .05. Holm-corrected comparisons showed stigma fell from before to after the program and stayed below its starting level six months later.
:::
::: {.qnext}
Last page: designs with two repeated-measures factors.
:::
::::

<details class="check"><summary>Which analysis of repeated measures doesn't assume sphericity and handles missing time points?</summary><div>A multilevel (mixed-effects) model.</div></details>

## Page 5: Idea · More than one repeated factor

:::: {.qpage}


::: {.qstep}
A **factorial repeated-measures** design has **two or more within-person factors**. Our survey only has one (time), so here is a small made-up example: 30 students each read **four** texts: paper or screen × short or long, then recall what they read. Think of it like a taste test where every judge tries every dish, rather than each judge tasting only one. Every student does every combination, so both factors and their interaction are tested within people.

:::

::: {.qstep}
**Entering and exploring the data** (long format: one row per student per combination):



```{.r}
head(fr, 4)
```



```{.output}
  id format length recall
1  1  Paper  Short    7.0
2  2  Paper  Short    7.0
3  3  Paper  Short    8.3
4  4  Paper  Short    4.5
```



```{.r}
ggplot(fr, aes(length, recall, colour = format, group = format)) + stat_summary(fun = mean, geom = "line", linewidth = 1.2) +
  stat_summary(fun = mean, geom = "point", size = 2.5) + scale_colour_manual(values = c(blue, orange)) + labs(x = NULL, y = "Mean recall", colour = NULL)
```



![Mean recall for paper and screen reading of short and long texts.](figures/ch17-n16_fexplore-1.png)


:::

::: {.qstep}
**Factorial repeated-measures ANOVA.** In `aov_ez()`, `id` names the person column, `dv` (dependent variable) the outcome, and `within` the repeated-measures factors:



```{.r}
frm <- afex::aov_ez(id = "id", dv = "recall", data = fr, within = c("format", "length"))
frm
```



```{.output}
Anova Table (Type 3 tests)

Response: recall
         Effect    df  MSE         F  ges p.value
1        format 1, 29 0.45 87.16 *** .149   <.001
2        length 1, 29 0.88 72.23 *** .221   <.001
3 format:length 1, 29 0.52  13.39 ** .030    .001
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '+' 0.1 ' ' 1
```



Each effect is tested against its **own** error term (how consistently students show that effect). Here, long texts are recalled worse, screens are worse, and the screen penalty is **bigger for long texts** (the interaction).

- **Sphericity:** with only 2 levels per factor, sphericity can't be violated (there's only one difference), so no correction is needed.
- **As a GLM** (general linear model): the same model is a multilevel regression (Chapter 27), `lmer(recall ~ format * length + (1 | id))`.
- **Robust option:** bootstrap the effects, or use WRS2's trimmed-mean methods.

:::
::::

<details class="check"><summary>A within-subjects factor has only 2 levels. Do you need to check sphericity for it?</summary><div>No. With 2 levels there's only one set of differences, so sphericity always holds.</div></details>

## Summary

- In **repeated-measures** designs every person is measured under every condition; differences **between** people (SS~B~) are removed from the error, so tests are more sensitive.
- SS~T~ = SS~B~ + SS~W~, and SS~W~ = SS~M~ (the effect) + SS~R~ (inconsistent change). F = MS~M~ ÷ MS~R~.
- **Sphericity:** the differences between every pair of conditions have equal variance. Judge it with **epsilon**, not just Mauchly's test, and correct the df with **Greenhouse–Geisser** (or Huynh–Feldt when ε > .75).
- Alternatives that don't need sphericity: **multilevel models** and **MANOVA**; robust options include Friedman's test and trimmed means.
- Follow up with corrected pairwise comparisons or **trend** contrasts; report the corrected F, ε and **generalized η²**.
- **Factorial repeated-measures** designs test each effect against its own error term; 2-level factors never violate sphericity.

## Page 6: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** In CRMHL schools, did students' stigma change from before the program, to right after it, to six months later?

**Why repeated-measures ANOVA?** The outcome is a **number**, measured on the **same students three times**. Our hypotheses:

- **H₀:** average stigma is the same at all three times in the population.
- **H₁:** it differs at one time or more.
- **α = .05.**

:::

::: {.qstep}
### Step 1 · Name your variables

- `stigma`: the outcome (1 to 5), measured three times.
- `time`: before, after, six months later (within-subjects: the same students each time).
- `id`: each student's ID, so R knows which scores belong together.

:::

::: {.qstep}
### Step 2 · Look at the data before fitting anything

Repeated-measures data must be in **long format**: one row per student per time. We build it from the survey and the follow-up file:



```{.r}
fu17 <- read.csv("school_followup.csv")
w17 <- na.omit(merge(survey[, c("student_id", "condition", "stigma_pre", "stigma_post")], fu17, by = "student_id"))
w17 <- w17[w17$condition == "CRMHL", ]
p17 <- data.frame(id = factor(rep(w17$student_id, 3)),
                  time = factor(rep(c("Before", "After", "Later"), each = nrow(w17)), levels = c("Before", "After", "Later")),
                  stigma = c(w17$stigma_pre, w17$stigma_post, w17$stigma_followup))
nrow(w17)
```



```{.output}
[1] 266
```



```{.r}
round(tapply(p17$stigma, p17$time, mean), 2)
```



```{.output}
Before  After  Later 
  2.84   2.45   2.51 
```



**What we see:** 266 CRMHL students have all three scores. Average stigma goes from 2.84 before, to 2.45 right after, to 2.51 six months later.

*Check: every student measured at every time?* Yes, because we kept only students with all three. **Passes.**

*Check: roughly normal at each time, no wild outliers?*



```{.r}
boxplot(stigma ~ time, data = p17, ylab = "Stigma")
```



![](figures/ch17-p17_b-1.png)



**Result:** the boxes are similar in shape and stay within the 1-to-5 scale. With 266 students, mild skew is fine. **Passes.**
:::

::: {.qstep}
### Step 3 · Fit the model



```{.r}
rm17 <- afex::aov_ez(id = "id", dv = "stigma", data = p17, within = "time")
```


:::

::: {.qstep}
### Step 4 · Check the fitted model: sphericity



```{.r}
summary(rm17)
```



```{.output}

Univariate Type III Repeated-Measures ANOVA Assuming Sphericity

            Sum Sq num Df Error SS den Df  F value
(Intercept) 5390.3      1   350.72    265 4072.854
time          23.1      2    99.59    530   61.507
               Pr(>F)    
(Intercept) < 2.2e-16 ***
time        < 2.2e-16 ***
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1


Mauchly Tests for Sphericity

     Test statistic    p-value
time        0.48445 2.8353e-42


Greenhouse-Geisser and Huynh-Feldt Corrections
 for Departure from Sphericity

      GG eps Pr(>F[GG])    
time 0.65983  < 2.2e-16 ***
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

        HF eps   Pr(>F[HF])
time 0.6618376 2.817065e-17
```



**Result:** look for "Mauchly Tests for Sphericity": p < .001. **This check fails**: the differences between pairs of times don't have similar spreads (the before-to-after changes vary more than the after-to-later ones). That's very common. The fix is built in: the **Greenhouse–Geisser correction**, shown just below as `GG eps` = 0.66. It shrinks the degrees of freedom so the p-value isn't too optimistic. afex applies it by default, so we simply report the corrected result.
:::

::: {.qstep}
### Step 5 · Read the results



```{.r}
rm17
```



```{.output}
Anova Table (Type 3 tests)

Response: stigma
  Effect           df  MSE         F  ges p.value
1   time 1.32, 349.71 0.28 61.51 *** .049   <.001
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '+' 0.1 ' ' 1

Sphericity correction method: GG 
```



**What it says:** with the Greenhouse–Geisser correction, F(1.32, 349.71) = 61.51, p < .001. The decimal degrees of freedom are what the correction produces. We **reject H₀**: stigma changed over time.
:::

::: {.qstep}
### Step 6 · How big, and which times differ?



```{.r}
pairs(emmeans::emmeans(rm17, ~ time), adjust = "holm")
```



```{.output}
 contrast       estimate     SE  df t.ratio p.value
 Before - After   0.3863 0.0415 265   9.304  <.0001
 Before - Later   0.3289 0.0458 265   7.189  <.0001
 After - Later   -0.0573 0.0205 265  -2.794  0.0056

P value adjustment: holm method for 3 tests 
```



**What it says:** the effect size afex prints, generalized η² (`ges`), is .049: small to medium. The Holm-adjusted comparisons show stigma dropped from before to after (by 0.39, p < .001) and was still lower six months later than before (by 0.33, p < .001). It crept back up slightly between after and later (by 0.06, p = .006), but most of the drop held.
:::

::: {.qstep}
### Step 7 · Answer the question in plain words

**Plain answer:** Yes. In CRMHL schools, stigma dropped right after the program and stayed mostly lower six months later, with only a small rebound.

**Write-up (APA style):**

> A one-way repeated-measures ANOVA showed that stigma changed over time, *F*(1.32, 349.71) = 61.51, *p* < .001, η²~G~ = .049 (Greenhouse–Geisser corrected; Mauchly's test indicated a violation of sphericity). Holm-adjusted comparisons showed that stigma fell from before (*M* = 2.84) to after the program (*M* = 2.45), *p* < .001, and remained below baseline six months later (*M* = 2.51), *p* < .001, with a small rebound between after and six months, *p* = .006.
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

- *Data in long format, with every student measured at every time:* Students with missing times are dropped; a mixed-effects model (`lmer()`) can keep them.
- *Roughly normal at each time point, or many students:* Use the Friedman test: `friedman.test()` (Chapter 20).
- *Sphericity: the differences between every pair of times have similar spread:* Apply the **Greenhouse–Geisser correction** (afex reports it as `GG`), which shrinks the df. It's safest to report it anyway.
- *No extreme outliers:* Check for typos; report with and without them.

:::
::::

::: {.qwrong}
**What could go wrong?** **Forgetting sphericity.** Skip the correction and your F-test gets overconfident, raising false alarms. Use Greenhouse–Geisser (or a multilevel model) and within-person error bars.
:::

::: {.qnext}
**Next chapter:** Chapter 19 shows how to mix between-group and repeated-measures factors (mixed designs).

[Go to Chapter 19 →](18-mixed-designs.html)
:::
