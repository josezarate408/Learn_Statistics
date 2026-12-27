
CRMHL students ended with lower stigma than control students. But what if some of them **started** lower? **ANCOVA** (analysis of covariance) compares groups while taking account of a **covariate**, a variable like the starting score that also predicts the outcome. It makes comparisons fairer and more precise.

::: {.qnote}
**The whole chapter in one breath:** ANCOVA is an ANOVA with a continuous predictor (the **covariate**) added. It compares **adjusted means**: what each group's mean would be if everyone had the same covariate score. It needs the covariate to be unaffected by the treatment and to relate to the outcome the same way in every group (**homogeneity of regression slopes**).
:::

::: {.qprev}
Chapter 15 compared group means. Chapter 16 compares them after accounting for a covariate.
:::

::: {.qkey}
| Word | In plain words |
|---|---|
| covariate | a continuous variable that predicts the outcome, like the starting score. |
| adjusted mean | a group's mean if every group had the same covariate score. |
| homogeneity of regression slopes | the covariate–outcome line has the same slope in every group. |
| partial η² | the share of the remaining spread an effect explains. |
:::

::: {.qproblem}
**Did the program lower stigma, comparing students who started at the same level?** We'll adjust for stigma before the program.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** After the program, do CRMHL students have lower stigma than control students **who started with the same stigma**?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `stigma_pre`: stigma about mental health, before the program. *Coded:* 1 to 5 (higher = more stigma)
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition | stigma_pre| stigma_post|
|:----------|:---------|----------:|-----------:|
|ID001      |control   |       3.00|        2.75|
|ID002      |control   |       4.25|        4.00|
|ID003      |control   |       2.25|          NA|
|ID004      |control   |       2.25|        2.00|
|ID061      |CRMHL     |       2.50|        2.25|
|ID062      |CRMHL     |       2.25|        1.50|
|ID063      |CRMHL     |       1.75|        3.00|
|ID064      |CRMHL     |       2.50|        2.25|


:::

::: {.qroad}
**The steps in this chapter.** Here's the order you'll work in for ANCOVA:

1. **Name your variables:** `stigma_post` (numeric outcome); `condition` (groups); `stigma_pre` (numeric covariate). *(Page 1)*
2. **Look at the data before fitting anything:** the covariate was measured before the groups were treated; the covariate relates to the outcome in a straight line; the covariate's slope is the same in every group; each student counted once (independence). *(Page 2)*
3. **Fit the model** in R. You need it first, because the next checks are run on the fitted model. *(Page 3)*
4. **Check the fitted model:** residuals roughly normal, with similar spread across groups. *(Page 2)*
5. **Read the results:** only once the checks pass (or you've switched to the fix they point to). *(Page 3)*
6. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Pages 4, 5)*
7. **Write it up.** *(Page 5)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

::: {.qwords}
**New words on this page**

- **Covariance:** How much two measurements move up and down together, in their raw units (correlation is its standardized version).
- **Covariate:** An extra measured variable you account for so the group comparison is fairer, like starting stigma.
- **ANCOVA:** ANOVA plus a covariate: compares groups after adjusting for a variable measured beforehand.
:::

## Page 1: Idea · What ANCOVA does

:::: {.qpage}


::: {.qstep}
**Where we're going.** ANCOVA stands for **analysis of covariance**. A **covariate** is an extra measured variable, taken **before** the program, that is related to the outcome. Here the outcome is stigma after the program, and the covariate is stigma **before** it.

ANCOVA adds a covariate to an ANOVA. It does two jobs:

1. **Reduces noise.** Much of why students differ in stigma **after** the program is simply where they **started**. Taking that out of the error makes the test of the program more precise.
2. **Adjusts for differences at the start.** If one group began a bit higher, ANCOVA compares the groups **as if** they had started at the same level.

Think of it like a race with a staggered start: to judge who ran fastest, you account for where each runner began.

:::

::: {.qstep}


![Stigma before and after the program in each condition, with a best-fit line for each.](figures/ch14-n14_scatter-1.png)



Students who started higher ended higher (both lines rise). The CRMHL line sits **below** the control line all the way along: at **any** starting level, CRMHL students ended lower. The vertical gap between the lines is the **adjusted** program effect.

- **Reading the graph:** each dot is a student (stigma before across, stigma after up). Each line is the best-fit line for one condition.
- **ANCOVA as a GLM** (general linear model, Chapter 13): it's just a regression, stigma after = b~0~ + b~1~ × stigma before + b~2~ × CRMHL.

:::
::: {.qnext}
ANCOVA compares groups after accounting for a covariate. Next: the conditions it needs to give a fair answer.
:::
::::

<details class="check"><summary>What two jobs does a covariate do in ANCOVA?</summary><div>It reduces error (noise) and adjusts the group comparison for differences on the covariate.</div></details>

## Page 2: Steps 2 and 4 · Checking ANCOVA's assumptions

::: {.qwords}
**New words on this page**

- **Homogeneity of regression slopes:** ANCOVA's assumption that the covariate relates to the outcome the same way in every group.
- **Type III sums of squares:** A way of splitting the spread that tests each effect after all the others; the usual choice when groups are unequal in size.
- **Contrast coding:** How R turns a category into numbers for a model; sum-to-zero coding is needed for Type III tests.
:::

:::: {.qpage}
::: {.qstep}
ANCOVA needs the usual ANOVA assumptions (Chapter 11), plus two of its own. Both make sure that "adjusting for the covariate" is a fair thing to do.

**1. Independence of the covariate and the treatment effect.** The groups shouldn't differ on the covariate because of the treatment, and ideally not at all.



```{.r}
t.test(stigma_pre ~ condition, data = ad)
```



```{.output}

	Welch Two Sample t-test

data:  stigma_pre by condition
t = 1.3872, df = 558.49, p-value = 0.1659
alternative hypothesis: true difference in means between group control and group CRMHL is not equal to 0
95 percent confidence interval:
 -0.03541449  0.20568598
sample estimates:
mean in group control   mean in group CRMHL 
             2.921708              2.836572 
```



In the code, an ordinary t-test (Chapter 13) comparing **starting** stigma between the conditions. Before the program, the groups were similar (p-value = .17), as expected from random assignment. ANCOVA is on safe ground. This matters because if groups differ on the covariate for reasons tied to the groups themselves (say, comparing anxious and non-anxious people while "controlling for" depression, which is part of anxiety), ANCOVA can't fix it: it removes part of the very difference you care about.

- **The golden rule:** measure the covariate **before** the treatment.

:::

::: {.qstep}
**2. Homogeneity of regression slopes.** The covariate–outcome line should have the **same slope** in every group (parallel lines, as on the last page). In plain words: the covariate should relate to the outcome **in the same way** in each group. Test it by adding the **interaction** (whether the before–after relationship depends on condition). In the code, `stigma_pre * condition` fits stigma before, condition **and** their interaction; the `options(...)` line sets up R's contrast coding so that **Type III** tests (each effect tested after all the others) work correctly:



```{.r}
options(contrasts = c("contr.sum", "contr.poly"))
car::Anova(lm(stigma_post ~ stigma_pre * condition, data = ad), type = 3)
```



```{.output}
Anova Table (Type III tests)

Response: stigma_post
                      Sum Sq  Df  F value  Pr(>F)    
(Intercept)           42.830   1 128.8620 < 2e-16 ***
stigma_pre            82.808   1 249.1401 < 2e-16 ***
condition              1.071   1   3.2210 0.07324 .  
stigma_pre:condition   0.003   1   0.0105 0.91856    
Residuals            186.130 560                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



The `stigma_pre:condition` interaction is not significant (p-value = .92): the slopes are parallel. This matters because if the slopes differed, the program effect would depend on the starting level, and one adjusted difference couldn't describe it.

:::
::: {.qnext}
Our data meet them. Next: fitting the ANCOVA in R and reading the adjusted means.
:::
::::

<details class="check"><summary>The slope of the covariate differs a lot between groups. What does that mean for ANCOVA?</summary><div>The homogeneity of regression slopes assumption is broken: the group difference depends on the covariate's value, so a single adjusted effect is misleading.</div></details>

## Page 3: Steps 3 and 5 · Fitting and reading the model

::: {.qwords}
**New words on this page**

- **Adjusted mean:** A group's mean after accounting for the covariate, as if all groups had started at the same level.
- **Estimated marginal means:** The group means a model predicts (after any adjustments), which you can then compare; R's emmeans package computes them.
:::

:::: {.qpage}
::: {.qstep}
**Packages:** **car** (`Anova()` with Type III sums of squares), **emmeans** (adjusted means and follow-ups), **ggplot2**.

**General procedure** (the same steps as ANOVA, plus the covariate checks): enter data in long format (one row per person: group, covariate, outcome); explore (means per group, covariate–outcome plot); check independence of covariate and treatment and homogeneity of slopes; fit the model; get adjusted means; follow up; report.
:::

::: {.qstep}
**Fitting an ANCOVA model.** Put the covariate first, then the group factor; use Type III sums of squares with sum-to-zero contrasts. In the code, `lm()` fits the model (outcome ~ covariate + group), and `car::Anova(anc, type = 3)` gives an ANOVA table in which each row is tested after accounting for the other:



```{.r}
anc <- lm(stigma_post ~ stigma_pre + condition, data = ad)
car::Anova(anc, type = 3)
```



```{.output}
Anova Table (Type III tests)

Response: stigma_post
             Sum Sq  Df F value    Pr(>F)    
(Intercept)  43.354   1 130.669 < 2.2e-16 ***
stigma_pre   83.385   1 251.321 < 2.2e-16 ***
condition    19.993   1  60.257 3.967e-14 ***
Residuals   186.133 561                      
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```





- **Interpreting the main model:** condition F(1, 561) = 60.26, p-value < .001. **What this means:** comparing students with the same starting stigma, the groups clearly differ afterwards.
- **Interpreting the covariate:** stigma before, F = 251.32, p-value < .001. Its slope (0.53) means each extra point of starting stigma goes with about 0.5 points more stigma afterwards.

:::

::: {.qstep}
**Adjusted means:** each group's mean stigma **if everyone had started at the average level**. `emmeans()` (estimated marginal means) calculates them from the model:

Think of it like comparing two classes' test scores after giving the class that started further behind credit for where it began.



```{.r}
emmeans(anc, ~ condition)
```



```{.output}
 condition emmean     SE  df lower.CL upper.CL
 control     2.84 0.0344 561     2.77     2.91
 CRMHL       2.46 0.0343 561     2.40     2.53

Confidence level used: 0.95 
```



In the output, `emmean` is the adjusted mean, `SE` its standard error, and `lower.CL`/`upper.CL` its 95% confidence interval. Adjusted means of 2.84 (control) and 2.46 (CRMHL): an adjusted program effect of about −0.38 points.

- **Compared with no covariate:** the simple t-test gives the same direction, but the ANCOVA's standard error is smaller, so the estimate is more **precise**.

:::
::: {.qnext}
The adjusted groups differ. Next: as with ANOVA, finding **which** groups differ: contrasts and post hoc tests.
:::
::::

<details class="check"><summary>What does an adjusted mean in ANCOVA represent?</summary><div>The group's mean outcome if every group had the same (average) score on the covariate.</div></details>

## Page 4: Step 6 · Contrasts and post hoc tests

:::: {.qpage}
::: {.qstep}
With more than two groups, ANCOVA follows up just like ANOVA, but on the **adjusted** means. Our four groups (condition × family background: control or CRMHL, crossed with continuing-gen or first-gen), adjusting for starting stigma. The code is the same as before, with the four-group factor `grp` in place of condition:



```{.r}
anc4 <- lm(stigma_post ~ stigma_pre + grp, data = ad)
car::Anova(anc4, type = 3)
```



```{.output}
Anova Table (Type III tests)

Response: stigma_post
             Sum Sq  Df F value    Pr(>F)    
(Intercept)  43.618   1 131.886 < 2.2e-16 ***
stigma_pre   83.448   1 252.318 < 2.2e-16 ***
grp          21.251   3  21.419 3.817e-13 ***
Residuals   184.875 559                      
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```


:::

::: {.qstep}
**Planned contrasts** (comparisons you chose in advance, Chapter 15): set weights on the group factor before fitting, or ask emmeans for a specific comparison. Here the weights −1, −1, 1, 1 (divided by 2, so the answer is a difference of averages) compare the two CRMHL groups with the two control groups:



```{.r}
contrast(emmeans(anc4, ~ grp), list(CRMHL_vs_control = c(-1, -1, 1, 1) / 2))
```



```{.output}
 contrast         estimate     SE  df t.ratio p.value
 CRMHL_vs_control   -0.367 0.0491 559  -7.472  <.0001
```



Averaging over background, CRMHL students' adjusted stigma is about 0.37 points lower.

:::

::: {.qstep}
**Post hoc tests** (every pair, with a correction for running many tests, Chapter 15) on all pairs of adjusted means. `pairs()` compares every pair, and `adjust = "holm"` applies Holm's correction:



```{.r}
pairs(emmeans(anc4, ~ grp), adjust = "holm")
```



```{.output}
 contrast                                           
 (control, continuing-gen) - (control, first-gen)   
 (control, continuing-gen) - (CRMHL, continuing-gen)
 (control, continuing-gen) - (CRMHL, first-gen)     
 (control, first-gen) - (CRMHL, continuing-gen)     
 (control, first-gen) - (CRMHL, first-gen)          
 (CRMHL, continuing-gen) - (CRMHL, first-gen)       
 estimate     SE  df t.ratio p.value
   0.0774 0.0687 559   1.128  0.2599
   0.3499 0.0736 559   4.755  <.0001
   0.4611 0.0661 559   6.972  <.0001
   0.2724 0.0724 559   3.761  0.0006
   0.3837 0.0649 559   5.909  <.0001
   0.1113 0.0700 559   1.591  0.2246

P value adjustment: holm method for 6 tests 
```



Every CRMHL group differs from every control group; within each condition, first-gen and continuing-gen students don't differ.

:::

::: {.qstep}
**Plots in ANCOVA.** Plot the adjusted means with their confidence intervals:

Each dot is a group's adjusted mean, and each bar its confidence interval:



```{.r}
plot(emmeans(anc4, ~ grp)) + labs(x = "Adjusted mean stigma", y = NULL)
```



![Adjusted mean stigma after the program for the four groups, with 95% confidence intervals.](figures/ch14-n14_plotadj-1.png)


:::


::: {.qnext}
Last page: a robust check, the effect size, and the write-up.
:::
::::

<details class="check"><summary>In ANCOVA, are post hoc tests run on the raw group means or the adjusted means?</summary><div>On the adjusted means.</div></details>

::: {.qtip}
**Tip:** Measure your covariate before the program starts. If it's measured afterwards, the program might have changed it.
:::

## Page 5: Steps 6–7 · Robust ANCOVA, effect sizes and writing it up

::: {.qwords}
**New words on this page**

- **Partial eta squared:** Eta squared for one effect, leaving out the spread explained by the other effects.
:::

:::: {.qpage}
::: {.qstep}
**Some final remarks.** ANCOVA is at its best in **randomized** studies like ours: randomization balances the covariate, and the covariate soaks up noise. In non-randomized comparisons, adjusting for a covariate can't make groups truly comparable (Chapter 25).
:::

::: {.qstep}
**Robust ANCOVA.** (Robust = still trustworthy when assumptions are bent.) If the residuals are non-normal or their spread differs between groups, use robust (HC3) standard errors (a way of calculating the standard errors that doesn't assume equal spreads; `white.adjust = "hc3"` in the code switches it on), or bootstrap the adjusted difference (Chapter 27). (The WRS2 package also offers a trimmed-mean ANCOVA.)



```{.r}
car::Anova(anc, type = 3, white.adjust = "hc3")
```



```{.output .msg}
Coefficient covariances computed by hccm()
```



```{.output}
Analysis of Deviance Table (Type III tests)

Response: stigma_post
             Df       F    Pr(>F)    
(Intercept)   1 155.951 < 2.2e-16 ***
stigma_pre    1 305.440 < 2.2e-16 ***
condition     1  60.448 3.634e-14 ***
Residuals   561                      
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



The program effect stays just as clear with robust standard errors.

:::

::: {.qstep}
**Calculating the effect size.** Partial η² (partial eta squared) for each effect. "Partial" means each effect's share is worked out after setting aside the spread explained by the other effects:

- condition: 0.097. **What this means:** among the spread not explained by starting stigma, the program explains about 10%.
- stigma before: 0.309.
- For the group difference itself, report the adjusted difference and its confidence interval.

:::

::: {.qstep}
**Reporting** (*M*~adj~ means adjusted mean):

> An ANCOVA compared stigma after the program between conditions, adjusting for stigma before the program. The covariate was related to stigma afterwards, *F*(1, 561) = 251.32, *p* < .001, partial η² = .31. There was also a significant effect of condition, *F*(1, 561) = 60.26, *p* < .001, partial η² = .10: adjusting for starting stigma, CRMHL students reported lower stigma (*M*~adj~ = 2.46) than control students (*M*~adj~ = 2.84). Regression slopes were homogeneous across conditions.
:::
::::

<details class="check"><summary>Why is ANCOVA most trustworthy in randomized studies?</summary><div>Randomization makes the groups similar on the covariate, so the covariate only reduces noise rather than having to repair differences between groups.</div></details>

## Page 6: Step 5 · A worked example by hand: adjusted means



:::: {.qpage}
::: {.qstep}
ANCOVA compares groups **as if** they had started at the same level of the covariate. The key numbers are the **adjusted means**. Here's how they're found, using end-of-year stigma (outcome) and start-of-year stigma (covariate):

| | Control | CRMHL |
|---|---|---|
| Mean stigma at the start (covariate, X̄) | 2.922 | 2.837 |
| Mean stigma at the end (outcome, Ȳ) | 2.864 | 2.442 |

The grand mean of the covariate (all 564 students) is 2.879.

**Step 1: the common slope.** Within each group, how much does end-of-year stigma rise for each 1 point of starting stigma? ANCOVA pools the two groups into one **within-groups slope**, b~w~ = **0.528** (the stigma_pre coefficient in `lm(stigma_post ~ condition + stigma_pre)`).

**Step 2: adjust each group's mean** to where it would be if the group had started at the grand mean:

$$\bar{Y}_{adj} = \bar{Y} - b_w(\bar{X}_{group} - \bar{X}_{grand})$$

- Control: 2.864 − 0.528 × (2.922 − 2.879) = **2.841**
- CRMHL: 2.442 − 0.528 × (2.837 − 2.879) = **2.464**

The control group started a little higher, so its mean is adjusted down, and CRMHL's is adjusted up. The adjusted difference is −0.377, compared with a raw difference of −0.422.



```{.r}
fit14 <- lm(stigma_post ~ condition + stigma_pre, data = survey)
emmeans::emmeans(fit14, ~ condition)       # R's adjusted means
```



```{.output}
 condition emmean     SE  df lower.CL upper.CL
 control     2.84 0.0344 561     2.77     2.91
 CRMHL       2.46 0.0343 561     2.40     2.53

Confidence level used: 0.95 
```


:::

::: {.qnote}
**Analogy:** a golf handicap. Players who start out stronger get their scores adjusted, so you can compare how well each played relative to where they started.
:::
::::

## Page 7: Practice problems



**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. A covariate is a \_\_\_\_\_ variable that's related to the outcome and measured before the treatment.</summary><div>continuous (numerical)</div></details>

<details class="check"><summary>b. ANCOVA reduces the \_\_\_\_\_ variance, which makes the group comparison more powerful.</summary><div>error (within-groups)</div></details>

<details class="check"><summary>c. The means ANCOVA compares are called \_\_\_\_\_ means.</summary><div>adjusted (estimated marginal)</div></details>

<details class="check"><summary>d. The homogeneity of regression slopes assumption says \_\_\_\_\_.</summary><div>the covariate–outcome slope is the same in every group (no group × covariate interaction)</div></details>

<details class="check"><summary>e. The covariate should be \_\_\_\_\_ of the treatment.</summary><div>independent (unaffected by it), ideally measured before it</div></details>

**2. Knowledge.** Run an ANCOVA on end-of-year knowledge (`mhl_post`) by condition, with starting knowledge (`mhl_pre`) as the covariate. Report F, p and the adjusted means.

<details class="check"><summary>Answer</summary><div>



`car::Anova(lm(mhl_post ~ condition + mhl_pre, data = survey), type = 3)`: condition *F*(1, 561) = 183.90, *p* < .001. Adjusted means: control 10.12, CRMHL 12.43. CRMHL students know more at the end, even after accounting for what they knew at the start.

</div></details>

**3. Check the slopes.** Test homogeneity of regression slopes for problem 2.

<details class="check"><summary>Answer</summary><div>



Add the interaction: `anova(lm(mhl_post ~ condition * mhl_pre, data = survey))`. The condition × mhl_pre row gives *F* = 0.10, *p* = .753: no evidence the slopes differ, so the ANCOVA is fine.

</div></details>

## Summary

- **ANCOVA** adds a continuous **covariate** to ANOVA. It reduces error and compares **adjusted means**: group means as if everyone had the same covariate score.
- Two special assumptions: the covariate is **independent of the treatment** (measure it before the treatment; randomization helps), and **homogeneity of regression slopes** (test the covariate × group interaction).
- Fit with `lm(outcome ~ covariate + group)` and `car::Anova(type = 3)` with sum-to-zero contrasts; get adjusted means with `emmeans()`.
- Follow up with contrasts or post hoc tests on the adjusted means; use robust standard errors or the bootstrap if assumptions wobble.
- Report F for the covariate and the group, partial η² and the adjusted means. Our data: adjusting for starting stigma, CRMHL students ended clearly lower.

## Page 8: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** After the program, do CRMHL students have lower stigma than control students **who started with the same stigma**?

**Why ANCOVA?** The outcome is a **number**, we're comparing **groups**, and we want to **adjust for a starting score** (a covariate). ANCOVA compares the groups as if everyone had started level. Our hypotheses:

- **H₀:** adjusting for starting stigma, the two groups have the same average stigma afterwards.
- **H₁:** they differ.
- **α = .05.**

:::

::: {.qstep}
### Step 1 · Name your variables

- `stigma_post`: the outcome, stigma after the program (1 to 5).
- `condition`: the groups (control or CRMHL).
- `stigma_pre`: the covariate, stigma **before** the program (1 to 5).

:::

::: {.qstep}
### Step 2 · Look at the data before fitting anything



```{.r}
ad14 <- survey |> select(stigma_post, stigma_pre, condition) |> drop_na()
nrow(ad14)
```



```{.output}
[1] 564
```



```{.r}
ad14 |> group_by(condition) |> summarise(mean_after = mean(stigma_post))
```



```{.output}
# A tibble: 2 × 2
  condition mean_after
  <fct>          <dbl>
1 control         2.86
2 CRMHL           2.44
```



```{.r}
ggplot(ad14, aes(stigma_pre, stigma_post)) + geom_jitter(width = .05, height = .05, alpha = .4) + labs(x = "Stigma before", y = "Stigma after")
```



![](figures/ch14-p14_a-1.png)



**What we see:** 564 students. Before any adjustment, control students average 2.86 afterwards and CRMHL students 2.44.

*Check: was the covariate measured before the program?* Yes, so the program couldn't have changed it. **Passes.**

*Check: does the covariate relate to the outcome in a straight line?* The scatterplot rises in a straight-line pattern (r = .55). **Passes.**

*Check: is the covariate's slope the same in both groups?*



```{.r}
car::Anova(lm(stigma_post ~ stigma_pre * condition, data = ad14), type = 3)
```



```{.output}
Anova Table (Type III tests)

Response: stigma_post
                      Sum Sq  Df  F value  Pr(>F)    
(Intercept)           25.823   1  77.6911 < 2e-16 ***
stigma_pre            38.482   1 115.7804 < 2e-16 ***
condition              1.071   1   3.2210 0.07324 .  
stigma_pre:condition   0.003   1   0.0105 0.91856    
Residuals            186.130 560                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



**Result:** look only at the `stigma_pre:condition` line: p = .92, not significant. The slopes are the same in both groups, so one adjustment fits everyone. **Passes.** (Ignore the other lines in this table; this model exists only for this check.)
:::

::: {.qstep}
### Step 3 · Fit the model



```{.r}
anc14 <- lm(stigma_post ~ stigma_pre + condition, data = ad14)
```


:::

::: {.qstep}
### Step 4 · Check the fitted model



```{.r}
par(mfrow = c(1, 2), mar = c(4, 4, 2.5, 1))
plot(anc14, which = 1:2)
```



![](figures/ch14-p14_d-1.png)



```{.r}
par(mfrow = c(1, 1))
car::leveneTest(residuals(anc14) ~ ad14$condition)
```



```{.output}
Levene's Test for Homogeneity of Variance (center = median)
       Df F value Pr(>F)
group   1  0.5957 0.4406
      562               
```



**Results:** the residuals-vs-fitted line is flat (the diagonal stripes just come from stigma being averaged in quarter-points), the Q-Q points follow the line, and Levene's test on the residuals gives p = .44, so the spread is similar in both groups. All **pass**.
:::

::: {.qstep}
### Step 5 · Read the results



```{.r}
car::Anova(anc14, type = 3)
```



```{.output}
Anova Table (Type III tests)

Response: stigma_post
             Sum Sq  Df F value    Pr(>F)    
(Intercept)  54.216   1 163.404 < 2.2e-16 ***
stigma_pre   83.385   1 251.321 < 2.2e-16 ***
condition    19.993   1  60.257 3.967e-14 ***
Residuals   186.133 561                      
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



```{.r}
emmeans::emmeans(anc14, ~ condition)
```



```{.output}
 condition emmean     SE  df lower.CL upper.CL
 control     2.84 0.0344 561     2.77     2.91
 CRMHL       2.46 0.0343 561     2.40     2.53

Confidence level used: 0.95 
```



**What it says:** the `condition` line gives F(1, 561) = 60.26, p < .001, so we **reject H₀**. The adjusted means, each group's average if everyone had started with the same stigma, are 2.84 for control and 2.46 for CRMHL. CRMHL students ended about 0.38 points lower.
:::

::: {.qstep}
### Step 6 · How big, and what next?



```{.r}
effectsize::eta_squared(car::Anova(anc14, type = 3), partial = TRUE)
```



```{.output}
# Effect Size for ANOVA (Type III)

Parameter  | Eta2 (partial) |       95% CI
------------------------------------------
stigma_pre |           0.31 | [0.26, 1.00]
condition  |           0.10 | [0.06, 1.00]

- One-sided CIs: upper bound fixed at [1.00].
```



Partial η² = .10 for condition: a **medium** effect. With only two groups, no post hoc tests are needed. With three or more, you'd compare the adjusted means with `pairs(emmeans(...))` (Page 4).
:::

::: {.qstep}
### Step 7 · Answer the question in plain words

**Plain answer:** Yes. Comparing students who started with the same stigma, CRMHL students ended the program with noticeably lower stigma than control students.

**Write-up (APA style):**

> Controlling for stigma before the program, condition had a significant effect on stigma afterwards, *F*(1, 561) = 60.26, *p* < .001, partial η² = .10. Adjusted means were lower for CRMHL students (*M* = 2.46) than for control students (*M* = 2.84). The covariate's slope did not differ between conditions, *F*(1, 560) = 0.01, *p* = .92.
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

- *The covariate was measured before the groups were treated:* A covariate the program could change may remove part of the real effect; drop it or rethink the analysis.
- *The covariate relates to the outcome in a straight line:* A curve? Add a squared term or transform the covariate.
- *The covariate's slope is the same in every group:* The slopes differ, so one adjustment doesn't fit all groups. Report the interaction instead (the program's effect depends on the starting score).
- *Residuals roughly normal, with similar spread across groups:* Use robust standard errors (as for regression), or a rank-based alternative.
- *Each student counted once (independence):* Schools: multilevel model (Chapter 28).

:::
::::

::: {.qwrong}
**What could go wrong?** **Adjusting for something the program changed.** If the covariate was measured after the program, adjusting for it can erase part of the very effect you're looking for. Covariates come before the program.
:::

::: {.qnext}
**Next chapter:** Chapter 17 shows how to study two factors at once and how they combine (two-way ANOVA).

[Go to Chapter 17 →](15-two-way-anova.html)
:::
