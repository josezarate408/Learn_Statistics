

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



Twenty schools, 30 students each, and every school is entirely one condition. So when it comes to the program, we really have **20** randomized units, not 600.

::: {.box .analogy}
Asking 30 students from the same school is a bit like asking 30 people from the same family whether they like spicy food. You learn a lot about that family, but much less about families in general than 30 strangers would tell you.
:::

## How similar are students in the same school?

The **intraclass correlation** (ICC) measures it: the share of all the variation that lies **between** schools.

$$\text{ICC} = \frac{\sigma^2_{\text{school}}}{\sigma^2_{\text{school}} + \sigma^2_{\text{student}}}$$



```{.r}
sm <- aggregate(stigma_post ~ school_id + condition, data = survey, FUN = mean)
ggplot(subset(survey, !is.na(stigma_post)), aes(reorder(school_id, stigma_post, mean), stigma_post, colour = condition)) +
  stat_summary(fun.data = mean_cl_normal, geom = "pointrange", size = 0.4) + scale_colour_manual(values = c(grey, blue), name = NULL) +
  labs(x = "School", y = "Mean stigma") + theme(axis.text.x = element_text(angle = 90, size = 9, vjust = 0.5), legend.position = "bottom")
```



![Mean stigma after the program in each of the 20 schools (with 95% CIs), coloured by condition. Schools differ from each other more than random groups of 30 students would.](figures/ch20-schoolmeans-1.png)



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



After accounting for condition, about 5% of the variation in stigma is between schools. That sounds small, but it matters a lot.

### The design effect

The **design effect** tells you how much clustering inflates the variance of your estimates:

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



Even a modest ICC with 30 students per school means our 600 students carry about as much information as 233 independent ones. Standard errors that ignore this are too small by a factor of about $\sqrt{\text{DEFF}}$ = 1.61.

## The multilevel model

The random-intercept model says each school has its **own** starting level:

$$\text{stigma}_{ij} = \underbrace{\gamma_{00} + \gamma_{01}\,\text{CRMHL}_j}_{\text{fixed part}} + \underbrace{u_{0j}}_{\text{school}} + \underbrace{e_{ij}}_{\text{student}}$$

- $i$ is the student, $j$ is the school.
- **Fixed effects** ($\gamma$): the average intercept and the program effect, the same for everyone.
- **Random effects**: $u_{0j}$ is how far school $j$ sits above or below average (with variance $\sigma^2_{\text{school}}$), and $e_{ij}$ is how far the student sits from their school's level.

In `lme4`, `(1 | school_id)` means "a random intercept for each school".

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



The estimated program effect is almost the same, but the multilevel standard error is about 1.6 times larger. That's the honest uncertainty. Because the program was randomized across only 20 schools, the right degrees of freedom are close to 20 − 2 = 18, not 598:



```{.r}
t_val <- summary(m)$coefficients["conditionCRMHL", "t value"]
c(t = t_val, p = 2 * pt(-abs(t_val), df = 18))
```



```{.output}
            t             p 
-4.6036194562  0.0002204874 
```



The program effect is still clearly significant, just with the right amount of confidence. (The `lmerTest` package computes these degrees of freedom automatically.)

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



## Shrinkage: borrowing strength

Multilevel models estimate each school's level as a **compromise** between that school's own mean and the overall mean. Schools with fewer students or noisier data get pulled ("shrunk") further toward the average. This is called **partial pooling**.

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



## Random slopes

So far each school has its own **intercept**. Schools can also differ in **slopes**: for example, the link between baseline and follow-up stigma, or the effect of a student-level predictor, might be stronger in some schools than others. A **random-slope** model lets slopes vary too: `(1 + x | school_id)`.



![Simulated lines for eight schools. Left: random intercepts only, so lines are parallel but start at different heights. Right: random intercepts and slopes, so lines differ in height and steepness.](figures/ch20-slopes-1.png)



Random slopes need plenty of groups and plenty of data per group. With few groups, the model often can't estimate them and reports a **singular fit** (a variance estimated at exactly zero). Then simplify the model.

## More uses of multilevel models

- **Longitudinal data**: measurements (level 1) nested in people (level 2). Unlike repeated-measures ANOVA (Chapter 15), a multilevel model keeps people with some missing time points and allows unequally spaced measurements.
- **Three or more levels**: students in classrooms in schools: `(1 | school/classroom)`.
- **Binary outcomes**: `glmer(..., family = binomial)` is multilevel logistic regression.
- **Centering**: for student-level predictors, separating each student's deviation from their school's mean (**group-mean centering**) from the school's mean itself separates within-school from between-school effects, which can be very different.

## Reporting

> Because schools were randomized, we fitted a linear mixed model with a random intercept for school (ICC = 0.05). Students in CRMHL schools reported lower stigma after the program than students in control schools, *b* = -0.42, *SE* = 0.09, *t*(18) = -4.60, *p* < .001.

## Summary

- **Nested** (clustered) data break the independence assumption; ignoring it makes standard errors too small.
- The **ICC** is the share of variation between clusters. **Design effect** = 1 + (m − 1) × ICC; effective n = n / DEFF.
- **Multilevel models** have **fixed effects** (averages) and **random effects** (how clusters vary). `lmer(y ~ x + (1 | cluster))`.
- When treatment is assigned to clusters, the number of **clusters** drives your power and degrees of freedom.
- Analysing cluster means is a simple, honest check.
- **Partial pooling** shrinks noisy cluster estimates toward the average.
- **Random slopes** let effects vary across clusters; with few clusters, expect singular fits.
- Multilevel models also handle longitudinal data, more levels and binary outcomes.
