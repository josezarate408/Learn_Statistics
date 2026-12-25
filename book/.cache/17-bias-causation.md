

Every tool so far tells you whether two things are **related**. But the questions people actually care about are usually **causal**: does the program **reduce** stigma? Would more sleep **raise** grades? This chapter is about the gap between "goes together" and "causes", and the biases that sneak into data before you ever run a test.

## Correlation is not causation (and why)

When X and Y are correlated, there are several possible stories:

::: {.box .analogy}
Towns with more firefighters at a fire tend to have more damage. Firefighters don't cause damage: bigger fires bring more firefighters **and** cause more damage. A correlation can come from X causing Y, Y causing X, a third thing causing both, or plain chance.

**Remember:** before you say "causes," rule out reverse direction, a third variable and chance.
:::

1. X causes Y.
2. Y causes X (**reverse causation**): students who are struggling may visit the counselor more, so visits correlate with struggling, but visits don't cause struggling.
3. Something else causes both (**confounding**).
4. It's chance (Chapter 10 handles this one).
5. The way the data were collected created it (**selection bias**).

Statistics can rule out story 4. The others need **design** and **thinking**.

::: {.box .worked}
**Problem.** Schools with more counselors have **more** students reporting anxiety. Give a non-causal explanation for each of reverse causation, confounding and selection.

1. **Reverse causation**: schools with more anxious students hire more counselors.
2. **Confounding**: bigger, more urban schools have both more counselors and more students under stress.
3. **Selection/measurement**: with more counselors, more anxious students are identified and recorded, even if anxiety is no higher.

**Answer:** Counselors almost certainly don't cause anxiety; each of these explanations fits the same correlation.
:::

## Confounding

A **confounder** is a variable that affects both the "cause" and the "outcome", creating a link between them that isn't causal.

::: {.box .analogy}
Ice cream and drowning go up together because hot weather drives both. Hot weather is the **confounder**: it's connected to the "cause" and to the "outcome," so it builds a fake bridge between them.

**Remember:** a confounder affects both the supposed cause and the outcome.
:::

::: {.box .example}
**Tutoring and grades.** Students who sign up for after-school tutoring get **lower** grades than students who don't. Does tutoring hurt? No: students who are already behind are the ones who sign up. "Being behind" causes both tutoring **and** low grades.
:::

::: {.box .worked}
**Problem.** Tutoring vs grades, split by whether students started behind:

| | Tutored: avg grade (n) | Not tutored: avg grade (n) |
|---|---|---|
| Started behind | 70 (40) | 65 (10) |
| On track | 88 (10) | 85 (40) |

Compare the overall averages with the within-group comparisons.

1. Overall tutored: $(70 \times 40 + 88 \times 10)/50 = (2800 + 880)/50 = 73.6$.
2. Overall not tutored: $(65 \times 10 + 85 \times 40)/50 = (650 + 3400)/50 = 81.0$.
3. Overall, tutoring looks **7.4 points worse**.
4. Within each group, tutored students do **better**: +5 (behind) and +3 (on track).

**Answer:** "Started behind" is a confounder: it makes students both more likely to be tutored and likely to have lower grades. Comparing like with like reverses the conclusion.
:::

### Manufacturing a fake effect

Confounding can push either way. In the example above it made tutoring look harmful; here's a version where it makes tutoring look helpful. Let's build a world where tutoring has **no effect at all**, but more motivated students are more likely to sign up, and watch a fake effect appear.

::: {.box .analogy}
It's like a gym that advertises "our members are fitter than non-members." Of course they are: fit, motivated people are the ones who join. The gym may have done nothing.

**Remember:** when people choose their own treatment, the choosers may differ before anything happens.
:::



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



::: {.box .code}
This code builds a fake world where tutoring does nothing, then shows that a naive analysis says it does.

- `rnorm(n)` gives each of 1,000 students a random motivation score.
- `rbinom(n, 1, plogis(1.2 * motivation))` decides who gets tutoring (1) or not (0). More motivated students have a higher chance (`plogis()` turns a score into a probability).
- `grades` depend on motivation plus noise, and `0 * tutoring` makes tutoring's true effect exactly zero.
- `coef(lm(grades ~ tutoring))["tutoring"]` fits a regression and prints only the tutoring slope.
:::


A naive comparison says tutoring adds about 5.3 points. All of it comes from motivation.

::: {.box .worked}
**Problem.** In a made-up world, motivation (0 = low, 1 = high) raises grades by 10 points and makes tutoring more likely, while tutoring itself does nothing. 80% of high-motivation students and 20% of low-motivation students get tutoring; half of all students are highly motivated. Low-motivation students average 70. What does a naive comparison show?

1. Out of 100 students: 50 high (40 tutored, 10 not), 50 low (10 tutored, 40 not).
2. Tutored average: $(40 \times 80 + 10 \times 70)/50 = (3200 + 700)/50 = 78$.
3. Not tutored: $(10 \times 80 + 40 \times 70)/50 = (800 + 2800)/50 = 72$.

**Answer:** Tutoring appears to add 6 points, all of it created by motivation.
:::

### Adjusting for a confounder

If you **measured** the confounder, you can include it in a regression (Chapter 14) and compare students with the same motivation:

::: {.box .analogy}
Adjusting is comparing like with like: motivated tutored students with motivated untutored students, and unmotivated with unmotivated. It's comparing gym members with non-members **who exercise just as much**.

**Remember:** adjusting compares people who are alike on the confounder, but only for confounders you measured.
:::



```{.r}
coef(lm(grades ~ tutoring + motivation))["tutoring"]
```



```{.output}
 tutoring 
0.2980254 
```



::: {.box .code}
Adding `+ motivation` compares students with the same motivation. The tutoring slope drops to about zero, the true value.
:::


Now the estimate is near zero, the true effect.

::: {.box .story}
**Meet Maria and Jay.** Maria is very motivated and signed up for tutoring; Jay isn't and didn't. Maria gets better grades. Was it the tutoring?

**Why the first model was fooled:** in this made-up world tutoring does **nothing**. Maria's grades are higher because she's motivated, and motivated students are also the ones who sign up. Comparing tutored with untutored students mixes the two together.

**What adjusting does:** it compares Maria with an **equally motivated** student who skipped tutoring. Their grades turn out about the same, so the tutoring estimate drops to about zero.

**Picture it:** a gym that says "our members are fitter than non-members." Of course they are: fit, motivated people are the ones who join. Compare members with non-members who exercise just as much, and the gym's advantage may disappear.

**In plain words:** the tutoring "effect" was really a motivation effect. Once we compare students with the same motivation, tutoring makes no difference.
:::

::: {.box .mistake}
**You can only adjust for what you measured.** In real life, "motivation" is hard to measure well, and there may be confounders nobody thought of. Adjusting for a noisy measure only removes part of the bias. That's why observational studies, however large, rarely settle causal questions alone.
:::

::: {.box .worked}
**Problem.** In the world above, compare tutored and untutored students **within** each motivation level.

1. High motivation: tutored 80, not tutored 80 → difference 0.
2. Low motivation: tutored 70, not tutored 70 → difference 0.

**Answer:** Adjusting for (stratifying on) the confounder recovers the true effect: zero. Regression does the same thing with continuous confounders.
:::

## Drawing causal diagrams

A **causal diagram** (or **DAG**, directed acyclic graph) draws variables as boxes and causes as arrows. It helps you decide what to adjust for. Three basic shapes matter:

::: {.box .analogy}
A causal diagram is a map of pipes carrying water (association). A **fork** (a common cause) lets water flow between two variables, so you block it by adjusting. A **chain** (X → M → Y) carries X's effect through M. A **collider** (X → C ← Y) is a closed valve; adjusting for it **opens** it and creates a fake flow.

**Remember:** adjust for forks; don't adjust for colliders or for the middle of a chain you want to keep.
:::



![The three basic shapes. A confounder (left) causes both X and Y: adjust for it. A mediator (middle) is how X affects Y: don't adjust if you want X's total effect. A collider (right) is caused by both: never adjust for it, because doing so creates a false link.](figures/ch17-dags-1.png)



- **Confounder** (fork): X ← Z → Y. Adjust for Z.
- **Mediator** (chain): X → M → Y. The program raises literacy, which raises help-seeking. Adjusting for literacy would hide part of the program's real effect.
- **Collider**: X → C ← Y. Both test score and essay quality affect admission. Adjusting for (or selecting on) C creates a fake link between X and Y.

::: {.box .worked}
**Problem.** You want the total effect of the CRMHL program on help-seeking. Classify each variable and decide whether to adjust: (a) baseline stigma, measured before the program; (b) mental health literacy after the program, which the program raises and which raises help-seeking; (c) being referred to the counselor, which both the program and help-seeking cause.

1. (a) Pre-treatment: safe to adjust (adds precision).
2. (b) **Mediator** (program → literacy → help): don't adjust, or you'd remove part of the effect you want.
3. (c) **Collider** (program → referral ← help): never adjust or select on it.

**Answer:** Adjust for (a) only.
:::

### Collider bias in action

Suppose a selective program admits students whose test score **plus** essay score is high. In the general population, test scores and essays are unrelated. Among **admitted** students:

::: {.box .analogy}
Think of Hollywood actors: talent and good looks seem negatively related among famous actors. In the general public they're unrelated, but to become famous you usually need at least one, so among the famous, those with less of one tend to have more of the other. Selecting on a collider creates the pattern.

**Remember:** selecting or adjusting on a common result of two variables can invent a relationship.
:::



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



::: {.box .code}
Here's what each part does:

- Line 1 makes two unrelated scores for 800 students; `admitted` is TRUE when their sum is above 1.2.
- Line 2 correlates the scores for everyone, then only for admitted students (`[admitted]` keeps those rows).
- The plot colours each student by whether they were admitted.
:::


This is why "among college students, X and Y are negatively related" can be pure artifact. Studying only people who passed some filter (were admitted, survived, responded, were referred) can create correlations that don't exist outside it.

::: {.box .worked}
**Problem.** 4 types of students, 25 each: test high/essay high, test high/essay low, test low/essay high, test low/essay low. Admission requires at least one "high." Among admitted students, is test score related to essay score?

1. Admitted: HH, HL, LH (75 students). LL (25) are rejected.
2. Among the admitted, those with a low test **all** have a high essay (LH); those with a high test are split 50/50.
3. So among admitted students, a low test score "predicts" a high essay.

**Answer:** Yes, negatively, even though test and essay are unrelated overall (each combination is equally common). Selection created the link.
:::

## Randomization: the gold standard

Randomly assigning who gets the treatment breaks **every** arrow into it. With randomization, motivation can't influence who gets tutoring, so there are no confounders, measured or unmeasured. Any difference afterwards (beyond chance) must be caused by the treatment. That's why **randomized controlled trials** are the strongest evidence for causation.

::: {.box .analogy}
Randomization is the coin flip at recess again: talent, motivation and everything you **didn't** measure get spread evenly across the teams. It's the only method that deals with confounders you never thought of.

**Remember:** random assignment cuts every arrow into the treatment, even the invisible ones.
:::

In our survey, **schools** were randomly assigned to CRMHL or control, so the difference in stigma afterwards is a causal estimate of the program's effect:



```{.r}
coef(lm(stigma_post ~ condition, data = survey))["conditionCRMHL"]
```



```{.output}
conditionCRMHL 
    -0.4221829 
```



::: {.box .code}
The regression slope for `conditionCRMHL` is the difference in mean stigma between CRMHL and control.
:::


::: {.box .worked}
**Problem.** 20 students, 10 highly motivated. You flip a coin for each to assign tutoring. About how many motivated students end up in each group? Why does that matter?

1. Each motivated student has a 50% chance of tutoring: expected $10 \times 0.5 = 5$ in each group.
2. Chance may give 6 vs 4 or 7 vs 3, but there's no **systematic** tilt, and the same holds for every unmeasured variable.

**Answer:** About 5 and 5. Randomization balances confounders on average, even ones you never measured.
:::

### ANCOVA: adjusting for the baseline

Even in a randomized study, adjusting for the **baseline** (pre-test) score is a good idea. It doesn't remove bias (randomization already did that), but it removes noise: students who started high tend to stay high. This is called **ANCOVA** (analysis of covariance).

::: {.box .analogy}
Imagine judging a diet by people's final weight alone. People started at very different weights, so that's noisy. Judging by each person's final weight **given** where they started removes that noise and sharpens the comparison.

**Remember:** in a randomized study, adjusting for the pre-test reduces noise, not bias.
:::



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



::: {.box .code}
Here's what each part does:

- `m1` compares the conditions; `m2` also adjusts for each student's pre-test score (ANCOVA).
- `summary(m)$coefficients["conditionCRMHL", 1:2]` picks the condition row and its first two columns: the estimate and its standard error.
- `rbind()` stacks the two results so you can see the adjusted SE is smaller.
:::


The estimates are similar, but the standard error shrinks by about a sixth: a more precise answer from the same data, which is like getting a bigger sample for free.

::: {.box .remember}
**Adjust for pre-treatment variables only.** Covariates measured **before** treatment (baseline scores, demographics) are safe. Adjusting for something measured **after** treatment can block a mediator or open a collider and bias the estimate.
:::

::: {.box .worked}
**Problem.** A randomized study: the program group's post-test averages 2.44 and control's 2.86 (difference −0.42, SE 0.058). Adding pre-test stigma, the difference is −0.38 with SE 0.049. Compute both 95% CI widths.

1. Unadjusted: $2 \times 1.96 \times 0.058 = 0.227$.
2. ANCOVA: $2 \times 1.96 \times 0.049 = 0.192$.

**Answer:** The ANCOVA interval is about 15% narrower: same data, more precise answer. The estimate barely moves because randomization already removed bias.
:::

## When you can't randomize

Many important questions can't be randomized (you can't assign students to be first-generation). Researchers use designs that mimic randomization:

::: {.box .analogy}
Natural experiments are like finding a coin flip that nature already did: a lottery for school places, a birthday cutoff for kindergarten. Researchers look for these "as if random" splits when they can't flip the coin themselves.

**Remember:** without randomization, look for designs that mimic it, and name the assumptions you're making.
:::

- **Matching / propensity scores**: compare treated and untreated people who look alike on measured confounders. Still vulnerable to unmeasured ones.
- **Difference-in-differences**: compare the **change** over time in a group that got a policy to the change in a group that didn't, assuming they would have changed in parallel otherwise.
- **Regression discontinuity**: when treatment depends on a cutoff (a scholarship for GPA ≥ 3.5), compare students just above and just below the line.
- **Natural experiments**: a lottery or arbitrary rule that assigns treatment as if by chance.

Each rests on an assumption you should state and defend.

::: {.box .worked}
**Problem.** Difference-in-differences: School A adopts a later start time; School B doesn't. Average sleep before and after:

| | Before | After |
|---|---|---|
| School A | 6.8 | 7.5 |
| School B | 6.9 | 7.1 |

Estimate the policy's effect.

1. Change in A: $7.5 - 6.8 = 0.7$ hours.
2. Change in B (what would have happened anyway): $7.1 - 6.9 = 0.2$.
3. DiD: $0.7 - 0.2 = 0.5$ hours.

**Answer:** About 30 extra minutes of sleep, **assuming** both schools would otherwise have changed in parallel.
:::

## Biases in the data itself

Even before analysis, how data are collected can distort them.

::: {.box .analogy}
Survivorship bias is the classic story of studying airplanes that came back from battle with bullet holes. The holes show where a plane **can** be hit and survive; the planes hit elsewhere never made it back to be counted.

**Remember:** ask who's missing from your data before you trust what's there.
:::

- **Selection bias**: the sample differs systematically from the population. Example: a survey of students who **attend** a wellness fair overstates interest in mental health.
- **Survivorship bias**: you only see the "survivors". A school newsletter profiles graduates who succeeded after a program; those who dropped out never appear.
- **Non-response bias**: the people who answer are different from those who don't. Students with the most stigma may be least likely to complete a mental health survey.
- **Measurement bias**: the instrument works differently for different groups. A stigma scale written in one cultural framework may not measure the same thing in another (Chapter 21).
- **Social desirability**: people report what sounds good. Self-reported help-seeking intentions often overstate real behavior.
- **Data drift**: a model built on last year's students meets a changed world (a new school policy, a pandemic) and stops working.
- **Regression to the mean** (Chapter 2): pick students because they scored extremely, and they'll look "improved" next time with no help at all.

::: {.box .worked}
**Problem.** 1,000 students get a stigma survey. 600 respond. Low-stigma students respond 80% of the time; high-stigma students only 40%. Half of all students are high-stigma. What share of **respondents** is high-stigma?

1. Low-stigma respondents: $500 \times 0.80 = 400$.
2. High-stigma respondents: $500 \times 0.40 = 200$.
3. Share high-stigma among respondents: $200/600 = 33\%$, versus 50% in reality.

**Answer:** Non-response bias makes stigma look far lower than it is.
:::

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



::: {.box .code}
Here's what each part does:

- `ability` gives 5,000 students a true ability.
- A student finishes if ability plus luck is above 75, so stronger students finish more often.
- The last line compares the average ability of everyone who enrolled with that of graduates only.
:::


Profiling only graduates makes the program's students look about 7 points stronger than the students it actually enrolled.

::: {.box .worked}
**Problem.** A program enrolls 100 students: 50 strong (average score 80) and 50 weaker (average 60). 90% of strong and 40% of weaker students graduate. What's the average score of enrollees vs graduates?

1. Enrolled: $(50 \times 80 + 50 \times 60)/100 = 70$.
2. Graduates: 45 strong + 20 weaker = 65. Average $= (45 \times 80 + 20 \times 60)/65 = (3600 + 1200)/65 = 73.8$.

**Answer:** Graduates look about 4 points stronger than the students the program actually enrolled, without the program changing anyone.
:::

## Read more

::: {.box .readmore}
[H.-Y. Kim (2018)](https://doi.org/10.5395/rde.2018.43.e43) explains ANCOVA: a model with a categorical predictor (the group) and a continuous one (the covariate). Its example shows a group difference that might partly be due to a covariate, the same reason we adjust for the pre-test here.

**Use it to read:** how the condition coefficient changes once `stigma_pre` is added to the model.
:::

### Source

Kim, H.-Y. (2018). Statistical notes for clinical researchers: Analysis of covariance (ANCOVA). *Restorative Dentistry & Endodontics, 43*(4), Article e43. https://doi.org/10.5395/rde.2018.43.e43

## Summary

- Correlation can come from causation, **reverse causation**, **confounding**, chance or **selection**.
- A **confounder** causes both X and Y; adjust for it, but you can only adjust for what you measured (and measured well).
- **Causal diagrams** guide adjustment: adjust for **confounders**, not **mediators** (for total effects), and never **colliders**.
- Selecting on a collider (admitted, survived, referred) creates fake correlations.
- **Randomization** removes all confounding; **ANCOVA** with a baseline score makes randomized estimates more precise.
- Without randomization: matching, difference-in-differences, regression discontinuity, natural experiments, each with its own assumption.
- Watch for **selection, survivorship, non-response, measurement and social-desirability bias**, **data drift**, and **regression to the mean**.
