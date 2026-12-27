
A questionnaire with 12 items doesn't measure 12 different things. Some items go together because they tap the same underlying idea, like "stigma" or "openness to help." **Factor analysis** finds those hidden groupings (**factors**), and **reliability analysis** checks whether each group of items measures consistently.

::: {.qnote}
**The whole chapter in one breath:** factor analysis looks for clusters of items that correlate with each other. Decide how many factors to keep (scree plot, parallel analysis), **rotate** them so each item loads mainly on one, name each factor from its items, then check each subscale's **reliability** with Cronbach's α (or ω), reversing any reverse-worded items first.
:::

::: {.qprev}
Chapter 22 analyzed several outcomes together. Chapter 23 asks how several **items** combine into a few underlying measures.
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

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** Do the 12 attitude questions really measure three separate things (stigma, openness and peer attitudes), as they were designed to?

**The variables we'll use:**

- `stig1 to stig4`: the four stigma statements, after the program. *Coded:* 1 to 5 each
- `open1 to open4`: openness to talking about mental health. *Coded:* 1 to 5 each
- `peer1 to peer4`: what students think their friends believe. *Coded:* 1 to 5 each

**The raw data** (first 8 of 600 students; `NA` means the student skipped that question):



|student_id | stig1| stig2| stig3| stig4| open1| open2|
|:----------|-----:|-----:|-----:|-----:|-----:|-----:|
|ID001      |     5|     5|     3|     3|     1|     2|
|ID002      |     3|     4|     3|     2|     4|     3|
|ID003      |     3|     3|     2|     5|     2|     2|
|ID004      |     4|     3|     5|     3|     3|     2|
|ID005      |     4|     3|     2|     3|     3|     2|
|ID006      |     1|     2|     2|     3|     5|     4|
|ID007      |     3|     3|     5|     3|     2|     1|
|ID008      |     4|     5|     4|     3|     1|     2|


:::

::: {.qroad}
**The steps in this chapter.** Here's the order you'll work in for exploratory factor analysis:

1. **Name your variables:** `att` (12 items: stig1–stig4, open1–open4, peer1–peer4). *(Page 1)*
2. **Look at the data before fitting anything:** enough students; items correlate enough to share factors; the correlations aren't all zero; reverse-worded items flipped first; how many factors?. *(Page 3)*
3. **Run the test** in R, then **read the results**. *(Page 4)*
4. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Page 6)*
5. **Write it up.** *(Page 5)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

::: {.qwords}
**New words on this page**

- **Factor analysis:** Finds a few hidden factors that explain why groups of questionnaire items go together.
- **Reverse-keyed item:** An item worded the opposite way, whose scores must be flipped before adding items up.
:::

## Page 1: Step 1 · What factor analysis does

::: {.qwords}
**New words on this page**

- **Maximum likelihood:** A way of fitting a model by finding the numbers that make the observed data most likely.
- **Communality:** The share of an item's variation explained by all the factors together.
:::

:::: {.qpage}


::: {.qstep}
**Where we're going.** A questionnaire often asks several questions (**items**) about the same idea. "I'd feel embarrassed to see a counselor" and "People would think less of me if I got help" both tap **stigma**. **Factor analysis** looks at how the items correlate and finds the hidden ideas (**factors**) that explain why some items go together.

Think of it like sorting a pile of songs into playlists without knowing the genres. Songs that people tend to like together end up in the same playlist, and only afterwards do you look inside and name each playlist ("rock," "jazz"). Factors are the playlists; items are the songs.

**When to use factor analysis:**

- to understand the **structure** of a questionnaire: which items go together;
- to **reduce** many items to a few scores;
- to check that a new scale measures what it's meant to (a step toward validity).

Our data: 12 items answered by the same 600 students on a 1–5 scale. They were written to cover stigma (`stig1`–`stig4`), openness to seeking help (`open1`–`open4`) and peer support (`peer1`–`peer4`). `open4` is worded the opposite way ("I'd rather handle problems alone"). (These items are simulated for teaching; the data file `school_attitudes.csv` is with the other practice data.)
:::

::: {.qstep}
**Factors, graphically.** A **loading** is how strongly an item relates to a factor, like a correlation (from −1 to +1). Picture each factor as an **axis**, and each item as a point placed by its loadings: items that cluster near one axis belong to that factor.

**Mathematically,** each item is modeled as a weighted sum of the factors plus its own unique part:

item = loading~1~ × factor~1~ + loading~2~ × factor~2~ + … + unique error A high loading = the item is a good indicator of that factor.

- **Factor scores:** each student's estimated position on each factor, which can be used in later analyses.

:::

::: {.qstep}
**Communality** is the share of an item's spread explained by the factors together (an item with a communality of .60 shares 60% of its variation with the factors); the rest is unique to that item. **Choosing a method** (how R estimates the factors): maximum likelihood (`fm = "ml"`) gives fit statistics and suits roughly normal items; principal axis (`fm = "pa"`) is sturdier when items are skewed.
:::
::: {.qnext}
Factors are hidden ideas behind groups of items. Next: the main choices you make when running a factor analysis.
:::
::::

<details class="check"><summary>An item has loadings of .72 on factor 1 and .05 on factor 2. Which factor does it belong to?</summary><div>Factor 1.</div></details>

## Page 2: Idea · Factor analysis vs PCA, extraction and rotation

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
**Factor extraction: eigenvalues and the scree plot.** How many factors to keep? ("Extraction" just means pulling the factors out of the correlations.)

In the code, `cor(att)` correlates all 12 items; `eigen(...)$values` gets the eigenvalues, one per possible factor; the rest plots them in order, with a dashed line at 1.



```{.r}
ev <- eigen(cor(att))$values
ggplot(data.frame(k = 1:12, ev = ev), aes(k, ev)) + geom_line(colour = blue) + geom_point(size = 2.5, colour = blue) +
  geom_hline(yintercept = 1, linetype = 2, colour = grey) + scale_x_continuous(breaks = 1:12) + labs(x = "Factor", y = "Eigenvalue")
```



![The scree plot: keep the factors before the curve flattens.](figures/ch22-n22_scree-1.png)



- **Kaiser's rule:** keep factors with eigenvalues above 1 (here 3). Simple, but often keeps too many.
- **The scree plot** ("scree" is the rubble at the bottom of a cliff): keep the factors before the curve flattens (the "elbow", after factor 3).
- **Parallel analysis** (best practice): keep factors whose eigenvalues beat those from random data. `fa.parallel(att, fa = "fa")` suggests 3 factors.

:::

::: {.qstep}
**Improving interpretation: factor rotation.** Unrotated factors are hard to read because most items load on the first one. Rotation turns the axes so each item loads strongly on **one** factor.

Think of it like turning a photo until the people in it line up neatly in rows. Nothing about the people changes; you're just looking from a better angle, so it's easy to see who belongs with whom.

- **Orthogonal rotation** (varimax): keeps factors uncorrelated.
- **Oblique rotation** (oblimin, promax): lets factors **correlate**. In psychology, constructs like stigma and openness usually do correlate, so oblique is usually more realistic.

:::
::: {.qnext}
Next: our example questionnaire, and checks that its data suit factor analysis.
:::
::::

<details class="check"><summary>Why does parallel analysis compare your eigenvalues with eigenvalues from random data?</summary><div>To keep only factors that explain more than random noise would; eigenvalues above 1 can appear by chance.</div></details>

## Page 3: Step 2 · Is the data suitable?

:::: {.qpage}
::: {.qstep}
**Sample size.** Common guides: at least 10 people per item, or 300+ people overall; with strong loadings, fewer can work. We have 600 people for 12 items: comfortable.
:::

::: {.qstep}
**Before running a factor analysis, check the data are suitable**, like checking the ingredients before baking.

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



In the code, `KMO(att)$MSA` gives the overall KMO value; `cortest.bartlett()` runs Bartlett's test on the correlation matrix and we keep just its p-value.

- **KMO** (Kaiser–Meyer–Olkin, a "measure of sampling adequacy" from 0 to 1): 0.77. Values above about .6 are acceptable, above .8 good. **What this means:** the items share enough to be factored.
- **Bartlett's test:** p-value < .001. **What this means:** the items aren't all unrelated. (It's almost always significant in big samples, so it's a minimal check.)
- Also check for items correlating above about .9 with another (near-duplicates).

:::

::: {.qstep}
**The distribution of data.** Look at each item's histogram (Chapter 11). With 5-point items that are roughly symmetric, maximum likelihood is fine; with very skewed items, use principal axis factoring or a polychoric correlation matrix (a type of correlation designed for rating-scale answers) (`fa(..., cor = "poly")`).
:::
::: {.qnext}
The data are suitable. Next: running the factor analysis and naming the factors.
:::
::::

<details class="check"><summary>KMO = .45. What should you conclude?</summary><div>The items don't share enough variance for factor analysis to be useful; reconsider the item set.</div></details>

## Page 4: Step 3 · Running the factor analysis in R

::: {.qwords}
**New words on this page**

- **Factor loading:** How strongly an item relates to a factor, like a correlation (above about .40 = belongs).
:::

:::: {.qpage}
::: {.qstep}
**Packages:** **psych** (`fa()`, `fa.parallel()`, `KMO()`, `alpha()`, `omega()`) and **GPArotation** (for oblique rotations).

**Factor extraction and rotation.** In `fa()`, `nfactors = 3` asks for three factors (what parallel analysis suggested), `rotate = "oblimin"` lets the factors correlate, and `fm = "ml"` uses maximum likelihood. `print(..., cutoff = 0.3, sort = TRUE)` hides small loadings and sorts items by factor, so the pattern is easy to see:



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
**Reading the loadings** (loadings below .3 are hidden). The columns `ML1`, `ML2` and `ML3` are the three factors (R names them by method; their order doesn't matter). Each row is an item, and the numbers show how strongly it loads on each factor:

- One factor gathers `stig1`–`stig4` → name it **Stigma**.
- One gathers `open1`–`open3` with **positive** loadings and `open4` with a **negative** one → **Openness to help**. The negative loading is the reverse-worded item behaving correctly.
- One gathers `peer1`–`peer4` → **Peer support**.

The questionnaire measures the three ideas it was written for, and every item loads clearly on one factor only.

:::

::: {.qstep}
**Communalities and factor correlations.** `efa$communality` holds each item's communality; `efa$Phi` (the Greek letter phi) holds the correlations between the factors:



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
**Factor scores** for each student, ready to use in other analyses (each student's estimated position on each factor, in z-score units: 0 = average):



```{.r}
head(round(efa$scores, 2), 3)
```



```{.output}
      ML3   ML1   ML2
[1,] 1.35 -1.27 -0.93
[2,] 0.02  0.47 -0.12
[3,] 0.19 -1.23 -0.44
```



Be careful, though: many researchers simply average each subscale's items instead (after reversing reversed items); that's simpler and usually correlates almost perfectly with factor scores.

:::
::: {.qnext}
Next: how to write up a factor analysis.
:::
::::

<details class="check"><summary>An item loads −.45 on a factor whose other items load +.6 to +.7. What's the most likely reason?</summary><div>The item is worded in the opposite direction (reverse-keyed), so it needs reversing before scoring.</div></details>

::: {.qtip}
**Tip:** Run `fa.parallel()` to decide how many factors to keep. It's more trustworthy than the old "eigenvalue above 1" rule.
:::

## Page 5: Step 5 · Writing it up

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

## Page 6: Step 4 · Checking reliability

:::: {.qpage}
::: {.qstep}
**Measures of reliability.** A reliable scale gives consistent results.

Think of it like a bathroom scale. A reliable one shows nearly the same weight if you step on it three times in a row. A questionnaire subscale is reliable when its items "agree" with each other, giving a consistent reading of the same idea. For questionnaires, the usual measure is **internal consistency**: do the items of a subscale agree with each other?

- **Split-half reliability:** split the items in two and correlate the halves; but it depends on how you split.
- **Cronbach's α:** in effect the average of all possible split-halves. From 0 to 1; about .70 or above is usually acceptable.
- **McDonald's ω (omega):** a modern alternative that doesn't assume all items are equally good indicators.

:::

::: {.qstep}
**Reliability analysis using R** for the Openness subscale. `alpha()` from the psych package computes Cronbach's α; `$total$raw_alpha` pulls out just the α value. First **without** reversing `open4` (`check.keys = FALSE` stops R from fixing it automatically):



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



Now telling R that `open4` is reverse-keyed (`keys = "open4"` flips its scores, so 5 becomes 1, 4 becomes 2, and so on):



```{.r}
op <- alpha(att[, c("open1", "open2", "open3", "open4")], keys = "open4")
op$total$raw_alpha
```



```{.output}
[1] 0.6997633
```



Α jumps from 0.22 to 0.70. Forgetting to reverse items is the most common reliability mistake.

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



Dropping any single item would lower α (only barely for `open4`, the weakest item), and every item correlates reasonably with the rest (r.drop), so all four earn their place.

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

## Page 7: Step 4 · A worked example by hand: Cronbach's alpha



:::: {.qpage}
::: {.qstep}
The four stigma items (`stig1` to `stig4`, each 1 to 5) are added up to make the stigma score. Are they consistent with each other? **Cronbach's alpha** answers that:

$$\alpha = \frac{k}{k - 1}\left(1 - \frac{\sum s^2_{item}}{s^2_{total}}\right)$$

where k is the number of items, Σs²~item~ is the sum of the items' variances, and s²~total~ is the variance of the total score.

For our 564 students:

- Item variances: 0.828, 0.799, 0.826, 0.789; their sum = **3.242**
- Variance of the total (sum of the 4 items) = **8.374**

$$\alpha = \frac{4}{3}\left(1 - \frac{3.242}{8.374}\right) = 1.333 \times 0.613 = 0.817$$

**Why it works:** if the items measure the same thing, they rise and fall together, so the total varies much more than the items do separately (the covariances add up). Then Σs²~item~ ÷ s²~total~ is small and α is high. Values around .70 or higher are usually considered acceptable; above .90 may mean the items are redundant.



```{.r}
it <- survey |> select(stig1, stig2, stig3, stig4) |> drop_na()
psych::alpha(it)$total$raw_alpha        # R's alpha
```



```{.output}
[1] 0.817182
```


:::

::: {.qnote}
**Analogy:** four judges scoring the same diver. If their scores move up and down together from dive to dive, they agree (high α); if each judge is all over the place, they don't.
:::
::::

## Page 8: Practice problems



**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. Factor analysis looks for a few unseen \_\_\_\_\_ that explain the correlations among many items.</summary><div>factors (latent variables)</div></details>

<details class="check"><summary>b. A \_\_\_\_\_ shows each factor's eigenvalue, to help decide how many factors to keep.</summary><div>scree plot</div></details>

<details class="check"><summary>c. A factor loading is like the \_\_\_\_\_ between an item and a factor.</summary><div>correlation</div></details>

<details class="check"><summary>d. Oblique rotation allows the factors to \_\_\_\_\_; orthogonal rotation does not.</summary><div>correlate</div></details>

<details class="check"><summary>e. Cronbach's α measures \_\_\_\_\_.</summary><div>internal consistency (reliability) of a set of items</div></details>

**2. Three scales.** The file `school_attitudes.csv` has 12 items: `stig1`–`stig4`, `open1`–`open4` and `peer1`–`peer4`. Run a 3-factor analysis with oblique rotation. Do the items group as expected?

<details class="check"><summary>Answer</summary><div>



`psych::fa(att[, -1], nfactors = 3, rotate = "oblimin", fm = "ml")`. Each item's largest loading: stig1 → factor 1; stig2 → factor 1; stig3 → factor 1; stig4 → factor 1; open1 → factor 2; open2 → factor 2; open3 → factor 2; open4 → factor 2; peer1 → factor 3; peer2 → factor 3; peer3 → factor 3; peer4 → factor 3. Items from the same scale load on the same factor, so the three scales hold together.

</div></details>

**3. Reliability of each scale.** Compute Cronbach's α for the openness items and the peer items. Watch out: `open4` is worded the opposite way.

<details class="check"><summary>Answer</summary><div>



First reverse-score `open4` (on a 1–5 scale, new = 6 − old): `att$open4r <- 6 - att$open4`. Then `psych::alpha(att[, c("open1", "open2", "open3", "open4r")])` gives α = 0.70. Without reversing, α comes out misleadingly low (0.22), because `open4` pulls against the others. The peer items give α = 0.68.

</div></details>

## Summary

- **Factor analysis** finds hidden **factors** that explain why items go together; **PCA** reduces data without a model of hidden causes.
- Check suitability: enough people, **KMO** above about .6, Bartlett's test, no near-duplicate items.
- Choose the number of factors with **parallel analysis** and the **scree plot** (Kaiser's eigenvalue-above-1 rule often keeps too many).
- **Rotate** (oblique, like oblimin, when factors may correlate), then name factors from their high-loading items. Report method, rotation, loadings and variance explained.
- **Reliability:** Cronbach's α (or ω) per subscale, about .70 or more; **reverse** reverse-worded items first; α rises with items and doesn't prove one dimension.
- Our questionnaire: three clear factors (stigma, openness, peer support), each with acceptable reliability.

## Page 9: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** Do the 12 attitude questions really measure three separate things (stigma, openness and peer attitudes), as they were designed to?

**Why factor analysis?** We have many questionnaire **items**, and we want to know how many hidden factors explain the way they move together. There's no single p-value at the heart of this one; instead, several checks and judgments lead to a decision.
:::

::: {.qstep}
### Step 1 · Name your variables

- `stig1`–`stig4`: stigma items. `open1`–`open4`: openness items (`open4` is worded backwards). `peer1`–`peer4`: peer-attitude items. All are 1-to-5 ratings, from `school_attitudes.csv`.

:::

::: {.qstep}
### Step 2 · Look at the data before running the analysis



```{.r}
att22 <- read.csv("school_attitudes.csv")[, -1]
att22$open4 <- 6 - att22$open4      # flip the backwards item first (1↔5, 2↔4)
dim(att22)
```



```{.output}
[1] 600  12
```



**What we see:** 600 students and 12 items, 50 students per item. **Passes** (5 to 10 per item is the usual minimum).

*Check: do the items correlate enough to share factors?*



```{.r}
psych::KMO(att22)$MSA
```



```{.output}
[1] 0.7650662
```



```{.r}
psych::cortest.bartlett(cor(att22), n = nrow(att22))
```



```{.output}
$chisq
[1] 1242.488

$p.value
[1] 1.528339e-216

$df
[1] 66
```



**Results:** the KMO is .77 ("middling to good"; above .6 is needed), and every item's own value is at least .73. Bartlett's test, χ²(66) = 1242.5, p < .001, confirms the items aren't unrelated. Both **pass**.

*Check: how many factors?*



```{.r}
psych::fa.parallel(att22, fa = "fa")
```



![](figures/ch22-p22_c-1.png)



```{.output}
Parallel analysis suggests that the number of factors =  3  and the number of components =  NA 
```



**Result:** parallel analysis suggests **3** factors, matching the design.
:::

::: {.qstep}
### Step 3 · Run the analysis and read the results



```{.r}
efa22 <- psych::fa(att22, nfactors = 3, rotate = "oblimin", fm = "ml")
print(efa22$loadings, cutoff = 0.3)
```



```{.output}

Loadings:
      ML3    ML1    ML2   
stig1  0.707              
stig2  0.645              
stig3  0.620              
stig4  0.494              
open1         0.723       
open2         0.659       
open3         0.591       
open4         0.454       
peer1                0.616
peer2                0.665
peer3                0.564
peer4                0.513

                 ML3   ML1   ML2
SS loadings    1.552 1.515 1.406
Proportion Var 0.129 0.126 0.117
Cumulative Var 0.129 0.256 0.373
```



**What it says:** a clean pattern. The four `stig` items load on one factor (.49 to .71), the four `open` items on another (.45 to .72) and the four `peer` items on the third (.51 to .67). No item loads strongly on two factors. Together, the three factors explain 37% of the variance in the items.
:::

::: {.qstep}
### Step 4 · Check reliability



```{.r}
psych::alpha(att22[, c("stig1", "stig2", "stig3", "stig4")])$total$raw_alpha
```



```{.output}
[1] 0.7115753
```



```{.r}
psych::alpha(att22[, c("open1", "open2", "open3", "open4")])$total$raw_alpha
```



```{.output}
[1] 0.6997633
```



```{.r}
psych::alpha(att22[, c("peer1", "peer2", "peer3", "peer4")])$total$raw_alpha
```



```{.output}
[1] 0.6793056
```



**What it says:** Cronbach's α (alpha) is .71 for stigma, .70 for openness and .68 for peer attitudes. The first two are acceptable (about .70 or higher); peer attitudes is just under, so it's worth noting as a limitation. Four-item scales often land around here.
:::

::: {.qstep}
### Step 5 · Answer the question in plain words

**Plain answer:** Yes. The 12 questions sort cleanly into the three intended groups, and each group is reasonably reliable, though the peer-attitudes items hang together a little less tightly.

**Write-up (APA style):**

> An exploratory factor analysis (maximum likelihood, oblimin rotation) of the 12 attitude items was appropriate, KMO = .77, Bartlett's χ²(66) = 1242.5, *p* < .001. Parallel analysis supported three factors, which matched the intended stigma, openness and peer-attitude scales (loadings .45–.72) and together explained 37% of the variance. Internal consistency was α = .71, .70 and .68, respectively.
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

- *Enough students:* Small samples give unstable factors; collect more data or use fewer items.
- *Items correlate enough to share factors:* Drop items with low individual MSA (below about 0.5).
- *The correlations aren't all zero:* The items share nothing: factor analysis isn't useful.
- *Reverse-worded items flipped first:* Unflipped items show negative loadings and lower reliability.
- *How many factors?:* Try one more and one fewer factor; choose the clearest solution.

:::
::::

::: {.qwrong}
**What could go wrong?** **Forgetting the backwards question.** One reverse-worded item that you forgot to flip can make a perfectly good scale look unreliable. Reverse it before computing α.
:::

::: {.qnext}
**Next chapter:** Chapter 24 shows how to predict yes/no outcomes with logistic regression.

[Go to Chapter 24 →](23-logistic.html)
:::
