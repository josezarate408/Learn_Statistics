

Chapter 13 compared groups defined by **one** factor. Real studies often have two or more: a program **and** a family background, or a program measured at **several times**. This chapter covers two extensions of ANOVA:

- **Factorial ANOVA**: two or more grouping factors at once, and whether they **interact**.
- **Repeated-measures ANOVA**: the same people measured more than once.

## Two factors at once

Imagine a tutoring study. Students are randomly given **tutoring or not**, and they also differ in whether they **started the term behind** or not. That's a **2 × 2 design**: two factors, each with two levels, giving four **cells**.

::: {.box .analogy}
Think of a plant experiment: some plants get fertilizer and some don't, and some sit in sun and some in shade. Two dials, four combinations. A two-way design lets you study both dials at once and see whether they work together.

**Remember:** factorial design = every combination of two (or more) factors.
:::

A factorial ANOVA answers three questions with one model:

1. **Main effect of tutoring**: averaging over starting level, does tutoring help?
2. **Main effect of starting level**: averaging over tutoring, do students who started behind score differently?
3. **Interaction**: does the effect of tutoring **depend on** starting level?

::: {.box .worked}
Practice data: average test scores in a 2 × 2 tutoring study. On track: **no tutoring 71, tutoring 81**. Started behind: **no tutoring 56, tutoring 76**. (Two students per cell; scores within each cell are 1 point either side of the mean.)

**Problem.** Compute both main effects.

1. Tutoring main effect: average with tutoring $= (81 + 76)/2 = 78.5$; without $= (71 + 56)/2 = 63.5$. Effect $= 78.5 - 63.5 = 15$ points.
2. Starting-level main effect: on track $= (71 + 81)/2 = 76$; behind $= (56 + 76)/2 = 66$. Effect $= 10$ points.

**Answer:** Averaging over the other factor, tutoring adds 15 points and being on track adds 10.
:::

### What an interaction looks like

The interaction is usually the most interesting question. The clearest way to see one is an **interaction plot**: one factor on the x-axis, a line for each level of the other factor.

::: {.box .analogy}
Fertilizer helps a lot in the sun but barely helps in the shade. That's an **interaction**: the effect of one dial depends on where the other dial is set. On an interaction plot, it shows up as lines that aren't parallel.

**Remember:** interaction = "it depends"; non-parallel lines.
:::



![Three made-up results for the tutoring study. Left: parallel lines, so no interaction: tutoring adds the same 10 points for everyone. Middle: tutoring helps students who started behind much more. Right: a crossover, where tutoring helps one group and slightly hurts the other.](figures/ch15-interplots-1.png)



::: {.box .plain}
**Parallel lines = no interaction. Lines that are not parallel = an interaction.** An interaction means "it depends": the effect of one factor depends on the level of the other.
:::

::: {.box .mistake}
**When there's an interaction, main effects can mislead.** In the crossover panel, the "average effect of tutoring" is near zero, yet tutoring matters a lot; it just helps one group and not the other. Interpret the interaction first.
:::

::: {.box .worked}
Practice data: average test scores in a 2 × 2 tutoring study. On track: **no tutoring 71, tutoring 81**. Started behind: **no tutoring 56, tutoring 76**. (Two students per cell; scores within each cell are 1 point either side of the mean.)

**Problem.** Is there an interaction? Compute the "difference of differences."

1. Tutoring effect for on-track students: $81 - 71 = 10$.
2. Tutoring effect for students who started behind: $76 - 56 = 20$.
3. Difference of differences: $20 - 10 = 10$. If it were 0, the lines would be parallel.



```{.r}
cm <- data.frame(tut = rep(c("No tutoring", "Tutoring"), 2), start = rep(c("On track", "Behind"), each = 2), score = c(71, 81, 56, 76))
ggplot(cm, aes(tut, score, colour = start, group = start)) + geom_line(linewidth = 1.2) + geom_point(size = 3) +
  scale_colour_manual(values = c(orange, blue), name = NULL) + labs(x = NULL, y = "Mean score")
```



![](figures/ch15-wk-int15-1.png)



**The code:**

One line per starting group (`group = start`) joining its two means.


**Answer:** Yes: tutoring helps students who started behind twice as much (20 vs 10 points). The lines aren't parallel.
:::

### The model

A two-way ANOVA splits the between-groups variation into three parts:

::: {.box .analogy}
Back to the variation pie. In a two-way ANOVA the explained part is cut into three slices: one for each factor (the main effects) and one for their teamwork (the interaction).

**Remember:** two-way ANOVA = main effect A + main effect B + A × B interaction + noise.
:::

$$SS_{\text{total}} = SS_A + SS_B + SS_{A \times B} + SS_{\text{within}}$$

Each part gets its own F ratio (its mean square divided by $MS_{\text{within}}$) and its own p-value. In R, `A * B` is shorthand for "A + B + A:B" (both main effects plus the interaction).

::: {.box .worked}
Practice data: average test scores in a 2 × 2 tutoring study. On track: **no tutoring 71, tutoring 81**. Started behind: **no tutoring 56, tutoring 76**. (Two students per cell; scores within each cell are 1 point either side of the mean.)

**Problem.** Run the two-way ANOVA on the 8 scores.



```{.r}
tut15 <- data.frame(tut = rep(c("no", "yes"), each = 2, times = 2), start = rep(c("on", "behind"), each = 4),
                    score = c(70, 72, 80, 82, 55, 57, 75, 77))
summary(aov(score ~ tut * start, data = tut15))
```



```{.output}
            Df Sum Sq Mean Sq F value   Pr(>F)    
tut          1    450     450     225 0.000115 ***
start        1    200     200     100 0.000562 ***
tut:start    1     50      50      25 0.007490 ** 
Residuals    4      8       2                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



**The code:**

`rep(..., each = 2, times = 2)` builds the design. `tut * start` fits both main effects and the interaction.


1. Each effect has its own SS, F and p.
2. Within-cell variability is tiny ($MS_{\text{within}} = 2$), so every effect is significant, including the interaction, F(1, 4) = 25, p = .007.

**Answer:** Main effects of tutoring and starting level, plus a significant interaction.
:::

## A real two-way ANOVA

Does the CRMHL program's effect on willingness to seek help differ for first-generation and continuing-generation students?



```{.r}
with(survey, round(tapply(help_intent, list(condition, fg), mean, na.rm = TRUE), 2))
```



```{.output}
        continuing-gen first-gen
control           4.33      4.60
CRMHL             5.00      5.11
```



```{.r}
fit <- aov(help_intent ~ condition * fg, data = survey)
summary(fit)
```



```{.output}
              Df Sum Sq Mean Sq F value   Pr(>F)    
condition      1   47.2   47.19  29.754 7.53e-08 ***
fg             1    4.7    4.73   2.985   0.0846 .  
condition:fg   1    0.8    0.83   0.522   0.4703    
Residuals    531  842.1    1.59                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
65 observations deleted due to missingness
```



::: {.box .code}
Here's what each part does:

- `with(survey, ...)` lets you write column names without `survey$`.
- `tapply(help_intent, list(condition, fg), mean)` averages willingness for every condition × family-background combination, giving a 2 × 2 table of means.
- `aov(help_intent ~ condition * fg)`: the `*` means both main effects **and** their interaction (`condition:fg` in the output).
:::




```{.r}
ggplot(subset(survey, !is.na(help_intent)), aes(condition, help_intent, colour = fg, group = fg)) +
  stat_summary(fun = mean, geom = "line", linewidth = 1.2, position = position_dodge(0.1)) +
  stat_summary(fun.data = mean_cl_normal, geom = "pointrange", position = position_dodge(0.1)) +
  scale_colour_manual(values = c(blue, orange), name = NULL) + labs(x = NULL, y = "Willingness (1–7)") + theme(legend.position = "bottom")
```



![Mean willingness to seek help (with 95% CIs) by condition and family background. The lines are nearly parallel: the program helps both groups by a similar amount.](figures/ch15-realint-1.png)



::: {.box .code}
Here's what each part does:

- `colour = fg, group = fg` draws one line per family-background group.
- The first `stat_summary()` joins the group means with lines; the second draws each mean with its 95% CI (`pointrange`).
- `position_dodge(0.1)` nudges the two groups slightly apart so they don't overlap.
:::


Reading the table:

- **condition**: a large main effect. CRMHL students are more willing to seek help.
- **fg**: first-generation students score a little higher, but p is about .08, so the evidence is weak.
- **condition:fg**: no sign of an interaction (p ≈ .47). The program seems to help both groups similarly.

That last result matters for equity research: a program that works equally well for first-generation students is good news. But "no significant interaction" is not proof of **no** interaction. Interactions need much larger samples to detect than main effects, so a study can easily miss a real one.

::: {.box .story}


**Meet two pairs of students.** Pair 1: two continuing-generation students, one in a CRMHL school, one in a control school. The CRMHL student is about 0.67 points more willing. Pair 2: two first-generation students, one in each kind of school. The CRMHL student is about 0.51 points more willing.

**What "no interaction" means:** the program's boost is about the same size in both pairs (0.67 vs 0.51). If the boost were big for one pair and tiny for the other, that would be an interaction: "it depends on who you are."

**Picture it:** a fertilizer that makes plants grow about the same extra amount whether they're in the sun or the shade. No interaction means the fertilizer works the same everywhere.

**In plain words:** the program raised willingness to seek help by a similar amount for first-generation and continuing-generation students.
:::

::: {.box .worked}
**Problem.** The survey's cell means for willingness are: control continuing-gen 4.33, control first-gen 4.60, CRMHL continuing-gen 5.00, CRMHL first-gen 5.11. Compute the program effect in each group and the difference of differences.

1. Continuing-gen: $5.00 - 4.33 = 0.67$.
2. First-gen: $5.11 - 4.60 = 0.51$.
3. Difference: $0.67 - 0.51 = 0.16$, small.

**Answer:** The program helps both groups by roughly the same amount, which matches the non-significant interaction (p = .47).
:::

### Effect sizes

For factorial designs, people usually report **partial eta squared**: each effect's SS divided by (that effect's SS + the within-groups SS). It answers "how much of the variation **not explained by the other factors** does this effect explain?"

::: {.box .analogy}
Partial η² is like judging each player's contribution after setting aside what the other players did: each effect's slice, compared with the slice it shares with the unexplained noise only.

**Remember:** partial η² = effect SS ÷ (effect SS + error SS).
:::

$$\eta^2_p = \frac{SS_{\text{effect}}}{SS_{\text{effect}} + SS_{\text{within}}}$$



```{.r}
tab <- summary(fit)[[1]]
ss <- tab[["Sum Sq"]]; within <- ss[length(ss)]
round(ss[-length(ss)] / (ss[-length(ss)] + within), 3)
```



```{.output}
[1] 0.053 0.006 0.001
```



::: {.box .code}
Here's what each part does:

- `tab` is the ANOVA table and `ss` its sums of squares. The last one (`ss[length(ss)]`) is the within-groups (residual) SS.
- `ss[-length(ss)]` means "all but the last": the effects. Each is divided by itself plus the within SS, which gives partial η².
:::


::: {.box .worked}
Practice data: average test scores in a 2 × 2 tutoring study. On track: **no tutoring 71, tutoring 81**. Started behind: **no tutoring 56, tutoring 76**. (Two students per cell; scores within each cell are 1 point either side of the mean.)

**Problem.** With SS tutoring = 450, SS start = 200, SS interaction = 50 and SS within = 8, compute partial $\eta^2$ for each.

1. Tutoring: $450/(450 + 8) = 0.98$.
2. Start: $200/(200 + 8) = 0.96$.
3. Interaction: $50/(50 + 8) = 0.86$.

**Answer:** All huge, because the made-up within-cell noise is tiny. Real data rarely look like this.
:::

## Unbalanced designs

In our 2 × 2 table the cells have different sizes: there are more continuing-gen than first-gen students. When cell sizes differ, the factors are slightly **correlated**, and the SS can be split in more than one way:

::: {.box .analogy}
When cell sizes differ, the two factors overlap a little, like two friends who both helped carry a couch. Who gets credit for the shared lifting depends on how you count. Type I counts in order (whoever is listed first gets the shared part); Type II gives each factor credit only for what it did beyond the other.

**Remember:** with unequal cell sizes, use Type II tests (`car::Anova`) so the order doesn't matter.
:::

- **Type I** (sequential): each factor gets credit for what it explains **after** the factors listed before it. Changing the order changes the answer. This is what `aov()` and `anova()` do.
- **Type II**: each main effect is tested **after** the other main effect (ignoring the interaction). A good default when there's no interaction.
- **Type III**: each effect is tested after **all** others, including the interaction. Common in SPSS. Needs special contrast settings to be meaningful.



```{.r}
summary(aov(help_intent ~ fg * condition, data = survey))   # order swapped: Type I SS change
```



```{.output}
              Df Sum Sq Mean Sq F value   Pr(>F)    
fg             1    7.6    7.63   4.812   0.0287 *  
condition      1   44.3   44.29  27.927 1.84e-07 ***
fg:condition   1    0.8    0.83   0.522   0.4703    
Residuals    531  842.1    1.59                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
65 observations deleted due to missingness
```



```{.r}
car::Anova(lm(help_intent ~ condition * fg, data = survey), type = 2)
```



```{.output}
Anova Table (Type II tests)

Response: help_intent
             Sum Sq  Df F value    Pr(>F)    
condition     44.29   1 27.9270 1.842e-07 ***
fg             4.73   1  2.9850   0.08462 .  
condition:fg   0.83   1  0.5219   0.47035    
Residuals    842.10 531                      
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



::: {.box .code}
Here's what each part does:

- Line 1 lists the factors in the opposite order. With unequal group sizes, `summary(aov())` (Type I) gives different sums of squares when the order changes.
- `car::Anova(..., type = 2)` from the car package gives Type II tests, which don't depend on the order.
:::


With almost-balanced data like ours, the types barely differ. With badly unbalanced data they can disagree a lot, so always say which type you used.

::: {.box .worked}
**Problem.** Why does the order of factors in `aov()` matter when cells have different sizes?

1. With unequal cells, the two factors are correlated (e.g., more first-gen students in one condition).
2. Type I SS gives the **first** factor credit for any overlap.
3. Swap the order and the overlap moves to the other factor, changing both SSs.

**Answer:** Use Type II SS (`car::Anova(model, type = 2)`) so each main effect is tested after the other, and the order no longer matters.
:::

## Following up

When an interaction **is** significant, test **simple effects**: the effect of one factor at each level of the other (for example, the program's effect separately for first-gen and continuing-gen students). The `emmeans` package makes this easy:

::: {.box .analogy}
A significant interaction says "it depends." Simple effects answer "depends how?" They're like checking the fertilizer's effect separately in the sunny bed and in the shady bed.

**Remember:** simple effects = the effect of one factor at each level of the other.
:::



```{.r}
library(emmeans)
emm <- emmeans(lm(help_intent ~ condition * fg, data = survey), ~ condition | fg)
pairs(emm)
```



```{.output}
fg = continuing-gen:
 contrast        estimate    SE  df t.ratio p.value
 control - CRMHL   -0.667 0.165 531  -4.048  0.0001

fg = first-gen:
 contrast        estimate    SE  df t.ratio p.value
 control - CRMHL   -0.508 0.146 531  -3.473  0.0006
```



::: {.box .code}
Here's what each part does:

- `library(emmeans)` switches on the emmeans package (estimated marginal means).
- `~ condition | fg` asks for the condition means **separately within each** family-background group (read `|` as "within").
- `pairs(emm)` compares CRMHL with control inside each group: the simple effects.
:::


The program effect is about 0.7 points for continuing-gen students and about 0.5 for first-gen students: similar, as the parallel lines showed.

::: {.box .worked}
Practice data: average test scores in a 2 × 2 tutoring study. On track: **no tutoring 71, tutoring 81**. Started behind: **no tutoring 56, tutoring 76**. (Two students per cell; scores within each cell are 1 point either side of the mean.)

**Problem.** The interaction is significant. Test the simple effect of tutoring separately for each starting level.



```{.r}
tut15 <- data.frame(tut = rep(c("no", "yes"), each = 2, times = 2), start = rep(c("on", "behind"), each = 4),
                    score = c(70, 72, 80, 82, 55, 57, 75, 77))
emmeans::emmeans(lm(score ~ tut * start, data = tut15), pairwise ~ tut | start)$contrasts
```



```{.output}
start = behind:
 contrast estimate   SE df t.ratio p.value
 no - yes      -20 1.41  4 -14.142  0.0001

start = on:
 contrast estimate   SE df t.ratio p.value
 no - yes      -10 1.41  4  -7.071  0.0021
```



**The code:**

`pairwise ~ tut | start` compares tutoring yes vs no within each starting level; `$contrasts` shows just those comparisons.


**Answer:** Tutoring adds 20 points for students who started behind and 10 for on-track students; both effects are significant here. Report the simple effects, not just "tutoring helps by 15."
:::

## Repeated measures: the same people over time

The study measured stigma **before** the program, right **after** it, and again at a **six-month follow-up**. Each student contributes three scores. A regular ANOVA would treat these as 3 × 600 separate people, which is wrong: scores from the same student are related.

::: {.box .analogy}
Think of weighing yourself on three bathroom scales. Your three readings are all near **your** weight, because they share you. Repeated-measures ANOVA recognizes that each person has their own baseline, removes it, and judges change against how much each person **varies around their own average**. That's usually much less noisy than comparing different people, so repeated-measures designs are powerful.
:::

::: {.box .worked}
**Problem.** Four students rate stress at three times:

| Student | Week 1 | Week 2 | Week 3 |
|---|---|---|---|
| 1 | 3 | 2 | 2 |
| 2 | 4 | 3 | 3 |
| 3 | 2 | 2 | 1 |
| 4 | 3 | 2 | 2 |

Compute the time means. Why not use a regular one-way ANOVA?

1. Week means: $12/4 = 3$, $9/4 = 2.25$, $8/4 = 2$.
2. Student 2 is high every week, student 3 low every week. A regular ANOVA would count those stable person differences as noise.

**Answer:** Means 3, 2.25, 2. Repeated-measures ANOVA removes each student's baseline, so it can detect the drop with only 4 students.
:::

### Getting the data into long format

Repeated-measures analysis needs **long** data: one row per student per time point (Chapter 4).

::: {.box .analogy}
It's the gradebook again (Chapter 4): instead of one row per student with three columns of scores, write one line per measurement, like a diary entry: "student 12, before, 3.5."

**Remember:** repeated measures need long data: one row per person per time.
:::



```{.r}
fu <- read.csv("school_followup.csv")
wide <- merge(survey[, c("student_id", "school_id", "condition", "stigma_pre", "stigma_post")], fu, by = "student_id")
wide <- na.omit(wide)
long <- tidyr::pivot_longer(wide, c(stigma_pre, stigma_post, stigma_followup), names_to = "time", values_to = "stigma")
long$time <- factor(long$time, levels = c("stigma_pre", "stigma_post", "stigma_followup"), labels = c("Before", "After", "6 months"))
nrow(wide); head(long, 6)
```



```{.output}
[1] 520
```



```{.output}
# A tibble: 6 × 5
  student_id school_id condition time     stigma
  <chr>      <chr>     <fct>     <fct>     <dbl>
1 ID001      S01       control   Before     3   
2 ID001      S01       control   After      2.75
3 ID001      S01       control   6 months   3   
4 ID002      S01       control   Before     4.25
5 ID002      S01       control   After      4   
6 ID002      S01       control   6 months   4.25
```



::: {.box .code}
Here's what each part does:

- `read.csv()` loads the follow-up file.
- `merge(..., by = "student_id")` joins the two files, matching students by ID.
- `na.omit()` drops students missing any measurement.
- `tidyr::pivot_longer()` stacks the three stigma columns into one, with a `time` column saying which measurement it was.
- `factor(..., labels = ...)` renames the times to Before, After and 6 months, in order.
- The last line shows how many students remain and the first 6 rows of the long table.
:::


::: {.box .worked}
**Problem.** Reshape the 4 × 3 stress table into long format.



```{.r}
stress <- data.frame(id = 1:4, wk1 = c(3, 4, 2, 3), wk2 = c(2, 3, 2, 2), wk3 = c(2, 3, 1, 2))
stress_long <- tidyr::pivot_longer(stress, c(wk1, wk2, wk3), names_to = "week", values_to = "stress")
head(stress_long, 6)
```



```{.output}
# A tibble: 6 × 3
     id week  stress
  <int> <chr>  <dbl>
1     1 wk1        3
2     1 wk2        2
3     1 wk3        2
4     2 wk1        4
5     2 wk2        3
6     2 wk3        3
```



```{.r}
nrow(stress_long)
```



```{.output}
[1] 12
```



**The code:**

`pivot_longer()` stacks the three week columns: 4 students × 3 weeks = 12 rows.


**Answer:** 12 rows: one per student per week, with columns `id`, `week`, `stress`.
:::

### A mixed design

**Time** is a **within-subjects** factor (everyone is measured at all three times). **Condition** is a **between-subjects** factor (each student is in one condition). A design with both is called a **mixed** (or split-plot) ANOVA. The key question is the **time × condition interaction**: does stigma change differently over time in the two conditions?

::: {.box .analogy}
Think of a diet study where everyone is weighed every month (within-subjects: time) but half the people are on each diet (between-subjects: diet). The key question isn't "did weight change?" but "did weight change **differently** on the two diets?"

**Remember:** mixed design = within (time) + between (group); look at the interaction.
:::



```{.r}
ggplot(long, aes(time, stigma, colour = condition, group = condition)) +
  stat_summary(fun = mean, geom = "line", linewidth = 1.2) + stat_summary(fun.data = mean_cl_normal, geom = "pointrange") +
  scale_colour_manual(values = c(grey, blue), name = NULL) + labs(x = NULL, y = "Mean stigma (1–5)") + theme(legend.position = "bottom")
```



![Average stigma at three time points. Control barely moves; CRMHL drops after the program and drifts slightly back up by six months, but stays well below where it started.](figures/ch15-timeplot-1.png)



::: {.box .code}
One line per condition joining the mean at each time (`stat_summary(fun = mean, geom = "line")`), plus each mean with its 95% CI (`pointrange`).
:::




```{.r}
rm_fit <- afex::aov_ez(id = "student_id", dv = "stigma", data = long, within = "time", between = "condition")
```



```{.output .msg}
Contrasts set to contr.sum for the following variables: condition
```



```{.r}
rm_fit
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



::: {.box .code}
`afex::aov_ez()` runs a mixed ANOVA. You name the ID column, the outcome (`dv`), the within-subjects factor (`time`, measured on everyone) and the between-subjects factor (`condition`). It applies the sphericity correction automatically.
:::


The **condition:time** interaction is clearly significant: stigma changes much more over time in the CRMHL group than in control. That's exactly the pattern a working program should create. `ges` is **generalized eta squared**, an effect size designed for designs with within-subjects factors. Its values look small because they compare against **all** the variation, including big differences between students; small-looking values are normal in designs like this.

::: {.box .story}


**Meet Maria and Jay.** Maria is in a CRMHL school, Jay in a control school, and both were measured three times. A typical CRMHL student's stigma went 2.84 → 2.45 → 2.51 (before, after, 6 months). A typical control student's went 2.94 → 2.88 → 2.83.

**What the interaction means:** the two students' paths over time are different. Maria's stigma dropped after the program and mostly stayed down; Jay's barely moved. "Condition × time" asks whether the change over time **depends on** the condition, and here it does.

**Picture it:** two people tracking their weight over a year, one who started an exercise program and one who didn't. What matters isn't where they started but whether their lines move differently.

**In plain words:** stigma fell after the program in CRMHL schools and stayed lower six months later, while it stayed about the same in control schools.
:::

::: {.box .worked}
**Problem.** Run the repeated-measures ANOVA on the stress data.



```{.r}
stress <- data.frame(id = 1:4, wk1 = c(3, 4, 2, 3), wk2 = c(2, 3, 2, 2), wk3 = c(2, 3, 1, 2))
stress_long <- tidyr::pivot_longer(stress, c(wk1, wk2, wk3), names_to = "week", values_to = "stress")
summary(aov(stress ~ week + Error(factor(id) / week), data = stress_long))
```



```{.output}

Error: factor(id)
          Df Sum Sq Mean Sq F value Pr(>F)
Residuals  3   4.25   1.417               

Error: factor(id):week
          Df Sum Sq Mean Sq F value  Pr(>F)   
week       2  2.167  1.0833      13 0.00659 **
Residuals  6  0.500  0.0833                   
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



**The code:**

`Error(factor(id) / week)` tells `aov()` that each student was measured every week, so it separates student-to-student differences from the week effect.


1. The "Error: factor(id)" stratum holds the differences **between** students (SS 4.25), set aside.
2. The week effect is tested against the much smaller within-student error: F(2, 6) = 13, p = .007.

**Answer:** Stress dropped significantly over the three weeks. Add a between-subjects factor (like condition) to make it a mixed design.
:::

### Sphericity

Repeated-measures ANOVA has one extra assumption: **sphericity**. It says that the variance of the **differences** between every pair of time points is about the same (Before−After, After−6 months, Before−6 months). When it's violated, the p-values are too small. The fix is a **correction** that shrinks the degrees of freedom: **Greenhouse–Geisser** (GG) is the cautious standard, and `afex` applies it automatically (look for "GG" or "Sphericity correction method" in the output). With only two time points, sphericity can't be violated.

::: {.box .analogy}
Sphericity asks that every pair of time points be about equally "wobbly" in how people change. If one stretch of time is much more unpredictable than the others, the regular F test becomes too trigger-happy, and the Greenhouse–Geisser correction calms it down.

**Remember:** sphericity violated → use the Greenhouse–Geisser correction.
:::

::: {.box .worked}
**Problem.** For the stress data, compute the variance of each pair of week differences.

1. Wk1 − wk2: 1, 1, 0, 1 → variance 0.25.
2. Wk2 − wk3: 0, 0, 1, 0 → variance 0.25.
3. Wk1 − wk3: 1, 1, 1, 1 → variance 0.

**Answer:** The variances (0.25, 0.25, 0) aren't equal, so sphericity is questionable. Software applies the Greenhouse–Geisser correction, which shrinks the df and makes the test more cautious.
:::

### Follow-up comparisons



```{.r}
emm_t <- emmeans(rm_fit, ~ time | condition)
pairs(emm_t, adjust = "holm")
```



```{.output}
condition = control:
 contrast           estimate     SE  df t.ratio p.value
 Before - After       0.0679 0.0421 518   1.612  0.1075
 Before - X6.months   0.1152 0.0471 518   2.446  0.0443
 After - X6.months    0.0472 0.0197 518   2.394  0.0443

condition = CRMHL:
 contrast           estimate     SE  df t.ratio p.value
 Before - After       0.3863 0.0412 518   9.386  <.0001
 Before - X6.months   0.3289 0.0460 518   7.151  <.0001
 After - X6.months   -0.0573 0.0193 518  -2.973  0.0031

P value adjustment: holm method for 3 tests 
```



::: {.box .code}
`emmeans(..., ~ time | condition)` gets the mean at each time within each condition; `pairs(..., adjust = "holm")` compares every pair of times, with Holm's correction for multiple tests.
:::


In the CRMHL group, stigma drops by about 0.39 points from Before to After, creeps back up by about 0.06 by 6 months, and is still about 0.33 points lower than Before. Some fade-out, but most of the effect lasts. The control group drifts down only slightly (about 0.1 point over the whole period), a common pattern when students simply get used to a questionnaire.

::: {.box .worked}
**Problem.** Which weeks differ? Use paired t-tests (and remember to correct for multiple comparisons, e.g. with `p.adjust(..., "holm")`).



```{.r}
stress <- data.frame(wk1 = c(3, 4, 2, 3), wk2 = c(2, 3, 2, 2), wk3 = c(2, 3, 1, 2))
p_raw <- c(w1_w2 = t.test(stress$wk1, stress$wk2, paired = TRUE)$p.value,
           w2_w3 = t.test(stress$wk2, stress$wk3, paired = TRUE)$p.value,
           w1_w3 = NA)
p_raw
```



```{.output}
     w1_w2      w2_w3      w1_w3 
0.05766889 0.39100222         NA 
```



**The code:**

Each `t.test(..., paired = TRUE)$p.value` compares two weeks for the same students; `c(name = value)` labels the p-values.


1. Week 1 vs week 3: every student dropped exactly 1 point, so the differences have zero spread and a t-test can't even be computed (a perfectly consistent drop).
2. Week 1 vs 2 (p ≈ .06) and week 2 vs 3 (p ≈ .39) are not significant on their own with 4 students.

**Answer:** The clear change is week 1 to week 3. With so few students, the overall ANOVA is more convincing than any one pairwise test.
:::

### When assumptions fail: the Friedman test

The rank-based alternative for one within-subjects factor is the **Friedman test** (the repeated-measures cousin of Kruskal–Wallis):

::: {.box .analogy}
Friedman is the finishing-places idea applied over time: within each student, rank their three scores 1st, 2nd and 3rd, then see whether one time point keeps coming out on top.

**Remember:** Friedman = rank-based repeated-measures test.
:::



```{.r}
cr <- subset(wide, condition == "CRMHL")
friedman.test(as.matrix(cr[, c("stigma_pre", "stigma_post", "stigma_followup")]))
```



```{.output}

	Friedman rank sum test

data:  as.matrix(cr[, c("stigma_pre", "stigma_post", "stigma_followup")])
Friedman chi-squared = 68.714, df = 2, p-value =
1.199e-15
```



::: {.box .code}
Here's what each part does:

- `subset()` keeps CRMHL students.
- `friedman.test()` needs a matrix with one row per student and one column per time, so `as.matrix()` converts the three columns.
:::


::: {.box .remember}
**A more flexible option**: repeated-measures ANOVA drops any student with even one missing time point, and it can't handle students nested in schools. **Mixed-effects (multilevel) models** (Chapter 20) handle both, which is why many researchers now prefer them for longitudinal data.
:::

::: {.box .worked}
**Problem.** Use the Friedman test on the stress data.



```{.r}
friedman.test(as.matrix(data.frame(wk1 = c(3, 4, 2, 3), wk2 = c(2, 3, 2, 2), wk3 = c(2, 3, 1, 2))))
```



```{.output}

	Friedman rank sum test

data:  as.matrix(data.frame(wk1 = c(3, 4, 2, 3), wk2 = c(2, 3, 2, 2), wk3 = c(2, 3, 1, 2)))
Friedman chi-squared = 6.5, df = 2, p-value =
0.03877
```



**The code:**

Build the student × week table and pass it to `friedman.test()` as a matrix.


1. Within each student, rank the three weeks (1 = lowest).
2. Week 1 gets the highest rank for every student; the test asks whether rank sums differ more than chance allows.

**Answer:** $\chi^2(2) = 6.5$, p = .039: stress changed over time, without assuming normality.
:::

## Reading the output and writing it in APA 7





### Reading a two-way ANOVA table



```{.r}
summary(fit)
```



```{.output}
              Df Sum Sq Mean Sq F value   Pr(>F)    
condition      1   47.2   47.19  29.754 7.53e-08 ***
fg             1    4.7    4.73   2.985   0.0846 .  
condition:fg   1    0.8    0.83   0.522   0.4703    
Residuals    531  842.1    1.59                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
65 observations deleted due to missingness
```



The table has one row per effect. Read **the interaction first** (`condition:fg`): if it's significant, the main effects need to be interpreted with care, because the effect of one factor depends on the other. Here it isn't (*p* = .47), so the main effects can be read on their own. The `.` beside `fg` marks a *p* between .05 and .10; it's not a significance level to report.

Every effect is tested against the same `Residuals` row, so each *F* has the same second df (531).

::: {.box .apa}
A 2 (condition: control, CRMHL) × 2 (family background: continuing-generation, first-generation) ANOVA on willingness to seek help showed a main effect of condition, *F*(1, 531) = 29.75, *p* < .001, η²~p~ = .053. Neither the main effect of family background, *F*(1, 531) = 2.99, *p* = .085, η²~p~ = .006, nor the interaction, *F*(1, 531) = 0.52, *p* = .470, η²~p~ = .001, was significant.
:::

APA describes a factorial design by listing each factor's number of levels with "×" (a multiplication sign, not the letter x), followed by the factor names in parentheses.

### Reading `afex` mixed-ANOVA output



```{.r}
rm_fit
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



| What R prints | What it means | In APA |
|---|---|---|
| `Anova Table (Type 3 tests)` | How the sums of squares were split (Type III) | Mention in the method if your field expects it |
| `df 1.28, 660.67` | Degrees of freedom **after** the Greenhouse–Geisser correction (that's why they have decimals) | *F*(1.28, 660.67) |
| `MSE` | Mean squared error for that effect | Optional |
| `F` with `***` | The *F* ratio | *F* = 18.46; drop the stars |
| `ges` | Generalized eta squared, the effect size for designs with repeated measures | η²~G~ = .008 |
| `p.value <.001` | Already formatted APA-style | *p* < .001 |
| `Sphericity correction method: GG` | Greenhouse–Geisser was used | Say so in the write-up |

::: {.box .apa}
A 2 (condition) × 3 (time: before, after, 6-month follow-up) mixed ANOVA with Greenhouse–Geisser correction showed a significant condition × time interaction for stigma, *F*(1.28, 660.67) = 18.46, *p* < .001, η²~G~ = .008. Stigma remained stable in control schools but fell after the program in CRMHL schools and stayed below baseline at the six-month follow-up.
:::

::: {.box .mistake}
Report the **corrected** df when you use Greenhouse–Geisser. Writing *F*(2, 1036) when the correction gave *F*(1.28, 660.67) tells readers you used the uncorrected test.
:::

### What the numbers mean in plain words



::: {.box .analogy}
An interaction is a **difference between differences**. Imagine a fertilizer that adds 5 inches to plants in the sun and 1 inch in the shade. The interaction is 5 − 1 = 4 inches: how much the fertilizer's effect **changes** from one setting to the other.

**Remember:** to read an interaction, find the effect in each group, then compare the effects.
:::

::: {.box .meaning}
Here's each part of the two-way and mixed designs, decoded:

| Number | Plain-English meaning |
|---|---|
| Program effect, continuing-generation | CRMHL − control = 5.00 − 4.33 = 0.67 points higher willingness. |
| Program effect, first-generation | 5.11 − 4.60 = 0.51 points higher willingness. |
| Interaction = difference of those effects | 0.67 − 0.51 = 0.16 points. The program helped both groups by a similar amount, which is why the interaction wasn't significant (*p* = .470). |
| Main effect of condition | Averaging over family background, CRMHL students were more willing to seek help. Safe to say **because** the interaction was small. |
| η²~p~ = .053 for condition | Condition explains about 5% of the variation left over after family background is accounted for. |
| Mixed ANOVA interaction | Stigma in control schools: 2.94 → 2.88 → 2.83. In CRMHL schools: 2.84 → 2.45 → 2.51. The significant condition × time interaction means these two paths differ: CRMHL dropped, control barely moved. |
:::

::: {.box .mistake}
When an interaction **is** significant, don't report a main effect on its own as "the program works." The honest summary is "it depends": give the effect separately for each group (the simple effects).
:::

::: {.box .readmore}
- [H.-Y. Kim (2014b)](https://doi.org/10.5395/rde.2014.39.2.143) shows why running a separate one-way ANOVA for each group misses interactions, and how a model with an interaction term differs from one with main effects only.
- [Lakens (2013)](https://doi.org/10.3389/fpsyg.2013.00863) explains partial η² and how effect sizes differ when the same people are measured repeatedly.

**Use them to read:** the interaction row (`condition:fg`) first, then the main effects and their effect sizes.
:::

### Practice

::: {.box .worked}
Practice data: average test scores in a 2 × 2 tutoring study. On track: **no tutoring 71, tutoring 81**. Started behind: **no tutoring 56, tutoring 76**. (Two students per cell; scores within each cell are 1 point either side of the mean.)

**Problem.** Write the results for the tutoring study.

**Answer:** "A 2 (tutoring) × 2 (starting level) ANOVA showed main effects of tutoring, *F*(1, 4) = 225.00, *p* < .001, and starting level, *F*(1, 4) = 100.00, *p* < .001, qualified by an interaction, *F*(1, 4) = 25.00, *p* = .007. Tutoring raised scores by 20 points for students who started behind and by 10 points for students on track."
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

Kim, H.-Y. (2014b). Statistical notes for clinical researchers: Two-way analysis of variance (ANOVA)—exploring possible interaction between factors. *Restorative Dentistry & Endodontics, 39*(2), 143–147. https://doi.org/10.5395/rde.2014.39.2.143

Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology, 4*, Article 863. https://doi.org/10.3389/fpsyg.2013.00863

## Summary

- **Factorial ANOVA** tests two or more factors at once: a **main effect** for each, plus their **interaction**.
- An **interaction** means the effect of one factor **depends on** the other; in a plot, the lines aren't parallel. Interpret it before main effects.
- **Partial eta squared** is the usual effect size; failing to find an interaction is not proof there isn't one.
- With **unbalanced** cells, Type I, II and III SS can differ; say which you used (Type II is a good default without an interaction).
- Follow up interactions with **simple effects** (`emmeans`).
- **Repeated-measures ANOVA** uses each person as their own control; data must be in **long format**.
- A **mixed** design has within- and between-subjects factors; its key test is usually the interaction.
- Check **sphericity** and use the **Greenhouse–Geisser** correction. The **Friedman test** is the rank-based alternative.
