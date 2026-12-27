
The program might change **several** outcomes at once: stigma, mental health knowledge and willingness to seek help. Testing each separately piles up false alarms and ignores how the outcomes relate. **MANOVA** (multivariate analysis of variance) tests group differences on **several outcomes together**.

::: {.qnote}
**The whole chapter in one breath:** MANOVA asks whether groups differ on a **combination** of outcomes. It compares the between-group and within-group spread of all outcomes at once (as matrices), summarized by **Pillai's trace** and its cousins. If it's significant, follow up with separate ANOVAs or, better, **discriminant analysis**, which shows which combination of outcomes separates the groups.
:::

::: {.qprev}
Chapters 14–21 compared groups on one outcome at a time. Chapter 22 compares them on several outcomes together.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| MANOVA | ANOVA with two or more outcomes analyzed together. |
| dependent variables (DVs) | the outcomes; in MANOVA there are several. |
| matrix | a table of numbers treated as one object. |
| SSCP matrix | sums of squares (diagonal) and cross-products (off-diagonal) for all outcomes. |
| H and E | the SSCP matrices for the model (between groups) and the error (within groups). |
| Pillai's trace | the most robust MANOVA test statistic. |
| discriminant analysis | finds the combination of outcomes that best separates the groups. |
:::

::: {.qproblem}
**Do the four condition × background groups differ on stigma, knowledge and willingness taken together?** We'll test it with MANOVA and find which combination of outcomes separates them.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** Do CRMHL and control students differ on stigma, knowledge and willingness to seek help **considered together**?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)
- `mhl_post`: mental health literacy: a knowledge quiz score, after the program. *Coded:* 0 to 20
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition | stigma_post| mhl_post| help_intent|
|:----------|:---------|-----------:|--------:|-----------:|
|ID001      |control   |        2.75|        7|           4|
|ID002      |control   |        4.00|        9|           5|
|ID003      |control   |          NA|       NA|          NA|
|ID004      |control   |        2.00|       13|           4|
|ID061      |CRMHL     |        2.25|       10|           5|
|ID062      |CRMHL     |        1.50|       12|           5|
|ID063      |CRMHL     |        3.00|       10|           3|
|ID064      |CRMHL     |        2.25|       13|           7|


:::

::: {.qroad}
**The steps in this chapter.** Here's the order you'll work in for MANOVA:

1. **Name your variables:** stigma_post, mhl_post, help_intent (three numeric outcomes); `condition` (groups). *(Page 1)*
2. **Look at the data before fitting anything:** outcomes are related, but not nearly identical; more students than outcomes in every group; multivariate normality and no multivariate outliers; equal covariance matrices across groups. *(Page 3)*
3. **Run the test** in R, then **read the results**. *(Page 4)*
4. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Page 5)*
5. **Write it up.** *(Page 8)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

::: {.qwords}
**New words on this page**

- **MANOVA:** Multivariate ANOVA: compares groups on several outcomes at once.
:::

## Page 1: Step 1 · When to use MANOVA

:::: {.qpage}


::: {.qstep}
**Where we're going.** Every test so far had **one** outcome. But the program might change several things at once: stigma, mental health knowledge and willingness to seek help. **MANOVA** (multivariate analysis of variance; "multivariate" = several outcome variables) compares groups on all of them **together**.

Think of it like judging a decathlete. You could compare athletes event by event, but some athletes are good all-rounders: no single event stands out, yet together they add up. MANOVA looks at the whole set at once.

**When to use MANOVA:** when you have **several outcomes** that are conceptually related, and a theory about how groups differ on them.

- **Why not separate ANOVAs?** Three ANOVAs at .05 give a much higher chance of at least one false alarm, and they ignore how the outcomes go together. MANOVA can detect a difference that lies in the **combination** of outcomes even when no single outcome shows it clearly.

:::

::: {.qstep}
**Similarities to ANOVA:** groups are compared; between-group spread is compared with within-group spread. **Differences:** the "spread" is now a set of **matrices**, because it includes how the outcomes **co-vary**:

In the code, `Y` holds the three outcomes as columns; `cor(Y)` shows how they correlate with each other.



```{.r}
round(cor(Y), 2)
```



```{.output}
            stigma_post mhl_post help_intent
stigma_post        1.00    -0.08       -0.44
mhl_post          -0.08     1.00        0.43
help_intent       -0.44     0.43        1.00
```



Stigma, knowledge and willingness are moderately related (for example, stigma and willingness at −0.44). MANOVA uses those relationships.

:::

::: {.qstep}
**Words of warning:**

- Choose outcomes from **theory**; don't throw in everything you measured.
- Outcomes that are very highly correlated (above about .9) add nothing new; outcomes that are unrelated are better analyzed separately.
- A significant MANOVA says the groups differ somehow; you still need follow-ups to say **how**.

:::
::: {.qnext}
MANOVA tests several outcomes together. Next: how it does that, under the hood.
:::
::::

<details class="check"><summary>Why run one MANOVA instead of three separate ANOVAs on three related outcomes?</summary><div>It controls the overall false-alarm rate and uses the relationships between outcomes, so it can detect differences in their combination.</div></details>

## Page 2: Idea · How MANOVA works

::: {.qwords}
**New words on this page**

- **Eigenvalue:** How much of the items' shared variation a factor explains; used to decide how many factors to keep.
- **Variate:** A weighted combination of several variables, like a recipe that mixes outcomes into one score.
:::

:::: {.qpage}
::: {.qstep}
**A page you can skim.** This page shows what MANOVA does under the hood. You don't need the math to run or report a MANOVA (R does all of it), so focus on the "What this means" lines and the analogies.

**Introduction to matrices.** A **matrix** is a grid of numbers handled as one object, like a small spreadsheet. A correlation matrix is one example. MANOVA uses **SSCP matrices** (sums of squares and cross-products):

- the **diagonal** holds each outcome's sum of squares (its spread), exactly as in ANOVA;
- the **off-diagonal** cells hold cross-products: how two outcomes vary **together**.

:::

::: {.qstep}
**Some important matrices.** Fit the MANOVA and look at its two key matrices:



```{.r}
mv <- manova(Y ~ grp, data = md)
round(summary(mv)$SS$grp, 1)        # H: the model (between-group) SSCP
```



```{.output}
            stigma_post mhl_post help_intent
stigma_post        22.8   -127.6       -34.4
mhl_post         -127.6    738.1       197.0
help_intent       -34.4    197.0        52.7
```



```{.r}
round(summary(mv)$SS$Residuals, 0)  # E: the error (within-group) SSCP
```



```{.output}
            stigma_post mhl_post help_intent
stigma_post         250       21        -182
mhl_post             21     6339         891
help_intent        -182      891         842
```



- **H** (hypothesis) is the between-group version of SS~M~; **E** (error) is the within-group version of SS~R~.

Just as F compares the spread explained by the groups (SS~M~) with the leftover spread (SS~R~), MANOVA compares H with E. Same signal ÷ noise idea, just with several outcomes at once.

:::

::: {.qstep}
**The principle of the MANOVA test statistic.** You can't divide one matrix by another, so MANOVA uses the matrix equivalent: **HE^−1^**. Its **eigenvalues** summarize how big the group differences are along each underlying dimension (a **variate**: a weighted combination of the outcomes).

Think of it like looking at a crowd from different angles. From one angle the two groups stand clearly apart; from another they're all mixed together. Each eigenvalue says how far apart the groups look from one angle (one variate). A big eigenvalue = an angle where the groups separate well.



```{.r}
Re(eigen(solve(summary(mv)$SS$Residuals) %*% summary(mv)$SS$grp)$values)
```



```{.output}
[1] 2.096650e-01 1.850250e-03 5.393078e-07
```



One large eigenvalue (0.210) and two near zero: the groups differ along essentially **one** combination of the outcomes.

- **Calculating MANOVA by hand** means building H and E from each person's deviations, exactly as above; R does the arithmetic.

:::
::: {.qnext}
Next: the practical side: its assumptions, and which of its four test statistics to report.
:::
::::

<details class="check"><summary>What does the off-diagonal of an SSCP matrix capture?</summary><div>How pairs of outcomes vary together (their cross-products), which ANOVA ignores.</div></details>

## Page 3: Step 2 · Assumptions, and choosing a test statistic

::: {.qwords}
**New words on this page**

- **MANOVA test statistics:** Four ways (Pillai's trace, Wilks' lambda, Hotelling's trace, Roy's root) of summarizing group differences across several outcomes. Pillai's is the most robust.
- **Discriminant analysis:** Finds the combination of outcomes that best separates the groups; a common follow-up to MANOVA.
:::

:::: {.qpage}
::: {.qstep}
**Assumptions and how to check them:**

- **Independence** and **random sampling**, as always.
- **Multivariate normality:** the outcomes together are normal within each group (each outcome roughly bell-shaped, and their combinations too). Check each outcome's Q-Q plot per group (Chapter 11); with large samples MANOVA is fairly robust.
- **Homogeneity of covariance matrices:** each group has similar variances **and** correlations. (This is the several-outcome version of "equal spreads" from Chapter 11. A **covariance matrix** is a grid holding each outcome's spread and how each pair of outcomes moves together.) **Box's M test** checks it:



```{.r}
rstatix::box_m(md[, c("stigma_post", "mhl_post", "help_intent")], md$grp)
```



```{.output}
# A tibble: 1 × 4
  statistic p.value parameter method                      
      <dbl>   <dbl>     <dbl> <chr>                       
1      13.0   0.791        18 Box's M-test for Homogeneit…
```



P-value = 0.79: no evidence the covariance matrices differ. (Box's M is very sensitive in big samples, so many use p < .001 as the warning level.)

:::

::: {.qstep}
**Choosing a test statistic.** With one outcome, ANOVA gives one F. With several outcomes, there's more than one sensible way to sum up "how different are the groups," so R offers four, all built from the eigenvalues (last page). The code runs the MANOVA summary with each and keeps the statistic and its approximate F:



```{.r}
sapply(c("Pillai", "Wilks", "Hotelling-Lawley", "Roy"), function(t) round(summary(mv, test = t)$stats[1, 2:3], 3))
```



```{.output}
         Pillai  Wilks Hotelling-Lawley    Roy
Pillai    0.175  0.825            0.212  0.210
approx F 10.976 11.756           12.401 37.111
```



- **Pillai's trace:** the most **robust**, especially with unequal groups or wobbly assumptions. A good default.
- **Wilks's lambda:** the classic; the share of variance **not** explained (smaller = bigger effect).
- **Hotelling's trace** and **Roy's largest root:** Roy's is most powerful when the groups differ along a **single** dimension (as here), but least robust.

All four agree here: the groups differ (p-value < .001).

:::

::: {.qstep}
**Follow-up analysis.** Two options after a significant MANOVA:

1. **Separate ANOVAs** on each outcome (with a correction): simple, but ignores how outcomes combine.
2. **Discriminant analysis:** finds the combination of outcomes that separates the groups. Usually more informative (page after next).
:::
::: {.qnext}
Next: running MANOVA in R.
:::
::::

<details class="check"><summary>Which MANOVA statistic is the most robust when assumptions are shaky?</summary><div>Pillai's trace.</div></details>

## Page 4: Step 3 · MANOVA in R

::: {.qwords}
**New words on this page**

- **Bonferroni correction:** A strict fix for many tests: divide .05 by the number of tests (or multiply each p-value by it).
:::

:::: {.qpage}
::: {.qstep}
**Packages:** base R's `manova()`, **MASS** for discriminant analysis (`lda()`), **rstatix** for Box's M. **General procedure:** enter data (one row per person, one column per outcome, one group column) → explore → check assumptions → fit with `manova(cbind(y1, y2, y3) ~ group)` → choose a test statistic → follow up → report.
:::

::: {.qstep}
**Exploring the data:** means of each outcome per group. `across()` applies the same summary (the mean) to all three outcomes at once:



```{.r}
md |> group_by(grp) |> summarise(across(c(stigma_post, mhl_post, help_intent), mean))
```



```{.output}
# A tibble: 4 × 4
  grp                     stigma_post mhl_post help_intent
  <fct>                         <dbl>    <dbl>       <dbl>
1 control, continuing-gen        2.91     9.53        4.33
2 control, first-gen             2.79    10.6         4.6 
3 CRMHL, continuing-gen          2.45    12.0         5   
4 CRMHL, first-gen               2.44    12.5         5.11
```



CRMHL groups have lower stigma, more knowledge and more willingness than control groups.

:::

::: {.qstep}
**The MANOVA model.** `manova(cbind(...) ~ grp, ...)` fits all three outcomes against the four groups; `summary(mv, test = "Pillai")` reports Pillai's trace:



```{.r}
mv <- manova(cbind(stigma_post, mhl_post, help_intent) ~ grp, data = md)
summary(mv, test = "Pillai")
```



```{.output}
           Df  Pillai approx F num Df den Df    Pr(>F)
grp         3 0.17517   10.976      9   1593 < 2.2e-16
Residuals 531                                         
             
grp       ***
Residuals    
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



In the output, `Pillai` is the test statistic (from 0 to the number of outcomes; bigger = more separation), `approx F` turns it into an F-test value, `num Df` and `den Df` are its degrees of freedom, and `Pr(>F)` is the p-value. Pillai's trace V = 0.175, F(9, 1593) = 10.98, p-value < .001: the groups differ on the combination of outcomes.

- **Setting contrasts:** as in ANOVA, set contrasts on `grp` before fitting to test planned comparisons across all outcomes at once.

:::

::: {.qstep}
**Follow-up: univariate tests** ("univariate" = one outcome at a time), one ANOVA per outcome. `summary.aov(mv)` prints them all:



```{.r}
summary.aov(mv)
```



```{.output}
 Response stigma_post :
             Df  Sum Sq Mean Sq F value    Pr(>F)    
grp           3  22.846  7.6152  16.187 4.415e-10 ***
Residuals   531 249.804  0.4704                      
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

 Response mhl_post :
             Df Sum Sq Mean Sq F value    Pr(>F)    
grp           3  738.1 246.018  20.607 1.209e-12 ***
Residuals   531 6339.4  11.939                      
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

 Response help_intent :
             Df Sum Sq Mean Sq F value    Pr(>F)    
grp           3  52.75 17.5827  11.087 4.544e-07 ***
Residuals   531 842.10  1.5859                      
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



Each outcome differs across groups on its own too. Apply a correction (for example Bonferroni: .05 ÷ 3) when judging these.

:::
::: {.qnext}
The groups differ on the outcomes together. Last page: discriminant analysis shows **how**.
:::
::::

<details class="check"><summary>How do you tell manova() that there are three outcomes?</summary><div>Combine them on the left of the formula with <code>cbind(y1, y2, y3)</code>.</div></details>

::: {.qtip}
**Tip:** Report Pillai's trace by default. It's the MANOVA statistic that holds up best when assumptions wobble.
:::

## Page 5: Step 4 · Following up with discriminant analysis

:::: {.qpage}
::: {.qstep}
**Discriminant analysis** ("discriminate" = tell apart) flips the question: which **weighted combination** of the outcomes best separates the groups? Each combination is a **discriminant function**.

Think of it like a recipe for a single "separation score": take this much stigma, minus that much knowledge, plus a pinch of willingness. The recipe is chosen to push the groups' scores as far apart as possible.

In the code, `MASS::lda()` runs linear discriminant analysis, predicting group from the three outcomes. `da$scaling` shows each function's recipe (the weight on each outcome). `da$svd^2 / sum(da$svd^2)` is the share of the total separation each function provides.



```{.r}
da <- MASS::lda(grp ~ stigma_post + mhl_post + help_intent, data = md)
round(da$scaling, 3)                  # weights for each function
```



```{.output}
               LD1    LD2    LD3
stigma_post -0.985 -1.225  0.398
mhl_post     0.220 -0.150 -0.178
help_intent -0.011 -0.244  0.925
```



```{.r}
round(da$svd^2 / sum(da$svd^2), 3)    # share of separation per function
```



```{.output}
[1] 0.991 0.009 0.000
```


:::

::: {.qstep}

The first function does almost all the work (99% of the separation). Its biggest weights are on **stigma** (positive) and **knowledge** (negative): it's essentially a "high stigma, low knowledge" dimension, with control groups at the high end. This helps because instead of three separate results, you learn that the groups differ mainly along **one combined dimension**.



![Scores on the first discriminant function for the four groups.](figures/ch21-n21_ldplot-1.png)


:::

::: {.qstep}
**Robust MANOVA.** If assumptions are badly broken, Pillai's trace is the safest standard statistic; robust alternatives include rank-based and bootstrap MANOVA (for example in the WRS2 or MANOVA.RM packages).

**Univariate ANOVA or discriminant analysis?** Use univariate ANOVAs when each outcome matters on its own; use discriminant analysis when the question is about the **combination**.
:::

::: {.qstep}
**Reporting MANOVA and discriminant analysis:**

> A one-way MANOVA showed that the four groups differed on stigma, knowledge and willingness taken together, Pillai's *V* = .18, *F*(9, 1593) = 10.98, *p* < .001. A follow-up discriminant analysis revealed one meaningful function, accounting for 99% of the between-group variance, which was defined mainly by higher stigma and lower knowledge and separated control from CRMHL students.
:::
::::

<details class="check"><summary>A discriminant function has large weights on stigma (+) and knowledge (−). How would you describe a group with high scores on it?</summary><div>A group with relatively high stigma and low knowledge.</div></details>

## Page 6: Step 3 · A worked example by hand: Wilks's lambda



:::: {.qpage}
::: {.qstep}
MANOVA compares groups on **several outcomes at once**. With two outcomes, the "sums of squares" become 2 × 2 **matrices** (sums of squares and cross-products, SSCP): the diagonal holds each outcome's sum of squares, and the off-diagonal holds how the two outcomes vary **together**.

::: {.qstudy}
**Five control and five CRMHL students**, measured on stigma and knowledge at the end of the year.



```{.r}
x21 |> group_by(condition) |> summarise(stigma_post = mean(stigma_post), mhl_post = mean(mhl_post))   # group means on both outcomes
```



```{.output}
# A tibble: 2 × 3
  condition stigma_post mhl_post
  <fct>           <dbl>    <dbl>
1 control          2.85     10.4
2 CRMHL            2.45     14.2
```


:::

**Within-groups SSCP (W):** each student's distances from their group's means, squared and cross-multiplied, summed:

$$W = \begin{bmatrix} 7.25 & 2.85 \\ 2.85 & 20.00 \end{bmatrix}$$

**Between-groups SSCP (B):** each group's mean distances from the grand means, times 5 students:

$$B = \begin{bmatrix} 0.40 & −3.80 \\ −3.80 & 36.10 \end{bmatrix}$$

**Wilks's lambda (Λ)** compares the "size" (determinant) of the within-groups matrix with that of the total:

$$\Lambda = \frac{|W|}{|W + B|} = \frac{136.9}{428.3} = 0.320$$

Λ is like the share of variation **not** explained by the groups, so smaller is better: Λ = 0.320 means the groups account for about 68% of the combined variation in the two outcomes. (For a 2 × 2 matrix, the determinant is top-left × bottom-right − top-right × bottom-left.)



```{.r}
summary(manova(cbind(stigma_post, mhl_post) ~ condition, data = x21), test = "Wilks")
```



```{.output}
          Df   Wilks approx F num Df den Df  Pr(>F)  
condition  1 0.31961   7.4508      2      7 0.01846 *
Residuals  8                                         
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



R's Wilks value matches; it also converts Λ to an approximate F test.
:::

::: {.qnote}
**Analogy:** judging two teams on both speed and strength at once. MANOVA looks at the whole picture, including whether fast players also tend to be strong, instead of judging each skill separately.
:::
::::

## Page 7: Practice problems



**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. MANOVA compares groups on two or more \_\_\_\_\_ variables at once.</summary><div>dependent (outcome)</div></details>

<details class="check"><summary>b. Running separate ANOVAs on each outcome inflates the chance of a \_\_\_\_\_ error and ignores how the outcomes \_\_\_\_\_.</summary><div>Type I; correlate</div></details>

<details class="check"><summary>c. Wilks's Λ near 0 means the groups explain \_\_\_\_\_ of the variation; near 1 means \_\_\_\_\_.</summary><div>a lot; very little</div></details>

<details class="check"><summary>d. Pillai's trace is often recommended because it's the most \_\_\_\_\_.</summary><div>robust (to violated assumptions)</div></details>

<details class="check"><summary>e. A follow-up that finds the combination of outcomes that best separates the groups is \_\_\_\_\_.</summary><div>discriminant analysis</div></details>

**2. Three outcomes.** Run a MANOVA comparing conditions on `stigma_post`, `mhl_post` and `help_intent`, using Pillai's trace. Then look at the separate ANOVAs.

<details class="check"><summary>Answer</summary><div>



`summary(manova(cbind(stigma_post, mhl_post, help_intent) ~ condition, data = survey), test = "Pillai")`: Pillai = 0.158, approx. *F*(3, 531) = 33.17, *p* < .001. `summary.aov(m2)` then shows each outcome differs by condition: lower stigma, more knowledge and more willingness in CRMHL.

</div></details>

## Summary

- **MANOVA** tests group differences on **several related outcomes** together, controlling false alarms and using how the outcomes co-vary.
- It compares the between-group (**H**) and within-group (**E**) **SSCP matrices** through the eigenvalues of HE^−1^.
- Four test statistics: **Pillai's trace** (most robust; a good default), Wilks's lambda, Hotelling's trace and Roy's largest root.
- Assumptions: independence, multivariate normality and **homogeneous covariance matrices** (Box's M).
- Follow up with corrected univariate ANOVAs or, better, **discriminant analysis**, which finds the combination of outcomes that separates the groups.
- Our data: the groups differed along one dimension, mainly stigma and knowledge, separating CRMHL from control students.

## Page 8: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** Do CRMHL and control students differ on stigma, knowledge and willingness to seek help **considered together**?

**Why MANOVA?** We have **several related numeric outcomes** and **groups** to compare. Testing all three together controls false alarms and can spot a difference in the *combination* of outcomes. Our hypotheses:

- **H₀:** the groups have the same averages on all three outcomes, taken together.
- **H₁:** they differ on the combination.
- **α = .05.**

:::

::: {.qstep}
### Step 1 · Name your variables

- `stigma_post` (1 to 5), `mhl_post` (0 to 20) and `help_intent` (1 to 7): the three outcomes.
- `condition`: the groups (control or CRMHL).

:::

::: {.qstep}
### Step 2 · Look at the data before testing



```{.r}
md21 <- survey |> select(condition, stigma_post, mhl_post, help_intent) |> drop_na()
nrow(md21)
```



```{.output}
[1] 535
```



```{.r}
md21 |> count(condition)
```



```{.output}
  condition   n
1   control 272
2     CRMHL 263
```



```{.r}
md21 |> select(-condition) |> cor() |> round(2)
```



```{.output}
            stigma_post mhl_post help_intent
stigma_post        1.00    -0.08       -0.44
mhl_post          -0.08     1.00        0.43
help_intent       -0.44     0.43        1.00
```



**What we see:** 535 students (272 control, 263 CRMHL), far more than the 3 outcomes. **Passes.** Willingness relates moderately to both stigma (−.44) and knowledge (.43). Stigma and knowledge are barely related (−.08), but no pair is so high (above .9) that two outcomes are really the same thing. **Passes.**

*Check: any multivariate outliers?* (students unusual on the combination of outcomes)



```{.r}
d2 <- mahalanobis(md21[, -1], colMeans(md21[, -1]), cov(md21[, -1]))
sum(d2 > qchisq(0.999, df = 3))
```



```{.output}
[1] 0
```



**Result:** 0 students beyond the strict cutoff. **Passes.**

*Check: equal covariance matrices (Box's M)?* Box's M needs the **heplots** package, and it's very sensitive with big samples. With groups this close in size (272 vs 263), we use **Pillai's trace**, the most robust test statistic, which protects us either way.
:::

::: {.qstep}
### Step 3 · Run the test and read the results



```{.r}
mv21 <- manova(cbind(stigma_post, mhl_post, help_intent) ~ condition, data = md21)
summary(mv21, test = "Pillai")
```



```{.output}
           Df  Pillai approx F num Df den Df    Pr(>F)
condition   1 0.15781   33.165      3    531 < 2.2e-16
Residuals 533                                         
             
condition ***
Residuals    
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



**What it says:** Pillai's trace = .16, F(3, 531) = 33.17, p < .001. We **reject H₀**: the groups differ on the combination of outcomes.
:::

::: {.qstep}
### Step 4 · Which outcomes, and what next?



```{.r}
summary.aov(mv21)
```



```{.output}
 Response stigma_post :
             Df  Sum Sq Mean Sq F value    Pr(>F)    
condition     1  21.768 21.7677  46.245 2.807e-11 ***
Residuals   533 250.882  0.4707                      
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

 Response mhl_post :
             Df Sum Sq Mean Sq F value    Pr(>F)    
condition     1  636.8  636.75  52.694 1.387e-12 ***
Residuals   533 6440.7   12.08                      
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

 Response help_intent :
             Df Sum Sq Mean Sq F value    Pr(>F)    
condition     1  47.19  47.186   29.67 7.833e-08 ***
Residuals   533 847.67   1.590                      
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



```{.r}
MASS::lda(condition ~ stigma_post + mhl_post + help_intent, data = md21)
```



```{.output}
Call:
lda(condition ~ stigma_post + mhl_post + help_intent, data = md21)

Prior probabilities of groups:
  control     CRMHL 
0.5084112 0.4915888 

Group means:
        stigma_post mhl_post help_intent
control    2.848346 10.10294    4.470588
CRMHL      2.444867 12.28517    5.064639

Coefficients of linear discriminants:
                    LD1
stigma_post -1.01526334
mhl_post     0.21341065
help_intent -0.01870799
```



**What it says:** each outcome differs on its own: stigma, F(1, 533) = 46.25; knowledge, F(1, 533) = 52.69; and willingness, F(1, 533) = 29.67 (all p < .001, still significant after a Bonferroni correction). CRMHL students have lower stigma (2.44 vs 2.85), more knowledge (12.29 vs 10.10) and more willingness (5.06 vs 4.47).

The discriminant analysis shows which combination separates the groups best. Its coefficients depend on each scale's units, so we compare them after multiplying by each outcome's SD: stigma and knowledge carry almost all the weight, while willingness adds almost nothing once those two are known. In other words, the groups are told apart mainly by stigma and knowledge.
:::

::: {.qstep}
### Step 5 · Answer the question in plain words

**Plain answer:** Yes. Taken together, CRMHL students differed from control students: lower stigma, more knowledge and more willingness to seek help, with stigma and knowledge separating the groups most.

**Write-up (APA style):**

> A one-way MANOVA showed that condition affected stigma, knowledge and willingness to seek help together, Pillai's trace = .16, *F*(3, 531) = 33.17, *p* < .001. Follow-up ANOVAs were significant for stigma, *F*(1, 533) = 46.25, knowledge, *F*(1, 533) = 52.69, and willingness, *F*(1, 533) = 29.67 (all *p*s < .001).
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

- *Outcomes are related, but not nearly identical:* Near zero: run separate ANOVAs. Above about .9: the outcomes measure the same thing, so combine them.
- *More students than outcomes in every group:* Too few students: the test can't run or has little power.
- *Multivariate normality and no multivariate outliers:* Check those students for errors; report with and without them.
- *Equal covariance matrices across groups:* Use **Pillai's trace** (R's default), which is the most robust.

:::
::::

::: {.qwrong}
**What could go wrong?** **The kitchen-sink MANOVA.** Throwing in every outcome you measured makes MANOVA weaker, not stronger. Pick outcomes that belong together for a reason.
:::

::: {.qnext}
**Next chapter:** Chapter 23 shows how to find the hidden factors behind a set of questions, and check reliability.

[Go to Chapter 23 →](22-factor-analysis.html)
:::
