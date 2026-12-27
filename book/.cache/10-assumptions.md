
Every test in the rest of this book makes a few promises about your data: that scores are roughly bell-shaped, that groups are equally spread out, that students don't influence each other. These promises are called **assumptions**. This chapter shows how to check them, how to report the checks, and what to do when one breaks.

::: {.qnote}
**The whole chapter in one breath:** check assumptions mostly with **pictures** (histograms, Q-Q plots, box plots) and **sizes** (skew, variance ratios), not just with p-values. When an assumption fails, fix the data only if it's wrong, then reach for a sturdier tool: Welch's tests, rank tests, the bootstrap or a transformation.
:::

::: {.qprev}
Chapter 10 explained p-values and confidence intervals. Before using them in real tests (Chapters 12–24 and beyond), we check that the tests' assumptions hold.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| assumption | a condition a test needs for its p-values and intervals to be trustworthy. |
| parametric test | a test built on the normal distribution (t-tests, ANOVA, regression). |
| normality | values (or residuals) piling up in a rough bell shape. |
| homogeneity of variance | groups having about the same spread. Its opposite is **heteroscedasticity**. |
| independence | no student's score affects another's. |
| outlier | a value far away from the rest. |
| Shapiro–Wilk test | a test of whether data look normal. |
| Levene's test | a test of whether groups have equal spreads. |
| transformation | applying the same math (like a log) to every value to change the shape. |
:::

::: {.qproblem}
**Can we trust a t-test on counselor visits?** By the end of the chapter we'll have checked every assumption for visits and for willingness, and chosen what to do about the problems.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** Before we trust a test, are our variables shaped the way the tests expect?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `sleep_hrs`: hours of sleep on a school night. *Coded:* hours, e.g. 7.5
- `counselor_visits`: visits to the school counselor this year. *Coded:* 0, 1, 2, …
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition | sleep_hrs| counselor_visits| help_intent|
|:----------|:---------|---------:|----------------:|-----------:|
|ID001      |control   |       6.4|                0|           4|
|ID002      |control   |       8.5|                0|           5|
|ID003      |control   |      10.0|                7|          NA|
|ID004      |control   |       8.9|                0|           4|
|ID061      |CRMHL     |       8.8|                4|           5|
|ID062      |CRMHL     |       7.1|                2|           5|
|ID063      |CRMHL     |       6.5|                0|           3|
|ID064      |CRMHL     |       8.2|                2|           7|


:::

## Page 1: What are assumptions?

:::: {.qpage}
::: {.qstep}
An **assumption** is a condition a test needs in order to give you the right answer. A t-test's p-value is worked out from a formula, and the formula only works if certain things are true about the data. This matters because if an assumption is badly broken, the p-value and confidence interval can be wrong, even though R prints them just the same.

:::

::: {.qstep}
Think of a recipe that says "bake at 180°C." It **assumes** your oven's thermostat is accurate. If the oven actually runs at 230°C, following the recipe perfectly still burns the cake. The test (the recipe) can be done perfectly and still mislead you if its assumptions (the oven) are off. This helps because checking assumptions is checking the oven before you bake.

:::

::: {.qnote}
**Remember:** an assumption being "a little off" usually doesn't matter, especially with large samples. What matters is **how badly** it's broken, which is why pictures and sizes beat yes/no tests.
:::
::: {.qnext}
Assumptions are the conditions a test needs. Next: the four assumptions shared by the most common tests.
:::
::::

<details class="check"><summary>R printed a p-value without any warning. Does that mean the test's assumptions hold?</summary><div>No. R runs the formula regardless; it's up to you to check the assumptions.</div></details>

## Page 2: Assumptions of parametric data

::: {.qwords}
**New words on this page**

- **Parametric test:** A test that assumes the data follow a particular shape, usually normal (like the t-test or ANOVA).
:::

:::: {.qpage}
::: {.qstep}
**Parametric tests** (t-tests, ANOVA, correlation, regression) are built on the normal distribution. "Parametric" comes from **parameters**, the numbers that describe a distribution, like its mean and standard deviation: these tests assume the data follow a shape that those few numbers can describe. They share four assumptions:

1. **Normality:** the thing the test works with is roughly bell-shaped. Usually that's the **sampling distribution** of the mean or the **residuals**, not the raw data (more on this next page).
2. **Homogeneity of variance:** groups have about the same spread (for regression: the residuals have the same spread at every predicted value).
3. **Interval data:** the numbers are measured on a scale with equal steps, so a difference of 1 means the same everywhere (going from 2 to 3 is the same size as going from 6 to 7, like degrees on a thermometer).
4. **Independence:** one student's score doesn't affect another's.
:::

::: {.qstep}
**Which matter most?**

- **Independence** is the most serious, and no plot or test can confirm it. You check it by thinking about the **design**: here, students sit in 20 schools, so schoolmates are a little alike (Chapter 28 handles this).
- **Normality** matters most for **small** samples. With large samples, the central limit theorem (Chapter 10) makes means bell-shaped anyway.
- **Equal spread** matters most when groups have **different sizes**.
- **Interval data:** rating scales (1–7) are technically **ordinal** (in order, but the steps may not be equal: is "agree" to "strongly agree" the same jump as "neutral" to "agree"?), but treating their averages as interval is standard practice when there are 5 or more options.

:::

::: {.qstep}
**Packages used in this chapter:**

- **ggplot2** for histograms, Q-Q plots and box plots;
- **psych** for `describe()` and `describeBy()` (skew and kurtosis);
- **car** for `leveneTest()`;
- base R for `shapiro.test()`, `log()` and `sqrt()`.

`install.packages()` downloads a package onto your computer (do it once); `library()` switches it on (do it every time you open R):

```r
install.packages(c("ggplot2", "psych", "car"))   # once
library(ggplot2); library(psych); library(car)    # every session
```
:::
::: {.qnext}
Normality is the one people check most. Next: how to check it by eye, with graphs.
:::
::::

<details class="check"><summary>Which assumption can't be checked with a graph or a test?</summary><div>Independence. You judge it from how the data were collected (for example, whether students were grouped in schools).</div></details>

## Page 3: The assumption of normality: checking it visually

:::: {.qpage}
::: {.qstep}
**Normal of what?** The assumption is about the **sampling distribution** (how means would vary) or the **residuals** (each person's distance from their group's mean or from the line). For a single group, the scores themselves stand in for both. If you're comparing two groups, check whether each **group's** scores look roughly normal, not all students lumped together. Lumping two groups with different averages can create a two-humped shape even when each group is perfectly normal. This matters because checking the wrong thing (like all students mixed together, when you're comparing two groups) can make good data look bad.

:::

::: {.qstep}
It's that frequency distribution again. Start with a **histogram** and a **Q-Q plot** (quantile–quantile plot), side by side.

In the code, it builds four graphs: a histogram and a Q-Q plot for sleep, and the same two for counselor visits. In the Q-Q plots, `aes(sample = …)` names the variable to check, `stat_qq()` draws the dots and `stat_qq_line()` draws the red reference line. The last line uses **patchwork** to arrange them: `+` puts graphs side by side and `/` stacks rows.



```{.r}
library(patchwork)
h1 <- ggplot(survey, aes(sleep_hrs)) + geom_histogram(binwidth = 0.5, fill = blue, colour = cream) + labs(title = "Sleep", x = "Hours", y = NULL)
q1 <- ggplot(survey, aes(sample = sleep_hrs)) + stat_qq(alpha = 0.4) + stat_qq_line(colour = red) + labs(title = "Sleep: Q-Q", x = "If normal", y = "Actual")
h2 <- ggplot(survey, aes(counselor_visits)) + geom_histogram(binwidth = 1, fill = orange, colour = cream) + labs(title = "Visits", x = "Visits", y = NULL)
q2 <- ggplot(survey, aes(sample = counselor_visits)) + stat_qq(alpha = 0.4) + stat_qq_line(colour = red) + labs(title = "Visits: Q-Q", x = "If normal", y = "Actual")
(h1 + q1) / (h2 + q2) & theme(plot.title = element_text(size = 15))
```



![Histograms and Q-Q plots for sleep (roughly normal) and counselor visits (strongly right-skewed).](figures/ch10-n10_vis-1.png)


:::

::: {.qstep}
How to read them:

- **Sleep:** a symmetric hump, and the Q-Q dots hug the red line. **What this means:** roughly normal.
- **Counselor visits:** most students at 0, with a long tail to the right, and the Q-Q dots curve away from the line. **What this means:** strongly **right-skewed**, not normal.

Think of it like lining students up by height and comparing each one with where they'd stand if heights were perfectly bell-shaped. If everyone is where they "should" be, the dots fall on the line.

- **How a Q-Q plot works:** it lines up your sorted values against where they'd be if the data were perfectly normal. On the line = normal; a curve = skew; dots peeling off at the ends = heavy tails or outliers.

:::
::: {.qnext}
Graphs give a picture. Next: numbers that describe a shape, and how to check each group separately.
:::
::::

<details class="check"><summary>A Q-Q plot's dots bend upward at the right end. What does that suggest?</summary><div>A long right tail: more large values than a normal distribution would have (right skew).</div></details>

## Page 4: Quantifying normality with numbers, and exploring groups

:::: {.qpage}
::: {.qstep}
Two numbers describe the shape (Chapter 2):

- **Skew:** lopsidedness. 0 = symmetric; positive = long right tail; negative = long left tail.
- **Kurtosis:** heaviness of the tails. 0 = like a normal curve (psych reports "excess" kurtosis); positive = more extreme values than normal.

In the code, `psych::describe()` summarizes each column; the square brackets keep only the five columns we need (`n` = number of students, then the mean, SD, skew and kurtosis).



```{.r}
survey |>
  select(sleep_hrs, counselor_visits) |>        # keep two columns
  psych::describe() |>                          # describe each one
  select(n, mean, sd, skew, kurtosis)           # keep the numbers we need
```



```{.output}
                   n mean   sd skew kurtosis
sleep_hrs        600 7.91 1.19 0.18    -0.13
counselor_visits 600 1.37 2.44 3.13    13.21
```


:::

::: {.qstep}

- **Sleep:** skew 0.18, kurtosis −0.13. **What this means:** both close to 0, so roughly normal.
- **Visits:** skew 3.13, kurtosis 13.21. **What this means:** very lopsided with very heavy tails.
- **A common rough guide:** skew beyond about ±2 or kurtosis beyond about ±7 signals a real departure from normal in large samples.
- **Why numbers help:** they put a size on what the picture shows, which you can report.

:::

::: {.qstep}
**Exploring groups of data.** `describeBy()` does the same summary **separately for each group** (`group = survey$condition`; `mat = TRUE` returns a neat table). `facet_wrap(~condition)` draws one Q-Q panel per group. When you compare groups, check the shape **inside each group**, not all students lumped together:



```{.r}
psych::describeBy(survey$help_intent, group = survey$condition, mat = TRUE)[, c("group1", "n", "mean", "sd", "skew", "kurtosis")]
```



```{.output}
     group1   n     mean       sd        skew   kurtosis
X11 control 272 4.470588 1.291135 -0.06854911 -0.4467846
X12   CRMHL 263 5.064639 1.229257 -0.13477952 -0.4287328
```





```{.r}
ggplot(survey, aes(sample = help_intent)) + stat_qq(alpha = 0.3) + stat_qq_line(colour = red) +
  facet_wrap(~condition) + labs(x = "Expected if normal", y = "Willingness")
```



```{.output .warn}
Warning: Removed 65 rows containing non-finite values
(`stat_qq()`).
```



```{.output .warn}
Warning: Removed 65 rows containing non-finite values
(`stat_qq_line()`).
```



![Q-Q plots of willingness within each condition.](figures/ch10-n10_groupplot-1.png)



In both groups willingness is close to symmetric (skew near 0). The steps in the Q-Q plot come from the 1–7 scale, not from a problem.

:::
::: {.qnext}
Next: a formal test of normality, and why you shouldn't trust it on its own.
:::
::::

<details class="check"><summary>You're comparing two groups. Should you check normality for all students together or for each group?</summary><div>For each group (or the residuals), because the test assumes each group's scores are roughly normal.</div></details>

## Page 5: Testing whether a distribution is normal

::: {.qwords}
**New words on this page**

- **Shapiro–Wilk test:** A test of whether data look normal. A small p-value says they don't (but with big samples it flags tiny, harmless departures).
:::

:::: {.qpage}
::: {.qstep}
The **Shapiro–Wilk test** asks: "could these data have come from a normal distribution?" Think of it like a smoke detector for non-normality: it beeps (small p-value) when the data stray from a bell shape.

- **Null hypothesis** (the starting assumption the test tries to rule out): the data are normal. So a **small** p-value (below .05) says "not normal."

R gives you *W*, between 0 and 1. Closer to 1 = closer to normal.

:::

::: {.qstep}
Doing the Shapiro–Wilk test in R:



```{.r}
shapiro.test(survey$sleep_hrs)
```



```{.output}

	Shapiro-Wilk normality test

data:  survey$sleep_hrs
W = 0.99589, p-value = 0.1185
```



```{.r}
shapiro.test(survey$counselor_visits)
```



```{.output}

	Shapiro-Wilk normality test

data:  survey$counselor_visits
W = 0.60947, p-value < 2.2e-16
```



- **Sleep:** p-value = 0.12, not significant. **What this means:** no evidence against normality.
- **Visits:** W = 0.61, p-value below .001. **What this means:** clearly not normal, which matches the picture.

:::

::: {.qstep}
**For groups,** test each one. With the tidyverse, group the students and run the test inside `summarise()`: `survey |> group_by(condition) |> summarise(W = shapiro.test(sleep_hrs)$statistic, p = shapiro.test(sleep_hrs)$p.value)`.

**Reporting the Shapiro–Wilk test** (APA style):

> Counselor visits were not normally distributed, *W* = .61, *p* < .001, with strong positive skew (skew = 3.13).
:::

::: {.qnote}
**Watch out: the test depends on sample size.**

- With **big** samples it flags tiny, harmless bumps. Willingness looks fine in the plots, yet with 535 students Shapiro–Wilk gives p-value < .001.
- With **small** samples it misses real problems. A random 30 students' sleep gives p-value = 0.95.
- **Best practice:** always look at the plots and the skew first. Use the test as a supporting detail, never on its own.

:::
::: {.qnext}
That's normality. Next: the second big assumption, equal spreads across groups.
:::
::::

<details class="check"><summary>Shapiro–Wilk gives p = .02 for 2,000 students, but the Q-Q plot is almost a straight line. Should you worry?</summary><div>Probably not. With huge samples the test flags tiny departures; the plot shows the shape is close to normal, and large samples protect the test anyway.</div></details>

::: {.qtip}
**Tip:** Look at the plots before you look at any assumption test. Your eyes catch the problems that matter; the tests mostly react to sample size.
:::

## Page 6: Testing for homogeneity of variance

::: {.qwords}
**New words on this page**

- **Levene's test:** A test of whether groups have equal spreads. A small p-value says the spreads differ.
- **Welch's t-test:** A version of the t-test that doesn't assume the two groups have equal spreads; R's default.
:::

:::: {.qpage}
::: {.qstep}
**Homogeneity of variance** means each group has about the same spread. When spreads differ, it's called **heteroscedasticity**. This matters because the classic t-test and ANOVA pool the groups' spreads into one number. If one group is much more spread out, that pooled number is wrong for everyone, like using one shoe size for a whole family.

:::

::: {.qstep}
**Levene's test** (named after the statistician Howard Levene) asks: "are the groups' spreads different?" Null hypothesis: the spreads are equal. So a small p-value says "unequal spreads."



```{.r}
car::leveneTest(help_intent ~ condition, data = survey)
```



```{.output}
Levene's Test for Homogeneity of Variance (center = median)
       Df F value Pr(>F)  
group   1  2.7425 0.0983 .
      533                 
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



In the code, `help_intent ~ condition` means "willingness, split by condition." `car::` tells R to use `leveneTest()` from the **car** package. R gives you F(1, 533) = 2.74, p-value = 0.098. No clear evidence that the two groups' spreads differ.

- **Note:** `leveneTest()` uses the median by default (the Brown–Forsythe version), which is sturdier when data are skewed.

:::

::: {.qstep}
**Reporting Levene's test:**

> The variances of willingness were similar across conditions, *F*(1, 533) = 2.74, *p* = .098.
:::

::: {.qstep}
**Hartley's F~max~: the variance ratio.** Divide the largest group variance by the smallest. (The **variance** is the SD squared.) In the code, `group_by(condition)` splits the students by condition, and `summarise(variance = var(help_intent, na.rm = TRUE))` computes each group's variance while skipping missing answers:



```{.r}
v <- survey |>
  group_by(condition) |>                                   # one row per condition
  summarise(variance = var(help_intent, na.rm = TRUE))     # each group's variance
v
```



```{.output}
# A tibble: 2 × 2
  condition variance
  <fct>        <dbl>
1 control       1.67
2 CRMHL         1.51
```



```{.r}
max(v$variance) / min(v$variance)                          # largest ÷ smallest
```



```{.output}
[1] 1.103208
```



The ratio is 1.10. A common rough guide: under **2** is usually fine. (Hartley's table gives exact cut-offs, which get stricter as groups get bigger.) This helps because it's a **size**, so unlike Levene's test it doesn't depend on sample size.

:::

::: {.qnote}
**Best practice:** don't use Levene's test to *choose* between Student's and Welch's t-test; that two-step routine distorts p-values. Use **Welch's t-test** (R's default) and **Welch's ANOVA** routinely; they handle unequal spreads and lose almost nothing when spreads are equal.
:::
::: {.qnext}
We can now spot problems. Next: what to do about them, starting with outliers.
:::
::::

<details class="check"><summary>Group variances are 4.9 and 7.0. What is Hartley's Fmax, and is it worrying?</summary><div>7.0 ÷ 4.9 ≈ 1.4, under the rough guide of 2, so the spreads are similar enough.</div></details>

## Page 7: Correcting problems: dealing with outliers

::: {.qwords}
**New words on this page**

- **Ranks:** Replacing each score with its place in line (1st, 2nd, 3rd…).
:::

:::: {.qpage}
::: {.qstep}
An **outlier** is a value far away from the rest. One outlier can drag a mean, a standard deviation or a regression line, like one billionaire raising a town's average income.

**Spotting them:**

- **Pictures:** dots beyond a box plot's whiskers, or a lonely bar in a histogram.
- **Numbers:** convert to z-scores (Chapter 3). A common rule flags values more than **3.29** SDs from the mean (only 1 in 1,000 normal values are that far out).

In the code, `scale()` turns visits into z-scores, and `as.numeric()` turns the result into a plain list of numbers. `abs(z) > 3.29` marks each student TRUE if their z-score is beyond ±3.29, and `sum()` counts the TRUEs. `sort(..., decreasing = TRUE)[1:5]` lists the five biggest values.



```{.r}
z <- as.numeric(scale(survey$counselor_visits))
sum(abs(z) > 3.29, na.rm = TRUE)                    # how many outliers
```



```{.output}
[1] 13
```



```{.r}
sort(survey$counselor_visits, decreasing = TRUE)[1:5] # the biggest values
```



```{.output}
[1] 20 17 15 13 13
```



13 students have unusually many visits (up to 20).

:::

::: {.qstep}
**What to do, in order:**

1. **Check it's real.** A typo (71 hours of sleep) gets fixed or set to missing (Chapter 0.4).
2. **If it's real, keep it.** A student who visited the counselor 20 times is part of the story, not a mistake.
3. **Reduce its pull** instead of deleting it: use a method that resists outliers (the median, rank tests, the bootstrap, robust regression), or a transformation (next page).
4. **Report both ways** if a result depends on a few students: with and without them.

Be careful, though: deleting inconvenient values to get a nicer p-value is **p-hacking** (tweaking an analysis until the p-value drops below .05) (Chapter 26). Decide your outlier rule **before** looking at the results.

:::
::: {.qnext}
Outliers handled. Next: fixes for non-normal data and unequal spreads.
:::
::::

<details class="check"><summary>A real student has a z-score of 4.1 on visits. Should you delete them?</summary><div>No. Real values stay. Use methods that resist outliers or a transformation, and report whether results change without them.</div></details>

## Page 8: Correcting problems: non-normality, unequal variances and transformations

::: {.qwords}
**New words on this page**

- **Wilcoxon test:** A rank-based test that replaces the t-test (rank-sum for two groups, signed-rank for paired scores).
- **Kruskal–Wallis test:** A rank-based replacement for one-way ANOVA.
:::

:::: {.qpage}
::: {.qstep}
**Dealing with non-normality and unequal variances.** You have four kinds of fix, from gentlest to strongest:

1. **Do nothing**, if the sample is large and the problem is mild. The central limit theorem protects tests of means.
2. **Use a test that doesn't need the assumption:** Welch's t-test or Welch's ANOVA for unequal spreads; rank tests (Wilcoxon, Kruskal–Wallis) or the bootstrap (Chapter 27) for non-normal data.
3. **Transform the data** (below).
4. **Use a model built for that kind of data**, like a count model for visits.
:::

::: {.qstep}
**Transforming the data in R.** A transformation applies the same math to every value. For right-skewed data, the most common ones pull in the long tail:

- **log:** `log(x + 1)` (the +1 because log(0) doesn't exist). A log squeezes big numbers much more than small ones: on a log scale, 1, 10 and 100 become equally spaced, so a long tail of big values gets pulled in;
- **square root:** `sqrt(x)`;
- **reciprocal:** `1 / (x + 1)`.



```{.r}
survey$visits_log <- log(survey$counselor_visits + 1)
library(patchwork)
(ggplot(survey, aes(counselor_visits)) + geom_histogram(binwidth = 1, fill = orange, colour = cream) + labs(title = "Original", x = "Visits", y = NULL)) +
(ggplot(survey, aes(visits_log)) + geom_histogram(bins = 12, fill = blue, colour = cream) + labs(title = "log(visits + 1)", x = "Log visits", y = NULL))
```



![Counselor visits before and after a log transformation.](figures/ch10-n10_trans-1.png)



Think of it like zooming out on a map: far-away places get pulled closer together, so the long tail of the map fits on the page. In the code, the first line makes a new column, `visits_log`, holding log(visits + 1) for every student. The rest draws the original and the transformed histograms side by side. Skew drops from 3.13 to 1.05. Better, but still not normal: more than half the students have 0 visits, and no transformation can spread out a pile of identical zeros.

:::

::: {.qstep}
**Watch out with transformations:**

- Results are now in **transformed units** (log visits), which are harder to explain.
- Apply the same transformation to **every** group and variable you compare.
- A transformation changes the question: comparing means of log values is close to comparing **medians**, not means.

:::

::: {.qstep}
**When it all goes horribly wrong**, and nothing fixes the data (a **robust** method is one that still gives trustworthy answers when an assumption is broken), don't force a test that doesn't fit. Use a tool that doesn't need the broken assumption:

- **Bootstrap** confidence intervals (Chapter 27);
- **Rank tests** (Chapter 21);
- **Robust methods** (for example trimmed means, in the WRS2 package);
- **Models for the data you have:** logistic regression for yes/no (Chapter 24), count models for visits, multilevel models for students in schools (Chapter 28).

:::
::: {.qnext}
Last page: a checklist of each test's assumptions, to come back to whenever you run one.
:::
::::

<details class="check"><summary>Why do we use log(x + 1) instead of log(x) for counselor visits?</summary><div>Because many students have 0 visits, and the log of 0 doesn't exist. Adding 1 first keeps every value usable.</div></details>

## Page 9: Test-by-test checklist

:::: {.qpage}
::: {.qstep}
Each test adds its own assumptions to the basic four. Tap a test to see its checklist: what to check, and what to do if it fails.

**Don't worry if many of these tests are new.** Most of them come later in the book (each card says which chapter). This page is a **reference** you'll come back to: every later chapter sends you here with a link. For now, open one or two cards to get a feel for them, and tap any underlined word for a quick definition.
:::

<details class="deeper">
<summary>Pearson correlation (Chapter 6)</summary>

- **Linear.** As one variable goes up, the other goes up (or down) at a steady rate, not in a curve. *If it fails:* Use **Spearman's** correlation, or describe the curve (Chapter 7 fits curves).
- **No extreme outliers.** No single student sits far away from everyone else. *If it fails:* Check the point is a real value (not a typo, Chapter 0.4). If it's real, report Spearman or report *r* with and without it.
- **Independence.** Each student appears once, and students don't influence each other. *If it fails:* Use a multilevel model (Chapter 28) when you need an honest p-value.
- **Roughly normal, only for the p-value.** Both variables are roughly bell-shaped. This matters only for `cor.test()`'s p-value and confidence interval, not for *r* itself. *If it fails:* Use Spearman, or a bootstrap confidence interval (Chapter 27).

</details>

<details class="deeper">
<summary>Confidence intervals (Chapter 10)</summary>

- **A random (representative) sample.** The students in the data are a fair picture of the students you want to talk about. *If it fails:* Say who the results apply to, or weight the data to match the population.
- **Independence.** Students don't influence each other's answers. *If it fails:* A multilevel model (Chapter 28) gives an honest, wider interval.
- **The average behaves like a bell curve.** If you drew many samples, their averages would pile up in a bell shape. This is true when the data are roughly symmetric **or** the sample is large (the central limit theorem). *If it fails:* Use the **bootstrap** (Chapters 10 and 27).
- **For a percentage.** At least about **10 "yes" and 10 "no"** answers. *If it fails:* Use the Wilson interval, which `prop.test()` gives you.

</details>

<details class="deeper">
<summary>The three t-tests (Chapters 12–13)</summary>

- **Independence.** No student's answer affects another's. One row per student, and no hidden groups of people who are alike. *If it fails:* Use a **multilevel model** that knows students are grouped in schools (Chapter 28). It gives honest, wider uncertainty.
- **Roughly normal, but of the right thing.** **One-sample:** the scores. **Paired:** each student's **change** (after − before). **Independent:** the scores in each group. *If it fails:* Use a rank-based test (next page).
- **Equal spreads (only for the independent t-test).** The two groups have similar spreads. Unequal spreads are called **heteroscedasticity**. *If it fails:* Nothing to switch: Welch's t-test is R's default in `t.test()`.
- **No extreme outliers.** No value is wildly far from the rest. *If it fails:* Rank-based tests (next page).

</details>

<details class="deeper">
<summary>Independent t-test (Chapter 13)</summary>

- **Independence.** No student's answer affects another's. One row per student, and no hidden groups of people who are alike. *If it fails:* Use a **multilevel model** that knows students are grouped in schools (Chapter 28). It gives honest, wider uncertainty.
- **Roughly normal scores in each group.** Within each group, stigma scores pile up in a rough bell shape, without strong lopsidedness (skew). *If it fails:* With small, skewed groups, use the rank-based **Wilcoxon test** (Chapter 21).
- **Equal spreads (homogeneity of variance).** The two groups have about the same spread (SD, standard deviation). When spreads differ, statisticians call it **heteroscedasticity** ("unequal scatter"). *If it fails:* Nothing to switch: R's `t.test()` already runs Welch's t-test by default.
- **No extreme outliers.** No student is wildly far from the rest of their group. *If it fails:* Check for typos; if the values are real, use a rank-based test.

</details>

<details class="deeper">
<summary>One-way ANOVA (Chapter 15)</summary>

- **Independence.** No student's answer affects another's. One row per student, and no hidden groups of people who are alike. *If it fails:* Use a **multilevel model** that knows students are grouped in schools (Chapter 28). It gives honest, wider uncertainty.
- **Roughly normal residuals.** A **residual** is each student's distance from their own group's mean. Those distances should pile up in a rough bell shape. *If it fails:* For small, skewed groups use **Kruskal–Wallis**, `kruskal.test()`, which uses ranks.
- **Equal spreads in every group (homogeneity of variance).** Each group has about the same spread. Unequal spreads are **heteroscedasticity**. *If it fails:* Report **Welch's ANOVA** and use the Games–Howell follow-up instead of Tukey.

</details>

<details class="deeper">
<summary>Two-way, factorial, repeated-measures and mixed ANOVA (Chapters 17–20)</summary>

- **Independence.** No student's answer affects another's. One row per student, and no hidden groups of people who are alike. *If it fails:* Use a **multilevel model** that knows students are grouped in schools (Chapter 28). It gives honest, wider uncertainty.
- **Roughly normal residuals.** Each student's distance from their cell's mean piles up in a rough bell shape. *If it fails:* Use a rank-based or bootstrap approach.
- **Equal spreads in every cell (homogeneity of variance).** All four condition × generation cells have similar spreads. Unequal spreads are **heteroscedasticity**. *If it fails:* Use robust standard errors in a regression version of the model.
- **Unequal cell sizes are handled.** Cells hold different numbers of students (here 120 to 180). *If it fails:* Use Type II (or Type III with proper contrasts).
- **Sphericity (repeated measures only).** With three or more time points, the changes between every pair of times (before→after, after→6 months, before→6 months) have similar spreads. *If it fails:* Report the Greenhouse–Geisser-corrected results (afex does this automatically), or use a multilevel model for the repeated measures, which doesn't assume sphericity.

</details>

<details class="deeper">
<summary>Linear regression (Chapter 7)</summary>

- **L — Linear.** Each number predictor relates to the outcome in a straight line, not a curve. *If it fails:* Add a curve term, like `I(stigma_post^2)`, or transform the predictor.
- **Independence.** No student's answer affects another's. One row per student, and no hidden groups of people who are alike. *If it fails:* Use a **multilevel model** that knows students are grouped in schools (Chapter 28). It gives honest, wider uncertainty.
- **N — Normal residuals.** The residuals (each student's miss) pile up in a rough bell shape. *If it fails:* Use robust standard errors or a bootstrap (Chapter 27).
- **E — Equal spread (homoscedasticity).** The residuals have the same spread at every predicted value. The opposite, **heteroscedasticity**, looks like a **funnel** in the residual plot: narrow on one side, wide on the other. *If it fails:* Use **robust (heteroscedasticity-consistent) standard errors**, the **HC3** type recommended by research: `lmtest::coeftest(fit2, vcov = sandwich::vcovHC(fit2, type = "HC3"))`. Here they barely change anything (the program's p-value stays about .006), another sign that spreads are fine.
- **No multicollinearity.** The predictors aren't near-copies of each other. *If it fails:* Don't drop a predictor just because its VIF passes a cut-off. A high VIF only means that slope is less precise (wider confidence interval). Drop or combine predictors only if they truly measure the same thing.
- **No overly influential students.** No single student pulls the line much by themselves. *If it fails:* Check the student's data for errors, and report results with and without them.

</details>

<details class="deeper">
<summary>Logistic regression (Chapter 24)</summary>

- **A yes/no outcome.** The outcome has exactly two categories, coded 1 (yes) and 0 (no). *If it fails:* Three or more ordered categories: ordinal regression. Unordered: multinomial regression.
- **Independence.** No student's answer affects another's. One row per student, and no hidden groups of people who are alike. *If it fails:* Use a **multilevel model** that knows students are grouped in schools (Chapter 28). It gives honest, wider uncertainty.
- **Straight line on the log-odds scale.** Each number predictor changes the log-odds (the model's internal scale) at a steady rate. *If it fails:* Add a curve term or split the predictor into groups.
- **Enough yes and no cases.** A popular rule of thumb: at least **10 of the rarer outcome per predictor** ("events per variable"). Treat it as a rough guide only: simulation research found weak support for the exact number 10, and total sample size and separation (a predictor that perfectly splits yes from no) matter too. *If it fails:* Use fewer predictors or penalized (Firth) logistic regression.
- **No multicollinearity.** The predictors aren't near-copies of each other. *If it fails:* Drop or combine overlapping predictors.
- **No overly influential students.** No single student changes the results much. *If it fails:* Check for data errors; report results with and without the student.

</details>

<details class="deeper">
<summary>Chi-square and proportion tests (Chapters 12 and 14)</summary>

- **Independence.** Every student lands in exactly one cell of the table, and students don't influence each other. *If it fails:* Use a multilevel logistic model (Chapters 24 and 28).
- **Big enough expected counts.** If nothing were going on, how many students would each cell be **expected** to hold? The classic guide (Cochran's rule): **no more than 20% of cells below 5, and none below 1**. Many textbooks simplify this to "every cell at least 5," which is stricter than needed. *If it fails:* Use **Fisher's exact test**, `fisher.test(tab)`, which works with any counts, or combine small categories when that makes sense.
- **Separate groups, not the same people twice.** The groups being compared are different students. *If it fails:* For before/after yes-no data, use **McNemar's test**, `mcnemar.test()`.

</details>

<details class="deeper">
<summary>ANCOVA (Chapter 16)</summary>

- **The covariate was measured before the program.** The "before" score can't have been changed by the program. *If it fails:* Don't use that variable as a covariate.
- **Linear link between covariate and outcome.** Before and after scores relate in a straight line. *If it fails:* Add a curve term for the covariate.
- **Homogeneity of regression slopes.** The before→after line has the **same slope** in both groups. *If it fails:* Report the interaction model and describe the effect at several "before" values.
- **Equal spread of residuals (homoscedasticity).** The residuals have similar spread across groups and predicted values. *If it fails:* Use HC3 robust standard errors: `lmtest::coeftest(m2, vcov = sandwich::vcovHC(m2, type = "HC3"))`.
- **Independence.** No student's answer affects another's. One row per student, and no hidden groups of people who are alike. *If it fails:* Use a **multilevel model** that knows students are grouped in schools (Chapter 28). It gives honest, wider uncertainty.
- **Roughly normal residuals.** The residuals pile up in a rough bell shape. *If it fails:* Use a bootstrap.

</details>

<details class="deeper">
<summary>Bootstrap and permutation (Chapter 27)</summary>

- **Independence (still needed!).** Each row is an independent draw. Resampling does **not** remove this assumption. *If it fails:* Resample **whole schools** (a cluster bootstrap), or use a multilevel model (Chapter 28).
- **The sample represents the population.** Your sample looks like the population, so resampling it mimics drawing new samples. *If it fails:* Collect more or better data; small samples (under about 20) make bootstraps unreliable.
- **Exchangeability (permutation tests).** If the program did nothing, the condition labels could be swapped between students without changing anything. *If it fails:* Permute at the level where the treatment was assigned (schools).
- **Not needed.** Bootstraps and permutation tests don't assume bell-shaped data. *If it fails:* nothing to check.

</details>

<details class="deeper">
<summary>Multilevel models (Chapter 28)</summary>

- **Independence between schools.** Students within a school can be alike (that's what the model handles), but **schools** must be independent of each other. *If it fails:* Add another level (for example, districts).
- **Roughly normal residuals at both levels.** Students' residuals **and** the schools' random effects (each school's bump up or down) are roughly bell-shaped. *If it fails:* Use robust standard errors or a bootstrap at the school level.
- **Equal spread of residuals (homoscedasticity).** Students' residuals have similar spread in every school. *If it fails:* Model the spread by school (`nlme::lme` with `weights =`).
- **Enough schools.** There are enough groups (schools) for the model to learn how much schools differ. *If it fails:* With very few schools (under about 10), consider a fixed-effects model or a Bayesian multilevel model.

</details>

<details class="deeper">
<summary>Imputation, CFA and SEM (Chapter 29)</summary>

- **Missing at random (MAR).** Whether an answer is missing can depend on things you **measured**, but not on the missing value itself. *If it fails:* Do a sensitivity analysis: see how results change if the missing values were systematically higher or lower.
- **A good imputation model.** The imputation model includes the analysis variables and the variables that predict missingness. *If it fails:* Add the missing predictors to the imputation model.
- **Enough imputations.** Enough completed datasets that the results don't change when you rerun. *If it fails:* Increase `m` in `mice()`.
- **The model fits the data.** One hidden "stigma" factor explains why the four items go together. *If it fails:* Try a two-factor model, or drop items that don't fit.
- **Items treated as continuous.** The default estimator treats the 1–5 answers as continuous numbers. *If it fails:* Report the ordered-category model (`ordered = TRUE`).
- **Enough students and independence.** A rough guide is at least 200 people; each person answers independently. *If it fails:* Collect more data; use a multilevel CFA for clustering.
- **The right order of causes.** The program comes before stigma, and stigma before willingness, in time. *If it fails:* Measure the mediator before the outcome in future studies.
- **No hidden common cause of mediator and outcome.** Nothing unmeasured drives both stigma and willingness. *If it fails:* Add measured confounders; run a sensitivity analysis.
- **The model fits, and missing data are MAR.** The model matches the data, and FIML (full information maximum likelihood, which uses all available answers) assumes data are missing at random. *If it fails:* Revise the model based on theory, not just fit.

</details>

<details class="deeper">
<summary>Bayesian analysis (Chapter 30)</summary>

- **The likelihood fits the data.** The model for the data matches how the data were produced. Here: each student either sought help or not, with some chance (a binomial model). *If it fails:* Choose a model that matches the data (for example, a normal model for scores).
- **Independence.** No student's answer affects another's. One row per student, and no hidden groups of people who are alike. *If it fails:* Use a **multilevel model** that knows students are grouped in schools (Chapter 28). It gives honest, wider uncertainty.
- **A sensible prior, checked for sensitivity.** The prior (your belief before the data) is reasonable, and the conclusion doesn't hinge on it. *If it fails:* Report results under several priors and explain the differences.

</details>

::::

## Page 10: A worked example by hand: skew, kurtosis and variance ratios



:::: {.qpage}
::: {.qstep}
::: {.qstudy}
**Are counselor visits normal?**

Counselor visits for all 600 students have skew = 3.13 and (excess) kurtosis = 13.21. For a normal distribution, both are 0.
:::

A rough test turns each into a z score by dividing by its standard error. For large samples, the standard errors are about:

$$SE_{skew} \approx \sqrt{\frac{6}{n}} = \sqrt{\frac{6}{600}} = 0.100, \qquad SE_{kurtosis} \approx \sqrt{\frac{24}{n}} = 0.200$$

$$z_{skew} = \frac{3.13}{0.100} = 31.3, \qquad z_{kurtosis} = \frac{13.21}{0.200} = 66.0$$

Both are far beyond ±1.96 (even beyond ±3.29, a stricter cut-off often used for big samples), so counselor visits are clearly **not** normal: strongly right-skewed with heavy tails.

**But beware:** with large samples, even tiny departures from normality give big z scores. That's why graphs (histograms, Q-Q plots) matter more than these tests when n is large, and why the Central Limit Theorem often rescues tests of means anyway.
:::

::: {.qstep}
**Homogeneity of variance by hand.** A quick check is the **variance ratio** (Hartley's F~max~): the largest group variance divided by the smallest. For willingness to seek help:

- control variance = 1.667, CRMHL variance = 1.511
- ratio = 1.667 ÷ 1.511 = **1.10**

Under about 2 (for groups of similar size) is generally fine; under 4 is often accepted (Chapter 15). Here the variances are close.



```{.r}
cv <- survey$counselor_visits
c(skew = psych::skew(cv), z_skew = psych::skew(cv) / sqrt(6 / length(cv)))
```



```{.output}
     skew    z_skew 
 3.130206 31.302064 
```



```{.r}
v <- survey |> group_by(condition) |> summarise(variance = var(help_intent, na.rm = TRUE))
max(v$variance) / min(v$variance)          # variance ratio
```



```{.output}
[1] 1.103208
```


:::

::: {.qnote}
**Analogy:** a z score for skew is like a metal detector. With a huge sample, it beeps at every bottle cap, so look (graph) before you dig.
:::
::::

## Page 11: Practice problems



**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. Parametric tests usually assume normality, \_\_\_\_\_, independence and interval-level data.</summary><div>homogeneity of variance</div></details>

<details class="check"><summary>b. For tests of means, normality matters for the \_\_\_\_\_ distribution, which the Central Limit Theorem makes roughly normal in large samples.</summary><div>sampling</div></details>

<details class="check"><summary>c. A \_\_\_\_\_ plot shows normal data as points along a straight line.</summary><div>Q-Q</div></details>

<details class="check"><summary>d. The Shapiro-Wilk test's H₀ is that the data are \_\_\_\_\_.</summary><div>normal (so p < .05 suggests non-normality)</div></details>

<details class="check"><summary>e. Levene's test's H₀ is that the group \_\_\_\_\_ are equal.</summary><div>variances</div></details>

<details class="check"><summary>f. A log or square-root \_\_\_\_\_ can reduce positive skew.</summary><div>transformation</div></details>

**2. Sleep.** Check `sleep_hrs` for normality: skew, kurtosis, a Q-Q plot and Shapiro-Wilk. What do you conclude?

<details class="check"><summary>Answer</summary><div>



Skew = 0.18, kurtosis = −0.13, both near 0. Shapiro-Wilk: W = 0.996, p = .119. Sleep looks normal: the Q-Q plot (qqnorm(sl); qqline(sl)) shows points close to the line.

</div></details>

**3. A transformation.** Counselor visits are strongly skewed. Try `log(counselor_visits + 1)`. What happens to the skew? Why add 1?

<details class="check"><summary>Answer</summary><div>

Skew drops from 3.13 to 1.05. We add 1 because log(0) is minus infinity, and many students made 0 visits. With this many zeros, a count model or a rank-based test (Chapter 21) may be better than transforming.

</div></details>

**4. Equal variances.** Run Levene's test for `stigma_post` across the four combinations of condition and first-generation status.

<details class="check"><summary>Answer</summary><div>



`car::leveneTest(stigma_post ~ interaction(condition, first_gen), data = survey)` gives F(3, 560) = 0.29, p = .831: no evidence that the variances differ.

</div></details>

::: {.qwrong}
**What could go wrong?** **Panicking over a normality test.** With hundreds of people, normality tests flag tiny, harmless bumps as "significant." Look at the plots, judge how big the problem is, and breathe.
:::

## Summary

- **Assumptions** are conditions a test needs for trustworthy p-values. Parametric tests assume **normality**, **homogeneity of variance**, **interval data** and **independence**.
- Check **normality** of the right thing (each group, or the residuals) with **histograms and Q-Q plots** first, then skew and kurtosis. **Shapiro–Wilk** is a supporting detail: it over-flags in big samples and misses problems in small ones.
- Check **equal spreads** with SDs, **Hartley's F~max~** (variance ratio; under about 2 is usually fine) and **Levene's test**. Use **Welch's** t-test and ANOVA routinely rather than letting Levene's test choose.
- **Independence** is judged from the design, not from the data.
- **Outliers:** fix errors, keep real values, reduce their pull and report results with and without them.
- **When assumptions fail:** large samples often protect you; otherwise use Welch's tests, rank tests, the bootstrap, a transformation (like `log(x + 1)`) or a model built for your kind of data.

::: {.qrefs}
**📚 Where these rules come from**

- Delacre, M., Lakens, D., & Leys, C. (2017). Why psychologists should by default use Welch's *t*-test instead of Student's *t*-test. *International Review of Social Psychology, 30*(1), 92–101. https://doi.org/10.5334/irsp.82
- Zimmerman, D. W. (2004). A note on preliminary tests of equality of variances. *British Journal of Mathematical and Statistical Psychology, 57*(1), 173–181.
- Lumley, T., Diehr, P., Emerson, S., & Chen, L. (2002). The importance of the normality assumption in large public health data sets. *Annual Review of Public Health, 23*, 151–169.

:::

::: {.qnext}
**Next chapter:** Chapter 12 shows how to test one group against a known value.

[Go to Chapter 12 →](11-single-sample.html)
:::
