

You've cleaned the data (Chapter 0.4), you can describe it (Chapter 2) and you can draw it (Chapter 4). Before running a single test, there's one more job: **exploratory data analysis (EDA)**. EDA means getting to know a data set the way a detective gets to know a crime scene: look at everything, notice what's odd, write down questions, and only **then** decide which tests to run.

The statistician John Tukey made EDA famous in the 1970s. His point: if you jump straight to testing, you'll answer the questions you came with, and miss what the data are actually telling you, including problems that could make your tests wrong.

::: {.qnote}
**The whole chapter in one breath:** EDA is a loop: **ask a question → look (a graph or a table) → notice something → ask the next question.** Work through it in order: (1) know the structure of your data, (2) find the missing values, (3) look at each variable alone, (4) look at pairs of variables, (5) look at groups and clusters, (6) check unusual cases, and (7) write down what you found. EDA **suggests** hypotheses; it doesn't test them.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** Before testing anything, what's in the survey: what's missing, what's unusual, and which questions are worth asking?

**The variables we'll use:**

- `school_id`: which school the student attends (20 schools, 30 students each). *Coded:* S01 to S20
- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)
- `counselor_visits`: visits to the school counselor this year. *Coded:* 0, 1, 2, …

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |school_id |condition | stigma_post| help_intent| counselor_visits|
|:----------|:---------|:---------|-----------:|-----------:|----------------:|
|ID001      |S01       |control   |        2.75|           4|                0|
|ID002      |S01       |control   |        4.00|           5|                0|
|ID003      |S01       |control   |          NA|          NA|                7|
|ID004      |S01       |control   |        2.00|           4|                0|
|ID061      |S03       |CRMHL     |        2.25|           5|                4|
|ID062      |S03       |CRMHL     |        1.50|           5|                2|
|ID063      |S03       |CRMHL     |        3.00|           3|                0|
|ID064      |S03       |CRMHL     |        2.25|           7|                2|


:::

## Page 1: What EDA is, and what it isn't

::: {.qwords}
**New words on this page**

- **t-test:** A test that compares two means (or one mean with a fixed number).
- **ANOVA:** Analysis of variance: a test of whether three or more group means differ, by comparing spread between groups with spread within groups.
- **Hypothesis:** A specific, testable claim, like 'the program lowers stigma'.
:::

:::: {.qpage}
::: {.qstep}
There are two kinds of data analysis:

| | Exploratory (EDA) | Confirmatory |
|---|---|---|
| Goal | Find patterns, problems and questions | Test a specific hypothesis |
| When | Before you decide on the tests | After you've decided (ideally in advance) |
| Tools | Graphs, summaries, tables | t-tests, ANOVA, regression with p-values |
| Attitude | "What's going on here?" | "Is this claim supported?" |

Both are needed. EDA tells you **whether** a test makes sense (are the variables shaped the way the test expects? are there impossible values? is anything missing in a worrying pattern?) and **which** questions are worth asking.
:::

::: {.qstep}
**One warning.** A pattern you **found** while exploring can't be **tested** on the same data as if you'd predicted it. If you look at 50 graphs, a few will show striking patterns just by chance (Chapter 26 shows how fast this adds up). Treat EDA findings as **ideas to check**: test them on new data, or on a part of the data you set aside, or report them honestly as exploratory.

**The EDA loop** you'll follow in this chapter:

1. **Ask** a question ("How much do students sleep?")
2. **Look** with a graph or a table
3. **Notice** something (an odd value, a skew, a gap between groups)
4. **Ask the next question** ("Who are the students sleeping 4 hours?") and repeat
:::

::: {.qnote}
**Analogy:** EDA is a doctor's first examination: look, listen, ask questions and order a few simple checks. The specific lab tests (confirmatory analysis) come after, aimed at what the examination suggested.
:::
::::

<details class="check"><summary>You notice in a graph that 8th graders seem more willing to seek help. Can you report a t-test on that difference as if you'd predicted it?</summary><div>No. You found it by exploring, so it's a hypothesis to check (on new data, or reported honestly as exploratory), not a confirmed result.</div></details>

## Page 2: Step 1 · Know the structure of your data

::: {.qwords}
**New words on this page**

- **Nested:** Each lower-level unit belongs to one higher-level unit, like students inside schools.
:::

:::: {.qpage}
::: {.qstep}
Start with the basics: how many cases, how many variables, and what type is each one?



```{.r}
dim(survey)                 # rows (students) and columns (variables)
```



```{.output}
[1] 600  20
```



```{.r}
str(survey)                 # each variable's type and first few values
```



```{.output}
'data.frame':	600 obs. of  20 variables:
 $ student_id      : chr  "ID001" "ID002" "ID003" "ID004" ...
 $ school_id       : chr  "S01" "S01" "S01" "S01" ...
 $ condition       : Factor w/ 2 levels "control","CRMHL": 1 1 1 1 1 1 1 1 1 1 ...
 $ grade           : int  6 8 8 7 6 6 8 7 8 6 ...
 $ gender          : chr  "girl" "girl" "boy" "girl" ...
 $ home_language   : chr  "Spanish" "English" "English" "Tagalog" ...
 $ first_gen       : logi  TRUE FALSE FALSE TRUE FALSE FALSE ...
 $ family_support  : num  4.3 2.4 4.3 2.9 4.5 4 4.2 4.5 2.4 3.8 ...
 $ stigma_pre      : num  3 4.25 2.25 2.25 3.5 3.25 4 2 3.25 4 ...
 $ mhl_pre         : int  8 11 7 15 11 3 15 12 11 9 ...
 $ stig1           : int  3 4 NA 2 2 NA 2 3 3 NA ...
 $ stig2           : int  2 5 NA 2 3 NA 2 2 3 NA ...
 $ stig3           : int  3 4 NA 2 3 NA 3 1 4 NA ...
 $ stig4           : int  3 3 NA 2 3 NA 2 4 4 NA ...
 $ stigma_post     : num  2.75 4 NA 2 2.75 NA 2.25 2.5 3.5 NA ...
 $ mhl_post        : int  7 9 NA 13 10 NA 13 11 12 NA ...
 $ help_intent     : int  4 5 NA 4 5 NA 4 6 4 NA ...
 $ sought_help     : int  0 1 NA 0 0 NA 0 1 0 NA ...
 $ sleep_hrs       : num  6.4 8.5 10 8.9 9.2 10.1 7.5 6.6 9.2 6.2 ...
 $ counselor_visits: int  0 0 7 0 5 6 0 0 0 1 ...
```



Check what you see against what you expect:

- **600 rows:** one per student? Check that every ID is unique: `sum(duplicated(survey$student_id))` = 0. ✓
- **Types:** numbers should be `num` or `int`; categories `chr` or `Factor`. `first_gen` is `logi` (TRUE/FALSE). A rating stored as text would be a problem to fix first.



::: {.qlook}
**What to look for: reading `str()`**

`str()` prints one line per variable: its **name**, its **type** (after the colon) and its **first few values**.

- **The top line:** "600 obs. of 20 variables" means 600 rows (students) and 20 columns. Is that the number of people you expected?
- **Types:** `num`/`int` = numbers, `chr` = text, `logi` = TRUE/FALSE, `Factor` = categories. A **number stored as `chr`** is the most common problem: usually a typo like "eight" or "7 hrs" somewhere in the column.
- **First values:** do they look sensible? Ratings should be small whole numbers, IDs should look like IDs, and `NA` near the start means missing values to count in Step 2.

:::

- **Design:** how many students per school and condition?



```{.r}
survey |> count(condition)                          # students per condition
```



```{.output}
  condition   n
1   control 300
2     CRMHL 300
```



```{.r}
survey |> count(school_id, condition) |> head(6)    # first 6 schools: each is in one condition
```



```{.output}
  school_id condition  n
1       S01   control 30
2       S02   control 30
3       S03     CRMHL 30
4       S04   control 30
5       S05   control 30
6       S06   control 30
```



So 600 students in 20 schools, with every school entirely in **one** condition. That's an important fact for later: students are **nested** in schools, and the program was given to whole schools (Chapter 28 handles this).
:::

::: {.qstep}
**Keep a codebook.** For every variable, write down what it means, its possible values and its units. Ours: `help_intent` is a 1–7 rating (higher = more willing), stigma scores run 1–5 (higher = more stigma), knowledge (`mhl_`) is a 0–20 test score, sleep is in hours, and `counselor_visits` is a count. You'll need this to recognize impossible values.
:::

::: {.qnote}
**Analogy:** before cooking, read the ingredient labels. You want to know what's in each jar, and whether anything is past its date, before it goes into the pot.
:::
::::

## Page 3: Step 2 · Find the missing values

:::: {.qpage}
::: {.qstep}
Next, count what's missing in every column:



```{.r}
colSums(is.na(survey))          # number of missing values per variable
```



```{.output}
      student_id        school_id        condition 
               0                0                0 
           grade           gender    home_language 
               0                0                0 
       first_gen   family_support       stigma_pre 
               0                0                0 
         mhl_pre            stig1            stig2 
               0               36               36 
           stig3            stig4      stigma_post 
              36               36               36 
        mhl_post      help_intent      sought_help 
              36               65               36 
       sleep_hrs counselor_visits 
               0                0 
```



```{.r}
sum(complete.cases(survey))     # students with no missing values at all
```



```{.output}
[1] 535
```



Most variables are complete, but **36** students are missing every end-of-year item, and **65** are missing `help_intent`. Only 535 of 600 students have everything.

**Notice, then ask.** Are the same 36 students missing all the end-of-year measures? Here the answer is yes: 36 students skipped the whole end-of-year survey (they were probably absent that day), while 29 others answered the survey but skipped just the willingness question.


::: {.qlook}
**What to look for: missing values**

- **How many?** A few percent missing is common; above about 10–20% in an important variable deserves a careful plan (Chapter 29).
- **Which variables?** Missingness concentrated in one block (here, all the end-of-year items) usually has one cause, like absence on survey day.
- **Who?** Compare the people with and without missing values on things you **do** know about them (condition, start-of-year scores). Similar groups suggest the gaps are close to random; different groups mean dropping them could bias your results.
- **Hidden missing values:** codes like 999, −99 or blank text aren't counted by `is.na()`. A maximum of 999 in `describe()` is a missing-value code, not a real score.

:::

:::

::: {.qstep}
**Is the missingness random?** Compare who is missing with who isn't:



```{.r}
survey <- survey |> mutate(missing_end = is.na(stigma_post))      # TRUE if they missed the end-of-year survey
survey |> count(condition, missing_end)                             # missing by condition
```



```{.output}
  condition missing_end   n
1   control       FALSE 281
2   control        TRUE  19
3     CRMHL       FALSE 283
4     CRMHL        TRUE  17
```



```{.r}
survey |>
  group_by(missing_end) |>
  summarise(stigma_pre = mean(stigma_pre), mhl_pre = mean(mhl_pre))   # start-of-year scores
```



```{.output}
# A tibble: 2 × 3
  missing_end stigma_pre mhl_pre
  <lgl>            <dbl>   <dbl>
1 FALSE             2.88    9.83
2 TRUE              2.97    9.56
```



If missing students differed a lot at the start of the year (say, much higher stigma), dropping them would bias the results. Here the start-of-year means are similar for the two groups, which is reassuring. Chapter 29 covers what to do when missingness isn't random.
:::

::: {.qnote}
**Analogy:** gaps in a photo album. A few missing photos scattered at random barely matter; if every photo from one summer is gone, the album tells a misleading story about that year.
:::
::::

## Page 4: Step 3 · Look at each variable on its own

::: {.qwords}
**New words on this page**

- **Continuous:** Can take any value in a range, like hours of sleep (7.25, 7.3, ...).
:::

:::: {.qpage}
::: {.qstep}
**Numerical variables.** For each one, get a summary and a picture. `psych::describe()` gives most of what you need at once:



```{.r}
survey |>
  select(help_intent, stigma_post, mhl_post, sleep_hrs, counselor_visits) |>
  psych::describe() |>
  select(n, mean, sd, median, min, max, skew) |>
  round(2)
```



```{.output}
                   n  mean   sd median min max  skew
help_intent      535  4.76 1.29   5.00 1.0   7 -0.12
stigma_post      564  2.65 0.72   2.75 1.0   5  0.04
mhl_post         564 11.28 3.67  11.00 0.0  20 -0.08
sleep_hrs        600  7.91 1.19   7.90 4.5  12  0.18
counselor_visits 600  1.37 2.44   0.00 0.0  20  3.13
```




::: {.qlook}
**What to look for: reading a summary table**

Read each column with a question in mind:

- **n:** how many students have a value. *Look for:* fewer than expected? That's missing data (Step 2).
- **mean and median:** the average and the middle value. *Look for:* close together means roughly symmetrical. Mean much **bigger** than the median means a long tail to the right (a few very high values); much **smaller** means a tail to the left.
- **sd:** the typical distance from the mean. *Look for:* compare it with the range of the scale (an SD of 1.2 on a 1–7 scale is moderate spread). An SD bigger than the mean, for a variable that can't go below 0, signals strong skew.
- **min and max:** the smallest and largest values. *Look for:* anything **outside the possible range** is an error (a 0 or 8 on a 1–7 scale, or 25 hours of sleep). Inside the range but extreme? Worth a look.
- **skew:** lopsidedness, where 0 = symmetrical. *Look for:* roughly −1 to +1 is mild; beyond ±1 is clearly skewed; beyond ±2 is very skewed.

**In our table:** every n matches Step 2 ✓. All values are inside their possible ranges: `help_intent` runs 1–7 and sleep 4.5–12 hours (possible, though 12 hours is worth a look). Mean and median are close for everything except counselor visits: mean 1.37, median 0, SD (2.44) bigger than the mean, and skew 3.13. That's **strongly right-skewed**.
:::

:::

::: {.qstep}
**Always look, not just summarize.** Histograms of several variables side by side:



```{.r}
long <- survey |>
  select(help_intent, stigma_post, mhl_post, sleep_hrs, counselor_visits) |>
  pivot_longer(everything(), names_to = "variable", values_to = "value") |>   # stack the 5 columns
  drop_na()
ggplot(long, aes(value)) + geom_histogram(bins = 20, fill = blue, colour = "white") +
  facet_wrap(~variable, scales = "free", ncol = 2) + labs(x = NULL, y = "Students")
```



![Distributions of five variables. Sleep is bell-shaped; counselor visits pile up at 0 with a long right tail.](figures/ch04b-eda_hists-1.png)



What the pictures add: `help_intent` is a 1–7 rating, so it has only 7 bars, a reminder it's not truly continuous. Counselor visits is a count with 326 students (54%) at zero; a mean is a poor summary, and tests that assume normality need care (Chapter 11, Chapter 21).


::: {.qlook}
**What to look for: reading a histogram**

A histogram's bars show how many students fall in each range of values. Describe it with **shape, center, spread and oddities**:

- **Shape:** one hump in the middle (**symmetrical**, like sleep)? A long tail to the right (**right-skewed**, like counselor visits) or left (**left-skewed**)? Two humps (**bimodal**), which often means two different groups mixed together?
- **Center:** where's the middle of the pile? Does it match the mean and median in the summary?
- **Spread:** are the bars bunched tightly or spread wide?
- **Oddities:**
  - **a pile-up at the lowest or highest possible value** (a **floor** or **ceiling** effect: the scale may be too easy or too hard to show differences)
  - **gaps** with no students at all
  - **spikes** at round numbers (people rounding: "8 hours")
  - **lone bars far from the rest** (possible outliers or typos)

**Tip:** the number of bars (`bins`) changes the picture. Try a couple of settings before deciding what the shape is.
:::

:::

::: {.qstep}
**Categorical variables.** Counts and percentages:



```{.r}
survey |> count(home_language)
```



```{.output}
  home_language   n
1       English 210
2         Other  64
3       Spanish 195
4       Tagalog  66
5    Vietnamese  65
```



```{.r}
survey |> count(gender) |> mutate(percent = round(100 * n / sum(n), 1))
```



```{.output}
     gender   n percent
1       boy 276    46.0
2      girl 302    50.3
3 nonbinary  22     3.7
```



Look for **rare categories**: only 22 students are nonbinary. That's too few for reliable group comparisons, so many analyses in this book compare boys and girls only, while noting that nonbinary students are left out. Decisions like this should be written down.


::: {.qlook}
**What to look for: counts of categories**

- **Unexpected categories:** "girl", "Girl" and "girl " counted separately mean a cleaning problem (Chapter 0.4).
- **Rare categories:** groups with only a handful of people give unreliable averages. Decide (and report) whether to combine them, analyze them separately with caution, or leave them out.
- **Balance:** very unequal group sizes matter for some tests (Chapters 15 and 17).

:::

:::

::: {.qnote}
**Analogy:** meeting a new class one student at a time before seating them in groups. You learn who is quiet, who is unusual and who might need special attention.
:::
::::

## Page 5: A worked example by hand: the five-number summary and outlier fences



:::: {.qpage}
::: {.qstep}
::: {.qstudy}
**Nine students' counselor visits**

The first eight students plus the student with the most visits: 0, 0, 7, 0, 5, 6, 0, 0, 20.
:::

**Sort them:** 0, 0, 0, 0, 0, 5, 6, 7, 20.

**The five-number summary:**

- **Minimum:** 0
- **Q1 (25th percentile):** 0
- **Median:** the middle (5th of 9) value: 0
- **Q3 (75th percentile):** 6
- **Maximum:** 20

(R's `quantile()` finds Q1 and Q3 by interpolating between values; different software uses slightly different rules, so hand answers can differ a little.)
:::

::: {.qstep}
**Outlier fences (Tukey's rule).** The interquartile range is IQR = Q3 − Q1 = 6 − 0 = 6. A value is a possible outlier if it's more than 1.5 IQRs beyond the box:

- Lower fence: Q1 − 1.5 × IQR = 0 − 1.5 × 6 = -9
- Upper fence: Q3 + 1.5 × IQR = 6 + 1.5 × 6 = **15**

The value 20 is beyond the upper fence, so it's flagged. Boxplots draw these fences automatically: points beyond the whiskers are the flagged values.

**For all 600 students:** Q1 = 0, Q3 = 2, so the upper fence is 2 + 1.5 × 2 = 5, and **36** students are flagged.



```{.r}
v <- survey$counselor_visits
q <- quantile(v, c(.25, .75)); fence <- q[2] + 1.5 * diff(q)
c(upper_fence = unname(fence), flagged = sum(v > fence))
```



```{.output}
upper_fence     flagged 
          5          36 
```



```{.r}
boxplot.stats(v)$stats              # R's five numbers for the boxplot (whisker ends, hinges, median)
```



```{.output}
[1] 0 0 0 2 5
```



**Flagged doesn't mean wrong.** In a skewed count like this, many students beyond the fence are real: some students really do see a counselor 10 or 20 times. Check flagged values against the codebook and the raw data; fix them only if they're errors, and never delete them just because they're inconvenient.
:::

::: {.qstep}
**How a boxplot shows all of this.** A boxplot draws the five-number summary and the fences in one picture. Here's one for all students' sleep:



![The parts of a boxplot, using all 600 students' sleep.](figures/ch04b-eda_boxanat-1.png)



::: {.qlook}
**What to look for: reading a boxplot**

- **The line inside the box** is the median: half the students are below it, half above.
- **The box** holds the middle 50% of students (Q1 to Q3). A **tall (or wide) box** means students differ a lot; a narrow box means they're similar.
- **The whiskers** reach to the most extreme values that are **not** outliers (inside the fences).
- **Dots beyond the whiskers** are flagged values: check them, but don't delete them automatically.
- **Symmetry:** a median in the middle of the box with equal whiskers suggests a symmetrical shape. A median close to one end, or one whisker much longer, means skew. For counselor visits, the box is squashed near 0 with a long upper whisker and many dots: strong right skew.
- **What a boxplot can't show:** two humps, gaps or how many students there are. Add the points (`geom_jitter()`) or a histogram when that matters.

:::
:::

::: {.qnote}
**Analogy:** the fences are like the "unusual activity" alerts on a bank card. An alert means "take a look," not "this is fraud."
:::
::::

## Page 6: Step 4 · Look at pairs of variables

::: {.qwords}
**New words on this page**

- **Homogeneity of variance:** Groups have about the same spread. Also called equal variances or homoscedasticity.
- **Matrix:** A grid of numbers handled as one object, like a small spreadsheet.
:::

:::: {.qpage}
::: {.qstep}
**Numerical with numerical: a correlation matrix and scatterplots.** A correlation matrix shows every pair at once, a quick way to spot strong relationships (and redundant variables):



```{.r}
num <- survey |> select(family_support, stigma_post, mhl_post, help_intent, sleep_hrs)
round(cor(num, use = "pairwise.complete.obs"), 2)     # each pair uses the students who have both
```



```{.output}
               family_support stigma_post mhl_post
family_support           1.00       -0.17    -0.01
stigma_post             -0.17        1.00    -0.08
mhl_post                -0.01       -0.08     1.00
help_intent              0.12       -0.44     0.43
sleep_hrs                0.06       -0.03    -0.05
               help_intent sleep_hrs
family_support        0.12      0.06
stigma_post          -0.44     -0.03
mhl_post              0.43     -0.05
help_intent           1.00     -0.04
sleep_hrs            -0.04      1.00
```



The strongest links with willingness are stigma (r = −0.44) and knowledge (r = 0.43); sleep is unrelated to everything. But a correlation only measures **straight-line** relationships, so always look at the scatterplots too:



```{.r}
GGally::ggpairs(survey |> select(stigma_post, mhl_post, help_intent) |> drop_na(),
                lower = list(continuous = GGally::wrap("points", alpha = 0.25, position = position_jitter(0.05, 0.15))))
```



![A scatterplot matrix. Each panel plots two variables; the diagonal shows each variable's distribution.](figures/ch04b-eda_pairs-1.png)



Look for curves, clusters and stray points that a single r would hide.


::: {.qlook}
**What to look for: correlations and scatterplots**

**In the correlation matrix:**

- **Sign:** positive = the two rise together; negative = one rises as the other falls.
- **Size:** as a rough guide, about .1 is small, .3 medium and .5 or more large.
- **Very high correlations** (above about .9) between two predictors mean they measure nearly the same thing; using both in one model causes problems (Chapter 7).
- The diagonal is always 1 (each variable with itself); the top and bottom halves are mirror images, so read just one.

**In each scatterplot**, describe four things:

1. **Direction:** does the cloud slope up or down?
2. **Form:** a straight line, a curve, or no pattern? (A curve means r understates the relationship.)
3. **Strength:** a tight band (strong) or a loose cloud (weak)?
4. **Unusual points:** stray points far from the cloud, or separate clusters that suggest subgroups.

Rating scales like `help_intent` make points stack in rows; the small random "jitter" spreads them out so you can see how many students sit at each value.
:::

:::

::: {.qstep}
**Categorical with numerical: summaries and boxplots by group.**



```{.r}
survey |>
  filter(!is.na(help_intent)) |>
  group_by(condition) |>
  summarise(n = n(), mean = mean(help_intent), sd = sd(help_intent), median = median(help_intent))
```



```{.output}
# A tibble: 2 × 5
  condition     n  mean    sd median
  <fct>     <int> <dbl> <dbl>  <dbl>
1 control     272  4.47  1.29      4
2 CRMHL       263  5.06  1.23      5
```



```{.r}
survey |>
  filter(!is.na(help_intent)) |>
  ggplot(aes(condition, help_intent)) +
  geom_boxplot(fill = c(orange, blue), alpha = .4, outlier.shape = NA) + geom_jitter(width = .15, height = .15, alpha = .25) + labs(x = NULL, y = "Willingness (1-7)")
```



![Willingness to seek help by condition.](figures/ch04b-eda_grp-1.png)




::: {.qlook}
**What to look for: boxplots by group**

Each box summarizes one group (see the boxplot guide on the page before):

- **Compare the middle lines (medians):** which group is higher, and by how much compared with the height of the boxes?
- **Compare the boxes:** a lot of overlap means the groups are similar for most students, even if the medians differ.
- **Compare the heights of the boxes (spread):** very different spreads matter for tests that assume equal variances.
- **Look at the dots beyond the whiskers:** possible outliers in each group.

Here the CRMHL box sits a little higher, but the boxes overlap a lot: a modest difference, worth testing.
:::

**Categorical with categorical: a cross-table with row percentages.**



```{.r}
survey |>
  filter(!is.na(sought_help)) |>
  count(condition, sought_help) |>
  group_by(condition) |>
  mutate(percent = round(100 * n / sum(n), 1))        # % within each condition
```



```{.output}
# A tibble: 4 × 4
# Groups:   condition [2]
  condition sought_help     n percent
  <fct>           <int> <int>   <dbl>
1 control             0   212    75.4
2 control             1    69    24.6
3 CRMHL               0   173    61.1
4 CRMHL               1   110    38.9
```




::: {.qlook}
**What to look for: cross-tables**

- **Compare percentages, not counts.** Groups of different sizes make raw counts misleading. Use percentages **within** each group (here, within each condition).
- **Read across the groups:** 39% of CRMHL students sought help vs 25% of control students. A gap like that is a question to test.
- **Watch for tiny cells:** a category with only a few people gives unstable percentages.

:::


Each of these is a **question for later**, not a conclusion yet: Does CRMHL raise willingness? (Chapter 13.) Is help-seeking related to condition? (Chapter 14.)
:::

::: {.qnote}
**Analogy:** after meeting students one at a time, you watch who sits with whom. Pairs reveal relationships no single student shows.
:::
::::

## Page 7: Step 5 · Look at groups and clusters

::: {.qwords}
**New words on this page**

- **Interaction:** When the effect of one factor depends on another, like a program that helps one group more than another.
- **Multilevel model:** A model for grouped data (students in schools) that knows schoolmates are a bit alike.
:::

:::: {.qpage}
::: {.qstep}
Our students come in **schools**. Do schools differ? Plot each school's mean, coloured by condition:



```{.r}
sm <- survey |>
  group_by(school_id, condition) |>
  summarise(stigma_post = mean(stigma_post, na.rm = TRUE), .groups = "drop") |>
  mutate(school_id = reorder(school_id, stigma_post))       # sort schools by their mean
ggplot(sm, aes(school_id, stigma_post, colour = condition)) + geom_point(size = 3) +
  scale_colour_manual(values = c(orange, blue)) + labs(x = "School", y = "Mean stigma", colour = NULL) +
  theme(axis.text.x = element_text(angle = 90, size = 7))
```



![Mean end-of-year stigma for each of the 20 schools, sorted. CRMHL schools (blue) cluster at the low end, but the two groups overlap.](figures/ch04b-eda_sch-1.png)



Two things to notice:

1. CRMHL schools tend to have lower stigma: a pattern worth testing.
2. Schools differ **within** each condition too. Students in the same school are more alike than students from different schools, so the 600 students aren't 600 independent pieces of information. Ignoring that would make tests too confident (Chapter 28).


::: {.qlook}
**What to look for: group means and clusters**

- **Do the groups separate?** If all the blue points sat below all the orange ones, the conditions would differ strongly. Overlap means the difference is modest compared with differences between schools.
- **How spread out are the clusters?** Big differences between schools within a condition mean school matters, which calls for multilevel models.
- **Any single cluster far from the rest?** One school with very different results deserves a closer look (a data problem, or something special about that school).

:::

:::

::: {.qstep}
**Look for patterns that change across groups.** A relationship can differ by group, or even reverse (Simpson's paradox, Chapter 0.1). Check the stigma–willingness relationship within each condition:



```{.r}
survey |>
  drop_na(stigma_post, help_intent) |>
  ggplot(aes(stigma_post, help_intent)) +
  geom_jitter(width = .03, height = .15, alpha = .25) + geom_smooth(method = "lm", se = FALSE, colour = red) +
  facet_wrap(~condition) + labs(x = "Stigma", y = "Willingness")
```



![Stigma and willingness, separately for each condition. The downward slope is similar in both.](figures/ch04b-eda_split-1.png)





```{.r}
survey |>
  group_by(condition) |>
  summarise(r = cor(stigma_post, help_intent, use = "complete.obs"))
```



```{.output}
# A tibble: 2 × 2
  condition      r
  <fct>      <dbl>
1 control   -0.422
2 CRMHL     -0.375
```



The relationship is similar in both groups, so there's no sign that it depends on condition. If the lines had looked very different, that would suggest an interaction to test (Chapter 17).


::: {.qlook}
**What to look for: panels side by side**

- Use the **same axes** in every panel so they can be compared fairly.
- **Compare the slopes:** similar slopes mean the relationship is the same in each group; different slopes (or opposite directions) suggest an interaction.
- **Compare where the clouds sit:** one group's cloud higher or lower overall is a group difference.

:::

:::

::: {.qnote}
**Analogy:** a store's total sales can look flat while one branch is booming and another is struggling. Always look at the branches, not just the total.
:::
::::

## Page 8: Step 6 · Check unusual cases, and write down what you found

:::: {.qpage}
::: {.qstep}
**Unusual cases.** An easy screen for numerical variables is the z-score: values more than 3 SDs from the mean are rare in roughly normal data.



```{.r}
survey |>
  mutate(z = (sleep_hrs - mean(sleep_hrs)) / sd(sleep_hrs)) |>   # sleep as z-scores
  filter(abs(z) > 3) |>                                          # more than 3 SDs from the mean
  select(student_id, grade, sleep_hrs, z)
```



```{.output}
  student_id grade sleep_hrs        z
1      ID077     7      12.0 3.447454
2      ID519     6      11.8 3.278716
```



2 students sleep unusually little or much. Possible values? Yes (4.5 and 12 hours happen). Errors? Check the raw file. If they're real, keep them, and later check whether the results change without them (a **sensitivity analysis**).

Some cases are only unusual **in combination**: a student with very high knowledge but very low willingness, say. These show up as stray points in scatterplots, or with regression diagnostics (Chapter 7).
:::

::: {.qstep}
**Write down what you found.** EDA ends with notes, not a p-value. For our survey:

1. 600 students in 20 schools; the program was given to whole schools (nesting matters).
2. 36 students missed the end-of-year survey; their start-of-year scores look similar to everyone else's.
3. Sleep is roughly normal; willingness is a 7-point rating; counselor visits are heavily skewed with many zeros.
4. Only 22 nonbinary students: too few for separate comparisons.
5. CRMHL students seem to have lower stigma and more willingness; stigma and willingness are linked (r ≈ −0.4) in both conditions.

**Questions to test properly:** Does CRMHL lower stigma and raise willingness (Chapters 13, 16, 28)? Is help-seeking related to condition (Chapter 14)? Does the program work through lowering stigma?

**Decisions to report:** which students were left out and why, how missing values were handled, and which patterns were found by exploring rather than predicted.
:::

::: {.qnote}
**Analogy:** a scout's report before a match: what the field is like, who's injured, what to watch for. The match itself (the tests) comes next, and the report shapes the game plan.
:::
::::

## Page 9: Practice problems



**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. The statistician who made exploratory data analysis famous was \_\_\_\_\_.</summary><div>John Tukey</div></details>

<details class="check"><summary>b. EDA \_\_\_\_\_ hypotheses; confirmatory analysis \_\_\_\_\_ them.</summary><div>suggests (generates); tests</div></details>

<details class="check"><summary>c. The five-number summary is the minimum, \_\_\_\_\_, median, \_\_\_\_\_ and maximum.</summary><div>Q1 (25th percentile); Q3 (75th percentile)</div></details>

<details class="check"><summary>d. Tukey's upper outlier fence is \_\_\_\_\_.</summary><div>Q3 + 1.5 × IQR</div></details>

<details class="check"><summary>e. A correlation matrix only shows \_\_\_\_\_ relationships, so also look at \_\_\_\_\_.</summary><div>straight-line (linear); scatterplots</div></details>

<details class="check"><summary>f. A flagged outlier should be deleted only if \_\_\_\_\_.</summary><div>it's an error (checked against the raw data and codebook), never just because it's inconvenient</div></details>

<details class="check"><summary>g. Re-running an analysis with and without unusual cases is called a \_\_\_\_\_.</summary><div>sensitivity analysis</div></details>

**2. Explore knowledge.** For `mhl_pre` and `mhl_post`: give the n, mean, median, SD, min and max, and describe their shapes. Are any values outside the possible 0–20 range?

<details class="check"><summary>Answer</summary><div>



`survey |> select(mhl_pre, mhl_post) |> psych::describe()`: start of year *n* = 600, *M* = 9.82, median = 10, *SD* = 2.91, range 1–20; end of year *n* = 564, *M* = 11.28, median = 11, *SD* = 3.67, range 0–20. Both are roughly symmetrical (skew 0.05 and −0.08), and all values are inside 0–20.

</div></details>

**3. Outlier fences.** Find the upper Tukey fence for `sleep_hrs`, and count the students beyond either fence.

<details class="check"><summary>Answer</summary><div>



Q1 = 7.1, Q3 = 8.8, IQR = 1.7. Fences: 4.55 and 11.35 hours. 3 students fall outside (`sum(s < lo | s > hi)`): all are possible values, so they stay in.

</div></details>

**4. Groups.** Make a table of mean willingness by grade and condition. Does any pattern suggest a question to test later?

<details class="check"><summary>Answer</summary><div>



`survey |> group_by(grade, condition) |> summarise(mean = mean(help_intent, na.rm = TRUE))`:

| Grade | Control | CRMHL |
|---|---|---|
| 6 | 4.56 | 5.21 |
| 7 | 4.53 | 4.81 |
| 8 | 4.33 | 5.17 |

CRMHL is higher in every grade, but the gap ranges from 0.28 to 0.84 points. A question to test (Chapter 17): does the program's effect really differ by grade, or is that just chance? Because we found it by exploring, we'd report it as exploratory or test it on new data.

</div></details>

## Summary

- **Exploratory data analysis (EDA)** means getting to know your data before testing anything: looking for patterns, problems and questions. It **suggests** hypotheses; confirmatory analysis **tests** them. A pattern found by exploring must be checked on new data or reported as exploratory.
- Work in order: (1) **structure** (`dim()`, `str()`, unique IDs, design, codebook); (2) **missing values** (`colSums(is.na())`, who is missing, and whether they differ); (3) **one variable at a time** (`psych::describe()`, histograms, counts for categories, rare categories); (4) **pairs** (correlation matrix plus scatterplots, summaries and boxplots by group, cross-tables); (5) **groups and clusters** (schools, patterns within groups); (6) **unusual cases**; (7) **notes**.
- The **five-number summary** (min, Q1, median, Q3, max) and **Tukey's fences** (Q1 − 1.5 × IQR, Q3 + 1.5 × IQR) flag possible outliers. Flagged doesn't mean wrong: check against the raw data, fix only errors, and run a **sensitivity analysis**.
- Always **look** as well as summarize: a correlation or a mean can hide curves, clusters, skew and gaps.
- Write down what you found, which questions to test, and every decision about dropping cases or handling missing data.

::: {.qnext}
**Next chapter:** Chapter 6 shows how to measure how two variables move together with Pearson's correlation.

[Go to Chapter 6 →](05-pearson-correlation.html)
:::
