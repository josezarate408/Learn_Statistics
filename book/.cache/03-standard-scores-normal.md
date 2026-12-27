

Noah, an 8th grader at school S01, scored **11** on the mental health knowledge quiz at the start of the year. Is that good? The quiz has 20 questions, so 11 is 55%. That sounds like a failing grade, but maybe the quiz was hard and 11 beat most of the class. Or maybe everyone else scored 18. On its own, the number **11** tells us almost nothing.

This chapter solves that problem. A score only means something once you know **where it stands among everyone else's**, and statisticians have built special scores, called **standard scores**, that say exactly that. We'll meet two of them (percentile ranks and z-scores), see why z-scores win, and then meet the bell-shaped **normal curve**, which turns a z-score into "better than 82% of students."

::: {.qnote}
**The whole chapter in one breath:** a raw score means little on its own. A **z-score** says how many standard deviations a score sits above (+) or below (−) the average, so it shows relative standing and lets you compare scores from different tests. For bell-shaped data, the **normal curve** turns a z-score into a percentage.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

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

- **Percentile rank:** The percentage of scores at or below a given score. A percentile rank of 80 means you did as well as or better than 80% of the group.
- **Standard score:** A score converted so it shows position in the group, like a z-score or T-score.
:::

## Page 1: The problem: what does 11 out of 20 mean?

::: {.qwords}
**New words on this page**

- **Distribution:** The pattern of all the values: which ones are common and which are rare, often drawn as a histogram.
:::

:::: {.qpage}
::: {.qstep}
Here are Noah and 14 classmates from the same school: their scores on the knowledge quiz at the **start** of the year (Quiz 1) and at the **end** (Quiz 2). It's the same 20-question quiz both times. Noah is `ID009`.



|Student          | Quiz 1 (start)| Quiz 2 (end)|
|:----------------|--------------:|------------:|
|ID001            |              8|            7|
|ID002            |             11|            9|
|ID004            |             15|           13|
|ID005            |             11|           10|
|ID007            |             15|           13|
|ID008            |             12|           11|
|**ID009 (Noah)** |             11|           12|
|ID011            |              7|            8|
|ID012            |             10|           10|
|ID013            |              7|            3|
|ID014            |              6|            4|
|ID015            |             12|            8|
|ID016            |             14|           13|
|ID017            |              7|            6|
|ID018            |              9|            9|
|**Mean**         |          10.33|         9.07|
|**SD**           |           2.97|         3.15|



The last two rows give the class **mean** (the average score) and the **SD**, the standard deviation from Chapter 2. The SD is the typical distance between a student's score and the average.
:::

::: {.qstep}
Noah got 11 on Quiz 1 and 12 on Quiz 2. Did he do better at the end of the year? His raw score went up by one point, but that alone doesn't settle it. Turning scores into percentages (55% and 60%) doesn't help either: a percentage only says how many questions he got right, not whether that was good. And grading rules like "90% = A, 80% = B" are just conventions someone chose.

The only way to give a score real meaning is to ask **how it compares with everyone else's**: its position in the distribution. That's exactly what a **standard score** does. It transforms a raw score into a number that shows its relative position.
:::

::: {.qnote}
**Analogy:** knowing a runner finished a race in 50 minutes tells you little. Knowing they beat most of the field tells you a lot. Standard scores turn "50 minutes" into "beat most of the field."
:::

::: {.qnext}
The most familiar standard score is one you already know from school reports: the percentile rank. Next: what it does well, and its hidden flaw.
:::
::::

<details class="check"><summary>A student scores 16 out of 20. Without knowing anything else, can you say whether that's a good score?</summary><div>No. It depends on how everyone else scored. If the class average was 18, 16 is below average.</div></details>

## Page 2: Percentile ranks, and their hidden flaw

::: {.qwords}
**New words on this page**

- **Transformation:** Applying the same math (like a log or square root) to every score to change the data's shape.
- **Nonlinear transformation:** A change that squeezes some gaps between scores and stretches others, like turning scores into percentile ranks.
:::

:::: {.qpage}
::: {.qstep}
A **percentile rank** is the percentage of scores that are **equal to or lower than** a given score. On Quiz 1, 10 of the 15 students (Noah included) scored 11 or less, so Noah's percentile rank is 10 ÷ 15 = **67%**. He did as well as or better than two-thirds of his class. Much more meaningful than "11"!
:::

::: {.qstep}
But percentile ranks have a serious problem: they **stretch and squeeze the distances between scores**. Look at all 600 students' Quiz 1 scores in Figure 3.1. A student who goes from 9 to 10 points moves from a percentile rank of 44% to 60%: a jump of 16 percentile points. A student who goes from 16 to 17 points gains the same single point, but moves only from 98.8% to 99.5%: less than 1 percentile point.



![Quiz 1 score vs. percentile rank for all students. In the middle, where most students are, one point moves you a long way; at the ends, hardly at all.](figures/ch03-c3_prank-1.png)



Statisticians call this a **nonlinear transformation**: a change that alters the relative distances between scores. The curve in Figure 3.1 isn't a straight line, and that's the giveaway.
:::

::: {.qnote}
**Analogy:** percentile ranks are like finishing places in a race. 1st, 2nd and 3rd sound evenly spaced, but 1st might have won by ten minutes and 2nd beaten 3rd by one second. Places throw away the gaps.
:::

::: {.qstep}
Because the real distances are lost, you **can't do ordinary math on percentile ranks**. Averaging them, for example, gives misleading answers. So we need a standard score that shows relative position **and** keeps the distances between scores intact.
:::

::: {.qnext}
That score is the z-score. Next: how it works, by hand and in R.
:::
::::

<details class="check"><summary>Why does the same 1-point gain change the percentile rank a lot in the middle but very little at the top?</summary><div>Most students score in the middle, so one point passes many of them. Few students score near the top, so one point passes almost no one.</div></details>

## Page 3: z-scores: position that keeps the distances

::: {.qwords}
**New words on this page**

- **Linear transformation:** Changing every score by the same multiply-and-add rule (like turning scores into z-scores). The spacing between scores is kept.
:::

:::: {.qpage}
::: {.qstep}
A **z-score** says how many **standard deviations** a score lies above or below the **mean**. You get it in two moves: subtract the mean (how far is the score from average?), then divide by the standard deviation (how far is that, in "typical distances"?).

For Noah on Quiz 1, the class mean was 10.33 and the SD 2.97:

z = (11 − 10.33) ÷ 2.97 = 0.67 ÷ 2.97 = **0.22**
:::

::: {.qformula}
$$z = \frac{X - \bar{X}}{s}$$

| Symbol | Means | Noah, Quiz 1 |
|---|---|---|
| $X$ | the score you care about | 11 |
| $\bar{X}$ ("X-bar") | the mean of the scores | 10.33 |
| $s$ | the standard deviation of the scores | 2.97 |
| $z$ | the z-score: SDs above (+) or below (−) the mean | 0.22 |

**In plain English:** (your score − the average) ÷ the typical spread.

**Does R calculate this for you?** Yes: `scale(cls$mhl_pre)` turns a whole column into z-scores at once. For one score, type `(11 - mean(cls$mhl_pre)) / sd(cls$mhl_pre)`.
:::

::: {.qstep}
How do we read **0.22**? First, the sign: it's **positive**, so Noah scored **above** the class average (a negative z-score would mean below). Second, the size: 0.22 is about a fifth of a standard deviation, so he was only a little above average. A z-score of 0 is exactly average; ±1 is one typical distance away; beyond ±2 is unusual.

The units cancel out, too. The top of the fraction is in quiz points, and so is the bottom, so the z-score has **no units**. It's a pure "how many standard deviations" number, which is what lets us compare it with anything.
:::

::: {.qstep}
Here is the whole class converted to z-scores with `scale()`:



|Student          | Quiz 1| z-score|
|:----------------|------:|-------:|
|ID001            |      8|   −0.79|
|ID002            |     11|    0.22|
|ID004            |     15|    1.57|
|ID005            |     11|    0.22|
|ID007            |     15|    1.57|
|ID008            |     12|    0.56|
|**ID009 (Noah)** |     11|    0.22|
|ID011            |      7|   −1.12|
|ID012            |     10|   −0.11|
|ID013            |      7|   −1.12|
|ID014            |      6|   −1.46|
|ID015            |     12|    0.56|
|ID016            |     14|    1.24|
|ID017            |      7|   −1.12|
|ID018            |      9|   −0.45|
|**Mean**         |  10.33|   −0.00|
|**SD**           |   2.97|    1.00|



Look at the last two rows. The z-scores have a mean of **0.00** and an SD of **1.00**. That always happens, for any set of scores: converting to z-scores resets the average to 0 and the typical distance to 1.

And unlike percentile ranks, z-scores **keep the distances**. Students 1 point apart in raw score are always 0.34 z-units apart, wherever they sit. That makes the z-score a **linear transformation**: every score is moved and stretched in exactly the same way, so the spacing between scores is kept.
:::

::: {.qnote}
**Analogy:** a z-score is like converting a price into "how many hours of work it costs." Whatever the currency, the answer means the same thing to everyone.
:::

::: {.qnext}
Now we can finally answer the question from page 1: did Noah do better at the end of the year?
:::
::::

<details class="check"><summary>The class mean is 10 and the SD is 2. What is the z-score for a score of 7, and what does it mean?</summary><div>(7 − 10) ÷ 2 = −1.5: one and a half standard deviations below the average.</div></details>

## Page 4: Comparing scores from different tests

:::: {.qpage}
::: {.qstep}
On Quiz 2 the class mean was 9.07 and the SD 3.15. Noah's z-score:

z = (12 − 9.07) ÷ 3.15 = 2.93 ÷ 3.15 = **0.93**

On Quiz 1 he was 0.22 SDs above average; on Quiz 2 he was 0.93 SDs above. His raw score only rose by 1 point, but the class average actually **fell** (from 10.33 to 9.07), so relative to his classmates Noah moved up a lot. He **improved his standing**. Raw scores and percentages hid that.
:::

::: {.qstep}
The same trick compares scores on **completely different scales**. Here are two of Noah's end-of-year scores, compared with all the students in the survey:

- **Stigma:** 3.5, on a 1-to-5 scale. The average student scored 2.65, with an SD of 0.72.
- **Knowledge:** 12, on a 0-to-20 scale. The average student scored 11.28, with an SD of 3.67.

The two scales are completely different, so the raw numbers can't be compared. Which score stands out more?

- Stigma: z = (3.5 − 2.65) ÷ 0.72 = **1.17**
- Knowledge: z = (12 − 11.28) ÷ 3.67 = **0.20**

His knowledge is close to average, but his stigma is more than one SD **above** average (higher stigma = more negative beliefs about mental health). The raw numbers 3.5 and 12 could never tell you that.
:::

::: {.qnote}
**Remember:** compare z-scores, not raw scores, whenever two scores come from different tests, different times or different scales.
:::

::: {.qnote}
**Analogy:** comparing raw scores from different tests is like comparing prices in dollars and in yen. z-scores convert both into the same currency: "how far from typical."
:::

::: {.qnext}
z-scores change the numbers, but do they change the *shape* of the data? Next.
:::
::::

<details class="check"><summary>Ana's z-score is +0.4 in math and +1.2 in reading. In which subject does she stand out more?</summary><div>Reading: she is 1.2 standard deviations above the average there, versus 0.4 in math.</div></details>

## Page 5: z-scores change the units, not the shape

:::: {.qpage}
::: {.qstep}
Converting to z-scores moves the center to 0 and rescales the spread to 1, but it has **no effect on the shape** of the distribution. Counselor visits are lopsided (right-skewed): most students have 0 or 1 visits and a few have many. Their z-scores are lopsided in exactly the same way (Figure 3.2).



![Counselor visits as raw counts (top) and as z-scores (bottom). Only the numbers on the bottom axis change; the shape is identical.](figures/ch03-c3_shape-1.png)


:::

::: {.qnote}
**Analogy:** switching a thermometer from Fahrenheit to Celsius changes every number, but the weather stays the same. z-scores work the same way: they change the numbers on the axis, but the shape of the data stays exactly the same.
:::

::: {.qwrong}
**What could go wrong?** A common myth is that z-scores "make data normal." They don't. Skewed data stay skewed after `scale()`.
:::

::: {.qnext}
Some people dislike negative numbers and decimals. Next: other standard scores built from z.
:::
::::

<details class="check"><summary>A teacher converts skewed test scores to z-scores. Are the z-scores now bell-shaped?</summary><div>No. The shape doesn't change; only the mean (now 0) and SD (now 1) change.</div></details>

::: {.qtip}
**Tip:** In R, `scale(x)` turns a whole column into z-scores at once. No need to do the arithmetic by hand.
:::

## Page 6: Other standard scores: T, SAT-style and IQ-style

::: {.qwords}
**New words on this page**

- **T-score:** A standard score with a mean of 50 and an SD of 10: T = z × 10 + 50.
:::

:::: {.qpage}
::: {.qstep}
z-scores can be negative and usually have decimals, which some people find hard to read. So other standard scores take a z-score and stretch it onto a friendlier scale. The recipe is always the same: **multiply by the SD you want, then add the mean you want.**
:::

::: {.qformula}
$$\text{new score} = z \times \text{desired SD} + \text{desired mean}$$

| Score | Mean | SD | Formula | Noah, Quiz 1 (z = 0.22) |
|---|---|---|---|---|
| T-score | 50 | 10 | z × 10 + 50 | 52.2 |
| SAT-style | 500 | 100 | z × 100 + 500 | 522 |
| IQ-style | 100 | 15 | z × 15 + 100 | 103.4 |

**In plain English:** a z of 0 becomes the new mean; a z of +1 becomes the mean plus one new SD.

**Does R calculate this for you?** Yes, in one line: `scale(cls$mhl_pre) * 10 + 50` gives T-scores for the whole class.
:::

::: {.qstep}
Notice that nothing about Noah's standing changed: his T-score of 52.2 is still a little above the mean of 50. Only the scale is new. T-scores are common in psychological and educational tests, including many mental health screening tools.
:::

::: {.qnote}
**Analogy:** other standard scores are like clothing size systems. A size "M" in one country might be "40" in another, but it's the same shirt. A z of +1 is "60" as a T-score and "115" as an IQ-style score, but it's the same position.
:::

::: {.qnext}
Standard scores show position. The normal curve turns position into a percentage. Next: meet the normal distributions.
:::
::::

<details class="check"><summary>A student has z = −1. What is their T-score?</summary><div>−1 × 10 + 50 = 40.</div></details>

## Page 7: Normal distributions: a family of bell curves

::: {.qwords}
**New words on this page**

- **Asymptotic:** Getting closer and closer to a line without ever touching it, like the tails of the normal curve.
:::

:::: {.qpage}
::: {.qstep}
"The normal distribution" is really a **family** of smooth, symmetric, bell-shaped curves. Every member has the same basic shape, but two numbers set where it sits and how wide it is:

- the **mean**, written μ ("mu"), slides the curve left or right;
- the **standard deviation**, written σ ("sigma"), makes it skinnier or fatter.

μ and σ are called the curve's **parameters**: the two settings that decide exactly which bell curve you get. Because they can take any values, there are endless normal curves. Figure 3.3 shows three.



![Three normal curves for hours of sleep. A: μ = 8, σ = 1. B: same mean, σ = 2 (short and wide). C: μ = 9.5, σ = 0.6 (tall and skinny).](figures/ch03-c3_family-1.png)


:::

::: {.qformula}
$$Y = \frac{1}{\sigma\sqrt{2\pi}}\, e^{-(X-\mu)^2 / 2\sigma^2}$$

| Symbol | Means |
|---|---|
| $Y$ | the height of the curve |
| $X$ | any point on the horizontal axis |
| $\mu$ | the mean of the curve |
| $\sigma$ | the standard deviation of the curve |
| $\pi$, $e$ | fixed math constants, about 3.1416 and 2.7183 |

**In plain English:** plug in a mean and an SD, and this draws one bell curve. You will never need to calculate it by hand.

**Does R calculate this for you?** Yes: `dnorm(x, mean, sd)` gives the height of the curve at any point.
:::

::: {.qstep}
Every normal curve peaks at its mean and falls off **symmetrically** on both sides. Far from the mean, it gets closer and closer to the horizontal axis but never quite touches it (it's **asymptotic**). That means a perfect normal curve allows values stretching to infinity, which no real variable does. Like the formula for a sphere, which no real ball fits exactly, the normal curve is a model that's close enough to be very useful.
:::

::: {.qnote}
**Analogy:** the mean decides where the bell sits on the shelf, and the SD decides how wide the bell is.
:::

::: {.qnext}
Next: fitting a normal curve to real data, and using it to answer "what share of students...?"
:::
::::

<details class="check"><summary>Two normal curves have the same mean, but curve B has a bigger standard deviation. How do they look different?</summary><div>B is shorter and wider; both are centered in the same place.</div></details>

## Page 8: The normal curve and real data: areas are percentages

::: {.qwords}
**New words on this page**

- **Sampling distribution:** The pattern of results (like means) you would get if you repeated the study many times.
:::

:::: {.qpage}
::: {.qstep}
Our students' sleep has a mean of 7.91 hours and an SD of 1.19. Figure 3.4 shows the real data as bars with a normal curve (μ = 7.91, σ = 1.19) laid on top. The smooth curve is a pretty good match for the bars.



![Sleep for 600 students (bars) with a normal curve fitted on top.](figures/ch03-c3_fit-1.png)


:::

::: {.qstep}
Here's the key idea: **the area under the curve is a percentage of students.** The whole curve holds 100%. The area to the left of any value is the share of students below it. So "what share of students sleep less than 6 hours?" becomes "how much of the curve lies left of 6?" (Figure 3.5).



![The shaded area is the share of students who sleep less than 6 hours.](figures/ch03-c3_area-1.png)



R measures areas with `pnorm()`. The z-score for 6 hours is (6 − 7.91) ÷ 1.19 = −1.61, and `pnorm(6, mean = 7.91, sd = 1.19)` gives 0.053: about **5%** of students. In the real data, 4% actually do, so the model works.
:::

::: {.qformula}
$$\text{share below } X = \texttt{pnorm}(X,\ \mu,\ \sigma)$$

| You want | R code |
|---|---|
| share **below** a value | `pnorm(6, 7.91, 1.19)` |
| share **above** a value | `1 - pnorm(6, 7.91, 1.19)` |
| share **between** two values | `pnorm(9, 7.91, 1.19) - pnorm(6, 7.91, 1.19)` |
| the value at a **percentile** (e.g. the 90th) | `qnorm(0.90, 7.91, 1.19)` |

**In plain English:** `pnorm()` turns a value into a percentage; `qnorm()` turns a percentage back into a value.

**Does R calculate this for you?** Yes, these functions replace the printed "z-table" in older textbooks.
:::

::: {.qstep}
Every normal curve shares the **68–95–99.7 rule**: about 68% of values fall within 1 SD of the mean, about 95% within 2 SDs, and about 99.7% within 3 SDs. For sleep, that means about 95% of students sleep between 5.5 and 10.3 hours.

One more example: what about a student who sleeps 9 hours? Their z-score is 0.92, and `pnorm(9, 7.91, 1.19)` gives 0.82. So they sleep more than about **82%** of students. That's more than most, but not unusual.
:::

::: {.qnote}
**Three meanings of "distribution":** the bars are the **data's distribution** (what we saw); the smooth curve is a **probability distribution** (a model). From Chapter 10 you'll also meet **sampling distributions** (how averages vary from sample to sample). When you read "distribution," ask: of what?
:::

::: {.qnote}
**Analogy:** think of the whole curve as a pie holding 100% of the students. `pnorm()` tells you how big the slice to the left of a value is.
:::

::: {.qnext}
All of this depends on the data really being bell-shaped. Last page: how to check.
:::
::::

<details class="check"><summary>Scores are normal with mean 100 and SD 15. About what share score between 70 and 130?</summary><div>About 95%: that's within 2 SDs of the mean.</div></details>

## Page 9: Is it normal? Checking with a Q-Q plot

::: {.qwords}
**New words on this page**

- **Histogram:** A bar graph showing how many values fall in each range.
- **Q-Q plot:** A graph comparing your data with a perfect bell curve: dots on the line = normal.
:::

:::: {.qpage}
::: {.qstep}
A histogram gives a rough idea of the shape, but a better tool is a **Q-Q plot** (quantile–quantile plot). It lines up your data against where the values *would* fall if they were perfectly normal. If the data are normal, the dots sit on the straight line.



![Q-Q plots. Sleep follows the line closely (close to normal); counselor visits curve away (skewed).](figures/ch03-c3_qq-1.png)



If the dots bend away from the line in a curve, the data are skewed. If they peel away only at the two ends, there are more extreme values than a normal curve expects. In R: `qqnorm(survey$sleep_hrs); qqline(survey$sleep_hrs)`.
:::

::: {.qwrong}
**What could go wrong?** Using the normal curve on lopsided data. Ask `pnorm()` about counselor visits and it will confidently give you wrong percentages. Check the shape first.
:::

::: {.qnote}
**Analogy:** a Q-Q plot is like laying your data against a ruler's straight edge. If the dots line up with the edge, the data are close to normal; if they bend away, they aren't.
:::
::::

<details class="check"><summary>A Q-Q plot bends sharply upward at the right end. What does that suggest?</summary><div>A long right tail: the data are right-skewed.</div></details>

## Page 10: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. Standard scores are designed to show \_\_\_\_\_ in a distribution.</summary><div>relative position (where a score stands compared with everyone else)</div></details>

<details class="check"><summary>b. Percentile ranks are poor for statistics because they are \_\_\_\_\_ and obscure \_\_\_\_\_.</summary><div>nonlinear; the distances between scores</div></details>

<details class="check"><summary>c. The "unit" of a z-score is \_\_\_\_\_.</summary><div>one standard deviation</div></details>

<details class="check"><summary>d. If your z-score on a quiz is −2.85, you did \_\_\_\_\_.</summary><div>very poorly: almost 3 standard deviations below the average</div></details>

<details class="check"><summary>e. When a set of scores is converted to z-scores, the new mean is \_\_\_\_\_ and the standard deviation is \_\_\_\_\_.</summary><div>0 and 1</div></details>

<details class="check"><summary>f. T-scores have a mean of \_\_\_\_\_ and a standard deviation of \_\_\_\_\_.</summary><div>50 and 10</div></details>

<details class="check"><summary>g. There is a \_\_\_\_\_ of normal distributions, whose exact shape depends on \_\_\_\_\_ and \_\_\_\_\_.</summary><div>family; the mean (μ) and the standard deviation (σ)</div></details>

<details class="check"><summary>h. The \_\_\_\_\_ under the normal curve gives the percentage of values in a range.</summary><div>area</div></details>

**2. Make your own score.** You want a "V-score" with a mean of 100 and an SD of 25. What's the conversion formula?

<details class="check"><summary>Answer</summary><div>V = z × 25 + 100</div></details>

**3. Complete the table.** Here are end-of-year knowledge scores for 11 students at a CRMHL school (S03). The mean is 11.36 and the SD is 2.25. For each student, find the percentile rank (if scores are tied, give them all the same rank: the share of scores equal to or lower), the z-score and the T-score.



|Student | Score| Percentile rank | z-score | T-score |
|:-------|-----:|:---------------:|:-------:|:-------:|
|ID061   |    10|                 |         |         |
|ID062   |    12|                 |         |         |
|ID063   |    10|                 |         |         |
|ID064   |    13|                 |         |         |
|ID065   |     8|                 |         |         |
|ID066   |     9|                 |         |         |
|ID067   |    10|                 |         |         |
|ID068   |    12|                 |         |         |
|ID069   |    12|                 |         |         |
|ID070   |    13|                 |         |         |
|ID071   |    16|                 |         |         |



<details class="check"><summary>Answers</summary>



|Student | Score| Percentile rank| z-score| T-score|
|:-------|-----:|---------------:|-------:|-------:|
|ID061   |    10|             45%|   −0.61|    43.9|
|ID062   |    12|             73%|    0.28|    52.8|
|ID063   |    10|             45%|   −0.61|    43.9|
|ID064   |    13|             91%|    0.73|    57.3|
|ID065   |     8|              9%|   −1.50|    35.0|
|ID066   |     9|             18%|   −1.05|    39.5|
|ID067   |    10|             45%|   −0.61|    43.9|
|ID068   |    12|             73%|    0.28|    52.8|
|ID069   |    12|             73%|    0.28|    52.8|
|ID070   |    13|             91%|    0.73|    57.3|
|ID071   |    16|            100%|    2.06|    70.6|



In R: `scale(c3$mhl_post)` for z-scores, and `scale(c3$mhl_post) * 10 + 50` for T-scores.

</details>

**4. Normal curve problems.** Sleep is close to normal. Our sample has a mean of X̄ = 7.91 hours and an SD of ŝ = 1.19; with real data, these sample values are our best estimates of μ and σ, so plug them into `pnorm()` and `qnorm()`.

<details class="check"><summary>a. What percentage of students sleep less than 9 hours?</summary><div>`pnorm(9, 7.91, 1.19)` = 0.820, about 82%.</div></details>

<details class="check"><summary>b. What percentage sleep more than 7 hours?</summary><div>`1 - pnorm(7, 7.91, 1.19)` = 0.780, about 78%.</div></details>

<details class="check"><summary>c. How many hours of sleep marks the 60th percentile?</summary><div>`qnorm(0.60, 7.91, 1.19)` = 8.21 hours.</div></details>

<details class="check"><summary>d. What percentage sleep between 6 and 7 hours?</summary><div>`pnorm(7, 7.91, 1.19) - pnorm(6, 7.91, 1.19)` = 0.167, about 17%.</div></details>

::: {.qwrong}
**What could go wrong?** **Forcing the bell curve onto lopsided data.** The 68–95–99.7% rule only works for bell-shaped data. Use it on counselor visits and it will confidently tell you nonsense. Check the shape first.
:::

## Summary

- A raw score means little on its own. A **standard score** shows where a score stands among everyone else's.
- A **percentile rank** is the percentage of scores at or below a score. It's easy to read but **nonlinear**: it distorts the distances between scores, so you can't do math with it.
- A **z-score** = (score − mean) ÷ SD: how many standard deviations above (+) or below (−) average. It keeps distances, has no units, and lets you compare scores from different tests.
- Converting to z-scores always gives a mean of 0 and an SD of 1, but **doesn't change the shape**.
- Other standard scores are z-scores rescaled: T = z × 10 + 50; IQ-style = z × 15 + 100.
- **Normal distributions** are a family of bell curves set by μ (mean) and σ (SD). The **area** under the curve is a percentage: `pnorm()` and `qnorm()` do the work. Check normality with a **Q-Q plot**.

::: {.qnext}
**Next chapter:** Chapter 4 shows how to draw graphs that show what numbers hide.

[Go to Chapter 4 →](04-graphs.html)
:::
