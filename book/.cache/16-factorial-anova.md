
Does the program work the same for first-generation and continuing-generation students, **and** for boys and girls? Questions like this need **three** factors at once. This chapter extends two-way ANOVA to three-way (and larger) factorial designs, and explains the hardest idea in ANOVA: the **three-way interaction**.

::: {.qnote}
**The whole chapter in one breath:** a three-way ANOVA tests three main effects, three two-way interactions and one three-way interaction. A three-way interaction means a **two-way interaction itself changes** across the levels of the third factor. Follow it up by looking at the two-way pattern within each level of the third factor.
:::

::: {.qprev}
Chapter 16 crossed two factors. Chapter 17 adds a third, and shows how the same logic extends to any number.
:::

::: {.qkey}
| Word | In plain words |
|---|---|
| factorial design | every level of every factor is combined with every level of the others. |
| cell | one combination of factor levels (e.g. CRMHL, first-gen, girl). |
| two-way interaction | one factor's effect depends on a second factor. |
| three-way interaction | a two-way interaction that changes across the levels of a third factor. |
| simple interaction | a two-way interaction within one level of the third factor. |
| higher-order effect | an interaction involving more factors; interpret these first. |
:::

::: {.qproblem}
**Does the program's effect depend on both family background and gender?** We'll fit a 2 × 2 × 2 ANOVA and read every effect.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**This chapter's question:** Does the program's effect on willingness depend on first-generation status and grade **together**?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `first_gen`: whether the student is first-generation (parents did not go to college). *Coded:* TRUE or FALSE
- `grade`: the student's grade. *Coded:* 6, 7 or 8
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition |first_gen | grade| help_intent|
|:----------|:---------|:---------|-----:|-----------:|
|ID001      |control   |TRUE      |     6|           4|
|ID002      |control   |FALSE     |     8|           5|
|ID003      |control   |FALSE     |     8|          NA|
|ID004      |control   |TRUE      |     7|           4|
|ID061      |CRMHL     |TRUE      |     7|           5|
|ID062      |CRMHL     |TRUE      |     8|           5|
|ID063      |CRMHL     |FALSE     |     8|           3|
|ID064      |CRMHL     |FALSE     |     8|           7|


:::

::: {.qroad}
**The steps in this chapter.** Here's the order you'll work in for factorial ANOVA (three or more factors):

1. **Name your variables:** `help_intent` (numeric outcome); `condition` (factor 1); `fg` (factor 2); `gender` (factor 3). *(Page 1)*
2. **Look at the data before fitting anything:** enough students in every combination of all the factors; similar spread in every cell; unequal cells: choose Type III sums of squares, with sum-to-zero contrasts. *(Page 5)*
3. **Fit the model** in R. You need it first, because the next checks are run on the fitted model. *(Page 2)*
4. **Check the fitted model:** roughly normal residuals. *(Page 6)*
5. **Read the results:** only once the checks pass (or you've switched to the fix they point to). *(Pages 2, 3)*
6. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Page 4)*
7. **Write it up.** *(Page 5)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

## Page 1: Idea · From two factors to three

:::: {.qpage}


::: {.qstep}
Our three factors: **condition** (control, CRMHL) × **family background** (continuing-gen, first-gen) × **gender** (boy, girl). That's 2 × 2 × 2 = **8 cells**:

In the code, `table()` counts students in every combination of the three factors, and `ftable()` ("flat table") prints that three-way count as a readable grid.



```{.r}
ftable(table(g3$condition, g3$fg, g3$gender))
```



```{.output}
                        boy girl
                                
control continuing-gen   62   67
        first-gen        60   76
CRMHL   continuing-gen   49   53
        first-gen        79   71
```



Every cell has around 50 to 80 students: enough for a stable analysis.

- **A note on gender:** 22 students identify as nonbinary. That's too few to fill four cells of their own, so this example uses boys and girls only. In a real study you'd report that choice, and look for other ways to include everyone (for example, a larger sample).

:::

::: {.qstep}
**What a three-way ANOVA tests.** Seven effects:

- **3 main effects:** condition; background; gender.
- **3 two-way interactions:** condition × background; condition × gender; background × gender.
- **1 three-way interaction:** condition × background × gender.

Every effect from Chapter 16, plus new ones. A **three-way interaction** means that a two-way interaction itself changes across the third factor; for example, the program might help first-gen girls much more than it helps first-gen boys, while making no such difference for continuing-gen students. With four factors there'd be 15 effects, which is why designs beyond three factors get very hard to interpret.

:::

::: {.qnote}
Think of it like a recipe where the oven temperature matters more for some cake sizes, but only with certain flours: once the three ingredients interact, you can't talk about any one of them alone.

The rule of thumb: interpret from the **top down**. Start with the highest-order interaction; if it's significant, the effects below it can't be read on their own.
:::
::: {.qnext}
Three factors mean seven effects to test. Next: fitting the three-way ANOVA in R.
:::
::::

<details class="check"><summary>A 3 × 2 × 2 design has how many cells?</summary><div>12.</div></details>

## Page 2: Steps 3 and 5 · Fitting a three-way ANOVA in R

:::: {.qpage}
::: {.qstep}
The cells hold different numbers of students, so we use **Type III** sums of squares with **sum-to-zero contrasts** (Chapter 16 explains why).

In the code, the `options()` line sets up the sum-to-zero coding. `condition * fg * gender` fits all three factors **and** every interaction between them (all seven effects). `car::Anova(fit3, type = 3)` prints the table; each row is one effect, with its F value and p-value.



```{.r}
options(contrasts = c("contr.sum", "contr.poly"))
fit3 <- lm(help_intent ~ condition * fg * gender, data = g3)
car::Anova(fit3, type = 3)
```



```{.output}
Anova Table (Type III tests)

Response: help_intent
                     Sum Sq  Df   F value    Pr(>F)    
(Intercept)         11427.9   1 7231.3364 < 2.2e-16 ***
condition              45.2   1   28.5820 1.358e-07 ***
fg                      6.1   1    3.8309   0.05086 .  
gender                  1.2   1    0.7645   0.38234    
condition:fg            1.6   1    1.0118   0.31496    
condition:gender        0.4   1    0.2280   0.63320    
fg:gender               0.6   1    0.3983   0.52828    
condition:fg:gender     5.0   1    3.1636   0.07589 .  
Residuals             804.4 509                        
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```




:::

::: {.qstep}
Reading the table **from the bottom up** (highest-order interaction first):

- **Three-way interaction:** F(1, 509) = 3.16, p-value = .076. **What this means:** not significant, though close. The data hint that the condition × background pattern might differ between boys and girls, but that could easily be luck.
- **Two-way interactions:** all p-values above .30. **What this means:** no evidence that any pair of factors combine.
- **Main effects:** condition is clearly significant (p-value < .001); background is borderline (p-value = .051); gender doesn't matter (p-value = .38).
- **Overall:** the program raises willingness, and there's no solid evidence that its effect depends on background or gender.

:::
::: {.qnext}
Next: what a three-way interaction would look like, if we had one.
:::
::::

<details class="check"><summary>Why should you look at the three-way interaction before the main effects?</summary><div>If it's significant, the main effects and two-way interactions change depending on the other factors, so they can't be interpreted on their own.</div></details>

## Page 3: Step 5 · What a three-way interaction looks like

:::: {.qpage}
::: {.qstep}
A three-way interaction means the **two-way interaction graph looks different** in each level of the third factor. Draw condition × background separately for boys and girls. `facet_wrap(~gender)` makes one panel per gender:



```{.r}
ggplot(g3, aes(condition, help_intent, colour = fg, group = fg)) +
  stat_summary(fun = mean, geom = "line", linewidth = 1.2) +
  stat_summary(fun = mean, geom = "point", size = 2.5) +
  facet_wrap(~gender) + scale_colour_manual(values = c(blue, orange)) +
  labs(x = NULL, y = "Mean willingness", colour = NULL) + theme(legend.position = "bottom")
```



![Condition by family background, drawn separately for boys and girls.](figures/ch16-n15_plot-1.png)


:::

::: {.qstep}

- **Boys:** the program line is much steeper for continuing-gen students than for first-gen students.
- **Girls:** the reverse: slightly steeper for first-gen students.

The condition × background interaction **flips** between boys and girls. That's the shape of a three-way interaction. Think of it like clouds that look like animals. With 8 cell means, the eye always finds some pattern; the test tells us whether it's more than chance. Be careful, though: the test said p-value = .076, so this pattern isn't reliable. With 8 cell means, some patterns appear by chance. Don't build a story on it without a new study to confirm it.

:::
::: {.qnext}
A three-way interaction is an interaction that changes across a third factor. Next: how to unpack one.
:::
::::

<details class="check"><summary>The A × B interaction plot looks the same for every level of C. Is there a three-way interaction?</summary><div>No. A three-way interaction means the A × B pattern changes across levels of C.</div></details>

::: {.qtip}
**Tip:** With three factors, interpret from the top down: start with the three-way interaction, and only read lower effects on their own if the higher ones aren't significant.
:::

## Page 4: Step 6 · Following up: simple interactions

::: {.qwords}
**New words on this page**

- **Multiple comparisons:** Running many tests at once, which raises the chance that at least one is a false alarm.
:::

:::: {.qpage}
::: {.qstep}
If a three-way interaction **were** significant, you'd follow it up in two steps:

1. **Simple interactions:** test the two-way interaction (condition × background) **within each gender**.
2. **Simple effects:** within each of those, test the program effect in each background.

In the code, `joint_tests(fit3b, by = "gender")` re-tests the model's effects separately for boys and for girls (step 1). `pairs(emmeans(fit3b, ~ condition | fg * gender))` compares control with CRMHL within each background–gender combination (step 2); the `|` means "separately for each."

Think of it like zooming in on a map in stages: first to the country (gender), then to the city (background) inside it.



```{.r}
library(emmeans)
fit3b <- lm(help_intent ~ condition * fg * gender, data = g3)
joint_tests(fit3b, by = "gender")                      # step 1
```



```{.output}
gender = boy:
 model term   df1 df2 F.ratio p.value
 condition      1 509  11.418  0.0008
 fg             1 509   0.847  0.3578
 condition:fg   1 509   3.735  0.0538

gender = girl:
 model term   df1 df2 F.ratio p.value
 condition      1 509  17.628  <.0001
 fg             1 509   3.482  0.0626
 condition:fg   1 509   0.310  0.5777
```



```{.r}
pairs(emmeans(fit3b, ~ condition | fg * gender))       # step 2
```



```{.output}
fg = continuing-gen, gender = boy:
 contrast        estimate    SE  df t.ratio p.value
 control - CRMHL   -0.857 0.240 509  -3.566  0.0004

fg = first-gen, gender = boy:
 contrast        estimate    SE  df t.ratio p.value
 control - CRMHL   -0.233 0.215 509  -1.084  0.2789

fg = continuing-gen, gender = girl:
 contrast        estimate    SE  df t.ratio p.value
 control - CRMHL   -0.565 0.231 509  -2.447  0.0147

fg = first-gen, gender = girl:
 contrast        estimate    SE  df t.ratio p.value
 control - CRMHL   -0.739 0.207 509  -3.559  0.0004
```


:::

::: {.qstep}

- **Step 1, what this means:** within each gender, the condition × background test shows whether the program's effect depends on background for that gender.
- **Step 2, what this means:** the program effect in each of the four background–gender groups. It's largest for continuing-gen boys and first-gen girls, smallest for first-gen boys.

Be careful, though: these are 4 extra tests, so adjust for multiple comparisons (Chapter 14), and remember the overall three-way interaction wasn't significant: treat this as exploration, not proof.

:::
::: {.qnext}
Last page: effect sizes, how many people a three-factor study needs, and the write-up.
:::
::::

<details class="check"><summary>What is a "simple interaction"?</summary><div>A two-way interaction tested within one level of a third factor.</div></details>

## Page 5: Steps 6–7 · Effect sizes, sample size and writing it up

:::: {.qpage}
::: {.qstep}
**Effect sizes.** Partial η² for each effect:

In the code, it takes the sums of squares from the ANOVA table (`ss3`), the residual SS (the last one), and computes each effect's SS ÷ (its SS + residual SS). `setNames()` labels each number with its effect.



```{.r}
ss3 <- an3[["Sum Sq"]]; res <- ss3[length(ss3)]
round(setNames(ss3[2:8] / (ss3[2:8] + res), rownames(an3)[2:8]), 3)
```



```{.output}
          condition                  fg 
              0.053               0.007 
             gender        condition:fg 
              0.001               0.002 
   condition:gender           fg:gender 
              0.000               0.001 
condition:fg:gender 
              0.006 
```



Only condition explains a noticeable share (0.053); every interaction explains under 1%.

:::

::: {.qstep}
**Sample size.** Each factor you add multiplies the number of cells, and interactions need far more data than main effects to detect. A rough rule: to detect an interaction as reliably as a main effect of the same size, you need several times as many people. Think of it like hearing a quiet conversation in a noisy room: an interaction is usually a "quieter" signal than a main effect, so you need more data (a quieter room) to hear it. This matters because a non-significant interaction in a small study is weak evidence that there's no interaction.

:::

::: {.qstep}
**Reporting:**

> A 2 (condition) × 2 (family background) × 2 (gender) between-subjects ANOVA on willingness to seek help showed a main effect of condition, *F*(1, 509) = 28.58, *p* < .001, partial η² = .05. No two-way interaction was significant (all *p*s > .30), and the three-way interaction did not reach significance, *F*(1, 509) = 3.16, *p* = .076.
:::
::::

<details class="check"><summary>Why are designs with four or more factors rarely used?</summary><div>They have many interactions (15 effects with four factors) that are hard to interpret, and they need very large samples.</div></details>

## Summary

- A **factorial ANOVA** crosses three or more factors. A 2 × 2 × 2 design has 8 cells and 7 effects: 3 main effects, 3 two-way interactions and 1 three-way interaction.
- With unequal cells, use **Type III** sums of squares with **sum-to-zero contrasts**.
- Interpret **from the top down**: a significant higher-order interaction means lower effects can't be read alone.
- A **three-way interaction** means a two-way interaction changes across the levels of the third factor. Follow it up with **simple interactions**, then **simple effects**, adjusting for the extra tests.
- Interactions need much larger samples than main effects. Our data: a clear program effect, with no reliable dependence on background or gender.

## Page 6: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** Does the program's effect on willingness depend on first-generation status and grade **together**?

**Why a factorial (three-way) ANOVA?** The outcome is a **number**, and we have **three grouping variables**. A three-way interaction asks whether the way two factors combine changes with the third. Our hypotheses:

- **Three-way interaction. H₀:** the condition × generation pattern is the same in every grade. **H₁:** it differs.
- **Two-way interactions and main effects:** the same logic, one level down.
- **α = .05.**

:::

::: {.qstep}
### Step 1 · Name your variables

- `help_intent`: the outcome (1 to 7).
- `condition`: factor 1 (control or CRMHL).
- `fg`: factor 2 (continuing- or first-generation).
- `grade`: factor 3 (6, 7 or 8), treated as a category.

:::

::: {.qstep}
### Step 2 · Look at the data before fitting anything



```{.r}
survey$fg <- factor(ifelse(survey$first_gen, "first-gen", "continuing-gen"), levels = c("continuing-gen", "first-gen"))
survey$gradef <- factor(survey$grade)
ftable(table(survey$condition, survey$fg, survey$gradef))
```



```{.output}
                         6  7  8
                                
control continuing-gen  41 63 48
        first-gen       52 45 51
CRMHL   continuing-gen  32 41 47
        first-gen       52 56 72
```



**What we see:** 2 × 2 × 3 = 12 cells, each with 32 to 72 students. That's enough to estimate a three-way interaction. **Passes.**

**A decision worth knowing about.** We first thought about using gender as the third factor. But some combinations would contain only 4 nonbinary students: far too few to estimate an interaction reliably. Dropping those students to make the analysis work wouldn't be fair to them, so we asked about grade instead. This is the cell-size check doing its job **before** any model is fitted.

*Check: similar spread in every cell?*



```{.r}
car::leveneTest(help_intent ~ condition * fg * gradef, data = survey)
```



```{.output}
Levene's Test for Homogeneity of Variance (center = median)
       Df F value Pr(>F)
group  11  0.5134 0.8947
      523               
```



**Result:** p = .89. **Passes.**

*Check: unequal cells, so choose Type III with sum-to-zero contrasts.* We set that up **before** fitting:



```{.r}
options(contrasts = c("contr.sum", "contr.poly"))
```


:::

::: {.qstep}
### Step 3 · Fit the model



```{.r}
fit16 <- lm(help_intent ~ condition * fg * gradef, data = survey)
```


:::

::: {.qstep}
### Step 4 · Check the fitted model



```{.r}
par(mfrow = c(1, 2), mar = c(4, 4, 2.5, 1))
plot(fit16, which = 1:2)
```



![](figures/ch16-p16_e-1.png)



```{.r}
par(mfrow = c(1, 1))
```



**Results:** the 12 columns of residuals have similar spreads, and the Q-Q points follow the line. **Passes.**
:::

::: {.qstep}
### Step 5 · Read the results (from the top down)



```{.r}
car::Anova(fit16, type = 3)
```



```{.output}
Anova Table (Type III tests)

Response: help_intent
                     Sum Sq  Df   F value    Pr(>F)    
(Intercept)         11570.1   1 7326.1673 < 2.2e-16 ***
condition              41.3   1   26.1218 4.502e-07 ***
fg                      5.7   1    3.5959   0.05847 .  
gradef                  2.7   2    0.8668   0.42091    
condition:fg            0.5   1    0.3115   0.57698    
condition:gradef        9.2   2    2.9032   0.05573 .  
fg:gradef               4.1   2    1.3112   0.27039    
condition:fg:gradef     0.7   2    0.2066   0.81339    
Residuals             826.0 523                        
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



**What it says**, starting with the highest-order interaction:

- `condition:fg:gradef`: F(2, 523) = 0.21, p = .81. **No three-way interaction.**
- The two-way interactions are not significant either (condition × grade comes closest, p = .056).
- `condition`: F(1, 523) = 26.12, p < .001. CRMHL students are more willing to seek help.
- `fg` (p = .06) and `gradef` (p = .42): not significant.

:::

::: {.qstep}
### Step 6 · How big, and what next?



```{.r}
effectsize::eta_squared(car::Anova(fit16, type = 3), partial = TRUE)
```



```{.output}
# Effect Size for ANOVA (Type III)

Parameter           | Eta2 (partial) |       95% CI
---------------------------------------------------
condition           |           0.05 | [0.02, 1.00]
fg                  |       6.83e-03 | [0.00, 1.00]
gradef              |       3.30e-03 | [0.00, 1.00]
condition:fg        |       5.95e-04 | [0.00, 1.00]
condition:gradef    |           0.01 | [0.00, 1.00]
fg:gradef           |       4.99e-03 | [0.00, 1.00]
condition:fg:gradef |       7.90e-04 | [0.00, 1.00]

- One-sided CIs: upper bound fixed at [1.00].
```



```{.r}
options(contrasts = c("contr.treatment", "contr.poly"))   # back to R's default
```



Partial η² = .05 for condition, and around .01 or less for everything else. With no significant interactions, there's nothing to break down with simple effects (Page 4). The condition × grade result (p = .056) is close enough to mention as worth checking in future data, but not to interpret as a finding.
:::

::: {.qstep}
### Step 7 · Answer the question in plain words

**Plain answer:** No. The program's effect didn't depend on generation status, grade, or the two together; it helped about equally across all 12 groups.

**Write-up (APA style):**

> A 2 (condition) × 2 (generation status) × 3 (grade) ANOVA with Type III sums of squares showed a main effect of condition, *F*(1, 523) = 26.12, *p* < .001, partial η² = .05. The three-way interaction was not significant, *F*(2, 523) = 0.21, *p* = .81, nor were any two-way interactions (all *p*s > .05).
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

- *Enough students in every combination of all the factors:* Combine small groups, or drop a factor: each factor multiplies the number of cells.
- *Roughly normal residuals:* Robust methods, or simplify the model.
- *Similar spread in every cell:* Use HC3 robust standard errors in `car::Anova()`.
- *Unequal cells: choose Type III sums of squares, with sum-to-zero contrasts:* Without this setting, Type III results can be wrong.

:::
::::

::: {.qwrong}
**What could go wrong?** **Seeing faces in clouds.** With 8 cell means, your eye will always spot some pattern. Trust the test, and treat surprising patterns as ideas to check in new data, not discoveries.
:::

::: {.qnext}
**Next chapter:** Chapter 18 shows how to analyze the same people measured several times (repeated-measures ANOVA).

[Go to Chapter 18 →](17-repeated-measures-anova.html)
:::
