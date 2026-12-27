
The real CRMHL question mixes two kinds of comparison: **between** groups (CRMHL vs control schools) and **within** people (before, after and later). A design with both is a **mixed design**, and its key result is usually the interaction: did the groups **change differently** over time?

::: {.qnote}
**The whole chapter in one breath:** a mixed ANOVA has at least one between-subjects factor and at least one within-subjects factor. Between effects are tested against differences between people; within effects (and their interactions) against inconsistent change within people, with a sphericity correction. Interpret the highest interaction first.
:::

::: {.qprev}
Chapter 19 measured the same people repeatedly. Chapter 20 adds groups of different people to that design.
:::

::: {.qkey}
| Word | In plain words |
|---|---|
| mixed design | at least one between-subjects factor and at least one within-subjects factor. |
| between-subjects factor | different people in each level (condition; family background). |
| within-subjects factor | the same people in every level (time). |
| group × time interaction | the groups changed differently over time: the usual test of a program. |
| generalized η² (ges) | an effect size comparable across between and within effects. |
:::

::: {.qproblem}
**Did CRMHL students' stigma change differently from control students', and did family background matter?** We'll fit a 2 × 2 × 3 mixed ANOVA.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** Did stigma change differently over time in CRMHL schools than in control schools?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `stigma_pre`: stigma about mental health, before the program. *Coded:* 1 to 5 (higher = more stigma)
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)
- `stigma_followup`: stigma six months after the program. *Coded:* 1 to 5

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition | stigma_pre| stigma_post| stigma_followup|
|:----------|:---------|----------:|-----------:|---------------:|
|ID001      |control   |       3.00|        2.75|            3.00|
|ID002      |control   |       4.25|        4.00|            4.25|
|ID003      |control   |       2.25|          NA|              NA|
|ID004      |control   |       2.25|        2.00|            2.25|
|ID005      |control   |       3.50|        2.75|            2.75|
|ID006      |control   |       3.25|          NA|              NA|
|ID007      |control   |       4.00|        2.25|            2.00|
|ID008      |control   |       2.00|        2.50|              NA|


:::

::: {.qroad}
**The steps in this chapter.** Here's the order you'll work in for mixed-design ANOVA:

1. **Name your variables:** `stigma` (numeric outcome, in long format); `condition` (between-subjects factor); `time` (within-subjects factor); `id` (student ID). *(Page 1)*
2. **Look at the data before fitting anything:** long format, every student at every time, each student in one condition; roughly normal in each condition × time cell; equal spread across the between-subjects groups at each time. *(Page 1)*
3. **Fit the model** in R. You need it first, because the next checks are run on the fitted model. *(Page 2)*
4. **Check the fitted model:** sphericity for the within-subjects factor. *(Page 2)*
5. **Read the results:** only once the checks pass (or you've switched to the fix they point to). *(Page 2)*
6. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Page 3)*
7. **Write it up.** *(Page 4)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

## Page 1: Steps 1–2 · Entering and exploring the data

:::: {.qpage}


::: {.qstep}
**Where we're going.** A **mixed design** mixes the two kinds of factor you've met: **between-groups** factors (different people in each group, Chapters 15–18) and **repeated-measures** (within-person) factors (the same people measured several times, Chapter 19).

Think of it like a weight-loss study: people are split into a diet group and a no-diet group (between), and everyone is weighed every month (within). The question is whether the two groups' weights **change differently** over time.

**Our design:** 2 (condition: between) × 2 (family background: between) × 3 (time: within), for 520 students with all three stigma scores. Each student is in **one** condition and **one** background group, but is measured at **all three** times. This helps because it answers the program question directly: did the two conditions change differently?

:::

::: {.qstep}
**Packages and procedure:** **afex** for the mixed ANOVA (with automatic sphericity correction), **emmeans** for follow-ups, **lme4**/**lmerTest** for the multilevel version. Procedure: long-format data → explore → fit → interpret from the highest interaction down → follow up → report.

**Entering the data:** long format, one row per student per time, with the between factors repeated on each row (a student's condition doesn't change, so it appears on all three of their rows):



```{.r}
head(l18[order(l18$id), ], 6)
```



```{.output}
        id condition             fg   time stigma
1    ID001   control      first-gen Before   3.00
521  ID001   control      first-gen  After   2.75
1041 ID001   control      first-gen  Later   3.00
2    ID002   control continuing-gen Before   4.25
522  ID002   control continuing-gen  After   4.00
1042 ID002   control continuing-gen  Later   4.25
```


:::

::: {.qstep}
**Exploring the data:**



```{.r}
ggplot(l18, aes(time, stigma, colour = condition, group = condition)) +
  stat_summary(fun = mean, geom = "line", linewidth = 1.2) + stat_summary(fun = mean, geom = "point", size = 2.4) +
  facet_wrap(~fg) + scale_colour_manual(values = c(control = grey, CRMHL = blue)) +
  labs(x = NULL, y = "Mean stigma (1–5)", colour = NULL) + theme(legend.position = "bottom", axis.text.x = element_text(size = 12))
```



![Mean stigma over time by condition, for each family background.](figures/ch18-n18_plot-1.png)



- **Reading the graph:** one panel per family background; in each, one line per condition, joining the mean stigma at the three times.

In both background groups, CRMHL stigma drops after the program and stays lower, while control barely moves. The lines aren't parallel: a condition × time interaction is likely.

:::
::: {.qnext}
The graph suggests the groups changed differently. Next: testing that with a mixed ANOVA.
:::
::::

<details class="check"><summary>In a mixed design with condition (between) and time (within), which factor's levels contain different people?</summary><div>Condition: each student is in only one condition, but appears at every time.</div></details>

## Page 2: Steps 3 and 5 · Fitting and reading a mixed ANOVA

::: {.qwords}
**New words on this page**

- **Epsilon (ε):** How badly sphericity is broken, from 1 (not at all) down to its lowest possible value; used to shrink the degrees of freedom.
:::

:::: {.qpage}
::: {.qstep}
**Fitting the mixed ANOVA.** `aov_ez()` takes the person column (`id`), the outcome (`dv`), the **between** factors and the **within** factor:



```{.r}
mx <- aov_ez(id = "id", dv = "stigma", data = l18, between = c("condition", "fg"), within = "time")
mx
```



```{.output}
Anova Table (Type 3 tests)

Response: stigma
             Effect           df  MSE         F   ges
1         condition       1, 516 1.24 25.29 ***  .036
2                fg       1, 516 1.24      0.66 <.001
3      condition:fg       1, 516 1.24      1.22  .002
4              time 1.28, 658.78 0.29 42.48 ***  .019
5    condition:time 1.28, 658.78 0.29 16.01 ***  .007
6           fg:time 1.28, 658.78 0.29    2.80 +  .001
7 condition:fg:time 1.28, 658.78 0.29      1.10 <.001
  p.value
1   <.001
2    .417
3    .270
4   <.001
5   <.001
6    .085
7    .310
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '+' 0.1 ' ' 1

Sphericity correction method: GG 
```





- **How it's built:** between effects (condition, background and their interaction) are tested against how much **students** differ from each other. Time and every interaction with time are tested against **inconsistent change within students**, with Greenhouse–Geisser-corrected df (ε shrinks the df from 2 and 1032 to 1.28 and 658.8).

:::

::: {.qstep}
In the output, each row is one effect. `num Df` and `den Df` are the two degrees of freedom, `F` the F-test value, `ges` the effect size (generalized eta squared) and `Pr(>F)` the p-value. A colon (`:`) marks an interaction: `condition:time` is condition × time.

Reading from the **top down**:

- **Condition × background × time:** F = 1.10, p-value = .310. **What this means:** the program's pattern over time was the same for both backgrounds.
- **Condition × time:** F = 16.01, p-value < .001. **What this means:** the key result. The two conditions **changed differently** over time.
- **Background × time:** p-value = .085, and **condition × background:** p-value = .270. Neither is significant.
- **Main effects:** condition (p-value < .001) and time (p-value < .001) are significant, but the interaction tells the fuller story; background (p-value = .417) isn't.

:::
::: {.qnext}
The key result is the interaction. Next: the same model as a regression, and how to follow it up.
:::
::::

<details class="check"><summary>The condition main effect and the condition × time interaction are both significant. Which do you interpret first?</summary><div>The interaction: it says the condition difference changes over time, so the main effect (averaged over time) doesn't tell the whole story.</div></details>

## Page 3: Step 6 · Following up the interaction

::: {.qwords}
**New words on this page**

- **Fixed effect:** An effect that is one number for everyone, like the program's average effect.
- **Random effect:** An effect allowed to differ from group to group (like each school's own starting level); the model estimates how much it varies.
:::

:::: {.qpage}
::: {.qstep}
**Mixed designs as a GLM.** The same analysis is a **multilevel regression** (Chapter 28 covers these fully): each student gets their own starting level (a random intercept), and the factors and interactions are fixed effects.



```{.r}
library(lmerTest)
mx_lmm <- lmer(stigma ~ condition * fg * time + (1 | id), data = l18)
anova(mx_lmm)
```



```{.output}
Type III Analysis of Variance Table with Satterthwaite's method
                   Sum Sq Mean Sq NumDF DenDF F value
condition          4.6720  4.6720     1   516 25.2943
fg                 0.1218  0.1218     1   516  0.6594
time              15.6918  7.8459     2  1032 42.4783
condition:fg       0.2254  0.2254     1   516  1.2206
condition:time     5.9158  2.9579     2  1032 16.0142
fg:time            1.0351  0.5176     2  1032  2.8021
condition:fg:time  0.4065  0.2032     2  1032  1.1004
                     Pr(>F)    
condition         6.803e-07 ***
fg                  0.41714    
time              < 2.2e-16 ***
condition:fg        0.26976    
condition:time    1.415e-07 ***
fg:time             0.06114 .  
condition:fg:time   0.33313    
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



In the code, `condition * fg * time` fits all three factors and their interactions; `(1 | id)` gives each student their own starting level. `anova()` prints an F-test for each effect. The same pattern of results: a strong condition × time interaction, nothing involving background. **Why it helps:** it doesn't assume sphericity and handles students who missed a time point.

:::

::: {.qstep}
**Setting contrasts and following up the interaction.** Compare the conditions **at each time** (a simple effects analysis, Chapter 17). `condition | time` means "compare conditions, separately at each time":



```{.r}
pairs(emmeans(mx, ~ condition | time), adjust = "holm")
```



```{.output}
time = Before:
 contrast        estimate     SE  df t.ratio p.value
 control - CRMHL    0.121 0.0646 516   1.878  0.0609

time = After:
 contrast        estimate     SE  df t.ratio p.value
 control - CRMHL    0.422 0.0613 516   6.882  <.0001

time = Later:
 contrast        estimate     SE  df t.ratio p.value
 control - CRMHL    0.317 0.0688 516   4.612  <.0001

Results are averaged over the levels of: fg 
```



- **Before:** no clear difference (as expected after random assignment).
- **After:** CRMHL stigma about 0.42 points lower.
- **Later:** still about 0.32 points lower.
- **Conclusions:** the program lowered stigma, the effect lasted six months (shrinking a little), and it worked the same for first-generation and continuing-generation students.

:::
::: {.qnext}
Last page: effect sizes, the write-up and a robust check.
:::
::::

<details class="check"><summary>Why is "no difference before the program" good news in this analysis?</summary><div>It shows the groups started out similar, so later differences can be credited to the program.</div></details>

::: {.qtip}
**Tip:** In a mixed design, the interaction between group and time is usually the answer to your research question. Find that row first.
:::

## Page 4: Steps 6–7 · Effect sizes, robust options and writing it up

:::: {.qpage}
::: {.qstep}
**Calculating effect sizes** (how big each effect is, beyond whether it's significant). afex reports **generalized η²** (ges), designed to be comparable across between and within effects:

- condition × time: 0.007; condition: 0.036; time: 0.019.

Small numbers, because generalized η² counts all sources of spread, including the large differences between students. For the key comparisons, also report the differences between conditions at each time with their confidence intervals.

:::

::: {.qstep}
**Reporting the results of a mixed ANOVA:**

> A 2 (condition) × 2 (family background) × 3 (time) mixed ANOVA on stigma, with Greenhouse–Geisser corrections, showed a significant condition × time interaction, *F*(1.28, 658.8) = 16.01, *p* < .001, η²~G~ = .007. The conditions did not differ before the program, but CRMHL students reported lower stigma than control students afterwards and six months later (Holm-corrected *p*s < .001). No effect involving family background was significant (all *p*s > .08).
:::

::: {.qstep}
**Robust analysis for mixed designs.** If assumptions are badly broken:

- the **multilevel model** (previous page) already avoids sphericity; add robust standard errors if residual spreads differ;
- trimmed-mean methods (WRS2's `bwtrim()`; a trimmed mean drops a few of the most extreme scores before averaging) or the **bootstrap** (Chapter 27) avoid normality assumptions.

:::
::::

<details class="check"><summary>Why are generalized η² values often small in mixed designs?</summary><div>Because the denominator includes all sources of variation, including large differences between people.</div></details>

## Page 5: Practice problems



**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. A mixed design has at least one \_\_\_\_\_ factor and at least one \_\_\_\_\_ factor.</summary><div>between-subjects; within-subjects (repeated-measures)</div></details>

<details class="check"><summary>b. The between-subjects effect is tested against differences between \_\_\_\_\_.</summary><div>participants (the between-subjects error)</div></details>

<details class="check"><summary>c. In a program evaluation with a pre-test and post-test, the key effect is usually the \_\_\_\_\_.</summary><div>group × time interaction</div></details>

<details class="check"><summary>d. Sphericity only matters for within-subjects factors with \_\_\_\_\_ levels.</summary><div>three or more</div></details>

**2. Knowledge before and after.** Run a 2 (condition) × 2 (time: `mhl_pre`, `mhl_post`) mixed ANOVA. Is the interaction significant? What does it mean?

<details class="check"><summary>Answer</summary><div>



`afex::aov_ez(id = "id", dv = "mhl", data = long, between = "condition", within = "time")`: condition × time *F*(1, 562) = 184.45, *p* <.001. Knowledge rose much more for CRMHL students than for control students: the program's effect shows up as a difference in **change**.

</div></details>

**3. The same question another way.** For a pre/post design with two groups, the interaction test is equivalent to an independent t-test on the **change scores**. Check: compute `mhl_post − mhl_pre` and compare the groups.

<details class="check"><summary>Answer</summary><div>



`t.test(I(mhl_post - mhl_pre) ~ condition, data = k, var.equal = TRUE)` gives *t* = −13.58; *t*² = 184.45, the same as the interaction F.

</div></details>

## Summary

- A **mixed design** has at least one **between-subjects** factor and one **within-subjects** factor; in a program evaluation, the **group × time interaction** is usually the key test.
- Between effects are tested against differences between people; within effects against inconsistent change within people, with a **sphericity** correction.
- Interpret **from the top down**; follow up interactions with **simple effects** (groups compared at each time).
- The same model is a **multilevel regression**, which avoids sphericity and handles missing time points.
- Report corrected F, df, p and **generalized η²**. Our data: CRMHL lowered stigma, the effect lasted six months, and it was the same for both family backgrounds.

## Page 6: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** Did stigma change differently over time in CRMHL schools than in control schools?

**Why a mixed design?** The outcome is a **number**. One factor compares **different students** (condition), and the other measures the **same students over time** (time). The question "did they change differently?" is the **interaction**. Our hypotheses:

- **Interaction. H₀:** both groups change in the same way over time. **H₁:** their patterns of change differ.
- **α = .05.**

:::

::: {.qstep}
### Step 1 · Name your variables

- `stigma`: the outcome (1 to 5), in long format.
- `condition`: between-subjects (control or CRMHL, different students).
- `time`: within-subjects (before, after, later: the same students).
- `id`: student ID.

:::

::: {.qstep}
### Step 2 · Look at the data before fitting anything



```{.r}
fu18p <- read.csv("school_followup.csv")
w18p <- survey |>
  select(student_id, condition, stigma_pre, stigma_post) |>
  inner_join(fu18p, by = "student_id") |>
  drop_na()
p18 <- w18p |>
  pivot_longer(c(stigma_pre, stigma_post, stigma_followup), names_to = "time", values_to = "stigma") |>
  mutate(id = factor(student_id),
         time = factor(time, levels = c("stigma_pre", "stigma_post", "stigma_followup"), labels = c("Before", "After", "Later")))
w18p |> count(condition)
```



```{.output}
  condition   n
1   control 254
2     CRMHL 266
```



```{.r}
p18 |> group_by(condition, time) |> summarise(mean = mean(stigma), .groups = "drop")
```



```{.output}
# A tibble: 6 × 3
  condition time    mean
  <fct>     <fct>  <dbl>
1 control   Before  2.94
2 control   After   2.88
3 control   Later   2.83
4 CRMHL     Before  2.84
5 CRMHL     After   2.45
6 CRMHL     Later   2.51
```



**What we see:** 254 control and 266 CRMHL students have all three scores. The two groups start close (2.94 vs 2.84). Then control students barely change (2.88, 2.83), while CRMHL students drop (2.45, 2.51). That's what an interaction looks like in a table.

*Check: equal spread between the groups at each time?*



```{.r}
for (t in levels(p18$time)) print(car::leveneTest(stigma ~ condition, data = p18[p18$time == t, ]))
```



```{.output}
Levene's Test for Homogeneity of Variance (center = median)
       Df F value  Pr(>F)  
group   1  4.4672 0.03503 *
      518                  
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
Levene's Test for Homogeneity of Variance (center = median)
       Df F value Pr(>F)
group   1   0.585 0.4447
      518               
Levene's Test for Homogeneity of Variance (center = median)
       Df F value Pr(>F)
group   1  0.8411 0.3595
      518               
```



**Result:** after (p = .44) and later (p = .36) pass. **Before narrowly fails** (p = .035). The groups are almost the same size (254 vs 266), and ANOVA handles unequal spreads well when group sizes are close, so we carry on and mention it in the write-up.
:::

::: {.qstep}
### Step 3 · Fit the model



```{.r}
mx18 <- afex::aov_ez(id = "id", dv = "stigma", data = p18, between = "condition", within = "time")
```


:::

::: {.qstep}
### Step 4 · Check the fitted model: sphericity



```{.r}
summary(mx18)
```



```{.output}

Univariate Type III Repeated-Measures ANOVA Assuming Sphericity

                Sum Sq num Df Error SS den Df  F value
(Intercept)    11713.6      1   642.29    518 9446.932
condition         31.4      1   642.29    518   25.333
time              17.5      2   192.06   1036   47.148
condition:time     6.8      2   192.06   1036   18.456
                  Pr(>F)    
(Intercept)    < 2.2e-16 ***
condition      6.665e-07 ***
time           < 2.2e-16 ***
condition:time 1.331e-08 ***
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1


Mauchly Tests for Sphericity

               Test statistic    p-value
time                   0.4319 5.5934e-95
condition:time         0.4319 5.5934e-95


Greenhouse-Geisser and Huynh-Feldt Corrections
 for Departure from Sphericity

                GG eps Pr(>F[GG])    
time           0.63772  6.711e-14 ***
condition:time 0.63772  2.715e-06 ***
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

                  HF eps   Pr(>F[HF])
time           0.6385891 6.475172e-14
condition:time 0.6385891 2.680544e-06
```



**Result:** Mauchly's test gives p < .001, so sphericity **fails**, just as in Chapter 19. afex applies the Greenhouse–Geisser correction (ε = 0.64) automatically, so we report the corrected results.
:::

::: {.qstep}
### Step 5 · Read the results (interaction first)



```{.r}
mx18
```



```{.output}
Anova Table (Type 3 tests)

Response: stigma
          Effect           df  MSE         F  ges p.value
1      condition       1, 518 1.24 25.33 *** .036   <.001
2           time 1.28, 660.67 0.29 47.15 *** .021   <.001
3 condition:time 1.28, 660.67 0.29 18.46 *** .008   <.001
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '+' 0.1 ' ' 1

Sphericity correction method: GG 
```



**What it says:**

- `condition:time`: F(1.28, 660.67) = 18.46, p < .001. **Significant**: the two groups changed differently. We **reject H₀**. Because there's an interaction, we don't interpret the main effects on their own.

:::

::: {.qstep}
### Step 6 · Follow up the interaction



```{.r}
pairs(emmeans::emmeans(mx18, ~ condition | time))
```



```{.output}
time = Before:
 contrast        estimate     SE  df t.ratio p.value
 control - CRMHL    0.106 0.0640 518   1.665  0.0966

time = After:
 contrast        estimate     SE  df t.ratio p.value
 control - CRMHL    0.425 0.0606 518   7.010  <.0001

time = Later:
 contrast        estimate     SE  df t.ratio p.value
 control - CRMHL    0.320 0.0681 518   4.706  <.0001
```



**What it says:** comparing the groups at each time, they didn't differ before the program (difference 0.11, p = .10), but control students had higher stigma right after (by 0.43, p < .001) and six months later (by 0.32, p < .001). The generalized η² for the interaction is .008, a small effect overall, which is typical when one group stays flat across three time points.
:::

::: {.qstep}
### Step 7 · Answer the question in plain words

**Plain answer:** Yes. The two groups started at about the same level, but stigma dropped in CRMHL schools and stayed lower six months later, while it barely moved in control schools.

**Write-up (APA style):**

> A 2 (condition) × 3 (time) mixed ANOVA, Greenhouse–Geisser corrected, showed a condition × time interaction, *F*(1.28, 660.67) = 18.46, *p* < .001, η²~G~ = .008. The groups did not differ before the program (*p* = .10), but CRMHL students reported lower stigma than control students after the program (difference = 0.43, *p* < .001) and six months later (difference = 0.32, *p* < .001). Levene's test was significant at baseline only (*p* = .035); group sizes were nearly equal.
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

- *Long format, every student at every time, each student in one condition:* Missing times: consider a mixed-effects model (`lmer()`).
- *Roughly normal in each condition × time cell:* Robust or mixed-effects methods.
- *Equal spread across the between-subjects groups at each time:* Be cautious if the group sizes are also unequal; consider a mixed-effects model.
- *Sphericity for the within-subjects factor:* Use the Greenhouse–Geisser correction (afex's default).

:::
::::

::: {.qwrong}
**What could go wrong?** **Staring at the wrong row.** In a mixed design, the main effect of condition averages over time. The real question, did the groups change differently, lives in the condition × time interaction.
:::

::: {.qnext}
**Next chapter:** Chapter 21 shows how to use tests that rely on ranks when assumptions fail (non-parametric tests).

[Go to Chapter 21 →](19-nonparametric.html)
:::
