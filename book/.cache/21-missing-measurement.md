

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



Thirty-six students have no post-test at all (they left or were absent), and another 29 skipped the help-seeking questions. By default, R's modelling functions silently drop any row with a missing value (**listwise deletion** or **complete-case analysis**). Whether that's a problem depends on **why** the data are missing.

## Three kinds of missingness

| Type | Meaning | Example | Complete-case analysis |
|---|---|---|---|
| **MCAR**: missing completely at random | Missingness has nothing to do with anything | A page of surveys lost in the mail | Unbiased (but loses power) |
| **MAR**: missing at random | Missingness depends on things you **measured** | Students with less family support skip more items, and you measured family support | Can be biased; fixable with MI or FIML |
| **MNAR**: missing not at random | Missingness depends on the **missing value itself** | Students with the most stigma skip the stigma questions | Biased; no method fully fixes it |

::: {.box .mistake}
**The names are confusing.** "Missing at random" does **not** mean "random". It means "random **once you account for the variables you have**". You can never fully prove MAR versus MNAR from the data, because the evidence would be in the values you don't have.
:::

## Who is missing?

You **can** check whether missingness is related to observed variables. Let's model whether a student skipped the help-seeking items:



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



Students with **lower family support** were more likely to skip (and skipping differed by condition too). So the data are **not** MCAR. Students who answered had more family support, and since family support relates to willingness to seek help, the complete cases are a slightly rosier group.

## What not to do

- **Mean imputation** (filling holes with the average): keeps the mean but **shrinks** the spread and weakens correlations, making results look more certain than they are.
- **Last observation carried forward**: assumes nothing changed after a student left, which is rarely true.
- **Silently dropping** cases without saying how many or checking who they were.



```{.r}
x <- survey$help_intent
x_mean <- ifelse(is.na(x), mean(x, na.rm = TRUE), x)
c(sd_observed = sd(x, na.rm = TRUE), sd_after_mean_imputation = sd(x_mean))
```



```{.output}
             sd_observed sd_after_mean_imputation 
                1.294509                 1.222256 
```



## Multiple imputation

**Multiple imputation** (MI) fills each hole with a plausible value **predicted** from the other variables, plus random noise that reflects uncertainty. It does this several times (say 20), creating 20 complete data sets. You analyse each one and **pool** the results with **Rubin's rules**, so the final standard errors include the extra uncertainty from not knowing the missing values.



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



Here the two answers are close, which is reassuring. MI matters most when lots of data are missing or missingness is strongly tied to the outcome. Include in the imputation model every variable you'll analyse plus any that predict missingness (**auxiliary variables**), like family support here.

::: {.box .plain}
**FIML** (full information maximum likelihood) is the other principled approach. Instead of filling holes, it uses every available piece of data directly when estimating the model. Multilevel models (Chapter 20) and SEM software (below) can do this automatically. Under MAR, MI and FIML give similar answers.
:::

Neither method rescues MNAR data. For that, run **sensitivity analyses**: "if the students who skipped had willingness 0.5 points lower than predicted, would our conclusion change?"

## Measurement reliability: is the measure consistent?

Stigma was measured with four items, each rated 1–5. The score is their average. **Reliability** asks how much of the score is consistent signal and how much is random noise. A common index of **internal consistency** is **Cronbach's alpha**:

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



::: {.box .mistake}
**Alpha is not proof of "one thing".** It rises just by adding more items, and it assumes every item is equally good. **McDonald's omega** relaxes that assumption. And a reliable measure isn't necessarily **valid**.
:::

## Validity: does it measure the right thing?

A bathroom scale that always reads 5 pounds too heavy is **reliable** (consistent) but not **valid** (accurate). Types of validity evidence:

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



## Factor analysis and latent variables

A **latent variable** is something you can't observe directly (stigma, anxiety, motivation) but that causes the answers you can observe. **Factor analysis** models each item as a **loading** times the latent factor, plus item-specific error.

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



The standardized loadings are all similar and fairly strong. Fit indices tell you whether the model reproduces the item correlations:

- **CFI** and **TLI**: above about .95 is good.
- **RMSEA**: below about .06 is good.
- **SRMR**: below about .08 is good.

These are rules of thumb, not laws. Here the one-factor model fits very well.

## Structural equation modeling (SEM)

**SEM** combines a measurement model (factors) with a **structural** model (regressions among the factors and other variables). Its big advantage: relationships between **latent** variables are corrected for measurement error, so they're not weakened by noisy items.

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



- **a**: the program lowers latent stigma.
- **b**: lower stigma goes with more willingness to seek help.
- **indirect** (a × b): the part of the program's effect on willingness that flows **through** stigma. This is a **mediation** analysis.
- **c**: the program's **direct** effect, apart from stigma.

Note `missing = "fiml"`: every student contributes whatever data they have (see the missing-data sections above).

::: {.box .mistake}
**Mediation is a causal claim.** The program was randomized, so path **a** is causal. But stigma wasn't randomized, so path **b** can be confounded (Chapter 17). Treat indirect effects as "consistent with" a mechanism, not proof of one. Also, SEM needs reasonably large samples (a few hundred is a common minimum), and here students are clustered in schools; a fully correct model would also account for that (Chapter 20).
:::

## Summary

- **MCAR**: missingness unrelated to anything; **MAR**: related to observed variables; **MNAR**: related to the missing values themselves. You can't prove MAR vs MNAR.
- Check who is missing. Avoid **mean imputation** and **last observation carried forward**.
- **Multiple imputation** (`mice`) and **FIML** handle MAR data properly; run **sensitivity analyses** for MNAR.
- **Reliability** = consistency; **Cronbach's alpha** (or **omega**) for internal consistency; check **item–total correlations**.
- **Validity** = measuring the right thing: content, construct (convergent and discriminant), structural, and **measurement invariance** across groups.
- **Factor analysis** links observed items to **latent variables**. **CFA** tests a planned structure; check CFI/TLI, RMSEA, SRMR.
- **SEM** combines measurement and structural models, corrects for measurement error, and can estimate **indirect (mediated)** effects, which are causal only under strong assumptions.
