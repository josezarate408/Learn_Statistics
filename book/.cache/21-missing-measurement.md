

Two problems sit underneath every analysis, quietly: some data are **missing**, and the data you do have are **imperfect measurements** of what you care about. Nobody can measure "stigma" directly; you measure answers to four questions and hope they capture it. This chapter covers both: how to handle missing data honestly, and how to check and model measurement, from reliability up to **structural equation modeling**.

## Missing data: how much, and where?



```{.r}
colSums(is.na(survey))[colSums(is.na(survey)) > 0]
```



```{.output}
      stig1       stig2       stig3       stig4 
         36          36          36          36 
stigma_post    mhl_post help_intent sought_help 
         36          36          65          36 
```



```{.r}
mean(complete.cases(survey))
```



```{.output}
[1] 0.8916667
```



::: {.box .code}
Here's what each part does:

- Line 1 counts missing values per column and shows only columns with at least one.
- `complete.cases()` is TRUE for rows with nothing missing, so its mean is the share of complete students.
:::


Thirty-six students have no post-test at all (they left or were absent), and another 29 skipped the help-seeking questions. By default, R's modelling functions silently drop any row with a missing value (**listwise deletion** or **complete-case analysis**). Whether that's a problem depends on **why** the data are missing.

::: {.box .worked}
**Problem.** 600 students; 36 have no post-test; 29 more skipped the help-seeking items. What percentage of students can be used in a model of help-seeking?

1. Missing help-seeking: $36 + 29 = 65$.
2. Usable: $600 - 65 = 535$, or $535/600 = 89\%$.

**Answer:** 89%. Before deciding whether that's OK, ask **who** the missing 11% are.
:::

## Three kinds of missingness

| Type | Meaning | Example | Complete-case analysis |
|---|---|---|---|
| **MCAR**: missing completely at random | Missingness has nothing to do with anything | A page of surveys lost in the mail | Unbiased (but loses power) |
| **MAR**: missing at random | Missingness depends on things you **measured** | Students with less family support skip more items, and you measured family support | Can be biased; fixable with MI or FIML |
| **MNAR**: missing not at random | Missingness depends on the **missing value itself** | Students with the most stigma skip the stigma questions | Biased; no method fully fixes it |

::: {.box .mistake}
**The names are confusing.** "Missing at random" does **not** mean "random". It means "random **once you account for the variables you have**". You can never fully prove MAR versus MNAR from the data, because the evidence would be in the values you don't have.
:::

::: {.box .analogy}
Think of a teacher collecting homework. **MCAR:** a few pages blew out the window, totally at random. **MAR:** students on the late bus missed collection; that's explained by something you know (bus schedules). **MNAR:** students who didn't finish hid their homework, so whether it's missing depends on the very thing you wanted to measure.

**Remember:** MCAR = pure chance; MAR = explained by what you've measured; MNAR = depends on the missing value itself.
:::

::: {.box .worked}
**Problem.** Classify each: (a) a server crash deleted a random 5% of surveys; (b) students with lower family support skipped more items, and you measured family support; (c) students with the most stigma skipped the stigma items.

1. (a) Unrelated to anything → **MCAR**.
2. (b) Explained by a measured variable → **MAR**.
3. (c) Depends on the missing value itself → **MNAR**.

**Answer:** MCAR, MAR, MNAR.
:::

## Who is missing?

You **can** check whether missingness is related to observed variables. Let's model whether a student skipped the help-seeking items:

::: {.box .analogy}
It's like a detective checking who skipped a meeting. You can't ask the absent people why, but you can see whether they share something you know about them, such as all working night shifts.

**Remember:** model who is missing from what you **do** know; it can show MAR, but it can never rule out MNAR.
:::



```{.r}
pres <- subset(survey, !is.na(stigma_post))           # students who took the post-test
pres$skipped <- is.na(pres$help_intent)
round(summary(glm(skipped ~ condition + family_support + stigma_pre, family = binomial, data = pres))$coefficients, 3)
```



```{.output}
               Estimate Std. Error z value Pr(>|z|)
(Intercept)       0.610      1.373   0.444    0.657
conditionCRMHL    0.947      0.419   2.261    0.024
family_support   -1.120      0.294  -3.811    0.000
stigma_pre       -0.136      0.275  -0.494    0.621
```



```{.r}
with(pres, tapply(family_support, skipped, mean))
```



```{.output}
   FALSE     TRUE 
3.558879 3.041379 
```



::: {.box .code}
Here's what each part does:

- `pres` keeps students who took the post-test, and `skipped` is TRUE if they left `help_intent` blank.
- The logistic regression (`glm(..., family = binomial)`) asks which observed variables predict skipping; `round(..., 3)` tidies the coefficient table.
- The last line compares average family support for skippers (TRUE) and answerers (FALSE).
:::


Students with **lower family support** were more likely to skip (and skipping differed by condition too). So the data are **not** MCAR. Students who answered had more family support, and since family support relates to willingness to seek help, the complete cases are a slightly rosier group.

::: {.box .worked}
**Problem.** Average family support is 3.56 for students who answered the help items and 3.04 for those who skipped. What does that suggest?

1. Difference: $3.56 - 3.04 = 0.52$ points, a sizable gap.
2. Family support is linked to willingness, so skippers probably differ on willingness too.

**Answer:** Data are not MCAR. Complete-case results may look a bit too rosy; include family support in the imputation model.
:::

## What not to do

- **Mean imputation** (filling holes with the average): keeps the mean but **shrinks** the spread and weakens correlations, making results look more certain than they are.
- **Last observation carried forward**: assumes nothing changed after a student left, which is rarely true.
- **Silently dropping** cases without saying how many or checking who they were.

::: {.box .analogy}
Mean imputation is like filling empty seats in a class photo with cardboard cutouts of the average student. The class looks full, but everyone suddenly looks more alike than they really are, so the spread (and the uncertainty) shrinks.

**Remember:** filling with the mean shrinks the SD and makes results look more certain than they are.
:::



```{.r}
x <- survey$help_intent
x_mean <- ifelse(is.na(x), mean(x, na.rm = TRUE), x)
c(sd_observed = sd(x, na.rm = TRUE), sd_after_mean_imputation = sd(x_mean))
```



```{.output}
             sd_observed sd_after_mean_imputation 
                1.294509                 1.222256 
```



::: {.box .code}
Here's what each part does:

- `ifelse(is.na(x), mean(...), x)` fills every blank with the average: mean imputation.
- The last line compares the SD before and after. It shrinks, because the filled-in values add no spread.
:::


::: {.box .worked}
**Problem.** Scores: 2, 4, 6, NA, NA. Fill the NAs with the mean and compare the SD before and after.

1. Mean of observed: $(2 + 4 + 6)/3 = 4$. SD of observed: 2.
2. After mean imputation: 2, 4, 6, 4, 4. SD $= \sqrt{(4 + 0 + 4 + 0 + 0)/4} = \sqrt{2} = 1.41$.



```{.r}
sd(c(2, 4, 6)); sd(c(2, 4, 6, 4, 4))
```



```{.output}
[1] 2
```



```{.output}
[1] 1.414214
```



**The code:**

SD before and after filling two blanks with the mean (4).


**Answer:** The SD shrinks from 2 to 1.41. Mean imputation makes data look less variable, and results more certain, than they are.
:::

## Multiple imputation

**Multiple imputation** (MI) fills each hole with a plausible value **predicted** from the other variables, plus random noise that reflects uncertainty. It does this several times (say 20), creating 20 complete data sets. You analyse each one and **pool** the results with **Rubin's rules**, so the final standard errors include the extra uncertainty from not knowing the missing values.

::: {.box .analogy}
Imagine guessing what an absent student would have answered, but doing it 20 times with slightly different, reasonable guesses. If your conclusion holds across all 20 versions, it doesn't hinge on one particular guess. Pooling the 20 results builds that uncertainty into your final answer.

**Remember:** multiple imputation = many plausible fill-ins, analyze each, pool with Rubin's rules.
:::



![Multiple imputation in three steps: impute several times, analyse each completed data set, pool the results.](figures/ch21-mi_diagram-1.png)



The `mice` package does all three steps:



```{.r}
suppressMessages(library(mice))
vars <- survey[, c("help_intent", "condition", "family_support", "stigma_pre", "stigma_post", "mhl_pre", "first_gen")]
imp <- mice(vars, m = 20, printFlag = FALSE, seed = 21)
pooled <- pool(with(imp, lm(help_intent ~ condition)))
summary(pooled)[, c("term", "estimate", "std.error", "p.value")]
```



```{.output}
            term estimate  std.error       p.value
1    (Intercept) 4.451667 0.07499699 4.222916e-227
2 conditionCRMHL 0.632000 0.10786659  9.326947e-09
```



```{.r}
summary(lm(help_intent ~ condition, data = survey))$coefficients[, c(1, 2, 4)]
```



```{.output}
                Estimate Std. Error      Pr(>|t|)
(Intercept)    4.4705882 0.07646528 5.169759e-234
conditionCRMHL 0.5940505 0.10905945  7.833377e-08
```



::: {.box .code}
Here's what each part does:

- `library(mice)` switches on the mice package (`suppressMessages()` hides its startup notes).
- `vars` keeps the variables used to predict the missing values.
- `mice(vars, m = 20)` makes 20 completed copies of the data, each with different plausible values filled in. `seed` makes it repeatable, and `printFlag = FALSE` hides progress messages.
- `with(imp, lm(...))` fits the model on all 20 copies, and `pool()` combines the results with Rubin's rules.
- The last two lines show the pooled result next to the complete-case regression.
:::


Here the two answers are close, which is reassuring. MI matters most when lots of data are missing or missingness is strongly tied to the outcome. Include in the imputation model every variable you'll analyse plus any that predict missingness (**auxiliary variables**), like family support here.

::: {.box .plain}
**FIML** (full information maximum likelihood) is the other principled approach. Instead of filling holes, it uses every available piece of data directly when estimating the model. Multilevel models (Chapter 20) and SEM software (below) can do this automatically. Under MAR, MI and FIML give similar answers.
:::

Neither method rescues MNAR data. For that, run **sensitivity analyses**: "if the students who skipped had willingness 0.5 points lower than predicted, would our conclusion change?"

::: {.box .worked}
**Problem.** Three imputed data sets give program effects 5.2, 4.9 and 5.4, each with SE 0.20 (so variance 0.04). Pool them with Rubin's rules.

1. Pooled estimate: $(5.2 + 4.9 + 5.4)/3 = 5.17$.
2. Within-imputation variance $W = 0.04$.
3. Between-imputation variance $B$ = variance of 5.2, 4.9, 5.4 = 0.063.
4. Total variance $T = W + (1 + 1/3)B = 0.04 + 1.333 \times 0.063 = 0.124$. SE $= \sqrt{0.124} = 0.35$.

**Answer:** Estimate 5.17, SE 0.35, larger than any single data set's 0.20, because it includes the uncertainty about the missing values.
:::

## Measurement reliability: is the measure consistent?

Stigma was measured with four items, each rated 1–5. The score is their average. **Reliability** asks how much of the score is consistent signal and how much is random noise. A common index of **internal consistency** is **Cronbach's alpha**:

::: {.box .analogy}
Think of four friends rating the same movie. If they mostly agree, their average rating is trustworthy. If they're all over the place, the average is mostly noise. Cronbach's alpha asks how much four items "agree" about the same student's stigma.

**Remember:** alpha = how consistently the items measure the same thing; about .70 or above is usually acceptable.
:::

$$\alpha = \frac{k}{k - 1}\left(1 - \frac{\sum s^2_{\text{item}}}{s^2_{\text{total}}}\right)$$

where $k$ is the number of items. If the items all measure the same thing, they move together, the total's variance is much bigger than the sum of the item variances, and alpha is high.



```{.r}
items <- na.omit(survey[, c("stig1", "stig2", "stig3", "stig4")])
round(cor(items), 2)
```



```{.output}
      stig1 stig2 stig3 stig4
stig1  1.00  0.51  0.52  0.55
stig2  0.51  1.00  0.51  0.55
stig3  0.52  0.51  1.00  0.53
stig4  0.55  0.55  0.53  1.00
```



```{.r}
k <- 4
k / (k - 1) * (1 - sum(apply(items, 2, var)) / var(rowSums(items)))
```



```{.output}
[1] 0.817182
```



::: {.box .code}
Here's what each part does:

- `items` keeps the four stigma items for students who answered all of them.
- `cor(items)` shows how the items correlate with each other.
- The last line is the alpha formula. `apply(items, 2, var)` gives each item's variance (the `2` means "by column"), and `var(rowSums(items))` is the variance of the total score.
:::


Alpha is about 0.82. Rough guides: above .70 is acceptable for research, above .80 good, above .90 needed for decisions about individual students. The `psych` package also gives **item–total correlations**: how well each item agrees with the rest.



```{.r}
a <- psych::alpha(items)
round(a$item.stats[, c("r.drop", "mean", "sd")], 2)
```



```{.output}
      r.drop mean   sd
stig1   0.63 2.64 0.91
stig2   0.63 2.65 0.89
stig3   0.63 2.63 0.91
stig4   0.66 2.68 0.89
```



::: {.box .code}
`psych::alpha()` computes alpha and item statistics. `a$item.stats` holds them; `r.drop` is each item's correlation with the total of the **other** items.
:::


::: {.box .mistake}
**Alpha is not proof of "one thing".** It rises just by adding more items, and it assumes every item is equally good. **McDonald's omega** relaxes that assumption. And a reliable measure isn't necessarily **valid**.
:::

::: {.box .worked}
**Problem.** Four students answer a 3-item scale:

| Student | Item 1 | Item 2 | Item 3 | Total |
|---|---|---|---|---|
| 1 | 4 | 3 | 4 | 11 |
| 2 | 5 | 4 | 5 | 14 |
| 3 | 3 | 3 | 2 | 8 |
| 4 | 4 | 5 | 4 | 13 |

Compute Cronbach's alpha.

1. Item variances: 0.667, 0.917, 1.583. Sum = 3.167.
2. Variance of totals (11, 14, 8, 13): 7.0.
3. $\alpha = \dfrac{3}{2}\left(1 - \dfrac{3.167}{7.0}\right) = 1.5 \times 0.548 = 0.82$.



```{.r}
items3 <- data.frame(i1 = c(4, 5, 3, 4), i2 = c(3, 4, 3, 5), i3 = c(4, 5, 2, 4))
psych::alpha(items3)$total$raw_alpha
```



```{.output}
[1] 0.8214286
```



**The code:**

`psych::alpha()` computes alpha; `$total$raw_alpha` pulls out just the alpha value.


**Answer:** α = .82, good internal consistency. (APA drops the leading zero because α can't exceed 1, even though R prints 0.82.)
:::

## Validity: does it measure the right thing?

A bathroom scale that always reads 5 pounds too heavy is **reliable** (consistent) but not **valid** (accurate). Types of validity evidence:

::: {.box .analogy}
The darts picture again: reliability is whether your darts land close together; validity is whether they land on the bullseye. A tight cluster in the wrong spot is reliable but not valid.

**Remember:** reliable = consistent; valid = measuring what you intended. You need both.
:::

- **Content validity**: do the items cover what "stigma" means? Ask experts and the community.
- **Construct validity**: does the score relate to other measures as theory predicts? Stigma should correlate negatively with willingness to seek help (**convergent/predictive**) and weakly with unrelated things like sleep (**discriminant**).
- **Structural validity**: do the items group the way you expect? That's what factor analysis tests.
- **Cross-cultural (measurement) invariance**: does the scale mean the same thing in different groups? For culturally relevant research this is essential: a stigma item about "what my family would think" can work very differently across cultures.



```{.r}
round(cor(survey$stigma_post, survey[, c("help_intent", "sleep_hrs")], use = "pairwise"), 2)
```



```{.output}
     help_intent sleep_hrs
[1,]       -0.44     -0.03
```



::: {.box .code}
Correlate stigma with two other variables at once. `use = "pairwise"` uses every student who has both values for each pair.
:::


::: {.box .worked}
**Problem.** A new stigma scale correlates −0.44 with willingness to seek help, 0.70 with an established stigma scale, and −0.03 with sleep. Label each as validity evidence.

1. 0.70 with another stigma scale → **convergent** validity.
2. −0.44 with willingness, as theory predicts → **predictive/criterion** validity.
3. −0.03 with sleep, which theory says is unrelated → **discriminant** validity.

**Answer:** All three support construct validity.
:::

## Factor analysis and latent variables

A **latent variable** is something you can't observe directly (stigma, anxiety, motivation) but that causes the answers you can observe. **Factor analysis** models each item as a **loading** times the latent factor, plus item-specific error.

::: {.box .analogy}
A latent variable is like the wind. You can't see it directly, but you see trees bending, flags flying and leaves swirling. Factor analysis looks at the "trees" (the item answers) and works out the "wind" (stigma) that's moving them together.

**Remember:** a latent factor is the hidden cause of the items moving together; loadings show how strongly each item follows it.
:::

- **Exploratory factor analysis** (EFA): "How many factors are in these items, and which items go together?"
- **Confirmatory factor analysis** (CFA): "Does my theory about which items measure which factor fit the data?"



![A one-factor model. The latent variable (circle) causes the four observed item answers (boxes); each item also has its own error (e). Loadings are the arrows' strengths.](figures/ch21-cfadiag-1.png)





```{.r}
suppressMessages(library(lavaan))
cfa_fit <- cfa("stigma =~ stig1 + stig2 + stig3 + stig4", data = survey)
standardizedSolution(cfa_fit)[1:4, c("lhs", "op", "rhs", "est.std")]
```



```{.output}
     lhs op   rhs est.std
1 stigma =~ stig1   0.721
2 stigma =~ stig2   0.721
3 stigma =~ stig3   0.709
4 stigma =~ stig4   0.756
```



```{.r}
round(fitMeasures(cfa_fit, c("chisq", "df", "pvalue", "cfi", "tli", "rmsea", "srmr")), 3)
```



```{.output}
 chisq     df pvalue    cfi    tli  rmsea   srmr 
 0.485  2.000  0.785  1.000  1.006  0.000  0.004 
```



::: {.box .code}
Here's what each part does:

- `library(lavaan)` switches on the lavaan package for latent variable models.
- In the model text, `=~` means "is measured by": the latent factor `stigma` is measured by the four items.
- `standardizedSolution()` gives the standardized loadings (`est.std`); `[1:4, ...]` shows the four loading rows.
- `fitMeasures()` gives fit indices: χ², CFI, TLI, RMSEA and SRMR.
:::


The standardized loadings are all similar and fairly strong. Fit indices tell you whether the model reproduces the item correlations:

- **CFI** and **TLI**: above about .95 is good.
- **RMSEA**: below about .06 is good.
- **SRMR**: below about .08 is good.

These are rules of thumb, not laws. Here the one-factor model fits very well.

::: {.box .worked}
**Problem.** Standardized loadings are 0.72, 0.72, 0.71 and 0.76. For item 4, how much of its variance does the factor explain, and how much is unique error?

1. Explained: $0.76^2 = 0.58$, or 58%.
2. Unique (error + item-specific): $1 - 0.58 = 0.42$.

**Answer:** 58% of item 4's variance comes from latent stigma, 42% from other things. Loadings above about 0.5 are usually considered solid.
:::

## Structural equation modeling (SEM)

**SEM** combines a measurement model (factors) with a **structural** model (regressions among the factors and other variables). Its big advantage: relationships between **latent** variables are corrected for measurement error, so they're not weakened by noisy items.

::: {.box .analogy}
SEM is like listening to a song through a filter that removes the static. Relationships between noisy item averages are muffled by measurement error; SEM estimates the relationships between the "clean" latent variables.

**Remember:** SEM = factor analysis + regression, with measurement error accounted for.
:::

Does the program lower **latent** stigma, and does latent stigma predict willingness to seek help?



```{.r}
model <- "
  stigma =~ stig1 + stig2 + stig3 + stig4     # measurement part
  stigma ~ a * crmhl                           # program -> stigma
  help_intent ~ b * stigma + c * crmhl         # stigma -> help, plus direct path
  indirect := a * b                            # program -> stigma -> help
"
survey$crmhl <- as.numeric(survey$condition == "CRMHL")
sem_fit <- sem(model, data = survey, missing = "fiml")
pe <- parameterEstimates(sem_fit)
pe[pe$label %in% c("a", "b", "c", "indirect"), c("label", "est", "se", "pvalue", "ci.lower", "ci.upper")]
```



```{.output}
      label    est    se pvalue ci.lower ci.upper
5         a -0.426 0.061   0.00   -0.546   -0.306
6         b -0.909 0.099   0.00   -1.103   -0.715
7         c  0.220 0.107   0.04    0.010    0.431
22 indirect  0.387 0.066   0.00    0.258    0.516
```



::: {.box .code}
The model is written as text between quotes:

- `=~` defines the latent factor (as in the CFA).
- `~` means "is predicted by". `a *`, `b *` and `c *` give each path a name.
- `:=` defines a new quantity from named paths: the indirect effect `a * b`.

Then:

- `crmhl` is a 1/0 version of condition.
- `sem(..., missing = "fiml")` fits the model, using every student's available data.
- `parameterEstimates()` lists every estimate; the last line keeps only the four named ones, with estimate, SE, p-value and CI.
:::


- **a**: the program lowers latent stigma.
- **b**: lower stigma goes with more willingness to seek help.
- **indirect** (a × b): the part of the program's effect on willingness that flows **through** stigma. This is a **mediation** analysis.
- **c**: the program's **direct** effect, apart from stigma.

Note `missing = "fiml"`: every student contributes whatever data they have (see the missing-data sections above).

::: {.box .story}


**Follow Maria through the chain.** Maria's school gets the program. Step 1 (*a* = -0.43): the program **lowers** her stigma; the minus sign means "lower." Step 2 (*b* = -0.91): lower stigma goes with **more** willingness to seek help. (The minus sign says more stigma goes with less willingness, so less stigma goes with more.)

**Why is the indirect effect positive?** Two downward steps make an upward result: the program pushes stigma down, and less stigma pushes willingness up. *a* × *b* = -0.43 × -0.91 = 0.39, a **gain** in willingness that travels **through** stigma.

**Picture it:** dominoes. The program knocks over the stigma domino, and that one knocks over the willingness domino. The direct effect (0.22) is the program nudging willingness by other routes, without going through stigma.

**In plain words:** part of the reason CRMHL students were more willing to seek help is that the program lowered their stigma.
:::

::: {.box .mistake}
**Mediation is a causal claim.** The program was randomized, so path **a** is causal. But stigma wasn't randomized, so path **b** can be confounded (Chapter 17). Treat indirect effects as "consistent with" a mechanism, not proof of one. Also, SEM needs reasonably large samples (a few hundred is a common minimum), and here students are clustered in schools; a fully correct model would also account for that (Chapter 20).
:::

::: {.box .worked}
**Problem.** Paths: program → stigma, a = −0.43; stigma → willingness, b = −0.91; direct program → willingness, c = 0.22. Compute the indirect and total effects.

1. Indirect $= a \times b = (-0.43)(-0.91) = 0.39$.
2. Total $= c + a b = 0.22 + 0.39 = 0.61$.
3. Share through stigma: $0.39/0.61 = 64\%$.

**Answer:** The program raises willingness by about 0.61 points in total, roughly two-thirds of it through lower stigma (if the model's causal assumptions hold).
:::

## Reading the output and writing it in APA 7





This chapter's methods produce several kinds of output. Here's how each is usually reported.

### Missing data and multiple imputation

Readers need to know **how much** was missing, **what you did** about it and **what software** did it. JARS-Quant lists missing-data handling among the things every quantitative paper should report (Appelbaum et al., 2018).

::: {.box .apa}
Willingness to seek help was missing for 65 of 600 students (11%). Missing values were handled with multiple imputation (20 imputations, mice package), and estimates were pooled with Rubin's rules. CRMHL students reported greater willingness than control students, *b* = 0.63, *SE* = 0.11, *p* < .001; a complete-case analysis gave similar results.
:::

### Reliability: Cronbach's alpha

`psych::alpha()` prints `raw_alpha` and `std.alpha` (alpha computed on standardized items) near the top. Report `raw_alpha` unless you averaged standardized items.

::: {.box .apa}
The four stigma items showed good internal consistency in this sample, α = .82.
:::

α is Greek (not italic) and can't exceed 1, so no leading zero, even though R prints `0.8`. Report it for **your** sample, not just the value from the scale's original paper.

### Confirmatory factor analysis fit



```{.r}
round(fitMeasures(cfa_fit, c("chisq", "df", "pvalue", "cfi", "tli", "rmsea", "srmr")), 3)
```



```{.output}
 chisq     df pvalue    cfi    tli  rmsea   srmr 
 0.485  2.000  0.785  1.000  1.006  0.000  0.004 
```



| What R prints | What it means | In APA |
|---|---|---|
| `chisq`, `df`, `pvalue` | Test of exact fit; non-significant means the model reproduces the data well | χ²(2) = 0.48, *p* = .785 |
| `cfi` | Comparative fit index; ≥ .95 is good | CFI = 1.00 |
| `tli` | Tucker–Lewis index; can go slightly above 1 | TLI = 1.01 (can exceed 1, so keep the zero) |
| `rmsea` | Root mean square error of approximation; ≤ .06 is good | RMSEA = .00 |
| `srmr` | Standardized root mean square residual; ≤ .08 is good | SRMR = .00 |

APA's statistics guide says to define abbreviations like CFA, RMSEA and SEM the first time you use them; common symbols like *M*, *SD* and *p* don't need defining (APA, 2022). The fit-index names are abbreviations, not symbols, so they aren't italic.

::: {.box .apa}
A one-factor confirmatory factor analysis (CFA) of the four stigma items fit the data well, χ²(2) = 0.48, *p* = .785, comparative fit index (CFI) = 1.00, Tucker–Lewis index (TLI) = 1.01, root mean square error of approximation (RMSEA) = .00, standardized root mean square residual (SRMR) = .00. Standardized loadings ranged from .71 to .76.
:::

### Structural equation model with an indirect effect

lavaan's `parameterEstimates()` prints `pvalue` as `0.00` when it's tiny. That isn't zero: write *p* < .001.

::: {.box .apa}
In a structural equation model (SEM) with full-information maximum likelihood, the program was associated with lower latent stigma, *b* = −0.43, 95% CI [−0.55, −0.31], and lower stigma with greater willingness to seek help, *b* = −0.91, 95% CI [−1.10, −0.72]. The indirect effect of the program on willingness through stigma was 0.39, 95% CI [0.26, 0.52], and the direct effect was 0.22, 95% CI [0.01, 0.43].
:::

::: {.box .papers}
Published papers often write α with a leading zero. A Canadian school study reported "α = 0.77" (Doan et al., 2020); in APA 7 that's α = .77. The fix is small, but reviewers notice it.
:::

### What the numbers mean in plain words

::: {.box .analogy}
An indirect effect is a **relay race**. The program hands the baton to stigma (path *a*), and stigma hands it to willingness (path *b*). The indirect effect, *a* × *b*, is how far the baton travels through that route. The direct effect, *c*, is the program's effect through every other route.

**Remember:** indirect = *a* × *b*; two negatives multiply to a positive.
:::

::: {.box .meaning}
Here's each number from this chapter's models, decoded:

| Number | Plain-English meaning |
|---|---|
| α = .82 | The four stigma items agree well with each other; most of the variation in the total score is consistent signal rather than noise. |
| Loadings .71–.76 | Each item tracks the hidden "stigma" factor fairly strongly and about equally. |
| CFI = 1.00, RMSEA = .00 | The one-factor model reproduces the pattern of item correlations very well. |
| *a* = −0.43 | Being in a CRMHL school goes with latent stigma 0.43 units **lower**. |
| *b* = −0.91 | Each 1-unit **increase** in latent stigma goes with willingness 0.91 points **lower**, for students in the same condition. |
| Indirect = 0.39 | *a* × *b* = (−0.43) × (−0.91) = 0.39. The program raised willingness by about 0.39 points **by lowering stigma**. Positive because lowering something harmful helps. |
| Direct = 0.22 | The program also raised willingness by about 0.22 points through routes other than stigma. |
| Pooled *b* = 0.63 (multiple imputation) | Read like any regression coefficient: CRMHL students were about 0.63 points more willing, with the missing answers accounted for. |
:::

::: {.box .mistake}
Latent variables have no natural units. "One unit of latent stigma" is set by the first item's scale (lavaan fixes the first loading to 1), so describe *a* and *b* as directions and relative sizes, and lean on the indirect effect, which is in willingness points.
:::

::: {.box .readmore}
Three short guides, one for each part of this chapter:

- [Tavakol and Dennick (2011)](https://doi.org/10.5116/ijme.4dfb.8dfd) explain what Cronbach's α means. It rises with more items and with items that correlate, and it belongs to **your** sample, so compute it each time. Commonly cited acceptable values range from .70 to .95.
- [Kang (2013)](https://doi.org/10.4097/kjae.2013.64.5.402) describes the three types of missing data (MCAR, MAR, MNAR) and the main ways of handling them.
- [Meule (2019)](https://doi.org/10.15626/MP.2018.870) describes the modern view of mediation testing: the indirect effect is *a* × *b*, and you test it directly rather than following the old step-by-step rules.

**Use them to read:** `raw_alpha`, the missing-data counts and the indirect-effect line of `parameterEstimates()`.
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

American Psychological Association. (2022). *APA Style numbers and statistics guide*. https://apastyle.apa.org/instructional-aids/numbers-statistics-guide.pdf

Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist, 73*(1), 3–25. https://doi.org/10.1037/amp0000191

Doan, N., Patte, K. A., Ferro, M. A., & Leatherdale, S. T. (2020). Reluctancy towards help-seeking for mental health concerns at secondary school among students in the COMPASS study. *International Journal of Environmental Research and Public Health, 17*(19), Article 7128. https://doi.org/10.3390/ijerph17197128

Tavakol, M., & Dennick, R. (2011). Making sense of Cronbach's alpha. *International Journal of Medical Education, 2*, 53–55. https://doi.org/10.5116/ijme.4dfb.8dfd

Kang, H. (2013). The prevention and handling of the missing data. *Korean Journal of Anesthesiology, 64*(5), 402–406. https://doi.org/10.4097/kjae.2013.64.5.402

Meule, A. (2019). Contemporary understanding of mediation testing. *Meta-Psychology, 3*. https://doi.org/10.15626/MP.2018.870

## Summary

- **MCAR**: missingness unrelated to anything; **MAR**: related to observed variables; **MNAR**: related to the missing values themselves. You can't prove MAR vs MNAR.
- Check who is missing. Avoid **mean imputation** and **last observation carried forward**.
- **Multiple imputation** (`mice`) and **FIML** handle MAR data properly; run **sensitivity analyses** for MNAR.
- **Reliability** = consistency; **Cronbach's alpha** (or **omega**) for internal consistency; check **item–total correlations**.
- **Validity** = measuring the right thing: content, construct (convergent and discriminant), structural, and **measurement invariance** across groups.
- **Factor analysis** links observed items to **latent variables**. **CFA** tests a planned structure; check CFI/TLI, RMSEA, SRMR.
- **SEM** combines measurement and structural models, corrects for measurement error, and can estimate **indirect (mediated)** effects, which are causal only under strong assumptions.
