

Every tool so far tells you whether two things are **related**. But the questions people actually care about are usually **causal**: does the program **reduce** stigma? Would more sleep **raise** grades? This chapter is about the gap between "goes together" and "causes", and the biases that sneak into data before you ever run a test.

## Correlation is not causation (and why)

When X and Y are correlated, there are several possible stories:

1. X causes Y.
2. Y causes X (**reverse causation**): students who are struggling may visit the counselor more, so visits correlate with struggling, but visits don't cause struggling.
3. Something else causes both (**confounding**).
4. It's chance (Chapter 10 handles this one).
5. The way the data were collected created it (**selection bias**).

Statistics can rule out story 4. The others need **design** and **thinking**.

## Confounding

A **confounder** is a variable that affects both the "cause" and the "outcome", creating a link between them that isn't causal.

::: {.box .example}
**Tutoring and grades.** Students who sign up for after-school tutoring get **lower** grades than students who don't. Does tutoring hurt? No: students who are already behind are the ones who sign up. "Being behind" causes both tutoring **and** low grades.
:::

### Manufacturing a fake effect

Confounding can push either way. In the example above it made tutoring look harmful; here's a version where it makes tutoring look helpful. Let's build a world where tutoring has **no effect at all**, but more motivated students are more likely to sign up, and watch a fake effect appear.



```{.r}
set.seed(17)
n <- 1000
motivation <- rnorm(n)                                    # the hidden confounder
tutoring <- rbinom(n, 1, plogis(1.2 * motivation))        # motivated students sign up more
grades <- 75 + 6 * motivation + 0 * tutoring + rnorm(n, 0, 8)   # tutoring effect is ZERO
coef(lm(grades ~ tutoring))["tutoring"]
```



```{.output}
tutoring 
5.337462 
```



A naive comparison says tutoring adds about 5.3 points. All of it comes from motivation.

### Adjusting for a confounder

If you **measured** the confounder, you can include it in a regression (Chapter 14) and compare students with the same motivation:



```{.r}
coef(lm(grades ~ tutoring + motivation))["tutoring"]
```



```{.output}
 tutoring 
0.2980254 
```



Now the estimate is near zero, the true effect.

::: {.box .mistake}
**You can only adjust for what you measured.** In real life, "motivation" is hard to measure well, and there may be confounders nobody thought of. Adjusting for a noisy measure only removes part of the bias. That's why observational studies, however large, rarely settle causal questions alone.
:::

## Drawing causal diagrams

A **causal diagram** (or **DAG**, directed acyclic graph) draws variables as boxes and causes as arrows. It helps you decide what to adjust for. Three basic shapes matter:



![The three basic shapes. A confounder (left) causes both X and Y: adjust for it. A mediator (middle) is how X affects Y: don't adjust if you want X's total effect. A collider (right) is caused by both: never adjust for it, because doing so creates a false link.](figures/ch17-dags-1.png)



- **Confounder** (fork): X ← Z → Y. Adjust for Z.
- **Mediator** (chain): X → M → Y. The program raises literacy, which raises help-seeking. Adjusting for literacy would hide part of the program's real effect.
- **Collider**: X → C ← Y. Both test score and essay quality affect admission. Adjusting for (or selecting on) C creates a fake link between X and Y.

### Collider bias in action

Suppose a selective program admits students whose test score **plus** essay score is high. In the general population, test scores and essays are unrelated. Among **admitted** students:



```{.r}
set.seed(3)
test <- rnorm(800); essay <- rnorm(800); admitted <- (test + essay) > 1.2
c(everyone = cor(test, essay), admitted = cor(test[admitted], essay[admitted]))
```



```{.output}
   everyone    admitted 
-0.05015362 -0.70445959 
```



```{.r}
ggplot(data.frame(test, essay, admitted), aes(test, essay, colour = admitted)) + geom_point(alpha = 0.6) +
  scale_colour_manual(values = c(grey, orange), labels = c("Not admitted", "Admitted"), name = NULL) +
  labs(x = "Test score (z)", y = "Essay score (z)") + theme(legend.position = "bottom")
```



![Test and essay scores are unrelated overall (r near 0). Among admitted students (orange), a strong negative correlation appears: to get in with a low test score you needed a great essay, and vice versa.](figures/ch17-collider-1.png)



This is why "among college students, X and Y are negatively related" can be pure artifact. Studying only people who passed some filter (were admitted, survived, responded, were referred) can create correlations that don't exist outside it.

## Randomization: the gold standard

Randomly assigning who gets the treatment breaks **every** arrow into it. With randomization, motivation can't influence who gets tutoring, so there are no confounders, measured or unmeasured. Any difference afterwards (beyond chance) must be caused by the treatment. That's why **randomized controlled trials** are the strongest evidence for causation.

In our survey, **schools** were randomly assigned to CRMHL or control, so the difference in stigma afterwards is a causal estimate of the program's effect:



```{.r}
coef(lm(stigma_post ~ condition, data = survey))["conditionCRMHL"]
```



```{.output}
conditionCRMHL 
    -0.4221829 
```



### ANCOVA: adjusting for the baseline

Even in a randomized study, adjusting for the **baseline** (pre-test) score is a good idea. It doesn't remove bias (randomization already did that), but it removes noise: students who started high tend to stay high. This is called **ANCOVA** (analysis of covariance).



```{.r}
m1 <- lm(stigma_post ~ condition, data = survey)
m2 <- lm(stigma_post ~ condition + stigma_pre, data = survey)
rbind(unadjusted = summary(m1)$coefficients["conditionCRMHL", 1:2],
      ANCOVA     = summary(m2)$coefficients["conditionCRMHL", 1:2])
```



```{.output}
             Estimate Std. Error
unadjusted -0.4221829 0.05832028
ANCOVA     -0.3771975 0.04859210
```



The estimates are similar, but the standard error shrinks by about a sixth: a more precise answer from the same data, which is like getting a bigger sample for free.

::: {.box .remember}
**Adjust for pre-treatment variables only.** Covariates measured **before** treatment (baseline scores, demographics) are safe. Adjusting for something measured **after** treatment can block a mediator or open a collider and bias the estimate.
:::

## When you can't randomize

Many important questions can't be randomized (you can't assign students to be first-generation). Researchers use designs that mimic randomization:

- **Matching / propensity scores**: compare treated and untreated people who look alike on measured confounders. Still vulnerable to unmeasured ones.
- **Difference-in-differences**: compare the **change** over time in a group that got a policy to the change in a group that didn't, assuming they would have changed in parallel otherwise.
- **Regression discontinuity**: when treatment depends on a cutoff (a scholarship for GPA ≥ 3.5), compare students just above and just below the line.
- **Natural experiments**: a lottery or arbitrary rule that assigns treatment as if by chance.

Each rests on an assumption you should state and defend.

## Biases in the data itself

Even before analysis, how data are collected can distort them.

- **Selection bias**: the sample differs systematically from the population. Example: a survey of students who **attend** a wellness fair overstates interest in mental health.
- **Survivorship bias**: you only see the "survivors". A school newsletter profiles graduates who succeeded after a program; those who dropped out never appear.
- **Non-response bias**: the people who answer are different from those who don't. Students with the most stigma may be least likely to complete a mental health survey.
- **Measurement bias**: the instrument works differently for different groups. A stigma scale written in one cultural framework may not measure the same thing in another (Chapter 21).
- **Social desirability**: people report what sounds good. Self-reported help-seeking intentions often overstate real behavior.
- **Data drift**: a model built on last year's students meets a changed world (a new school policy, a pandemic) and stops working.
- **Regression to the mean** (Chapter 2): pick students because they scored extremely, and they'll look "improved" next time with no help at all.

### Survivorship in a few lines



```{.r}
set.seed(9)
ability <- rnorm(5000, 70, 10)
finished <- ability + rnorm(5000, 0, 10) > 75      # weaker students drop out more often
c(all_enrolled = mean(ability), only_graduates = mean(ability[finished]))
```



```{.output}
  all_enrolled only_graduates 
      70.10224       77.00005 
```



Profiling only graduates makes the program's students look about 7 points stronger than the students it actually enrolled.

## Summary

- Correlation can come from causation, **reverse causation**, **confounding**, chance or **selection**.
- A **confounder** causes both X and Y; adjust for it, but you can only adjust for what you measured (and measured well).
- **Causal diagrams** guide adjustment: adjust for **confounders**, not **mediators** (for total effects), and never **colliders**.
- Selecting on a collider (admitted, survived, referred) creates fake correlations.
- **Randomization** removes all confounding; **ANCOVA** with a baseline score makes randomized estimates more precise.
- Without randomization: matching, difference-in-differences, regression discontinuity, natural experiments, each with its own assumption.
- Watch for **selection, survivorship, non-response, measurement and social-desirability bias**, **data drift**, and **regression to the mean**.
