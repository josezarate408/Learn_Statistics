

Almost every test in this book assumes **independence**: each observation tells you something new. But students sit in classrooms, classrooms sit in schools, and repeated measurements sit inside people. Students in the same school share teachers, culture, neighborhood and lunch-room gossip, so their answers are more alike than two random students' answers. Ignoring that makes you **overconfident**. **Multilevel models** (also called hierarchical, mixed-effects or random-effects models) fix it.

## Nested data

Our survey has a two-level structure: **students** (level 1) nested in **schools** (level 2). And remember how the study was run: whole **schools** were randomized to CRMHL or control.



```{.r}
length(unique(survey$school_id))
```



```{.output}
[1] 20
```



```{.r}
table(table(survey$school_id))           # students per school
```



```{.output}

30 
20 
```



```{.r}
with(survey, table(school_id, condition))[1:4, ]
```



```{.output}
         condition
school_id control CRMHL
      S01      30     0
      S02      30     0
      S03       0    30
      S04      30     0
```



::: {.box .code}
Here's what each part does:

- `unique()` lists each school once, and `length()` counts them.
- `table(table(...))`: the inner `table()` counts students per school; the outer one counts how many schools have each size.
- `table(school_id, condition)[1:4, ]` shows which condition the first 4 schools were in.
:::


Twenty schools, 30 students each, and every school is entirely one condition. So when it comes to the program, we really have **20** randomized units, not 600.

::: {.box .analogy}
Asking 30 students from the same school is a bit like asking 30 people from the same family whether they like spicy food. You learn a lot about that family, but much less about families in general than 30 strangers would tell you.
:::

::: {.box .worked}
**Problem.** A study has 8 classrooms with 25 students each, and the new curriculum was assigned to 4 whole classrooms. How many students are there, and how many units were randomized?

1. Students: $8 \times 25 = 200$.
2. Randomized units: the **8 classrooms** (4 per condition).

**Answer:** 200 students, but only 8 randomized units. For the curriculum effect, you have much less information than "200" suggests.
:::

## How similar are students in the same school?

The **intraclass correlation** (ICC) measures it: the share of all the variation that lies **between** schools.

::: {.box .analogy}
Think of siblings. Two kids from the same family tend to be more alike than two random kids, because they share a house, food and parents. Students in the same school share teachers, a neighborhood and a culture. The ICC is the share of the differences between students that comes from which "family" (school) they belong to.

**Remember:** ICC = how much of the variation is between schools rather than within them.
:::

$$\text{ICC} = \frac{\sigma^2_{\text{school}}}{\sigma^2_{\text{school}} + \sigma^2_{\text{student}}}$$



```{.r}
sm <- aggregate(stigma_post ~ school_id + condition, data = survey, FUN = mean)
ggplot(subset(survey, !is.na(stigma_post)), aes(reorder(school_id, stigma_post, mean), stigma_post, colour = condition)) +
  stat_summary(fun.data = mean_cl_normal, geom = "pointrange", size = 0.4) + scale_colour_manual(values = c(grey, blue), name = NULL) +
  labs(x = "School", y = "Mean stigma") + theme(axis.text.x = element_text(angle = 90, size = 9, vjust = 0.5), legend.position = "bottom")
```



![Mean stigma after the program in each of the 20 schools (with 95% CIs), coloured by condition. Schools differ from each other more than random groups of 30 students would.](figures/ch20-schoolmeans-1.png)



::: {.box .code}
Here's what each part does:

- `sm` holds each school's mean stigma (used later).
- `reorder(school_id, stigma_post, mean)` sorts schools along the x-axis by their mean.
- `stat_summary(fun.data = mean_cl_normal, geom = "pointrange")` draws each school's mean with a 95% CI.
- `element_text(angle = 90)` turns the school labels sideways so they fit.
:::


A **random-intercept model** estimates the two variance pieces:



```{.r}
m <- lmer(stigma_post ~ condition + (1 | school_id), data = survey)
vc <- as.data.frame(VarCorr(m))
vc[, c("grp", "vcov", "sdcor")]
```



```{.output}
        grp       vcov     sdcor
1 school_id 0.02622415 0.1619387
2  Residual 0.45598706 0.6752681
```



```{.r}
icc <- vc$vcov[1] / sum(vc$vcov); icc
```



```{.output}
[1] 0.05438312
```



::: {.box .code}
Here's what each part does:

- `lmer()` (from the lme4 package, loaded at the start of the chapter) fits a multilevel model. `(1 | school_id)` gives each school its own intercept (starting level), which is the random intercept.
- `VarCorr(m)` holds the variance pieces. `as.data.frame()` makes them a table, and the next line shows the group, variance (`vcov`) and SD.
- `icc` is the school variance ÷ total variance; `; icc` prints it on the same line.
:::


After accounting for condition, about 5% of the variation in stigma is between schools. That sounds small, but it matters a lot.

::: {.box .worked}
**Problem.** A random-intercept model gives school variance 0.03 and student variance 0.45. Compute the ICC.

1. ICC $= 0.03/(0.03 + 0.45) = 0.03/0.48 = 0.0625$.

**Answer:** About 6% of the variation lies between schools. Two students from the same school are slightly more alike than two from different schools.
:::

### The design effect

The **design effect** tells you how much clustering inflates the variance of your estimates:

::: {.box .analogy}
Asking 30 students from one school is like asking 30 members of the same family for their opinion: you hear the same views echoing. You have 30 answers but less independent information than 30 strangers would give. The design effect measures how much the echo costs you.

**Remember:** effective sample size = n ÷ design effect; clustering means fewer independent voices.
:::

$$\text{DEFF} = 1 + (m - 1) \times \text{ICC}$$

where $m$ is the number of students per school. The **effective sample size** is $n / \text{DEFF}$.



```{.r}
deff <- 1 + (30 - 1) * icc
c(design_effect = deff, effective_n = 600 / deff)
```



```{.output}
design_effect   effective_n 
      2.57711     232.81890 
```



::: {.box .code}
The design-effect formula with 30 students per school; dividing 600 by it gives the effective sample size.
:::


Even a modest ICC with 30 students per school means our 600 students carry about as much information as 233 independent ones. Standard errors that ignore this are too small by a factor of about $\sqrt{\text{DEFF}}$ = 1.61.

::: {.box .worked}
**Problem.** With ICC = 0.0625 and 25 students per school, 500 students in total, compute the design effect and effective sample size.

1. DEFF $= 1 + (25 - 1) \times 0.0625 = 1 + 1.5 = 2.5$.
2. Effective n $= 500/2.5 = 200$.
3. SEs from ordinary regression are too small by $\sqrt{2.5} = 1.58$.

**Answer:** The 500 clustered students are worth about 200 independent ones.
:::

## The multilevel model

The random-intercept model says each school has its **own** starting level:

::: {.box .analogy}
A multilevel model is like describing a neighborhood of houses: one overall average height for the neighborhood, plus how much each street sits above or below that average, plus how each house differs from its street. Each school gets its own "street level."

**Remember:** random intercept = each school gets its own baseline, drawn from a shared distribution.
:::

$$\text{stigma}_{ij} = \underbrace{\gamma_{00} + \gamma_{01}\,\text{CRMHL}_j}_{\text{fixed part}} + \underbrace{u_{0j}}_{\text{school}} + \underbrace{e_{ij}}_{\text{student}}$$

- $i$ is the student, $j$ is the school.
- **Fixed effects** ($\gamma$): the average intercept and the program effect, the same for everyone.
- **Random effects**: $u_{0j}$ is how far school $j$ sits above or below average (with variance $\sigma^2_{\text{school}}$), and $e_{ij}$ is how far the student sits from their school's level.

In `lme4`, `(1 | school_id)` means "a random intercept for each school".

::: {.box .worked}
**Problem.** The model is: stigma $= 2.86 - 0.42 \times \text{CRMHL} + u_{\text{school}} + e$. School S07 is a control school with $u = +0.15$. Predict the average stigma in S07, and in a CRMHL school with $u = -0.10$.

1. S07: $2.86 + 0.15 = 3.01$.
2. CRMHL school: $2.86 - 0.42 - 0.10 = 2.34$.

**Answer:** 3.01 and 2.34. Fixed effects give the average pattern; each school's random effect shifts it up or down.
:::

### Compare with ordinary regression



```{.r}
ols <- lm(stigma_post ~ condition, data = survey)
rbind(ordinary_regression = summary(ols)$coefficients["conditionCRMHL", 1:2],
      multilevel_model    = summary(m)$coefficients["conditionCRMHL", 1:2])
```



```{.output}
                      Estimate Std. Error
ordinary_regression -0.4221829 0.05832028
multilevel_model    -0.4239763 0.09209630
```



::: {.box .code}
Here's what each part does:

- `ols` is an ordinary regression that ignores schools.
- `summary(...)$coefficients["conditionCRMHL", 1:2]` picks the program effect and its SE from each model, and `rbind()` stacks them for comparison.
:::


The estimated program effect is almost the same, but the multilevel standard error is about 1.6 times larger. That's the honest uncertainty. Because the program was randomized across only 20 schools, the right degrees of freedom are close to 20 − 2 = 18, not 598:



```{.r}
t_val <- summary(m)$coefficients["conditionCRMHL", "t value"]
c(t = t_val, p = 2 * pt(-abs(t_val), df = 18))
```



```{.output}
            t             p 
-4.6036194562  0.0002204874 
```



::: {.box .code}
Pull out the program's t value, then compute a two-tailed p-value with 18 df (20 schools − 2), because schools are what was randomized.
:::


The program effect is still clearly significant, just with the right amount of confidence. (The `lmerTest` package computes these degrees of freedom automatically.)

::: {.box .story}


**Meet Maria, Jay and Ana.** Maria and Ana go to the **same** school; Jay goes to a different one. Students in the same school share teachers, friends and a school culture, so Maria and Ana tend to be a bit more alike than Maria and Jay, like siblings compared with strangers.

**What the model does with that:** it lets each school have its own starting level of stigma, then estimates the program effect across schools. The program effect is about -0.42: a typical student in a CRMHL school is about 0.42 points **lower** in stigma than a typical student in a control school. The minus sign means lower, just as in ordinary regression.

**Why is the standard error bigger?** Because Maria and Ana partly echo each other. 600 students in 20 schools carry less independent information than 600 strangers would, so the model is honestly a bit less certain.

**In plain words:** students in CRMHL schools had lower stigma than students in control schools, and the conclusion holds even after accounting for students in the same school being alike.
:::

::: {.box .remember}
**The simple honest alternative**: average each school and analyse the 20 school means with a t-test. For a design like ours (equal school sizes, treatment at the school level), this gives nearly the same answer as the multilevel model. Multilevel models earn their keep when schools differ in size, when you add student-level predictors, or when there are more levels.
:::



```{.r}
t.test(stigma_post ~ condition, data = sm)
```



```{.output}

	Welch Two Sample t-test

data:  stigma_post by condition
t = 4.6049, df = 16.968, p-value = 0.0002536
alternative hypothesis: true difference in means between group control and group CRMHL is not equal to 0
95 percent confidence interval:
 0.2303157 0.6199284
sample estimates:
mean in group control   mean in group CRMHL 
             2.864830              2.439708 
```



::: {.box .code}
A t-test on the 20 **school means** (`sm`): one value per school, which is the simplest honest analysis.
:::


::: {.box .worked}
**Problem.** Ordinary regression gives SE = 0.058 for the program effect (−0.42). A multilevel model gives SE = 0.092. Compute both t values, and the p-value for the multilevel one with 18 df.

1. OLS: $t = -0.42/0.058 = -7.2$.
2. Multilevel: $t = -0.42/0.092 = -4.6$.



```{.r}
2 * pt(-4.6, df = 18)
```



```{.output}
[1] 0.0002222489
```



**The code:**

The two-tailed p-value for t = −4.6 with 18 df.


**Answer:** p ≈ .0002 with the honest SE. Still significant, but OLS claimed far more certainty than 20 schools can give.
:::

## Shrinkage: borrowing strength

Multilevel models estimate each school's level as a **compromise** between that school's own mean and the overall mean. Schools with fewer students or noisier data get pulled ("shrunk") further toward the average. This is called **partial pooling**.

::: {.box .analogy}
Think of a new restaurant with only 3 reviews averaging 5 stars versus one with 500 reviews averaging 4.3. A sensible guess pulls the new place toward the typical restaurant until more reviews come in. Multilevel models do the same with small or noisy schools.

**Remember:** small, noisy groups get pulled toward the overall average.
:::

::: {.box .example}
A new student scores 100% on one quiz. Is their "true" level 100%? Probably not: one quiz is noisy, so you'd guess somewhere between 100% and the class average. After 20 quizzes averaging 100%, you'd believe it. Partial pooling makes that same sensible compromise automatically.
:::



```{.r}
re <- ranef(m)$school_id; fe <- fixef(m)
cond <- sm$condition[match(rownames(re), sm$school_id)]
sh <- data.frame(school = rownames(re), condition = cond, raw = sm$stigma_post[match(rownames(re), sm$school_id)],
                 pooled = fe[1] + fe[2] * (cond == "CRMHL") + re[, 1])
sh$school <- reorder(sh$school, sh$raw)
ggplot(sh, aes(y = school)) + geom_vline(xintercept = c(fe[1], fe[1] + fe[2]), linetype = 2, colour = grey) +
  geom_segment(aes(x = raw, xend = pooled, yend = school), colour = grey) + geom_point(aes(x = raw, colour = condition), shape = 1, size = 3) +
  geom_point(aes(x = pooled, colour = condition), size = 3) + scale_colour_manual(values = c(grey, blue), name = NULL) +
  labs(x = "Mean stigma", y = NULL) + theme(axis.text.y = element_text(size = 9), legend.position = "bottom")
```



![Each school's raw mean (open circle) and its multilevel estimate (filled). Every estimate is pulled toward its condition's average (dashed lines); the most extreme schools move the most.](figures/ch20-shrink-1.png)



::: {.box .code}
Here's what each part does:

- `ranef()` gives each school's random effect (how far it sits from its condition's average); `fixef()` gives the overall intercept and program effect.
- `match()` lines up schools between the two tables, so each school gets its condition and raw mean.
- `pooled` is the model's estimate for each school: intercept + program effect (for CRMHL schools) + that school's random effect.
- The plot draws each school's raw mean (open circle) and model estimate (filled), joined by a segment, with dashed lines at the two condition averages.
:::


::: {.box .worked}
**Problem.** Overall mean stigma is 2.7; school variance $\tau^2 = 0.03$, student variance $\sigma^2 = 0.45$. School A (30 students) has raw mean 2.4; School B (5 students) has raw mean 2.2. Compute each school's shrunken estimate.

1. Weight on the school's own mean $= \tau^2/(\tau^2 + \sigma^2/n)$.
2. A: $0.03/(0.03 + 0.45/30) = 0.03/0.045 = 0.67$. Estimate $= 0.67(2.4) + 0.33(2.7) = 2.50$.
3. B: $0.03/(0.03 + 0.45/5) = 0.03/0.12 = 0.25$. Estimate $= 0.25(2.2) + 0.75(2.7) = 2.575$.

**Answer:** A → 2.50; B → 2.58. B looked lowest, but with only 5 students its estimate is pulled most of the way back to the average.
:::

## Random slopes

So far each school has its own **intercept**. Schools can also differ in **slopes**: for example, the link between baseline and follow-up stigma, or the effect of a student-level predictor, might be stronger in some schools than others. A **random-slope** model lets slopes vary too: `(1 + x | school_id)`.

::: {.box .analogy}
A random intercept lets each school **start** at a different level. A random slope lets each school's line **tilt** differently, like a program working great in one school and barely at all in another.

**Remember:** random intercepts = different starting points; random slopes = different effects.
:::



![Simulated lines for eight schools. Left: random intercepts only, so lines are parallel but start at different heights. Right: random intercepts and slopes, so lines differ in height and steepness.](figures/ch20-slopes-1.png)



Random slopes need plenty of groups and plenty of data per group. With few groups, the model often can't estimate them and reports a **singular fit** (a variance estimated at exactly zero). Then simplify the model.

::: {.box .worked}
**Problem.** A model has an average slope of 0.50 for baseline → follow-up stigma, with a random-slope SD of 0.20 across schools. Between what values do about 95% of schools' slopes fall?

1. $0.50 \pm 2 \times 0.20$.
2. $= 0.10$ to $0.90$.

**Answer:** Roughly 0.1 to 0.9: in some schools baseline predicts follow-up weakly, in others strongly. In R: `lmer(y ~ x + (1 + x | school))`.
:::

## More uses of multilevel models

- **Longitudinal data**: measurements (level 1) nested in people (level 2). Unlike repeated-measures ANOVA (Chapter 15), a multilevel model keeps people with some missing time points and allows unequally spaced measurements.
- **Three or more levels**: students in classrooms in schools: `(1 | school/classroom)`.
- **Binary outcomes**: `glmer(..., family = binomial)` is multilevel logistic regression.
- **Centering**: for student-level predictors, separating each student's deviation from their school's mean (**group-mean centering**) from the school's mean itself separates within-school from between-school effects, which can be very different.

::: {.box .worked}
**Problem.** A student's family support is 4.0; their school's average is 3.2; the district average is 3.5. Split their score into a between-school part and a within-school part (group-mean centering).

1. Within-school: $4.0 - 3.2 = +0.8$ (above their school's average).
2. Between-school: $3.2 - 3.5 = -0.3$ (their school is below the district average).

**Answer:** +0.8 within, −0.3 between. Putting both in a model tells you whether having **more support than your classmates** matters differently from attending a **high-support school**.
:::

## Reading the output and writing it in APA 7





### Reading `summary(lmer())`



```{.r}
summary(m)
```



```{.output}
Linear mixed model fit by REML ['lmerMod']
Formula: stigma_post ~ condition + (1 | school_id)
   Data: survey

REML criterion at convergence: 1182.2

Scaled residuals: 
     Min       1Q   Median       3Q      Max 
-2.61572 -0.72373 -0.00208  0.71642  2.95721 

Random effects:
 Groups    Name        Variance Std.Dev.
 school_id (Intercept) 0.02622  0.1619  
 Residual              0.45599  0.6753  
Number of obs: 564, groups:  school_id, 20

Fixed effects:
               Estimate Std. Error t value
(Intercept)     2.86446    0.06517  43.957
conditionCRMHL -0.42398    0.09210  -4.604

Correlation of Fixed Effects:
            (Intr)
condtnCRMHL -0.708
```



| Block | What R prints | What it means | In APA |
|---|---|---|---|
| Header | `fit by REML`, `Formula` | Estimation method and model | Say "linear mixed model (REML)" and describe the random effects |
| **Random effects** | `school_id (Intercept)` Variance and Std.Dev. | How much schools differ in their average stigma | Report the variance or SD, and the ICC |
| | `Residual` | How much students differ within schools | Used for the ICC |
| | `Number of obs: 564, groups: school_id, 20` | Students and clusters | *N* = 564 students in 20 schools |
| **Fixed effects** | `Estimate` | The coefficient, read like a regression slope | *b* |
| | `Std. Error` | Its standard error | *SE* |
| | `t value` | Estimate ÷ SE | *t*(df) |
| | **no *p* value** | lme4 deliberately doesn't print one, because the right df is debatable | Say how you got *p* (here, df = number of schools − 2) |
| Correlation of fixed effects | How the estimates move together | Not reported |

::: {.box .mistake}
lme4 gives *t* values but no *p* values, and that's on purpose. Don't treat *t* > 2 as "significant" without saying so. Common choices are a conservative df based on the number of clusters (as in this chapter), or the Satterthwaite df from the **lmerTest** package. Report which one you used.
:::

::: {.box .apa}
Because schools were randomized, we fitted a linear mixed model with a random intercept for school (20 schools, *N* = 564 students). Schools varied modestly in average stigma (school-level *SD* = 0.16, ICC = .05). Students in CRMHL schools reported lower stigma after the program than students in control schools, *b* = −0.42, *SE* = 0.09, 95% CI [−0.62, −0.23], *t*(18) = −4.60, *p* < .001, with degrees of freedom based on the number of schools.
:::

Note the order: design and random effects first (so readers know the model), then the fixed effect that answers the research question.

::: {.box .papers}
The Guide Cymru trial analyzed pupils nested in schools with multilevel models and reported the clustering in its method section, giving the average ICC (about .02) rather than putting it in the results (Simkiss et al., 2023). Either place is fine in APA style, as long as readers can find it.
:::

### What the numbers mean in plain words

::: {.box .meaning}
Here's each number from the multilevel model, decoded:

| Number | Plain-English meaning |
|---|---|
| `conditionCRMHL` *b* = −0.42 | Read it exactly like a regression coefficient: students in CRMHL schools scored about 0.42 points **lower** in stigma (1–5 scale) than students in control schools. |
| *SE* = 0.09 | Bigger than ordinary regression's SE, because 600 students in 20 schools carry less independent information than 600 unrelated students. |
| `(Intercept)` = 2.86 | The predicted stigma for a student in a typical **control** school (the comparison group). |
| School *SD* = 0.16 | Typical schools' average stigma sits within about 0.16 points of the overall average. |
| Residual *SD* = 0.68 | Students within the same school differ by about 0.68 points: much more than schools differ from each other. |
| ICC = .05 | About 5% of all the differences in stigma lie **between** schools; the other 95% lie between students in the same school. |
:::

::: {.box .readmore}
[Brown (2021)](https://doi.org/10.1177/2515245920960351) is an approachable tutorial on mixed-effects models in R with the lme4 package, the package used in this chapter. It avoids heavy math, includes R code throughout, and shares its data and script so you can follow along.

**Use it to read:** the random-effects and fixed-effects blocks of `summary(lmer())`.
:::

### Practice

::: {.box .worked}
**Problem.** Write the results using ICC = .05, b = −0.42, SE = 0.09, t(18) = −4.60, p < .001.

**Answer:** "A linear mixed model with a random intercept for school (ICC = .05) showed lower post-program stigma in CRMHL schools than in control schools, *b* = −0.42, *SE* = 0.09, *t*(18) = −4.60, *p* < .001."
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

Simkiss, N. J., Gray, N. S., Kemp, A. H., Dunne, C., & Snowden, R. J. (2023). A randomised controlled trial evaluating the Guide Cymru mental health literacy intervention programme in year 9 (age 13–14) school pupils in Wales. *BMC Public Health, 23*, Article 1062. https://doi.org/10.1186/s12889-023-15922-2

Brown, V. A. (2021). An introduction to linear mixed-effects modeling in R. *Advances in Methods and Practices in Psychological Science, 4*(1). https://doi.org/10.1177/2515245920960351

## Summary

- **Nested** (clustered) data break the independence assumption; ignoring it makes standard errors too small.
- The **ICC** is the share of variation between clusters. **Design effect** = 1 + (m − 1) × ICC; effective n = n / DEFF.
- **Multilevel models** have **fixed effects** (averages) and **random effects** (how clusters vary). `lmer(y ~ x + (1 | cluster))`.
- When treatment is assigned to clusters, the number of **clusters** drives your power and degrees of freedom.
- Analysing cluster means is a simple, honest check.
- **Partial pooling** shrinks noisy cluster estimates toward the average.
- **Random slopes** let effects vary across clusters; with few clusters, expect singular fits.
- Multilevel models also handle longitudinal data, more levels and binary outcomes.
