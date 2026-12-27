

Chapter 13 compared two groups. What if there are **three or more**? The **one-way analysis of variance (ANOVA)**, invented by Sir Ronald Fisher early in the 20th century, tests whether two or more group means differ, all in one test. "One-way" means there's one independent variable (one grouping variable), with any number of **levels** (groups).

::: {.qnote}
**The whole chapter in one breath:** ANOVA's test statistic, the **F ratio**, compares two estimates of the population variance. The **within-groups estimate** reflects only random variation inside groups. The **between-groups estimate** comes from how spread out the group means are; it also grows when the population means really differ. If F is much bigger than 1, we reject H₀ that all the population means are equal. Then **post hoc** tests (like **Tukey's HSD**) find which groups differ, and **η²** or **ω²** says how big the effect is.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**This chapter's question:** Does willingness to seek help differ across four groups of students: control or CRMHL, each split into continuing- and first-generation students?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `first_gen`: whether the student is first-generation (parents did not go to college). *Coded:* TRUE or FALSE
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition |first_gen | help_intent|
|:----------|:---------|:---------|-----------:|
|ID001      |control   |TRUE      |           4|
|ID002      |control   |FALSE     |           5|
|ID003      |control   |FALSE     |          NA|
|ID004      |control   |TRUE      |           4|
|ID061      |CRMHL     |TRUE      |           5|
|ID062      |CRMHL     |TRUE      |           5|
|ID063      |CRMHL     |FALSE     |           3|
|ID064      |CRMHL     |FALSE     |           7|


:::

::: {.qroad}
**The steps in this chapter.** Here's the order you'll work in for one-way ANOVA:

1. **Name your variables:** `help_intent` (numeric outcome); `group` (four separate groups). *(Page 1)*
2. **Look at the data before fitting anything:** the outcome is numeric and the groups are separate students; roughly normal within each group, or large groups; similar spread in every group; no extreme outliers; each student counted once (independence). *(Pages 6, 8)*
3. **Run the test** in R, then **read the results**. *(Pages 7, 8)*
4. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Pages 9 to 13)*
5. **Write it up.** *(Page 14)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

## Page 1: Idea · Why not just run lots of t-tests?

:::: {.qpage}
::: {.qstep}
The levels of an independent variable can be **ordered** (amounts, like 0, 500, 1,000 and 2,000 mg of vitamin C, or low to high family support) or **unordered categories** (like three teaching methods, or five home languages). Either way, ANOVA tests:

- **H₀:** μ~1~ = μ~2~ = μ~3~ = … = μ~K~ (all K population means are equal)
- **H~A~:** at least two population means are not equal

:::

::: {.qstep}
**The problem with many t-tests.** Why not compare every pair of groups with t-tests? With K groups, the number of pairs is

$$\text{Number of comparisons} = \frac{K(K - 1)}{2}$$

Four groups (A, B, C, D) give 4 × 3 ÷ 2 = **6** pairs: A–B, A–C, A–D, B–C, B–D, C–D.

Each test at α = .05 has a 5% chance of a Type I error (a false alarm). But the chance of **at least one** false alarm across C tests grows fast:

$$p(\text{at least one Type I error}) = 1 - (1 - \alpha)^C$$



```{.r}
1 - (1 - 0.05)^6      # six tests at alpha = .05
```



```{.output}
[1] 0.2649081
```



```{.r}
1 - (1 - 0.01)^6      # six tests at alpha = .01
```



```{.output}
[1] 0.05851985
```



With six tests at .05, there's about a **26%** chance of at least one false alarm, even if H₀ is true for all of them. Using α = .01 for each test cuts that to about 6%, but then real differences get harder to detect (more Type II errors, less power). Fisher's solution was a single test of all the means at once, which keeps the chance of a false alarm at α.
:::

::: {.qnote}
**Analogy:** buying lottery tickets. One ticket rarely wins, but buy enough tickets and something "wins" by luck. Each extra t-test is another ticket for a false alarm.
:::
::::

<details class="check"><summary>How many pairwise comparisons are there with 5 groups?</summary><div>5 × 4 ÷ 2 = 10.</div></details>

## Page 2: Idea · The F distribution

:::: {.qpage}
::: {.qstep}
The **F ratio** is the ratio of two **independent, unbiased estimates of the same population variance**, σ². To see how it behaves, imagine a thought experiment. A normal population has σ = 15, so σ² = 225. We draw two random samples (sizes n~1~ = 5 and n~2~ = 20), estimate the variance from each (ŝ²~1~ and ŝ²~2~, using n − 1), and divide:

$$F = \frac{\hat{s}_1^2}{\hat{s}_2^2}$$



```{.r}
set.seed(3)
v1 <- var(rnorm(5, mean = 100, sd = 15))     # variance estimate from a sample of 5
v2 <- var(rnorm(20, mean = 100, sd = 15))    # variance estimate from a sample of 20
c(v1 = v1, v2 = v2, F = v1 / v2)
```



```{.output}
         v1          v2           F 
 94.5855524 149.5900004   0.6322986 
```



Both estimate 225, but small samples give jumpy estimates, so F "bounces around." Repeat this many times and you get the **sampling distribution of F**:

1. F can never be negative, because variances can't be negative.
2. F can be close to 0 (if the top estimate happens to be small) or quite large (if the top estimate happens to be large).
3. Bigger samples make both estimates more stable, so F stays closer to 1.
4. Because both estimates aim at the same number, the average F is about **1.00**.
:::

::: {.qstep}
The exact shape depends on **two** df: one for the top (numerator) estimate and one for the bottom (denominator). With samples of 5 and 20, that's df = 4 and 19.



![Two F distributions. Both are positively skewed; the curve depends on the df of the top and bottom estimates.](figures/ch13-c13_fdist-1.png)



Both curves are **positively skewed** (a long tail to the right). With large df on both, the curve becomes more symmetrical, centered near 1.
:::

::: {.qnote}
**Analogy:** two people guessing the same jar of jellybeans. Divide one guess by the other and you'll usually get something near 1. A ratio far from 1 suggests they weren't guessing about the same jar.
:::
::::

<details class="check"><summary>Why can't F be negative?</summary><div>Because it's a ratio of two variances, and variances (averages of squared distances) are never negative.</div></details>

## Page 3: Step 1 · The study and the assumptions

:::: {.qpage}
::: {.qstep}
::: {.qstudy}
**Does family support go with willingness to seek help?**

Students rated how supported they feel by their family. We split them into four equal-sized groups, from **Low** to **High** support, and take a random sample of **5 students from each group**. The dependent variable is willingness to seek help (1 to 7). We use α = .05.

- **H₀:** μ~Low~ = μ~Medium-low~ = μ~Medium-high~ = μ~High~
- **H~A~:** at least two population means are not equal



```{.r}
survey$support <- cut(survey$family_support, quantile(survey$family_support, 0:4 / 4, na.rm = TRUE),
                      include.lowest = TRUE, labels = c("Low", "Medium-low", "Medium-high", "High"))   # 4 equal-sized groups
dd <- survey[!is.na(survey$help_intent) & !is.na(survey$support), ]       # students with both answers
set.seed(886)
small <- do.call(rbind, lapply(split(dd, dd$support), function(g) g[sample(nrow(g), 5), c("student_id", "support", "help_intent")]))
split(small$help_intent, small$support)       # the 5 scores in each group
```



```{.output}
$Low
[1] 2 3 4 5 4

$`Medium-low`
[1] 4 3 5 4 3

$`Medium-high`
[1] 3 5 4 4 5

$High
[1] 7 5 6 6 4
```


:::

This isn't an experiment: family support wasn't assigned by a researcher. A significant result will show that the groups differ, not why.
:::

::: {.qstep}
**Assumptions** (the same as the independent t-test):

1. **The data are numerical.** ✓
2. **The samples are random and independent** of one another (different, unconnected students). ✓
3. **The populations are normally distributed.** We can't really check this with 5 per group. If the populations are one-peaked and not badly skewed, it matters little, especially with 20+ per group.
4. **The populations have equal variances** (homogeneity of variance). A quick "eyeball" check: divide the largest sample variance by the smallest. If the ratio is under about **4 to 1**, the assumption is usually OK. Levene's test checks it formally.



```{.r}
round(rbind(mean = tapply(small$help_intent, small$support, mean),
            variance = tapply(small$help_intent, small$support, var)), 2)
```



```{.output}
         Low Medium-low Medium-high High
mean     3.6        3.8         4.2  5.6
variance 1.3        0.7         0.7  1.3
```



The largest variance (1.3) ÷ smallest (0.7) ≈ 1.9, well under 4. The means rise from 3.6 to 5.6, and the overall (**grand**) mean of all 20 scores is $\bar{\bar{X}}$ = 4.3.
:::

::: {.qnote}
**Analogy:** ANOVA's assumptions are like the rules for a fair race: every runner on the same kind of track (numerical data), running separately (independence), with a similar amount of wobble (equal variances).
:::
::::

## Page 4: Step 3 · ANOVA by hand: two estimates of σ²

::: {.qwords}
**New words on this page**

- **Between-groups:** About differences between separate groups: a design with different people in each group, or (in ANOVA) the spread between the group means.
- **Within-groups:** About differences inside: a design measuring the same people more than once, or (in ANOVA) the spread of scores inside each group.
:::

:::: {.qpage}
::: {.qstep}
**Estimate 1: within groups.** Because all four populations are assumed to have the same variance, we **pool** the four samples' variances, as with the independent t-test:

$$s_{WG}^2 = \frac{\sum(X_1 - \bar{X}_1)^2 + \dots + \sum(X_K - \bar{X}_K)^2}{(n_1 - 1) + \dots + (n_K - 1)}$$

The top is the pooled **within-groups sum of squares** (SS~WG~); the bottom is its df (df~WG~). Each score is compared only with **its own group's mean**, so this estimate reflects only random variation, **not** any differences between the population means.

For our data, each group's sum of squares is its variance × 4:

$$s_{WG}^2 = \frac{5.2 + 2.8 + 2.8 + 5.2}{4 + 4 + 4 + 4} = \frac{16.0}{16} = 1.00$$
:::

::: {.qstep}
**Estimate 2: between groups.** The second estimate comes, indirectly, from how spread out the **group means** are. From the Central Limit Theorem, the variance of sample means is s²~X̄~ = ŝ²/n. Rearranged: **ŝ² = n × s²~X̄~**. So if we estimate the variance of the means, multiplying by n gives an estimate of the population variance.

Treat the four means as if they were scores:

$$s_{\bar{X}}^2 = \frac{\sum(\bar{X} - \bar{\bar{X}})^2}{K - 1} = \frac{(−0.7)^2 + (−0.5)^2 + (−0.1)^2 + (1.3)^2}{4 - 1} = 0.813$$

$$s_{BG}^2 = n \times s_{\bar{X}}^2 = 5 \times 0.813 = 4.067$$

with df~BG~ = K − 1 = 3.
:::

::: {.qstep}
**The F ratio:**

$$F = \frac{s_{BG}^2}{s_{WG}^2} = \frac{4.067}{1.00} = 4.07$$

**What does it mean?**

| | If H₀ is true | If H₀ is false |
|---|---|---|
| s²~WG~ estimates | σ² | σ² |
| s²~BG~ estimates | σ² | σ² + differences among the μ's |

If H₀ is true, both estimates aim at σ² and F should be near 1. If H₀ is false, the between-groups estimate also picks up the real differences between the population means, so F gets bigger. That's why the F test is **always one-tailed**: only large values count against H₀.



```{.r}
qf(0.95, df1 = 3, df2 = 16)     # the F cut-off for alpha = .05 with df = 3 and 16
```



```{.output}
[1] 3.238872
```



Our F = 4.07 is larger than 3.24, so we **reject H₀**: at least two of the population means differ.



![The F distribution for df = 3 and 16. The shaded area is the top 5% (the area of rejection); the orange line is our F.](figures/ch13-c13_rej-1.png)


:::

::: {.qnote}
**Analogy:** the within-groups estimate measures the normal "background noise." The between-groups estimate measures noise **plus** any real signal. F asks: is there more here than noise?
:::
::::

<details class="check"><summary>If H₀ is true, what value should F be close to?</summary><div>About 1, because both estimates are estimating the same population variance.</div></details>

## Page 5: Step 3 · Splitting up the variation: the source table

::: {.qwords}
**New words on this page**

- **Mean square (MS):** A sum of squares divided by its degrees of freedom: an average amount of spread.
:::

:::: {.qpage}
::: {.qstep}
"Analysis of variance" literally means **breaking the total variation into parts**. Sums of squares add up, just like variances:

- **SS~Total~:** every score's squared distance from the **grand** mean: $\sum(X - \bar{\bar{X}})^2$ = **28.2**
- **SS~WG~:** every score's squared distance from **its group's** mean = **16.0** (from the last page)
- **SS~BG~:** n × the squared distances of the group means from the grand mean = 5 × 2.44 = **12.2**

$$SS_{Total} = SS_{BG} + SS_{WG} \quad\Rightarrow\quad 28.2 = 12.2 + 16.0$$

Each variance estimate is a sum of squares divided by its df. The results go in an **ANOVA source table**:

| Source | Sum of squares | df | Mean square | F |
|---|---|---|---|---|
| Between groups | 12.20 | 3 | 4.067 | 4.07 |
| Within groups | 16.00 | 16 | 1.000 | |
| Total | 28.20 | 19 | | |

"**Mean square**" is the old-fashioned (still used) name for a variance estimate: a sum of squares divided by its df.
:::

::: {.qstep}
**In R**, `aov()` fits the ANOVA and `summary()` prints the source table:



```{.r}
fit_small <- aov(help_intent ~ support, data = small)   # outcome ~ grouping variable
summary(fit_small)
```



```{.output}
            Df Sum Sq Mean Sq F value Pr(>F)  
support      3   12.2   4.067   4.067 0.0252 *
Residuals   16   16.0   1.000                 
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



R labels the within-groups row **Residuals**. The numbers match our hand calculation, and R adds the p-value: p = .025, below .05.
:::

::: {.qnote}
**Analogy:** a pie chart of all the variation in scores. One slice is "differences between groups," the other is "differences among students in the same group." ANOVA compares the slices, allowing for how many pieces each is cut into (the df).
:::
::::

## Page 6: Step 3 · One-way ANOVA with all the students

::: {.qwords}
**New words on this page**

- **Post hoc test:** Latin for 'after this': tests run after a significant ANOVA to find which groups differ, with a correction for doing many comparisons.
- **Planned contrast:** A specific comparison you decide on before seeing the data, like 'CRMHL vs both control groups'.
:::

:::: {.qpage}
::: {.qstep}
Five students per group is good for learning the arithmetic, but now let's use **everyone** with answers (535 students):



```{.r}
aggregate(help_intent ~ support, data = dd, function(x) round(c(n = length(x), mean = mean(x), sd = sd(x)), 2))
```



```{.output}
      support help_intent.n help_intent.mean
1         Low        148.00             4.63
2  Medium-low        122.00             4.70
3 Medium-high        127.00             4.69
4        High        138.00             5.03
  help_intent.sd
1           1.33
2           1.26
3           1.37
4           1.18
```



```{.r}
car::leveneTest(help_intent ~ support, data = dd, center = mean)     # equal variances?
```



```{.output}
Levene's Test for Homogeneity of Variance (center = mean)
       Df F value  Pr(>F)  
group   3  2.3279 0.07368 .
      531                  
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



The means rise a little with more family support, mostly in the High group. The SDs are similar, and Levene's test isn't significant (H₀ for Levene's test is that the variances are equal, so a large p is what we want).



```{.r}
fit <- aov(help_intent ~ support, data = dd)
summary(fit)
```



```{.output}
             Df Sum Sq Mean Sq F value Pr(>F)  
support       3   13.6   4.543   2.737 0.0429 *
Residuals   531  881.2   1.660                 
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



F(3, 531) = 2.74, p = .043. Below .05, so we **reject H₀**: willingness to seek help differs across the family-support groups. But which groups differ? The F test only says "at least two."
:::

::: {.qnote}
**Analogy:** F is a smoke alarm. It tells you there's smoke somewhere in the house, but not which room. Post hoc tests go room by room.
:::
::::

::: {.qtip}
**Tip:** Decide which comparisons you care about before you look at the data. Then you can use planned contrasts, which are more powerful than testing every pair.
:::

## Page 7: Step 4 · Which groups differ? Post hoc tests

::: {.qwords}
**New words on this page**

- **Tukey's HSD:** A post hoc test that compares every pair of groups while keeping the overall false-alarm rate at 5%.
- **Conservative test:** A cautious test: it raises fewer false alarms but misses more real effects.
- **Liberal test:** A less cautious test: it finds more real effects but raises more false alarms.
:::

:::: {.qpage}
::: {.qstep}
After rejecting H₀, **post hoc** ("after the fact") comparisons test the pairs of means. They differ in how strongly they protect against false alarms:

- **Conservative** methods guard hard against Type I errors, but miss more real differences.
- **Liberal** methods find more differences, but with more false alarms.

**Tukey's Honestly Significant Difference (HSD)** test sits in between. It tests every pair, adjusting the p-values so the chance of **any** false alarm across the whole set stays at α. It assumes the overall F was significant.



```{.r}
TukeyHSD(fit, conf.level = 0.95)
```



```{.output}
  Tukey multiple comparisons of means
    95% family-wise confidence level

Fit: aov(formula = help_intent ~ support, data = dd)

$support
                              diff         lwr       upr
Medium-low-Low          0.07653965 -0.32944761 0.4825269
Medium-high-Low         0.05666099 -0.34492165 0.4582436
High-Low                0.40060713  0.00773256 0.7934817
Medium-high-Medium-low -0.01987866 -0.44075954 0.4010022
High-Medium-low         0.32406747 -0.08851285 0.7366478
High-Medium-high        0.34394614 -0.06430071 0.7521930
                           p adj
Medium-low-Low         0.9622262
Medium-high-Low        0.9835432
High-Low               0.0436987
Medium-high-Medium-low 0.9993549
High-Medium-low        0.1803120
High-Medium-high       0.1326255
```





Each row is one pair: `diff` is the difference between the means, `lwr` and `upr` give a 95% confidence interval for it, and `p adj` is the adjusted p-value. Here, only High-Low is significant (p adj < .05). The High-support group is more willing to seek help than the Low group; the other pairs could easily differ by chance.
:::

::: {.qstep}
**Planned contrasts** are an alternative: if you decide **before** seeing the data which few comparisons matter (say, "High vs everyone else"), you can test just those, with more power. The next pages show how.
:::

::: {.qnote}
**Analogy:** Tukey's test is like a referee who knows you're taking 6 shots, and raises the bar for each one so the total chance of a lucky goal stays fair.
:::
::::

## Page 8: Step 4 · How big is the effect? η², ω² and a graph

::: {.qwords}
**New words on this page**

- **Omega squared (ω²):** A less biased version of eta squared, better for small samples.
:::

:::: {.qpage}
::: {.qstep}
A significant F says the means probably differ, not by how much. **Eta squared (η²)** is the share of the total variation that goes with the independent variable:

$$\eta^2 = \frac{SS_{BG}}{SS_{BG} + SS_{WG}}$$

It's read like r² or r²~pb~.

- **Small sample:** η² = 12.2 ÷ 28.2 = **.433**. About 43% of the variation goes with family support.
- **All students:** η² = **.015**, only about 1.5%.

The small sample's huge η² comes from just 20 students and isn't trustworthy.

**Omega squared (ω²)** corrects η²'s tendency to **overestimate** the effect, which is worst with small samples (η² is a **biased estimator**):

$$\omega^2 = \frac{SS_{BG} - (df_{BG})(s_{WG}^2)}{SS_{Total} + s_{WG}^2}$$

For all students, ω² = **.010**. The wise thing is to report both.



```{.r}
ss <- summary(fit)[[1]][["Sum Sq"]]; ms <- summary(fit)[[1]][["Mean Sq"]]   # sums of squares and mean squares
c(eta_sq = ss[1] / sum(ss), omega_sq = (ss[1] - 3 * ms[2]) / (sum(ss) + ms[2]))
```



```{.output}
     eta_sq    omega_sq 
0.015230271 0.009648706 
```



So with all the students, the result is **statistically significant but small**: family support accounts for very little of the differences in willingness to seek help.
:::

::: {.qstep}
**A function graph** shows how the mean of the dependent variable changes across the levels of the independent variable. When the levels are **ordered** (like low to high support), lines connecting the means suggest the trend. For unordered categories (like home languages), use separate points or bars without lines.



```{.r}
gm <- aggregate(help_intent ~ support, data = dd, function(x) c(m = mean(x), se = sd(x) / sqrt(length(x))))
gm <- data.frame(support = gm$support, m = gm$help_intent[, "m"], se = gm$help_intent[, "se"])
ggplot(gm, aes(support, m, group = 1)) + geom_line(colour = blue, linewidth = 1.1) + geom_point(size = 3, colour = blue) +
  geom_errorbar(aes(ymin = m - 1.65 * se, ymax = m + 1.65 * se), width = 0.12) + labs(x = "Family support", y = "Mean willingness (1-7)")
```



![Mean willingness to seek help across family-support groups, with 90% confidence intervals.](figures/ch13-c13_fn-1.png)


:::

::: {.qstep}
**Writing it up (APA 7):**

> A one-way ANOVA showed that willingness to seek help differed across the four family-support groups, *F*(3, 531) = 2.74, *p* = .043, η² = .015, ω² = .010. Tukey's HSD tests showed that students with high family support were more willing to seek help than students with low support; no other pairs differed. The effect was small.
:::

::: {.qnote}
**Analogy:** a small effect can still be real, like a weak magnet. It does pull, but you'd barely notice it next to everything else.
:::
::::

## Page 9: Step 4 · Planned contrasts: choosing them and defining weights

::: {.qwords}
**New words on this page**

- **Orthogonal:** Contrasts that don't overlap, so each asks a separate question.
:::

:::: {.qpage}
::: {.qstep}
**Where we are.** A significant F says "some groups differ." There are two ways to find out **which**:

1. **Planned contrasts** (this page): you decide, **before** looking at the data, the few specific comparisons your hypotheses are about.
2. **Post hoc tests** (a few pages on): you compare **every** pair afterwards, because you had no specific prediction.

Think of it like shopping with a list vs wandering every aisle. With a list (planned contrasts) you check only the shelves you came for. Wandering every aisle (post hoc tests) means you'll see more, but you're also more likely to pick up something you didn't need: a false alarm. This helps because testing only a few planned questions keeps **power** high (you're more likely to find a real effect) and keeps false alarms low, because you run fewer tests.

- **Our four groups:** control continuing-gen, control first-gen, CRMHL continuing-gen and CRMHL first-gen ("first-gen" = first in their family to go to college).

:::

::: {.qstep}
**Choosing which contrasts to do.** Think of the spread between groups as a cake you cut into pieces, one question per piece:

1. **CRMHL vs control** (both CRMHL groups against both control groups): did the program matter?
2. **First-gen vs continuing-gen, within control.**
3. **First-gen vs continuing-gen, within CRMHL.**

- **The rules:** each contrast compares **two chunks**; once a group has been singled out it isn't used again; and with k groups you get **k − 1** contrasts (here 3).

:::

::: {.qstep}
**Defining contrasts using weights.** To tell R which groups to compare, give each group a number (a **weight**). Groups on one side of the comparison get plus signs, groups on the other side get minus signs, and groups you're ignoring get 0:

| Group | Contrast 1 | Contrast 2 | Contrast 3 |
|---|---|---|---|
| control, continuing-gen | −1 | −1 | 0 |
| control, first-gen | −1 | +1 | 0 |
| CRMHL, continuing-gen | +1 | 0 | −1 |
| CRMHL, first-gen | +1 | 0 | +1 |

- **The rules:** groups in one chunk get positive weights, the other chunk negative; groups left out get **0**; and the weights **add up to 0**.
- **Why add up to 0?** Think of a see-saw. The plus side and the minus side must balance, so that if every group had the same mean, the contrast would come out as exactly 0: "no difference." A contrast that isn't balanced would show a "difference" even when there isn't one.
- **Orthogonal (independent) contrasts:** multiply the weights of two contrasts group by group and add them up. If you get 0, the two contrasts ask separate questions. These three are all orthogonal.

:::

::: {.qstep}
In R, attach the weights to the factor, then read the regression table. Each contrast gets its own row, with a **t-test value** (signal ÷ noise) and a **p-value**:



```{.r}
contrasts(survey$group) <- cbind(CRMHLvsControl = c(-1, -1, 1, 1), GenInControl = c(-1, 1, 0, 0), GenInCRMHL = c(0, 0, -1, 1))
round(summary.lm(aov(help_intent ~ group, data = survey))$coefficients, 3)
```



```{.output}
                    Estimate Std. Error t value Pr(>|t|)
(Intercept)            4.760      0.055  86.476    0.000
groupCRMHLvsControl    0.294      0.055   5.333    0.000
groupGenInControl      0.133      0.076   1.745    0.081
groupGenInCRMHL        0.054      0.079   0.679    0.498
```



- **Contrast 1:** t = 5.33, p-value < .001. **What this means:** CRMHL students are more willing than control students.
- **Contrasts 2 and 3:** both p-values above .05. **What this means:** within each condition, first-gen and continuing-gen students don't clearly differ.

:::


::: {.qnext}
Next: more kinds of contrasts, including R's ready-made ones and trends across ordered groups.
:::
::::

<details class="check"><summary>Do the weights −1, −1, +2, 0 make a valid contrast?</summary><div>Yes: they add up to 0 and compare two chunks (the first two groups against the third), with the fourth group left out.</div></details>

## Page 10: Step 4 · Non-orthogonal, standard and polynomial contrasts

::: {.qwords}
**New words on this page**

- **Trend analysis:** Testing whether group means rise or fall in a straight line (linear) or a curve (quadratic) across ordered groups.
:::

:::: {.qpage}
::: {.qstep}
**Orthogonal** contrasts (last page) each ask a **separate** question, like cutting a cake into slices that don't overlap. **Non-orthogonal** comparisons overlap: they reuse the same groups, so their answers aren't independent (for example, comparing each CRMHL group with the **same** control group means that control group is used twice). They're fine to run, but the more overlapping tests you do, the more false alarms pile up, so adjust the p-values (for example with Holm's method).

:::

::: {.qstep}
**Standard contrasts.** Some comparisons are so common that R has them ready-made, so you don't have to type the weights. Set them with `contrasts(factor) <- ...`:

- **Treatment (dummy)** `contr.treatment`: each group vs a reference group. R's default.
- **Helmert** `contr.helmert`: each group vs the average of the ones before it.
- **Sum (deviation)** `contr.sum`: each group vs the grand mean.
- **Polynomial** `contr.poly`: trends across **ordered** groups (below).

This helps because you don't have to type weights for common questions.

:::

::: {.qstep}
**Polynomial contrasts: trend analysis.** When groups have a natural **order**, like grade 6, 7, 8, you can ask about the **shape** of the change, not just whether groups differ. ("Polynomial" just means a line that can be straight or curved.)

Think of it like describing a hike: is the trail a steady climb (linear), or does it go up and then down again (quadratic)?

- **Linear trend:** a steady rise or fall.
- **Quadratic trend:** one bend (up then down, or down then up).



```{.r}
survey$grade_o <- factor(survey$grade, ordered = TRUE)   # ordered factor -> polynomial contrasts
round(summary.lm(aov(help_intent ~ grade_o, data = survey))$coefficients, 3)
```



```{.output}
            Estimate Std. Error t value Pr(>|t|)
(Intercept)    4.766      0.056  84.674    0.000
grade_o.L     -0.061      0.098  -0.628    0.530
grade_o.Q      0.122      0.097   1.249    0.212
```



R gives you `.L` is the linear trend and `.Q` the quadratic trend. Neither is significant, so willingness doesn't change steadily or bend across grades 6–8.

:::



![Mean willingness to seek help across grades 6, 7 and 8.](figures/ch13-n13_trendplot-1.png)


::: {.qnext}
Contrasts need predictions made in advance. Next: what to do when you had none: post hoc tests.
:::
::::

<details class="check"><summary>Groups are low, medium and high doses. Scores rise from low to medium and then flatten. Which trend would be significant?</summary><div>Probably both a linear trend (overall rise) and a quadratic trend (the bend where it flattens).</div></details>

## Page 11: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. The principles behind ANOVA were developed by \_\_\_\_\_.</summary><div>Sir Ronald Fisher</div></details>

<details class="check"><summary>b. Unlike the two-sample t-test, ANOVA allows comparisons among \_\_\_\_\_.</summary><div>two or more (usually three or more) group means, in one test</div></details>

<details class="check"><summary>c. The problem with using many t-tests to compare three or more groups is that \_\_\_\_\_.</summary><div>the chance of at least one Type I error (false alarm) grows with every test</div></details>

<details class="check"><summary>d. With five groups and H₀ true, α = .05 for each of the 10 pairwise t-tests gives a chance of at least one Type I error of \_\_\_\_\_.</summary><div>1 − (.95)¹⁰ ≈ .40</div></details>

<details class="check"><summary>e. F can never be \_\_\_\_\_, because \_\_\_\_\_.</summary><div>negative; it's a ratio of two variances</div></details>

<details class="check"><summary>f. If H₀ is true or false, s²~WG~ estimates only \_\_\_\_\_. If H₀ is false, s²~BG~ estimates \_\_\_\_\_.</summary><div>σ²; σ² plus the differences among the population means</div></details>

<details class="check"><summary>g. The F test is always one-tailed because \_\_\_\_\_.</summary><div>only large F values (between-groups estimate inflated by real differences) count against H₀</div></details>

<details class="check"><summary>h. In a one-way ANOVA, SS~Total~ equals \_\_\_\_\_ plus \_\_\_\_\_.</summary><div>SS~BG~; SS~WG~</div></details>

<details class="check"><summary>i. If F gives a p value below α, \_\_\_\_\_ are done to find which means differ. Tukey's HSD controls the \_\_\_\_\_.</summary><div>post hoc comparisons; overall chance of a Type I error across all the pairs</div></details>

<details class="check"><summary>j. η² measures \_\_\_\_\_; ω² is needed because \_\_\_\_\_.</summary><div>the share of the total variation that goes with the independent variable; η² overestimates the effect, especially in small samples</div></details>

**2. Stigma and family support.** Run a one-way ANOVA on end-of-year stigma (`stigma_post`) across the four family-support groups, with all students. Check Levene's test, run Tukey's HSD, and compute η².

<details class="check"><summary>Answer</summary><div>



`aov(stigma_post ~ support, data = ...)` gives *F*(3, 560) = 4.94, *p* = .002, η² = .026. Stigma is highest in the Low-support group (*M* = 2.83). Tukey's HSD: significant pairs are Medium-low-Low; Medium-high-Low; High-Low. Significant, but a small effect.

</div></details>

**3. Home language.** Does willingness to seek help (`help_intent`) differ across the five home languages? These are unordered categories, so what kind of graph fits?

<details class="check"><summary>Answer</summary><div>



*F*(4, 530) = 0.42, *p* = .794: no significant difference, so no post hoc tests are needed. Because the languages have no natural order, show the means as points or bars with error bars, **without** connecting lines.

</div></details>

**4. Grade.** Compare willingness to seek help across grades 6, 7 and 8. (Tip: make grade a factor first with `factor(survey$grade)`, or R will treat it as a number and run a regression with 1 df.)

<details class="check"><summary>Answer</summary><div>



*F*(2, 532) = 0.92, *p* = .398: the grades don't differ significantly.

</div></details>

## Summary

- **One-way ANOVA** tests H₀ that two or more population means are all equal, with **one** test. Running many t-tests instead inflates the chance of a false alarm: 1 − (1 − α)^C for C tests.
- The **F ratio** divides two independent, unbiased estimates of the population variance. It can't be negative, its distribution is positively skewed, its shape depends on two df, and its average is about 1.
- The **within-groups estimate** (s²~WG~ = SS~WG~ ÷ df~WG~) reflects only random variation inside groups. The **between-groups estimate** (s²~BG~ = n × the variance of the group means, with df = K − 1) reflects random variation **plus** any real differences among the population means. F = s²~BG~ ÷ s²~WG~; a large F means reject H₀. The test is always one-tailed.
- Sums of squares add up: SS~Total~ = SS~BG~ + SS~WG~. The **source table** lists each SS, df, mean square (SS ÷ df), F and p. In R: `summary(aov(y ~ group, data = ...))`.
- Assumptions: numerical data, independent random samples, normal populations, equal variances (largest ÷ smallest variance under about 4; Levene's test). ANOVA is fairly robust with 20+ per group.
- After a significant F, **post hoc** tests such as **Tukey's HSD** (`TukeyHSD()`) find which pairs differ while controlling false alarms.
- Effect size: **η²** = SS~BG~ ÷ SS~Total~, the share of variation that goes with the groups; **ω²** corrects η²'s overestimate. Report both.
- A **function graph** shows the means across levels: connect the points for ordered levels; use separate points or bars for unordered categories.

## Page 12: Your project: a real question, start to finish

::: {.qwords}
**New words on this page**

- **Games–Howell test:** A post hoc test for when groups have unequal spreads or sizes.
:::

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** Does willingness to seek help differ across four groups of students: control or CRMHL, each split into continuing- and first-generation students?

**Why one-way ANOVA?** The outcome is a **number**, and we're comparing **more than two separate groups**. Running a t-test for every pair would pile up false alarms (Chapter 10), so one ANOVA tests all four at once. Our hypotheses:

- **H₀:** all four groups have the same average willingness in the population.
- **H₁:** at least one group differs.
- **α = .05.**

:::

::: {.qstep}
### Step 1 · Name your variables

- `help_intent`: the outcome (1 to 7).
- `group`: four separate groups (control or CRMHL × continuing- or first-generation), made at the start of this chapter.

:::

::: {.qstep}
### Step 2 · Look at the data before testing



```{.r}
round(tapply(survey$help_intent, survey$group, mean, na.rm = TRUE), 2)
```



```{.output}
control, continuing-gen      control, first-gen 
                   4.33                    4.60 
  CRMHL, continuing-gen        CRMHL, first-gen 
                   5.00                    5.11 
```



```{.r}
round(tapply(survey$help_intent, survey$group, sd, na.rm = TRUE), 2)
```



```{.output}
control, continuing-gen      control, first-gen 
                   1.27                    1.30 
  CRMHL, continuing-gen        CRMHL, first-gen 
                   1.28                    1.20 
```



```{.r}
table(survey$group[!is.na(survey$help_intent)])
```



```{.output}

control, continuing-gen      control, first-gen 
                    132                     140 
  CRMHL, continuing-gen        CRMHL, first-gen 
                    105                     158 
```



```{.r}
boxplot(help_intent ~ group, data = survey, las = 2, xlab = "", ylab = "Willingness", cex.axis = 0.7)
```



![](figures/ch13-p13_a-1.png)



**What we see:** the averages run from 4.33 (control, continuing-gen) to 5.11 (CRMHL, first-gen). Each group has 105 to 158 students, and the boxes show no wild outliers.

*Check: roughly normal in each group?* With over 100 students per group, mild skew is fine. **Passes.**

*Check: similar spread?*



```{.r}
car::leveneTest(help_intent ~ group, data = survey)
```



```{.output}
Levene's Test for Homogeneity of Variance (center = median)
       Df F value Pr(>F)
group   3  1.0708  0.361
      531               
```



**Result:** the SDs are all between 1.20 and 1.30, and Levene's test gives p = .36. **Passes**, so we can use the ordinary ANOVA (rather than Welch's).

*Check: each student in one group?* Yes. **Passes.**
:::

::: {.qstep}
### Step 3 · Run the test and read the results



```{.r}
fit13 <- aov(help_intent ~ group, data = survey)
summary(fit13)
```



```{.output}
             Df Sum Sq Mean Sq F value   Pr(>F)    
group         3   52.7  17.583   11.09 4.54e-07 ***
Residuals   531  842.1   1.586                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
65 observations deleted due to missingness
```



**What it says:** F(3, 531) = 11.09, p < .001. We **reject H₀**: at least one group's average differs. But F doesn't say *which* groups, so we need a follow-up.
:::

::: {.qstep}
### Step 4 · How big, and which groups differ?



```{.r}
effectsize::eta_squared(fit13)
```



```{.output}
# Effect Size for ANOVA

Parameter | Eta2 |       95% CI
-------------------------------
group     | 0.06 | [0.03, 1.00]

- One-sided CIs: upper bound fixed at [1.00].
```



```{.r}
TukeyHSD(fit13)
```



```{.output}
  Tukey multiple comparisons of means
    95% family-wise confidence level

Fit: aov(formula = help_intent ~ group, data = survey)

$group
                                                   diff
control, first-gen-control, continuing-gen    0.2666667
CRMHL, continuing-gen-control, continuing-gen 0.6666667
CRMHL, first-gen-control, continuing-gen      0.7742616
CRMHL, continuing-gen-control, first-gen      0.4000000
CRMHL, first-gen-control, first-gen           0.5075949
CRMHL, first-gen-CRMHL, continuing-gen        0.1075949
                                                      lwr
control, first-gen-control, continuing-gen    -0.12707798
CRMHL, continuing-gen-control, continuing-gen  0.24226826
CRMHL, first-gen-control, continuing-gen       0.39155612
CRMHL, continuing-gen-control, first-gen      -0.01899184
CRMHL, first-gen-control, first-gen            0.13089395
CRMHL, first-gen-CRMHL, continuing-gen        -0.30104035
                                                    upr
control, first-gen-control, continuing-gen    0.6604113
CRMHL, continuing-gen-control, continuing-gen 1.0910651
CRMHL, first-gen-control, continuing-gen      1.1569671
CRMHL, continuing-gen-control, first-gen      0.8189918
CRMHL, first-gen-control, first-gen           0.8842959
CRMHL, first-gen-CRMHL, continuing-gen        0.5162302
                                                  p adj
control, first-gen-control, continuing-gen    0.3012551
CRMHL, continuing-gen-control, continuing-gen 0.0003445
CRMHL, first-gen-control, continuing-gen      0.0000016
CRMHL, continuing-gen-control, first-gen      0.0674617
CRMHL, first-gen-control, first-gen           0.0031193
CRMHL, first-gen-CRMHL, continuing-gen        0.9052147
```



**What it says:** η² (eta squared) = .06, so group explains 6% of the spread in willingness: a **medium** effect. Tukey's test compares every pair while keeping the overall false-alarm rate at 5%:

- Both CRMHL groups score higher than control continuing-gen students (by 0.67 and 0.77 points, both p < .001).
- CRMHL first-gen students also score higher than control first-gen students (by 0.51, p = .003).
- CRMHL continuing-gen vs control first-gen is close but not significant (0.40, p = .07).
- Within each condition, first-gen and continuing-gen students don't differ (p = .91 and p = .30).

The pattern is about **condition**, not generation status. Chapter 17 tests that idea directly with a two-way ANOVA.
:::

::: {.qstep}
### Step 5 · Answer the question in plain words

**Plain answer:** Yes. The groups differed, and the difference came from the program: CRMHL students were more willing to seek help whether or not they were first-generation, while generation status itself made little difference.

**Write-up (APA style):**

> Willingness to seek help differed across the four groups, *F*(3, 531) = 11.09, *p* < .001, η² = .06. Tukey tests showed that CRMHL students scored higher than control students (differences of 0.51 to 0.77 points, *p*s ≤ .003, except CRMHL continuing-generation vs control first-generation, *p* = .07), while first- and continuing-generation students did not differ within either condition.
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

- *The outcome is numeric and the groups are separate students:* The same students in every condition? Use repeated-measures ANOVA (Chapter 19).
- *Roughly normal within each group, or large groups:* Small groups and strong skew? Use the Kruskal–Wallis test: `kruskal.test(help_intent ~ group, data = survey)` (Chapter 21).
- *Similar spread in every group:* Use Welch's ANOVA: `oneway.test(help_intent ~ group, data = survey)`, and the Games–Howell post hoc test.
- *No extreme outliers:* Check for typos; report with and without them.
- *Each student counted once (independence):* Clustered in schools: multilevel model (Chapter 28).

:::
::::

::: {.qwrong}
**What could go wrong?** **Testing every pair with no correction.** With 4 groups there are 6 pairs, and six uncorrected tests give about a 1-in-4 chance of a false alarm. That's not science; that's a lottery. Use contrasts or a post hoc test.
:::

::: {.qnext}
**Next chapter:** Chapter 16 shows how to compare groups after accounting for a covariate (ANCOVA).

[Go to Chapter 16 →](14-ancova.html)
:::
