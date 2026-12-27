
Counselor visits are badly skewed: most students have none, a few have many. Willingness is a 1–7 rating, where the gap between 3 and 4 may not equal the gap between 6 and 7. When data like these break the assumptions of t-tests and ANOVA, **non-parametric tests** step in. They work on **ranks**, so extreme values and odd shapes can't distort them.

::: {.qnote}
**The whole chapter in one breath:** replace every score with its **rank**, then run the familiar comparison on the ranks. Two independent groups → **Wilcoxon rank-sum**; the same people twice → **Wilcoxon signed-rank**; three or more groups → **Kruskal–Wallis**; the same people three or more times → **Friedman's ANOVA**. Report an effect size with each.
:::

::: {.qprev}
Chapter 20 combined between and within factors in ANOVA. Chapter 21 covers the rank-based versions of these comparisons, for data that ANOVA's assumptions don't fit.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| non-parametric test | a test that doesn't assume a normal distribution; usually works on ranks. |
| rank | a value's place in line: 1st, 2nd, 3rd… Ties share the average rank. |
| Wilcoxon rank-sum (Mann–Whitney) | compares two independent groups. Gives *W*. |
| Wilcoxon signed-rank | compares the same people's two scores. Gives *V*. |
| Kruskal–Wallis | compares three or more independent groups. Gives *H* (a χ² value). |
| Friedman's ANOVA | compares three or more related measurements. Gives χ²~F~. |
| effect size *r* | *z* ÷ √N: 0.1 small, 0.3 medium, 0.5 large. |
:::

::: {.qproblem}
**Do the program's effects hold up without assuming normal data?** We'll re-test visits, knowledge, willingness and stigma with rank-based tests.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** Do CRMHL students make more visits to the school counselor than control students?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `counselor_visits`: visits to the school counselor this year. *Coded:* 0, 1, 2, …

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition | counselor_visits|
|:----------|:---------|----------------:|
|ID001      |control   |                0|
|ID002      |control   |                0|
|ID003      |control   |                7|
|ID004      |control   |                0|
|ID061      |CRMHL     |                4|
|ID062      |CRMHL     |                2|
|ID063      |CRMHL     |                0|
|ID064      |CRMHL     |                2|


:::

::: {.qroad}
**The steps in this chapter.** Here's the order you'll work in for non-parametric (rank-based) tests:

1. **Name your variables:** `counselor_visits` (a skewed count); `condition` (two separate groups). *(Page 1)*
2. **Look at the data before fitting anything:** pick the test that matches your design; similar shape in each group; independent observations. *(Page 1)*
3. **Run the test** in R, then **read the results**. *(Pages 2 to 5)*
4. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Pages 2 to 5)*
5. **Write it up.** *(Page 8)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

## Page 1: Step 1 · When to use a rank-based test

:::: {.qpage}


::: {.qstep}
**Where we're going.** Every test so far (t-tests, ANOVA) works with the actual scores and assumes they're roughly bell-shaped. **Non-parametric tests** work with **ranks** instead (each score's place in line: 1st, 2nd, 3rd…), so they don't need that assumption.

Use a non-parametric test when:

- data are **badly skewed** or have **outliers**, especially in **small** samples;
- the outcome is **ordinal** (ranks, or ratings where the steps may not be equal);
- you care about the **typical** value (median-like) more than the mean.

- **Why ranks help:** ranking is like judging a race by finishing places instead of times. One runner who takes three hours is simply last; they can't drag the result.

:::

::: {.qstep}
**The cost:** ranks throw away some information (how far apart the scores were), so when the data **are** roughly normal, non-parametric tests are slightly less powerful. With large samples and mild skew, t-tests and ANOVA are usually fine (Chapter 11).

| Design | Parametric test | Non-parametric test |
|---|---|---|
| two independent groups | independent t-test | Wilcoxon rank-sum |
| same people, two times | paired t-test | Wilcoxon signed-rank |
| three or more groups | one-way ANOVA | Kruskal–Wallis |
| same people, three or more times | repeated-measures ANOVA | Friedman's ANOVA |
:::

::: {.qstep}
**Packages used in this chapter:** base R (`wilcox.test()`, `kruskal.test()`, `friedman.test()`, `pairwise.wilcox.test()`) and **rstatix** for effect sizes.
:::
::: {.qnext}
Rank tests swap scores for their place in line. Next: the rank version of the independent t-test.
:::
::::

<details class="check"><summary>Why can't one extreme value distort a rank-based test?</summary><div>Because it just gets the highest (or lowest) rank, the same as it would if it were only slightly extreme.</div></details>

## Page 2: Step 3 · Two separate groups: Mann–Whitney

:::: {.qpage}
::: {.qstep}
**Theory.** This is the rank version of the independent t-test (Chapter 13). Put all students from both groups in one line, sorted by counselor visits, and rank them (ties share the average rank). Then add up the ranks in each group.

**A tiny example:** control students score 1, 3, 4 and CRMHL students 2, 5, 6. In one line: 1 (control) gets rank 1, 2 (CRMHL) rank 2, 3 rank 3, 4 rank 4, 5 rank 5, 6 rank 6. Control's rank sum = 1 + 3 + 4 = 8; CRMHL's = 2 + 5 + 6 = 13. CRMHL's ranks are higher, but with so few students that could easily be luck. If the program made no difference, both groups' ranks would be mixed together and their rank sums would match their sizes. If one group's ranks are mostly high, its sum is too big to be luck.

- R reports *W*, a rank-sum statistic (the same test is also called the **Mann–Whitney** test).

:::

::: {.qstep}
**Inputting data and provisional analysis.** Long format (group column + score column). Look at the medians first; `group_by()` and `summarise()` calculate a summary for each group. (Counselor visits are very skewed: most students have 0, a few have many, which is exactly when ranks help.)



```{.r}
survey |>
  group_by(condition) |>
  summarise(median = median(counselor_visits), mean = mean(counselor_visits))
```



```{.output}
# A tibble: 2 × 3
  condition median  mean
  <fct>      <dbl> <dbl>
1 control        0  1.28
2 CRMHL          0  1.45
```



**Running the analysis.** `wilcox.test()` runs it; `exact = FALSE` uses a quick approximation for the p-value, needed when many students share the same score:



```{.r}
wr <- wilcox.test(counselor_visits ~ condition, data = survey, exact = FALSE)
wr
```



```{.output}

	Wilcoxon rank sum test with continuity correction

data:  counselor_visits by condition
W = 43970, p-value = 0.595
alternative hypothesis: true location shift is not equal to 0
```



W = 43,969.5, p-value = 0.60. No evidence the program changed how often students visited the counselor; both groups' medians are 0.

:::

::: {.qstep}
**Calculating an effect size:** turn the p-value into a z-score, then *r* = z ÷ √N (N = total number of students). `qnorm()` finds the z-score that matches a probability; dividing the p-value by 2 handles the two tails:



```{.r}
z <- qnorm(wr$p.value / 2); abs(z) / sqrt(nrow(survey))
```



```{.output}
[1] 0.02170048
```



*r* = 0.02, essentially zero.

**Writing the results:**

> Counselor visits did not differ between CRMHL (*Mdn* = 0) and control students (*Mdn* = 0), *W* = 43,969.5, *p* = .60, *r* = .02.
:::
::: {.qnext}
Next: the rank version of the paired t-test, for the same people measured twice.
:::
::::

<details class="check"><summary>For a rank-sum test, which summary should you report for each group: the mean or the median?</summary><div>The median, since the test is based on ranks rather than means.</div></details>

## Page 3: Step 3 · Same students twice: Wilcoxon signed-rank

:::: {.qpage}
::: {.qstep}
**Theory.** This is the rank version of the paired t-test (Chapter 13). For each student, compute the **difference** (after − before). Drop zero differences, rank the rest by **size** (ignoring the sign), then add up the ranks of the positive differences and of the negative ones.

**A tiny example:** differences of +3, −1, +2 and +4 rank by size (ignoring signs) as 1 → rank 1, 2 → rank 2, 3 → rank 3, 4 → rank 4. Positive ranks: 3 + 2 + 4 = 9; negative ranks: 1. The ups clearly outweigh the downs. If the program did nothing, ups and downs would be equally common and equally big, so the two sums would be similar. R reports *V*, the sum of the positive ranks.

:::

::: {.qstep}
**Running the analysis**: knowledge before and after, for the same students. `paired = TRUE` tells R the two columns belong to the same students:



```{.r}
ws <- wilcox.test(kb$mhl_post, kb$mhl_pre, paired = TRUE, exact = FALSE)
ws
```



```{.output}

	Wilcoxon signed rank test with continuity
	correction

data:  kb$mhl_post and kb$mhl_pre
V = 93708, p-value < 2.2e-16
alternative hypothesis: true location shift is not equal to 0
```



```{.r}
median(kb$mhl_post - kb$mhl_pre)
```



```{.output}
[1] 1
```



V = 93,708, p-value < .001. Knowledge clearly rose; the typical student gained 1 question.

:::

::: {.qstep}
**Calculating an effect size:** *r* = z ÷ √N, where N is the number of **observations** (2 per student):



```{.r}
z2 <- qnorm(ws$p.value / 2); abs(z2) / sqrt(2 * nrow(kb))
```



```{.output}
[1] 0.3758935
```



*r* = 0.38, a medium effect.

**Writing the results:**

> Knowledge scores were higher after the program (*Mdn* = 11) than before (*Mdn* = 10), *V* = 93,708, *p* < .001, *r* = .38.
:::
::: {.qnext}
Next: three or more separate groups, the rank version of one-way ANOVA.
:::
::::

<details class="check"><summary>What does the signed-rank test do with students whose score didn't change?</summary><div>It drops their zero differences before ranking.</div></details>

## Page 4: Step 3 · Several separate groups: Kruskal–Wallis

::: {.qwords}
**New words on this page**

- **Permutation test:** A test that shuffles group labels many times to see how often chance alone gives a result this big.
:::

:::: {.qpage}
::: {.qstep}
**Theory.** This is the rank version of one-way ANOVA (Chapter 15), for three or more separate groups. Rank everyone together, then compare each group's **average rank**. The statistic *H* grows as the groups' average ranks move apart; it follows a χ² distribution with (groups − 1) df. It's a one-way ANOVA on ranks. Here: willingness (a 1–7 rating) across the four condition × background groups.

:::

::: {.qstep}
**Running the analysis:**



```{.r}
kw <- kruskal.test(help_intent ~ grp, data = survey)
kw
```



```{.output}

	Kruskal-Wallis rank sum test

data:  help_intent by grp
Kruskal-Wallis chi-squared = 29.824, df = 3,
p-value = 1.503e-06
```



```{.r}
survey |>
  filter(!is.na(help_intent)) |>
  mutate(rank = rank(help_intent)) |>
  group_by(grp) |>
  summarise(mean_rank = mean(rank))          # mean ranks
```



```{.output}
# A tibble: 4 × 2
  grp                     mean_rank
  <fct>                       <dbl>
1 control, continuing-gen      219.
2 control, first-gen           251.
3 CRMHL, continuing-gen        294.
4 CRMHL, first-gen             307.
```



In the code, `kruskal.test(help_intent ~ grp, ...)` runs the test across the four groups. The long second line ranks everyone's willingness (`rank()`), leaving out missing answers, then averages the ranks within each group. H(3) = 29.82, p-value < .001: the groups differ. The two CRMHL groups have the higher mean ranks.

:::

::: {.qstep}
**Post hoc tests** (which pairs differ? Chapter 15): pairwise rank-sum tests with Holm's correction for running many tests:



```{.r}
pairwise.wilcox.test(survey$help_intent, survey$grp, p.adjust.method = "holm", exact = FALSE)
```



```{.output}

	Pairwise comparisons using Wilcoxon rank sum test with continuity correction 

data:  survey$help_intent and survey$grp 

                      control, continuing-gen
control, first-gen    0.1556                 
CRMHL, continuing-gen 0.0008                 
CRMHL, first-gen      3.1e-06                
                      control, first-gen
control, first-gen    -                 
CRMHL, continuing-gen 0.0796            
CRMHL, first-gen      0.0050            
                      CRMHL, continuing-gen
control, first-gen    -                    
CRMHL, continuing-gen -                    
CRMHL, first-gen      0.5302               

P value adjustment method: holm 
```



The significant pairs are CRMHL vs control groups, matching the ANOVA in Chapter 15. (Dunn's test, in the FSA or rstatix packages, is another common choice.)

:::

::: {.qstep}
**Testing for trends: the Jonckheere–Terpstra test.** When groups have a natural **order** (grade 6 → 7 → 8), this test asks whether scores tend to rise (or fall) **across** the order, which is more powerful than Kruskal–Wallis for that question. It counts, for every pair of groups, how often a student in the later group scores higher. Here we get its p-value by shuffling the grade labels (a **permutation test**, Chapter 27): if grade made no difference, shuffling the labels wouldn't change anything, so we see how often shuffled data give a count as extreme as ours.

**Reading the code (you don't need to follow every line):** `jt()` is a small home-made function that does the counting. `obs` is the count for the real data; `perm` repeats the count for 1,000 shuffles (`sample(dd$grade)` mixes up the grades); the last line is the share of shuffles at least as extreme as the real count: the p-value.



```{.r}
jt <- function(y, g) { lv <- sort(unique(g)); s <- 0
  for (i in 1:(length(lv) - 1)) for (j in (i + 1):length(lv)) {
    a <- y[g == lv[i]]; b <- y[g == lv[j]]; s <- s + sum(outer(a, b, "<")) + 0.5 * sum(outer(a, b, "==")) }
  s }
dd <- survey |> select(stigma_post, grade) |> drop_na()
obs <- jt(dd$stigma_post, dd$grade)
set.seed(1); perm <- replicate(1000, jt(dd$stigma_post, sample(dd$grade)))
mean(abs(perm - mean(perm)) >= abs(obs - mean(perm)))   # two-sided p-value
```



```{.output}
[1] 0.349
```



P-value = 0.35: no trend in stigma across grades.

:::

::: {.qstep}
**Calculating an effect size:** η²~H~ = (H − groups + 1) ÷ (N − groups) = 0.051, a small effect.

**Writing and interpreting the results:**

> Willingness differed across the four groups, *H*(3) = 29.82, *p* < .001, η²~H~ = .05. Holm-corrected pairwise comparisons showed that CRMHL students were more willing than control students, with no differences between family backgrounds within a condition.
:::
::: {.qnext}
Last page: three or more measurements of the same people, the rank version of repeated-measures ANOVA.
:::
::::

<details class="check"><summary>Your groups are ordered (low, medium, high dose) and you expect scores to rise across them. Which test fits best?</summary><div>The Jonckheere–Terpstra test, which tests for an ordered trend.</div></details>

::: {.qtip}
**Tip:** Report medians (not means) alongside rank-based tests, because that's closer to what the test actually compares.
:::

## Page 5: Step 3 · Same students several times: Friedman

:::: {.qpage}


::: {.qstep}
**Theory.** This is the rank version of repeated-measures ANOVA (Chapter 19). Rank each student's scores **within that student** (1 = their lowest, 3 = their highest), then compare the **average rank** of each time. If nothing changed, each time would average a rank of about 2.

**A tiny example:** a student scores 3.5 before, 2.0 after and 2.5 later. Their ranks are 3, 1 and 2: highest before, lowest after. It's a repeated-measures ANOVA on within-person ranks, so it needs no sphericity or normality.

:::

::: {.qstep}
**Inputting data:** `friedman.test()` takes a **wide** matrix: one row per person, one column per time.



```{.r}
fr <- friedman.test(m19)
fr
```



```{.output}

	Friedman rank sum test

data:  m19
Friedman chi-squared = 68.714, df = 2, p-value =
1.199e-15
```



```{.r}
colMeans(t(apply(m19, 1, rank)))   # average within-student rank at each time
```



```{.output}
     stigma_pre     stigma_post stigma_followup 
       2.379699        1.736842        1.883459 
```



In the code, `friedman.test(m19)` runs the test on the matrix (one row per CRMHL student, columns = before, after, later). The second line ranks each student's three scores (`apply(m19, 1, rank)` works row by row), then averages the ranks for each time. Χ²~F~(2) = 68.71, p-value < .001: CRMHL students' stigma changed over time. "Before" has the highest average rank.

:::

::: {.qstep}
**Post hoc tests:** paired signed-rank tests between each pair of times, with a correction:



```{.r}
pairwise.wilcox.test(c(m19), rep(c("Before", "After", "Later"), each = nrow(m19)), paired = TRUE, p.adjust.method = "holm", exact = FALSE)
```



```{.output}

	Pairwise comparisons using Wilcoxon signed rank test with continuity correction 

data:  c(m19) and rep(c("Before", "After", "Later"), each = nrow(m19)) 

       After   Before 
Before 7.1e-16 -      
Later  0.0045  3.0e-11

P value adjustment method: holm 
```



Stigma fell from before to after, rose slightly from after to later, and stayed below its starting point: the same story as the repeated-measures ANOVA (Chapter 19).

:::

::: {.qstep}
**Calculating an effect size: Kendall's W** (for "coefficient of concordance": how much students agree in their pattern of change) = χ²~F~ ÷ [N × (k − 1)] = 0.13, from 0 (no change) to 1 (everyone changes the same way). **What this means:** a small-to-moderate effect.

**Writing and interpreting the results:**

> CRMHL students' stigma changed across the three time points, χ²~F~(2) = 68.71, *p* < .001, Kendall's *W* = .13. Holm-corrected Wilcoxon signed-rank tests showed lower stigma after the program and six months later than before.
:::
::::

<details class="check"><summary>In Friedman's ANOVA, are scores ranked across all people or within each person?</summary><div>Within each person, across the conditions or times.</div></details>

## Page 6: Step 3 · Worked examples by hand: ranking the scores



:::: {.qpage}
::: {.qstep}
**Mann–Whitney U by hand.** Five CRMHL and five control students' sleep hours:

- CRMHL: 7.3, 7.2, 8, 5.9, 8.3
- Control: 7.1, 8.9, 6.1, 9.6, 10.8

**Step 1:** rank all 10 values together, from smallest (1) to largest (10). Tied values get the average of their ranks.

| Hours | 5.9 | 6.1 | 7.1 | 7.2 | 7.3 | 8 | 8.3 | 8.9 | 9.6 | 10.8 |
|---|---|---|---|---|---|---|---|---|---|---|
| Group | CRMHL | control | control | CRMHL | CRMHL | CRMHL | CRMHL | control | control | control |
| Rank | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |

**Step 2:** add up each group's ranks: CRMHL R~1~ = 23, control R~2~ = 32. (They must total n(n + 1)/2 = 10 × 11 ÷ 2 = 55.)

**Step 3:** U = R~1~ − n~1~(n~1~ + 1)/2 = 23 − 5 × 6 ÷ 2 = **8**.

If the groups were mixed evenly, U would be near n~1~ × n~2~ ÷ 2 = 12.5. R calls U "W":



```{.r}
set.seed(5)
a <- survey |> filter(condition == "CRMHL") |> slice_sample(n = 5) |> pull(sleep_hrs)
b <- survey |> filter(condition == "control") |> slice_sample(n = 5) |> pull(sleep_hrs)
wilcox.test(a, b)
```



```{.output}

	Wilcoxon rank sum exact test

data:  a and b
W = 8, p-value = 0.4206
alternative hypothesis: true location shift is not equal to 0
```



W = 8, p = 0.421: with only 5 per group, a gap like this could easily be chance.
:::

::: {.qstep}
**Wilcoxon signed-rank by hand.** Eight CRMHL students' knowledge before and after. Their changes (after − before) are: 4, 0, 3, 2, 0, 1, 0, 1.

1. Drop any zero changes (3 here).
2. Rank the remaining changes by size, **ignoring the sign**: 5, 4, 3, 1.5, 1.5.
3. Add the ranks of the positive changes (T+ = **15**) and the negative ones (T− = **0**).

If knowledge didn't change, T+ and T− would be about equal. Here nearly all the rank total is positive: knowledge went up. R reports V = T+:



```{.r}
k8 <- survey |> filter(condition == "CRMHL") |> select(mhl_pre, mhl_post) |> drop_na() |> slice(1:8)
wilcox.test(k8$mhl_post, k8$mhl_pre, paired = TRUE, exact = FALSE)
```



```{.output}

	Wilcoxon signed rank test with continuity
	correction

data:  k8$mhl_post and k8$mhl_pre
V = 15, p-value = 0.05791
alternative hypothesis: true location shift is not equal to 0
```


:::

::: {.qnote}
**Analogy:** ranking is like a race where only finishing places count, not times. One runner being far ahead counts as just "1st," so extreme scores can't dominate.
:::
::::

## Page 7: Practice problems



**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. Rank-based tests replace each score with its \_\_\_\_\_.</summary><div>rank</div></details>

<details class="check"><summary>b. The rank-based version of the independent t-test is the \_\_\_\_\_ test.</summary><div>Mann–Whitney (Wilcoxon rank-sum)</div></details>

<details class="check"><summary>c. The rank-based version of the paired t-test is the \_\_\_\_\_ test.</summary><div>Wilcoxon signed-rank</div></details>

<details class="check"><summary>d. Kruskal–Wallis replaces the \_\_\_\_\_; Friedman replaces the \_\_\_\_\_.</summary><div>one-way ANOVA; one-way repeated-measures ANOVA</div></details>

<details class="check"><summary>e. Tied scores get the \_\_\_\_\_ of the ranks they share.</summary><div>average</div></details>

**2. Counselor visits.** Visits are very skewed. Compare CRMHL and control with a Mann–Whitney test, and report the medians.

<details class="check"><summary>Answer</summary><div>



`wilcox.test(counselor_visits ~ condition, data = survey)`: W = 43969.5, p = .595. Medians: control 0, CRMHL 0. No significant difference in visits between conditions.

</div></details>

**3. Kruskal–Wallis.** Compare counselor visits across grades 6, 7 and 8.

<details class="check"><summary>Answer</summary><div>



`kruskal.test(counselor_visits ~ factor(grade), data = survey)`: χ²(2) = 0.39, p = .823. No significant difference between grades.

</div></details>

## Summary

- **Non-parametric tests** work on **ranks**, so skew, outliers and ordinal scales can't distort them. They lose a little power when data are normal.
- **Two independent groups:** Wilcoxon rank-sum (*W*). **Same people twice:** Wilcoxon signed-rank (*V*).
- **Three or more groups:** Kruskal–Wallis (*H*), followed by corrected pairwise tests; for ordered groups, the **Jonckheere–Terpstra** trend test.
- **Same people three or more times:** Friedman's ANOVA (χ²~F~), followed by corrected signed-rank tests.
- Effect sizes: *r* = z ÷ √N for two conditions; η²~H~ for Kruskal–Wallis; Kendall's *W* for Friedman. Report medians.
- Our data: no change in visits; clear gains in knowledge and willingness; and a lasting drop in stigma, the same conclusions as the parametric tests.

## Page 8: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** Do CRMHL students make more visits to the school counselor than control students?

**Why a rank-based test?** Counselor visits are a **count**, and most students made **zero** visits, so the data are very lopsided. Instead of comparing means, the Mann–Whitney test (also called the Wilcoxon rank-sum test) ranks everyone and compares the groups' ranks. Our hypotheses:

- **H₀:** neither group tends to have more visits than the other.
- **H₁:** one group tends to have more.
- **α = .05.**

:::

::: {.qstep}
### Step 1 · Name your variables

- `counselor_visits`: the outcome (0, 1, 2, …), a skewed count.
- `condition`: two separate groups (control or CRMHL).

:::

::: {.qstep}
### Step 2 · Look at the data before testing



```{.r}
table(survey$counselor_visits)
```



```{.output}

  0   1   2   3   4   5   6   7   8   9  10  11  12  13 
326 105  58  35  30  10   9   7   5   2   5   1   2   2 
 15  17  20 
  1   1   1 
```



```{.r}
psych::skew(survey$counselor_visits)
```



```{.output}
[1] 3.130206
```



```{.r}
ggplot(survey, aes(counselor_visits)) + geom_histogram(binwidth = 1) + labs(x = "Counselor visits", y = "Students")
```



![](figures/ch19-p19_a-1.png)



**What we see:** 326 of 600 students made no visits, and a few made 10 or more. The skew is 3.13, which is **strongly right-skewed**. A t-test compares means, and a few heavy users would drag the means around, so a rank-based test is the better choice. This is the normality check pointing us to a different test.

*Check: matched the test to the design?* Two **separate** groups, so Mann–Whitney (not the paired signed-rank test). **Passes.**

*Check: similar shapes in the two groups?*



```{.r}
ggplot(survey, aes(counselor_visits)) + geom_histogram(binwidth = 1) +
  facet_wrap(~condition) + labs(x = "Visits", y = "Students")
```



![](figures/ch19-p19_b-1.png)



**Result:** both groups have the same lopsided shape. **Passes**, so a significant result would mean one group's typical value is higher.
:::

::: {.qstep}
### Step 3 · Run the test and read the results



```{.r}
wilcox.test(counselor_visits ~ condition, data = survey, exact = FALSE)
```



```{.output}

	Wilcoxon rank sum test with continuity correction

data:  counselor_visits by condition
W = 43970, p-value = 0.595
alternative hypothesis: true location shift is not equal to 0
```



```{.r}
survey |> group_by(condition) |> summarise(median_visits = median(counselor_visits))
```



```{.output}
# A tibble: 2 × 2
  condition median_visits
  <fct>             <dbl>
1 control               0
2 CRMHL                 0
```



**What it says:** W = 43,970, p = .60. That's well above .05, so we **don't reject H₀**. The medians are 0 in both groups (half of each group never visited).
:::

::: {.qstep}
### Step 4 · How big, and what next?



```{.r}
effectsize::rank_biserial(counselor_visits ~ condition, data = survey)
```



```{.output}
r (rank biserial) |        95% CI
---------------------------------
-0.02             | [-0.11, 0.07]
```



The rank-biserial correlation is −.02, practically **zero**. A non-significant result like this is still a result worth reporting: the program changed attitudes (earlier chapters) without changing how often students visited the counselor, at least in this school year.
:::

::: {.qstep}
### Step 5 · Answer the question in plain words

**Plain answer:** No. CRMHL and control students visited the counselor about equally often; most students in both groups didn't visit at all.

**Write-up (APA style):**

> Counselor visits did not differ between CRMHL and control students (both *Mdn* = 0), Mann–Whitney *W* = 43,970, *p* = .60, rank-biserial *r* = −.02.
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

- *Pick the test that matches your design:* Mixing up separate and paired designs gives the wrong answer.
- *Similar shape in each group:* Different shapes: describe the result as one group tending to score higher ("stochastic dominance"), not as different medians.
- *Independent observations:* Clustered data need a multilevel model.

:::
::::

::: {.qwrong}
**What could go wrong?** **Reporting means for a rank test.** Rank tests compare places in line, not averages. Report medians so your summary matches your test.
:::

::: {.qnext}
**Next chapter:** Chapter 22 shows how to analyze several outcomes at once (MANOVA).

[Go to Chapter 22 →](21-manova.html)
:::
