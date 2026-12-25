
Your friend asks, "How did the class do on the quiz?" You could read out all 28 scores, but they'd stop listening by the fourth. They want a short answer: "Most people got around 7 out of 10; a few struggled." That short answer is **descriptive statistics**: a handful of numbers and pictures that summarize a pile of data. This chapter covers the essentials in nine illustrated pages.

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
A principal asks: **"In one minute, describe our students' sleep, and tell me whether stigma and willingness to seek help are connected."** Each page adds one line to that one-minute summary.
:::

## Page 1: The mean: the balance point

::: {.qwords}
**New words on this page**

- **Mean:** The average: add the values and divide by how many there are.
:::

:::: {.qpage}
::: {.qstep}
Five quiz scores: 4, 6, 7, 7, 9. Add them up and divide by how many: (4 + 6 + 7 + 7 + 9) ÷ 5 = **6.6**. That's the **mean**.

- **What this means:** if every student had scored the same, they'd each have 6.6.
- **Why it helps:** one number stands in for the whole group.
:::

::: {.qformula}
$$\bar{x} = \frac{\sum x}{n}$$

| Symbol | Means | Quiz |
|---|---|---|
| $\bar{x}$ | the mean ("x-bar") | 6.6 |
| $\sum x$ | all the values added up | 4 + 6 + 7 + 7 + 9 = 33 |
| $n$ | how many values | 5 |

**In plain English:** Add everything up, divide by how many there are. That's it. The fancy Σ (sigma) just means "add up all of these."
:::

::: {.qstep}
Picture each score as a weight on a seesaw. The mean is where the seesaw **balances**:



![](figures/ch02-o05_p1-1.png)


:::

::: {.qstep}
In R: `mean(quiz)`. Our students averaged **7.91 hours** of sleep: `mean(survey$sleep_hrs)`.
:::



::: {.qback}
Line 1: on average, students sleep 7.91 hours.
:::

::: {.qnext}
The mean is the balance point, but outliers can tip it. Next: the median, which they can't.
:::
::::

<details class="check"><summary>Find the mean of 2, 4, 9.</summary><div>(2 + 4 + 9) ÷ 3 = 5.</div></details>

## Page 2: The median, and when it wins

::: {.qwords}
**New words on this page**

- **Skew:** Lopsidedness: a long tail of values stretching out on one side.
- **Trimmed mean:** The mean after dropping a small percentage of the smallest and largest scores; resists outliers.
:::

:::: {.qpage}
::: {.qstep}
Line the scores up and take the **middle** one: 4, 6, **7**, 7, 9. The **median** is 7. (With an even count, average the two middle ones.)

- **What this means:** half the students scored 7 or less, and half scored 7 or more.
- **Why it helps:** a few extreme scores can't pull it around.
:::

::: {.qformula}
$$\text{median position} = \frac{n + 1}{2}$$

| Symbol | Means | Quiz |
|---|---|---|
| $n$ | number of values, sorted low to high | 5 |
| position | which sorted value is the middle one | (5 + 1) ÷ 2 = 3rd → 7 |

**In plain English:** Line everyone up from smallest to biggest, then walk to the middle spot. With 9 people, that's spot (9 + 1) ÷ 2 = 5.
:::

::: {.qstep}
Counselor visits show why that matters: most students had 0 or 1 visits, but a few had 15 or more.



![](figures/ch02-o05_p2-1.png)



:::

::: {.qstep}
- **What this means:** the few students with many visits drag the mean up, but the median stays with the typical student. Think of average income in a room when a billionaire walks in: the mean jumps, the median barely moves.
- **The rule:** skewed data or outliers → report the **median**. Roughly symmetric data → the mean is fine (the two will be close).
:::

::: {.qnote}
**Also handy:** a **trimmed mean** drops the most extreme values (say 10% each end) before averaging: `mean(x, trim = 0.1)`. The **mode** is the most common value, best for categories ("most students speak English at home").
:::



::: {.qback}
Line 2: sleep is roughly symmetric, so mean and median (7.9) agree. For counselor visits, which are very skewed, we'd report the median instead.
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
Two classes can have the same mean but be spread out very differently. The simplest measure of spread is the **range**: biggest minus smallest.

- **The problem:** one unusual student can wreck it.
:::

::: {.qstep}
The **interquartile range (IQR)** fixes that by looking only at the **middle half** of students. A **box plot** draws it as the box:



![](figures/ch02-o05_p3-1.png)



:::

::: {.qformula}
$$IQR = Q_3 - Q_1$$

| Symbol | Means | Sleep |
|---|---|---|
| $Q_1$ | first quartile: 25% of values are below it | 7.1 |
| $Q_3$ | third quartile: 75% are below it | 8.8 |
| $IQR$ | spread of the middle half | 1.7 hours |

**In plain English:** Take the score three-quarters of the way up the line, subtract the score one-quarter of the way up. What's left is how wide the middle half of the crowd is.
:::

::: {.qstep}
- **What this means:** the box runs from the 25th to the 75th percentile, so half of all students sit inside it. The line in the box is the median; the whiskers reach the rest, and dots beyond them are possible outliers.
- **Why it helps:** one extreme student can't stretch the box. In R: `IQR(survey$sleep_hrs)`.
:::



::: {.qback}
Line 3: the middle half of students sleep between 7.1 and 8.8 hours.
:::

::: {.qnext}
IQR describes the middle half. Next: the standard deviation, the typical distance from the mean.
:::
::::

<details class="check"><summary>The 25th percentile is 7 and the 75th is 9. What's the IQR?</summary><div>9 − 7 = 2.</div></details>

::: {.qtip}
**Tip:** `summary(data)` gives you the minimum, quartiles, median, mean and maximum of every column in one go. Run it first on any new dataset.
:::

## Page 4: Standard deviation: the typical distance

::: {.qwords}
**New words on this page**

- **Standard deviation (SD):** The typical distance of scores from the mean. Small = scores bunched together; big = spread out.
- **Variance:** The standard deviation squared: another way of measuring spread, used inside many formulas.
:::

:::: {.qpage}
::: {.qstep}
How far is each score from the mean, **typically**? For 4, 6, 7, 7, 9 (mean 6.6):



![](figures/ch02-o05_p4-1.png)


:::

::: {.qstep}
Square each distance (so negatives don't cancel out) and average them, dividing by *n* − 1. That's the **variance**: 3.30.

- **The problem:** it's in *squared* points, a unit nobody can picture.

So take the square root to get back to points. That's the **standard deviation**, SD = **1.82** points.

- **What this means:** a typical score is about 1.8 points away from the mean.
- **Why it helps:** it's in the same units as the scores.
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
:::

::: {.qstep}
In R: `sd(survey$sleep_hrs)` = **1.19** hours.

- **What this means:** a typical student sleeps about 1.2 hours more or less than the average.
- **Why it helps:** for roughly bell-shaped data, about **two-thirds** of students fall within 1 SD of the mean and **95%** within 2 SDs. Two numbers (mean and SD) let you picture the whole group.
:::

::: {.qnote}
**Why n − 1?** A sample's scores sit a bit closer to their own mean than to the true population mean, so dividing by one less corrects that.
:::



::: {.qback}
Line 4: a typical student is about 1.2 hours from the average (SD = standard deviation).
:::

::: {.qnext}
Center and spread aren't the whole story. Next: the shape of the data.
:::
::::

<details class="check"><summary>A class's mean is 70 with SD 5. Roughly what range holds the middle two-thirds?</summary><div>65 to 75 (within 1 SD of the mean).</div></details>

## Page 5: Shape: skew and kurtosis

::: {.qwords}
**New words on this page**

- **Normal distribution:** The symmetric bell-shaped pattern where most values sit near the middle and fewer sit far out.
:::

:::: {.qpage}
::: {.qstep}
**Skew** tells you which side has the long **tail**.

- **What this means:** counselor visits are **right-skewed**: most students are near 0, with a long tail of a few students with many visits. Scores on an easy quiz are often **left-skewed**: most near the top, with a tail of low scores.
- **Why it matters:** skew is your signal to report the median instead of the mean.



![](figures/ch02-o05_p5-1.png)



:::

::: {.qstep}
**Kurtosis** describes how heavy the tails are compared with a bell curve.

- **What this means:** high kurtosis = more extreme values than a bell curve would have.
- **Why it helps:** it warns you that outliers may be common. Both skew and kurtosis come from `psych::describe()`.
:::



::: {.qback}
Line 5: sleep has no big skew; visits have a long right tail.
:::

::: {.qnext}
That's a lot of numbers. Next: get them all in one line.
:::
::::

<details class="check"><summary>Most students get 0 or 1 detentions, a few get many. What's the skew?</summary><div>Right (positive) skew: the long tail is on the high side.</div></details>

## Page 6: One-line summaries

:::: {.qpage}
::: {.qstep}
`psych::describe()` gives everything at once for several variables:



```{.r}
psych::describe(survey[, c("sleep_hrs", "stigma_post")])[, c("n", "mean", "sd", "median", "min", "max", "skew")]
```



```{.output}
              n mean   sd median min max skew
sleep_hrs   600 7.91 1.19   7.90 4.5  12 0.18
stigma_post 564 2.65 0.72   2.75 1.0   5 0.04
```


:::

::: {.qstep}
Read each row from left to right:

- **n:** how many students answered. Check it first: stigma has fewer than 600 because some students skipped it.
- **mean** and **median:** the middle.
- **sd**, **min**, **max:** the spread.
- **skew:** the shape.
- **Why it helps:** one table summarizes every variable at once.
:::



::: {.qback}
`psych::describe()` checks all those numbers at once, including how many students answered.
:::

::: {.qnext}
Last page. Next: putting it all together.
:::
::::

<details class="check"><summary>describe() shows n = 535 for one variable in a 600-student survey. What does that tell you?</summary><div>65 students are missing that variable: check why before analyzing.</div></details>

::: {.qwrong}
**What could go wrong?** **Letting the mean speak alone.** For counselor visits, the mean makes it sound like everyone pops in now and then. The median is 0: most students never go. Always look at the shape, and give every average a sidekick (a measure of spread).
:::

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
psych::describe(survey[, c("sleep_hrs", "stigma_post", "help_intent", "family_support")])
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
A correlation is a **compass**, not a ruler. It tells you which way two variables point together (the sign) and how consistently (the size), but it has no units, so it can't tell you "how many points per point." That's the regression slope's job (Chapter 6).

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
