
Imagine a friend asks you how the class did on a quiz. You could read out all 28 scores, but they'd stop listening somewhere around the fourth one. What they actually want is a short answer, something like "most people got around 7 out of 10, and a few struggled." That short answer is what **descriptive statistics** are for: a handful of numbers (and a picture or two) that sum up a whole pile of data.

In this chapter we'll build that short answer one piece at a time. We'll start with the middle of the data (the mean and the median), move on to how spread out it is (the range, the IQR and the standard deviation), then look at its shape. Along the way we'll use a tiny set of five quiz scores that you can check by hand, and then the real thing: the sleep, stigma and counselor-visit answers from our 600 students.

::: {.qnote}
**The whole chapter in one breath:** for any set of numbers, ask **where's the middle?** (mean, median), **how spread out?** (SD, IQR), **what shape?** (skew), and for two variables, **how do they move together?** (correlation).
:::

::: {.qprev}
Chapter 1 covered variables, samples and designs. Now we describe the data: the middle, the spread, the shape and the connections.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| t-test | a test that compares means (one group vs a number, or two groups). It gives a *t* value and a p-value. |
| *t* (t value) | the number a t-test produces: the difference divided by its noise (standard error). The farther from 0 (in either direction), the stronger the evidence. |
| *z* (z-score) | how many standard deviations (or standard errors) a value is from the mean or benchmark. |
| df (degrees of freedom) | roughly, how much independent information a test has; set by the sample size and the number of groups. You report it in APA. |
| p-value (*p*) | how often luck alone would give a result at least this big if nothing were going on. Small (below .05) = luck is a poor explanation. |
| CI (confidence interval) | a range of believable values for the true effect, usually 95%. |
| *r* (correlation) | how strongly two numbers move together, from −1 to +1. |
:::











::: {.qproblem}
A principal stops you in the hallway: **"In one minute, describe our students' sleep."** By the end of this chapter, you'll have a one-minute answer, built one sentence per section.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** What does a typical student look like, and how much do students differ from one another?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `sleep_hrs`: hours of sleep on a school night. *Coded:* hours, e.g. 7.5
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)
- `counselor_visits`: visits to the school counselor this year. *Coded:* 0, 1, 2, …

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition | sleep_hrs| help_intent| counselor_visits|
|:----------|:---------|---------:|-----------:|----------------:|
|ID001      |control   |       6.4|           4|                0|
|ID002      |control   |       8.5|           5|                0|
|ID003      |control   |      10.0|          NA|                7|
|ID004      |control   |       8.9|           4|                0|
|ID061      |CRMHL     |       8.8|           5|                4|
|ID062      |CRMHL     |       7.1|           5|                2|
|ID063      |CRMHL     |       6.5|           3|                0|
|ID064      |CRMHL     |       8.2|           7|                2|


:::

::: {.qwords}
**New words on this page**

- **Median:** The middle value once the data are lined up from smallest to largest.
- **Standard deviation (SD):** The typical distance of scores from the mean. Small = scores bunched together; big = spread out.
:::

## Page 1: The mean: the balance point

:::: {.qpage}
::: {.qstep}
Let's start with the summary everyone already knows: the average. Statisticians call it the **mean**, and you've been calculating it since grade school. Take our five quiz scores, 4, 6, 7, 7 and 9, add them up, and divide by how many there are:

(4 + 6 + 7 + 7 + 9) ÷ 5 = 33 ÷ 5 = **6.6**

One way to think about the mean is as a "fair share." If the five students pooled their 33 points and split them evenly, each would get 6.6. That's what makes the mean so useful: a single number stands in for the whole group.
:::

::: {.qformula}
$$\bar{x} = \frac{\sum x}{n}$$

| Symbol | Means | Quiz |
|---|---|---|
| $\bar{x}$ | the mean ("x-bar") | 6.6 |
| $\sum x$ | all the values added up | 4 + 6 + 7 + 7 + 9 = 33 |
| $n$ | how many values | 5 |

**In plain English:** Add everything up, divide by how many there are. That's it. The fancy Σ (sigma) just means "add up all of these."

**Does R calculate this for you?** Yes: `mean(survey$sleep_hrs)`. Add `na.rm = TRUE` if the column has missing values.
:::

::: {.qstep}
There's another way to picture it that will come in handy later. Imagine each score as a weight sitting on a seesaw. The mean is the exact spot where you'd put the pivot to make the seesaw balance, as Figure 2.1 shows. Scores below the mean pull one way, scores above it pull the other, and at the mean the two sides cancel out perfectly.



![The mean as a balance point. Each quiz score is a weight on the seesaw, and the seesaw balances at 6.6.](figures/ch02-o05_p1-1.png)


:::

::: {.qstep}
In R, the mean is one command: `mean()`. For the real data, `mean(survey$sleep_hrs)` tells us our students sleep an average of **7.91 hours** a night. (The `$` means "the sleep column inside the survey data.")
:::



::: {.qback}
First sentence for the principal: on average, our students sleep 7.91 hours a night.
:::

::: {.qnext}
The mean is the balance point, but outliers can tip it. Next: the median, which they can't.
:::
::::

<details class="check"><summary>Find the mean of 2, 4, 9.</summary><div>(2 + 4 + 9) ÷ 3 = 5.</div></details>

## Page 2: The median, and when it wins

::: {.qwords}
**New words on this page**

- **Trimmed mean:** The mean after dropping a small percentage of the smallest and largest scores; resists outliers.
:::

:::: {.qpage}
::: {.qstep}
The mean has a weakness, and it's easiest to see with a second kind of "middle": the **median**. To find it, line the scores up from smallest to largest and pick the one in the middle:

4, 6, **7**, 7, 9

The median is 7. Half the students scored 7 or less, and half scored 7 or more. (If there's an even number of scores, there's no single middle one, so you average the two in the middle.)
:::

::: {.qformula}
$$\text{median position} = \frac{n + 1}{2}$$

| Symbol | Means | Quiz |
|---|---|---|
| $n$ | number of values, sorted low to high | 5 |
| position | which sorted value is the middle one | (5 + 1) ÷ 2 = 3rd → 7 |

**In plain English:** Line everyone up from smallest to biggest, then walk to the middle spot. With 9 people, that's spot (9 + 1) ÷ 2 = 5.

**Does R calculate this for you?** Yes: `median(survey$sleep_hrs)` sorts the scores and finds the middle for you, so you never need the position formula.
:::

::: {.qstep}
So why bother with a second kind of middle? Because the median doesn't care how extreme the extreme scores are. Our counselor-visit data show why that matters. Most students visited the counselor 0 or 1 times this year, but a handful went 15 times or more. Figure 2.2 shows what that does to the two averages.



![Counselor visits for our 600 students. A few students with many visits pull the mean to the right of the median.](figures/ch02-o05_p2-1.png)



:::

::: {.qstep}
Those few frequent visitors drag the mean upward, while the median stays put with the typical student. It's like average income in a coffee shop when a billionaire walks in: the mean suddenly says everyone is rich, while the median barely notices. The practical rule is simple. If your data are lopsided or have a few extreme values, report the median. If they're roughly symmetric, the mean and median will be close anyway, and the mean is fine.
:::

::: {.qnote}
**Also handy:** a **trimmed mean** drops the most extreme values (say 10% each end) before averaging: `mean(x, trim = 0.1)`. The **mode** is the most common value, best for categories ("most students speak English at home").
:::



::: {.qback}
Second sentence: sleep is fairly symmetric, so the mean and the median (7.9 hours) tell the same story.
:::

::: {.qnext}
We've found the middle. Next: how spread out are the numbers?
:::
::::

<details class="check"><summary>Home prices on a street: 200k, 210k, 220k, 230k, 2 million. Mean or median?</summary><div>Median (220k): the mansion drags the mean far above a typical house.</div></details>

## Page 3: Spread: range and IQR

::: {.qwords}
**New words on this page**

- **Percentile:** The value below which a given percentage of scores fall: the 25th percentile has 25% of scores below it.
:::

:::: {.qpage}
::: {.qstep}
Knowing the middle isn't enough. Picture two classes that both average 70 on a test. In one, everybody scored between 65 and 75. In the other, scores ran all the way from 30 to 100. Same mean, completely different classes. So the next thing we need is a measure of **spread**: how far the scores wander from the middle.

The simplest measure is the **range**, the biggest score minus the smallest. It's easy, but it's fragile: one unusual student at either end can stretch it enormously.
:::

::: {.qstep}
A sturdier choice is the **interquartile range**, or **IQR**. Instead of looking at the two most extreme students, it looks at the middle half. Line everyone up, find the score a quarter of the way along (the first quartile, Q~1~) and the score three-quarters of the way along (the third quartile, Q~3~), and subtract. A **box plot** draws exactly this, as you can see in Figure 2.3.



![A box plot of our students' sleep. The box holds the middle half of students; the line inside it is the median.](figures/ch02-o05_p3-1.png)



:::

::: {.qformula}
$$IQR = Q_3 - Q_1$$

| Symbol | Means | Sleep |
|---|---|---|
| $Q_1$ | first quartile: 25% of values are below it | 7.1 |
| $Q_3$ | third quartile: 75% are below it | 8.8 |
| $IQR$ | spread of the middle half | 1.7 hours |

**In plain English:** Take the score three-quarters of the way up the line, subtract the score one-quarter of the way up. What's left is how wide the middle half of the crowd is.

**Does R calculate this for you?** Yes: `IQR(survey$sleep_hrs)`. `quantile(survey$sleep_hrs)` shows Q1 and Q3 themselves.
:::

::: {.qstep}
The box runs from the first quartile to the third, so half of all students sit inside it. The line across the box is the median, the whiskers reach out to the rest of the students, and any dots beyond the whiskers are possible outliers. Because the box only describes the middle half, one extreme student can't stretch it. In R, `IQR(survey$sleep_hrs)` gives the width of the box.
:::



::: {.qback}
Third sentence: the middle half of our students sleep between 7.1 and 8.8 hours.
:::

::: {.qnext}
IQR describes the middle half. Next: the standard deviation, the typical distance from the mean.
:::
::::

<details class="check"><summary>The 25th percentile is 7 and the 75th is 9. What's the IQR?</summary><div>9 − 7 = 2.</div></details>

## Page 4: Standard deviation: the typical distance

::: {.qwords}
**New words on this page**

- **Variance:** The standard deviation squared: another way of measuring spread, used inside many formulas.
:::

:::: {.qpage}
::: {.qstep}
The IQR ignores half the students. The most widely used measure of spread, the **standard deviation**, uses all of them. It answers a simple question: how far is a typical score from the mean? Let's work it out for our five quiz scores, whose mean is 6.6. Figure 2.4 shows each score's distance from the mean.



![Each quiz score's distance from the mean of 6.6. The standard deviation is, roughly, the typical length of these arrows.](figures/ch02-o05_p4-1.png)


:::

::: {.qstep}
Your first instinct might be to just average those distances. Try it, and you'll get exactly zero, every time: the distances below the mean cancel out the ones above it (that's the seesaw again). The fix is to square each distance first, which makes them all positive, and then average the squares. (For reasons explained below, we divide by *n* − 1, one less than the number of scores.) The result is called the **variance**, and for our quiz it comes to 3.30.

The variance has one annoying problem: it's measured in *squared* points, and nobody can picture a squared quiz point. So we undo the squaring by taking the square root. That gives the **standard deviation** (SD): **1.82** points. In plain words, a typical score sits about 1.8 points away from the mean, in either direction.
:::

::: {.qformula}
$$s^2 = \frac{\sum (x - \bar{x})^2}{n - 1}$$

$$s = \sqrt{s^2}$$

| Symbol | Means | Quiz |
|---|---|---|
| $x - \bar{x}$ | each value's distance from the mean | −2.6, −0.6, 0.4, 0.4, 2.4 |
| $(x - \bar{x})^2$ | squared, so negatives don't cancel | 6.76 + 0.36 + 0.16 + 0.16 + 5.76 = 13.2 |
| $n - 1$ | one less than the number of values | 4 |
| $s^2$ | the variance | 13.2 ÷ 4 = 3.3 |
| $s$ | the standard deviation, back in the original units | √3.3 = 1.82 |

**In plain English:** For each person: how far from average are you? Square it (so minuses don't cancel pluses), add them all up, and divide by one less than the number of people. That's the variance; take its square root and you've got the SD.

**Does R calculate this for you?** Yes: `var(x)` gives the variance and `sd(x)` the standard deviation, both already dividing by *n* − 1.
:::

::: {.qstep}
For the real data, `sd(survey$sleep_hrs)` gives **1.19** hours: a typical student sleeps about 1.2 hours more or less than the average. And here's why the standard deviation is so popular. When data are roughly bell-shaped, about two-thirds of people fall within one SD of the mean, and about 95% fall within two. So with just two numbers, the mean and the SD, you can picture the whole group.
:::

::: {.qnote}
**Why divide by n − 1?** A sample's scores sit a little closer to their own mean than to the true mean of the whole population, so they make the spread look slightly too small. Dividing by one less than *n* nudges the answer back up to correct for that.
:::



::: {.qback}
Fourth sentence: a typical student sleeps within about 1.2 hours of that average.
:::

::: {.qnext}
Center and spread aren't the whole story. Next: the shape of the data.
:::
::::

<details class="check"><summary>A class's mean is 70 with SD 5. Roughly what range holds the middle two-thirds?</summary><div>65 to 75 (within 1 SD of the mean).</div></details>

::: {.qtip}
**Tip:** `summary(data)` gives you the minimum, quartiles, median, mean and maximum of every column in one go. Run it first on any new dataset.
:::

## Page 5: Shape: skew and kurtosis

::: {.qwords}
**New words on this page**

- **Normal distribution:** The symmetric bell-shaped pattern where most values sit near the middle and fewer sit far out.
- **Skew:** Lopsidedness: a long tail of values stretching out on one side.
:::

:::: {.qpage}
::: {.qstep}
The middle and the spread still don't tell the whole story. Two sets of scores can have the same mean and the same SD and still look completely different, because they have different **shapes**. The most important feature of shape is **skew**: whether the data are lopsided, with a long tail stretching out on one side.

Counselor visits are **right-skewed**: most students are bunched up near zero, with a long tail of a few students who visited many times. Scores on an easy quiz tend to be **left-skewed**: most students near the top, with a tail of low scores trailing off to the left. Figure 2.5 shows both kinds next to a symmetric shape. When you spot skew, that's your cue to report the median instead of the mean.



![Three shapes of data: left-skewed, symmetric and right-skewed.](figures/ch02-o05_p5-1.png)



:::

::: {.qstep}
A second, less famous feature of shape is **kurtosis**, which describes how "heavy" the tails are compared with a bell curve. High kurtosis means extreme values turn up more often than a bell curve would predict, which is a useful warning that outliers may be common. You'll rarely report it, but it's good to know what the word means when R prints it.
:::



::: {.qback}
Fifth sentence: sleep isn't noticeably lopsided, but counselor visits have a long right tail.
:::

::: {.qnext}
That's a lot of numbers. Next: get them all in one line.
:::
::::

<details class="check"><summary>Most students get 0 or 1 detentions, a few get many. What's the skew?</summary><div>Right (positive) skew: the long tail is on the high side.</div></details>

## Page 6: One-line summaries

::: {.qwords}
**New words on this page**

- **Slope:** How much the predicted outcome changes when the predictor goes up by 1.
- **Coefficient:** A number in a model that tells how much one predictor changes the prediction (b).
- **Standard error (SE):** How much an estimate would wobble from sample to sample: its typical error.
- **p-value:** How often luck alone would give a result this big if nothing were going on. Small (below .05) = luck is a poor explanation.
- **Alpha (α):** The cut-off for the p-value, usually .05: the false-alarm rate you agree to accept.
- **Effect size:** How big a difference or relationship is, in a form you can compare across studies (like Cohen's d).
- **Degrees of freedom (df):** Roughly, how much independent information a test has, set by the sample size and number of groups.
- **F:** The number ANOVA produces: spread between groups ÷ spread within groups. Near 1 = no difference.
- **Eta squared (η²):** An effect size: the share of all the spread that the groups explain.
- **Chi-square (χ²):** A test for counts in categories: how far the counts you saw are from the counts you'd expect by chance.
- **Odds ratio (OR):** What the odds get multiplied by: above 1 = more likely, below 1 = less likely.
- **Spearman's correlation:** A correlation computed on ranks, so it handles skewed data, outliers and curved (but steady) relationships.
- **β (beta):** Means two different things. In regression: a standardized coefficient (a slope in SD units). In hypothesis testing: the chance of a Type II error (missing a real effect).
:::

:::: {.qpage}
::: {.qstep}
By now you've met a lot of numbers, and calculating them one at a time would get tedious. Fortunately, the `describe()` function from the **psych** package does them all at once, for as many variables as you like:



```{.r}
survey |> select(sleep_hrs, stigma_post) |> psych::describe() |> select(n, mean, sd, median, min, max, skew)
```



```{.output}
              n mean   sd median min max skew
sleep_hrs   600 7.91 1.19   7.90 4.5  12 0.18
stigma_post 564 2.65 0.72   2.75 1.0   5 0.04
```


:::

::: {.qstep}
Each row is one variable, and you can read it from left to right. The **n** column tells you how many students answered, and it's worth checking first: stigma has fewer than 600 because some students skipped those questions. Next come the middle (**mean** and **median**), then the spread (**sd**, **min** and **max**), and finally the shape (**skew**). Everything from this chapter, in one table.
:::



::: {.qback}
Putting it all together, here's your one-minute answer for the principal: "Our students sleep about 7.9 hours a night on average, and most are within about 1.2 hours of that. The middle half sleep between 7.1 and 8.8 hours, and there's no big lopsidedness in the data."
:::

::: {.qnext}
Last page. Next: putting it all together.
:::
::::

<details class="check"><summary>describe() shows n = 535 for one variable in a 600-student survey. What does that tell you?</summary><div>65 students are missing that variable: check why before analyzing.</div></details>

## Do it in R



```{.r}
mean(survey$sleep_hrs); median(survey$sleep_hrs)
```



```{.output}
[1] 7.913833
```



```{.output}
[1] 7.9
```



```{.r}
sd(survey$sleep_hrs); IQR(survey$sleep_hrs)
```



```{.output}
[1] 1.185271
```



```{.output}
[1] 1.7
```



```{.r}
cor(survey$stigma_post, survey$help_intent, use = "complete.obs")
```



```{.output}
[1] -0.4377007
```



::: {.box .code}
Here's what each part does:

- `mean()`, `median()`, `sd()` and `IQR()` give the center and spread of one variable. A semicolon `;` puts two commands on one line.
- `cor(x, y, use = "complete.obs")` gives the correlation using students who answered both questions.
- Add `na.rm = TRUE` to `mean()`, `sd()` and friends when a variable has missing values.

:::

## Reading the output and writing it in APA 7

Every analysis ends with two jobs: **reading** what R printed, and **writing** it up so a reader can check it. Psychology and education journals use **APA Style**, the rules in the *Publication Manual of the American Psychological Association*, 7th edition (APA, 2020). This section covers the rules for numbers, then walks through descriptive output line by line. Each later chapter ends with a section like this one for its own analyses.



::: {.box .analogy}
APA Style is like the rules of the road. Everyone drives on the same side and reads the same signs, so a reader from any university can pick up your paper and know exactly where to look for the mean, the test and the effect size.

**Remember:** APA 7 is a shared format so readers can find and check your numbers fast.
:::

### The APA 7 number rules you'll use most

| Rule | Right | Wrong |
|---|---|---|
| Statistical symbols are *italic* | *M*, *SD*, *n*, *N*, *t*, *F*, *p*, *r*, *d*, *b*, *SE* | M, SD, p |
| Greek letters are **not** italic | χ², η², β, α | *χ*², *η*² |
| Put a space on both sides of =, < and > | *M* = 4.76 | *M*=4.76 |
| Use a zero before the decimal **only** if the value can be bigger than 1 | *M* = 0.45, *d* = 0.47 | *M* = .45 |
| No zero before the decimal if the value **can't** go above 1 | *r* = .32, *p* = .041, α = .82 | *r* = 0.32, *p* = 0.041 |
| Round most statistics to 2 decimals | *t*(533) = 5.45 | *t*(533) = 5.4521 |
| Give exact *p* values to 2 or 3 decimals | *p* = .034 | *p* < .05 (when you know it) |
| Very small *p* values | *p* < .001 | *p* = .000 or *p* = 2.2e-16 |
| Degrees of freedom go in parentheses | *t*(45), *F*(3, 87) | *t* = 2.1 (45 *df*) |
| Confidence intervals go in square brackets | 95% CI [0.38, 0.81] | 95% CI (0.38, 0.81) |
| *N* for the whole sample, *n* for a subgroup | *N* = 600, *n* = 283 | |
| Don't repeat the same numbers in a table and in the text | Point to the table | Copy every number twice |

Two finer points. APA's guide suggests **one** decimal for means and SDs of whole-number survey items (rated 1, 2, 3…) and **two** decimals for most other statistics (APA, 2022). Many papers use two decimals for scale scores that average several items, like ours; whichever you choose, be consistent. And write the **word** in a sentence without a number ("the means were higher") but the **symbol** next to a number ("*M* = 4.76").

::: {.box .remember}
The leading-zero test: **can this statistic ever be bigger than 1?** Means, SDs, *t*, *F* and *d* can, so they keep the zero (0.47). Correlations, proportions, *p* values and α can't, so they drop it (.47).
:::

### Reading `describe()` output

Here's the output you'll see most often for descriptive statistics:



```{.r}
survey |> select(sleep_hrs, stigma_post, help_intent, family_support) |> psych::describe()
```



```{.output}
               vars   n mean   sd median trimmed  mad min
sleep_hrs         1 600 7.91 1.19   7.90    7.89 1.19 4.5
stigma_post       2 564 2.65 0.72   2.75    2.65 0.74 1.0
help_intent       3 535 4.76 1.29   5.00    4.76 1.48 1.0
family_support    4 600 3.53 0.71   3.50    3.54 0.74 1.3
               max range  skew kurtosis   se
sleep_hrs       12   7.5  0.18    -0.13 0.05
stigma_post      5   4.0  0.04    -0.36 0.03
help_intent      7   6.0 -0.12    -0.41 0.06
family_support   5   3.7 -0.09    -0.36 0.03
```



What each column means, and whether it usually goes in a paper:

| Column | What it means | In an APA write-up? |
|---|---|---|
| `vars` | Just a row number | No |
| `n` | How many students had a value (missing values are left out) | Yes: report *n* when it differs from the full sample |
| `mean` | The average | Yes: *M* |
| `sd` | Standard deviation | Yes: *SD* |
| `median`, `trimmed`, `mad` | Middle value, trimmed mean, median absolute deviation | Only for skewed data (then report *Mdn*) |
| `min`, `max`, `range` | Smallest, largest, and the gap between them | Often, as the observed range |
| `skew`, `kurtosis` | Shape: lopsidedness and tail heaviness | When you need to show the data are roughly normal |
| `se` | Standard error of the mean (*SD* ÷ √*n*) | Sometimes, or as a 95% CI instead |

Notice the `n` column: `help_intent` has only 535 values, not 600, because some students skipped those items. Always check `n` before you write anything.

### Writing descriptives in a sentence

::: {.box .apa}
On a school night, students slept an average of 7.91 hours (*SD* = 1.19, range = 4.5–12.0). Willingness to seek help (rated 1–7) averaged *M* = 4.76 (*SD* = 1.29, *n* = 535).
:::

Notice the parts: the plain-language meaning comes first, the numbers follow in parentheses, the scale is named so readers know what "4.76" means, and *n* is given because it differs from the full sample. A range is written with an **en dash** (4.5–12.0), not a hyphen.

### Reading `cor.test()` output



```{.r}
cor.test(survey$stigma_post, survey$help_intent)
```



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





| What R prints | What it means | How it appears in APA |
|---|---|---|
| `t = -11.239, df = 533` | The test of whether *r* differs from 0; df = *n* − 2 | The df goes in parentheses: *r*(533) |
| `p-value < 2.2e-16` | R's way of saying "smaller than the smallest number it shows" | *p* < .001 |
| `95 percent confidence interval: -0.50 -0.37` | Plausible range for the true correlation | 95% CI [−.50, −.37] |
| `cor -0.4377` | The correlation itself | *r* = −.44 (no leading zero) |

::: {.box .apa}
Students who reported more stigma were less willing to seek help, *r*(533) = −.44, 95% CI [−.50, −.37], *p* < .001.
:::

::: {.box .mistake}
`2.2e-16` is **scientific notation**: 2.2 × 10⁻¹⁶, a decimal point followed by fifteen zeros. It is **not** 2.2. Any *p* value printed with `e-` is far below .001, so write *p* < .001.
:::

### An APA 7 descriptives table

When you have several variables, put the descriptives and correlations in a table instead of a long sentence. An APA table has a **bold** number, an *italic* title in title case, and a note that explains abbreviations and asterisks (APA, n.d.).

**Table 1**

*Descriptive Statistics and Correlations for Study Variables*

| Variable | *n* | *M* | *SD* | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|---|---|
| 1. Sleep (hours) | 600 | 7.91 | 1.19 | — |  |  |  |
| 2. Stigma | 564 | 2.65 | 0.72 | −.03 | — |  |  |
| 3. Willingness to seek help | 535 | 4.76 | 1.29 | −.04 | −.44*** | — |  |
| 4. Family support | 600 | 3.53 | 0.71 | .06 | −.17*** | .12** | — |

*Note.* Correlations use all students with both values (pairwise deletion). Stigma and family support were rated 1–5; willingness to seek help was rated 1–7.
\* *p* < .05. \*\* *p* < .01. \*\*\* *p* < .001.


Read the table the way a reviewer would: first the *n* column (any missing data?), then *M* and *SD* (do the values make sense for the scale?), then the correlations below the diagonal.

::: {.box .papers}
Published papers don't always follow APA to the letter, because each journal has its own style. Comparing them with APA 7 is good practice:

- A school study in an environmental health journal reported internal consistency as "α = 0.77" (Doan et al., 2020). Because α can't exceed 1, APA 7 would write α = .77.
- The same study reported an odds ratio as "aOR = 1.76, 95% CI = 1.65, 1.87." APA 7 puts the limits in brackets: aOR = 1.76, 95% CI [1.65, 1.87].
- A meta-analysis of school mental-health literacy programs wrote "*d* = 0.48, 95% CI = (0.34, 0.62)" (Freţian et al., 2021). The *d* follows APA (it can exceed 1, so it keeps the zero), but APA would use brackets: 95% CI [0.34, 0.62].

When you write for an APA journal, follow APA 7, even if the papers you're reading don't.
:::

### What the numbers mean in plain words

::: {.box .analogy}
A correlation is a **compass**, not a ruler. It tells you which way two variables point together (the sign) and how consistently (the size), but it has no units, so it can't tell you "how many points per point." That's the regression slope's job (Chapter 7).

**Remember:** *r* gives direction and strength; it doesn't give "per 1-point" amounts.
:::

::: {.box .meaning}
Here's each number from the correlation output, decoded:

| Number | Plain-English meaning |
|---|---|
| *r* = −.44 | Students with **higher** stigma **tended** to report **lower** willingness to seek help, and vice versa. "Tended" matters: plenty of individual students don't fit the pattern. |
| The minus sign | Opposite directions: as one goes up, the other tends to go down. A plus sign would mean both tend to rise together. |
| Size .44 | Moderate by the usual rough labels (about .1 small, .3 medium, .5 large). |
| *r*² = .19 | Stigma and willingness share about 19% of their variation; the other 81% is unrelated to stigma. |
| 95% CI [−.50, −.37] | The true correlation is plausibly anywhere in this range. All of it is negative, so the direction is clear. |
| *M* = 4.76, *SD* = 1.29 (willingness) | A typical student scored around 4.76 on the 1–7 scale. If scores are roughly bell-shaped, about two-thirds of students fall within 1.29 points of that (Chapter 3's 68% rule). |
:::

::: {.box .mistake}
Don't write "a 1-point increase in stigma lowers willingness by .44." *r* isn't measured in points, and a correlation doesn't show that one variable causes the other.
:::

::: {.box .readmore}
[Schober et al. (2018)](https://doi.org/10.1213/ANE.0000000000002864) is a short, free tutorial on reading correlation output. It explains:

- why *r* has no units and runs from −1 to +1;
- when to use Spearman instead of Pearson (ordinal data or outliers);
- one set of labels for strength, from negligible to very strong.

**Use it to read:** the `cor` line of `cor.test()` and the correlation table.
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

American Psychological Association. (2022). *APA Style numbers and statistics guide*. https://apastyle.apa.org/instructional-aids/numbers-statistics-guide.pdf

American Psychological Association. (n.d.). *Sample tables*. APA Style. https://apastyle.apa.org/style-grammar-guidelines/tables-figures/sample-tables

Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist, 73*(1), 3–25. https://doi.org/10.1037/amp0000191

Doan, N., Patte, K. A., Ferro, M. A., & Leatherdale, S. T. (2020). Reluctancy towards help-seeking for mental health concerns at secondary school among students in the COMPASS study. *International Journal of Environmental Research and Public Health, 17*(19), Article 7128. https://doi.org/10.3390/ijerph17197128

Freţian, A. M., Graf, P., Kirchhoff, S., Glinphratum, G., Bollweg, T. M., Sauzet, O., & Bauer, U. (2021). The long-term effectiveness of interventions addressing mental health literacy and stigma of mental illness in children and adolescents: Systematic review and meta-analysis. *International Journal of Public Health, 66*, Article 1604072. https://doi.org/10.3389/ijph.2021.1604072

Schober, P., Boer, C., & Schwarte, L. A. (2018). Correlation coefficients: Appropriate use and interpretation. *Anesthesia & Analgesia, 126*(5), 1763–1768. https://doi.org/10.1213/ANE.0000000000002864

## Page 7: A worked example by hand: seven students' sleep



:::: {.qpage}
::: {.qstep}
::: {.qstudy}
**How much do these seven students sleep?**

The first seven students in our survey slept: 6.4, 8.5, 10, 8.9, 9.2, 10.1, 7.5 hours.
:::

**Mean:** add them up and divide by 7: 6.4 + 8.5 + 10 + 8.9 + 9.2 + 10.1 + 7.5 = 60.6; 60.6 ÷ 7 = **8.657** hours.

**Median:** sort them: 6.4, 7.5, 8.5, 8.9, 9.2, 10, 10.1. With 7 values, the middle one is the 4th: **8.9** hours.

**Range:** largest − smallest = 10.1 − 6.4 = **3.7** hours.
:::

::: {.qstep}
**Standard deviation, step by step.** Find each student's distance from the mean, square it, add the squares, divide by n − 1, and take the square root:

| Student | X | X − X̄ | (X − X̄)² |
|---|---|---|---|
| 1 | 6.4 | −2.257 | 5.095 |
| 2 | 8.5 | −0.157 | 0.025 |
| 3 | 10 | 1.343 | 1.803 |
| 4 | 8.9 | 0.243 | 0.059 |
| 5 | 9.2 | 0.543 | 0.295 |
| 6 | 10.1 | 1.443 | 2.082 |
| 7 | 7.5 | −1.157 | 1.339 |
| **Sum** | 60.6 | 0 | **10.697** |

$$\hat{s}^2 = \frac{\sum(X - \bar{X})^2}{n - 1} = \frac{10.697}{6} = 1.783, \qquad \hat{s} = \sqrt{1.783} = 1.335$$

The distances always add up to 0 (that's what makes the mean the balance point), which is why we square them first.

**Check in R:**



```{.r}
survey |>
  slice(1:7) |>                       # the first 7 students
  summarise(mean = mean(sleep_hrs), median = median(sleep_hrs),
            range = max(sleep_hrs) - min(sleep_hrs), sd = sd(sleep_hrs))
```



```{.output}
      mean median range       sd
1 8.657143    8.9   3.7 1.335237
```



So these students sleep about 8.7 hours on average, and a typical student is about 1.3 hours away from that average.
:::

::: {.qnote}
**Analogy:** the standard deviation is like the typical distance of houses from the town center. Some are close, some far; the SD is a fair "typical" distance.
:::
::::

## Page 8: Practice problems



**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. The \_\_\_\_\_ is the balance point of the data; the \_\_\_\_\_ is the middle value.</summary><div>mean; median</div></details>

<details class="check"><summary>b. When data are strongly skewed, the \_\_\_\_\_ is usually the better "typical value."</summary><div>median</div></details>

<details class="check"><summary>c. The IQR is the distance between the \_\_\_\_\_ and \_\_\_\_\_ percentiles.</summary><div>25th; 75th</div></details>

<details class="check"><summary>d. The standard deviation is the square root of the \_\_\_\_\_.</summary><div>variance</div></details>

<details class="check"><summary>e. A long tail to the right is \_\_\_\_\_ skew.</summary><div>positive</div></details>

<details class="check"><summary>f. In the SD formula, we divide by n − 1 instead of n because \_\_\_\_\_.</summary><div>it gives an unbiased estimate of the population variance</div></details>

**2. By hand.** Five students made 0, 1, 0, 4 and 10 counselor visits. Find the mean, median and SD. Which "typical value" would you report?

<details class="check"><summary>Answer</summary><div>Mean = 15 ÷ 5 = 3.0. Sorted: 0, 0, 1, 4, 10, so the median is 1. Distances from 3: −3, −2, −3, 1, 7; squares 9, 4, 9, 1, 49, sum 72; variance = 72 ÷ 4 = 18; SD = √18 = 4.24. The one student with 10 visits pulls the mean up, so the **median (1)** better describes a typical student.</div></details>

**3. With all students.** Describe counselor visits (`counselor_visits`) for all 600 students: mean, median, SD, IQR and shape.

<details class="check"><summary>Answer</summary><div>

Mean = 1.37, median = 0, SD = 2.44, IQR = 2.00. Many students made no visits and a few made many, so the data are strongly **positively skewed**: the mean is above the median and the SD is larger than the mean. Report the median and IQR (`median(survey$counselor_visits)`, `IQR(survey$counselor_visits)`).

</div></details>

**4. Compare groups.** Give the mean and SD of `help_intent` for each condition, and say which group's scores are more spread out.

<details class="check"><summary>Answer</summary><div>



`survey |> group_by(condition) |> summarise(mean = mean(help_intent, na.rm = TRUE), sd = sd(help_intent, na.rm = TRUE))`: control *M* = 5.06, *SD* = 1.23; CRMHL *M* = 4.47, *SD* = 1.29. The CRMHL group is slightly more spread out, but the SDs are similar.

</div></details>

::: {.qwrong}
**What could go wrong?** **Letting the mean speak alone.** For counselor visits, the mean makes it sound like everyone pops in now and then. The median is 0: most students never go. Always look at the shape, and give every average a sidekick (a measure of spread).
:::

## Summary

- **Descriptive statistics** summarize the data you have.
- **Central tendency** (what's typical): the **mean** (balance point, uses every value), the **median** (middle value, resists outliers), the **trimmed mean** (a compromise) and the **mode** (most common, works for categories).
- **Variability** (how spread out): the **range**, the **IQR** (middle half), the **mean absolute deviation**, the **variance** (average squared deviation, divide by $N - 1$), the **standard deviation** (square root of the variance, in the original units) and the **MAD** (robust).
- Pair the **mean with the SD** for hump-shaped data and the **median with the IQR** for skewed data.
- **Skew** describes lopsidedness (the tail points to the skew); **kurtosis** describes heavy tails.
- `summary()`, `describe()` and `describeBy()` summarize everything at once.
- **z-scores** tell you how many SDs a value is from the mean, so you can compare different scales.
- **Correlation** ($r$, from −1 to +1) measures the direction and strength of a straight-line relationship. Always plot first, and remember that correlation is not causation.
- Missing values (`NA`) need a decision: `na.rm = TRUE` or `use = "complete.obs"`, and a note on how many were missing.

::: {.qnext}
**Next chapter:** Chapter 3 shows how to place a score inside its distribution with z-scores and the normal curve.

[Go to Chapter 3 →](03-standard-scores-normal.html)
:::
