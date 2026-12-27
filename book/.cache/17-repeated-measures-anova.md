

In every ANOVA so far, each student was in only **one** group. In a **repeated-measures ANOVA**, the same people are measured in **more than one** condition, or at more than one time. It's the ANOVA version of the paired t-test, and for the same reason it's usually more **powerful**: differences between people are pulled out of the error term.

::: {.qnote}
**The whole chapter in one breath:** when the same students are measured several times, much of the "random" variation is really stable **individual differences** (some students are always higher than others). Repeated-measures ANOVA splits that variation out as a **between-subjects** component, leaving a smaller **within-subjects** error term and a bigger F. It needs an extra assumption, **sphericity**, checked with **Mauchly's W** and fixed with the **Greenhouse-Geisser** or **Huynh-Feldt** corrections. Designs with both repeated and between-groups factors are **mixed designs**.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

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
3. **Fit the model** in R. You need it first, because the next checks are run on the fitted model. *(Pages 3, 4)*
4. **Check the fitted model:** sphericity: the differences between every pair of times have similar spread. *(Page 3)*
5. **Read the results:** only once the checks pass (or you've switched to the fix they point to). *(Pages 3, 4)*
6. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Pages 3, 6)*
7. **Write it up.** *(Page 6)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

::: {.qwords}
**New words on this page**

- **Sphericity:** Repeated-measures ANOVA's assumption that the differences between every pair of time points are equally spread.
:::

## Page 1: Idea · Why measure the same people again?

:::: {.qpage}
::: {.qstep}
A bit of history: research volunteers used to be called "subjects." The word has mostly been replaced by "participants," but statistics kept the old terms: **within subjects** (a factor whose levels each person experiences, like time) and **between subjects** (a factor that puts each person in one group, like condition).

::: {.qstudy}
**Does stigma keep dropping?**

Five CRMHL students rated their stigma (1 to 5) three times: at the **start** of the year, at the **end**, and at a **follow-up** a few months later.



```{.r}
fu <- read.csv("school_followup.csv")                          # the follow-up scores
w  <- survey |>
  inner_join(fu, by = "student_id") |>                          # add them to the survey
  drop_na(stigma_pre, stigma_post, stigma_followup)              # students with all 3 scores
cr <- w |> filter(condition == "CRMHL")
set.seed(27)
r5 <- cr |>
  slice_sample(n = 5) |>                                         # 5 random CRMHL students
  select(student_id, stigma_pre, stigma_post, stigma_followup)
r5
```



```{.output}
  student_id stigma_pre stigma_post stigma_followup
1      ID434       2.50        1.75            1.00
2      ID266       3.00        2.00            1.75
3      ID562       3.25        2.75            3.00
4      ID449       3.25        2.25            2.25
5      ID345       4.00        3.50            3.50
```



```{.r}
r5 |> summarise(across(-student_id, mean))                       # the mean at each time
```



```{.output}
  stigma_pre stigma_post stigma_followup
1        3.2        2.45             2.3
```


:::

The means drop from 3.20 to 2.45 to 2.30.
:::

::: {.qstep}
**First, the wrong way.** Pretend these 15 scores came from 15 **different** students, 5 per time, and run an ordinary one-way ANOVA:



```{.r}
long5 <- r5 |>
  select(student_id, stigma_pre, stigma_post, stigma_followup) |>
  pivot_longer(c(stigma_pre, stigma_post, stigma_followup), names_to = "time", values_to = "stigma") |>   # one row per score
  mutate(id = factor(student_id),
         time = factor(time, levels = c("stigma_pre", "stigma_post", "stigma_followup"), labels = c("start", "end", "follow-up")))
summary(aov(stigma ~ time, data = long5))
```



```{.output}
            Df Sum Sq Mean Sq F value Pr(>F)
time         2  2.325  1.1625   1.986   0.18
Residuals   12  7.025  0.5854               
```



Not significant: F = 1.99. Why? Look at the scores: some students (like ID345) are high every time, others (like ID434) are low every time. Those **individual differences** make the within-groups variance large, so F is small. Every student's stigma was lower at the end than at the start, but the test can't see it through all the person-to-person differences.
:::

::: {.qnote}
**Analogy:** trying to hear whether a song got louder while people talk over it. Repeated measures turns off the chatter (the differences between people), so the change in the song comes through.
:::
::::

## Page 2: Step 3 · Repeated-measures ANOVA by hand

::: {.qwords}
**New words on this page**

- **Generalized eta squared:** An effect size for repeated-measures designs that can be compared across different study designs.
:::

:::: {.qpage}
::: {.qstep}
Now treat **participant** as a second "variable," like a 3 (time) × 5 (participants) design with one score per cell, and split the variation:

**Total:** every score's squared distance from the grand mean (2.650):

$$SS_{Total} = \sum(X - \bar{\bar{X}})^2 = 9.350$$

**Time (the condition):** 5 scores per time, times the squared distances of the time means from the grand mean:

$$SS_{Time} = 5\sum(\bar{X}_{time} - \bar{\bar{X}})^2 = 2.325$$

**Participants (between subjects):** the new part. Each student's mean over their 3 scores, compared with the grand mean, times 3:

$$SS_{Par} = 3\sum(\bar{X}_{par} - \bar{\bar{X}})^2 = 6.392$$

This is the stable individual-difference variation. In the one-way ANOVA, it was hidden inside the within-groups error.

**Residual:** what's left, free of individual differences:

$$SS_{Resid} = SS_{Total} - SS_{Time} - SS_{Par} = 9.350 - 2.325 - 6.392 = 0.633$$

The residual is really the **participant × time interaction**: how differently each student changed. (One student dropped 1.50 points; another dropped only 0.25.)
:::

::: {.qstep}
**Variance estimates** (SS ÷ df):

- s²~Time~ = 2.325 ÷ (3 − 1) = 1.163
- s²~Par~ = 6.392 ÷ (5 − 1) = 1.598
- s²~Resid~ = 0.633 ÷ [(5 − 1)(3 − 1)] = 0.079

$$F = \frac{s^2_{Time}}{s^2_{Resid}} = \frac{1.163}{0.079} = 14.68$$

With df = 2 and 8, the cut-off is `qf(0.95, 2, 8)` = 4.46. F = 14.68 is far beyond it: **reject H₀**. The same 15 scores went from F = 1.99 to F = 14.68, just by taking individual differences out of the error term. (There's no F test for participants; it's just a measure of how big the individual differences were.)
:::

::: {.qstep}
**Effect sizes.** Repeated-measures designs offer several:

- **η²** (as R's afex reports it, "partial" here): SS~Time~ ÷ (SS~Time~ + SS~Resid~) = .786. It leaves out the individual differences.
- **Generalized η² (η²~G~):** SS~Time~ ÷ (SS~Time~ + SS~Resid~ + SS~Par~) = .249. It keeps individual differences in, since they'll always be present in real life, so it's usually the fairer number for comparing studies.

:::

::: {.qnote}
**Analogy:** weighing yourself on the same scale every week. Your weight differs a lot from other people's, but that doesn't matter; only your own changes count.
:::
::::

<details class="check"><summary>Why is F bigger in the repeated-measures analysis than in the one-way analysis of the same scores?</summary><div>Because the individual differences (SS~Par~) are removed from the error term, leaving a much smaller denominator.</div></details>

## Page 3: Step 3 · Repeated-measures ANOVA in R

:::: {.qpage}
::: {.qstep}
The **afex** package runs repeated-measures ANOVA. Give it long data (one row per score), the participant ID, the outcome and the within-subjects factor:



```{.r}
fit5 <- afex::aov_ez(id = "id", dv = "stigma", data = long5, within = "time",
                     anova_table = list(es = "ges", correction = "none"))   # no correction yet; generalized eta squared
fit5
```



```{.output}
Anova Table (Type 3 tests)

Response: stigma
  Effect   df  MSE        F  ges p.value
1   time 2, 8 0.08 14.68 ** .249    .002
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '+' 0.1 ' ' 1
```



Same F as by hand; `ges` is generalized η². To see which times differ, compare them with **emmeans**, adjusting for the 3 comparisons:



```{.r}
emmeans::emmeans(fit5, pairwise ~ time, adjust = "holm")$contrasts
```



```{.output}
 contrast          estimate    SE df t.ratio p.value
 start - end           0.75 0.112  4   6.708  0.0077
 start - follow.up     0.90 0.232  4   3.882  0.0356
 end - follow.up       0.15 0.170  4   0.885  0.4263

P value adjustment: holm method for 3 tests 
```


:::

::: {.qstep}
**Design issues.** When the conditions are treatments (not just times), being in one condition can affect the next one: practice, fatigue, or **carryover effects**. Researchers handle this by **counterbalancing**, giving the conditions in different orders to different participants. (Time can't be counterbalanced, of course; the end of the year always comes after the start.)

Another way to keep the power without measuring people repeatedly: **matched groups**. Match participants into sets (pairs, triads) on something related to the outcome, then randomly assign one member of each set to each condition. That's a **randomized blocks design**; the analysis is the same, with "blocks" in place of participants.
:::

::: {.qnote}
**Analogy:** counterbalancing is like tasting wines in different orders for different judges, so the "first sip" advantage doesn't always go to the same wine.
:::
::::

## Page 4: Step 2 · Assumptions and sphericity

::: {.qwords}
**New words on this page**

- **Mauchly's test:** A test of sphericity. A small p-value says the assumption is broken.
- **Greenhouse–Geisser correction:** A fix for broken sphericity that shrinks the degrees of freedom, making the test more cautious.
- **Huynh–Feldt correction:** A milder fix for broken sphericity than Greenhouse–Geisser.
:::

:::: {.qpage}
::: {.qstep}
Repeated-measures ANOVA has the usual assumptions (numerical data, random sampling, normal populations) plus two more:

1. **Homogeneity of covariance:** the scores in every pair of conditions are correlated about equally (covariance is the top part of the formula for Pearson's r).
2. **Sphericity:** the **differences** between every pair of conditions have the same variance.

These are hard to meet, and unlike between-groups ANOVA, repeated-measures ANOVA is **not robust** to violating them. A violation tends to make F too big, so you'd claim significance too often (Type I errors).

**Mauchly's W** tests sphericity; H₀ says sphericity holds, so p < .05 means trouble. Two corrections shrink the df to make the test harder to pass: **Greenhouse-Geisser** (more conservative) and **Huynh-Feldt**.
:::

::: {.qstep}
Let's test all 266 CRMHL students with all three scores:



```{.r}
longC <- cr |>
  select(student_id, stigma_pre, stigma_post, stigma_followup) |>
  pivot_longer(c(stigma_pre, stigma_post, stigma_followup), names_to = "time", values_to = "stigma") |>   # one row per score
  mutate(id = factor(student_id),
         time = factor(time, levels = c("stigma_pre", "stigma_post", "stigma_followup"), labels = c("start", "end", "follow-up")))
fitC <- afex::aov_ez(id = "id", dv = "stigma", data = longC, within = "time", anova_table = list(es = "ges"))
summary(fitC)$sphericity.tests        # Mauchly's test
```



```{.output}
     Test statistic    p-value
time        0.48445 2.8353e-42
```



```{.r}
fitC                                  # afex applies Greenhouse-Geisser automatically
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





Mauchly's test gives p < .001, so sphericity is violated. Why? Most of the change happened from start to end; from end to follow-up, students barely changed. So the differences have very different variances:



```{.r}
round(c(end_minus_start = var(cr$stigma_post - cr$stigma_pre),
        follow_minus_end = var(cr$stigma_followup - cr$stigma_post),
        follow_minus_start = var(cr$stigma_followup - cr$stigma_pre)), 3)
```



```{.output}
   end_minus_start   follow_minus_end follow_minus_start 
             0.458              0.112              0.557 
```



With the Greenhouse-Geisser correction (the df shown are fractions), the time effect is still significant. If a correction makes a result non-significant, the honest options are a bigger sample, a redesign, or **collapsing** levels (fewer, more stable conditions).
:::

::: {.qnote}
**Analogy:** sphericity is like asking that every leg of a trip be about equally bumpy. If one leg is a rough dirt road and the others are smooth, averaging the bumpiness misleads you, and the correction adds a safety margin.
:::
::::

::: {.qtip}
**Tip:** Use `afex::aov_ez()` for repeated-measures ANOVA. It applies the sphericity correction for you, so you can't forget it.
:::

## Page 5: Step 3 · A mixed design by hand

:::: {.qpage}
::: {.qstep}
Most real studies combine a repeated-measures factor with a between-subjects factor. That's a **mixed design**.

::: {.qstudy}
**Does the drop last, and only in CRMHL?**

Six control and six CRMHL students, each measured at the start, end and follow-up: a 2 (condition, between) × 3 (time, within) mixed design.



```{.r}
set.seed(332)
mx <- bind_rows(
  w |> filter(condition == "control") |> slice_sample(n = 6),   # 6 random control students
  cr |> slice_sample(n = 6)                                     # 6 random CRMHL students
) |>
  select(student_id, condition, stigma_pre, stigma_post, stigma_followup)
mx
```



```{.output}
   student_id condition stigma_pre stigma_post
1       ID168   control       2.75        2.50
2       ID151   control       4.25        3.50
3       ID052   control       4.00        3.75
4       ID091   control       3.25        2.75
5       ID536   control       4.00        3.75
6       ID476   control       2.75        3.25
7       ID277     CRMHL       3.50        2.50
8       ID067     CRMHL       2.75        2.00
9       ID320     CRMHL       3.50        2.25
10      ID356     CRMHL       3.00        2.00
11      ID286     CRMHL       2.00        1.75
12      ID287     CRMHL       3.00        2.25
   stigma_followup
1             2.50
2             3.25
3             4.00
4             2.75
5             3.50
6             3.25
7             2.25
8             1.75
9             2.50
10            2.00
11            2.25
12            2.25
```


:::

Cell means (6 students each) and the grand mean of all 36 scores (2.868):

| | Start | End | Follow-up | Condition mean |
|---|---|---|---|---|
| Control | 3.50 | 3.25 | 3.21 | 3.32 |
| CRMHL | 2.96 | 2.12 | 2.17 | 2.42 |
| Time mean | 3.23 | 2.69 | 2.69 | |
:::

::: {.qstep}
**Between-subjects parts:**

- **Condition:** 18 scores per condition: SS~Cond~ = 18 × Σ(X̄~cond~ − X̄̄)² = **7.335**, df = 1
- **Within groups (between-subjects error):** each student's mean compared with their condition's mean, times 3 scores: SS~WG~ = 3 × Σ(X̄~par~ − X̄~cond~)² = **5.684**, df = 2(6 − 1) = 10

F~Cond~ = (7.335 ÷ 1) ÷ (5.684 ÷ 10) = **12.90**

**Within-subjects parts:**

- **Time:** 12 scores per time: SS~Time~ = 12 × Σ(X̄~time~ − X̄̄)² = **2.347**, df = 2
- **Time × condition:** the 6 cells' sum of squares (6 scores each) = 10.280, minus SS~Time~ and SS~Cond~ = **0.597**, df = 2
- **Residual (within-subjects error):** SS~Total~ (17.561) − SS~Time~ − SS~Cond~ − SS~Time×Cond~ − SS~WG~ = **1.597**, df = 2(6 − 1)(3 − 1) = 20

F~Time~ = (2.347 ÷ 2) ÷ (1.597 ÷ 20) = **14.70**; F~Time×Cond~ = (0.597 ÷ 2) ÷ (1.597 ÷ 20) = **3.74**

Notice the two error terms: the between-subjects effect (condition) is tested against differences **between students**; the within-subjects effects (time and the interaction) are tested against the **residual**.
:::

::: {.qnote}
**Analogy:** a mixed design is like comparing two diets (between) while weighing everyone every month (within). Diet differences are judged against how much people differ from each other; monthly changes are judged against how consistently each person changes.
:::
::::

## Page 6: Steps 3–7 · Mixed designs in R

:::: {.qpage}
::: {.qstep}
In afex, add `between =`:



```{.r}
longM <- mx |>
  select(student_id, condition, stigma_pre, stigma_post, stigma_followup) |>
  pivot_longer(c(stigma_pre, stigma_post, stigma_followup), names_to = "time", values_to = "stigma") |>   # one row per score
  mutate(id = factor(student_id),
         time = factor(time, levels = c("stigma_pre", "stigma_post", "stigma_followup"), labels = c("start", "end", "follow-up")))
fitM <- afex::aov_ez(id = "id", dv = "stigma", data = longM, between = "condition", within = "time",
                     anova_table = list(es = "ges", correction = "none"))
fitM
```



```{.output}
Anova Table (Type 3 tests)

Response: stigma
          Effect    df  MSE         F  ges p.value
1      condition 1, 10 0.57  12.90 ** .502    .005
2           time 2, 20 0.08 14.70 *** .244   <.001
3 condition:time 2, 20 0.08    3.74 * .076    .042
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '+' 0.1 ' ' 1
```



The F values match the hand calculations. All three effects are significant: CRMHL students have lower stigma overall, stigma changes over time, and **how** it changes depends on condition (the interaction).
:::

::: {.qstep}
**With all students.** Now the full sample (520 students with all three scores), with the Greenhouse-Geisser correction:



```{.r}
longW <- w |>
  select(student_id, condition, stigma_pre, stigma_post, stigma_followup) |>
  pivot_longer(c(stigma_pre, stigma_post, stigma_followup), names_to = "time", values_to = "stigma") |>   # one row per score
  mutate(id = factor(student_id),
         time = factor(time, levels = c("stigma_pre", "stigma_post", "stigma_followup"), labels = c("start", "end", "follow-up")))
fitW <- afex::aov_ez(id = "id", dv = "stigma", data = longW, between = "condition", within = "time", anova_table = list(es = "ges"))
fitW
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



```{.r}
emmeans::emmeans(fitW, pairwise ~ condition | time)$contrasts      # CRMHL vs control at each time
```



```{.output}
time = start:
 contrast        estimate     SE  df t.ratio p.value
 control - CRMHL    0.106 0.0640 518   1.665  0.0966

time = end:
 contrast        estimate     SE  df t.ratio p.value
 control - CRMHL    0.425 0.0606 518   7.010  <.0001

time = follow.up:
 contrast        estimate     SE  df t.ratio p.value
 control - CRMHL    0.320 0.0681 518   4.706  <.0001
```





```{.r}
mm <- longW |> group_by(condition, time) |> summarise(stigma = mean(stigma), .groups = "drop")
ggplot(mm, aes(time, stigma, colour = condition, group = condition)) + geom_line(linewidth = 1.2) + geom_point(size = 3) +
  scale_colour_manual(values = c(orange, blue)) + labs(x = NULL, y = "Mean stigma (1-5)", colour = NULL)
```



![Mean stigma at each time for each condition, with all students.](figures/ch17-c17_fplot-1.png)



The groups start out similar. Stigma drops a lot for CRMHL students from start to end and stays low at follow-up, while control students barely change. That's the time × condition interaction, and the follow-up comparisons show the groups differ at the end and at follow-up.
:::

::: {.qstep}
**Writing it up (APA 7):**

> A 2 (condition) × 3 (time) mixed ANOVA with Greenhouse-Geisser corrections showed a significant time × condition interaction (see table above for *F*, *df* and η²~G~). Stigma decreased from the start to the end of the year for CRMHL students and remained low at follow-up, while control students' stigma changed little.

Report each F with its corrected df, p and η²~G~, the cell means, and the interaction plot.

More on mixed designs, including other ways to model them, comes in Chapter 20.
:::
::::

## Page 7: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. In a repeated-measures ANOVA, cases appear \_\_\_\_\_.</summary><div>in more than one condition (or at more than one time)</div></details>

<details class="check"><summary>b. Where cases are people, repeated-measures variables are often called \_\_\_\_\_ variables.</summary><div>within-subjects</div></details>

<details class="check"><summary>c. One important benefit of repeated-measures designs is \_\_\_\_\_.</summary><div>more power, because individual differences are removed from the error term</div></details>

<details class="check"><summary>d. Non-significant F ratios in between-groups designs are often due to large \_\_\_\_\_.</summary><div>individual differences inflating the within-groups variance</div></details>

<details class="check"><summary>e. The problem with many repeated-measures experiments is the possibility of \_\_\_\_\_ effects.</summary><div>carryover (practice, fatigue, order)</div></details>

<details class="check"><summary>f. In repeated-measures designs, SS~Resid~ is really the \_\_\_\_\_.</summary><div>participant × condition interaction</div></details>

<details class="check"><summary>g. To avoid carryover, an alternative is \_\_\_\_\_.</summary><div>matched groups (a randomized blocks design), or counterbalancing the order</div></details>

<details class="check"><summary>h. Sphericity means \_\_\_\_\_. \_\_\_\_\_ is a test for it.</summary><div>the differences between every pair of conditions have equal variances; Mauchly's W</div></details>

<details class="check"><summary>i. The Greenhouse-Geisser correction reduces the \_\_\_\_\_, making it more difficult to \_\_\_\_\_.</summary><div>degrees of freedom; reject H₀ (get a significant result)</div></details>

<details class="check"><summary>j. A design with both repeated-measures and random-assignment variables is called a \_\_\_\_\_ design, with both \_\_\_\_\_ and \_\_\_\_\_ components.</summary><div>mixed; within-subjects; between-subjects</div></details>

**2. Knowledge before and after.** For all CRMHL students, compare knowledge (`mhl_pre`, `mhl_post`) with a repeated-measures ANOVA. Compare the F with the paired t-test from Chapter 13. (Hint: with two times, F = t².)

<details class="check"><summary>Answer</summary><div>



`afex::aov_ez(..., within = "time")` gives F(1, 282) = 523.61. The paired t-test gives t = 22.88, and t² = 523.61: the same test. With only two levels, sphericity can't be violated (there's just one set of differences).

</div></details>

**3. Collapsing levels.** Run the CRMHL repeated-measures ANOVA on stigma with only two levels: the start score vs the average of the end and follow-up scores. What happens to F and to the sphericity problem?

<details class="check"><summary>Answer</summary><div>



F(1, 265) = 70.91. With two levels, there's only one set of differences, so sphericity no longer applies: no correction is needed.

</div></details>

## Summary

- In **repeated-measures ANOVA**, the same cases appear in every condition (**within subjects**). It removes stable **individual differences** from the error term, so it's usually much more powerful than a between-groups ANOVA of the same scores.
- Sums of squares: SS~Total~ = SS~Condition~ + SS~Participants~ + SS~Resid~. The residual is the participant × condition interaction. F = (SS~Cond~ ÷ (C − 1)) ÷ (SS~Resid~ ÷ [(P − 1)(C − 1)]). There's no F test for participants.
- Effect sizes: η² (partial, without individual differences) and **generalized η² (η²~G~)**, which keeps them in and is fairer for comparing studies.
- Design issues: **carryover** effects (handle with **counterbalancing**), or use **matched groups** (a **randomized blocks design**).
- Extra assumptions: **homogeneity of covariance** and **sphericity** (equal variances of all the pairwise differences). The test is **not robust** to violations. Check with **Mauchly's W**; correct with **Greenhouse-Geisser** or **Huynh-Feldt**. Collapsing levels or bigger samples can help.
- **Mixed designs** have both between-subjects and within-subjects factors. Between-subjects effects are tested against differences between participants; within-subjects effects against the residual.
- In R: `afex::aov_ez(id = , dv = , data = , within = , between = )`, with `emmeans` for follow-ups.

## Page 8: Your project: a real question, start to finish

::: {.qwords}
**New words on this page**

- **Friedman's ANOVA:** A rank-based replacement for repeated-measures ANOVA.
:::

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
w17 <- survey |>
  select(student_id, condition, stigma_pre, stigma_post) |>
  inner_join(fu17, by = "student_id") |>         # add the follow-up scores
  drop_na() |>
  filter(condition == "CRMHL")
p17 <- w17 |>
  pivot_longer(c(stigma_pre, stigma_post, stigma_followup), names_to = "time", values_to = "stigma") |>   # one row per student per time
  mutate(id = factor(student_id),
         time = factor(time, levels = c("stigma_pre", "stigma_post", "stigma_followup"), labels = c("Before", "After", "Later")))
nrow(w17)
```



```{.output}
[1] 266
```



```{.r}
p17 |> group_by(time) |> summarise(mean = mean(stigma))
```



```{.output}
# A tibble: 3 × 2
  time    mean
  <fct>  <dbl>
1 Before  2.84
2 After   2.45
3 Later   2.51
```



**What we see:** 266 CRMHL students have all three scores. Average stigma goes from 2.84 before, to 2.45 right after, to 2.51 six months later.

*Check: every student measured at every time?* Yes, because we kept only students with all three. **Passes.**

*Check: roughly normal at each time, no wild outliers?*



```{.r}
ggplot(p17, aes(time, stigma)) + geom_boxplot() + labs(x = NULL, y = "Stigma")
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
- *Roughly normal at each time point, or many students:* Use the Friedman test: `friedman.test()` (Chapter 21).
- *Sphericity: the differences between every pair of times have similar spread:* Apply the **Greenhouse–Geisser correction** (afex reports it as `GG`), which shrinks the df. It's safest to report it anyway.
- *No extreme outliers:* Check for typos; report with and without them.

:::
::::

::: {.qwrong}
**What could go wrong?** **Forgetting sphericity.** Skip the correction and your F-test gets overconfident, raising false alarms. Use Greenhouse–Geisser (or a multilevel model) and within-person error bars.
:::

::: {.qnext}
**Next chapter:** Chapter 20 shows how to mix between-group and repeated-measures factors (mixed designs).

[Go to Chapter 20 →](18-mixed-designs.html)
:::
