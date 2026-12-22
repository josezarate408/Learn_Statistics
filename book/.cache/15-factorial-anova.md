

Chapter 13 compared groups defined by **one** factor. Real studies often have two or more: a program **and** a family background, or a program measured at **several times**. This chapter covers two extensions of ANOVA:

- **Factorial ANOVA**: two or more grouping factors at once, and whether they **interact**.
- **Repeated-measures ANOVA**: the same people measured more than once.

## Two factors at once

Imagine a tutoring study. Students are randomly given **tutoring or not**, and they also differ in whether they **started the term behind** or not. That's a **2 × 2 design**: two factors, each with two levels, giving four **cells**.

A factorial ANOVA answers three questions with one model:

1. **Main effect of tutoring**: averaging over starting level, does tutoring help?
2. **Main effect of starting level**: averaging over tutoring, do students who started behind score differently?
3. **Interaction**: does the effect of tutoring **depend on** starting level?

### What an interaction looks like

The interaction is usually the most interesting question. The clearest way to see one is an **interaction plot**: one factor on the x-axis, a line for each level of the other factor.



![Three made-up results for the tutoring study. Left: parallel lines, so no interaction: tutoring adds the same 10 points for everyone. Middle: tutoring helps students who started behind much more. Right: a crossover, where tutoring helps one group and slightly hurts the other.](figures/ch15-interplots-1.png)



::: {.box .plain}
**Parallel lines = no interaction. Lines that are not parallel = an interaction.** An interaction means "it depends": the effect of one factor depends on the level of the other.
:::

::: {.box .mistake}
**When there's an interaction, main effects can mislead.** In the crossover panel, the "average effect of tutoring" is near zero, yet tutoring matters a lot; it just helps one group and not the other. Interpret the interaction first.
:::

### The model

A two-way ANOVA splits the between-groups variation into three parts:

$$SS_{\text{total}} = SS_A + SS_B + SS_{A \times B} + SS_{\text{within}}$$

Each part gets its own F ratio (its mean square divided by $MS_{\text{within}}$) and its own p-value. In R, `A * B` is shorthand for "A + B + A:B" (both main effects plus the interaction).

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





```{.r}
ggplot(subset(survey, !is.na(help_intent)), aes(condition, help_intent, colour = fg, group = fg)) +
  stat_summary(fun = mean, geom = "line", linewidth = 1.2, position = position_dodge(0.1)) +
  stat_summary(fun.data = mean_cl_normal, geom = "pointrange", position = position_dodge(0.1)) +
  scale_colour_manual(values = c(blue, orange), name = NULL) + labs(x = NULL, y = "Willingness (1–7)") + theme(legend.position = "bottom")
```



![Mean willingness to seek help (with 95% CIs) by condition and family background. The lines are nearly parallel: the program helps both groups by a similar amount.](figures/ch15-realint-1.png)



Reading the table:

- **condition**: a large main effect. CRMHL students are more willing to seek help.
- **fg**: first-generation students score a little higher, but p is about .08, so the evidence is weak.
- **condition:fg**: no sign of an interaction (p ≈ .47). The program seems to help both groups similarly.

That last result matters for equity research: a program that works equally well for first-generation students is good news. But "no significant interaction" is not proof of **no** interaction. Interactions need much larger samples to detect than main effects, so a study can easily miss a real one.

### Effect sizes

For factorial designs, people usually report **partial eta squared**: each effect's SS divided by (that effect's SS + the within-groups SS). It answers "how much of the variation **not explained by the other factors** does this effect explain?"

$$\eta^2_p = \frac{SS_{\text{effect}}}{SS_{\text{effect}} + SS_{\text{within}}}$$



```{.r}
tab <- summary(fit)[[1]]
ss <- tab[["Sum Sq"]]; within <- ss[length(ss)]
round(ss[-length(ss)] / (ss[-length(ss)] + within), 3)
```



```{.output}
[1] 0.053 0.006 0.001
```



## Unbalanced designs

In our 2 × 2 table the cells have different sizes: there are more continuing-gen than first-gen students. When cell sizes differ, the factors are slightly **correlated**, and the SS can be split in more than one way:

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



With almost-balanced data like ours, the types barely differ. With badly unbalanced data they can disagree a lot, so always say which type you used.

## Following up

When an interaction **is** significant, test **simple effects**: the effect of one factor at each level of the other (for example, the program's effect separately for first-gen and continuing-gen students). The `emmeans` package makes this easy:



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



The program effect is about 0.7 points for continuing-gen students and about 0.5 for first-gen students: similar, as the parallel lines showed.

## Repeated measures: the same people over time

The study measured stigma **before** the program, right **after** it, and again at a **six-month follow-up**. Each student contributes three scores. A regular ANOVA would treat these as 3 × 600 separate people, which is wrong: scores from the same student are related.

::: {.box .analogy}
Think of weighing yourself on three bathroom scales. Your three readings are all near **your** weight, because they share you. Repeated-measures ANOVA recognizes that each person has their own baseline, removes it, and judges change against how much each person **varies around their own average**. That's usually much less noisy than comparing different people, so repeated-measures designs are powerful.
:::

### Getting the data into long format

Repeated-measures analysis needs **long** data: one row per student per time point (Chapter 4).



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



### A mixed design

**Time** is a **within-subjects** factor (everyone is measured at all three times). **Condition** is a **between-subjects** factor (each student is in one condition). A design with both is called a **mixed** (or split-plot) ANOVA. The key question is the **time × condition interaction**: does stigma change differently over time in the two conditions?



```{.r}
ggplot(long, aes(time, stigma, colour = condition, group = condition)) +
  stat_summary(fun = mean, geom = "line", linewidth = 1.2) + stat_summary(fun.data = mean_cl_normal, geom = "pointrange") +
  scale_colour_manual(values = c(grey, blue), name = NULL) + labs(x = NULL, y = "Mean stigma (1–5)") + theme(legend.position = "bottom")
```



![Average stigma at three time points. Control barely moves; CRMHL drops after the program and drifts slightly back up by six months, but stays well below where it started.](figures/ch15-timeplot-1.png)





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



The **condition:time** interaction is clearly significant: stigma changes much more over time in the CRMHL group than in control. That's exactly the pattern a working program should create. `ges` is **generalized eta squared**, an effect size designed for designs with within-subjects factors. Its values look small because they compare against **all** the variation, including big differences between students; small-looking values are normal in designs like this.

### Sphericity

Repeated-measures ANOVA has one extra assumption: **sphericity**. It says that the variance of the **differences** between every pair of time points is about the same (Before−After, After−6 months, Before−6 months). When it's violated, the p-values are too small. The fix is a **correction** that shrinks the degrees of freedom: **Greenhouse–Geisser** (GG) is the cautious standard, and `afex` applies it automatically (look for "GG" or "Sphericity correction method" in the output). With only two time points, sphericity can't be violated.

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



In the CRMHL group, stigma drops by about 0.39 points from Before to After, creeps back up by about 0.06 by 6 months, and is still about 0.33 points lower than Before. Some fade-out, but most of the effect lasts. The control group drifts down only slightly (about 0.1 point over the whole period), a common pattern when students simply get used to a questionnaire.

### When assumptions fail: the Friedman test

The rank-based alternative for one within-subjects factor is the **Friedman test** (the repeated-measures cousin of Kruskal–Wallis):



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



::: {.box .remember}
**A more flexible option**: repeated-measures ANOVA drops any student with even one missing time point, and it can't handle students nested in schools. **Mixed-effects (multilevel) models** (Chapter 20) handle both, which is why many researchers now prefer them for longitudinal data.
:::

## Reporting

> A 2 (condition) × 3 (time) mixed ANOVA with Greenhouse–Geisser correction showed a significant condition × time interaction for stigma. Stigma remained stable in control schools but fell after the program in CRMHL schools and stayed below baseline at the six-month follow-up.

## Summary

- **Factorial ANOVA** tests two or more factors at once: a **main effect** for each, plus their **interaction**.
- An **interaction** means the effect of one factor **depends on** the other; in a plot, the lines aren't parallel. Interpret it before main effects.
- **Partial eta squared** is the usual effect size; failing to find an interaction is not proof there isn't one.
- With **unbalanced** cells, Type I, II and III SS can differ; say which you used (Type II is a good default without an interaction).
- Follow up interactions with **simple effects** (`emmeans`).
- **Repeated-measures ANOVA** uses each person as their own control; data must be in **long format**.
- A **mixed** design has within- and between-subjects factors; its key test is usually the interaction.
- Check **sphericity** and use the **Greenhouse–Geisser** correction. The **Friedman test** is the rank-based alternative.
