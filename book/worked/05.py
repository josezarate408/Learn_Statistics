D = "Seven students report daily screen time (hours): **2, 3, 3, 4, 5, 6, 12**."
W = {
"The mean": D + r"""

**Problem.** Find the mean.

1. Add them: $2 + 3 + 3 + 4 + 5 + 6 + 12 = 35$.
2. Count them: $N = 7$.
3. Divide: $\bar{X} = 35 / 7 = 5$.

**Answer:** The mean is 5 hours.
""",
"Calculating the mean in R": r"""
**Problem.** Check the hand calculation in R, both the long way and with `mean()`.

```{r}
screen <- c(2, 3, 3, 4, 5, 6, 12)
sum(screen) / length(screen)
mean(screen)
```

**Answer:** Both give 5.
""",
"The median": D + r"""

**Problem.** Find the median. Then add an eighth student with 1 hour and find it again.

1. The values are already sorted. With 7 values, the middle one is the 4th: **4**.
2. Add 1 hour: 1, 2, 3, 3, 4, 5, 6, 12. Now there are 8 values, so there are two middle ones (4th and 5th): 3 and 4.
3. Average them: $(3 + 4)/2 = 3.5$.

**Answer:** 4 hours, then 3.5 hours with eight students.
""",
"Mean or median? What's the difference?": D + r"""

**Problem.** Mean is 5 and median is 4. Which describes a "typical" student better? What happens if the 12 is a typo for 2?

1. Six of seven students are at 6 hours or below; the 12 pulls the mean up. The median ignores how extreme the 12 is.
2. Fix the typo: 2, 2, 3, 3, 4, 5, 6. Mean $= 25/7 = 3.57$ (dropped by 1.43). Median = 3 (dropped by 1, just because the order shifted).

**Answer:** The median (4) is more typical here. The mean reacts strongly to one extreme value; the median barely does.
""",
"A real-life example": r"""
**Problem.** Five households on a street earn \$40k, \$45k, \$50k, \$55k and \$60k. A new family earning \$1,000k moves in. What happens to the mean and median income?

1. Before: mean $= 250/5 = 50$k; median = 50k.
2. After: mean $= 1250/6 \approx 208$k; median = average of 50k and 55k = 52.5k.

**Answer:** The mean jumps fourfold while the median barely moves. That's why reports of typical income use the median.
""",
"Trimmed mean": D + r"""

**Problem.** Compute a trimmed mean that drops the single lowest and highest value.

1. Drop the 2 and the 12: 3, 3, 4, 5, 6.
2. Average the rest: $(3 + 3 + 4 + 5 + 6)/5 = 21/5 = 4.2$.

```{r}
mean(c(2, 3, 3, 4, 5, 6, 12), trim = 1/7)
```

**Answer:** 4.2, between the median (4) and mean (5): resistant to the outlier but still using most of the data.
""",
"Mode": r"""
**Problem.** Find the mode of (a) screen time 2, 3, 3, 4, 5, 6, 12 and (b) favorite subjects: math, art, math, science, art, math.

1. (a) Count each value: only 3 appears twice. Mode = **3 hours**.
2. (b) Math 3, art 2, science 1. Mode = **math**.

```{r}
table(c("math", "art", "math", "science", "art", "math"))
```

**Answer:** 3 hours and math. The mode is the only "average" that works for categories like subjects.
""",
"Range": D + r"""

**Problem.** Find the range. What if the 12 weren't there?

1. Range = largest − smallest = $12 - 2 = 10$ hours.
2. Without the 12, the largest is 6: range $= 6 - 2 = 4$.

**Answer:** 10 hours, but only 4 without one student. The range depends entirely on the two most extreme values.
""",
"Interquartile range": D + r"""

**Problem.** Find the interquartile range (IQR).

1. Q1 is the 25th percentile and Q3 the 75th. R's default method gives Q1 = 3 and Q3 = 5.5 (5.5 sits halfway between 5 and 6).
2. IQR = $Q3 - Q1 = 5.5 - 3 = 2.5$.

```{r}
screen <- c(2, 3, 3, 4, 5, 6, 12)
quantile(screen, c(0.25, 0.75))
IQR(screen)
```

**Answer:** The middle half of students spans 2.5 hours. The 12 doesn't affect it at all.
""",
"Mean absolute deviation": D + r"""

**Problem.** Find the mean absolute deviation from the mean (5).

1. Distances from 5: 3, 2, 2, 1, 0, 1, 7.
2. Add them: $3 + 2 + 2 + 1 + 0 + 1 + 7 = 16$.
3. Average: $16/7 = 2.29$.

**Answer:** On average, students are about 2.3 hours away from the mean.
""",
"Variance": D + r"""

**Problem.** Find the sample variance.

| $X$ | $X - \bar{X}$ | $(X - \bar{X})^2$ |
|---|---|---|
| 2 | −3 | 9 |
| 3 | −2 | 4 |
| 3 | −2 | 4 |
| 4 | −1 | 1 |
| 5 | 0 | 0 |
| 6 | 1 | 1 |
| 12 | 7 | 49 |
| | sum = 0 | sum = 68 |

1. The deviations always add to 0, which is why we square them.
2. Divide the sum of squares by $N - 1 = 6$: $68/6 = 11.33$.

```{r}
var(c(2, 3, 3, 4, 5, 6, 12))
```

**Answer:** 11.33 hours² (squared units, which is hard to interpret; hence the SD).
""",
"Standard deviation": D + r"""

**Problem.** Find the standard deviation and say what it means.

1. Take the square root of the variance: $\sqrt{11.33} = 3.37$.
2. Back in hours: a typical student is roughly 3.4 hours from the mean of 5.

```{r}
sd(c(2, 3, 3, 4, 5, 6, 12))
```

**Answer:** SD ≈ 3.37 hours. Notice that 49 of the 68 in the sum of squares came from the 12, so one student inflates the SD a lot.
""",
"Median absolute deviation": D + r"""

**Problem.** Find the median absolute deviation (MAD) from the median (4).

1. Distances from 4: 2, 1, 1, 0, 1, 2, 8.
2. Sort them: 0, 1, 1, 1, 2, 2, 8. The middle (4th) value is **1**.
3. R multiplies by 1.4826 so it matches the SD for normal data: $1 \times 1.4826 = 1.48$.

```{r}
mad(c(2, 3, 3, 4, 5, 6, 12))
```

**Answer:** Raw MAD = 1; R's scaled MAD = 1.48. Compare with the SD of 3.37, which the outlier inflates.
""",
"Which measure to use?": r"""
**Problem.** Pick a center and a spread for each: (a) test scores, roughly symmetric, no outliers; (b) family income, with a few very rich families; (c) favorite lunch option.

1. (a) Symmetric, no outliers → **mean and SD**.
2. (b) Skewed with outliers → **median and IQR** (or MAD).
3. (c) Categories → **mode**, plus a count or percentage table.

**Answer:** mean/SD; median/IQR; mode.
""",
"Skew and kurtosis": D + r"""

**Problem.** Is the screen-time distribution skewed? In which direction?

1. Compare mean and median: mean (5) > median (4). A mean dragged above the median suggests a long **right** tail.
2. Look at the values: most are 2–6, with one far out at 12, on the high side.
3. R's skewness:

```{r}
psych::skew(c(2, 3, 3, 4, 5, 6, 12))
```

**Answer:** Skew ≈ 1.12, positive: the distribution is **right-skewed** (positively skewed).
""",
"\"Describing\" a variable": r"""
**Problem.** Get all the main statistics for the screen-time data in one line, and check two of them against the hand calculations above.

```{r}
psych::describe(c(2, 3, 3, 4, 5, 6, 12))
```

1. `mean` = 5 and `sd` = 3.37, matching the worked examples.
2. `median` = 4, `trimmed` (R's default trims 10%, which here drops nothing, so it equals 5), `mad` = 1.48, `skew` = 1.12.

**Answer:** `describe()` reproduces every hand calculation at once.
""",
"\"Describing\" a data frame": r"""
**Problem.** Describe sleep and family support for the survey, and say which variable is more spread out relative to its scale.

```{r}
svy <- read.csv("school_survey.csv")
psych::describe(svy[, c("sleep_hrs", "family_support")])[, c("n", "mean", "sd", "median", "min", "max")]
```

**Answer:** Each row summarizes one variable. Compare each SD with its own range: they're on different scales (hours vs a 1–5 rating), so compare spreads only in context, or use z-scores (next section).
""",
"Standard scores": r"""
**Problem.** Mia scored 85 on a math test (class mean 75, SD 5) and 70 on a reading test (mean 60, SD 10). On which test did she do better compared with her classmates?

1. Math: $z = (85 - 75)/5 = 10/5 = 2.0$.
2. Reading: $z = (70 - 60)/10 = 10/10 = 1.0$.
3. Both are 10 points above the mean, but the math class is less spread out, so 10 points is more impressive there.

**Answer:** Math: she's 2 SDs above average (roughly top 2–3%), versus 1 SD in reading (roughly top 16%).
""",
"The data": r"""
**Problem.** Before computing a correlation, you have hours studied and quiz scores for five students: (1, 2), (2, 4), (3, 5), (4, 4), (5, 5). What should you do first?

1. Pair the values correctly: each student is one point.
2. **Plot** them: as hours rise, scores mostly rise, but level off.
3. Check for anything strange (outliers, a curve, two groups).

**Answer:** Plot first. Here the pattern is mostly upward with no outliers, so a correlation is a reasonable summary.
""",
"The strength and direction of a relationship": r"""
**Problem.** Describe the direction and strength of each relationship: (a) the more students practice, the fewer mistakes they make, very consistently; (b) shoe size and reading score among same-age students; (c) height and weight, with lots of scatter.

1. (a) More of one, less of the other, tightly → **strong negative**.
2. (b) No reason for a link → **about zero**.
3. (c) Taller people tend to weigh more, loosely → **moderate positive**.

**Answer:** strong negative; none; moderate positive.
""",
"The correlation coefficient": r"""
**Problem.** Compute Pearson's $r$ for hours studied $X$ = 1, 2, 3, 4, 5 and quiz score $Y$ = 2, 4, 5, 4, 5.

1. Means: $\bar{X} = 3$, $\bar{Y} = 20/5 = 4$.
2. Deviations: $X - \bar{X}$ = −2, −1, 0, 1, 2; $Y - \bar{Y}$ = −2, 0, 1, 0, 1.
3. Products: 4, 0, 0, 0, 2. Sum = 6. Covariance $= 6/(N-1) = 6/4 = 1.5$.
4. SDs: $s_X = \sqrt{10/4} = 1.58$; $s_Y = \sqrt{6/4} = 1.22$.
5. $r = 1.5 / (1.58 \times 1.22) = 1.5 / 1.94 = 0.77$.

**Answer:** $r \approx 0.77$, a strong positive relationship.
""",
"Calculating correlations in R": r"""
**Problem.** Check the hand calculation, then find the correlation between stigma and willingness to seek help in the survey.

```{r}
cor(c(1, 2, 3, 4, 5), c(2, 4, 5, 4, 5))
svy <- read.csv("school_survey.csv")
cor(svy$stigma_post, svy$help_intent, use = "complete.obs")
```

**Answer:** 0.77 for the small example. In the survey, $r$ is about −0.44: students with more stigma are less willing to seek help.
""",
"Interpreting a correlation": r"""
**Problem.** A study finds $r = 0.30$ between hours of sleep and GPA. Interpret it in three ways.

1. **Direction**: positive; more sleep goes with higher GPA.
2. **Strength**: moderate by common rules of thumb (about .1 small, .3 medium, .5 large).
3. **Shared variance**: $r^2 = 0.30^2 = 0.09$, so sleep "accounts for" 9% of the variation in GPA.
4. **Not causation**: students who sleep more may also differ in many other ways.

**Answer:** A moderate positive association that explains 9% of the variation, and not proof that sleep raises GPA.
""",
"Spearman's rank correlation": r"""
**Problem.** Compute Spearman's $\rho$ for the hours/score data: $X$ = 1, 2, 3, 4, 5 and $Y$ = 2, 4, 5, 4, 5.

1. Rank $X$: 1, 2, 3, 4, 5.
2. Rank $Y$, giving ties the average rank: 2 → 1; the two 4s share ranks 2 and 3 → 2.5 each; the two 5s share ranks 4 and 5 → 4.5 each. So ranks are 1, 2.5, 4.5, 2.5, 4.5.
3. Compute Pearson's $r$ on the ranks.

```{r}
cor(rank(c(2, 4, 5, 4, 5)), 1:5)
cor(1:5, c(2, 4, 5, 4, 5), method = "spearman")
```

**Answer:** $\rho \approx 0.74$, close to Pearson's 0.77 because there are no outliers here.
""",
"Handling missing values": r"""
**Problem.** Sleep: 7, 8, NA, 6, 9. Mood: 3, NA, 4, 2, 5. Compute the mean sleep and the sleep–mood correlation.

1. Mean sleep without the missing value: $(7 + 8 + 6 + 9)/4 = 7.5$.
2. For the correlation, only students with **both** values count: students 1, 4 and 5 → (7, 3), (6, 2), (9, 5).

```{r}
sleep_ex <- c(7, 8, NA, 6, 9); mood <- c(3, NA, 4, 2, 5)
mean(sleep_ex, na.rm = TRUE)
cor(sleep_ex, mood, use = "complete.obs")
```

**Answer:** Mean sleep 7.5; the correlation uses only 3 students (here $r$ = 1, a perfect line, which shows how unstable correlations from tiny samples are).
""",
}
