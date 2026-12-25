

Many of the most important questions have yes/no or category answers. Did the student seek help? Did they pass? Which language do they speak at home? With categories, you can't calculate a mean of "Spanish" and "English," so you work with **counts**: how many people land in each category. This chapter shows how to test claims about counts and proportions.

## Testing one proportion

District records from past years say about 25% of students seek help from a counselor each year. In our sample, 179 of 564 students (31.7%) did. Is that higher than the usual 25%, or could a sample of 564 from a 25% population land at 31.7% just by chance?

::: {.box .analogy}
It's like a basketball coach who knows a player usually makes 25% of their three-pointers. This season they're hitting 31.7%. Real improvement, or a hot streak? The test asks how often a 25% shooter would get that hot over 564 shots by luck alone.

**Remember:** a one-proportion test compares your sample's share with a known benchmark.
:::

Follow the logic from Chapter 10. Assume $H_0: p = 0.25$. If that's true, sample proportions from 564 students bounce around 0.25 with a standard error of:

$$SE = \sqrt{\frac{p_0(1 - p_0)}{n}} = \sqrt{\frac{0.25 \times 0.75}{564}} = 0.018$$

The test statistic counts how many standard errors our result is from 0.25:

$$z = \frac{\hat{p} - p_0}{SE} = \frac{0.317 - 0.25}{0.018} \approx 3.7$$



```{.r}
p_hat <- 179 / 564
se <- sqrt(0.25 * 0.75 / 564)
z <- (p_hat - 0.25) / se
c(p_hat = p_hat, z = z, p_value = 2 * pnorm(-abs(z)))
```



```{.output}
       p_hat            z      p_value 
0.3173758865 3.6952464513 0.0002196736 
```



::: {.box .code}
Here's what each part does:

- `p_hat` is the sample proportion.
- `se` is the standard error **if H₀ is true** (p = 0.25), so it uses 0.25 rather than `p_hat`.
- `z` is the formula above.
- `2 * pnorm(-abs(z))` is the two-tailed p-value: the area beyond −|z|, doubled to count both tails.
:::


Our sample is 3.7 standard errors above 25%, with p = 0.0002. Students like these seek help more often than the old benchmark. (For proportions we use the normal curve, z, rather than t, because the spread comes from the proportion itself; there's no separate SD to estimate.)

R's `prop.test()` does the same test. For small samples, use the **exact** binomial test, `binom.test()`, which doesn't rely on the normal approximation:



```{.r}
prop.test(179, 564, p = 0.25, correct = FALSE)$p.value
```



```{.output}
[1] 0.0002196736
```



```{.r}
binom.test(179, 564, p = 0.25)$p.value
```



```{.output}
[1] 0.0003124449
```



::: {.box .code}
Here's what each part does:

- `prop.test(successes, total, p = 0.25)` runs the same z-test; `correct = FALSE` turns off a small-sample adjustment so it matches the hand calculation.
- `binom.test()` gives the exact version. Both lines print just the p-value (`$p.value`).
:::


::: {.box .worked}
**Problem.** Nationally, 25% of students seek help. In your sample of 100, 36 did. Is your school different?

1. $H_0$: $p = 0.25$. Sample: $\hat{p} = 0.36$.
2. SE under $H_0$: $\sqrt{0.25 \times 0.75 / 100} = \sqrt{0.001875} = 0.0433$.
3. $z = (0.36 - 0.25)/0.0433 = 2.54$.
4. Two-tailed p for $z = 2.54$: about 0.011.



```{.r}
prop.test(36, 100, p = 0.25, correct = FALSE)$p.value
```



```{.output}
[1] 0.01107444
```



**The code:**

`prop.test()` checks the hand calculation.


**Answer:** p = 0.011: your school's 36% is significantly higher than 25%.
:::

## Comparing two proportions

The question that matters for the study: did the program change help-seeking? In CRMHL schools, 110 of 283 students sought help (38.9%); in control schools, 69 of 281 (24.6%). That's a 14.3-percentage-point gap.

::: {.box .analogy}
Two coffee shops each ask customers whether they'd come back. Shop A: 39% yes. Shop B: 25% yes. Is Shop A really better, or did it just get a friendlier crowd that week? The two-proportion test asks whether the gap is bigger than the luck of who walked in.

**Remember:** a two-proportion test asks whether two groups' shares differ by more than chance.
:::

Under $H_0$, both groups share one true rate, so we estimate it by **pooling** everyone: $179 / 564 = 0.317$. The standard error of the difference uses that pooled rate:

$$z = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1-\hat{p})\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}}$$



```{.r}
p1 <- 110 / 283; p2 <- 69 / 281; pool <- 179 / 564
z <- (p1 - p2) / sqrt(pool * (1 - pool) * (1 / 283 + 1 / 281))
c(difference = p1 - p2, z = z, p_value = 2 * pnorm(-abs(z)))
```



```{.output}
  difference            z      p_value 
0.1431409781 3.6516826652 0.0002605277 
```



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



::: {.box .code}
Here's what each part does:

- Line 1 stores each group's proportion and the pooled proportion (both groups together).
- Line 2 is the two-proportion z formula above.
- Line 4 gives the same test with `prop.test()`: the first vector holds each group's successes and the second each group's totals.
:::


$z = 3.65$, p = 0.0003, and the 95% CI for the difference runs from about 7 to 22 percentage points. If the program did nothing, a gap this large would be very unusual.

::: {.box .mistake}
These simple tests assume every student is independent. But whole **schools** were assigned to conditions, and students in the same school influence each other. Treating 564 students as independent makes the test overconfident. Chapter 20 shows the right analysis; for now, treat this p-value as optimistic.
:::

::: {.box .worked}
**Problem.** 45 of 100 CRMHL students and 30 of 100 control students sought help. Is the difference significant?

1. Proportions: 0.45 and 0.30; difference 0.15.
2. Pooled proportion: $(45 + 30)/200 = 0.375$.
3. SE: $\sqrt{0.375 \times 0.625 \times (1/100 + 1/100)} = \sqrt{0.0046875} = 0.0685$.
4. $z = 0.15/0.0685 = 2.19$, two-tailed p ≈ 0.028.



```{.r}
prop.test(c(45, 30), c(100, 100), correct = FALSE)$p.value
```



```{.output}
[1] 0.02845974
```



**The code:**

Successes in each group, then each group's total.


**Answer:** p = 0.028. CRMHL students sought help 15 percentage points more often.
:::

## The chi-square idea: observed versus expected

The **chi-square test** (χ², pronounced "kai-square") handles categories with any number of groups. It always follows the same recipe:

::: {.box .analogy}
Think of a bag of M&Ms. The company says what share of each color to expect. You open a bag and count. χ² adds up how far each color's count is from what you expected, in a way that counts big misses more. A small total means the bag matches the promise; a big total means it doesn't.

**Remember:** χ² = how far the counts you saw are from the counts you expected.
:::

1. Work out the count you'd **expect** in each category if $H_0$ were true.
2. Compare it with the count you **observed**.
3. Add up the squared differences, scaled by the expected count:

$$\chi^2 = \sum \frac{(\text{Observed} - \text{Expected})^2}{\text{Expected}}$$

::: {.box .formula}
Squaring makes every difference positive. Dividing by the expected count puts differences on a fair scale: being off by 10 is a big deal when you expected 20, and trivial when you expected 2,000. A big $\chi^2$ means the counts are far from what $H_0$ predicts.
:::

When $H_0$ is true, this statistic follows a **chi-square distribution**, so the p-value is the area to the right of your $\chi^2$.

::: {.box .worked}
**Problem.** You expect 20 students in each of 3 clubs, but observe 25, 20 and 15. Compute $\chi^2$.

1. Formula: $\chi^2 = \sum \dfrac{(O - E)^2}{E}$.
2. Club 1: $(25 - 20)^2/20 = 25/20 = 1.25$.
3. Club 2: $(20 - 20)^2/20 = 0$.
4. Club 3: $(15 - 20)^2/20 = 1.25$.
5. Total: $1.25 + 0 + 1.25 = 2.5$.

**Answer:** $\chi^2 = 2.5$. Bigger values mean observed counts are further from what we expected.
:::

## Goodness of fit: does the sample match?

Does our sample's mix of home languages match the district's? Suppose district records say 35% English, 30% Spanish, 10% Tagalog, 10% Vietnamese and 15% other. For 600 students, the expected counts are $600 \times$ each share:

::: {.box .analogy}
It's checking a class photo against the school roster. If the school is 30% Spanish-speaking but your sample is 10%, your sample doesn't "fit" the school, and anything you conclude may not apply to everyone.

**Remember:** goodness of fit = does one variable's mix match an expected mix?
:::



```{.r}
observed <- table(factor(survey$home_language, levels = c("English", "Spanish", "Tagalog", "Vietnamese", "Other")))
district <- c(0.35, 0.30, 0.10, 0.10, 0.15)
expected <- 600 * district
rbind(observed, expected)
```



```{.output}
         English Spanish Tagalog Vietnamese Other
observed     210     195      66         65    64
expected     210     180      60         60    90
```



::: {.box .code}
Here's what each part does:

- `factor(..., levels = ...)` fixes the order of the five languages, and `table()` counts them.
- `district` stores the expected shares, and `expected` turns them into expected counts out of 600.
- `rbind()` stacks the observed and expected counts as two rows for easy comparison.
:::


| Language | Observed | Expected | (O − E)² / E |
|---|---|---|---|
| English | 210 | 210 | 0.00 |
| Spanish | 195 | 180 | 1.25 |
| Tagalog | 66 | 60 | 0.60 |
| Vietnamese | 65 | 60 | 0.42 |
| Other | 64 | 90 | 7.51 |
| **Total** | | | **9.78** |



```{.r}
chisq.test(observed, p = district)
```



```{.output}

	Chi-squared test for given probabilities

data:  observed
X-squared = 9.7778, df = 4, p-value = 0.04434
```



::: {.box .code}
`chisq.test(counts, p = shares)` runs the goodness-of-fit test: do the counts match these expected shares?
:::


$\chi^2(4) = 9.78$, p = 0.044. The **degrees of freedom** are the number of categories minus 1 (once you know four counts and the total, the fifth is fixed). Most of the mismatch comes from the "Other" group: the sample has fewer of those students than the district does, which is worth noting when you describe how representative it is.

::: {.box .worked}
**Problem.** A district is 50% grade 6, 30% grade 7, 20% grade 8. Your sample of 60 has 30, 20 and 10. Does it match?

1. Expected: $0.5 \times 60 = 30$, $0.3 \times 60 = 18$, $0.2 \times 60 = 12$.
2. $\chi^2 = 0^2/30 + 2^2/18 + (-2)^2/12 = 0 + 0.222 + 0.333 = 0.556$.
3. df = categories − 1 = 2. p ≈ 0.76.



```{.r}
chisq.test(c(30, 20, 10), p = c(0.5, 0.3, 0.2))
```



```{.output}

	Chi-squared test for given probabilities

data:  c(30, 20, 10)
X-squared = 0.55556, df = 2, p-value = 0.7575
```



**The code:**

Observed counts, then expected shares.


**Answer:** p = 0.76: the sample matches the district's grade mix well.
:::

## Test of independence: are two variables related?

The more common use is a **contingency table** that crosses two categorical variables. $H_0$ says they're **independent**: knowing one tells you nothing about the other.

::: {.box .analogy}
Independence means knowing one thing tells you nothing about the other, like knowing someone's shoe size tells you nothing about their favorite color. If knowing a student's condition changes your guess about whether they sought help, the two are related.

**Remember:** independent = knowing one doesn't change your guess about the other.
:::



```{.r}
tab <- table(survey$condition, survey$sought_help)
tab
```



```{.output}
         
            0   1
  control 212  69
  CRMHL   173 110
```



::: {.box .code}
Two columns in `table()` make a two-way table of counts: conditions in rows, sought help (0 = no, 1 = yes) in columns. Typing `tab` prints it.
:::


If help-seeking had nothing to do with condition, both groups would seek help at the overall rate, 31.7%. The expected count for each cell is:

$$E = \frac{\text{row total} \times \text{column total}}{\text{grand total}}$$



```{.r}
chi <- chisq.test(tab, correct = FALSE)
round(chi$expected, 1)
```



```{.output}
         
              0    1
  control 191.8 89.2
  CRMHL   193.2 89.8
```



```{.r}
chi
```



```{.output}

	Pearson's Chi-squared test

data:  tab
X-squared = 13.335, df = 1, p-value = 0.0002605
```



::: {.box .code}
Here's what each part does:

- `chisq.test(tab)` tests whether the table's rows and columns are independent. The result is saved as `chi`.
- `chi$expected` holds the expected counts, rounded to 1 decimal here.
- Typing `chi` prints χ², df and the p-value.
:::


Expected: about 89.8 CRMHL students and 89.2 control students seeking help. Observed: 110 and 69. $\chi^2(1) = 13.34$, p < .001. The degrees of freedom are $(\text{rows} - 1) \times (\text{columns} - 1) = 1$.

::: {.box .story}


**Meet Maria and Jay.** Maria is in a CRMHL school; Jay is in a control school. Out of every 100 students like Maria, about 39 sought help from a counselor. Out of every 100 like Jay, about 25 did.

**What "independent" would mean:** if the program made no difference, knowing a student's school would tell you nothing about whether they sought help, and both groups would sit near the overall rate (about 32%). Instead, CRMHL students sought help more often, so the two variables are **related**.

**Picture it:** a weather forecast. A 39% chance of rain versus a 25% chance. Neither tells you for sure whether it will rain on a given day, but one is clearly more likely.

**Careful:** χ² tells you the rates differ by more than chance; it doesn't say how big the difference is. That's what the percentages (and Cramér's *V*) are for. And it doesn't tell you whether Maria herself will seek help.

**In plain words:** students in CRMHL schools were more likely to seek help (about 39 in 100 vs about 25 in 100), and that difference is too large to be chance.
:::

::: {.box .fun}
For a 2×2 table, the chi-square test and the two-proportion z-test are the same test: $\chi^2 = z^2$. Check: $3.65^2 = 13.3$.
:::

::: {.box .worked}
**Problem.** Is condition related to seeking help?

| | Sought help | Didn't | Total |
|---|---|---|---|
| CRMHL | 30 | 10 | 40 |
| Control | 20 | 40 | 60 |
| Total | 50 | 50 | 100 |

1. Expected count = row total × column total ÷ grand total. CRMHL–yes: $40 \times 50/100 = 20$; CRMHL–no: 20; control–yes: $60 \times 50/100 = 30$; control–no: 30.
2. $\chi^2 = \dfrac{(30-20)^2}{20} + \dfrac{(10-20)^2}{20} + \dfrac{(20-30)^2}{30} + \dfrac{(40-30)^2}{30} = 5 + 5 + 3.33 + 3.33 = 16.67$.
3. df $= (2 - 1)(2 - 1) = 1$. p < .001.



```{.r}
tab11 <- matrix(c(30, 20, 10, 40), nrow = 2, dimnames = list(c("CRMHL", "control"), c("yes", "no")))
chisq.test(tab11, correct = FALSE)
```



```{.output}

	Pearson's Chi-squared test

data:  tab11
X-squared = 16.667, df = 1, p-value = 4.456e-05
```



**The code:**

`matrix()` fills down the columns: yes = 30 and 20, no = 10 and 40. `dimnames` adds the labels.


**Answer:** $\chi^2(1) = 16.67$, p < .001: help-seeking depends on condition.
:::

### Which cells matter?

A significant chi-square says the table differs from independence **somewhere**. **Standardized residuals** show where: values beyond about ±2 are bigger than chance usually produces.

::: {.box .analogy}
A significant χ² is like a smoke alarm going off somewhere in the house. The standardized residuals tell you which room the smoke is in: cells beyond about ±2 are where the counts differ most from what independence predicts.

**Remember:** χ² says "something's off"; residuals say "where."
:::



```{.r}
round(chi$stdres, 2)
```



```{.output}
         
              0     1
  control  3.65 -3.65
  CRMHL   -3.65  3.65
```



::: {.box .code}
`chi$stdres` holds the standardized residual for each cell. Values beyond about ±2 mark cells that differ most from independence.
:::


With bigger tables, look at the residuals to tell the story ("grade 8 students sought help much more than expected").

::: {.box .worked}
**Problem.** For the table above, which cells drive the result?



```{.r}
tab11 <- matrix(c(30, 20, 10, 40), nrow = 2, dimnames = list(c("CRMHL", "control"), c("yes", "no")))
round(chisq.test(tab11, correct = FALSE)$stdres, 2)
```



```{.output}
          yes    no
CRMHL    4.08 -4.08
control -4.08  4.08
```



**The code:**

`$stdres` pulls the standardized residuals from the test.


1. Standardized residuals beyond about ±2 mark cells that differ a lot from expected.
2. CRMHL–yes is +4.08 (far more than expected); control–yes is −4.08 (far fewer).

**Answer:** CRMHL students sought help much more than expected, control students much less.
:::

## How strong is the relationship?

Like every test statistic, $\chi^2$ grows with sample size: double the sample with the same percentages and $\chi^2$ doubles. So report an effect size too. **Cramér's V** rescales $\chi^2$ to run from 0 (no relationship) to 1:

::: {.box .analogy}
χ² is like the volume of a crowd: a bigger stadium is louder even if each person cheers the same. Cramér's V adjusts for the size of the crowd, so you can compare how enthusiastic people are, not just how many there are.

**Remember:** Cramér's V = strength of the relationship, from 0 (none) to 1 (perfect), no matter the sample size.
:::

$$V = \sqrt{\frac{\chi^2}{N \times (\min(\text{rows}, \text{columns}) - 1)}}$$



```{.r}
sqrt(chi$statistic / (sum(tab) * (min(dim(tab)) - 1)))
```



```{.output}
X-squared 
0.1537636 
```



::: {.box .code}
Cramér's V: `chi$statistic` is χ², `sum(tab)` is N, and `min(dim(tab))` is the smaller of the number of rows and columns.
:::


V = 0.15, small by the usual rough guide (0.1 small, 0.3 medium, 0.5 large). But for a 2×2 table, numbers that readers understand are often better:

- **Risk difference**: 38.9% − 24.6% = **14.3 percentage points**.
- **Relative risk**: 38.9 / 24.6 = **1.58** times as likely to seek help.
- **Odds ratio**: (110/173) / (69/212) = **1.95** (Chapter 16 explains odds ratios).

"39% versus 25%" means far more to a principal than "V = 0.15."



```{.r}
r <- data.frame(condition = c("control", "CRMHL"), x = c(69, 110), n = c(281, 283))
ci <- t(mapply(function(x, n) prop.test(x, n, correct = FALSE)$conf.int, r$x, r$n))
r$p <- r$x / r$n; r$lo <- ci[, 1]; r$hi <- ci[, 2]
ggplot(r, aes(condition, 100 * p)) + geom_col(fill = c(grey, blue), width = 0.5) + geom_errorbar(aes(ymin = 100 * lo, ymax = 100 * hi), width = 0.15) +
  labs(x = NULL, y = "Sought help (%)")
```



![Help-seeking by condition with 95% confidence intervals.](figures/ch11-rates-1.png)



::: {.box .code}
Here's what each part does:

- `r` is a small table of counts per condition.
- `mapply()` runs `prop.test()` on each condition's count and total and keeps the CI; `t()` turns the result so each row is one condition.
- The third line adds the proportion and the CI's ends as columns.
- `geom_col()` draws the bars and `geom_errorbar(aes(ymin, ymax))` the CI whiskers. Everything is × 100 to show percentages.
:::


::: {.box .worked}
**Problem.** Compute Cramér's V for $\chi^2 = 16.67$, $N = 100$, in a 2 × 2 table.

1. $V = \sqrt{\dfrac{\chi^2}{N \times (k - 1)}}$, where $k$ is the smaller of rows or columns (here 2).
2. $V = \sqrt{16.67 / (100 \times 1)} = \sqrt{0.1667} = 0.41$.

**Answer:** V = 0.41, a fairly strong association (about 0.1 small, 0.3 medium, 0.5 large for 2 × 2 tables).
:::

## Assumptions and alternatives

- **Independent observations.** Each person counts once, in one cell. Clustered students (schools) violate this.
- **Large enough expected counts.** A common rule: every expected count at least 5. If not, use **Fisher's exact test**, which works for any sample size:

::: {.box .analogy}
χ² is like a kitchen scale that's accurate for flour by the cup but not for a pinch of salt. With small expected counts (under 5), use a finer tool: Fisher's exact test.

**Remember:** small expected counts → Fisher's exact test; the same people twice → McNemar's test.
:::



```{.r}
small <- matrix(c(3, 9, 8, 2), nrow = 2, dimnames = list(c("program", "control"), c("passed", "failed")))
small
```



```{.output}
        passed failed
program      3      8
control      9      2
```



```{.r}
fisher.test(small)$p.value
```



```{.output}
[1] 0.02997312
```



::: {.box .code}
Here's what each part does:

- `matrix(c(...), nrow = 2)` builds a 2 × 2 table, filling **down the columns** first. `dimnames` labels the rows and columns.
- `fisher.test()` runs Fisher's exact test, which is accurate even with small counts.
:::


- **Paired yes/no data.** If the same students answered yes/no twice (before and after), the answers aren't independent. Use **McNemar's test**, which focuses on the students who changed:



```{.r}
before_after <- matrix(c(40, 25, 8, 27), nrow = 2, dimnames = list(before = c("yes", "no"), after = c("yes", "no")))
before_after
```



```{.output}
      after
before yes no
   yes  40  8
   no   25 27
```



```{.r}
mcnemar.test(before_after)
```



```{.output}

	McNemar's Chi-squared test with continuity
	correction

data:  before_after
McNemar's chi-squared = 7.7576, df = 1, p-value =
0.005349
```



::: {.box .code}
The same student is in both "before" and "after", so `mcnemar.test()` is used. It looks only at students who changed their answer.
:::


::: {.box .mistake}
R applies **Yates' continuity correction** to 2×2 tables by default (`correct = TRUE`), which makes the test a little conservative. Many statisticians prefer `correct = FALSE`, or Fisher's exact test for small samples. Say which you used.
:::

::: {.box .worked}
**Problem.** A small pilot: CRMHL 4 of 5 sought help, control 1 of 5. Can you use chi-square?

1. Expected counts: each cell is $5 \times 5/10 = 2.5$, all below 5.
2. Chi-square's approximation breaks down, so use **Fisher's exact test**.



```{.r}
fisher.test(matrix(c(4, 1, 1, 4), nrow = 2))$p.value
```



```{.output}
[1] 0.2063492
```



**The code:**

Build the 2 × 2 table inline and run Fisher's exact test.


**Answer:** p = 0.21. Despite 80% vs 20%, five students per group is too few to be confident.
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
