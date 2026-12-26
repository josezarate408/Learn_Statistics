
The real CRMHL question mixes two kinds of comparison: **between** groups (CRMHL vs control schools) and **within** people (before, after and later). A design with both is a **mixed design**, and its key result is usually the interaction: did the groups **change differently** over time?

::: {.qnote}
**The whole chapter in one breath:** a mixed ANOVA has at least one between-subjects factor and at least one within-subjects factor. Between effects are tested against differences between people; within effects (and their interactions) against inconsistent change within people, with a sphericity correction. Interpret the highest interaction first.
:::

::: {.qprev}
Chapter 18 measured the same people repeatedly. Chapter 19 adds groups of different people to that design.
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

::: {.qdata}
**The data in this chapter**

We use `survey`, our school mental-health survey (the file `school_survey.csv`): **600 students** from **20 middle schools**, one row per student and one column per variable. Half the schools taught the CRMHL program and half didn't (control). This chapter uses these columns:

- `student_id`: each student's ID code. *Values:* ID001 to ID600
- `condition`: which program the student's school got. *Values:* "control" or "CRMHL"
- `first_gen`: whether the student is first-generation (parents did not go to college). *Values:* TRUE or FALSE
- `stigma_pre`: stigma about mental health, before the program. *Values:* 1 to 5 (higher = more stigma)
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Values:* 1 to 5 (higher = more stigma)

`school_followup.csv` adds one column, matched by `student_id`:

- `stigma_followup`: stigma six months after the program. *Values:* 1 to 5

A few answers are missing (shown as `NA` in R), mostly from students who left before the end of the year.

**Sample, not population.** These 600 students are a **sample**: the students we actually measured. The **population** is everyone we care about: all middle-school students like them. We can't survey them all, so every p-value and confidence interval in this chapter uses the sample to make an educated guess about the population.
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

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page puts all the steps together in this order, with the R code for each.
:::

::: {.qwords}
**New words on this page**

- **Mixed design:** A design with at least one between-groups factor and one repeated-measures factor.
:::

## Page 1: Steps 1–2 · Entering and exploring the data

:::: {.qpage}


::: {.qstep}
**Where we're going.** A **mixed design** mixes the two kinds of factor you've met: **between-groups** factors (different people in each group, Chapters 14–17) and **repeated-measures** (within-person) factors (the same people measured several times, Chapter 18).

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

::: {.qtip}
**Tip:** In a mixed design, the interaction between group and time is usually the answer to your research question. Find that row first.
:::

## Page 3: Step 6 · Following up the interaction

::: {.qwords}
**New words on this page**

- **Fixed effect:** An effect that is one number for everyone, like the program's average effect.
- **Random effect:** An effect allowed to differ from group to group (like each school's own starting level); the model estimates how much it varies.
:::

:::: {.qpage}
::: {.qstep}
**Mixed designs as a GLM.** The same analysis is a **multilevel regression** (Chapter 27 covers these fully): each student gets their own starting level (a random intercept), and the factors and interactions are fixed effects.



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
**Setting contrasts and following up the interaction.** Compare the conditions **at each time** (a simple effects analysis, Chapter 16). `condition | time` means "compare conditions, separately at each time":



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
- trimmed-mean methods (WRS2's `bwtrim()`; a trimmed mean drops a few of the most extreme scores before averaging) or the **bootstrap** (Chapter 26) avoid normality assumptions.

:::
::::

<details class="check"><summary>Why are generalized η² values often small in mixed designs?</summary><div>Because the denominator includes all sources of variation, including large differences between people.</div></details>

## Summary

- A **mixed design** has at least one **between-subjects** factor and one **within-subjects** factor; in a program evaluation, the **group × time interaction** is usually the key test.
- Between effects are tested against differences between people; within effects against inconsistent change within people, with a **sphericity** correction.
- Interpret **from the top down**; follow up interactions with **simple effects** (groups compared at each time).
- The same model is a **multilevel regression**, which avoids sphericity and handles missing time points.
- Report corrected F, df, p and **generalized η²**. Our data: CRMHL lowered stigma, the effect lasted six months, and it was the same for both family backgrounds.

## Page 5: All the steps together, with code

:::: {.qpage}
::: {.qstep}
Here's the whole routine for this test, in the order you'd do it with your own data. Some checks look at the **raw data**, so you do them before anything else. Others look at the **fitted model** (for example, its residuals: the gaps between what it predicts and what really happened), so you have to fit the model first and check it **before you read any results**.
:::

::: {.qstep}
### Mixed-design ANOVA

**When to use it.** At least one **between-subjects** factor (different students) and one **within-subjects** factor (same students over time).

**Step 1. Name your variables.**

- `stigma`: numeric outcome, in long format
- `condition`: between-subjects factor (different students)
- `time`: within-subjects factor (same students, three times)
- `id`: student ID

**Step 2. Look at the data before fitting anything.**

*Check 1.* **Long format, every student at every time, each student in one condition.**



```{.r}
table(l18$condition, l18$time)
```



**Passes if:** Equal counts across times within each condition.

**If it fails:** Missing times: consider a mixed-effects model (`lmer()`).

*Check 2.* **Roughly normal in each condition × time cell.**



```{.r}
car::qqPlot(stigma ~ interaction(condition, time), data = l18)
```



**Passes if:** Points near the line; large cells tolerate mild skew.

**If it fails:** Robust or mixed-effects methods.

*Check 3.* **Equal spread across the between-subjects groups at each time** (homogeneity of variance).



```{.r}
for (t in levels(l18$time)) print(car::leveneTest(stigma ~ condition, data = l18[l18$time == t, ]))
```



**Passes if:** Levene's p > .05 at each time.

**If it fails:** Be cautious if the group sizes are also unequal; consider a mixed-effects model.

**Step 3. Fit the model.** The remaining checks look at the fitted model, so it has to exist first. Don't read the results yet.



```{.r}
mx <- afex::aov_ez(id = "id", dv = "stigma", data = l18, between = "condition", within = "time")
```



**Step 4. Check the fitted model.**

*Check 4.* **Sphericity for the within-subjects factor.**



```{.r}
summary(mx)
```



**Passes if:** Mauchly's p > .05.

**If it fails:** Use the Greenhouse–Geisser correction (afex's default).

**Step 5. Read the results** (now that the checks are done).



```{.r}
mx
```



**Step 6. What to do next.**

- Read the **condition × time interaction** first: it answers "did the groups change differently?"
- If significant, compare the groups at each time: `pairs(emmeans::emmeans(mx, ~ condition | time))`, and plot the means.
- Then read the main effects, only if there's no interaction.

**Step 7. Write it up** (replace the x's with your numbers):

> There was a condition × time interaction, *F*(x.xx, xxx.xx) = xx.xx, *p* < .001, η²~G~ = .xx: stigma fell more in CRMHL schools than in control schools.
:::

::::

::: {.qwrong}
**What could go wrong?** **Staring at the wrong row.** In a mixed design, the main effect of condition averages over time. The real question, did the groups change differently, lives in the condition × time interaction.
:::

::: {.qnext}
**Next chapter:** Chapter 20 shows how to use tests that rely on ranks when assumptions fail (non-parametric tests).

[Go to Chapter 20 →](19-nonparametric.html)
:::
