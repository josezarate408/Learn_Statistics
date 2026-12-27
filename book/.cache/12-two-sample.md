

Most research questions compare **two** things: a program group with a control group, or the same students before and after. This chapter takes Chapter 12's logic and applies it to the **difference** between two samples. Two sample means can come from **independent** samples (different, unconnected people) or **correlated** samples (pairs of scores that belong together). There's a test for each, plus a test for the difference between two **proportions**.

::: {.qnote}
**The whole chapter in one breath:** we test H₀ that two populations have the same mean (or proportion). The test statistic is the **difference between the two samples** divided by its **standard error**. For independent samples, that's the **independent t-test**. For pairs, it's the **correlated (paired) t-test**, which is usually more powerful. Report how big the difference is with **Cohen's d** or **r²~pb~**, and give a confidence interval for the difference.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's questions:**

1. Are students in CRMHL schools more willing to seek help than students in control schools?
2. Did students' mental health knowledge go up from before to after the program?
3. Did a larger share of CRMHL students actually seek help than control students?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)
- `mhl_pre`: mental health literacy: a knowledge quiz score, before the program. *Coded:* 0 to 20 (higher = more knowledge)
- `mhl_post`: mental health literacy: a knowledge quiz score, after the program. *Coded:* 0 to 20
- `sought_help`: whether the student actually went for help. *Coded:* 0 = no, 1 = yes

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition | help_intent| mhl_pre| mhl_post| sought_help|
|:----------|:---------|-----------:|-------:|--------:|-----------:|
|ID001      |control   |           4|       8|        7|           0|
|ID002      |control   |           5|      11|        9|           1|
|ID003      |control   |          NA|       7|       NA|          NA|
|ID004      |control   |           4|      15|       13|           0|
|ID061      |CRMHL     |           5|       6|       10|           0|
|ID062      |CRMHL     |           5|      12|       12|           0|
|ID063      |CRMHL     |           3|       7|       10|           0|
|ID064      |CRMHL     |           7|      11|       13|           1|


:::

::: {.qroad}
**The steps in this chapter.** You'll meet the independent t-test, paired t-test and two-proportion z-test. Every one of them is done in the same order:

1. **Name your variables:** which is the outcome, and is it a number or a category? *(Pages 2, 7)*
2. **Look at the data before testing:** check the variable types, the shape (normal, or a large sample), outliers, and that each student is counted once. *(Pages 2, 5, 9)*
3. **Run the test** in R. *(Pages 5, 9, 10)*
4. **Read the results:** the test value, p-value and confidence interval, then the effect size. *(Pages 4, 5, 9)*
5. **Write it up.** *(Pages 5, 9)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how a test works rather than a step you do. The last page answers these questions with our real data, following the steps one by one, with the R code and output for each test.
:::

::: {.qwords}
**New words on this page**

- **Independent t-test:** Compares the means of two separate groups of people.
- **Paired t-test:** Compares two means from the same people (like before and after).
:::

## Page 1: Idea · The logic of comparing two samples

:::: {.qpage}
::: {.qstep}
To decide whether two populations differ, we start, as always, with hypotheses. Usually H₀ says the two population values are **equal**:

- **H₀:** μ~1~ = μ~2~ (the two population means are the same)
- **H~A~:** μ~1~ ≠ μ~2~

Directional versions (H₀: μ~1~ ≥ μ~2~; H~A~: μ~1~ < μ~2~) work too, chosen before seeing the data.

If we reject H₀, we say the two samples are **significantly different**. Remember what that means: the two samples probably come from populations with different means. It **doesn't** mean the difference is big or important. That's what effect sizes are for.
:::

::: {.qstep}
**Why two-sample tests matter.** They're the basis of the **experiment**: one group gets a treatment (the **experimental condition**), the other doesn't (the **control condition**), and everything else is kept the same. If the groups differ at the end on the **dependent variable** (the outcome), the treatment probably caused it.

You can also compare groups that weren't created by the researcher, like boys and girls. Those comparisons are **correlational**: a difference tells you the groups differ, not why. (Boys and girls differ in many ways besides gender.)
:::

::: {.qstep}
**The basic idea.** Take a random sample from each population, compute the statistic (say, the mean) for each, and find the **difference**. That difference is itself a statistic, with its own **sampling distribution of differences**: imagine drawing pairs of samples over and over, and recording the difference each time. If H₀ is true, those differences pile up around 0. The sampling distribution tells us how likely our difference would be by chance alone. If it's very unlikely (less than α), we reject H₀.
:::

::: {.qnote}
**Analogy:** two bakers each bake a batch of cookies, and you compare the average weights. Even with the same recipe, the batches won't weigh exactly the same. The question is whether the gap is bigger than the usual batch-to-batch wobble.
:::
::::

<details class="check"><summary>If two samples are "significantly different," does that mean the difference is large?</summary><div>No. It means the difference is unlikely to be chance, so the populations probably differ. How big the difference is needs an effect size.</div></details>

## Page 2: Step 1 · Two independent samples: the study

:::: {.qpage}
::: {.qstep}
Samples are **independent** when the scores in one sample aren't linked to the scores in the other, which is what usually happens with random sampling.

::: {.qstudy}
**Did the program lower stigma?**

A researcher randomly picks **20 CRMHL students** and **20 control students** and compares their stigma scores at the end of the year (1 to 5; higher means more stigma). She'll reject H₀ only with strong evidence, so she sets **α = .01**, and uses non-directional hypotheses:

- **H₀:** μ~CRMHL~ = μ~control~
- **H~A~:** μ~CRMHL~ ≠ μ~control~



```{.r}
set.seed(147)                                       # makes the random picks repeatable
a <- survey |>
  filter(condition == "CRMHL", !is.na(stigma_post)) |>  # CRMHL students with a score
  slice_sample(n = 20) |>                               # 20 at random
  pull(stigma_post)
b <- survey |>
  filter(condition == "control", !is.na(stigma_post)) |>
  slice_sample(n = 20) |>
  pull(stigma_post)
a; b
```



```{.output}
 [1] 3.00 2.00 1.50 2.50 1.25 2.75 2.50 1.75 3.00 2.00
[11] 3.50 2.75 2.75 2.25 1.75 2.50 2.25 2.25 2.00 1.25
```



```{.output}
 [1] 3.25 3.25 3.00 2.00 2.00 2.75 1.50 2.75 2.00 3.50
[11] 2.50 4.00 3.75 2.75 3.50 3.00 2.75 2.75 2.75 3.25
```


:::
:::

::: {.qstep}
**Assumptions of the independent t-test:**

1. **The data are numerical.** ✓
2. **The samples are random samples** from the two populations. ✓ (here, randomly drawn from our survey)
3. **Both populations are normally distributed**, so the sampling distribution of differences is normal too. With samples of 20 or so, it's close to normal even if the populations aren't quite.
4. **The two populations have the same variance** (σ²~1~ = σ²~2~), called **homogeneity of variance**.

**What if the assumptions are off?** The t-test is **robust**: with fairly large samples (about 10 or more per group) of roughly equal size, small violations of assumptions 3 and 4 barely matter.
:::

::: {.qstep}
**Describe first.**



```{.r}
round(c(mean_CRMHL = mean(a), mean_control = mean(b), sd_CRMHL = sd(a), sd_control = sd(b)), 3)
```



```{.output}
  mean_CRMHL mean_control     sd_CRMHL   sd_control 
       2.275        2.850        0.601        0.636 
```



CRMHL students average 2.275, control students 2.850: a difference of **−0.575** points. The two SDs are similar (0.60 and 0.64), which suggests homogeneity of variance is reasonable.
:::

::: {.qnote}
**Analogy:** two separate classrooms taking the same quiz. Nobody in one room is matched with anybody in the other; they're just two groups of strangers.
:::
::::

## Page 3: Step 3 · The independent t-test by hand

:::: {.qpage}
::: {.qstep}
**The sampling distribution of differences between means:**

1. **Shape:** normal if the populations are normal, and close to normal with bigger samples.
2. **Mean:** μ~X̄₁−X̄₂~ = μ~1~ − μ~2~. If H₀ (μ~1~ = μ~2~) is true, the mean is 0.
3. **Standard deviation** (the **standard error of the difference**): σ~X̄₁−X̄₂~ = √(σ²~1~/n~1~ + σ²~2~/n~2~).

As in Chapter 12, we don't know the population variances, so we estimate them. Gosset showed that if the assumptions hold, we can combine the two sample variances into one **pooled estimate**, s²~P~, a weighted average of the two:

$$s_P^2 = \frac{(n_1 - 1)\hat{s}_1^2 + (n_2 - 1)\hat{s}_2^2}{(n_1 - 1) + (n_2 - 1)}$$

Then the estimated standard error of the difference is

$$s_{\bar{X}_1 - \bar{X}_2} = \sqrt{\frac{s_P^2}{n_1} + \frac{s_P^2}{n_2}}$$

and the result follows a t distribution with **df = (n~1~ − 1) + (n~2~ − 1)**.
:::

::: {.qstep}
**With our numbers:**

$$s_P^2 = \frac{(19)(0.601^2) + (19)(0.636^2)}{19 + 19} = 0.3826$$

$$s_{\bar{X}_1 - \bar{X}_2} = \sqrt{\frac{0.3826}{20} + \frac{0.3826}{20}} = 0.1956$$

$$t = \frac{(\bar{X}_1 - \bar{X}_2) - 0}{s_{\bar{X}_1 - \bar{X}_2}} = \frac{−0.575}{0.1956} = −2.94$$



```{.r}
qt(0.995, df = 38)     # two-tailed cut-off for alpha = .01 (0.5% in each tail)
```



```{.output}
[1] 2.711558
```



With df = 38 and α = .01, the cut-off is ±2.712. Our t-test value, −2.94, goes past it, so we **reject H₀**: CRMHL students seem to have lower stigma than control students. A difference this big would happen less than 1% of the time if the populations had the same mean.
:::

::: {.qnote}
**Analogy:** the pooled variance is like averaging two thermometers' readings, giving more weight to the one with more measurements behind it.
:::
::::

<details class="check"><summary>Two groups have 15 and 18 students. What are the degrees of freedom for the independent t-test?</summary><div>(15 − 1) + (18 − 1) = 31.</div></details>

## Page 4: Step 4 · How big is the difference?

:::: {.qpage}
::: {.qstep}
**A confidence interval for the difference.** The point estimate of μ~1~ − μ~2~ is the difference between the sample means, −0.575. The interval is

$$CI = (\bar{X}_1 - \bar{X}_2) \pm t \times s_{\bar{X}_1 - \bar{X}_2}$$

For 90%, t = `qt(0.95, 38)` = 1.686:

90% CI = −0.575 ± 1.686 × 0.1956 = −0.575 ± 0.330 = **−0.905 to −0.245**

The whole interval is below 0, so CRMHL's stigma is believably lower, by somewhere between about 0.25 and 0.90 points.
:::

::: {.qstep}
**Cohen's d** puts the difference in standard-deviation units, using the pooled SD:

$$d = \frac{\bar{X}_1 - \bar{X}_2}{s_P} = \frac{−0.575}{0.619} = −0.93$$

The units (stigma points) cancel out, leaving a pure number. A d of about 0.2 is small, 0.5 medium and 0.8 large, so 0.93 is **large**: the groups' means are about 93% of a standard deviation apart.
:::

::: {.qstep}
**The point-biserial correlation squared**, r²~pb~ (from Chapter 6), is the share of the variation in scores that goes with group membership:

$$r^2_{pb} = \frac{t^2}{t^2 + df} = \frac{−2.94^2}{−2.94^2 + 38} = .185$$

About **19%** of the differences in stigma scores go with being in CRMHL vs control: modest, but not trivial. (R doesn't print this for t-tests, so compute it by hand.)
:::

::: {.qnote}
**Analogy:** the p-value says whether the gap is real; d and r²~pb~ say whether it's a crack or a canyon.
:::
::::

## Page 5: Step 3 · The independent t-test in R

:::: {.qpage}
::: {.qstep}
R needs one line. `var.equal = TRUE` gives the classic pooled test we did by hand:



```{.r}
t.test(a, b, var.equal = TRUE, conf.level = 0.90)    # Student's pooled t-test, with a 90% interval
```



```{.output}

	Two Sample t-test

data:  a and b
t = -2.9398, df = 38, p-value = 0.005562
alternative hypothesis: true difference in means is not equal to 0
90 percent confidence interval:
 -0.9047607 -0.2452393
sample estimates:
mean of x mean of y 
    2.275     2.850 
```



Same t and same interval as by hand. Leave out `var.equal = TRUE` and R runs **Welch's t-test**, which doesn't assume equal variances and adjusts the df. It's R's default and a safe choice when the SDs or group sizes differ a lot. Here both give almost the same answer.
:::

::: {.qstep}
**Checking the assumptions.** Two common checks:



```{.r}
shapiro.test(a); shapiro.test(b)          # normality of each group
```



```{.output}

	Shapiro-Wilk normality test

data:  a
W = 0.97427, p-value = 0.8411
```



```{.output}

	Shapiro-Wilk normality test

data:  b
W = 0.9603, p-value = 0.5498
```



```{.r}
g <- data.frame(stigma = c(a, b), group = factor(rep(c("CRMHL", "control"), each = 20)))
car::leveneTest(stigma ~ group, data = g, center = mean)    # equal variances
```



```{.output}
Levene's Test for Homogeneity of Variance (center = mean)
      Df F value Pr(>F)
group  1  0.0041 0.9496
      38               
```



- **Shapiro-Wilk test:** H₀ says the population is normal. A small p (< .05) would signal a problem. Both p-values are large, so normality looks fine.
- **Levene's test:** H₀ says the two variances are equal. Its p is large too, so homogeneity of variance looks fine.

These are tests where you **hope not** to reject H₀.

**Cohen's d** in R (`sd_pooled` is the pooled SD):



```{.r}
sd_pooled <- sqrt((19 * sd(a)^2 + 19 * sd(b)^2) / 38)
(mean(a) - mean(b)) / sd_pooled
```



```{.output}
[1] -0.92964
```


:::

::: {.qstep}
**Writing it up (APA 7):**

> CRMHL students (*M* = 2.27, *SD* = 0.60) reported lower stigma than control students (*M* = 2.85, *SD* = 0.64), *t*(38) = −2.94, *p* = .006, *d* = −0.93, 90% CI for the difference [−0.90, −0.25]. Group accounted for about 19% of the variation in stigma (*r*²~pb~ = .185).
:::
::::

## Page 6: Step 2 · Graphs for two groups

:::: {.qpage}
::: {.qstep}
A **bar chart with error bars** shows each group's mean, with a bracket for the 90% confidence interval of each mean:



```{.r}
gs <- g |>
  group_by(group) |>
  summarise(m = mean(stigma), se = sd(stigma) / sqrt(n()))   # mean and standard error per group
ggplot(gs, aes(group, m)) + geom_col(fill = c(blue, orange), width = 0.55) +
  geom_errorbar(aes(ymin = m - qt(0.95, 19) * se, ymax = m + qt(0.95, 19) * se), width = 0.15) +
  labs(x = NULL, y = "Mean stigma (1-5)")
```



![Mean stigma for the two samples. Brackets show each mean's 90% confidence interval.](figures/ch12-c12_bar-1.png)



A bar only shows the average, though. A **raincloud-style plot** shows everything: the shape of each group's scores (the "cloud"), a box plot, and each student as a dot (the "rain").



```{.r}
ggplot(g, aes(group, stigma, fill = group)) + geom_violin(alpha = 0.35, colour = NA) +
  geom_boxplot(width = 0.15, outlier.shape = NA) + geom_jitter(width = 0.08, height = 0, size = 1.8, alpha = 0.7) +
  scale_fill_manual(values = c(blue, orange), guide = "none") + coord_flip() + labs(x = NULL, y = "Stigma (1-5)")
```



![Each dot is one student. The shapes show where scores pile up; the boxes show the median and middle 50%.](figures/ch12-c12_rain-1.png)



The groups overlap a lot, even though their means differ significantly. That's typical, and it's why effect sizes matter.
:::

::: {.qnote}
**Analogy:** the bar chart is a headline; the raincloud plot is the full article.
:::
::::

::: {.qtip}
**Tip:** R's `t.test()` uses Welch's version by default. That's a good thing: keep the default unless you have a strong reason not to.
:::

## Page 7: Step 1 · Correlated samples: pairs of scores

::: {.qwords}
**New words on this page**

- **Repeated measures:** Measuring the same people more than once, like before, after and later.
:::

:::: {.qpage}
::: {.qstep}
Two samples are **correlated** when each score in one sample is paired with a score in the other, and the paired scores tend to be similar. A test using correlated samples is usually **more powerful** than an independent t-test: it's more likely to detect a real difference. There are three common ways to get correlated samples:

1. **Measure the same people twice**, under two conditions or at two times ("test-retest" or **repeated-measures** studies).
2. **Match pairs** of people on something related to the outcome (like prior grades), then randomly assign one of each pair to each condition (a **matched-pairs** design).
3. **Use naturally occurring pairs** who are alike, like identical twins, and put one of each pair in each condition.
:::

::: {.qstep}
::: {.qstudy}
**Before and after**

At CRMHL school S15, a counselor compares 12 students' stigma scores at the **start** of the year (before the program) and at the **end** (after it). She wants to detect a change in either direction, with α = .05:

- **H₀:** μ~before~ = μ~after~
- **H~A~:** μ~before~ ≠ μ~after~



```{.r}
pr <- survey |>
  filter(school_id == "S15") |>
  select(student_id, stigma_pre, stigma_post) |>
  drop_na() |>                  # students with both scores
  slice(1:12)                   # the first 12
pr        # each row is one student: before and after
```



```{.output}
   student_id stigma_pre stigma_post
1       ID421       3.50        2.25
2       ID422       2.00        1.50
3       ID423       2.75        2.00
4       ID424       3.75        3.00
5       ID425       3.50        2.75
6       ID426       2.25        2.50
7       ID427       4.00        3.25
8       ID428       1.00        1.00
9       ID429       2.50        3.25
10      ID430       2.25        1.00
11      ID431       4.00        3.25
12      ID432       2.25        2.50
```


:::

**Assumptions:** numerical data ✓; random samples (these are the first 12 students at one school, not a random sample, so be cautious about generalizing) and normally distributed populations. With small samples like this, it's worth checking normality.



```{.r}
round(c(mean_before = mean(pr$stigma_pre), mean_after = mean(pr$stigma_post),
        sd_before = sd(pr$stigma_pre), sd_after = sd(pr$stigma_post),
        r = cor(pr$stigma_pre, pr$stigma_post)), 3)
```



```{.output}
mean_before  mean_after   sd_before    sd_after 
      2.812       2.354       0.936       0.829 
          r 
      0.752 
```



Stigma went from 2.81 to 2.35. Notice the correlation between before and after: r = 0.75. Students who started high tended to stay relatively high. That's what makes these samples correlated.
:::

::: {.qnote}
**Analogy:** weighing yourself before and after a holiday. Comparing you with yourself removes everything that makes you different from other people, so even a small change shows up clearly.
:::
::::

## Page 8: Step 3 · The correlated t-test by hand

:::: {.qpage}
::: {.qstep}
The sampling distribution of differences between correlated means has the same shape and mean as before (mean 0 if H₀ is true). The difference is in the **standard error**, which gets an extra piece:

$$s_{\bar{X}_1 - \bar{X}_2} = \sqrt{\frac{\hat{s}_1^2}{n_1} + \frac{\hat{s}_2^2}{n_2} - 2r\,s_{\bar{X}_1}s_{\bar{X}_2}}$$

The new part, −2r × s~X̄₁~ × s~X̄₂~, **shrinks** the standard error in proportion to the correlation r between the pairs. That makes sense: when paired scores are similar, the two means tend to be similar too, so their difference wobbles less. A smaller standard error means a bigger t, and more power.

The df also changes: **df = n~pairs~ − 1**, because the two sets of scores aren't independent of each other.
:::

::: {.qstep}
**With our numbers** (after minus before; the direction doesn't matter for a two-tailed test):

X̄~after~ − X̄~before~ = 2.35 − 2.81 = −0.46

$$s_{\bar{X}_1 - \bar{X}_2} = \sqrt{\frac{0.94^2}{12} + \frac{0.83^2}{12} - 2(0.75)\left(\frac{0.94}{\sqrt{12}}\right)\left(\frac{0.83}{\sqrt{12}}\right)} = 0.182$$

$$t = \frac{−0.458 - 0}{0.182} = −2.52$$

With df = 12 − 1 = 11, the two-tailed cut-off for α = .05 is `qt(0.975, 11)` = ±2.201. Our t goes past it, so we **reject H₀**: stigma dropped from the start to the end of the year.

**A confidence interval** uses the same formula as before: 90% CI = −0.458 ± 1.796 × 0.182 = **−0.78 to −0.13**.

Keep the limits in mind: with no control group, we can't tell whether the program caused the drop. Stigma might drop over a school year anyway.
:::

::: {.qnote}
**Analogy:** if two runners always finish close together, a gap between them on race day is easier to notice than a gap between two runners picked at random.
:::
::::

<details class="check"><summary>Why does a correlated t-test have a smaller standard error than an independent one?</summary><div>Because the −2r part subtracts from it: when paired scores are similar, the difference between their means wobbles less.</div></details>

## Page 9: Step 3 · The correlated t-test in R

::: {.qwords}
**New words on this page**

- **Non-parametric test:** A test that works with ranks instead of raw scores, so it doesn't need normal data.
:::

:::: {.qpage}
::: {.qstep}
In R, add `paired = TRUE`. The two vectors must be in the same order, so each row is one pair:



```{.r}
t.test(pr$stigma_post, pr$stigma_pre, paired = TRUE, conf.level = 0.90)
```



```{.output}

	Paired t-test

data:  pr$stigma_post and pr$stigma_pre
t = -2.5236, df = 11, p-value = 0.0283
alternative hypothesis: true mean difference is not equal to 0
90 percent confidence interval:
 -0.7845034 -0.1321633
sample estimates:
mean difference 
     -0.4583333 
```



R works with each student's **difference score** (after − before). The "mean difference" is −0.458, the same as the difference between the means. In fact, the paired t-test is just a one-sample t-test (Chapter 12) on the difference scores, against 0. Its normality check is about those differences:



```{.r}
dif <- pr$stigma_post - pr$stigma_pre       # each student's change
dif
```



```{.output}
 [1] -1.25 -0.50 -0.75 -0.75 -0.75  0.25 -0.75  0.00  0.75
[10] -1.25 -0.75  0.25
```



```{.r}
shapiro.test(dif)                           # are the changes roughly normal?
```



```{.output}

	Shapiro-Wilk normality test

data:  dif
W = 0.89178, p-value = 0.1242
```



```{.r}
mean(dif) / sd(dif)                         # Cohen's d for pairs
```



```{.output}
[1] -0.7284928
```


:::

::: {.qstep}
**If normality is doubtful**, use the non-parametric **Wilcoxon signed-rank test**, which doesn't assume a particular shape. It ranks the differences by size (ignoring sign), then compares the total of the positive ranks with the total of the negative ones.



```{.r}
wilcox.test(pr$stigma_post, pr$stigma_pre, paired = TRUE, exact = FALSE)
```



```{.output}

	Wilcoxon signed rank test with continuity
	correction

data:  pr$stigma_post and pr$stigma_pre
V = 9.5, p-value = 0.03722
alternative hypothesis: true location shift is not equal to 0
```



(`exact = FALSE` tells R to use an approximation, because some students have the same change or no change at all, and the exact method can't handle ties.) If both tests agree, the result isn't an artifact of the assumptions.

**Effect sizes for pairs:**

- **Cohen's d** = mean difference ÷ SD of the differences = −0.73: the average change is about 73% of a standard deviation of the changes.
- **r²~pb~** = t² ÷ (t² + df) = −2.52² ÷ (−2.52² + 11) = .367: time accounts for about 37% of the variation.

:::

::: {.qstep}
**A graph for pairs** connects each student's two scores, so you see every person's change:



```{.r}
long <- data.frame(id = rep(pr$student_id, 2), time = rep(c("Start", "End"), each = 12), stigma = c(pr$stigma_pre, pr$stigma_post))
long$time <- factor(long$time, c("Start", "End"))
ggplot(long, aes(time, stigma, group = id)) + geom_line(colour = "grey60") + geom_point(colour = blue, size = 2.2) + labs(x = NULL, y = "Stigma (1-5)")
```



![Each line is one student, from the start to the end of the year.](figures/ch12-c12_pplot-1.png)



Most lines slope down, but a few go up: the average hides individual differences.
:::

::: {.qstep}
**Writing it up (APA 7):**

> At school S15, students' stigma decreased from the start (*M* = 2.81, *SD* = 0.94) to the end of the year (*M* = 2.35, *SD* = 0.83), *t*(11) = −2.52, *p* = .028, *d* = −0.73, 90% CI [−0.78, −0.13]. A Wilcoxon signed-rank test gave the same conclusion.
:::
::::

## Page 10: Step 3 · Two proportions

:::: {.qpage}
::: {.qstep}
We can also compare the **proportions** of two independent samples with the **large-sample test of the difference between proportions**.

::: {.qstudy}
**Who reached out?**

Did CRMHL students seek help more often than control students? Of 283 CRMHL students, 110 sought help (P~1~ = .389); of 281 control students, 69 did (P~2~ = .246).

- **H₀:** p~CRMHL~ = p~control~
- **H~A~:** p~CRMHL~ ≠ p~control~, with α = .05

:::

**Assumptions:** the data are categorical (yes/no) ✓; the samples are independent random samples (these students aren't a random sample of all students, so generalize carefully); and the samples are big enough: n × P and n × Q above 10 for both groups (110, 173, 69, 212 ✓).
:::

::: {.qstep}
**By hand.** H₀ says the two population proportions are equal but doesn't say what they are, so we estimate the shared value by **pooling** both samples:

$$p_{est} = \frac{n_1P_1 + n_2P_2}{n_1 + n_2} = \frac{110 + 69}{283 + 281} = .317, \quad q_{est} = 1 - p_{est} = .683$$

$$s_{P_1 - P_2} = \sqrt{\frac{p_{est}\,q_{est}}{n_1} + \frac{p_{est}\,q_{est}}{n_2}} = .039$$

$$z = \frac{P_1 - P_2}{s_{P_1 - P_2}} = \frac{.389 - .246}{.039} = 3.65$$

z = 3.65 is beyond ±1.96, so we **reject H₀**: CRMHL students sought help more often.
:::

::: {.qstep}
**A confidence interval** for p~1~ − p~2~ uses each sample's own proportion (no pooling, since we're no longer assuming they're equal):

$$s_{P_1 - P_2} = \sqrt{\frac{P_1Q_1}{n_1} + \frac{P_2Q_2}{n_2}} = .039$$

90% CI = .143 ± 1.65 × .039 = **.079 to .207**: CRMHL's help-seeking rate is believably about 8 to 21 percentage points higher.

**In R:**



```{.r}
prop.test(c(110, 69), n = c(283, 281), correct = FALSE, conf.level = 0.90)
```



```{.output}

	2-sample test for equality of proportions without
	continuity correction

data:  c(110, 69) out of c(283, 281)
X-squared = 13.335, df = 1, p-value = 0.0002605
alternative hypothesis: two.sided
90 percent confidence interval:
 0.0794597 0.2068223
sample estimates:
   prop 1    prop 2 
0.3886926 0.2455516 
```



R reports `X-squared`, which is z² (3.65² = 13.33), and the same interval.
:::

::: {.qnote}
**Analogy:** pooling for the test is like assuming two coins are identical and flipping both to learn about "the" coin. For the interval, we treat them as two different coins and measure each one separately.
:::
::::

## Page 11: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. Two samples are \_\_\_\_\_ when the scores in one aren't linked to the scores in the other.</summary><div>independent</div></details>

<details class="check"><summary>b. The assumption that two populations have the same variance is called \_\_\_\_\_.</summary><div>homogeneity of variance</div></details>

<details class="check"><summary>c. For an independent t-test with groups of 12 and 16, df = \_\_\_\_\_.</summary><div>(12 − 1) + (16 − 1) = 26</div></details>

<details class="check"><summary>d. For a correlated t-test with 15 pairs, df = \_\_\_\_\_.</summary><div>15 − 1 = 14</div></details>

<details class="check"><summary>e. A correlated t-test is usually more \_\_\_\_\_ than an independent one, because \_\_\_\_\_.</summary><div>powerful; the correlation between pairs makes the standard error smaller</div></details>

<details class="check"><summary>f. Cohen's d of 0.5 means the means are about \_\_\_\_\_ apart.</summary><div>half a standard deviation</div></details>

<details class="check"><summary>g. A comparison of boys and girls is \_\_\_\_\_, not experimental, so a difference doesn't show \_\_\_\_\_.</summary><div>correlational; what caused it</div></details>

**2. Mental health knowledge.** Compare CRMHL and control students' end-of-year knowledge (`mhl_post`) with 25 random students per group: `set.seed(8)`, then `sample()` 25 from each group's non-missing `mhl_post` scores. Run the pooled t-test (α = .05, two-tailed), and give Cohen's d.

<details class="check"><summary>Answer</summary><div>



CRMHL: *M* = 11.88; control: *M* = 11.16. `t.test(xa, xb, var.equal = TRUE)` gives *t*(48) = 0.71, *p* = .481: don't reject H₀. Cohen's *d* = 0.20.

</div></details>

**3. Knowledge before and after.** At CRMHL school S03, take the first 12 students with both `mhl_pre` and `mhl_post`. Did knowledge change? Run the paired t-test and the Wilcoxon signed-rank test.

<details class="check"><summary>Answer</summary><div>



Knowledge rose from 9.42 to 11.50. `t.test(post, pre, paired = TRUE)` gives *t*(11) = 4.30, *p* = .001: knowledge increased. The Wilcoxon test (`wilcox.test(post, pre, paired = TRUE, exact = FALSE)`) agrees, p = .008.

</div></details>

**4. Help-seeking by gender.** Among students who answered, 87 of 262 boys and 87 of 284 girls sought help. Is there a significant difference? Give the 90% CI.

<details class="check"><summary>Answer</summary><div>



Boys: .332; girls: .306. `prop.test(c(87, 87), n = c(262, 284), correct = FALSE, conf.level = 0.90)` gives z = 0.64, p = .519: no significant difference. 90% CI for the difference: -.040 to .091, which includes 0. Because gender isn't assigned by the researcher, this comparison is correlational anyway.

</div></details>

## Summary

- Two-sample tests usually test H₀ that two populations have the **same** mean or proportion. "Significantly different" means the difference is unlikely to be chance, not that it's large or important. In experiments, a significant difference points to a cause; in comparisons of existing groups (like boys and girls), it doesn't.
- The test statistic comes from the **sampling distribution of differences**: centered on 0 if H₀ is true, with a standard error that we estimate from the samples.
- **Independent t-test:** pool the two variances (s²~P~), find s~X̄₁−X̄₂~ = √(s²~P~/n~1~ + s²~P~/n~2~), and t = difference ÷ standard error, with df = (n~1~ − 1) + (n~2~ − 1). It assumes normal populations with equal variances, but it's **robust** with about 10+ per group of similar sizes. In R: `t.test(x, y, var.equal = TRUE)`, or the default Welch version. Check with `shapiro.test()` and `car::leveneTest()`.
- **Correlated t-test:** for repeated measures, matched pairs or natural pairs. The correlation between pairs shrinks the standard error, making it more powerful; df = n~pairs~ − 1. It's the same as a one-sample t-test on the difference scores. In R: `t.test(x, y, paired = TRUE)`; if normality is doubtful, use `wilcox.test(x, y, paired = TRUE)`.
- **Effect sizes:** Cohen's d = difference ÷ SD (0.2 small, 0.5 medium, 0.8 large); r²~pb~ = t² ÷ (t² + df), the share of variation that goes with the group or condition.
- **Confidence interval for a difference:** difference ± t × standard error.
- **Two proportions:** pool the proportions for the test, z = (P~1~ − P~2~) ÷ s~P₁−P₂~; use each sample's own P for the interval. In R: `prop.test(c(k1, k2), n = c(n1, n2), correct = FALSE)`.
- Show the data, not just the means: bar charts with error bars, raincloud plots for groups, and connected lines for pairs.

## Page 12: Your project: a real question, start to finish

::: {.qwords}
**New words on this page**

- **Cell:** One combination of factor levels, like control girls.
- **Mixed design:** A design with at least one between-groups factor and one repeated-measures factor.
- **Mann–Whitney test:** Another name for the Wilcoxon rank-sum test for two separate groups.
:::

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
This chapter has three tests, so there are three short projects. Each one follows the same five steps.
:::

::: {.qstep}
### Project A: Are CRMHL students more willing to seek help?

**Our question:** Are students in CRMHL schools more willing to seek help than students in control schools?

**Why an independent t-test?** The outcome is a **number**, and we're comparing **two separate groups** of different students. Our hypotheses:

- **H₀:** the two groups have the same average willingness in the population.
- **H₁:** their averages differ.
- **α = .05.**

**Step 1 · Name your variables.** `help_intent`, the outcome (1 to 7). `condition`, the two groups (control or CRMHL).

**Step 2 · Look at the data before testing.**



```{.r}
survey |>
  filter(!is.na(help_intent)) |>
  group_by(condition) |>
  summarise(n = n(), mean = mean(help_intent), sd = sd(help_intent))
```



```{.output}
# A tibble: 2 × 4
  condition     n  mean    sd
  <fct>     <int> <dbl> <dbl>
1 control     272  4.47  1.29
2 CRMHL       263  5.06  1.23
```



```{.r}
ggplot(survey |> filter(!is.na(help_intent)), aes(condition, help_intent)) + geom_boxplot() + labs(x = NULL, y = "Willingness")
```



![](figures/ch12-p12_a-1.png)



**What we see:** control students average 4.47 (SD = 1.29, *n* = 272) and CRMHL students 5.06 (SD = 1.23, *n* = 263). The boxes show no wild outliers.

*Check: roughly normal in each group?* With more than 260 students per group, the central limit theorem covers us even if the shapes were a bit off. **Passes.**

*Check: similar spread?* The SDs (1.29 and 1.23) are nearly the same. And R's default Welch t-test doesn't need equal spreads anyway. **Passes.**

*Check: each student counted once, in one group?* Yes. **Passes.**

**Step 3 · Run the test.**



```{.r}
t.test(help_intent ~ condition, data = survey)
```



```{.output}

	Welch Two Sample t-test

data:  help_intent by condition
t = -5.4515, df = 532.87, p-value = 7.648e-08
alternative hypothesis: true difference in means between group control and group CRMHL is not equal to 0
95 percent confidence interval:
 -0.8081126 -0.3799885
sample estimates:
mean in group control   mean in group CRMHL 
             4.470588              5.064639 
```



**Step 4 · Read the results.** R subtracts in the order the groups appear (control minus CRMHL), so the difference is negative: CRMHL students score 0.59 points **higher**. Welch's t(532.9) = −5.45, p < .001, and the 95% confidence interval for the difference runs from 0.38 to 0.81 points. We **reject H₀**.



```{.r}
effectsize::cohens_d(help_intent ~ condition, data = survey)
```



```{.output}
Cohen's d |         95% CI
--------------------------
-0.47     | [-0.64, -0.30]

- Estimated using pooled SD.
```



d = 0.47 (R prints −0.47 because of the subtraction order), a **medium** effect.

**Step 5 · Answer the question in plain words.** Yes. CRMHL students were more willing to seek help, by about half a point on the 7-point scale.

> CRMHL students reported greater willingness to seek help (*M* = 5.06, *SD* = 1.23) than control students (*M* = 4.47, *SD* = 1.29), Welch's *t*(532.9) = 5.45, *p* < .001, difference = 0.59, 95% CI [0.38, 0.81], *d* = 0.47.
:::

::: {.qstep}
### Project B: Did knowledge go up from before to after?

**Our question:** Did students' mental health knowledge go up from before to after the program?

**Why a paired t-test?** The **same students** took the knowledge quiz **twice**. Our hypotheses:

- **H₀:** the average change in the population is 0.
- **H₁:** it isn't 0.
- **α = .05.**

**Step 1 · Name your variables.** `mhl_pre` and `mhl_post`, knowledge before and after (0 to 20), for the same students.

**Step 2 · Look at the data before testing.** For a paired test, what matters is each student's **change**, so we check the changes:



```{.r}
both <- survey |>
  filter(!is.na(mhl_post)) |>
  mutate(change = mhl_post - mhl_pre)     # after minus before
nrow(both)
```



```{.output}
[1] 564
```



```{.r}
summary(both$change)
```



```{.output}
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
 -5.000   0.000   1.000   1.445   3.000   7.000 
```



```{.r}
ggplot(both, aes(change)) + geom_histogram(bins = 20) + labs(x = "Change in knowledge (after minus before)", y = "Students")
```



![](figures/ch12-p12_d-1.png)



**What we see:** 564 students have both scores. The changes form a hill centered a little above 0, with no wild values. **Passes.** (Skew is −0.01, essentially symmetric.)

**Step 3 · Run the test.**



```{.r}
t.test(both$mhl_post, both$mhl_pre, paired = TRUE)
```



```{.output}

	Paired t-test

data:  both$mhl_post and both$mhl_pre
t = 14.741, df = 563, p-value < 2.2e-16
alternative hypothesis: true mean difference is not equal to 0
95 percent confidence interval:
 1.252491 1.637580
sample estimates:
mean difference 
       1.445035 
```



**Step 4 · Read the results.** Knowledge rose from an average of 9.83 to 11.28, a change of 1.45 points (SD of the changes = 2.33). t(563) = 14.74, p < .001, and the 95% confidence interval for the change runs from 1.25 to 1.64. We **reject H₀**.



```{.r}
effectsize::cohens_d(both$mhl_post, both$mhl_pre, paired = TRUE)
```



```{.output}
Cohen's d |       95% CI
------------------------
0.62      | [0.53, 0.71]
```



d = 0.62, a **medium-to-large** change. One caution: this includes students from **both** conditions, so it shows that knowledge rose, not that the program caused it. Comparing the change in the two groups needs a mixed design (Chapter 20).

**Step 5 · Answer the question in plain words.** Yes. On average, students knew about 1.5 more quiz answers after the program than before.

> Mental health knowledge increased from before (*M* = 9.83) to after the program (*M* = 11.28), *t*(563) = 14.74, *p* < .001, mean change = 1.45, 95% CI [1.25, 1.64], *d* = 0.62.
:::

::: {.qstep}
### Project C: Did more CRMHL students actually seek help?

**Our question:** Did a larger share of CRMHL students actually seek help than control students?

**Why a two-proportion test?** The outcome is **yes/no**, and we're comparing **two separate groups**. Our hypotheses:

- **H₀:** the two groups have the same share in the population.
- **H₁:** the shares differ.
- **α = .05.**

**Step 1 · Name your variables.** `sought_help`, the outcome (0 or 1). `condition`, the two groups.

**Step 2 · Look at the data before testing.**



```{.r}
tab <- table(survey$condition, survey$sought_help)
tab
```



```{.output}
         
            0   1
  control 212  69
  CRMHL   173 110
```



```{.r}
round(prop.table(tab, 1), 3)
```



```{.output}
         
              0     1
  control 0.754 0.246
  CRMHL   0.611 0.389
```



**What we see:** 69 of 281 control students (24.6%) and 110 of 283 CRMHL students (38.9%) sought help. Every cell of the table has well over 10 students, so the test's condition **passes**. Each student is counted once.

**Step 3 · Run the test.**



```{.r}
prop.test(tab[, "1"], rowSums(tab), correct = FALSE)
```



```{.output}

	2-sample test for equality of proportions without
	continuity correction

data:  tab[, "1"] out of rowSums(tab)
X-squared = 13.335, df = 1, p-value = 0.0002605
alternative hypothesis: two.sided
95 percent confidence interval:
 -0.21902191 -0.06726005
sample estimates:
   prop 1    prop 2 
0.2455516 0.3886926 
```



**Step 4 · Read the results.** χ²(1) = 13.33, p < .001. The difference is 14.3 percentage points; R shows its 95% confidence interval as control minus CRMHL, −21.9 to −6.7 points. We **reject H₀**.

**Step 5 · Answer the question in plain words.** Yes. About 39% of CRMHL students sought help, compared with about 25% of control students.

> More CRMHL students sought help (38.9%) than control students (24.6%), χ²(1, *N* = 564) = 13.33, *p* < .001, difference = 14.3 percentage points, 95% CI [6.7, 21.9].
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

**Independent t-test**

- *The outcome is numeric and the groups are separate people:* The same students twice? Use the paired t-test (next workflow).
- *Roughly normal within each group, or large groups:* Small groups and strong skew? Use the Mann–Whitney test: `wilcox.test(help_intent ~ condition, data = survey)` (Chapter 21).
- *Similar spread in the two groups:* Nothing to change: keep Welch's test, the default. Only use `var.equal = TRUE` if you have a strong reason.
- *No extreme outliers:* Check for typos; report with and without them, or use Mann–Whitney.
- *Each student counted once (independence):* Students clustered in schools: check with a multilevel model (Chapter 28).

**Paired t-test**

- *The two scores belong to the same students:* Different students in each column? Use the independent t-test.
- *The differences are roughly normal, or there are many pairs:* Few pairs and strong skew? Use the Wilcoxon signed-rank test: `wilcox.test(both$mhl_post, both$mhl_pre, paired = TRUE)`.
- *No extreme changes:* Check for data-entry errors; report with and without them.

**Two-proportion z-test**

- *The outcome is yes/no and the groups are separate students:* More than two groups or answers? Use chi-square (Chapter 14).
- *Enough yeses and nos in each group:* Small counts? Use Fisher's exact test: `fisher.test(table(...))`.
- *Each student counted once (independence):* Clustered data need a multilevel logistic model.

:::
::::

::: {.qwrong}
**What could go wrong?** **Using the wrong t-test for before-and-after data.** Treating the same students' two scores as two separate groups throws away your secret weapon (each student is their own comparison). Let the design pick the test.
:::

::: {.qnext}
**Next chapter:** Chapter 14 shows how to test categories and counts with chi-square, for more than two groups or any two categorical variables.

[Go to Chapter 14 →](20-chi-square.html)
:::
