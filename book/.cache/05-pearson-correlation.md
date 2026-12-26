

Stigma is the belief that having a mental health problem is shameful. If stigma keeps students from asking for help, then a program that lowers stigma should make students more willing to seek help. So here is our question: **do students who feel more stigma say they're less willing to seek help?**

Two numbers measured on the same students, and a question about whether they move together: that's a question about **correlation**. This chapter builds the main tool for this, **Pearson's r**, starting from a table of just 10 students. Then it shows how to read r, when r can mislead you, and how to look at many variables at once.

::: {.qnote}
**The whole chapter in one breath:** a **scatterplot** shows whether two number variables move together. **Pearson's r** puts that on a scale from −1 to +1: the sign gives the direction, the size gives the strength. **r²** says how much of one variable the other predicts. And a correlation never proves cause.
:::

::: {.qtip}
**Remember:** You'll meet **p-values** in this chapter and the next, before we've properly explained them. For now, read a p-value as *how easily luck alone could produce a result like this*. Small (below .05) means luck is a poor explanation. Chapter 9 shows exactly where the number comes from.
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

1. **Name your variables:** `stigma_post` (first numeric variable); `help_intent` (second numeric variable). *(Pages 1, 10)*
2. **Look at the data before fitting anything:** both variables are numeric; the relationship is a straight line, not a curve; no extreme outliers; each variable is roughly normal; each student counted once. *(Pages 1, 6, 8, 11)*
3. **Run the test** in R, then **read the results**. *(Pages 3, 4, 5)*
4. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Pages 7, 12, 13)*
5. **Write it up.** *(Page 13)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

::: {.qwords}
**New words on this page**

- **p-value:** How often luck alone would give a result this big if nothing were going on. Small (below .05) = luck is a poor explanation.
- **Effect size:** How big a difference or relationship is, in a form you can compare across studies (like Cohen's d).
- **Pearson's r:** The usual correlation, for two numeric variables with a straight-line relationship.
:::

## Page 1: Step 2 · Ten students and a scatterplot

::: {.qwords}
**New words on this page**

- **Criterion variable:** The variable you're trying to predict (the outcome), usually called Y.
:::

:::: {.qpage}
::: {.qstep}
Here are 10 students from our survey, picked at random. For each, we have two scores from the end of the year:



|Student  | Stigma (X)| Willingness to seek help (Y)|
|:--------|----------:|----------------------------:|
|ID042    |       1.75|                            6|
|ID118    |       2.75|                            5|
|ID152    |          2|                            6|
|ID185    |       3.75|                            5|
|ID205    |       2.25|                            5|
|ID288    |       3.25|                            5|
|ID366    |       2.75|                            2|
|ID441    |       3.25|                            4|
|ID442    |        3.5|                            5|
|ID506    |       4.25|                            3|
|**Mean** |       2.95|                         4.60|
|**SD**   |       0.80|                         1.26|



Stigma runs from 1 to 5 (higher = more stigma); willingness runs from 1 to 7 (higher = more willing). We think stigma might **predict** willingness, so stigma is the **predictor variable**, traditionally called **X**, and willingness is the **criterion variable** (the outcome), called **Y**.
:::

::: {.qstep}
The picture for two number variables is a **scatterplot**: one dot per student, placed at their X score along the bottom and their Y score up the side (Figure 5.1).



![Stigma and willingness for the 10 students. Each dot is one student; the line is the best-fitting straight line.](figures/ch05-c5_sc10-1.png)



For example, the dot in the upper left is `ID042`: low stigma (1.75) and high willingness (6). The dot in the lower right is `ID506`: high stigma (4.25) and low willingness (3).
:::

::: {.qstep}
**How to read a scatterplot:** look at the overall shape of the **cloud** of dots, not at single dots.

- Here the cloud **slopes downward** from upper left to lower right: students with more stigma tend to be less willing. That's a **negative** (or **inverse**) relationship: as X goes up, Y goes down.
- The opposite, a cloud sloping **upward**, is a **positive** (or **direct**) relationship: as X goes up, Y goes up too. Knowledge and willingness show this pattern in our data.
- A round cloud with **no tilt** means **no relationship**. Sleep and willingness look like this (Figure 5.2).



![All students: three kinds of cloud. Knowledge and willingness (positive), stigma and willingness (negative), sleep and willingness (no relationship).](figures/ch05-c5_three-1.png)



The tighter the dots hug the line, the **stronger** the relationship. The line itself is the "best-fitting straight line," or **regression line**, which Chapter 6 builds.
:::

::: {.qnote}
**Analogy:** reading a scatterplot is like looking at a flock of birds from far away. You don't follow one bird; you notice which way the flock is heading and how tightly it flies together.
:::

::: {.qnext}
"It slopes down" is a start. Next: turning the cloud into one number, Pearson's r, by hand.
:::
::::

<details class="check"><summary>In a scatterplot, the cloud slopes upward from lower left to upper right. What kind of relationship is that?</summary><div>Positive (direct): higher X goes with higher Y.</div></details>

## Page 2: Idea · Pearson's r by hand: the average product of z-scores

::: {.qwords}
**New words on this page**

- **Coefficient:** A number in a model that tells how much one predictor changes the prediction (b).
:::

:::: {.qpage}
::: {.qstep}
**Pearson's r** (the Pearson product-moment correlation coefficient, named after Karl Pearson) measures how closely two number variables follow a straight line. Its recipe uses the z-scores from Chapter 3:

1. Turn every X score and every Y score into a z-score.
2. Multiply each student's two z-scores together.
3. Add up the products and divide by n − 1 (the number of students minus 1).
:::

::: {.qformula}
$$r = \frac{\sum z_X z_Y}{n - 1}$$

| Symbol | Means | Our 10 students |
|---|---|---|
| $z_X$ | the student's X score (stigma) as a z-score | see table |
| $z_Y$ | the student's Y score (willingness) as a z-score | see table |
| $\sum$ ("sigma") | add them all up | −4.41 |
| $n$ | the number of students (pairs of scores) | 10 |
| $r$ | Pearson's correlation | −0.49 |

**In plain English:** r is (almost) the average of the z-score products: add them up and divide by the number of students. We divide by n − 1 instead of n only because R's standard deviation also uses n − 1, and the two have to match. You don't need to worry about this detail; R's `cor()` handles it.

**Does R calculate this for you?** Yes: `cor(ten$stigma_post, ten$help_intent)` gives r in one step.
:::

::: {.qstep}
Here's the table:



|Student             | z stigma| z willingness|   Product|
|:-------------------|--------:|-------------:|---------:|
|ID042               |    −1.50|          1.11|     −1.67|
|ID118               |    −0.25|          0.32|     −0.08|
|ID152               |    −1.19|          1.11|     −1.32|
|ID185               |     1.00|          0.32|      0.32|
|ID205               |    −0.88|          0.32|     −0.28|
|ID288               |     0.38|          0.32|      0.12|
|ID366               |    −0.25|         −2.06|      0.52|
|ID441               |     0.38|         −0.47|     −0.18|
|ID442               |     0.69|          0.32|      0.22|
|ID506               |     1.63|         −1.26|     −2.06|
|**Sum of products** |         |              |     −4.41|
|**r = sum ÷ 9**     |         |              | **−0.49**|



Look at `ID042`: stigma z = −1.50 (well **below** average) and willingness z = 1.11 (well **above** average). The signs differ, so the product is **negative** (−1.67). That student fits the pattern "less stigma, more willing."

Now `ID506`: stigma z = 1.63 (above) and willingness z = −1.26 (below). Again opposite signs, again a negative product: "more stigma, less willing."
:::

::: {.qstep}
**Why this works:**

- When most students are **above average on both** or **below average on both**, the z-scores share signs, the products are **positive**, and r comes out positive.
- When most students are **above on one and below on the other** (our case), the products are **negative**, and r comes out negative.
- When there's no pattern, positive and negative products cancel out, and r lands near **0**.
- A student who breaks the pattern (like `ID366`, with average stigma but very low willingness) adds a product of the "wrong" sign and pulls r toward 0.

For our 10 students, the sum is −4.41, so r = −4.41 ÷ 9 = **−0.49**: a fairly strong negative relationship. Across all 535 students, r = −0.44.
:::

::: {.qnote}
**Analogy:** think of each student casting a vote. Matching signs vote "positive," opposite signs vote "negative," and students far from average vote louder. r is the result of the election.
:::

::: {.qnext}
r = −0.44. Is that big? Next: reading the size and sign of r, and its partner r².
:::
::::

<details class="check"><summary>A student is 2 SDs above average on X and 1 SD above average on Y. What's their z-score product, and does it push r up or down?</summary><div>2 × 1 = +2: it pushes r up (toward a positive correlation).</div></details>

## Page 3: Step 3 · How strong is r? And what r² adds

::: {.qwords}
**New words on this page**

- **R²:** The share of the outcome's differences that the model explains, from 0 to 1 (0% to 100%).
:::

:::: {.qpage}
::: {.qstep}
Because r is built from z-scores, it can only run from **−1 to +1**. That makes it a **bounded statistic**.

- The **sign** gives the **direction**: + for positive (direct), − for negative (inverse).
- The **size** (the number, ignoring the + or −) gives the **strength**. 0 means no straight-line relationship at all. +1 or −1 means a **perfect** straight line, with every dot exactly on it.

One common guide for putting r into words (other books use .1, .3 and .5 as small, medium and large):

| Size of r (ignoring the sign) | In words |
|---|---|
| below .20 | trivial (could easily be chance) |
| .20 to .35 | weak |
| .35 to .50 | moderate |
| .50 to .65 | strong |
| above .65 | very strong |

So our r = −0.44 is a **moderate negative** relationship.
:::

::: {.qstep}
**r² (the coefficient of determination).** Square r and you get the **share of the differences in Y that X predicts**. For us, r² = −0.44² = **0.19**: stigma predicts about **19%** of the differences in willingness between students. The other 81% comes from everything else (family, friends, personality, a bad day...), which statisticians lump together as **error**.

r² is always positive and runs from 0 to 1. It's the better way to **compare** correlations, because r and predictive power don't grow at the same rate (Figure 5.3):



![r (along the bottom) vs. r², the share of Y that X predicts (up the side). r = .50 predicts only 25%; it takes r = .71 to predict half.](figures/ch05-c5_r2-1.png)



For example, stigma (r = −0.44) and knowledge (r = 0.43) predict willingness about equally well: 19% vs. 19%. And a correlation of .60 isn't "twice as strong" as .30: it predicts 36% vs. 9%, **four** times as much.
:::

::: {.qnote}
**Remember:** report both. r gives the direction and is the standard statistic; r² makes sizes easy to compare.
:::

::: {.qnote}
**Analogy:** picture all the reasons students differ in willingness as one pie. r² is the size of the slice that the predictor accounts for; for stigma, about a fifth of the pie.
:::

::: {.qnext}
Next: running the correlation in R, with its p-value and confidence interval.
:::
::::

<details class="check"><summary>If r = −.60, what is r², and what does it mean?</summary><div>.36: the predictor accounts for 36% of the differences in the outcome. The minus sign disappears when squared.</div></details>

## Page 4: Step 3 · Running the correlation in R

::: {.qwords}
**New words on this page**

- **Assumption:** A condition a test needs to be true (like roughly normal data) for its p-value to be trustworthy.
- **Independence:** Each person's score is not influenced by anyone else's in the data.
- **t-test:** A test that compares two means (or one mean with a fixed number).
- **Spearman's correlation:** A correlation computed on ranks, so it handles skewed data, outliers and curved (but steady) relationships.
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

## Page 5: Step 3 · Reading r: significance and confidence interval

::: {.qwords}
**New words on this page**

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

## Page 6: Step 2 · Cautions 1 and 2: curves and small samples

:::: {.qpage}
::: {.qstep}
**Caution 1: r only measures straight lines.** Two variables can be strongly related in a **curve**, and r will miss it. A classic example: a little stress helps test performance, but too little or too much hurts, so performance rises and then falls (an **inverted U**). Figure 5.4 shows made-up data like that.



![Made-up data: stress and test performance follow a clear inverted U, but the straight-line correlation is close to 0.](figures/ch05-c5_curve-1.png)



The relationship is strong, yet r is about 0.26. **If the relationship is curved, r always understates it.** That's why we always look at the scatterplot first.
:::

::: {.qstep}
**Caution 2: r is unstable in small samples.** The average of a sample stays fairly close to the truth even with few people. r doesn't. Remember the first 10 students in our file? Their r is **0.32**: the **wrong sign**, compared with −0.44 for all 535 students.

To see how much r bounces, R drew 2,000 random groups of 10 students from our data and computed r for each (Figure 5.5).



![r for 2,000 random groups of 10 students. The true value for all students is the orange line.](figures/ch05-c5_small-1.png)



With just 10 students, most groups (the middle 90%) gave an r somewhere between −0.80 and 0.13. And 21% of the groups gave an r so weak (closer to 0 than −.20) that it would look like there was no relationship at all. Small samples give very rough correlations. A sample of 35 or more is a sensible minimum when you can get it.
:::

::: {.qnote}
**Analogy:** judging a relationship from 10 people is like judging a song from 3 seconds: sometimes you guess right, sometimes you're way off.
:::
::::

<details class="check"><summary>A scatterplot shows a clear U shape, and r = .02. Is there no relationship?</summary><div>There is a strong relationship; it just isn't a straight line, so r misses it.</div></details>

## Page 7: Step 4 · Caution 3: correlation is not causation

::: {.qwords}
**New words on this page**

- **Partial correlation:** The correlation between two variables after removing the overlap that each shares with a third.
- **Spurious correlation:** A correlation produced by a third variable that affects both, not by one variable causing the other.
:::

:::: {.qpage}
::: {.qstep}
Our correlation says students with more stigma are less willing to seek help. It's tempting to conclude "stigma **causes** students to avoid help." The correlation alone can't show that. There are several ways two variables X and Y can end up correlated (Figure 5.6):



![Six ways X and Y can be correlated. Arrows show what causes what; Z is a third variable.](figures/ch05-c5_cause-1.png)



For our stigma finding:

- **A.** Stigma lowers willingness (the story we'd like to tell).
- **B.** Reversed: students who are unwilling to seek help may justify it by adopting more stigmatizing beliefs.
- **C.** Both: each feeds the other.
- **D. Mediated:** stigma leads to embarrassment, and embarrassment lowers willingness.
- **E. Spurious:** a third variable causes both. For example, a family that treats mental health as shameful could raise a student's stigma **and** lower their willingness, even if stigma itself has no effect on willingness. "Spurious" doesn't mean the correlation is fake; the numbers really do go together. It means X isn't what's causing Y.
- **F. Mixed:** part direct, part due to a third variable.

:::

::: {.qstep}
A lot of research effort goes into **ruling out third variables**. One way is to hold the third variable constant: for example, look at the stigma–willingness correlation among students with the same level of family support. If it shrinks a lot, family support was part of the story. Chapter 7 does this with **partial correlation**. The strongest way is an experiment with random assignment, which is why our study randomly assigned schools to the program (Chapter 1).
:::

::: {.qnote}
**Remember:** a correlation shows that two things go together. It never, on its own, shows which one causes the other.
:::

::: {.qnote}
**Analogy:** umbrellas and wet sidewalks show up together, but umbrellas don't make sidewalks wet. Rain, a third variable, causes both.
:::
::::

<details class="check"><summary>Ice cream sales and drowning are positively correlated. What's the most likely explanation?</summary><div>A spurious correlation: hot weather (a third variable) increases both.</div></details>

::: {.qtip}
**Tip:** `cor(data)` on several columns gives you every correlation at once. Wrap it in `round(..., 2)` so it's readable.
:::

## Page 8: Step 2 · Cautions 4 and 5: restricted range and mixed groups

::: {.qwords}
**New words on this page**

- **Restricted range:** When your sample covers only part of the possible scores. It usually makes correlations look weaker than they are.
- **Discontinuous groups:** Groups whose averages differ a lot. Combining them can create or hide a correlation.
:::

:::: {.qpage}
::: {.qstep}
**Caution 4: a restricted range shrinks r.** "Restricted range" means you only have part of the possible scores. Suppose a school invited only students with stigma scores of 3 or higher to a workshop, and then computed the correlation for just those students. Among all 535 students, r = −0.44. Among only the 208 students with stigma of 3 or more, r = **−0.25** (Figure 5.7).



![All students (grey) and only students with stigma ≥ 3 (blue). Cutting off part of the range weakens the correlation.](figures/ch05-c5_range-1.png)



The relationship didn't change; we just looked at a narrower slice. **When one or both variables are restricted in range, r gets smaller.** A small standard deviation in your sample is a warning sign.
:::

::: {.qstep}
**Caution 5: mixing different groups can create or hide a correlation.** Sometimes two groups sit in very different places: one group is higher on both variables, the other lower on both. Statisticians call such groups **discontinuous**. If you combine them, you can get a correlation that doesn't exist inside either group. Figure 5.8 shows made-up data: within Group A and within Group B there's no relationship, but pooled together the "super cloud" slopes downward.



![Made-up data. No correlation within either group, but a negative correlation when the groups are combined.](figures/ch05-c5_groups-1.png)



In our data the stigma–willingness link holds up within each condition: r = −0.42 in control schools and −0.38 in CRMHL schools. Checking obvious subgroups like this is good practice.
:::

::: {.qnote}
**Analogy:** restricted range is like asking whether height matters in basketball by watching only professional players. They're all tall, so height seems not to matter, even though it does.
:::
::::

<details class="check"><summary>A college only admits students with very high test scores. Why might test scores barely correlate with grades there?</summary><div>Restricted range: almost everyone has similar high scores, which shrinks the correlation.</div></details>

## Page 9: Idea · A whole correlational study: the correlation matrix

::: {.qwords}
**New words on this page**

- **Matrix:** A grid of numbers handled as one object, like a small spreadsheet.
:::

:::: {.qpage}
::: {.qstep}
Real studies usually have several possible predictors. Here's ours: which student characteristics go with **willingness to seek help** (the criterion)? We'll look at four predictors: `stigma_post`, `mhl_post` (mental health knowledge), `family_support` and `sleep_hrs`.

**Start with each variable on its own** (a **univariate** look). This builds a picture of the students and flags problems, like a tiny SD (restricted range) or a lopsided shape:



```{.r}
cm <- na.omit(survey[, c("stigma_post", "mhl_post", "family_support", "sleep_hrs", "help_intent")])   # keep these 5 columns, and only students who answered all 5
round(sapply(cm, function(v) c(mean = mean(v), sd = sd(v), min = min(v), max = max(v))), 2)   # for each column: mean, SD, lowest and highest value
```



```{.output}
     stigma_post mhl_post family_support sleep_hrs
mean        2.65    11.18           3.56      7.89
sd          0.71     3.64           0.71      1.19
min         1.00     0.00           1.60      4.50
max         5.00    20.00           5.00     12.00
     help_intent
mean        4.76
sd          1.29
min         1.00
max         7.00
```



Each variable uses most of its possible range, and none has a tiny SD, so restricted range isn't a worry.
:::

::: {.qstep}
**Then the correlation matrix:** the correlation between **every pair** of variables, in one table. Put the criterion last, so its row holds the predictor–criterion correlations.



```{.r}
round(cor(cm), 2)   # every pairwise correlation, rounded to 2 decimals
```



```{.output}
               stigma_post mhl_post family_support
stigma_post           1.00    -0.08          -0.15
mhl_post             -0.08     1.00           0.01
family_support       -0.15     0.01           1.00
sleep_hrs            -0.06    -0.04           0.07
help_intent          -0.44     0.43           0.12
               sleep_hrs help_intent
stigma_post        -0.06       -0.44
mhl_post           -0.04        0.43
family_support      0.07        0.12
sleep_hrs           1.00       -0.04
help_intent        -0.04        1.00
```



Each cell is the r for its row and column variables. The 1s on the diagonal are each variable with itself, and the table is a mirror image, so read just one half.
:::

::: {.qstep}
**Reading the matrix in four steps:**

1. **Look at the scatterplots** of each predictor with the criterion (Figure 5.9), checking for curves.
2. **Set aside correlations that are too small** to matter: below about ±.20, or with p above .05. Sleep (r = −0.04) and family support (r = 0.12) drop out here.
3. **Compare the predictors that remain**, using r². Stigma (r² = 0.19) and knowledge (r² = 0.19) each predict about 19% of the differences in willingness.
4. **Check how the remaining predictors relate to each other.** Stigma and knowledge barely correlate (r = −0.08). That means they're linked to willingness through **separate** routes: knowing more about mental health and feeling less shame each matter, on their own. If two predictors were strongly correlated with each other, they'd probably be measuring something in common.



![Each predictor plotted against willingness, with the straight-line fit.](figures/ch05-c5_mat4-1.png)


:::

::: {.qback}
**Our answer so far:** students with less stigma and more mental health knowledge are more willing to seek help, and these two work largely independently. Whether the CRMHL program *causes* changes in them is a question for the program comparison in later chapters.
:::
::::

<details class="check"><summary>Two predictors both correlate .50 with the criterion and .80 with each other. What does that suggest?</summary><div>They largely measure the same thing, so they're probably related to the criterion through a common process.</div></details>

## Page 10: Step 1 · Other correlations: Spearman, point-biserial and eta

::: {.qwords}
**New words on this page**

- **ANOVA:** Analysis of variance: a test of whether three or more group means differ, by comparing spread between groups with spread within groups.
- **Eta squared (η²):** An effect size: the share of all the spread that the groups explain.
- **Monotonic:** Always moving in one direction: as one variable goes up, the other keeps going up (or keeps going down), though not necessarily in a straight line.
- **Point-biserial correlation:** Pearson's r between a number variable and a two-group variable coded 0 and 1.
- **Eta (η):** The strength of the link between a group variable and a number variable. Squared (η²), it's the share of differences the groups explain.
:::

:::: {.qpage}
::: {.qstep}
Pearson's r needs two **number** variables with a roughly **straight-line** relationship. Three relatives cover other situations:

- **Spearman's rho (r~s~):** Pearson's r computed on **ranks** (1st, 2nd, 3rd...). It measures whether two variables rise or fall together at all (a **monotonic** relationship), even if not in a straight line, and it's less thrown by outliers. For stigma and willingness, rho = −0.41, close to Pearson's −0.44. In R: `cor(x, y, method = "spearman")`.
- **Point-biserial correlation (r~pb~):** Pearson's r between a number variable and a **two-group** variable coded 0 and 1. For condition (control = 0, CRMHL = 1) and willingness, r~pb~ = 0.23: CRMHL students tend to be a bit more willing. The sign just depends on which group you coded 1.
- **The correlation ratio eta (η):** the strength of the link between a **category** variable with any number of groups and a number variable. Its square, **η²** (eta squared), is the share of the differences in the outcome that the groups explain. You'll meet it again as an **effect size** (a measure of how big an effect is) for ANOVA in Chapter 14. Grade (6, 7 or 8) explains only 0.3% of the differences in willingness.

:::

| You have | Use |
|---|---|
| two numbers, straight-line pattern | Pearson's r |
| two numbers, curved but steady pattern, or ranks, or outliers | Spearman's rho |
| a number and a two-group variable | point-biserial r |
| a number and a variable with several groups | eta (η) or η² |

::: {.qnote}
**Analogy:** Pearson's r, Spearman's rho, point-biserial r and eta are like tools in a toolbox. Pick the one that fits the kinds of variables you have.
:::
::::

<details class="check"><summary>You want the correlation between gender (two groups) and test score. Which correlation fits?</summary><div>The point-biserial correlation.</div></details>

## Page 11: Step 2 · If the checks fail: bootstrapping r

::: {.qwords}
**New words on this page**

- **Bootstrap:** Resampling your own data thousands of times to see how much an estimate wobbles, without formulas.
- **Kendall's tau:** Another rank-based correlation, better for small samples with many tied scores.
- **Sampling with replacement:** Putting each person (or ball, or card) back after drawing, so they could be drawn again.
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

## Page 14: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. \_\_\_\_\_ is the tendency for values of one variable to be systematically related to values of another.</summary><div>Correlation</div></details>

<details class="check"><summary>b. In a correlation, X is usually the \_\_\_\_\_ variable and Y the \_\_\_\_\_ variable.</summary><div>predictor; criterion</div></details>

<details class="check"><summary>c. Negative values of r indicate \_\_\_\_\_.</summary><div>an inverse relationship: as one goes up, the other goes down</div></details>

<details class="check"><summary>d. r is defined as the sum of the \_\_\_\_\_ divided by \_\_\_\_\_.</summary><div>products of the z-scores; n − 1</div></details>

<details class="check"><summary>e. Because r can't go below −1 or above +1, it's called a \_\_\_\_\_.</summary><div>bounded statistic</div></details>

<details class="check"><summary>f. In an inverted-U relationship, r will always \_\_\_\_\_.</summary><div>understate the strength of the relationship</div></details>

<details class="check"><summary>g. Unlike the mean, r is very \_\_\_\_\_ in small samples.</summary><div>unstable</div></details>

<details class="check"><summary>h. In a spurious relationship, X and Y are not \_\_\_\_\_ related.</summary><div>directly (causally): a third variable produces the correlation</div></details>

<details class="check"><summary>i. If a variable has a very small SD in your sample, you may have a \_\_\_\_\_.</summary><div>restricted range</div></details>

<details class="check"><summary>j. If r = .60, the coefficient of determination equals \_\_\_\_\_.</summary><div>.36</div></details>

<details class="check"><summary>k. A table of all possible correlations among a set of variables is called a \_\_\_\_\_.</summary><div>correlation matrix</div></details>

<details class="check"><summary>l. r₁ = .30 and r₂ = .60. In terms of r², the second is \_\_\_\_\_ times stronger.</summary><div>4 (.36 ÷ .09)</div></details>

**2. Mixed groups.** In Group A, r = −.45; in Group B, r = −.65. Combined, r = −.20. What could be going on?

<details class="check"><summary>Answer</summary><div>The two groups are discontinuous: their clouds sit in different places (say, B is higher on X and on Y). Pooled, the two downward clouds line up in a way that flattens the overall slope. Always check correlations within obvious subgroups.</div></details>

**3. Your turn in R.** Using `survey`, find the correlation between `mhl_pre` (knowledge at the start of the year) and `mhl_post` (at the end). Then compute r² and describe the relationship in words.

<details class="check"><summary>Answer</summary><div>`cor(survey$mhl_pre, survey$mhl_post, use = "complete.obs")` = 0.77, so r² = 0.60. That's a very strong positive relationship: students who knew more at the start tended to know more at the end, and starting knowledge predicts about 60% of the differences in ending knowledge.</div></details>

**4. Correlation or causation?** A news story says "Students who sleep more get better grades, so schools should start later." What alternative explanations would you check?

<details class="check"><summary>Answer</summary><div>Reversed cause (students with easier schedules or less stress both sleep more and do better), and third variables such as family routines, health or after-school jobs. A correlation alone can't show that more sleep causes better grades.</div></details>

## Summary

- A **scatterplot** shows two number variables together. Read the overall cloud: sloping up = **positive**, sloping down = **negative**, no tilt = no relationship.
- **Pearson's r** is the (near-)average product of z-scores, from −1 to +1. The sign gives the direction; the size gives the strength (below .20 trivial, .20–.35 weak, .35–.50 moderate, .50–.65 strong, above .65 very strong).
- **r²** is the share of one variable predicted by the other. Use it to compare correlations.
- Five cautions: r misses **curves**, bounces around in **small samples**, never proves **cause**, shrinks with a **restricted range**, and can be created or hidden by **mixing groups**.
- For several variables, build a **correlation matrix** and read it in four steps.
- Relatives: **Spearman's rho** (ranks), **point-biserial r** (a two-group variable), **eta** (several groups).
- In R: `cor()` for r, `cor.test()` for its p-value and confidence interval.

## Page 15: Your project: a real question, start to finish

::: {.qwords}
**New words on this page**

- **Null hypothesis:** The 'nothing is going on' starting assumption (no difference, no relationship) that a test tries to rule out.
- **Alpha (α):** The cut-off for the p-value, usually .05: the false-alarm rate you agree to accept.
- **Chi-square (χ²):** A test for counts in categories: how far the counts you saw are from the counts you'd expect by chance.
- **Multilevel model:** A model for grouped data (students in schools) that knows schoolmates are a bit alike.
- **H₀ (H-zero):** The null hypothesis: the "nothing is going on" statement being tested.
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
