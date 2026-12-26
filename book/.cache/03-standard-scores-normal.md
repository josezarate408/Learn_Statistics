
Suppose a student tells you they sleep 9 hours a night. Is that a lot? It depends entirely on everyone else. If most students sleep 6 hours, 9 is a lot; if most sleep 9, it's perfectly ordinary. A single number only means something once you know where it sits among all the others, and that "all the others" has a name: the **distribution**.

This chapter does three things. First, it pins down what a distribution is (the word gets used in three different ways, which trips up almost everyone). Second, it introduces **z-scores**, a way of describing any score by how far it sits from the average. And third, it meets the most famous shape in statistics, the bell-shaped **normal curve**, which lets us turn z-scores into statements like "only 5% of students sleep less than this."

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

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**This chapter's question:** How unusual is one student's score, and how can we compare scores measured on different scales?

**The variables we'll use:**

- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)
- `mhl_post`: mental health literacy: a knowledge quiz score, after the program. *Coded:* 0 to 20

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id | stigma_post| mhl_post|
|:----------|-----------:|--------:|
|ID001      |        2.75|        7|
|ID002      |        4.00|        9|
|ID003      |          NA|       NA|
|ID004      |        2.00|       13|
|ID061      |        2.25|       10|
|ID062      |        1.50|       12|
|ID063      |        3.00|       10|
|ID064      |        2.25|       13|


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
A **distribution** is simply a description of where all the values fall: which values are common and which are rare. Think of a seating chart for a stadium after the crowd has arrived. It doesn't tell you anything about one particular fan, but it shows you where everyone is sitting, packed into some sections and empty in others. Once you can see the whole crowd like that, it's easy to say whether any one seat is in a busy spot or out on its own.
:::

::: {.qstep}
Here's the confusing part. Statisticians use the word "distribution" for three different things, and they rarely tell you which one they mean. Figure 3.1 shows all three, using our students' sleep.



![Three meanings of distribution, all using sleep: the data from 600 students (top), a smooth probability model (middle), and the averages of 2,000 random samples of 25 students (bottom).](figures/ch03-n03_three-1.png)


:::

::: {.qstep}
The top panel is **the data's distribution**: what we actually saw. Each bar counts how many of our 600 real students slept that many hours. This is the kind of distribution you'll describe with the tools from Chapter 2 and draw with the tools from Chapter 4.

The middle panel is a **probability distribution**. It isn't data at all; it's a *model*, a smooth idealized version of the bars, the shape we'd expect if we could measure millions of students instead of 600. Its job is to let us work out chances, such as "what share of students sleep less than 6 hours?", which we'll do later in this chapter.

The bottom panel is a **sampling distribution**, and it's the strangest of the three. Here the computer picked 25 students at random, worked out their average sleep, and then did the same thing 2,000 times. Each bar counts *averages*, not students. Notice how much narrower it is than the top panel: a single student can easily sleep 5 or 10 hours, but an average of 25 students almost never lands that far from the overall mean. Sampling distributions are the foundation of every test from Chapter 9 onward, so you'll see this idea again.
:::

::: {.qnote}
**Remember:** whenever you read the word "distribution," ask yourself: a distribution of *what*? Of the data, of a model, or of an average?
:::

::: {.qstep}
Distributions also come in a handful of common **shapes**, shown in Figure 3.2.



![Four common shapes of distribution.](figures/ch03-n03_shapes-1.png)



A **symmetric** distribution looks the same on both sides, like a mirror image. A **right-skewed** one has a long tail stretching out to the right, the way counselor visits do (most students near zero, a few with many). A **left-skewed** one is the reverse. And a distribution with **two peaks** usually means you've mixed two different groups together, like the heights of a class that includes both fourth-graders and their parents. The shape matters because it tells you which summaries to trust: the mean works well for symmetric data, while skewed data call for the median (Chapter 2).
:::

::: {.qback}
Back to our 9-hour sleeper: our students' sleep looks roughly symmetric, which is good news. It means the normal curve should describe it well, and we'll use that shortly.
:::

::: {.qnext}
A distribution shows where everyone sits. Next: how to describe where **one** score sits inside it, using z-scores.
:::
::::

<details class="check"><summary>You take 1,000 samples of 30 students and plot each sample's average stigma. Which kind of distribution is that?</summary><div>A sampling distribution: it shows how an average varies from sample to sample.</div></details>

## Page 2: z-scores: comparing apples and oranges

::: {.qwords}
**New words on this page**

- **Power:** The chance a study finds an effect that is really there. More people = more power.
:::

:::: {.qpage}
::: {.qstep}
Now we can answer our question properly. "Nine hours" on its own doesn't tell us whether that's typical, but we know two useful things about our students: their average sleep is 7.91 hours, and the standard deviation (the typical distance from the average, Chapter 1) is 1.19 hours. So we can ask: how many standard deviations above the average is 9 hours?

That number is called a **z-score** (or a **standard score**). You get it by subtracting the mean and dividing by the standard deviation:

z = (9 − 7.91) ÷ 1.19 = **0.92**

So a student who sleeps 9 hours is about 0.9 standard deviations above the average, as Figure 3.3 shows. A z-score of 0 means exactly average, positive z-scores are above average, and negative ones are below it.



![A student who sleeps 9 hours, placed on the scale of z-scores (standard deviations from the mean).](figures/ch03-o05_p7-1.png)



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

**Does R calculate this for you?** Yes: `scale(survey$stigma_post)` turns a whole column into z-scores in one step. For one score, type it: `(4.0 - mean(x)) / sd(x)`.
:::

::: {.qstep}
The real power of z-scores is that they put completely different measurements on the same ruler. Think of them as a universal translator: whatever the original units, a z-score always says the same thing, "this many standard deviations above or below average."

Here's the classic example. Maya scored **1300** on the SAT, and Jordan scored **28** on the ACT. Who did better? You can't compare the raw numbers, because the SAT runs from 400 to 1600 and the ACT from 1 to 36. But you can compare z-scores. Using round numbers for the example, say the SAT has a mean of 1050 and a standard deviation of 200, and the ACT a mean of 20 and a standard deviation of 5. Then:

- Maya: z = (1300 − 1050) ÷ 200 = **1.25**
- Jordan: z = (28 − 20) ÷ 5 = **1.6**

Jordan is 1.6 standard deviations above average and Maya 1.25, so relative to everyone else who took the same test, Jordan did better, even though 28 looks like a much smaller number than 1300. In R, `scale(x)` turns a whole column of scores into z-scores in one go.
:::



::: {.qback}
So our 9-hour sleeper is 0.92 standard deviations above average: more sleep than most students get, but not extreme. To say exactly what share of students sleep less than that, we need the normal curve.
:::

::: {.qnext}
A z-score tells you how far a score is from average, in standard deviations. Next: for bell-shaped data, it also tells you how rare that score is.
:::
::::

<details class="check"><summary>A test has mean 60 and SD 8. What's the z-score for 76?</summary><div>(76 − 60) ÷ 8 = 2: two SDs above the mean.</div></details>

::: {.qtip}
**Tip:** In R, `scale(x)` turns a whole column into z-scores at once. No need to do the arithmetic by hand.
:::

## Page 3: The normal curve: probabilities are areas




:::: {.qpage}
::: {.qstep}
Lots of things in nature are shaped like a bell: most values bunch up in the middle, and fewer and fewer turn up as you move out to either side. Heights, reaction times and test scores often look like this, because each one is the sum of many small random nudges (a bit of this gene, a bit of that habit, a bit of luck on the day). Statisticians call this shape the **normal distribution**, or simply the **normal curve**.

Our students' sleep is close to normal, with a mean of 7.91 hours and a standard deviation of 1.19. Once we're willing to treat it as a normal curve, we can answer questions about chances. For example, what share of students sleep **less than 6 hours**? The answer is the **area** under the curve to the left of 6, shaded in Figure 3.4. The whole area under the curve counts as 1 (that is, 100% of students), so the shaded slice is the share we want.



![The normal curve for sleep (mean 7.91 hours, SD 1.19). The shaded area is the share of students who sleep less than 6 hours.](figures/ch03-o08_p6-1.png)



You don't need to measure areas by hand; R does it with `pnorm()`. Running `pnorm(6, mean = 7.91, sd = 1.19)` gives 0.054, so about 5% of students sleep less than 6 hours. You can also ask the question the other way round: how much sleep puts a student in the top 10%? `qnorm(0.90, 7.91, 1.19)` answers 9.4 hours. (Think of `p` as "probability from a value" and `q` as "value from a probability.")
:::

::: {.qstep}
Every normal curve, whatever its mean and standard deviation, shares the same proportions, summed up in the **68–95–99.7 rule**: about 68% of values fall within 1 standard deviation of the mean, about 95% within 2, and about 99.7% within 3 (Figure 3.5). It's worth memorizing, because it lets you picture a whole distribution from just two numbers. For our students, it means roughly 95% of them sleep between 5.5 and 10.3 hours.



![The 68–95–99.7 rule: the share of values within 1, 2 and 3 standard deviations of the mean.](figures/ch03-o08_p6b-1.png)



:::

::: {.qnote}
**Tip:** if your data aren't bell-shaped, the 68–95–99.7 rule doesn't apply. There is a weaker promise that holds for *any* shape, called Chebyshev's rule: at least 75% of values always fall within 2 standard deviations of the mean. Think of it as a minimum warranty.
:::



::: {.qback}
For a roughly normal variable like sleep, chances are simply areas under the curve: about 5% of our students sleep under 6 hours.
:::

::: {.qnext}
The normal curve turns questions about chances into areas. Last page: how to check that your data really are bell-shaped, and how z-scores connect it all.
:::
::::

<details class="check"><summary>Scores are normal with mean 100 and SD 15. About what share score between 70 and 130?</summary><div>95%: that's within 2 SDs of the mean.</div></details>

## Page 4: Is it normal? z-scores

::: {.qwords}
**New words on this page**

- **Histogram:** A bar graph showing how many values fall in each range.
- **Q-Q plot:** A graph comparing your data with a perfect bell curve: dots on the line = normal.
:::

:::: {.qpage}
::: {.qstep}
Everything on the previous page depends on the data really being bell-shaped, so it's worth checking. A histogram gives you a rough idea, but a better tool is a **Q-Q plot** (short for quantile–quantile plot). It lines up your data against where the values would fall if the data were perfectly normal. If the data are normal, the points fall along a straight line, as they do for sleep in Figure 3.6.



![A Q-Q plot of our students' sleep. The points follow the line closely, so sleep is close to normal.](figures/ch03-o08_p7-1.png)



If the points bend away from the line in a curve, the data are skewed; if they peel away only at the two ends, there are more extreme values than a normal curve would have.
:::

::: {.qstep}
Now we can join the two halves of the chapter together. Convert any normal variable into z-scores and you always get the same curve, with a mean of 0 and a standard deviation of 1. This is called the **standard normal distribution**, and it means a single R function works for every normal curve: `pnorm(z)` tells you the share of values below any z-score. For example, a z-score of 1.5 has 93% of values below it. In other words, it sits at about the 93th **percentile** (the percentage of people who score lower).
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

**Does R calculate this for you?** Yes: `pnorm(z)` gives the share of the normal curve below any z-score, and `qnorm()` goes the other way, so you never need a z-table.
:::



::: {.qback}
Which finally answers our question. Our 9-hour sleeper has a z-score of about 0.9, and `pnorm(0.9)` is about 0.82, so they sleep more than roughly 82% of students. More than most, but far from unusual. And because the Q-Q plot shows sleep is close to normal, we can trust that answer.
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
