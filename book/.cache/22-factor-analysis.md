
A questionnaire with 12 items doesn't measure 12 different things. Some items go together because they tap the same underlying idea, like "stigma" or "openness to help." **Factor analysis** finds those hidden groupings (**factors**), and **reliability analysis** checks whether each group of items measures consistently.

::: {.qnote}
**The whole chapter in one breath:** factor analysis looks for clusters of items that correlate with each other. Decide how many factors to keep (scree plot, parallel analysis), **rotate** them so each item loads mainly on one, name each factor from its items, then check each subscale's **reliability** with Cronbach's α (or ω), reversing any reverse-worded items first.
:::

::: {.qprev}
Chapter 21 analyzed several outcomes together. Chapter 22 asks how several **items** combine into a few underlying measures.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| factor | a hidden (latent) variable that explains why several items go together. |
| loading | how strongly an item relates to a factor (like a correlation). |
| communality (*h*²) | the share of an item's spread explained by all the factors. |
| eigenvalue | how much of the items' total spread a factor explains. |
| scree plot | eigenvalues plotted in order; look for the "elbow." |
| rotation | turning the factors so each item loads mainly on one (oblimin lets factors correlate). |
| PCA | principal components analysis: a data-reduction cousin of factor analysis. |
| Cronbach's α | how consistently a set of items measures one thing (0 to 1). |
:::

::: {.qproblem}
**What does our 12-item mental health attitudes questionnaire really measure, and how reliably?** We'll find its factors and check each subscale's reliability.
:::

::: {.qwords}
**New words on this page**

- **Factor analysis:** Finds a few hidden factors that explain why groups of questionnaire items go together.
:::

## Page 1: When to use factor analysis, and what factors are

::: {.qwords}
**New words on this page**

- **Maximum likelihood:** A way of fitting a model by finding the numbers that make the observed data most likely.
- **Communality:** The share of an item's variation explained by all the factors together.
:::

:::: {.qpage}


::: {.qstep}
**When to use factor analysis:**

- to understand the **structure** of a questionnaire: which items go together;
- to **reduce** many items to a few scores;
- to check that a new scale measures what it's meant to (a step toward validity).

Our data: 12 items answered by the same 600 students on a 1–5 scale. They were written to cover stigma (`stig1`–`stig4`), openness to seeking help (`open1`–`open4`) and peer support (`peer1`–`peer4`). `open4` is worded the opposite way ("I'd rather handle problems alone"). (These items are simulated for teaching; the data file `school_attitudes.csv` is with the other practice data.)
:::

::: {.qstep}
**Factors, graphically.** Picture each factor as an **axis**, and each item as a point placed by its loadings: items that cluster near one axis belong to that factor.

**Mathematically,** each item is modeled as a weighted sum of the factors plus its own unique part:

item = loading~1~ × factor~1~ + loading~2~ × factor~2~ + … + unique error

- **What this means:** a high loading = the item is a good indicator of that factor.
- **Factor scores:** each student's estimated position on each factor, which can be used in later analyses.
:::

::: {.qstep}
**Communality** is the share of an item's spread explained by the factors together; the rest is unique to that item. **Choosing a method:** maximum likelihood (`fm = "ml"`) gives fit statistics and suits roughly normal items; principal axis (`fm = "pa"`) is sturdier when items are skewed.
:::
::: {.qnext}
Factors are hidden ideas behind groups of items. Next: the main choices you make when running a factor analysis.
:::
::::

<details class="check"><summary>An item has loadings of .72 on factor 1 and .05 on factor 2. Which factor does it belong to?</summary><div>Factor 1.</div></details>

## Page 2: Factor analysis vs PCA, extraction and rotation

::: {.qwords}
**New words on this page**

- **Scree plot:** A graph of eigenvalues; keep the factors before the curve flattens (the 'elbow').
- **Rotation:** Turning the factor solution so each item loads clearly on one factor, making it easier to name.
- **PCA:** Principal components analysis: squeezes many items into a few summary scores; a cousin of factor analysis.
- **Parallel analysis:** Decides how many factors to keep by comparing your eigenvalues with those from random data.
:::

:::: {.qpage}
::: {.qstep}
**Factor analysis vs principal components analysis (PCA).**

- **Factor analysis** assumes hidden factors **cause** the items, and separates shared spread from each item's unique spread. Use it to understand constructs.
- **PCA** simply repackages **all** the spread into a few components, with no model of hidden causes. Use it to reduce data.
- **Theory behind PCA:** it finds the combination of items with the most variance (the first component), then the next combination uncorrelated with it, and so on. The variance of each component is its **eigenvalue**: how much of the items' shared story that one component tells. An eigenvalue of 3 means the factor carries as much information as 3 items' worth.
- In practice they often give similar answers; for questionnaires, factor analysis is the usual choice.
:::

::: {.qstep}
**Factor extraction: eigenvalues and the scree plot.** How many factors to keep?



```{.r}
ev <- eigen(cor(att))$values
ggplot(data.frame(k = 1:12, ev = ev), aes(k, ev)) + geom_line(colour = blue) + geom_point(size = 2.5, colour = blue) +
  geom_hline(yintercept = 1, linetype = 2, colour = grey) + scale_x_continuous(breaks = 1:12) + labs(x = "Factor", y = "Eigenvalue")
```



![](figures/ch22-n22_scree-1.png)



- **Kaiser's rule:** keep factors with eigenvalues above 1 (here 3). Simple, but often keeps too many.
- **The scree plot:** keep the factors before the curve flattens (the "elbow", after factor 3).
- **Parallel analysis** (best practice): keep factors whose eigenvalues beat those from random data. `fa.parallel(att, fa = "fa")` suggests 3 factors.
:::

::: {.qstep}
**Improving interpretation: factor rotation.** Unrotated factors are hard to read because most items load on the first one. Rotation turns the axes so each item loads strongly on **one** factor.

**Think of it like…** turning a photo until the people in it line up neatly in rows. Nothing about the people changes; you're just looking from a better angle, so it's easy to see who belongs with whom.

- **Orthogonal rotation** (varimax): keeps factors uncorrelated.
- **Oblique rotation** (oblimin, promax): lets factors **correlate**. In psychology, constructs like stigma and openness usually do correlate, so oblique is usually more realistic.
:::
::: {.qnext}
Next: our example questionnaire, and checks that its data suit factor analysis.
:::
::::

<details class="check"><summary>Why does parallel analysis compare your eigenvalues with eigenvalues from random data?</summary><div>To keep only factors that explain more than random noise would; eigenvalues above 1 can appear by chance.</div></details>

## Page 3: The research example: is the data suitable?

:::: {.qpage}
::: {.qstep}
**Sample size.** Common guides: at least 10 people per item, or 300+ people overall; with strong loadings, fewer can work. We have 600 people for 12 items: comfortable.
:::

::: {.qstep}
**Correlations between variables.** Items must correlate enough to share factors, but not so much that they're duplicates.



```{.r}
KMO(att)$MSA                                   # overall sampling adequacy
```



```{.output}
[1] 0.7650662
```



```{.r}
cortest.bartlett(cor(att), n = nrow(att))$p.value
```



```{.output}
[1] 1.528339e-216
```



- **KMO** (Kaiser–Meyer–Olkin): 0.77. Values above about .6 are acceptable, above .8 good. **What this means:** the items share enough to be factored.
- **Bartlett's test:** p-value < .001. **What this means:** the items aren't all unrelated. (It's almost always significant in big samples, so it's a minimal check.)
- Also check for items correlating above about .9 with another (near-duplicates).
:::

::: {.qstep}
**The distribution of data.** Look at each item's histogram (Chapter 10). With 5-point items that are roughly symmetric, maximum likelihood is fine; with very skewed items, use principal axis factoring or a polychoric correlation matrix (`fa(..., cor = "poly")`).
:::
::: {.qnext}
The data are suitable. Next: running the factor analysis and naming the factors.
:::
::::

<details class="check"><summary>KMO = .45. What should you conclude?</summary><div>The items don't share enough variance for factor analysis to be useful; reconsider the item set.</div></details>

## Page 4: Running the factor analysis in R

::: {.qwords}
**New words on this page**

- **Factor loading:** How strongly an item relates to a factor, like a correlation (above about .40 = belongs).
- **Reverse-keyed item:** An item worded the opposite way, whose scores must be flipped before adding items up.
:::

:::: {.qpage}
::: {.qstep}
**Packages:** **psych** (`fa()`, `fa.parallel()`, `KMO()`, `alpha()`, `omega()`) and **GPArotation** (for oblique rotations).

**Factor extraction and rotation:**



```{.r}
efa <- fa(att, nfactors = 3, rotate = "oblimin", fm = "ml")
```



```{.output .msg}
Loading required namespace: GPArotation
```



```{.r}
print(efa$loadings, cutoff = 0.3, sort = TRUE)
```



```{.output}

Loadings:
      ML3    ML1    ML2   
stig1  0.707              
stig2  0.645              
stig3  0.620              
open1         0.723       
open2         0.659       
open3         0.591       
peer1                0.616
peer2                0.665
peer3                0.564
peer4                0.513
stig4  0.494              
open4        -0.454       

                 ML3   ML1   ML2
SS loadings    1.552 1.515 1.406
Proportion Var 0.129 0.126 0.117
Cumulative Var 0.129 0.256 0.373
```


:::

::: {.qstep}
**Reading the loadings** (loadings below .3 are hidden):

- One factor gathers `stig1`–`stig4` → name it **Stigma**.
- One gathers `open1`–`open3` with **positive** loadings and `open4` with a **negative** one → **Openness to help**. The negative loading is the reverse-worded item behaving correctly.
- One gathers `peer1`–`peer4` → **Peer support**.
- **What this means:** the questionnaire measures the three ideas it was written for, and every item loads clearly on one factor only.
:::

::: {.qstep}
**Communalities and factor correlations:**



```{.r}
round(efa$communality, 2)
```



```{.output}
stig1 stig2 stig3 stig4 open1 open2 open3 open4 peer1 
 0.49  0.41  0.39  0.25  0.53  0.43  0.34  0.22  0.37 
peer2 peer3 peer4 
 0.44  0.32  0.28 
```



```{.r}
round(efa$Phi, 2)
```



```{.output}
     ML3   ML1   ML2
ML3  1.0 -0.30 -0.20
ML1 -0.3  1.00  0.15
ML2 -0.2  0.15  1.00
```



- **Communalities:** `stig4` and `open4` are the weakest items (about .2–.25): most of their spread is unique.
- **Factor correlations:** stigma correlates negatively with openness (−0.30 or similar) and with peer support. **What this means:** the factors are related, which is why an oblique rotation fits.
:::

::: {.qstep}
**Factor scores** for each student, ready to use in other analyses:



```{.r}
head(round(efa$scores, 2), 3)
```



```{.output}
      ML3   ML1   ML2
[1,] 1.35 -1.27 -0.93
[2,] 0.02  0.47 -0.12
[3,] 0.19 -1.23 -0.44
```



- **Watch out:** many researchers simply average each subscale's items instead (after reversing reversed items); that's simpler and usually correlates almost perfectly with factor scores.
:::
::: {.qnext}
Next: how to write up a factor analysis.
:::
::::

<details class="check"><summary>An item loads −.45 on a factor whose other items load +.6 to +.7. What's the most likely reason?</summary><div>The item is worded in the opposite direction (reverse-keyed), so it needs reversing before scoring.</div></details>

## Page 5: How to report factor analysis

:::: {.qpage}
::: {.qstep}
Report the decisions **and** the results: method, rotation, how you chose the number of factors, the suitability checks, the loadings (usually in a table) and the variance explained.

> An exploratory factor analysis (maximum likelihood, oblimin rotation) was conducted on the 12 attitude items. Sampling adequacy was acceptable (KMO = .77) and Bartlett's test was significant, χ²(66) = 1242, *p* < .001. Parallel analysis and the scree plot supported three factors, which together explained 37% of the variance. All items loaded above .40 on their intended factor (Stigma, Openness to help and Peer support) with no cross-loadings above .30. The factors were modestly correlated (|*r*| = .15 to .30).
:::
::: {.qnext}
We know which items belong together. Last page: are the items in each group consistent enough to add up into one score?
:::
::::

<details class="check"><summary>Name three decisions a factor analysis write-up should report.</summary><div>For example: the extraction method, the rotation, and how the number of factors was chosen.</div></details>

## Page 6: Reliability analysis

:::: {.qpage}
::: {.qstep}
**Measures of reliability.** A reliable scale gives consistent results. For questionnaires, the usual measure is **internal consistency**: do the items of a subscale agree with each other?

- **Split-half reliability:** split the items in two and correlate the halves; but it depends on how you split.
- **Cronbach's α:** in effect the average of all possible split-halves. From 0 to 1; about .70 or above is usually acceptable.
- **McDonald's ω (omega):** a modern alternative that doesn't assume all items are equally good indicators.
:::

::: {.qstep}
**Reliability analysis using R** for the Openness subscale, first **without** reversing `open4`:



```{.r}
alpha(att[, c("open1", "open2", "open3", "open4")], check.keys = FALSE)$total$raw_alpha
```



```{.output}
Some items ( open4 ) were negatively correlated with the first principal component and 
probably should be reversed.  
To do this, run the function again with the 'check.keys=TRUE' option
```



```{.output}
[1] 0.2210372
```



Now telling R that `open4` is reverse-keyed:



```{.r}
op <- alpha(att[, c("open1", "open2", "open3", "open4")], keys = "open4")
op$total$raw_alpha
```



```{.output}
[1] 0.6997633
```



- **What this means:** α jumps from 0.22 to 0.70. Forgetting to reverse items is the most common reliability mistake.
:::

::: {.qstep}
**Interpreting the output.** `alpha()` also shows, for each item, what α would be **if the item were dropped** and how well the item correlates with the rest:



```{.r}
round(data.frame(alpha_if_dropped = op$alpha.drop$raw_alpha, r.drop = op$item.stats$r.drop, row.names = rownames(op$alpha.drop)), 2)
```



```{.output}
       alpha_if_dropped r.drop
open1              0.59   0.56
open2              0.61   0.52
open3              0.65   0.47
open4-             0.69   0.39
```



- **What this means:** dropping any single item would lower α (only barely for `open4`, the weakest item), and every item correlates reasonably with the rest (r.drop), so all four earn their place.
:::

::: {.qstep}
**Interpreting Cronbach's α: cautionary tales.**

- α **rises with more items**, even mediocre ones, so long scales look reliable easily.
- A high α does **not** prove the items measure **one** thing; check that with factor analysis.
- α above about .90 can mean redundant, near-duplicate items.
- Compute α **separately for each subscale**, never for a whole multi-factor questionnaire.
:::

::: {.qstep}
**Reporting reliability analysis:**

> Internal consistency was acceptable for each subscale: Stigma, α = .71; Openness to help (with the reverse-worded item reversed), α = .70; Peer support, α = .68.
:::
::::

<details class="check"><summary>A 40-item questionnaire covering four different topics has α = .93. Does that show the items measure one thing?</summary><div>No. Alpha rises with the number of items and doesn't test whether items measure a single construct; compute it per subscale and use factor analysis for structure.</div></details>

## Summary

- **Factor analysis** finds hidden **factors** that explain why items go together; **PCA** reduces data without a model of hidden causes.
- Check suitability: enough people, **KMO** above about .6, Bartlett's test, no near-duplicate items.
- Choose the number of factors with **parallel analysis** and the **scree plot** (Kaiser's eigenvalue-above-1 rule often keeps too many).
- **Rotate** (oblique, like oblimin, when factors may correlate), then name factors from their high-loading items. Report method, rotation, loadings and variance explained.
- **Reliability:** Cronbach's α (or ω) per subscale, about .70 or more; **reverse** reverse-worded items first; α rises with items and doesn't prove one dimension.
- Our questionnaire: three clear factors (stigma, openness, peer support), each with acceptable reliability.

::: {.qnext}
**Next chapter:** Chapter 23 shows how to predict yes/no outcomes with logistic regression.

[Go to Chapter 23 →](23-logistic.html)
:::
