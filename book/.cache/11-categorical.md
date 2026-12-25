

Many important questions have **category** answers. Did the student seek help? Which language do they speak at home? You can't average "Spanish" and "English," so you work with **counts**: how many people land in each category. This chapter shows how to test claims about counts in eight illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** compare the counts you **saw** with the counts you'd **expect** if nothing were going on. The bigger the gap, the bigger **χ²** and the smaller the p-value. Then report **how strong** the relationship is and the **percentages**.
:::

## Page 1: One proportion against a benchmark

:::: {.qpage}
::: {.qstep}
District records say about **25%** of students seek help from a counselor each year. In our sample, **179 of 564** did: **31.7%**. Real increase, or luck?



![](figures/ch11-p1-1.png)


:::

::: {.qstep}
Think of a basketball player who usually makes **25%** of their three-pointers and this season is hitting **31.7%**. Hot streak or real improvement? Same logic as Chapter 10: signal ÷ noise. The gap is 6.7 points and the noise (SE) is 1.8 points, so *z* ≈ **3.7**, and *p* < .001.
:::

::: {.qstep}
The error bar (95% CI) sits entirely above 25%. That's the picture of a significant result.
:::
::::

<details class="check"><summary>A one-proportion test compares your sample's share with what?</summary><div>A known benchmark value, like the district's usual 25%.</div></details>

## Page 2: Comparing two groups' percentages

:::: {.qpage}
::: {.qstep}
Did more students seek help in CRMHL schools? <span class="k-odds">110 of 283</span> CRMHL students (39%) versus <span class="k-no">69 of 281</span> control students (25%).



![](figures/ch11-p2-1.png)


:::

::: {.qstep}
`prop.test()` tests whether that 14-point gap is bigger than luck: *z* ≈ 3.7, *p* < .001. The two error bars barely overlap.
:::
::::

<details class="check"><summary>45 of 100 students in one group and 30 of 100 in another sought help. What's the difference in percentage points?</summary><div>45% − 30% = 15 percentage points.</div></details>

## Page 3: The χ² idea: saw versus expected

:::: {.qpage}
::: {.qstep}
Picture a bag of candy. The company promises equal colors, so in 60 candies you **expect** 20 of each. You open it and **see** 25, 20 and 15.



![](figures/ch11-p3-1.png)


:::

::: {.qstep}
For each color, square the miss and divide by what you expected. Then add them up:

χ² = (25−20)²/20 + (20−20)²/20 + (15−20)²/20 = 1.25 + 0 + 1.25 = **2.5**

Squaring makes every miss count as positive. Dividing by "expected" makes a miss of 5 a big deal when you expected 20, and tiny when you expected 2,000.
:::

::: {.qstep}
**Small χ²**: the bag matches the promise. **Big χ²**: it doesn't. The p-value tells you how often luck gives a χ² this big. Here 2.5 is small (*p* = .29), so this bag could easily be a fair one.
:::

::: {.qnote}
**Reminder:** χ² = Σ (saw − expected)² ÷ expected. Every χ² test in this chapter uses this one recipe.
:::
::::

<details class="check"><summary>You expect 50 and see 60 in one category. What does that category add to χ²?</summary><div>(60 − 50)² ÷ 50 = 100 ÷ 50 = 2.</div></details>

## Page 4: Does the sample match? (goodness of fit)

:::: {.qpage}
::: {.qstep}
Does our sample's mix of home languages match the district's? The district says 35% English, 30% Spanish, 10% Tagalog, 10% Vietnamese, 15% other. With 600 students, that's what we'd **expect**:



![](figures/ch11-p4-1.png)


:::

::: {.qstep}
Add up (saw − expected)² ÷ expected across the five languages: χ²(4) = 9.78, *p* = 0.044. The **df** is the number of categories minus 1.
:::

::: {.qstep}
Look at the bars to see **where** the sample differs from the district. The test only says *whether*; the picture says *where*.
:::
::::

<details class="check"><summary>A goodness-of-fit test has 5 categories. What are its degrees of freedom?</summary><div>5 − 1 = 4.</div></details>

## Page 5: Are two variables related? (independence)

:::: {.qpage}
::: {.qstep}
Is **condition** related to **seeking help**? Make a table of counts:

| | Didn't seek help | Sought help |
|---|---|---|
| **Control** | 212 | 69 |
| **CRMHL** | 173 | 110 |
:::

::: {.qstep}
If the two were **unrelated**, both groups would seek help at the overall rate (31.7%). That gives the **expected** count in each cell:



![](figures/ch11-p5-1.png)


:::

::: {.qstep}
CRMHL students sought help **more** than expected; control students **less**. Add up the four misses: χ²(1) = 13.33, *p* < .001. Condition and help-seeking **are related**.
:::

::: {.qnote}
**The df rule for a table:** (rows − 1) × (columns − 1). A 2 × 2 table has 1 df.
:::
::::

<details class="check"><summary>What does "expected" mean in a test of independence?</summary><div>The count each cell would have if the two variables were unrelated: every group at the overall rate.</div></details>

## Page 6: Which cells matter?

:::: {.qpage}
::: {.qstep}
χ² says the table differs from "unrelated," but not **where**. The **standardized residuals** tell you: each cell's miss in standard-error units.



![](figures/ch11-p6-1.png)


:::

::: {.qstep}
Rule of thumb: beyond **±2** is a cell that stands out. Positive = more than expected; negative = fewer. Here CRMHL students seeking help is well above expected, and control students seeking help well below.
:::
::::

<details class="check"><summary>A cell's standardized residual is −2.8. What does it mean?</summary><div>That cell has clearly fewer people than you'd expect if the variables were unrelated (beyond −2).</div></details>

## Page 7: How strong is the relationship?

:::: {.qpage}
::: {.qstep}
χ² grows with sample size: double the students with the same percentages and χ² doubles. It's like crowd noise: a bigger stadium is louder even if each person cheers the same.
:::

::: {.qstep}
**Cramér's V** adjusts for the crowd. It runs from **0** (no relationship) to **1** (perfect). Ours is **V = 0.15**: a real but **small** relationship.



![](figures/ch11-p7-1.png)


:::

::: {.qstep}
Always pair it with the **percentages** people understand: 39% versus 25% sought help.
:::
::::

<details class="check"><summary>Two studies have the same percentages, but one has 10 times more students. Which has the bigger χ²? The bigger V?</summary><div>The bigger study has the bigger χ². V is about the same in both.</div></details>

## Page 8: Check the assumptions

:::: {.qpage}
::: {.qstep}
**Each person counts once**, in one cell. Students clustered in schools bend this rule (Chapter 20).
:::

::: {.qstep}
**Expected counts of at least 5** in every cell. A χ² test is like a kitchen scale that's fine for cups of flour but not for a pinch of salt. With small expected counts, use the finer tool: **Fisher's exact test**, `fisher.test()`.
:::

::: {.qstep}
**The same people measured twice** (yes/no before and after) aren't independent groups. Use **McNemar's test**, `mcnemar.test()`.
:::
::::

<details class="check"><summary>A 2 × 2 table has an expected count of 3 in one cell. Which test should you use?</summary><div>Fisher's exact test.</div></details>

## Do it in R



```{.r}
prop.test(c(110, 69), c(283, 281), correct = FALSE)
```



```{.output}

	2-sample test for equality of proportions without
	continuity correction

data:  c(110, 69) out of c(283, 281)
X-squared = 13.335, df = 1, p-value = 0.0002605
alternative hypothesis: two.sided
95 percent confidence interval:
 0.06726005 0.21902191
sample estimates:
   prop 1    prop 2 
0.3886926 0.2455516 
```



```{.r}
tab <- table(survey$condition, survey$sought_help)
chi <- chisq.test(tab, correct = FALSE)
chi
```



```{.output}

	Pearson's Chi-squared test

data:  tab
X-squared = 13.335, df = 1, p-value = 0.0002605
```



```{.r}
round(chi$expected, 1)
```



```{.output}
         
              0    1
  control 191.8 89.2
  CRMHL   193.2 89.8
```



```{.r}
round(chi$stdres, 2)
```



```{.output}
         
              0     1
  control  3.65 -3.65
  CRMHL   -3.65  3.65
```



::: {.box .code}
Here's what each part does:

- `prop.test(c(yes1, yes2), c(n1, n2))` compares two percentages. `correct = FALSE` turns off a small adjustment so it matches the hand calculation.
- `table(a, b)` counts every combination of two categorical variables.
- `chisq.test(tab)` runs the test of independence. `$expected` shows the expected counts and `$stdres` the standardized residuals.
- For goodness of fit, give one set of counts and the expected shares: `chisq.test(counts, p = shares)`. For small counts, use `fisher.test(tab)`.
:::

## Reading the output and writing it in APA 7





### Reading `chisq.test()` output



```{.r}
tab11a <- table(Condition = d11$condition, Sought_help = d11$sought_help)
tab11a
```



```{.output}
         Sought_help
Condition   0   1
  control 212  69
  CRMHL   173 110
```



```{.r}
chisq.test(tab11a, correct = FALSE)
```



```{.output}

	Pearson's Chi-squared test

data:  tab11a
X-squared = 13.335, df = 1, p-value = 0.0002605
```



| What R prints | What it means | How it appears in APA |
|---|---|---|
| The table of counts | How many students fall in each cell (0 = no, 1 = yes) | Give counts and percentages for each group |
| `X-squared = 13.335` | The χ² statistic. R writes X because plain text has no χ | χ² = 13.33 (Greek letter, **not** italic) |
| `df = 1` | (rows − 1) × (columns − 1) | Inside the parentheses |
| `p-value = 0.0002605` | Same as 2.605 × 10⁻⁴, i.e. 0.00026 | *p* < .001 |
| (not printed) | The total sample size | *N* = 564 goes inside the parentheses too |
| (not printed) | Cramér's *V*, the effect size; compute it yourself | *V* = .15 |

APA's format for chi-square puts **both** the degrees of freedom and the sample size in the parentheses: χ²(df, *N* = total) = value.

::: {.box .apa}
Students in CRMHL schools were more likely to seek help from a counselor (110 of 283, 39%) than students in control schools (69 of 281, 25%), χ²(1, *N* = 564) = 13.33, *p* < .001, *V* = .15.
:::

::: {.box .mistake}
`p-value = 0.0002605` looks like it's "about 0.0003," which is right, but beginners often misread similar numbers in scientific notation. `2.605e-04` and `0.0002605` are the same number. Anything below .001 is written *p* < .001.
:::

### A chi-square table in APA 7

For several categorical comparisons, APA papers use a table with counts and percentages for each group, then the test:

**Table 2**

*Help-Seeking by Program Condition*

| Sought help | Control *n* | Control % | CRMHL *n* | CRMHL % | χ²(1) | *p* |
|---|---|---|---|---|---|---|
| Yes | 69 | 25 | 110 | 39 | 13.33 | <.001 |
| No | 212 | 75 | 173 | 61 | | |

*Note.* *N* = 564 students who answered the help-seeking item. Percentages are within condition.

### What the numbers mean in plain words



::: {.box .meaning}
Here's each number from the chi-square analysis, decoded:

| Number | Plain-English meaning |
|---|---|
| 39% vs 25% | About 39 of every 100 CRMHL students sought help, compared with about 25 of every 100 control students. |
| Difference = 14 **percentage points** | Subtract the percentages: 39 − 25. Out of every 100 students, about 14 more sought help in CRMHL schools. |
| 58% **higher** (relative) | Divide instead: CRMHL students were 1.58 times as likely to seek help. Same data, bigger-sounding number. |
| χ² = 13.33, *p* < .001 | The help-seeking rates differ by more than chance would explain. χ² tells you **whether**, not **how much**. |
| *V* = .15 | A small-to-moderate relationship between condition and help-seeking (0 = none, 1 = perfect). |
| OR = 1.95 | For a 2 × 2 table you can also give an odds ratio: the odds of seeking help were 1.95 times as high in CRMHL schools (see Chapter 16 for how to read ORs). |
:::

::: {.box .analogy}
"Percent" and "percentage points" are like a price rise from \$10 to \$15. It went up **\$5** (the percentage-point idea: a plain difference) and up **50%** (the percent idea: relative to where it started). Both are true; they answer different questions.

**Remember:** subtract percentages → percentage points; divide them → percent change.
:::

::: {.box .readmore}
[McHugh (2013)](https://doi.org/10.11613/BM.2013.018) walks through a chi-square test of independence from a table of counts to the result. It explains:

- why χ² tells you only whether there's a relationship, so you should follow it with Cramér's *V* for strength;
- the assumptions: counts rather than percentages, each person in one cell only, independent groups;
- how to see which categories drive the difference.

**Use it to read:** the `X-squared`, `df` and `p-value` line, and the residuals.
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

American Psychological Association. (2022). *APA Style numbers and statistics guide*. https://apastyle.apa.org/instructional-aids/numbers-statistics-guide.pdf

McHugh, M. L. (2013). The chi-square test of independence. *Biochemia Medica, 23*(2), 143–149. https://doi.org/10.11613/BM.2013.018

## Summary

- Categorical data are analyzed with **counts** and **proportions**.
- **One proportion**: $z = (\hat{p} - p_0) / \sqrt{p_0(1-p_0)/n}$, or `binom.test()` for small samples.
- **Two proportions**: pool under $H_0$; `prop.test()`.
- **Chi-square** = $\sum (O - E)^2 / E$. **Goodness of fit** compares one variable to expected shares (df = categories − 1). **Independence** tests a contingency table (df = (r − 1)(c − 1)); expected counts are row total × column total / N.
- For 2×2 tables, $\chi^2 = z^2$.
- **Standardized residuals** show which cells drive a significant result.
- Report effect sizes: **Cramér's V**, or the risk difference, relative risk and odds ratio.
- Assumptions: independence and expected counts ≥ 5. Use **Fisher's exact test** for small counts and **McNemar's test** for paired yes/no data.
