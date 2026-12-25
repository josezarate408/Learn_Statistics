
Two problems sit underneath every analysis: some answers are **missing**, and every score is measured with **error**. This chapter covers how to handle missing data, how to check that a measure is consistent and measures the right thing, and how latent-variable models (factor analysis and SEM) put measurement into the model, in nine illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** ask **why** data are missing, then use **multiple imputation** or **FIML** instead of dropping or averaging. Check that a scale is **reliable** (consistent) and **valid** (measures the right thing). Factor analysis and SEM model the thing you can't see directly.
:::

::: {.qprev}
Chapter 20 modeled the structure. Now the data's flaws: missing answers and imperfect measures.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| *t* (t value) | the number a t-test produces: the difference divided by its noise (standard error). The farther from 0 (in either direction), the stronger the evidence. |
| df (degrees of freedom) | roughly, how much independent information a test has; set by the sample size and the number of groups. You report it in APA. |
| p-value (*p*) | how often luck alone would give a result at least this big if nothing were going on. Small (below .05) = luck is a poor explanation. |
| SE (standard error) | how much an estimate would wobble from sample to sample: the 'noise' in signal ÷ noise. |
| CI (confidence interval) | a range of believable values for the true effect, usually 95%. |
| *r* (correlation) | how strongly two numbers move together, from −1 to +1. |
| α (alpha) | the false-alarm rate you accept, usually 0.05 (or, in Chapter 21, a reliability index). |
| *b* (coefficient) | in regression, how much the prediction changes for 1 more unit of a predictor. |
:::







::: {.qproblem}
**Can we trust the program effect, given that some students skipped questions and stigma is measured with an imperfect scale?**
:::

## Page 1: How much is missing?

:::: {.qpage}
::: {.qstep}
Count the holes in every variable:



![](figures/ch22-o21_p1-1.png)


:::

::: {.qstep}
Only **89%** of students have every answer.

- **The problem:** dropping everyone with any gap ("complete-case analysis") would throw away 11% of the sample, and maybe not a random 11%.
:::



::: {.qback}
65 students skipped the willingness question; only 89% have every answer.
:::

::: {.qnext}
Some answers are missing. Next: why does it matter why?
:::
::::

<details class="check"><summary>What's the first question to ask about missing data?</summary><div>How much is missing, where, and why: who is missing?</div></details>

## Page 2: Why is it missing?

:::: {.qpage}
::: {.qstep}
Think of a teacher collecting homework:

- **MCAR** (missing completely at random): a few pages **blew out the window**. Pure chance.
- **MAR** (missing at random): students on the **late bus** missed collection. Explained by something you **know**.
- **MNAR** (missing not at random): students who didn't finish **hid** their homework. Missing *because of* the very thing you wanted to measure.
:::

::: {.qstep}
| Type | Dropping incomplete cases… |
|---|---|
| MCAR | Unbiased, but loses power |
| MAR | Can be biased; **fixable** with imputation or FIML |
| MNAR | Biased; nothing fully fixes it |
:::

::: {.qnote}
**Confusing name alert:** "missing at random" does **not** mean random. It means random **once you account for what you measured**. You can never fully prove MAR vs MNAR: the evidence is in the values you don't have.
:::



::: {.qback}
Missing data are only fixable if the reason is something we measured.
:::

::: {.qnext}
The reason matters. Next: who is missing here?
:::
::::

<details class="check"><summary>Students with the most stigma skip the stigma questions. Which type?</summary><div>MNAR: missingness depends on the missing value itself.</div></details>

## Page 3: Who is missing?

:::: {.qpage}
::: {.qstep}
Compare the students who skipped the willingness question with those who answered:



![](figures/ch22-o21_p3-1.png)


:::

::: {.qstep}
Students who skipped had **less family support**.

- **What this means:** the gaps aren't pure chance, but they're linked to something we **measured**. That points toward **MAR**.
- **Why it helps:** MAR is fixable, as long as we use family support when filling the gaps.
:::



::: {.qback}
Skippers had less family support, which we measured, so the missingness looks fixable (MAR).
:::

::: {.qnext}
We know who. Next: the tempting fixes to avoid.
:::
::::

<details class="check"><summary>Skippers differ from answerers on a measured variable. What does that suggest?</summary><div>The data aren't MCAR; they may be MAR if that variable explains the missingness, so include it in the imputation.</div></details>

## Page 4: What not to do

:::: {.qpage}
::: {.qstep}
**Mean imputation** (filling every hole with the average) is like filling empty seats in a class photo with **cardboard cutouts of the average student**:



![](figures/ch22-o21_p4-1.png)


:::

::: {.qstep}
The class looks full, but everyone looks more alike: the SD drops from 1.295 to 1.222.

- **The problem:** correlations weaken, and results look **more certain than they are**.
:::

::: {.qnote}
**Also avoid:** carrying the last observation forward (assumes nothing changed) and **silently** dropping cases without reporting how many and who.
:::



::: {.qback}
Filling holes with the average would make our results look more certain than they are.
:::

::: {.qnext}
Mean imputation fails. Next: multiple imputation works.
:::
::::

<details class="check"><summary>Why does mean imputation make results look too certain?</summary><div>It adds fake values exactly at the mean, shrinking the spread, so standard errors come out too small.</div></details>

## Page 5: Multiple imputation

:::: {.qpage}
::: {.qstep}
Fill each hole with a **plausible** value (using the other variables), **several times**, with a bit of randomness each time. Then analyze each completed data set and **pool** the answers:



![](figures/ch22-o21_p5-1.png)


:::

::: {.qwhy}
**Why multiple imputation here?**

- ✔ Some answers are **missing**, and the reason is linked to things we **measured** (MAR).
- ✔ Dropping incomplete students or filling in the average would bias results or overstate certainty.
:::

<!--ASSUME-->
::: {.qassume}
**✅ Check the assumptions: multiple imputation**

::: {.qa}
[Missing at random (MAR)]{.qa-t}

**What it means:** Whether an answer is missing can depend on things you **measured**, but not on the missing value itself.

**Why it matters:** Imputation predicts missing values from what you know. If students skipped a question **because** of their (unseen) answer, no prediction can recover it. Like guessing a test score for a student who skipped the test because they'd fail.

**Check it in R:**

MAR can't be proven, but you can see what predicts missingness:



```{.r}
round(summary(glm(skipped ~ family_support + condition + stigma_post,
                  family = binomial, data = pres))$coef, 3)
```



```{.output}
               Estimate Std. Error z value Pr(>|z|)
(Intercept)      -0.075      1.364  -0.055    0.956
family_support   -1.076      0.291  -3.696    0.000
conditionCRMHL    0.973      0.434   2.244    0.025
stigma_post       0.050      0.279   0.178    0.859
```



**What we found:** Family support and condition predict who skipped willingness. That's MAR-friendly, **as long as** those variables are in the imputation model, and they are.

**If it fails:** Do a sensitivity analysis: see how results change if the missing values were systematically higher or lower.
:::

::: {.qa}
[A good imputation model]{.qa-t}

**What it means:** The imputation model includes the analysis variables and the variables that predict missingness.

**Why it matters:** Leaving out a variable makes imputed values unrelated to it, which weakens real relationships.

**Check it in R:**

Check the variables passed to `mice()`.

**What we found:** It includes condition, family support, stigma before and after, knowledge and first-gen status.

**If it fails:** Add the missing predictors to the imputation model.
:::

::: {.qa}
[Enough imputations]{.qa-t}

**What it means:** Enough completed datasets that the results don't change when you rerun.

**Why it matters:** Too few imputations give p-values and confidence intervals that wobble from run to run. A widely used rule: the number of imputations should be at least the **percentage of students with any missing value**.

**Check it in R:**



```{.r}
round(mean(!complete.cases(vars)) * 100, 1)   # % of students with a gap
```



```{.output}
[1] 10.8
```



**What we found:** About 11% of students have at least one gap, so we need at least 11 imputations. We used 20.

**If it fails:** Increase `m` in `mice()`.
:::

::: {.qverdict}
**Verdict:** multiple imputation is appropriate, under the (untestable but plausible) MAR assumption.
:::

::: {.qrefs}
**📚 Where these rules come from**

- White, I. R., Royston, P., & Wood, A. M. (2011). Multiple imputation using chained equations: Issues and guidance for practice. *Statistics in Medicine, 30*(4), 377–399.
:::
:::
<!--/ASSUME-->




::: {.qstep}
The spread **between** the 20 answers captures our uncertainty about the missing values.

- **What this means:** standard errors stay honest. Here the program effect on willingness is 0.63 (standard error 0.11) after imputation.
- **Why it helps:** we keep every student and still get honest uncertainty.
:::


::: {.qread}


```{.output}
            term estimate  std.error       p.value
1    (Intercept) 4.451667 0.07499699 4.222916e-227
2 conditionCRMHL 0.632000 0.10786659  9.326947e-09
```



| R says | In plain English |
|---|---|
| conditionCRMHL estimate 0.63 | After filling the missing answers 20 times and pooling, CRMHL students were 0.63 points more willing. |
| std.error 0.11 | Includes the extra uncertainty from the missing answers. |
| p.value | Far below .05: a clear difference. |

**In APA 7:**

> Missing willingness scores (65 students, 11%) were handled with multiple imputation (20 data sets). Students in CRMHL schools reported higher willingness than students in control schools, *b* = 0.63, *SE* = 0.11, *p* < .001.
:::

::: {.qnote}
**FIML** (full-information maximum likelihood) is the other good option: it uses every answer each student gave without filling anything in. `lavaan` does it with `missing = "fiml"` (Page 9).
:::



::: {.qback}
After multiple imputation, the program effect on willingness is 0.63: essentially the same.
:::

::: {.qnext}
Missing data handled. Next: is the measure itself consistent?
:::
::::

<details class="check"><summary>Why impute several times instead of once?</summary><div>One filled-in data set treats guesses as real data. The variation across several captures the uncertainty about the missing values.</div></details>

## Page 6: Reliability: is the measure consistent?

:::: {.qpage}
::: {.qstep}
Stigma was measured with **four items**. Think of four friends rating the same movie: if they mostly agree, their average is trustworthy.



![](figures/ch22-o21_p6-1.png)


:::

::: {.qstep}
**Cronbach's alpha** sums up how much the items agree. Ours is **α = 0.82**.

- **What this means:** the four items mostly agree, so their average is a trustworthy stigma score (about .70 or above is usually acceptable).
- **Watch out:** above .90 can mean the items are near-copies of each other.
:::


::: {.qread}
[psych::alpha(items): raw_alpha = 0.817, std.alpha = 0.817, average_r = 0.528]{.rsays}

| R says | In plain English |
|---|---|
| raw_alpha = 0.82 | The four stigma items agree well: the scale score is mostly signal, not noise. |
| average_r = 0.53 | On average, any two items correlate 0.53. |

**In APA 7:**

> Internal consistency of the four-item stigma scale was acceptable, Cronbach's α = .82.
:::

::: {.qnote}
**Remember:** alpha measures consistency, not whether you're measuring the *right* thing. That's validity (next page).
:::



::: {.qback}
The stigma scale is consistent: Cronbach's α = 0.82.
:::

::: {.qnext}
Consistent, but is it right? Next: validity.
:::
::::

<details class="check"><summary>A 4-item scale has α = .55. What does that suggest?</summary><div>The items don't agree well; the total score contains a lot of noise.</div></details>

## Page 7: Validity: does it hit the target?

:::: {.qpage}
::: {.qstep}
Picture darts. **Reliable** = the darts land close together. **Valid** = they land on the bullseye. You need both:



![](figures/ch22-o21_p7-1.png)


:::

::: {.qstep}
Kinds of evidence that a stigma scale is **valid**:

- **Content**: do the items cover what stigma means? Ask experts **and** the community.
- **Construct**: stigma correlates −0.44 with willingness (as theory predicts) and only −0.03 with sleep (unrelated, as it should be).
- **Structure**: do the items group as expected? (Page 8.)
- **Cross-cultural invariance**: does the scale mean the same thing in different groups? Essential for culturally relevant research.
:::



::: {.qback}
Stigma relates to willingness as theory predicts, and barely to sleep.
:::

::: {.qnext}
Next: model the hidden thing the items measure, with factor analysis.
:::
::::

<details class="check"><summary>A scale always reads 5 points too high. Reliable? Valid?</summary><div>Reliable (consistent) but not valid (not accurate).</div></details>

## Page 8: Factor analysis: the thing you can't see

:::: {.qpage}
::: {.qstep}
We can't see "stigma" directly; we see four answers. **Factor analysis** treats stigma as a **latent** (hidden) variable that causes all four answers:



![](figures/ch22-o21_p8-1.png)



The orange numbers are **loadings**: how strongly each item reflects the factor.
:::

::: {.qwhy}
**Why confirmatory factor analysis (CFA) here?**

- ✔ The thing we care about (stigma) is **hidden**; we only see answers to four items.
- ✔ We want to check that the items really measure **one** shared thing.
:::

<!--ASSUME-->
::: {.qassume}
**✅ Check the assumptions: CFA**

::: {.qa}
[The model fits the data]{.qa-t}

**What it means:** One hidden "stigma" factor explains why the four items go together.

**Why it matters:** If the items actually measure two different things, forcing one factor gives a misleading score.

**Check it in R:**

**Fit indices** compare the model with the data. Common guides: CFI (comparative fit index) ≥ .95, SRMR (standardized root mean square residual) ≤ .08, RMSEA (root mean square error of approximation) ≤ .06. These are guides, not pass/fail laws.



```{.r}
round(fitMeasures(cfa_fit, c("df", "cfi", "rmsea", "srmr")), 3)
```



```{.output}
   df   cfi rmsea  srmr 
2.000 1.000 0.000 0.004 
```



**What we found:** CFI 1.00 and SRMR .004: excellent fit for one factor. One caution: with only 4 items, the model has just 2 degrees of freedom, and research shows RMSEA is unreliable with so few, so we lean on CFI and SRMR.

**If it fails:** Try a two-factor model, or drop items that don't fit.
:::

::: {.qa}
[Items treated as continuous]{.qa-t}

**What it means:** The default estimator treats the 1–5 answers as continuous numbers.

**Why it matters:** With few answer options or lopsided answers, treating them as continuous can distort the loadings.

**Check it in R:**

Research suggests 5 or more answer options can usually be treated as continuous, **if** answers aren't very lopsided. Ours have few 5s, so a good habit is a **sensitivity check**: refit treating the items as ordered categories and compare the loadings.



```{.r}
table(survey$stig1)
```



```{.output}

  1   2   3   4   5 
 56 196 216  88   8 
```



```{.r}
cfa_ord <- cfa("stigma =~ stig1 + stig2 + stig3 + stig4",
               data = survey, ordered = TRUE)
round(cbind(continuous = standardizedSolution(cfa_fit)$est.std[1:4],
            ordered    = standardizedSolution(cfa_ord)$est.std[1:4]), 2)
```



```{.output}
     continuous ordered
[1,]       0.72    0.76
[2,]       0.72    0.76
[3,]       0.71    0.75
[4,]       0.76    0.80
```



**What we found:** Loadings of about .71–.76 treated as continuous and .75–.80 treated as ordered: the same story (all four items strongly reflect stigma). Treating them as continuous is fine.

**If it fails:** Report the ordered-category model (`ordered = TRUE`).
:::

::: {.qa}
[Enough students and independence]{.qa-t}

**What it means:** A rough guide is at least 200 people; each person answers independently.

**Why it matters:** Small samples give unstable loadings and fit indices.

**Check it in R:**

Count the complete answers.

**What we found:** About 550 students: plenty. (Schools again bend independence slightly.)

**If it fails:** Collect more data; use a multilevel CFA for clustering.
:::

::: {.qverdict}
**Verdict:** the one-factor stigma measure is well supported.
:::

::: {.qrefs}
**📚 Where these rules come from**

- Hu, L., & Bentler, P. M. (1999). Cutoff criteria for fit indexes in covariance structure analysis: Conventional criteria versus new alternatives. *Structural Equation Modeling, 6*(1), 1–55.
- Kenny, D. A., Kaniskan, B., & McCoach, D. B. (2015). The performance of RMSEA in models with small degrees of freedom. *Sociological Methods & Research, 44*(3), 486–507. https://doi.org/10.1177/0049124114543236
- Rhemtulla, M., Brosseau-Liard, P. É., & Savalei, V. (2012). When can categorical variables be treated as continuous? A comparison of robust continuous and categorical SEM estimation methods under suboptimal conditions. *Psychological Methods, 17*(3), 354–373.
:::
:::
<!--/ASSUME-->




::: {.qstep}
**Fit indices** say whether one factor explains how the items go together. Ours: CFI = 1.000 (good above .95), SRMR = 0.004 (good below .08), RMSEA = 0.000.

- **What this means:** the one-factor model fits very well: one hidden "stigma" explains all four answers.
- **Watch out:** with only 4 items, RMSEA is unreliable, so lean on CFI and SRMR (see the assumptions card).
:::

::: {.qformula}
$$\text{item} = \lambda \times \text{factor} + e$$

$$\text{variance explained} = \lambda^2$$

| Symbol | Means | Here (item 4) |
|---|---|---|
| $\lambda$ | "lambda": the standardized loading | 0.76 |
| $\lambda^2$ | share of the item's variance the factor explains | 0.57 |
| $e$ | the item's own error | 0.43 of its variance |
:::

::: {.qread}
[cfi = 1.000, tli = 1.006, rmsea = 0.000, srmr = 0.004; loadings 0.72, 0.72, 0.71, 0.76]{.rsays}

| R says | In plain English |
|---|---|
| loadings | All four items reflect the stigma factor about equally and strongly. |
| CFI, TLI near 1 | The one-factor model reproduces how the items correlate. |
| RMSEA, SRMR near 0 | Little misfit left over. |

**In APA 7:**

> A one-factor confirmatory factor analysis fit the four stigma items well, CFI = 1.000, TLI = 1.006, RMSEA = 0.000, SRMR = 0.004, with standardized loadings from .71 to .76.
:::



::: {.qback}
One stigma factor fits the four items very well.
:::

::: {.qnext}
Last page: put measurement and paths together in SEM.
:::
::::

<details class="check"><summary>A standardized loading is 0.76. How much of the item's variance does the factor explain?</summary><div>0.76² = 0.58, about 58%; the rest is the item's own error.</div></details>

## Page 9: SEM: a chain of dominoes

:::: {.qpage}
::: {.qstep}
**Structural equation modeling** joins a factor model to regression paths. Our question: does the program raise willingness **by** lowering stigma?

<svg class="qfig" viewBox="0 0 360 170" role="img" aria-label="Path diagram: program to stigma to willingness, plus a direct path">
<g font-family="Comic Neue, Comic Relief, sans-serif" font-size="14" text-anchor="middle">
<defs><marker id="a21" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="#323232"/></marker></defs>
<rect x="10" y="110" width="90" height="40" rx="12" fill="#fff" stroke="#323232" stroke-width="2"/><text x="55" y="135" font-weight="700">Program</text>
<ellipse cx="180" cy="40" rx="52" ry="26" fill="#2f86b8"/><text x="180" y="45" fill="#fff" font-weight="700">Stigma</text>
<rect x="260" y="110" width="90" height="40" rx="12" fill="#fff" stroke="#323232" stroke-width="2"/><text x="305" y="135" font-weight="700">Willingness</text>
<path d="M75 108 L140 62" stroke="#323232" stroke-width="2.2" marker-end="url(#a21)"/><path d="M220 62 L285 108" stroke="#323232" stroke-width="2.2" marker-end="url(#a21)"/>
<path d="M102 130 L256 130" stroke="#9aa5b1" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#a21)"/>
<text x="88" y="78" fill="#d64545" font-weight="700">a = −0.43</text><text x="276" y="78" fill="#d64545" font-weight="700">b = −0.91</text>
<text x="180" y="152" fill="#7a8794">direct c = 0.22</text>
</g></svg>
:::

::: {.qwhy}
**Why SEM here?**

- ✔ We want a **chain** of effects: program → stigma → willingness (mediation).
- ✔ Stigma is **latent** (measured by items), and SEM handles that and missing data in one model.
:::

<!--ASSUME-->
::: {.qassume}
**✅ Check the assumptions: SEM and mediation**

::: {.qa}
[The right order of causes]{.qa-t}

**What it means:** The program comes before stigma, and stigma before willingness, in time.

**Why it matters:** A mediation chain claims X changes M, which changes Y. If M actually comes after Y, the story is backwards.

**Check it in R:**

Check the design: the program came first and was randomized; stigma and willingness were measured afterwards, at the same time.

**What we found:** The program → stigma link is causal (randomized). The stigma → willingness link is measured at the same time, so its direction is an assumption.

**If it fails:** Measure the mediator before the outcome in future studies.
:::

::: {.qa}
[No hidden common cause of mediator and outcome]{.qa-t}

**What it means:** Nothing unmeasured drives both stigma and willingness.

**Why it matters:** If, say, a supportive friend lowers stigma **and** raises willingness, the indirect effect is overstated. Randomizing the program doesn't protect this link.

**Check it in R:**

Can't be tested with the data. Think about plausible common causes and include them.

**What we found:** Family support, a likely common cause, is measured and can be added.

**If it fails:** Add measured confounders; run a sensitivity analysis.
:::

::: {.qa}
[The model fits, and missing data are MAR]{.qa-t}

**What it means:** The model matches the data, and FIML (full information maximum likelihood, which uses all available answers) assumes data are missing at random.

**Why it matters:** A poorly fitting model gives misleading paths; data missing for reasons tied to the missing values bias FIML just like imputation.

**Check it in R:**



```{.r}
round(fitMeasures(sem_fit, c("cfi", "rmsea", "srmr")), 3)
```



```{.output}
  cfi rmsea  srmr 
1.000 0.000 0.005 
```



**What we found:** CFI 1.00, RMSEA 0.00, SRMR .005: all well inside the cut-offs (CFI ≥ .95, RMSEA ≤ .06, SRMR ≤ .08), so the model fits.

**If it fails:** Revise the model based on theory, not just fit.
:::

::: {.qverdict}
**Verdict:** the program → stigma part is solid; the stigma → willingness part rests on assumptions about order and hidden causes, so describe the indirect effect cautiously.
:::
:::
<!--/ASSUME-->




::: {.qstep}
Follow the dominoes. **a** is negative: the program **lowers** stigma. **b** is negative: more stigma means less willingness, so **less** stigma means **more** willingness.

Two "downs" make an "up": **indirect effect** = a × b = −0.43 × −0.91 = **0.39**, 95% confidence interval [0.26, 0.52].

- **What this means:** part of the program's effect on willingness travels through lowering stigma.
:::

::: {.qformula}
$$\text{indirect} = a \times b$$

$$\text{total} = c + a \times b$$

| Symbol | Means | Here |
|---|---|---|
| $a$ | program → stigma | −0.43 |
| $b$ | stigma → willingness (holding the program constant) | −0.91 |
| $c$ | program → willingness by other routes (direct effect) | 0.22 |
| $a \times b$ | the part of the program's effect that travels **through** stigma | 0.39 |
:::

::: {.qread}


```{.output}
            label    est    se pvalue ci.lower ci.upper
a               a -0.426 0.061   0.00   -0.546   -0.306
b               b -0.909 0.099   0.00   -1.103   -0.715
c               c  0.220 0.107   0.04    0.010    0.431
indirect indirect  0.387 0.066   0.00    0.258    0.516
```



| R says | In plain English |
|---|---|
| a −0.43 | The program lowered the stigma factor. |
| b −0.91 | Less stigma went with more willingness. |
| indirect 0.39, CI [0.26, 0.52] | Part of the program's effect on willingness ran through lower stigma; the CI misses 0. |
| c 0.22 | Some of the effect came through other routes. |

**In APA 7:**

> In a structural equation model (FIML for missing data), the program reduced latent stigma, *a* = −0.43, *p* < .001, and lower stigma predicted greater willingness, *b* = −0.91, *p* < .001. The indirect effect was significant, *ab* = 0.39, 95% CI [0.26, 0.52], and the direct effect was *c* = 0.22, *p* = .040.
:::

::: {.qstep}
So part of why CRMHL students were more willing to seek help is that the program **lowered their stigma**. The direct path (c) is the program working through other routes. `missing = "fiml"` let the model use every answer students gave.
:::



::: {.qsolved}
**Problem solved:** yes. The program effect survives handling missing data properly, the stigma scale is reliable and valid, and the SEM shows *how* it works: part of the program's effect on willingness travels through lower stigma (indirect effect = 0.39).
:::

::: {.qnext}
Next chapter: everything so far was frequentist. Chapter 22 shows the Bayesian way to answer the same questions.

[Go to Chapter 22 →](22-bayesian.html)
:::
::::

<details class="check"><summary>a = −0.5 and b = −0.8. What's the indirect effect, and is it positive or negative?</summary><div>(−0.5) × (−0.8) = +0.40: positive.</div></details>

## Do it in R



```{.r}
library(mice); library(lavaan)
imp <- mice(vars, m = 20, printFlag = FALSE, seed = 21)
summary(pool(with(imp, lm(help_intent ~ condition))))
```



```{.output}
            term estimate  std.error statistic       df
1    (Intercept) 4.451667 0.07499699 59.357941 494.5083
2 conditionCRMHL 0.632000 0.10786659  5.859089 425.7867
        p.value
1 4.222916e-227
2  9.326947e-09
```



```{.r}
psych::alpha(items)$total$raw_alpha
```



```{.output}
[1] 0.817182
```



```{.r}
cfa_fit <- cfa("stigma =~ stig1 + stig2 + stig3 + stig4", data = survey)
fitMeasures(cfa_fit, c("cfi", "rmsea", "srmr"))
```



```{.output}
  cfi rmsea  srmr 
1.000 0.000 0.004 
```



::: {.box .code}
Here's what each part does:

- `mice(vars, m = 20)` makes 20 imputed data sets. `with(imp, lm(...))` fits the model in each, and `pool()` combines them.
- `psych::alpha(items)` gives Cronbach's alpha for the four stigma items.
- `cfa("stigma =~ stig1 + ...")` fits a one-factor model: `=~` means "is measured by." `fitMeasures()` prints the fit indices.
- The SEM (Page 9) uses `sem(model, data = survey, missing = "fiml")`, where `~` adds regression paths and `:=` defines the indirect effect a × b.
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
