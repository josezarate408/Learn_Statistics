
Two problems sit underneath every analysis: some answers are **missing**, and every score is measured with **error**. This chapter covers how to handle missing data, how to check that a measure is consistent and measures the right thing, and how latent-variable models (factor analysis and SEM) put measurement into the model, in nine illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** ask **why** data are missing, then use **multiple imputation** or **FIML** instead of dropping or averaging. Check that a scale is **reliable** (consistent) and **valid** (measures the right thing). Factor analysis and SEM model the thing you can't see directly.
:::

::: {.qprev}
Chapter 28 modeled the structure. Now the data's flaws: missing answers and imperfect measures.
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
| α (alpha) | the false-alarm rate you accept, usually 0.05 (or, in Chapter 23, a reliability index). |
| *b* (coefficient) | in regression, how much the prediction changes for 1 more unit of a predictor. |
:::







::: {.qproblem}
**Can we trust the program effect, given that some students skipped questions and stigma is measured with an imperfect scale?**
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** Some students skipped questions. What do we do about missing answers, and are our measures trustworthy?

**The variables we'll use:**

- `stig1 to stig4`: the four stigma statements, after the program. *Coded:* 1 to 5 each
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)
- `mhl_post`: mental health literacy: a knowledge quiz score, after the program. *Coded:* 0 to 20
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id | stig1| stig2| stigma_post| mhl_post| help_intent|
|:----------|-----:|-----:|-----------:|--------:|-----------:|
|ID001      |     3|     2|        2.75|        7|           4|
|ID002      |     4|     5|        4.00|        9|           5|
|ID003      |    NA|    NA|          NA|       NA|          NA|
|ID004      |     2|     2|        2.00|       13|           4|
|ID061      |     2|     2|        2.25|       10|           5|
|ID062      |     2|     1|        1.50|       12|           5|
|ID063      |     3|     4|        3.00|       10|           3|
|ID064      |     3|     2|        2.25|       13|           7|


:::

## Page 1: How much is missing?

:::: {.qpage}
::: {.qstep}
Count the holes in every variable:



![Missing answers for each question.](figures/ch28-o21_p1-1.png)


:::

::: {.qstep}
Only **89%** of students have every answer. The problem is that dropping everyone with any gap ("complete-case analysis") would throw away 11% of the sample, and maybe not a random 11%.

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

::: {.qwords}
**New words on this page**

- **FIML:** Full information maximum likelihood: fits a model using every answer people did give, without filling anything in.
:::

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



![Students who skipped a question differ from those who answered.](figures/ch28-o21_p3-1.png)


:::

::: {.qstep}
Students who skipped had **less family support**. The gaps aren't pure chance, but they're linked to something we **measured**. That points toward **MAR**. This helps because MAR is fixable, as long as we use family support when filling the gaps.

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



![Real answers (left) and the same data after mean imputation (right): the spread collapses.](figures/ch28-o21_p4-1.png)


:::

::: {.qstep}
The class looks full, but everyone looks more alike: the SD drops from 1.295 to 1.222. The problem is that correlations weaken, and results look **more certain than they are**.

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

::: {.qwords}
**New words on this page**

- **Multiple imputation:** Filling in missing values several times with plausible guesses, analyzing each copy and combining the results.
:::

:::: {.qpage}
::: {.qstep}
Fill each hole with a **plausible** value (using the other variables), **several times**, with a bit of randomness each time. Then analyze each completed data set and **pool** the answers:



![Multiple imputation: several filled-in copies, analyzed and then combined.](figures/ch28-o21_p5-1.png)


:::

::: {.qwhy}
**Why multiple imputation here?**

- ✔ Some answers are **missing**, and the reason is linked to things we **measured** (MAR).
- ✔ Dropping incomplete students or filling in the average would bias results or overstate certainty.

:::

::: {.qnote}
**Assumptions to check:** missing at random (MAR); a good imputation model; enough imputations. How to check each one, and what to do if one fails: [Chapter 11, Exploring assumptions](10-assumptions.html).
:::




::: {.qstep}
The spread **between** the 20 answers captures our uncertainty about the missing values. Standard errors stay honest. Here the program effect on willingness is 0.63 (standard error 0.11) after imputation. This helps because we keep every student and still get honest uncertainty.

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

::: {.qtip}
**Tip:** Make a table of how many answers are missing for each variable before you do anything else. `colSums(is.na(data))` does it in one line.
:::

## Page 6: Reliability: is the measure consistent?

:::: {.qpage}
::: {.qstep}
Stigma was measured with **four items**. Think of four friends rating the same movie: if they mostly agree, their average is trustworthy.



![How much the four stigma items agree with each other.](figures/ch28-o21_p6-1.png)


:::

::: {.qstep}
**Cronbach's alpha** sums up how much the items agree. Ours is **α = 0.82**. The four items mostly agree, so their average is a trustworthy stigma score (about .70 or above is usually acceptable). Be careful, though: above .90 can mean the items are near-copies of each other.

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



![Validity: whether a measure hits its target.](figures/ch28-o21_p7-1.png)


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
Next: factor analysis models the hidden thing a set of items measures (Chapter 23 covers it in depth).
:::
::::

<details class="check"><summary>A scale always reads 5 points too high. Reliable? Valid?</summary><div>Reliable (consistent) but not valid (not accurate).</div></details>

## Page 8: Factor analysis: the thing you can't see

:::: {.qpage}
::: {.qstep}
We can't see "stigma" directly; we see four answers. **Factor analysis** treats stigma as a **latent** (hidden) variable that causes all four answers:



![Factor analysis: one hidden factor behind several items.](figures/ch28-o21_p8-1.png)



The orange numbers are **loadings**: how strongly each item reflects the factor.
:::

::: {.qwhy}
**Why confirmatory factor analysis (CFA) here?**

- ✔ The thing we care about (stigma) is **hidden**; we only see answers to four items.
- ✔ We want to check that the items really measure **one** shared thing.

:::

::: {.qnote}
**Assumptions to check:** the model fits the data; items treated as continuous; enough students and independence. How to check each one, and what to do if one fails: [Chapter 11, Exploring assumptions](10-assumptions.html).
:::




::: {.qstep}
**Fit indices** say whether one factor explains how the items go together. Ours: CFI = 1.000 (good above .95), SRMR = 0.004 (good below .08), RMSEA = 0.000. The one-factor model fits very well: one hidden "stigma" explains all four answers. Be careful, though: with only 4 items, RMSEA is unreliable, so lean on CFI and SRMR (see the assumptions card).

:::

::: {.qformula}
$$\text{item} = \lambda \times \text{factor} + e$$

$$\text{variance explained} = \lambda^2$$

| Symbol | Means | Here (item 4) |
|---|---|---|
| $\lambda$ | "lambda": the standardized loading | 0.76 |
| $\lambda^2$ | share of the item's variance the factor explains | 0.57 |
| $e$ | the item's own error | 0.43 of its variance |

**Does R calculate this for you?** Yes: `fa()` from the **psych** package (or `factanal()` in base R) estimates every loading λ for you.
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
Next: put measurement and paths together in SEM.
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

::: {.qnote}
**Assumptions to check:** the right order of causes; no hidden common cause of mediator and outcome; the model fits, and missing data are MAR. How to check each one, and what to do if one fails: [Chapter 11, Exploring assumptions](10-assumptions.html).
:::




::: {.qstep}
Follow the dominoes. **a** is negative: the program **lowers** stigma. **b** is negative: more stigma means less willingness, so **less** stigma means **more** willingness.

Two "downs" make an "up": **indirect effect** = a × b = −0.43 × −0.91 = **0.39**, 95% confidence interval [0.26, 0.52]. Part of the program's effect on willingness travels through lowering stigma.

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

**Does R calculate this for you?** Yes: the **lavaan** package estimates *a*, *b* and their product (with a standard error) when you define `indirect := a*b` in the model.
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

## Page 10: A worked example by hand: what mean imputation does



:::: {.qpage}
::: {.qstep}
**How much is missing?** End-of-year knowledge (`mhl_post`) is missing for 36 of 600 students: 36 ÷ 600 = **6.0%**.

**Mean imputation** fills every gap with the average of the observed scores (11.28). It seems harmless, but compare:

| | Observed scores only | After mean imputation |
|---|---|---|
| n | 564 | 600 |
| Mean | 11.278 | 11.278 |
| SD | 3.666 | 3.554 |

The mean doesn't change, but the **SD shrinks**: 36 students were given exactly the average, so they add nothing to the spread while the n goes up. Why? The SD's numerator (the sum of squared distances) stays the same, but it's divided by a bigger n − 1:

$$\hat{s}_{imputed} = \hat{s}_{observed} \times \sqrt{\frac{n_{obs} - 1}{n - 1}} = 3.666 \times \sqrt{\frac{563}{599}} = 3.554$$

A smaller SD gives smaller standard errors and p-values: the analysis looks more certain than it is. Mean imputation also weakens correlations with other variables. That's why **multiple imputation** is preferred: it fills gaps with plausible values plus random variation, several times over.



```{.r}
y <- survey$mhl_post
yi <- ifelse(is.na(y), mean(y, na.rm = TRUE), y)          # mean imputation
round(c(sd_observed = sd(y, na.rm = TRUE), sd_imputed = sd(yi)), 3)
```



```{.output}
sd_observed  sd_imputed 
      3.666       3.554 
```


:::

::: {.qnote}
**Analogy:** filling the blanks in a class photo with copies of the "average student" makes the class look much more alike than it really is.
:::
::::

## Page 11: Practice problems



**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. Data missing for reasons unrelated to anything are missing completely at \_\_\_\_\_ (MCAR).</summary><div>random</div></details>

<details class="check"><summary>b. Data whose missingness depends only on observed variables are \_\_\_\_\_ (MAR).</summary><div>missing at random</div></details>

<details class="check"><summary>c. Dropping every case with any missing value is called \_\_\_\_\_ deletion.</summary><div>listwise</div></details>

<details class="check"><summary>d. Multiple imputation creates several \_\_\_\_\_ data sets and combines the results.</summary><div>completed (imputed)</div></details>

<details class="check"><summary>e. A measure that gives consistent results is \_\_\_\_\_; one that measures what it should is \_\_\_\_\_.</summary><div>reliable; valid</div></details>

**2. Who is missing?** Are students missing `mhl_post` more common in one condition? Compare the percentage missing.

<details class="check"><summary>Answer</summary><div>



`survey |> group_by(condition) |> summarise(share_missing = mean(is.na(mhl_post)))`: control 6.3%, CRMHL 5.7%. A χ² test gives p = .864: no evidence that missingness depends on condition.

</div></details>

**3. Multiple imputation.** Use `mice` to impute `mhl_post` and `stigma_post` (5 imputations, `seed = 4`), then fit `lm(mhl_post ~ condition)` and pool the results.

<details class="check"><summary>Answer</summary><div>



`imp <- survey |> select(condition, mhl_pre, mhl_post, stigma_post, help_intent) |> mice::mice(m = 5, seed = 4)`, then `summary(pool(with(imp, lm(mhl_post ~ condition))))`. CRMHL coefficient = 2.29 (SE 0.285), close to the complete-case estimate of 2.21.

</div></details>

::: {.qwrong}
**What could go wrong?** **Filling blanks with the average.** It feels tidy, but it makes everyone look more alike and your results more certain than they are. Use multiple imputation or FIML instead.
:::

## Summary

- **MCAR**: missingness unrelated to anything; **MAR**: related to observed variables; **MNAR**: related to the missing values themselves. You can't prove MAR vs MNAR.
- Check who is missing. Avoid **mean imputation** and **last observation carried forward**.
- **Multiple imputation** (`mice`) and **FIML** handle MAR data properly; run **sensitivity analyses** for MNAR.
- **Reliability** = consistency; **Cronbach's alpha** (or **omega**) for internal consistency; check **item–total correlations**.
- **Validity** = measuring the right thing: content, construct (convergent and discriminant), structural, and **measurement invariance** across groups.
- **Factor analysis** links observed items to **latent variables**. **CFA** tests a planned structure; check CFI/TLI, RMSEA, SRMR.
- **SEM** combines measurement and structural models, corrects for measurement error, and can estimate **indirect (mediated)** effects, which are causal only under strong assumptions.

::: {.qnext}
**Next chapter:** Chapter 30 shows how to answer the same questions the Bayesian way.

[Go to Chapter 30 →](29-bayesian.html)
:::
