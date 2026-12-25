
Is 9 hours of sleep a lot? Is a stigma score of 4 unusual? To answer, you need to know where a value sits in its **distribution**. This chapter explains what a distribution is, turns raw scores into **standard scores** (z-scores), and meets the most famous distribution of all: the **normal curve**.

::: {.qnote}
**The whole chapter in one breath:** a **distribution** shows where all the values fall. A **z-score** says how many standard deviations a value is from the mean. For bell-shaped (normal) data, z-scores tell you exactly how unusual a value is.
:::

::: {.qprev}
Chapter 2 summarized data with a center (mean, median) and a spread (SD). Chapter 3 uses those two numbers to place any single value inside the whole distribution.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| distribution | where all the values fall: which values are common and which are rare. |
| z-score (*z*) | how many standard deviations a value is above (+) or below (−) the mean. |
| standard score | another name for a z-score. |
| normal distribution | the symmetric, bell-shaped curve. Many measurements are roughly normal. |
| standard normal | a normal curve with mean 0 and SD 1: the curve of z-scores. |
| percentile | the percent of values below a given value. |
| Q-Q plot | a graph that checks whether data are roughly normal. |
:::

::: {.qproblem}
**Is 9 hours of sleep unusual for our students?** By the end of the chapter we'll answer with a z-score and a percentile.
:::

::: {.qwords}
**New words on this page**

- **Distribution:** The pattern of all the values: which ones are common and which are rare, often drawn as a histogram.
:::

## Page 1: What is a distribution?

::: {.qwords}
**New words on this page**

- **Sampling distribution:** The pattern of results (like means) you would get if you repeated the study many times.
:::

:::: {.qpage}
::: {.qstep}
A **distribution** shows **where all the values fall**: which values are common and which are rare.

- **What this means:** think of a seating chart for a stadium. It doesn't tell you about one fan; it shows where everyone is sitting, crowded in some sections and empty in others.
- **Why it helps:** once you can see the whole crowd, you can say whether any one value is typical or unusual.
:::

::: {.qstep}
The word "distribution" means **three different things** in this book. Here they are side by side, all about sleep:



![](figures/ch03-n03_three-1.png)


:::

::: {.qstep}
How to tell them apart:

- **1. The data's distribution** (blue) is what you **saw**: one bar per range of values, counting real students. **Where you'll use it:** describing data (Chapters 2 and 4).
- **2. A probability distribution** (orange) is a **model** of what *could* happen: a smooth curve instead of bars. Think of it as an idealized drawing of the blue bars, the shape the bars would take if we could measure millions of students. **Why it helps:** it lets you work out chances, like "what share of students sleep less than 6 hours?"
- **3. A sampling distribution** (green) shows how an **average** would vary if you took many samples. Here the computer picked 25 students at random, worked out their average sleep, and repeated that 2,000 times; each bar counts averages, not students. **Why it matters:** it's much narrower than the data (averages of 25 students rarely land far from the overall average, even though single students often do), and it's the basis of every test from Chapter 9 on.
:::

::: {.qnote}
**Remember:** whenever you read "distribution," ask: **distribution of what?** Of the data, of a model, or of an average?
:::

::: {.qstep}
Distributions come in a few common **shapes**:



![](figures/ch03-n03_shapes-1.png)



- **Reading the shapes:** "symmetric" means the left and right halves are mirror images. "Right-skewed" means a long tail stretching to the right (a few very large values, like the number of counselor visits). "Left-skewed" is the reverse. "Two peaks" means two clumps.
- **What this means:** the shape tells you which summaries to trust. Symmetric → the mean works. Skewed → use the median (Chapter 2). Two peaks → you may be mixing two different groups.
:::

::: {.qback}
Sleep in our data looks roughly symmetric, a good sign that the normal curve will describe it well.
:::

::: {.qnext}
A distribution shows where all the scores sit. Next: how to describe where **one** score sits inside it, so you can compare scores measured on different scales.
:::
::::

<details class="check"><summary>You take 1,000 samples of 30 students and plot each sample's average stigma. Which kind of distribution is that?</summary><div>A sampling distribution: it shows how an average varies from sample to sample.</div></details>

## Page 2: z-scores: comparing apples and oranges

:::: {.qpage}
::: {.qstep}
Is 9 hours of sleep a lot? A **z-score** answers by counting SDs from the mean: z = (value − mean) ÷ SD = (9 − 7.91) ÷ 1.19 = **0.92**.

- **What this means:** 9 hours is about 0.9 SDs above the average, more than most students get.
- **The problem it solves:** "9 hours" alone doesn't tell you whether that's typical.



![](figures/ch03-o05_p7-1.png)



:::

::: {.qformula}
$$z = \frac{x - \bar{x}}{s}$$

| Symbol | Means | Here |
|---|---|---|
| $x$ | one value | 9 hours |
| $\bar{x}$ | the mean | 7.91 |
| $s$ | the standard deviation | 1.19 |
| $z$ | how many SDs above (+) or below (−) the mean | 0.92 |

**In plain English:** Your score minus the average, divided by the typical spread. The answer is "how many standard deviations above (+) or below (−) average am I?"
:::

::: {.qstep}
- **Think of it like…** a universal translator: whatever the original scale, a z-score says the same thing, "how many standard deviations above or below average?"
- **Why it helps:** z-scores put different scales on one ruler. A student who's z = +1 in math and z = −0.5 in reading is relatively stronger in math, even if the two tests had different point totals. In R: `scale(x)`.
:::



::: {.qback}
A student sleeping 9 hours is 0.92 SDs above average: a bit more than most, not extreme.
:::

::: {.qstep}
**The classic example: SAT vs ACT.** Maya scored **1300** on the SAT. Jordan scored **28** on the ACT. Who did better? The raw numbers can't be compared: the SAT runs from 400 to 1600 and the ACT from 1 to 36.

Translate both into z-scores. Using round numbers for the example, say the SAT has a mean of 1050 and an SD of 200, and the ACT a mean of 20 and an SD of 5:

- **Maya:** z = (1300 − 1050) ÷ 200 = 250 ÷ 200 = **1.25**
- **Jordan:** z = (28 − 20) ÷ 5 = 8 ÷ 5 = **1.6**

- **What this means:** Jordan is 1.6 SDs above average and Maya 1.25, so Jordan did relatively better, even though 28 looks like a much smaller number than 1300.
:::

::: {.qnext}
A z-score tells you how far a score is from the mean in standard deviations. Next: for bell-shaped data, that distance also tells you how **rare** a score is.
:::
::::

<details class="check"><summary>A test has mean 60 and SD 8. What's the z-score for 76?</summary><div>(76 − 60) ÷ 8 = 2: two SDs above the mean.</div></details>

::: {.qtip}
**Tip:** In R, `scale(x)` turns a whole column into z-scores at once. No need to do the arithmetic by hand.
:::

## Page 3: The normal curve: probabilities are areas




:::: {.qpage}
::: {.qstep}
Many things add up from lots of small random nudges, and that makes a **bell curve**. Sleep is roughly normal (mean 7.91, SD 1.19). The chance a student sleeps **less than 6 hours** is the **area** under the curve to the left of 6:



![](figures/ch03-o08_p6-1.png)



In R: `pnorm(6, mean = 7.91, sd = 1.19)` = 0.054. The reverse, "what value marks the top 10%?": `qnorm(0.90, 7.91, 1.19)` = 9.4 hours.
:::

::: {.qstep}
**The 68–95–99.7 rule:** about 68% of values fall within 1 SD of the mean, 95% within 2 SDs, and 99.7% within 3 SDs.

- **Why it helps:** for sleep, that means about 95% of students sleep between 5.5 and 10.3 hours.



![](figures/ch03-o08_p6b-1.png)



:::

::: {.qnote}
**Not bell-shaped?** **Chebyshev's guarantee** still promises at least 75% within 2 SD for **any** shape: a floor, like a used-car warranty.
:::



::: {.qback}
For a number like sleep, chances are areas: about 5% of students sleep under 6 hours.
:::

::: {.qnext}
The normal curve is handy, if data fit it. Next: how to check, and how z-scores help.
:::
::::

<details class="check"><summary>Scores are normal with mean 100 and SD 15. About what share score between 70 and 130?</summary><div>95%: that's within 2 SDs of the mean.</div></details>

## Page 4: Is it normal? z-scores

::: {.qwords}
**New words on this page**

- **Q-Q plot:** A graph comparing your data with a perfect bell curve: dots on the line = normal.
:::

:::: {.qpage}
::: {.qstep}
Check whether data are bell-shaped with a **Q-Q plot**.



![](figures/ch03-o08_p7-1.png)



- **What this means:** points along the line = roughly normal; a curve = skewed.
:::

::: {.qstep}
Any normal curve can be turned into the **standard normal** (mean 0, SD 1) with **z-scores**: z = (value − mean) ÷ SD. Then `pnorm(z)` gives the share of values below it.

- **What this means:** z = 1.5 is 1.5 SDs above the mean, with 93% of values below it.
- **Why it helps:** one table (or one R function) works for every normal curve.
:::

::: {.qformula}
$$z = \frac{x - \mu}{\sigma}$$

$$P(X < x) = \texttt{pnorm(z)}$$

| Symbol | Means | Sleep |
|---|---|---|
| $x$ | a value | 6 hours |
| $\mu$ | the mean of the normal curve | 7.91 |
| $\sigma$ | its standard deviation | 1.19 |
| $z$ | SDs from the mean | −1.61 |
| `pnorm(z)` | share below *x* | 0.054 |

**In plain English:** Same recipe as before, just with Greek letters for the whole population: (score − population average) ÷ population spread.
:::



::: {.qback}
Sleep is close to normal, so z-scores and `pnorm()` give trustworthy answers for it.
:::

::: {.qnext}
Last page. Next: putting it all together.
:::
::::

<details class="check"><summary>A Q-Q plot bends upward sharply at the right end. What does that suggest?</summary><div>A long right tail: the data are right-skewed.</div></details>

::: {.qwrong}
**What could go wrong?** **Forcing the bell curve onto lopsided data.** The 68–95–99.7% rule only works for bell-shaped data. Use it on counselor visits and it will confidently tell you nonsense. Check the shape first.
:::

## Summary

- A **distribution** shows where all the values fall. Always ask "distribution of what?": the data, a model, or an average.
- Shapes matter: symmetric data suit the mean; skewed data suit the median; two peaks may mean two groups.
- A **z-score** is the number of standard deviations from the mean: z = (value − mean) ÷ SD. It puts different scales on one ruler.
- The **normal distribution** is the symmetric bell curve. About 68% of values fall within 1 SD, 95% within 2 and 99.7% within 3.
- For normal data, `pnorm(z)` turns a z-score into a **percentile**; check normality with a **Q-Q plot**.

::: {.qnext}
**Next chapter:** Chapter 4 shows how to draw graphs that show what numbers hide.

[Go to Chapter 4 →](04-graphs.html)
:::
