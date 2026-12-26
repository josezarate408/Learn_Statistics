
Do students with more stigma tend to be less willing to seek help? When two things are measured on the same people, the **correlation** says whether they move together, in which direction, and how strongly. This chapter builds it from scratch, tests it, and covers its cousins for ranks and yes/no variables.

::: {.qnote}
**The whole chapter in one breath:** the **covariance** says whether two variables move together; dividing it by both standard deviations gives **Pearson's r**, from −1 to +1. Test it with a p-value and a confidence interval, use **Spearman** or **Kendall** for ranks and skewed data, and remember: correlation is not causation.
:::

::: {.qprev}
Chapter 4 drew scatterplots. Chapter 5 turns a scatterplot into one number, and tests it.
:::

::: {.qtip}
**Remember:** You'll meet **p-values** in this chapter and the next, before we've properly explained them. For now, read a p-value as *how easily luck alone could produce a result like this*. Small (below .05) means luck is a poor explanation. Chapter 9 shows exactly where the number comes from.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| covariance | how much two variables move together, in their original units. |
| correlation (*r*) | the covariance made unit-free: from −1 (perfect opposite) through 0 (none) to +1 (perfect together). |
| *r*² | the share of the spread in one variable that goes along with the other. |
| Spearman's rho (*r*~s~) | a correlation of **ranks**; sturdy with skew and outliers. |
| Kendall's tau (τ) | another rank correlation; good for small samples with many ties. |
| point-biserial correlation | the correlation between a number and a true two-group variable. |
| Fisher's *z* | a transformation of *r* used for confidence intervals and comparing correlations. |
:::

::: {.qproblem}
**How strongly does stigma go with willingness to seek help?** We'll measure it, test it, put a range on it, and check whether it's the same in CRMHL and control schools.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**This chapter's question:** Do students who feel more stigma about mental health say they're less willing to seek help?

**The variables we'll use:**

- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id | stigma_post| help_intent|
|:----------|-----------:|-----------:|
|ID001      |        2.75|           4|
|ID002      |        4.00|           5|
|ID003      |          NA|          NA|
|ID004      |        2.00|           4|
|ID061      |        2.25|           5|
|ID062      |        1.50|           5|
|ID063      |        3.00|           3|
|ID064      |        2.25|           7|


:::

::: {.qroad}
**The steps in this chapter.** Here's the order you'll work in for Pearson's correlation:

1. **Name your variables:** `stigma_post` (first numeric variable); `help_intent` (second numeric variable). *(Page 11)*
2. **Look at the data before fitting anything:** both variables are numeric; the relationship is a straight line, not a curve; no extreme outliers; each variable is roughly normal; each student counted once. *(Pages 1, 9, 10)*
3. **Run the test** in R, then **read the results**. *(Pages 5, 6, 7)*
4. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Pages 8, 12, 13)*
5. **Write it up.** *(Page 13)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

::: {.qwords}
**New words on this page**

- **p-value:** How often luck alone would give a result this big if nothing were going on. Small (below .05) = luck is a poor explanation.
- **Effect size:** How big a difference or relationship is, in a form you can compare across studies (like Cohen's d).
- **Pearson's r:** The usual correlation, for two numeric variables with a straight-line relationship.
:::

## Page 1: Step 2 · Look at the scatterplot first

:::: {.qpage}


::: {.qstep}
**Where we're going.** This chapter is about one question: when one variable goes up, does another tend to go up or down with it? That's called a **relationship** (or an **association**). Here, our question is: do students with more stigma tend to be less willing to seek help?

Always **look** first. Each dot is one student: stigma across, willingness up.



![Stigma and willingness to seek help for each student. The cloud slopes downhill.](figures/ch05-n05_look-1.png)



A scatterplot shows three things:

- **Direction:** the cloud slopes **down**, so more stigma goes with less willingness (a **negative** relationship).
- **Strength:** the dots form a loose cloud, not a tight line, so the link is moderate.
- **Form:** roughly a straight line, not a curve.

Think of it like two dancers. If one steps forward whenever the other steps forward, they move together (positive). If one steps back whenever the other steps forward, they move in opposite directions (negative). If their steps have nothing to do with each other, there's no relationship.

:::

::: {.qstep}
The three basic patterns:



![Positive, no and negative relationships.](figures/ch05-n05_patterns-1.png)



- **Reading the three panels:** in "Positive," higher x goes with higher y. In "None," the dots form a shapeless blob. In "Negative," higher x goes with lower y, like our stigma and willingness.

This helps because the number we build next (the correlation) only makes sense once you've seen which pattern you have, and that it's a straight line rather than a curve.

:::

::: {.qstep}
**Why you must always plot first.** Here is a made-up pattern that is very strong but **curved**: a U-shape, like how anxiety and performance are sometimes described (too little or too much both hurt).



```{.r}
set.seed(8)
u <- data.frame(x = seq(-2, 2, length.out = 150))
u$y <- u$x^2 + rnorm(150, 0, 0.3)
cor(u$x, u$y)
```



```{.output}
[1] -0.0007122842
```



```{.r}
ggplot(u, aes(x, y)) + geom_point(alpha = 0.5, colour = purple) + labs(x = "X", y = "Y")
```



![A strong U-shaped pattern whose correlation is about zero.](figures/ch05-n05_ushape-1.png)



The dots follow a clear, tight U, yet the correlation is about −0.00, essentially **zero**.

- **Why:** Pearson's r only measures **straight-line** togetherness. On the left half Y falls as X rises; on the right half Y rises. The two halves cancel out.
- **The lesson:** r = 0 means "no straight-line relationship," not "no relationship." Look at the picture before you trust the number.

:::
::: {.qnext}
A scatterplot shows a relationship by eye. Next: how to turn that picture into a number, starting with the covariance.
:::
::::

<details class="check"><summary>A scatterplot's dots rise from bottom left to top right in a tight band. Describe the relationship.</summary><div>Positive (both go up together) and strong (a tight band).</div></details>

## Page 2: Idea · Covariance: how two things move together

::: {.qwords}
**New words on this page**

- **Covariance:** How much two measurements move up and down together, in their raw units (correlation is its standardized version).
:::

:::: {.qpage}
::: {.qstep}
Start with each student's distance from the mean on **both** variables. If a student is above average on stigma **and** below average on willingness, the two distances have opposite signs.

Multiply the two distances: a **cross-product**.

**A tiny example.** Say average stigma is 3 and average willingness is 4.

- Student A: stigma 4 (1 **above** average), willingness 3 (1 **below**). Cross-product = (+1) × (−1) = **−1**.
- Student B: stigma 2 (1 below), willingness 6 (2 above). Cross-product = (−1) × (+2) = **−2**.
- Student C: stigma 4 (1 above), willingness 5 (1 above). Cross-product = (+1) × (+1) = **+1**.

Most cross-products here are negative, so overall the two variables move in **opposite** directions.

- **Same signs** (both above, or both below average) → a **positive** cross-product.
- **Opposite signs** → a **negative** cross-product.

:::

::: {.qstep}
Average the cross-products (dividing by *n* − 1, the number of students minus 1, for the same reason as the standard deviation in Chapter 2) and you get the **covariance** ("co-variance": how two variables vary **together**). In R, `cov()` does all of this in one step:



```{.r}
cov(cd$stigma_post, cd$help_intent)
```



```{.output}
[1] -0.4048689
```



It's negative, so most students who are above average on one are below average on the other. The problem is that its size depends on the **units**. Measure willingness on a 1–100 scale instead of 1–7 and the covariance gets much bigger, even though the relationship is exactly the same. **Think of it like…** comparing prices in different currencies: 100 yen and 100 dollars are the same number but very different amounts. The covariance has the same problem: its size depends on the units. So you can't tell whether −0.40 is strong or weak.

:::

::: {.qformula}
$$\text{cov}(x, y) = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{n - 1}$$

| Symbol | Means | Here |
|---|---|---|
| $x_i - \bar{x}$ | a student's distance from the mean stigma | e.g. 4 − 2.65 |
| $y_i - \bar{y}$ | the same student's distance from the mean willingness | e.g. 3 − 4.76 |
| $\sum$ | add up the cross-products for every student | |
| $n - 1$ | number of students minus 1 | 534 |

**In plain English:** For each person, multiply "how far from average on X" by "how far from average on Y," then average those products. Mostly positive products = the two rise together; mostly negative = one rises as the other falls.

**Does R calculate this for you?** Yes: `cov(survey$stigma_post, survey$help_intent, use = "complete.obs")`.
:::
::: {.qnext}
The covariance shows whether two variables move together, but its size depends on their units. Next: standardizing fixes that and gives the correlation, r.
:::
::::

<details class="check"><summary>Why can't you compare a covariance between height in cm and weight in kg with one between height in inches and weight in pounds?</summary><div>Because the covariance depends on the units; the same relationship gives different covariances in different units.</div></details>

## Page 3: Idea · From covariance to r

::: {.qwords}
**New words on this page**

- **Coefficient:** A number in a model that tells how much one predictor changes the prediction (b).
:::

:::: {.qpage}
::: {.qstep}
To remove the units, divide the covariance by both standard deviations. That's **standardizing**, just like z-scores in Chapter 3. The result is **Pearson's correlation coefficient**, *r*:

r = covariance ÷ (SD of stigma × SD of willingness) = −0.405 ÷ (0.715 × 1.295) = **−0.44**

It's the same relationship as the covariance, now on a fixed scale from **−1 to +1**. Think of r as a **togetherness score**: +1 = the two always move up together, −1 = one always goes down as the other goes up, 0 = no straight-line togetherness at all. Think of it like converting every price into one currency before comparing. Dividing by the standard deviations converts the covariance into a "universal currency" that doesn't depend on the units. This helps because you can compare it across studies and units.

:::

::: {.qstep}
Reading *r*:

- **Sign:** + = the two rise together; − = one rises as the other falls.
- **Size:** 0 = no straight-line link; ±1 = the dots sit exactly on a line.
- **A common rough guide** (from the statistician Jacob Cohen): about ±0.1 is small, ±0.3 medium and ±0.5 large. These are only rules of thumb; what counts as big depends on the field.
- **Here:** −0.44 is a moderate negative relationship.
- **Reading the five panels below:** each shows 120 made-up dots with a different r. The closer r is to ±1, the more tightly the dots hug a line.



![What correlations from −0.9 to +0.9 look like.](figures/ch05-n05_rgrid-1.png)


:::

::: {.qformula}
$$r = \frac{\text{cov}(x, y)}{s_x \, s_y}$$

| Symbol | Means | Here |
|---|---|---|
| $\text{cov}(x, y)$ | the covariance | −0.405 |
| $s_x$, $s_y$ | the two standard deviations | 0.715 and 1.295 |
| $r$ | Pearson's correlation | −0.44 |

**In plain English:** Take the covariance and divide out both standard deviations. That strips away the units and squashes the answer between −1 and +1: the togetherness score.

**Does R calculate this for you?** Yes: `cor(x, y, use = "complete.obs")` does the covariance and both SDs in one go.
:::
::: {.qnext}
r runs from −1 to +1, whatever the units. Next: calculating r by hand, step by step, with six students, so the formula stops looking like magic.
:::
::::

<details class="check"><summary>Converting willingness from a 1–7 scale to a 1–100 scale changes the covariance. Does it change r?</summary><div>No. Dividing by the standard deviations removes the units, so r stays the same.</div></details>

## Page 4: Idea · Working out r by hand



:::: {.qpage}
::: {.qstep}
**When to use it.** When you have **two numeric variables** measured on the **same people** (for example, each student's stigma score and their willingness to seek help), and you want to know how strongly they move together in a straight line, you use Pearson's correlation, *r*.

**The formula:**

$$r = \frac{\sum (x - \bar{x})(y - \bar{y})}{\sqrt{\sum (x - \bar{x})^2 \; \sum (y - \bar{y})^2}}$$

where *x* and *y* are each person's two scores, $\bar{x}$ and $\bar{y}$ ("x-bar" and "y-bar") are the two averages, and Σ ("sigma") means "add up over everyone."
:::

::: {.qstep}
**How to calculate it, step by step:**

1. **Find the average of each variable.**
2. **For each person, subtract the averages** to get their distance from average on x and on y.
3. **Multiply each person's two distances together**, then add up those products. This is the top of the formula.
4. **Square each distance, add up the squares for x and for y separately**, multiply those two totals, and take the square root. This is the bottom.
5. **Divide the top by the bottom.** The answer is *r*, somewhere between −1 and +1.
:::

::: {.qstep}
**A worked example.** Six students, with stigma (x, 1–5) and willingness to seek help (y, 1–7). "Product" means (x − x̄) × (y − ȳ):

| x | y | x − x̄ | y − ȳ | Product |
|---|---|---|---|---|
| 1 | 6 | −1.83 | 1.67 | −3.06 |
| 2 | 6 | −0.83 | 1.67 | −1.39 |
| 2 | 5 | −0.83 | 0.67 | −0.56 |
| 3 | 4 | 0.17 | −0.33 | −0.06 |
| 4 | 3 | 1.17 | −1.33 | −1.56 |
| 5 | 2 | 2.17 | −2.33 | −5.06 |

1. **Averages:** x̄ = 2.83, ȳ = 4.33.
2. **Distances:** in the table above.
3. **Top:** add up the products = **−11.67**.
4. **Bottom:** Σ(x − x̄)² = 10.83 and Σ(y − ȳ)² = 13.33; √(10.83 × 13.33) = **12.02**.
5. **Divide:** r = −11.67 ÷ 12.02 = **−0.97**.

**What it means:** a very strong negative relationship. In these six students, the more stigma, the less willing to seek help.
:::

::: {.qstep}
**Does R calculate this for you? Yes.** In real work you skip all the steps above: one line of R does every one of them. We worked through them by hand once so you know what R is doing. Here is that line, and it gives the same answer. 



```{.r}
cor(c(1, 2, 2, 3, 4, 5), c(6, 6, 5, 4, 3, 2))
```



```{.output}
[1] -0.9707253
```



Same answer, no arithmetic.
:::
::: {.qnext}
You can calculate r by hand. Next: the routine for running a correlation analysis in R, from data to write-up.
:::
::::

<details class="check"><summary>In step 3, most products came out negative. What does that tell you before you even finish?</summary><div>That r will be negative: students above average on one variable tend to be below average on the other.</div></details>

## Page 5: Steps 1–3 in R: the data and the procedure

::: {.qwords}
**New words on this page**

- **Spearman's correlation:** A correlation computed on ranks, so it handles skewed data, outliers and curved (but steady) relationships.
- **Kendall's tau:** Another rank-based correlation, better for small samples with many tied scores.
- **Matrix:** A grid of numbers handled as one object, like a small spreadsheet.
:::

:::: {.qpage}
::: {.qstep}
**Data entry.** For a correlation, each **row is one person** and each **variable is a column**, so the two scores you're correlating sit side by side:

| student_id | stigma_post | help_intent |
|---|---|---|
| ID001 | 2.75 | 4 |
| ID002 | 3.25 | 5 |
| … | … | … |
:::

::: {.qstep}
**Packages for correlation in R** (a package is an add-on toolkit; load one with `library(name)`, or use one function from it with `name::function()`):

- base R: `cor()` and `cor.test()`;
- **psych**: `corr.test()` for whole tables of correlations with p-values, plus `r.test()` and `biserial()`;
- **ggplot2**: scatterplots.

:::

::: {.qstep}
**The general procedure:**

1. **Look:** draw a scatterplot (straight line? outliers?).
2. **Pick the coefficient:** Pearson for roughly normal numbers; Spearman or Kendall for ranks, skew or outliers.
3. **Run it:** `cor.test(x, y)` for one pair, `psych::corr.test(data)` for many.
4. **Report** *r*, its confidence interval and p-value, and *r*² (end of chapter).
:::

::: {.qstep}
`cor()` on several columns gives a **correlation matrix**: every pair at once.



```{.r}
round(cor(cd[, c("stigma_post", "help_intent", "mhl_post", "family_support")]), 2)
```



```{.output}
               stigma_post help_intent mhl_post
stigma_post           1.00       -0.44    -0.08
help_intent          -0.44        1.00     0.43
mhl_post             -0.08        0.43     1.00
family_support       -0.15        0.12     0.01
               family_support
stigma_post             -0.15
help_intent              0.12
mhl_post                 0.01
family_support           1.00
```



In the code, `cd[, c(...)]` picks four columns from our data (`mhl_post` is mental health literacy after the program; `family_support` is how supported students feel at home). `cor()` correlates every pair, and `round(..., 2)` rounds to two decimals so the table is readable. Each cell is the correlation between its row and column. For example, find the `stigma_post` row and the `help_intent` column to read the correlation between them. The diagonal is 1 (each variable with itself), and the table is a mirror image across it. This helps because you see every relationship at once. `psych::corr.test()` adds a p-value for each.

:::

::: {.qnote}
**Missing values:** `cor()` returns NA if any value is missing. Add `use = "complete.obs"` (only students with every score) or `use = "pairwise.complete.obs"` (each pair uses everyone who answered both).
:::
::: {.qnext}
That's the plan. Next: following it, and getting r from R with one line of code.
:::
::::

<details class="check"><summary>In a correlation matrix, what do the 1s on the diagonal mean?</summary><div>Each variable correlated with itself, which is always exactly 1.</div></details>

## Page 6: Step 3 · Running the correlation in R

::: {.qwords}
**New words on this page**

- **Assumption:** A condition a test needs to be true (like roughly normal data) for its p-value to be trustworthy.
- **Independence:** Each person's score is not influenced by anyone else's in the data.
- **t-test:** A test that compares two means (or one mean with a fixed number).
:::

:::: {.qpage}
::: {.qstep}
The **correlation**, written r, summarizes how two number variables move together, on a scale from −1 to +1:



![Stigma and willingness to seek help, with the correlation between them.](figures/ch05-o05_p8-1.png)



:::


::: {.qwhy}
**Why a Pearson correlation here?**

- ✔ Both variables are **numbers** (stigma, willingness).
- ✔ We want **how strongly they move together**, not whether groups differ.
- ✔ The pattern is roughly a **straight line**.

**Why not something else?** If one variable were a group (CRMHL vs control), we'd compare means with a t-test. If the data were very skewed or ranked, we'd use Spearman (Page 8).

Think of it like a dance-partner score: are two people moving in step? *r* (the correlation) says how in step, not who leads.
:::

::: {.qnote}
**Assumptions to check:** linear; no extreme outliers; independence; roughly normal, only for the p-value. How to check each one, and what to do if one fails: [Chapter 10, Exploring assumptions](10-assumptions.html).
:::




::: {.qstep}
Stigma and willingness to seek help: r = **−0.44**.

- **What the sign means:** minus = as one goes up, the other goes down. Students with more stigma tend to be less willing.
- **What the size means:** near 0 = no link; near ±1 = the dots form a tight line. −0.44 is a moderate link.

Be careful, though: a correlation shows that two things move together, not that one causes the other.

:::

::: {.qformula}
$$r = \frac{\sum z_x z_y}{n - 1}$$

| Symbol | Means | Read it |
|---|---|---|
| $z_x, z_y$ | each student's two scores as z-scores | |
| $z_x z_y$ | positive when both are above (or both below) average; negative when they split | |
| $r$ | the correlation, from −1 to +1 | stigma & willingness: −0.44 |

**Does R calculate this for you?** Yes: the same `cor()` result. This version of the formula just shows why r is "average agreement of z-scores."
:::

::: {.qread}


```{.output}

	Pearson's product-moment correlation

data:  survey$stigma_post and survey$help_intent
t = -11.239, df = 533, p-value < 2.2e-16
alternative hypothesis: true correlation is not equal to 0
95 percent confidence interval:
 -0.5037795 -0.3665293
sample estimates:
       cor 
-0.4377007 
```



| R says | In plain English |
|---|---|
| cor = −0.44 | **r (the correlation):** A moderate negative relationship: students with more stigma tend to be less willing to seek help. |
| t = −11.24, df = 533 | **t (the t-test value):** Tests whether *r* is different from 0; df = number of pairs − 2. |
| p-value = 1.9e-26 | **p-value:** A correlation this strong would almost never happen by chance if there were no relationship. |
| 95% CI −0.50 to −0.37 | **95% CI (confidence interval):** The true correlation is believably in this range: clearly negative. |

**In APA 7:**

> Stigma was negatively correlated with willingness to seek help, *r*(533) = −.44, 95% CI [−.50, −.37], *p* < .001.
:::

<!--THREE-->
::: {.qthree}
**📖 One finding, three steps:** how stigma and willingness move together

[Step 1 · What R gives you first: the correlation]{.qthree-s}

R says *r* = −0.44. As stigma goes up, willingness tends to go **down** (the minus sign), and the link is moderate (0 = none, ±1 = perfect). The problem is that "−0.44" isn't a unit anyone uses. Is that a lot or a little?

[Step 2 · Translate to shared spread: *r*²]{.qthree-s}

Square it: −0.44 × −0.44 = 0.19. About 19% of the differences in willingness go along with differences in stigma. This helps because a percentage is easier to picture: a real link, but most of what makes students willing lies elsewhere.

[Step 3 · Translate to plain words]{.qthree-s} Students who hold more stigma tend to be less willing to seek help, and the p-value (< .001) says the link is too strong to be luck. This is the sentence you'd tell a teacher. Be careful, though: a correlation doesn't show that stigma **causes** lower willingness (Chapter 24).

:::
<!--/THREE-->


::: {.qnote}
**Rough guide:** .1 small, .3 medium, .5 large. And always **plot** first: *r* (the correlation) only measures straight-line patterns, and one outlier can change it a lot.
:::



::: {.qback}
Line 6: stigma and willingness are moderately, negatively related: *r* (the correlation) = −0.44.
:::

::: {.qnext}
We have r for our sample. Next: could a correlation this big be luck? The p-value and confidence interval answer that.
:::
::::

<details class="check"><summary>r = −0.8 between absences and grades. Describe it.</summary><div>A strong negative relationship: students with more absences tend to have lower grades.</div></details>

## Page 7: Step 3 · Reading r: significance and confidence interval

::: {.qwords}
**New words on this page**

- **R²:** The share of the outcome's differences that the model explains, from 0 to 1 (0% to 100%).
- **Alternative hypothesis:** The claim that something is going on: there is a difference or relationship.
- **Degrees of freedom (df):** Roughly, how much independent information a test has, set by the sample size and number of groups.
- **Hypothesis:** A specific, testable claim, like 'the program lowers stigma'.
:::

:::: {.qpage}
::: {.qstep}
**The significance of r.** Could a correlation of −0.44 happen by luck if stigma and willingness were really unrelated?

Think of it like flipping a coin 10 times and getting 7 heads. Is the coin unfair, or was that luck? Even if stigma and willingness had **no** relationship at all among all students, a sample would rarely show exactly r = 0; it would wobble a bit above or below by chance. The test asks: is our r bigger than that wobble?

R turns *r* into a **t-test value** (a signal-to-noise ratio, Chapter 9): t = r × √(n − 2) ÷ √(1 − r²) = **−11.24**, with 533 degrees of freedom.

- **Reading the formula in words:** bigger correlations (r) and more students (n) both make t bigger. The **degrees of freedom** (n − 2) are roughly the amount of independent information: we lose 2 because the calculation uses the two means.

The correlation is about 11 times bigger than luck usually makes.

- **Translate to the p-value:** < .001. A correlation this strong would almost never appear by chance in 535 students.

:::

::: {.qformula}
$$t = \frac{r\sqrt{n - 2}}{\sqrt{1 - r^2}}, \quad df = n - 2$$

| Symbol | Means | Here |
|---|---|---|
| $r$ | the correlation | −0.44 |
| $n$ | number of students with both scores | 535 |

**In plain English:** Bigger correlations and more people both make t bigger. A big t means "this correlation is way more than luck usually cooks up."

**Does R calculate this for you?** Yes: `cor.test(x, y)` reports this t-test value, its df and p-value, plus the confidence interval for r.
:::

::: {.qstep}
**Confidence intervals for r.** The range of believable values for the true correlation. Because *r* can't go past ±1, R first stretches it onto an unlimited scale (**Fisher's z**), builds the interval there, then converts back.



```{.r}
cor.test(cd$stigma_post, cd$help_intent)
```



```{.output}

	Pearson's product-moment correlation

data:  cd$stigma_post and cd$help_intent
t = -11.239, df = 533, p-value < 2.2e-16
alternative hypothesis: true correlation is not equal to 0
95 percent confidence interval:
 -0.5037795 -0.3665293
sample estimates:
       cor 
-0.4377007 
```



**Reading the output, line by line:**

- `t = …, df = …, p-value < …`: the test described above.
- `alternative hypothesis: true correlation is not equal to 0`: R tested whether the correlation differs from zero in either direction.
- `95 percent confidence interval`: the range of believable values for the true correlation.
- `cor`: the correlation in our sample, r.

The true correlation is very likely between −0.50 and −0.37: clearly negative, and moderate. This helps because the interval shows how precisely we know *r*. With fewer students it would be much wider.

:::
::: {.qnext}
The correlation is real, not luck. Next: an important warning: real doesn't mean that one variable **causes** the other.
:::
::::

<details class="check"><summary>A study of 20 people finds r = .30, p = .20. Does that show there's no relationship?</summary><div>No. It means the data can't rule out zero; the confidence interval would be wide, including both zero and fairly strong correlations.</div></details>

::: {.qtip}
**Tip:** `cor(data)` on several columns gives you every correlation at once. Wrap it in `round(..., 2)` so it's readable.
:::

## Page 8: Step 4 · What r can't tell you: causation

:::: {.qpage}
::: {.qstep}
Ice cream sales and drownings rise and fall together. Does ice cream cause drowning? No: **hot weather** brings more ice cream **and** more swimming. A correlation shows that two things move together, never **why**.

- **Causation** means changing one thing would actually change the other. A correlation alone can't show that.

:::

::: {.qstep}
Two reasons a correlation can mislead:

- **The third-variable problem:** something else drives both. Maybe students with supportive families have less stigma **and** more willingness.
- **Direction of causality:** even if one causes the other, the correlation can't say which way. Does stigma lower willingness, or does being unwilling to seek help feed stigma?

This matters because to claim a cause you need a design that rules these out, like **randomly assigning** schools to the program (letting chance decide which schools get it, so the two groups start out alike). Chapter 24 covers this in depth.

:::

::: {.qnote}
**Remember:** say "stigma **is associated with** lower willingness," not "stigma **causes** lower willingness," unless the design supports a causal claim.
:::
::: {.qnext}
Keep cause and correlation apart. Pearson's r also assumes roughly normal data in a straight line. Next: two correlations that relax that, Spearman's and Kendall's, which use ranks.
:::
::::

<details class="check"><summary>Students who sleep more have higher grades (r = .30). Give one third-variable explanation.</summary><div>For example, a calmer home life could lead to both more sleep and better grades.</div></details>

## Page 9: Step 2 · If the checks fail: Spearman and Kendall

::: {.qwords}
**New words on this page**

- **Ranks:** Replacing each score with its place in line (1st, 2nd, 3rd…).
:::

:::: {.qpage}
::: {.qstep}
**Why another correlation?** Pearson's r works on the actual scores, so one extreme score, or a very lopsided (skewed) variable, can pull it around. Rank-based correlations solve that.

**Spearman's correlation** (*r*~s~, "rho") replaces each value with its **rank** (1st, 2nd, 3rd…) and then computes Pearson's *r* on the ranks.

**A tiny example:** scores of 2, 5, 9 and 100 become ranks 1, 2, 3 and 4. The 100 is simply "4th": it no longer counts as 90 points bigger than the next score.

Think of it like a race result. Ranks record who finished 1st, 2nd and 3rd, not by how many seconds. A runner who finishes an hour behind is still just "last."

In the code, `method = "spearman"` switches to Spearman, and `exact = FALSE` tells R to use a quick approximation for the p-value, which is needed when several students share the same score (ties):



```{.r}
cor.test(cd$stigma_post, cd$help_intent, method = "spearman", exact = FALSE)
```



```{.output}

	Spearman's rank correlation rho

data:  cd$stigma_post and cd$help_intent
S = 36076369, p-value < 2.2e-16
alternative hypothesis: true rho is not equal to 0
sample estimates:
     rho 
-0.41356 
```



*r*~s~ = −0.41, very close to Pearson's −0.44. This helps because ranks ignore exact distances, so outliers and skew can't pull it around, and it catches any steady up-or-down pattern, not just straight lines. When Pearson and Spearman agree, as here, a curve or outlier isn't distorting things.

:::

::: {.qstep}
**Kendall's tau** (τ, the Greek letter "tau") also uses ranks, but counts pairs of students: does the student with more stigma also have less willingness? It's the share of pairs that agree minus the share that disagree.



```{.r}
cor(cd$stigma_post, cd$help_intent, method = "kendall")
```



```{.output}
[1] -0.3242826
```



Τ = −0.32. Kendall's values are naturally smaller than Pearson's or Spearman's, so don't compare them directly.

- **When to use it:** small samples with many tied scores (like rating scales). Run it with `cor.test(..., method = "kendall")`.

:::

::: {.qnote}
**Which one?** Roughly normal numbers, straight-line pattern → **Pearson**. Skewed data, outliers or ranks → **Spearman**. Small samples with lots of ties → **Kendall**.
:::
::: {.qnext}
Rank correlations handle awkward data. Next: another way around shaky assumptions, the bootstrap.
:::
::::

<details class="check"><summary>One student has 20 counselor visits, far above everyone else. Which correlation is least affected by that student?</summary><div>A rank correlation (Spearman or Kendall): the student is simply ranked first, however extreme the value.</div></details>

## Page 10: Step 2 · If the checks fail: bootstrapping r

::: {.qwords}
**New words on this page**

- **Bootstrap:** Resampling your own data thousands of times to see how much an estimate wobbles, without formulas.
:::

:::: {.qpage}
::: {.qstep}
The usual confidence interval for *r* assumes roughly normal data. The **bootstrap** (Chapter 26) doesn't: resample the students with replacement thousands of times, compute *r* each time, and keep the middle 95%.

**What "resample with replacement" means:** imagine each student's two scores on a slip of paper in a hat. Draw a slip, write it down, **put it back**, and repeat until you have as many slips as students. Some students get drawn twice, some not at all. That new pretend sample gives a slightly different r. Do it 2,000 times and you see how much r wobbles.

Think of it like pulling yourself up by your own bootstraps: you use only your own data to judge how uncertain your answer is, with no formula.

**Reading the code:**

- `set.seed(1)` makes the random draws repeatable, so you get the same answer every time you run it.
- `replicate(2000, {...})` repeats the code in the curly brackets 2,000 times.
- `sample(nrow(cd), replace = TRUE)` draws row numbers at random, with replacement.
- `cor(...[i], ...[i])` computes r for that pretend sample.
- `quantile(boot_r, c(0.025, 0.975))` finds the values that cut off the lowest 2.5% and highest 2.5%, leaving the middle 95%: the confidence interval.



```{.r}
set.seed(1)
boot_r <- replicate(2000, {
  i <- sample(nrow(cd), replace = TRUE)
  cor(cd$stigma_post[i], cd$help_intent[i])
})
quantile(boot_r, c(0.025, 0.975))
```



```{.output}
      2.5%      97.5% 
-0.5056977 -0.3649950 
```


:::

::: {.qstep}


![Correlations from 2,000 bootstrap samples. The dashed lines mark the middle 95%.](figures/ch05-n05_bootplot-1.png)



- **Reading the graph:** each bar counts how many of the 2,000 pretend samples gave an r in that range. The dashed orange lines mark the middle 95%.

The bootstrap interval, −0.51 to −0.36, almost matches the formula's −0.50 to −0.37. This helps because when the data are skewed or the sample is small, the bootstrap still gives an honest range, and it works for Spearman and Kendall too.

:::
::: {.qnext}
So far both variables were numbers. Next: what to do when one of them is a two-group category.
:::
::::

<details class="check"><summary>Why do the bootstrap and formula intervals agree so closely here?</summary><div>Because the data are well-behaved and the sample is large, so the formula's assumptions hold. They'd differ more with skewed data or small samples.</div></details>

## Page 11: Step 1 · When one variable is a category

:::: {.qpage}
::: {.qstep}
What if one variable has only **two** categories?

- A **true** two-category variable, like condition (CRMHL or control), uses the **point-biserial** correlation, *r*~pb~.
- A two-category variable made by **cutting** a continuous scale, like "willing" (5 or more) vs "not willing," uses the **biserial** correlation, *r*~b~.

:::

::: {.qstep}
**Point-biserial:** code the groups 0 and 1, then run an ordinary Pearson correlation. In the code, `cd$condition == "CRMHL"` gives TRUE for CRMHL students and FALSE for others, and `as.numeric()` turns TRUE/FALSE into 1/0.



```{.r}
cor.test(as.numeric(cd$condition == "CRMHL"), cd$help_intent)
```



```{.output}

	Pearson's product-moment correlation

data:  as.numeric(cd$condition == "CRMHL") and cd$help_intent
t = 5.447, df = 533, p-value = 7.833e-08
alternative hypothesis: true correlation is not equal to 0
95 percent confidence interval:
 0.1477370 0.3084003
sample estimates:
      cor 
0.2296324 
```



*r*~pb~ = 0.23: being in a CRMHL school goes with higher willingness.

- **A useful fact:** this test gives exactly the same p-value as the Student's t-test comparing the two groups (Chapter 12). They're the same analysis, written two ways.

:::

::: {.qstep}
**Biserial:** a **continuous** scale is one with many possible values in between, like willingness from 1 to 7. When you've split a continuous scale into two, the point-biserial **underestimates** the real relationship, because cutting throws information away. The biserial correlation corrects for that:



```{.r}
willing <- cd$help_intent >= 5
cor(cd$stigma_post, as.numeric(willing))   # point-biserial: too small
```



```{.output}
[1] -0.3182389
```



```{.r}
psych::biserial(cd$stigma_post, willing)   # biserial: corrected
```




```{.output}
           [,1]
[1,] -0.4014034
```



In the code, `cd$help_intent >= 5` labels each student TRUE (willingness 5 or more) or FALSE. The second line correlates stigma with that yes/no split the ordinary way; the third uses the **psych** package's `biserial()` to correct it. Think of it like describing the weather as only "hot" or "cold" instead of giving the temperature: you lose detail, so relationships look weaker than they are. −0.32 becomes −0.40, close to the full-scale correlation of −0.44. Be careful, though: better still, don't cut continuous scales in the first place; you lose information and power.

:::
::: {.qnext}
We can now correlate almost anything. Next: how to tell whether two correlations really differ from each other.
:::
::::

<details class="check"><summary>You correlate stigma with gender (girl or boy). Biserial or point-biserial?</summary><div>Point-biserial, because the two categories aren't a cut of an underlying scale.</div></details>

## Page 12: Step 4 · Comparing correlations

:::: {.qpage}
::: {.qstep}
**Why compare correlations?** Sometimes the question isn't "is there a relationship?" but "is the relationship **stronger** in one place than another?" Two correlations always differ a little by chance, so we need a test.

**Comparing independent rs.** Is the stigma–willingness link the same in CRMHL and control schools? They're **different students**, so the two correlations are independent.



```{.r}
r_by <- sapply(split(cd, cd$condition), function(x) cor(x$stigma_post, x$help_intent))
n_by <- table(cd$condition)
round(r_by, 2)
```



```{.output}
  CRMHL control 
  -0.38   -0.42 
```



```{.r}
psych::r.test(n = n_by[["control"]], r12 = r_by[["control"]], n2 = n_by[["CRMHL"]], r34 = r_by[["CRMHL"]])
```



```{.output}
Correlation tests 
Call:psych::r.test(n = n_by[["control"]], r12 = r_by[["control"]], 
    r34 = r_by[["CRMHL"]], n2 = n_by[["CRMHL"]])
Test of difference between two independent correlations 
 z value 0.64    with probability  0.52
```



In the code, `split(cd, cd$condition)` splits the data into a control part and a CRMHL part; `sapply(..., function(x) cor(...))` computes the correlation inside each part. `table()` counts the students in each condition. `psych::r.test()` then tests whether the two correlations differ, given each one's sample size (`n`, `n2`) and value (`r12`, `r34`). −0.42 in control and −0.38 in CRMHL. The test (which uses Fisher's z) gives z = 0.64, p-value = 0.52: no evidence they differ. This helps because the relationship holds about equally in both kinds of school.

:::

::: {.qstep}
**Comparing dependent rs.** "Dependent" here means the two correlations are connected, because they come from the same people. Does willingness go more with stigma or with mental health knowledge? Both correlations come from the **same students**, and they share a variable (willingness), so they're linked.



```{.r}
r_sw <- cor(cd$stigma_post, cd$help_intent)   # stigma–willingness
r_kw <- cor(cd$mhl_post, cd$help_intent)      # knowledge–willingness
r_sk <- cor(cd$stigma_post, cd$mhl_post)      # stigma–knowledge
psych::r.test(n = nrow(cd), r12 = abs(r_sw), r13 = r_kw, r23 = -r_sk)
```



```{.output}
Correlation tests 
Call:[1] "r.test(n =  535 ,  r12 =  0.437700709327132 ,  r23 =  0.0765588306870381 ,  r13 =  0.432453168712973 )"
Test of difference between two correlated  correlations 
 t value 0.1    with probability < 0.92
```



The stigma link (−0.44) and the knowledge link (0.43) are almost equally strong in size, and the test (t = 0.10) finds no difference.

- **Note:** we compared their **sizes**, so we flipped stigma's sign; the code uses `abs()` and `-r_sk` to do that.

:::
::: {.qnext}
Last page: how big a correlation is (its effect size) and how to write it up in APA style.
:::
::::

<details class="check"><summary>You compare the correlation between sleep and grades in grade 6 students with the same correlation in grade 8 students. Independent or dependent rs?</summary><div>Independent, because the two correlations come from different students.</div></details>

## Page 13: Steps 4–5 · Effect size and writing it up

:::: {.qpage}
::: {.qstep}
**What's an effect size?** A p-value says whether a relationship is likely real; an **effect size** says how **big** it is. With thousands of students, even a tiny, unimportant correlation can be "significant," so always report the size too.

**r is already an effect size.** Rough guides (Cohen):

- about **.10**: small;
- about **.30**: medium;
- about **.50**: large.

So −0.44 is a **medium-to-large** relationship.
:::

::: {.qstep}
**r² (the coefficient of determination)** is simply r multiplied by itself: = −0.44² = **0.19**. About 19% of the differences in willingness go along with differences in stigma; the other 81% come from everything else. Think of it like a pie chart of all the differences in willingness between students. r² is the slice that lines up with stigma; the rest of the pie is everything else (family, friends, past experiences). Be careful, though: "goes along with," not "is caused by."

:::

::: {.qstep}
**How to report** in APA style (the American Psychological Association's format, used across the social sciences). Give *r* (no leading zero, since it can't exceed 1), the degrees of freedom (*n* − 2), the p-value and the confidence interval:

> Stigma was negatively correlated with willingness to seek help, *r*(533) = −.44, *p* < .001, 95% CI [−.50, −.37].

**Reading the sentence:** *r*(533) means r with 533 degrees of freedom; "95% CI [ , ]" is the confidence interval.

For Spearman: *r*~s~(533) = −.41, *p* < .001. For Kendall: τ = −.32, *p* < .001.
:::
::::

<details class="check"><summary>r = .40. What share of the spread in one variable goes along with the other?</summary><div>r² = .16, about 16%.</div></details>

## Summary

- Look first: a scatterplot shows **direction**, **strength** and **form**.
- The **covariance** measures moving together but depends on units; dividing by both SDs gives **Pearson's r**, from −1 to +1.
- Test *r* with a t-test (df = *n* − 2) and give its **confidence interval** (built with Fisher's z, or the bootstrap).
- **Correlation is not causation:** watch for third variables and the direction of cause.
- **Spearman** and **Kendall** use ranks for skewed data, outliers and ties; **point-biserial** handles a true two-group variable and **biserial** a cut continuous one.
- Compare correlations from different people with a test for **independent rs**, and from the same people with a test for **dependent rs**.
- *r* is an effect size (.1 small, .3 medium, .5 large); *r*² is the share of shared spread. Report *r*(df), *p* and the 95% CI.

## Page 14: Your project: a real question, start to finish

::: {.qwords}
**New words on this page**

- **Null hypothesis:** The 'nothing is going on' starting assumption (no difference, no relationship) that a test tries to rule out.
- **Alpha (α):** The cut-off for the p-value, usually .05: the false-alarm rate you agree to accept.
- **Chi-square (χ²):** A test for counts in categories: how far the counts you saw are from the counts you'd expect by chance.
- **Multilevel model:** A model for grouped data (students in schools) that knows schoolmates are a bit alike.
:::

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** Do students who feel more stigma about mental health say they're less willing to seek help?

**Why a correlation?** Both things are **numbers** measured on the **same students**, and we want to know how strongly they move together. That's Pearson's correlation. Before looking at any results, we write down what we're testing:

- **H₀ (null hypothesis):** in the population, there's no straight-line relationship between stigma and willingness (ρ, "rho", = 0).
- **H₁ (alternative):** there is one (ρ ≠ 0).
- **α (alpha) = .05:** our cutoff for "unlikely to be luck."

:::

::: {.qstep}
### Step 1 · Name your variables

- `stigma_post`: stigma after the program, a number from 1 to 5.
- `help_intent`: willingness to seek help, a number from 1 to 7.

:::

::: {.qstep}
### Step 2 · Look at the data before testing

First, keep only the students who answered both questions:



```{.r}
cd <- na.omit(survey[, c("stigma_post", "help_intent")])
nrow(cd)
```



```{.output}
[1] 535
```



```{.r}
summary(cd)
```



```{.output}
  stigma_post    help_intent   
 Min.   :1.00   Min.   :1.000  
 1st Qu.:2.25   1st Qu.:4.000  
 Median :2.75   Median :5.000  
 Mean   :2.65   Mean   :4.763  
 3rd Qu.:3.25   3rd Qu.:6.000  
 Max.   :5.00   Max.   :7.000  
```



**What we see:** 535 students have both scores (65 skipped at least one). The scores stay inside their scales, so there are no typos to fix.

*Check: is the pattern a straight line?*



```{.r}
plot(cd$stigma_post, cd$help_intent, xlab = "Stigma", ylab = "Willingness")
```



![](figures/ch05-p05_b-1.png)



**Result:** the cloud slopes downhill in a rough straight line, with no curve. **Passes.**

*Check: any extreme outliers, and is each variable roughly normal?*



```{.r}
psych::skew(cd$stigma_post)
```



```{.output}
[1] 0.03723359
```



```{.r}
psych::skew(cd$help_intent)
```



```{.output}
[1] -0.1228496
```



**Result:** the skew values (0.04 and −0.12) are close to 0, so both variables are roughly symmetric, and on bounded 1-to-5 and 1-to-7 scales nothing can be wildly extreme. With 535 students this easily **passes**.

*Check: is each student counted once?* Yes: one row per student. **Passes.** (Students are grouped in 20 schools; Chapter 27 shows how to handle that.)
:::

::: {.qstep}
### Step 3 · Run the test and read the results



```{.r}
cor.test(cd$stigma_post, cd$help_intent)
```



```{.output}

	Pearson's product-moment correlation

data:  cd$stigma_post and cd$help_intent
t = -11.239, df = 533, p-value < 2.2e-16
alternative hypothesis: true correlation is not equal to 0
95 percent confidence interval:
 -0.5037795 -0.3665293
sample estimates:
       cor 
-0.4377007 
```



**What it says:** r = −0.44. The minus sign means the relationship is **negative**: students with more stigma tend to be less willing to seek help. The 95% confidence interval runs from −0.50 to −0.37 and doesn't include 0, and p < .001, which is far below .05. So we **reject H₀**: the relationship is very unlikely to be luck.
:::

::: {.qstep}
### Step 4 · How big, and what next?



```{.r}
cor(cd$stigma_post, cd$help_intent)^2
```



```{.output}
[1] 0.1915819
```



**What it says:** r² = 0.19, so about **19%** of the spread in willingness goes along with stigma. A correlation of about .44 is a **medium-to-large** effect (rough guide: .1 small, .3 medium, .5 large). Two cautions for what comes next: a correlation can't tell us that stigma *causes* lower willingness (Page 8), and if we want to *predict* willingness from stigma, the next chapter's regression does that.
:::

::: {.qstep}
### Step 5 · Answer the question in plain words

**Plain answer:** Yes. Students who felt more stigma said they were less willing to seek help, and the link was fairly strong.

**Write-up (APA style):**

> Stigma and willingness to seek help were negatively correlated, *r*(533) = −.44, 95% CI [−.50, −.37], *p* < .001; stigma accounted for about 19% of the variance in willingness.
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

- *Both variables are numeric:* A category (like `condition`) needs a different tool: a t-test (Chapter 12) or chi-square (Chapter 13).
- *The relationship is a straight line, not a curve:* A clear curve (like a U-shape) means r will miss it. Describe the curve, or use Spearman's rho if it only rises (or falls) steadily.
- *No extreme outliers:* Check it's not a typo (Chapter 0.4). If it's real, report r with and without it, or use Spearman's rho, which uses ranks.
- *Each variable is roughly normal:* With a small sample and strong skew, use Spearman's rho: `cor.test(x, y, method = "spearman")`.
- *Each student counted once:* Repeated rows per person need a multilevel model (Chapter 27).

:::
::::

::: {.qwrong}
**What could go wrong?** **Trusting r without looking.** A perfect U-shape can have r ≈ 0, and one wild outlier can conjure a big r out of nothing. Always plot first. And say it with me: correlation isn't causation.
:::

::: {.qnext}
**Next chapter:** Chapter 6 shows how to predict one variable from others with linear regression.

[Go to Chapter 6 →](06-linear-regression.html)
:::
