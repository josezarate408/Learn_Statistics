

Every test since Chapter 10 has been about **numerical** variables: means, correlations, variances. But many variables are **categorical**: home language, whether a student sought help, a willingness rating grouped into bands. For these, the data are **frequencies**: how many cases fall into each category. The **chi-square (χ²) statistic** tests hypotheses about frequencies.

::: {.qnote}
**The whole chapter in one breath:** χ² compares the frequencies you **observed** (f~O~) with the frequencies you'd **expect** (f~E~) if H₀ were true: χ² = Σ(f~O~ − f~E~)² ÷ f~E~. The **goodness-of-fit** test asks whether one variable's frequencies match a stated pattern; the **contingency table** test asks whether two categorical variables are related. **Cramér's V** measures the strength of a relationship.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** Is a student's home language related to whether they sought help?

**The variables we'll use:**

- `home_language`: main language spoken at home. *Coded:* English, Spanish, Tagalog, Vietnamese, Other
- `sought_help`: whether the student actually went for help. *Coded:* 0 = no, 1 = yes

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |home_language | sought_help|
|:----------|:-------------|-----------:|
|ID001      |Spanish       |           0|
|ID002      |English       |           1|
|ID003      |English       |          NA|
|ID004      |Tagalog       |           0|
|ID061      |English       |           0|
|ID062      |Spanish       |           0|
|ID063      |English       |           0|
|ID064      |English       |           1|


:::

::: {.qroad}
**The steps in this chapter.** You'll meet the chi-square test of independence and chi-square goodness-of-fit test. Every one of them is done in the same order:

1. **Name your variables:** which is the outcome, and is it a number or a category? *(Pages 4, 5)*
2. **Look at the data before testing:** check the variable types, the shape (normal, or a large sample), outliers, and that each student is counted once. *(Page 3)*
3. **Run the test** in R. *(Pages 4, 6)*
4. **Read the results:** the test value, p-value and confidence interval, then the effect size. *(Pages 4, 6)*
5. **Write it up.** *(Page 6)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how a test works rather than a step you do. The last page answers these questions with our real data, following the steps one by one, with the R code and output for each test.
:::

## Page 1: Idea · Parametric and non-parametric tests, and where χ² comes from

::: {.qwords}
**New words on this page**

- **Contingency table:** A table counting people in each combination of two categories.
:::

:::: {.qpage}
::: {.qstep}
Most tests in this book are **parametric**: they test hypotheses about population **parameters** (like μ or p), and they assume things about the populations, like normality and equal variances. **Non-parametric** tests test hypotheses about the **shapes** of distributions, or make fewer assumptions. You met one already: the Wilcoxon signed-rank test (Chapter 13). Chi-square is another.

The data for χ² are **counts in categories**. Its two main uses:

- **Goodness of fit** (or **one-way χ²**): does the distribution of cases across the categories of **one** variable match a hypothesized distribution?
- **Contingency table** (or **two-way χ²**): are **two** categorical variables related ("contingent" on each other)?

:::

::: {.qstep}
**Where χ² comes from.** Despite being used for categories, χ² is related to the z score. For a normal population, pick one score and square its z score:

$$\chi^2 = z^2 = \frac{(X - \mu)^2}{\sigma^2}$$

For example, with μ = 50 and σ = 10, a score of 42 gives χ² = (42 − 50)² ÷ 10² = 64 ÷ 100 = 0.64. Since z scores are squared, **χ² is never negative**.

χ² values can be **added up**. Take samples of n scores, square each z score, and sum them: that sum is also a χ², with **df = n**. Its sampling distribution changes shape with df:



![Sampling distributions of χ² for df = 1, 2, 6 and 10. With more df, the curve moves right and becomes more symmetrical.](figures/ch20-c20_dist-1.png)



- **df = 1:** extremely skewed. Most squared z scores are near 0, because most z scores are near 0; a χ² of 4 or more (a z beyond ±2) is rare.
- **df = 2:** still highly skewed.
- **df > 2:** the curve has a peak (its mode) at df − 2, and its **mean equals df**.
- As df grows, the χ² distribution approaches a **normal** curve.

:::

::: {.qnote}
**Analogy:** squaring z scores is like measuring how far darts land from the bullseye without caring which direction. Add up several throws, and the total distance grows with the number of throws.
:::
::::

<details class="check"><summary>Why can χ² never be negative?</summary><div>It's built from squared z scores (or squared differences), and squares are never negative.</div></details>

## Page 2: Idea · From z² to frequencies

::: {.qwords}
**New words on this page**

- **Expected count:** How many people you'd expect in a cell if the two variables were unrelated.
:::

:::: {.qpage}
::: {.qstep}
::: {.qstudy}
**More than half?**

About a third of our students speak English at home. Suppose a principal claims that in the district, students who speak a language other than English at home make up **exactly half** (made up for this example). We pick 16 students at random:



```{.r}
set.seed(21)
h16 <- sample(survey$home_language, 16)     # 16 random students' home languages
sum(h16 != "English")                       # how many speak another language at home
```



```{.output}
[1] 12
```



12 of 16 speak another language at home. H₀: p = .50; H~A~: p ≠ .50; α = .05.
:::
:::

::: {.qstep}
**The z² way.** If H₀ is true, the number of "other language" students in samples of 16 has (from the binomial distribution, Chapter 9) mean np = 16 × .50 = 8 and variance npq = 16 × .50 × .50 = 4. So

$$\chi^2 = z^2 = \frac{(12 - 8)^2}{4} = 4.00$$

**The frequency way.** Call the expected frequency **f~E~** (here 8) and the observed frequency **f~O~**. The same quantity can be written for each **category** and summed:

| | Other language | English |
|---|---|---|
| Observed (f~O~) | 12 | 4 |
| Expected (f~E~) | 8 | 8 |
| (f~O~ − f~E~)² ÷ f~E~ | 2.00 | 2.00 |

$$\chi^2 = \sum\frac{(f_O - f_E)^2}{f_E} = 2.00 + 2.00 = 4.00$$

This is **Pearson's chi-square**, after Karl Pearson, who invented it. It works for any number of categories.
:::

::: {.qstep}
**Degrees of freedom.** There are two categories, but only **one** of the (f~O~ − f~E~) discrepancies is free: if "other language" is 4 above expected, English must be 4 below. So df = 1. For df = 1, the cut-off at α = .05 is:



```{.r}
qchisq(0.95, df = 1)        # the chi-square cut-off for alpha = .05, df = 1
```



```{.output}
[1] 3.841459
```



χ² = 4.00 is bigger than 3.84, so we **reject H₀**. (Notice that 3.84 = 1.96²: with df = 1, χ² is just z².)

**Yates's correction for continuity.** With df = 1, many statisticians subtract .5 from each |f~O~ − f~E~| before squaring, to better fit the smooth χ² curve to these whole-number counts: χ² = Σ(|f~O~ − f~E~| − .5)² ÷ f~E~ = 3.06. That's what R's `chisq.test()` does by default for 2 × 2 tables. Here the corrected value no longer exceeds the cut-off, so the conclusion depends on which version you use. With a sample this small, the cautious choice is the corrected one; a bigger sample would settle it.
:::

::: {.qnote}
**Analogy:** χ² is a "surprise meter." Each category adds how surprising its count is compared with what H₀ predicted; small surprises add a little, big ones add a lot.
:::
::::

## Page 3: Step 2 · Assumptions of χ²

:::: {.qpage}
::: {.qstep}
1. **The sample is a random sample** of the population of interest. (Often not strictly true, as with our survey's students.)
2. **The frequencies are independent of one another.** Each case contributes **only one** count to the table. Counting the same student twice, say once in each of two semesters, breaks this rule.
3. **The (f~O~ − f~E~) discrepancies are normally distributed** in the population. With random sampling and large samples, this tends to hold. With small expected frequencies, the discrepancies are skewed and lumpy (they change in whole steps), and the smooth χ² curve fits badly.

**Rules of thumb for small expected frequencies:**

- **df = 1:** every f~E~ should be at least **5**.
- **df > 1:** no more than **1 in 5** of the expected frequencies should be below 5 (and none near 0).

If these fail, the answer is a bigger sample, combining ("collapsing") categories, or an exact test (like Fisher's exact test for 2 × 2 tables, `fisher.test()`).
:::

::: {.qnote}
**Analogy:** small expected counts are like judging a basketball player's shooting from 3 shots. One lucky or unlucky shot swings the percentage wildly.
:::
::::

## Page 4: Step 3 · The goodness-of-fit test

:::: {.qpage}
::: {.qstep}
The **goodness-of-fit** χ² tests H₀ that the cases in a population are distributed across two or more categories in a stated pattern. Since populations are assumed to be very large, the hypotheses are written as **proportions**.

::: {.qstudy}
**Does our school look like the district?**

A district report (made up for this example) says its students' home languages are: English 45%, Spanish 25%, Tagalog 10%, Vietnamese 10%, other 10%. A researcher draws a random sample of 150 of our students. Does their distribution fit the district's?

- **H₀:** p(English) = .45, p(Other) = .10, p(Spanish) = .25, p(Tagalog) = .10, p(Vietnamese) = .10
- **H~A~:** the proportions are not as stated in H₀
- α = .05



```{.r}
set.seed(150)
h150 <- sample(survey$home_language, 150)    # a random sample of 150 students
table(h150)
```



```{.output}
h150
   English      Other    Spanish    Tagalog Vietnamese 
        49         18         50         16         17 
```


:::
:::

::: {.qstep}
**By hand.** Each expected frequency is n × the H₀ proportion. They don't have to be whole numbers.

| Language | f~O~ | f~E~ | f~O~ − f~E~ | (f~O~ − f~E~)² | (f~O~ − f~E~)² ÷ f~E~ |
|---|---|---|---|---|---|
| English | 49 | 150 × .45 = 67.5 | −18.5 | 342.25 | 5.07 |
| Other | 18 | 150 × .10 = 15.0 | 3.0 | 9.00 | 0.60 |
| Spanish | 50 | 150 × .25 = 37.5 | 12.5 | 156.25 | 4.17 |
| Tagalog | 16 | 150 × .10 = 15.0 | 1.0 | 1.00 | 0.07 |
| Vietnamese | 17 | 150 × .10 = 15.0 | 2.0 | 4.00 | 0.27 |
| **Total** | 150 | 150 | 0 | | **χ² = 10.17** |

**df for a goodness-of-fit test = number of categories − 1** = 5 − 1 = 4 (once four discrepancies are known, the fifth is fixed, because they must add to 0).



```{.r}
qchisq(0.95, df = 4)     # cut-off for alpha = .05
```



```{.output}
[1] 9.487729
```



χ² = 10.17 exceeds 9.49, so we **reject H₀**: our school's language mix differs from the district's. Where does the difference come from? Look at the last column: the biggest contributions come from English and Spanish. Our sample has fewer English speakers and more Spanish speakers than the district profile predicts. (Like the F ratio, χ² is an overall test; there's no simple built-in pairwise follow-up, but the contributions show where the action is.)

**Rule of thumb check:** with df = 4, no more than 1 in 5 expected frequencies should be below 5. The smallest here is 15.0. ✓
:::

::: {.qstep}
**In R**, give `chisq.test()` the observed counts and the H₀ proportions:



```{.r}
obs <- table(factor(h150, levels = c("English", "Other", "Spanish", "Tagalog", "Vietnamese")))
chisq.test(obs, p = c(.45, .10, .25, .10, .10))       # goodness of fit
```



```{.output}

	Chi-squared test for given probabilities

data:  obs
X-squared = 10.17, df = 4, p-value = 0.03765
```



**Writing it up:** A χ² goodness-of-fit test compared the home languages of 150 randomly sampled students with the district's reported distribution, χ²(4, *N* = 150) = 10.17, *p* = .038.
:::

::: {.qnote}
**Analogy:** goodness of fit is like checking whether a bag of mixed candy matches the label's percentages. A few off is normal; way off means the label (H₀) is wrong for this bag.
:::
::::

::: {.qtip}
**Tip:** `chisq.test(table)$expected` shows the expected count for every cell. Check that most are 5 or more before trusting the test.
:::

## Page 5: Step 3 · The contingency table test

:::: {.qpage}
::: {.qstep}
The **contingency table** χ² tests whether two categorical variables are **independent** (uncorrelated) or **related** ("contingent" on each other).

::: {.qstudy}
**Are condition and willingness related?**

We grouped willingness to seek help (1 to 7) into four bands: 1–3, 4, 5 and 6–7. Is the band a student falls in related to whether they were in CRMHL or control?

- **H₀:** condition and willingness band are unrelated
- **H~A~:** condition and willingness band are related
- α = .05



```{.r}
ct <- survey |>
  filter(!is.na(help_intent)) |>
  mutate(willing = cut(help_intent, c(0, 3, 4, 5, 7), labels = c("1-3", "4", "5", "6-7")))   # 4 bands
tab <- table(ct$condition, ct$willing)
addmargins(tab)                      # with row and column totals
```



```{.output}
         
          1-3   4   5 6-7 Sum
  control  61  79  71  61 272
  CRMHL    26  59  86  92 263
  Sum      87 138 157 153 535
```


:::
:::

::: {.qstep}
**Expected frequencies.** H₀ doesn't say directly how many students to expect in each cell, so we use the **whole sample's** distribution. Overall, 87 of 535 students (16.3%) are in the 1–3 band. If condition doesn't matter, we'd expect 16.3% of the 272 control students to be in that band too: 44.23. In general:

$$f_E = \frac{\text{row total} \times \text{column total}}{n}$$



```{.r}
round(chisq.test(tab)$expected, 2)      # expected count for every cell
```



```{.output}
         
            1-3     4     5   6-7
  control 44.23 70.16 79.82 77.79
  CRMHL   42.77 67.84 77.18 75.21
```



Then compute (f~O~ − f~E~)² ÷ f~E~ for every cell and add them up. For the top-left cell: (61 − 44.23)² ÷ 44.23 = 6.36. Summing all 8 cells gives **χ² = 24.55**.

**df for a contingency table = (R − 1)(C − 1)**, where R and C are the numbers of rows and columns: (2 − 1)(4 − 1) = **3**. Once the expected values are fixed, the row and column totals limit how many discrepancies are free: in each row, the last cell is determined by the others, and the second row is determined by the first.

The cut-off for df = 3 is `qchisq(0.95, 3)` = 7.81. χ² = 24.55 is far beyond it: **reject H₀**. Condition and willingness are related.
:::

::: {.qnote}
**Analogy:** expected frequencies are what you'd get if you dealt students into the cells by shuffling, ignoring which group they're in. χ² measures how far the real table is from a shuffled one.
:::
::::

<details class="check"><summary>A table has 3 rows and 5 columns. What are its df?</summary><div>(3 − 1)(5 − 1) = 8.</div></details>

## Page 6: Steps 4–7 · Contingency tables in R, and Cramér's V

::: {.qwords}
**New words on this page**

- **Cramér's V:** An effect size for chi-square, from 0 (no relationship) to 1 (perfect).
:::

:::: {.qpage}
::: {.qstep}


```{.r}
chisq.test(tab)                                 # contingency table chi-square
```



```{.output}

	Pearson's Chi-squared test

data:  tab
X-squared = 24.549, df = 3, p-value = 1.919e-05
```



```{.r}
round(prop.table(tab, margin = 1) * 100, 1)     # % within each row (condition)
```



```{.output}
         
           1-3    4    5  6-7
  control 22.4 29.0 26.1 22.4
  CRMHL    9.9 22.4 32.7 35.0
```



The row percentages show **where** the relationship comes from: CRMHL students are much more often in the top bands (5 and 6–7), and control students more often in the lowest band (1–3).

**Standardized residuals** point to the cells that differ most from expected (values beyond about ±2 stand out):



```{.r}
round(chisq.test(tab)$stdres, 2)
```



```{.output}
         
            1-3     4     5   6-7
  control  3.93  1.75 -1.68 -3.21
  CRMHL   -3.93 -1.75  1.68  3.21
```


:::

::: {.qstep}
**How strong is the relationship?** A significant χ² says the variables are related, not how strongly. **Cramér's V** runs from 0 (no association) to 1 (perfect association):

$$V = \sqrt{\frac{\chi^2}{n \times \min(R - 1, C - 1)}} = \sqrt{\frac{24.55}{535 \times 1}} = .214$$

where min(R − 1, C − 1) is the smaller of R − 1 and C − 1. V isn't a Pearson r and can't be used to make predictions, but as a rough guide: below .2 is weak, .2 to .4 moderate, .4 to .6 strong. Here V = .214: a moderate relationship.



```{.r}
sqrt(chisq.test(tab)$statistic / (sum(tab) * (min(dim(tab)) - 1)))     # Cramer's V
```



```{.output}
X-squared 
0.2142089 
```


:::

::: {.qstep}
**A graph:** bars of the row percentages make the comparison easy to see.



```{.r}
pp <- as.data.frame(prop.table(tab, margin = 1) * 100); names(pp) <- c("condition", "willing", "pct")
ggplot(pp, aes(willing, pct, fill = condition)) + geom_col(position = "dodge") + scale_fill_manual(values = c(orange, blue)) +
  labs(x = "Willingness band", y = "% of condition", fill = NULL)
```



![Percentage of each condition's students in each willingness band.](figures/ch20-c20_bar-1.png)



**Small expected frequencies.** If some cells had expected counts below 5, you could **collapse** categories (say, combine 1–3 and 4), but deciding which categories to combine after seeing the data is risky, a bit like running many t-tests. For a 2 × 2 table, `fisher.test()` gives an exact test.

**Writing it up (APA 7):**

> A 2 (condition) × 4 (willingness band) contingency table χ² showed that condition and willingness were related, χ²(3, *N* = 535) = 24.55, *p* < .001, Cramér's *V* = .214. CRMHL students were more likely than control students to be in the two highest willingness bands, and less likely to be in the lowest band.

Note that "the variables are related" and "the distribution of willingness differs between the conditions" say the same thing.
:::
::::

## Page 7: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. ANOVA is a \_\_\_\_\_ statistic, while χ² is a \_\_\_\_\_ statistic.</summary><div>parametric; non-parametric</div></details>

<details class="check"><summary>b. χ² is used to analyze \_\_\_\_\_ data.</summary><div>frequency (categorical)</div></details>

<details class="check"><summary>c. χ² is fundamentally defined as \_\_\_\_\_.</summary><div>z² (a squared z score, or a sum of them)</div></details>

<details class="check"><summary>d. The sampling distribution for χ² with df = 1 is heavily \_\_\_\_\_ skewed.</summary><div>positively</div></details>

<details class="check"><summary>e. When df > 2, the sampling distribution of χ² has a mode at \_\_\_\_\_ and its mean at \_\_\_\_\_.</summary><div>df − 2; df</div></details>

<details class="check"><summary>f. As df increases, the limiting shape of the χ² distribution is the \_\_\_\_\_.</summary><div>normal curve</div></details>

<details class="check"><summary>g. The independence assumption requires that each case contribute \_\_\_\_\_.</summary><div>only one frequency (count) to the table</div></details>

<details class="check"><summary>h. Another name for a χ² goodness-of-fit test is \_\_\_\_\_.</summary><div>a one-way χ²</div></details>

<details class="check"><summary>i. The sum of (f~O~ − f~E~) for any χ² analysis always equals \_\_\_\_\_.</summary><div>0</div></details>

<details class="check"><summary>j. χ² = 6.75 with df = 6. Can you reject H₀ at α = .05?</summary><div>No: the cut-off is `qchisq(0.95, 6)` = 12.59.</div></details>

<details class="check"><summary>k. A 4 × 4 × 3 contingency table has \_\_\_\_\_ df. (Careful!)</summary><div>A two-way table has (R − 1)(C − 1) df: a 4 × 3 table has 6. (The book's three-number label is a trick; a two-way table has only two dimensions.)</div></details>

<details class="check"><summary>l. In a contingency table, the f~E~'s are derived by assuming H₀ is true and using the \_\_\_\_\_.</summary><div>row and column totals of the whole sample</div></details>

<details class="check"><summary>m. If H₀ in a contingency table analysis is rejected, a measure of the strength of association is \_\_\_\_\_.</summary><div>Cramér's V</div></details>

**2. Grade distribution.** Our survey has students in grades 6, 7 and 8. Test H₀ that the three grades are equally common (1/3 each), with all 600 students.

<details class="check"><summary>Answer</summary><div>



`chisq.test(table(survey$grade))` (equal proportions is the default) gives χ²(2, *N* = 600) = 4.39, *p* = .111: no significant difference from equal.

</div></details>

**3. Gender and help-seeking.** For boys and girls, is gender related to whether students sought help (`sought_help`)? Give χ², df, p and Cramér's V.

<details class="check"><summary>Answer</summary><div>



`chisq.test(table(gender, sought_help), correct = FALSE)` gives χ²(1, *N* = 546) = 0.42, *p* = .519, *V* = .028. Gender and help-seeking aren't significantly related. (With the default Yates correction, χ² is a little smaller.)

</div></details>

**4. Home language and condition.** Were the home languages spread similarly across the CRMHL and control groups? Why would a researcher want to know?

<details class="check"><summary>Answer</summary><div>



χ²(4, *N* = 600) = 3.15, *p* = .534. The groups have similar language mixes, so home language is unlikely to explain differences between CRMHL and control. Checking that groups are similar on background variables is a routine step in program evaluations.

</div></details>

## Summary

- **Parametric** tests concern population parameters and assume things like normality; **non-parametric** tests, like χ², concern the shapes of distributions or make fewer assumptions.
- χ² is defined as z², and sums of z²'s are also χ²'s. Its sampling distribution is positively skewed, never negative, has mean = df, and approaches normal as df grows.
- For frequencies: **χ² = Σ(f~O~ − f~E~)² ÷ f~E~**, summed over categories (Pearson's χ²). With df = 1, χ² = z²; **Yates's correction** subtracts .5 from each |f~O~ − f~E~|.
- Assumptions: a random sample; independent frequencies (each case counted once); and large enough expected frequencies (df = 1: all f~E~ ≥ 5; df > 1: no more than 1 in 5 below 5).
- **Goodness of fit:** f~E~ = n × the H₀ proportion; df = categories − 1. In R: `chisq.test(counts, p = c(...))`.
- **Contingency table:** f~E~ = row total × column total ÷ n; df = (R − 1)(C − 1). In R: `chisq.test(table(x, y))`; look at `$expected`, row percentages and `$stdres`.
- **Cramér's V** = √(χ² ÷ [n × min(R − 1, C − 1)]) measures the strength of association: under .2 weak, .2–.4 moderate, .4–.6 strong.

## Page 8: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** Is a student's home language related to whether they sought help?

**Why chi-square?** Both variables are **categories** (five languages; yes or no), and we have **counts**. A two-group comparison of percentages (Chapter 13) can't handle five groups, but the chi-square test of independence can. Our hypotheses:

- **H₀:** home language and help-seeking are unrelated in the population.
- **H₁:** they're related.
- **α = .05.**

:::

::: {.qstep}
### Step 1 · Name your variables

- `home_language`: a category with five answers (English, Spanish, Tagalog, Vietnamese, Other).
- `sought_help`: a category with two answers (0 = no, 1 = yes).

:::

::: {.qstep}
### Step 2 · Look at the data before testing



```{.r}
tab20 <- table(survey$home_language, survey$sought_help)
tab20
```



```{.output}
            
               0   1
  English    124  68
  Other       44  17
  Spanish    120  66
  Tagalog     51  12
  Vietnamese  46  16
```



```{.r}
round(prop.table(tab20, 1), 3)    # the share in each row
```



```{.output}
            
                 0     1
  English    0.646 0.354
  Other      0.721 0.279
  Spanish    0.645 0.355
  Tagalog    0.810 0.190
  Vietnamese 0.742 0.258
```



**What we see:** about 35% of English- and Spanish-speaking students sought help, 28% of "Other," 26% of Vietnamese and 19% of Tagalog speakers. The question is whether gaps like these are bigger than luck would produce.

*Check: is each student in exactly one cell?* Yes: one language, one answer. **Passes.**

*Check: are the expected counts at least 5?*



```{.r}
round(chisq.test(tab20)$expected, 1)
```



```{.output}
            
                 0    1
  English    131.1 60.9
  Other       41.6 19.4
  Spanish    127.0 59.0
  Tagalog     43.0 20.0
  Vietnamese  42.3 19.7
```



**Result:** the smallest expected count is 19.4, well above 5. **Passes.**
:::

::: {.qstep}
### Step 3 · Run the test



```{.r}
chisq.test(tab20)
```



```{.output}

	Pearson's Chi-squared test

data:  tab20
X-squared = 8.5154, df = 4, p-value = 0.07442
```


:::

::: {.qstep}
### Step 4 · Read the results

**What it says:** χ²(4) = 8.52, p = .074. That's above our cutoff of .05, so we **don't reject H₀**: the gaps between languages could reasonably be luck.



```{.r}
effectsize::cramers_v(tab20)
```



```{.output}
Cramer's V (adj.) |       95% CI
--------------------------------
0.09              | [0.00, 1.00]

- One-sided CIs: upper bound fixed at [1.00].
```



```{.r}
round(chisq.test(tab20)$stdres, 2)
```



```{.output}
            
                 0     1
  English    -1.35  1.35
  Other       0.69 -0.69
  Spanish    -1.34  1.34
  Tagalog     2.30 -2.30
  Vietnamese  1.06 -1.06
```



Cramér's V = .09, a **small** relationship at most. The standardized residuals show Tagalog speakers sought help less than expected (2.30 beyond ±2). But here's an important lesson: **when the overall test isn't significant, don't go hunting through the cells for something that is.** With five languages, one cell crossing ±2 by luck isn't surprising. The honest summary is "no clear relationship," with a note that Tagalog-speaking students might be worth studying with a bigger sample.
:::

::: {.qstep}
### Step 5 · Answer the question in plain words

**Plain answer:** No clear relationship. The share who sought help varied a little by home language, but not more than luck could explain.

**Write-up (APA style):**

> Home language was not significantly related to help-seeking, χ²(4, *N* = 564) = 8.52, *p* = .074, Cramér's *V* = .09. Rates ranged from 19% (Tagalog) to 35% (English and Spanish).
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

**Chi-square test of independence**

- *Both variables are categories, and you have counts:* A numeric outcome needs a t-test or ANOVA.
- *Each student appears in exactly one cell:* The same students measured twice? Use McNemar's test: `mcnemar.test()`.
- *Expected counts large enough:* For a 2 × 2 table use Fisher's exact test (`fisher.test(tab)`); for bigger tables, combine small categories.

**Chi-square goodness-of-fit test**

- *One categorical variable with counts:* A numeric variable needs a one-sample t-test.
- *Expected counts at least 5:* Combine small categories, or use an exact test.
- *Each student counted once:* Repeated answers per person break the test.

:::
::::

::: {.qwrong}
**What could go wrong?** **Chi-square on tiny counts.** If many cells expect fewer than about 5 people, the test gets wobbly. And each person must land in exactly one cell: no double-counting.
:::

::: {.qnext}
**Next chapter:** Chapter 15 shows how to go back to averages and compare three or more groups at once with one-way ANOVA.

[Go to Chapter 15 →](13-one-way-anova.html)
:::
