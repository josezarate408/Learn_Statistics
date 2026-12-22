

A t-test compares two groups. What if you have three, four or five? Three study methods, five home-language groups, four combinations of program and family background. You could run a t-test for every pair, but with four groups that's six tests, and every extra test raises your chance of a false alarm (Chapter 10). **Analysis of variance (ANOVA)** tests all the groups at once with a single test.

## The question ANOVA asks

The null hypothesis is that every group has the same population mean:

$$H_0: \mu_1 = \mu_2 = \dots = \mu_k$$

The alternative is that **at least one** mean is different. ANOVA doesn't say which one; that comes later.

The name sounds odd: it's called analysis of **variance** but it tests **means**. That's because it works by comparing two kinds of variability. Let's see how with a tiny example you can check by hand.

::: {.box .worked}
Practice data: nine students try three apps for learning vocabulary and take a 10-word quiz. App A: **2, 3, 4**. App B: **4, 5, 6**. App C: **6, 7, 8**.

**Problem.** Write the hypotheses, and say why one ANOVA beats three t-tests.

1. $H_0$: $\mu_A = \mu_B = \mu_C$ (all apps work equally well).
2. $H_1$: at least one app's mean differs.
3. Three t-tests (A–B, A–C, B–C) at $\alpha = .05$ each give about $1 - 0.95^3 = 14\%$ chance of at least one false alarm. One ANOVA keeps it at 5%.

**Answer:** ANOVA asks one question about all three means at once.
:::

## A tiny example

Twelve students are randomly assigned to study for a quiz in one of three ways. Here are their scores out of 10:

| Flashcards | Rereading notes | Practice tests |
|---|---|---|
| 6 | 4 | 8 |
| 7 | 5 | 9 |
| 8 | 6 | 10 |
| 7 | 5 | 9 |
| **mean 7** | **mean 5** | **mean 9** |

The **grand mean** of all 12 students is 7.



![Quiz scores for three study methods. Dashed line: the grand mean. Short lines: each group's mean. ANOVA asks whether the group means are farther apart than the spread inside the groups would lead you to expect.](figures/ch13-toyplot-1.png)



### Splitting the variability

Each student's distance from the grand mean can be split into two parts:

$$\underbrace{(\text{score} - \text{grand mean})}_{\text{total}} = \underbrace{(\text{group mean} - \text{grand mean})}_{\text{between groups}} + \underbrace{(\text{score} - \text{group mean})}_{\text{within groups}}$$

- **Between groups**: how far your group's average is from everyone's average. This is the part explained by the study method.
- **Within groups**: how far you are from your own group's average. This is the noise: students differ even when they study the same way.

Square these distances and add them up over all students, and you get **sums of squares** (SS). They add up perfectly:

$$SS_{\text{total}} = SS_{\text{between}} + SS_{\text{within}}$$

Let's compute them for our example:

- $SS_{\text{between}}$: each group mean's distance from 7 is 0, −2 and +2. Squared: 0, 4, 4. Each group has 4 students, so $SS_{\text{between}} = 4 \times (0 + 4 + 4) = 32$.
- $SS_{\text{within}}$: within flashcards the distances from 7 are −1, 0, +1, 0, squared and added: 2. Rereading and practice tests are the same pattern: 2 each. So $SS_{\text{within}} = 6$.
- $SS_{\text{total}} = 32 + 6 = 38$.

::: {.box .worked}
Practice data: nine students try three apps for learning vocabulary and take a 10-word quiz. App A: **2, 3, 4**. App B: **4, 5, 6**. App C: **6, 7, 8**.

**Problem.** Compute $SS_{\text{between}}$, $SS_{\text{within}}$ and $SS_{\text{total}}$.

1. Group means: A = 3, B = 5, C = 7. Grand mean = $(3 + 5 + 7)/3 = 5$ (groups are equal size).
2. Between: each group mean's squared distance from 5 is 4, 0, 4. Times 3 students each: $3 \times (4 + 0 + 4) = 24$.
3. Within: in each group the scores are 1 below, equal to, and 1 above the group mean: $1 + 0 + 1 = 2$ per group, so $2 \times 3 = 6$.
4. Total: $24 + 6 = 30$. (Check: squared distances of all nine scores from 5 are 9, 4, 1, 1, 0, 1, 1, 4, 9 = 30.)

**Answer:** SS between 24, within 6, total 30.
:::

### The F ratio

Divide each SS by its **degrees of freedom** to get a **mean square** (MS), a kind of average variability:

- Between: $df = k - 1 = 2$, so $MS_{\text{between}} = 32 / 2 = 16$.
- Within: $df = N - k = 12 - 3 = 9$, so $MS_{\text{within}} = 6 / 9 = 0.67$.

The test statistic is their ratio:

$$F = \frac{MS_{\text{between}}}{MS_{\text{within}}} = \frac{16}{0.67} = 24$$

::: {.box .plain}
**F compares the spread between groups to the spread within groups.** If the method made no difference, group means would differ only by chance, about as much as students differ within groups, and F would be around 1. A big F means the groups are farther apart than chance alone would produce.
:::

Under $H_0$, F follows an **F distribution** with $(k - 1, N - k)$ degrees of freedom. The p-value is the area to the right of our F:



```{.r}
toy <- data.frame(method = rep(c("Flashcards", "Rereading", "Practice tests"), each = 4),
                  score = c(6, 7, 8, 7, 4, 5, 6, 5, 8, 9, 10, 9))
summary(aov(score ~ method, data = toy))
```



```{.output}
            Df Sum Sq Mean Sq F value   Pr(>F)    
method       2     32  16.000      24 0.000247 ***
Residuals    9      6   0.667                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



::: {.box .code}
Here's what each part does:

- `rep(c(...), each = 4)` writes each method name 4 times, one per student.
- `aov(score ~ method, data = toy)` fits a one-way ANOVA: score by method.
- `summary()` prints the ANOVA table: df, sums of squares, mean squares, F and the p-value (`Pr(>F)`).
:::


R's ANOVA table shows exactly our numbers: SS of 32 and 6, mean squares of 16 and 0.667, F = 24, and a tiny p-value. The study method clearly matters.

::: {.box .worked}
Practice data: nine students try three apps for learning vocabulary and take a 10-word quiz. App A: **2, 3, 4**. App B: **4, 5, 6**. App C: **6, 7, 8**.

**Problem.** Finish the ANOVA: mean squares, F and p.

1. $df_{\text{between}} = 3 - 1 = 2$; $MS_{\text{between}} = 24/2 = 12$.
2. $df_{\text{within}} = 9 - 3 = 6$; $MS_{\text{within}} = 6/6 = 1$.
3. $F = 12/1 = 12$ with (2, 6) df.



```{.r}
apps <- data.frame(app = rep(c("A", "B", "C"), each = 3), score = c(2, 3, 4, 4, 5, 6, 6, 7, 8))
summary(aov(score ~ app, data = apps))
```



```{.output}
            Df Sum Sq Mean Sq F value Pr(>F)   
app          2     24      12      12  0.008 **
Residuals    6      6       1                  
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



**The code:**

`aov()` fits the ANOVA and `summary()` prints the table.


**Answer:** F(2, 6) = 12, p = .008: the apps don't all work equally well.
:::

## A real example

Does willingness to seek help differ across four groups formed by condition and whether the student is the first in their family to go to college?



```{.r}
aggregate(help_intent ~ group, data = survey, FUN = function(x) round(mean(x), 2))
```



```{.output}
                    group help_intent
1 control, continuing-gen        4.33
2      control, first-gen        4.60
3   CRMHL, continuing-gen        5.00
4        CRMHL, first-gen        5.11
```



```{.r}
fit <- aov(help_intent ~ group, data = survey)
summary(fit)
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



::: {.box .code}
Here's what each part does:

- `aggregate(y ~ group, FUN = ...)` gives each group's mean, rounded to 2 decimals.
- `fit <- aov(...)` fits the ANOVA and stores it, so later code can reuse it.
- `summary(fit)` prints the ANOVA table.
:::




```{.r}
ggplot(subset(survey, !is.na(help_intent)), aes(group, help_intent)) +
  stat_summary(fun.data = mean_cl_normal, geom = "errorbar", width = 0.15, colour = blue, linewidth = 1) +
  stat_summary(fun = mean, geom = "point", size = 4, colour = orange) +
  labs(x = NULL, y = "Mean willingness (1–7)") + theme(axis.text.x = element_text(size = 11))
```



![Willingness to seek help in four groups, with means and 95% confidence intervals.](figures/ch13-realplot-1.png)



::: {.box .code}
Here's what each part does:

- The first `stat_summary()` computes each group's mean and 95% CI (`mean_cl_normal`) and draws the CI as an error bar.
- The second draws each mean as an orange dot.
- `theme(axis.text.x = element_text(size = 11))` makes the group labels smaller so they fit.
:::


F is large and p < .001: at least one group mean differs.

::: {.box .worked}
**Problem.** Read this R output: `group  Df 3  Sum Sq 52.7  Mean Sq 17.58  F 11.09  p 4.5e-07`; `Residuals  Df 531  Sum Sq 842.1  Mean Sq 1.586`. Check F and state the conclusion.

1. $MS_{\text{between}} = 52.7/3 = 17.57$. $MS_{\text{within}} = 842.1/531 = 1.586$.
2. $F = 17.57/1.586 = 11.08$, matching the output (rounding).
3. With df (3, 531), p is far below .001.

**Answer:** At least one of the four groups differs in willingness to seek help, F(3, 531) = 11.09, p < .001.
:::

## Effect size: eta squared

How much of the variation do the groups explain? **Eta squared** is the share of the total SS that lies between groups:

$$\eta^2 = \frac{SS_{\text{between}}}{SS_{\text{total}}}$$

In the tiny example, $\eta^2 = 32 / 38 = 0.84$: the study method explains 84% of the variation (made-up data are tidy!). For the real data:



```{.r}
ss <- summary(fit)[[1]][["Sum Sq"]]
ss[1] / sum(ss)
```



```{.output}
[1] 0.05894617
```



::: {.box .code}
Here's what each part does:

- `summary(fit)[[1]]` is the ANOVA table, and `[["Sum Sq"]]` pulls out its sums-of-squares column (between, then within).
- `ss[1] / sum(ss)` is η²: between-groups SS ÷ total SS.
:::


About 6% of the variation in willingness lies between the four groups. That's ANOVA's version of $R^2$ from regression. **Omega squared** ($\omega^2$) is a slightly less biased version you'll sometimes see reported.

::: {.box .worked}
Practice data: nine students try three apps for learning vocabulary and take a 10-word quiz. App A: **2, 3, 4**. App B: **4, 5, 6**. App C: **6, 7, 8**.

**Problem.** Compute $\eta^2$ for the apps example and for the real example (SS between 52.7, SS within 842.1).

1. Apps: $24/30 = 0.80$.
2. Real data: $52.7/(52.7 + 842.1) = 52.7/894.8 = 0.059$.

**Answer:** The apps explain 80% of the variation in quiz scores (tidy made-up data); the real groups explain about 6% of the variation in willingness. Real effects are usually much smaller.
:::

## Which groups differ?

A significant F says "some means differ," not which ones. Two strategies follow.

### Post hoc comparisons

**Post hoc** ("after this") tests compare every pair of groups while controlling the overall false-alarm rate. The standard choice is **Tukey's HSD** ("honestly significant difference"):



```{.r}
TukeyHSD(fit)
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



::: {.box .code}
`TukeyHSD()` compares every pair of groups. Each row gives the difference (`diff`), its 95% CI (`lwr`, `upr`) and an adjusted p-value (`p adj`).
:::


Each row is one pair: the difference, a 95% CI adjusted for making six comparisons, and an adjusted p-value. Four of the six pairs differ clearly. Three are CRMHL-versus-control comparisons; the fourth CRMHL-versus-control pair (CRMHL continuing-gen versus control first-gen, a difference of 0.40) just misses, *p* = .07. The first-gen versus continuing-gen differences **within** a condition are small and not significant. Notice how a pattern that looks obvious in the figure can still have one pair that doesn't clear the bar once you correct for six comparisons.

::: {.box .worked}
Practice data: nine students try three apps for learning vocabulary and take a 10-word quiz. App A: **2, 3, 4**. App B: **4, 5, 6**. App C: **6, 7, 8**.

**Problem.** Which pairs of apps differ? Use Tukey's HSD.

1. Differences: B − A = 2, C − A = 4, C − B = 2.
2. Tukey's critical difference: $q \times \sqrt{MS_{\text{within}}/n} = 4.34 \times \sqrt{1/3} = 4.34 \times 0.577 = 2.51$.
3. Only C − A (4) exceeds 2.51.



```{.r}
apps <- data.frame(app = rep(c("A", "B", "C"), each = 3), score = c(2, 3, 4, 4, 5, 6, 6, 7, 8))
TukeyHSD(aov(score ~ app, data = apps))
```



```{.output}
  Tukey multiple comparisons of means
    95% family-wise confidence level

Fit: aov(formula = score ~ app, data = apps)

$app
    diff        lwr      upr     p adj
B-A    2 -0.5052356 4.505236 0.1088670
C-A    4  1.4947644 6.505236 0.0064937
C-B    2 -0.5052356 4.505236 0.1088670
```



**The code:**

Fit the ANOVA and pass it straight to `TukeyHSD()` for all pairwise comparisons.


**Answer:** Only App C vs App A differs significantly (p = .006). B sits in between and isn't clearly different from either.
:::

### Planned contrasts

If you had a specific question **before** seeing the data, such as "CRMHL groups versus control groups," test just that. A **contrast** gives each group a weight (the weights add to zero) and tests the weighted combination. Testing one focused question is more powerful than testing every pair.



```{.r}
w <- c(-1, -1, 1, 1) / 2                       # average of CRMHL groups minus average of control groups
m <- tapply(survey$help_intent, survey$group, mean, na.rm = TRUE)
nn <- tapply(!is.na(survey$help_intent), survey$group, sum)
mse <- summary(fit)[[1]][["Mean Sq"]][2]
est <- sum(w * m); se <- sqrt(mse * sum(w^2 / nn))
c(contrast = est, t = est / se, p = 2 * pt(-abs(est / se), df = fit$df.residual))
```



```{.output}
    contrast            t            p 
5.871308e-01 5.332987e+00 1.431877e-07 
```



::: {.box .code}
Here's what each part does:

- `w` holds the contrast weights: −½ for each control group and +½ for each CRMHL group, so the contrast is "CRMHL average minus control average."
- `m` holds the group means and `nn` the group sizes.
- `mse` is the within-groups mean square from the ANOVA table (row 2 of `Mean Sq`).
- `est` is the contrast value, `sum(w * m)`, and `se` is its standard error.
- The last line prints the estimate, t and a two-tailed p-value using the ANOVA's residual df.
:::


::: {.box .worked}
Practice data: nine students try three apps for learning vocabulary and take a 10-word quiz. App A: **2, 3, 4**. App B: **4, 5, 6**. App C: **6, 7, 8**.

**Problem.** Before the study, you predicted App C (the new one) beats the average of A and B. Test that contrast.

1. Weights: A = −½, B = −½, C = +1 (they sum to 0).
2. Estimate: $-\tfrac12(3) - \tfrac12(5) + 1(7) = -4 + 7 = 3$.
3. SE: $\sqrt{MS_{\text{within}} \sum w^2/n} = \sqrt{1 \times (0.25 + 0.25 + 1)/3} = \sqrt{0.5} = 0.707$.
4. $t = 3/0.707 = 4.24$ with 6 df, p ≈ .005.

**Answer:** App C scores 3 words more than the average of the old apps, t(6) = 4.24, p = .005. A focused prediction gives a sharper answer than testing every pair.
:::

## Assumptions

ANOVA has the same assumptions as the t-test:

1. **Independence** of observations (most important).
2. **Roughly normal residuals** (each person's distance from their group mean). With decent group sizes, the central limit theorem helps.
3. **Equal variances** across groups (**homogeneity of variance**).

Check the residuals with a Q-Q plot, and compare group SDs. A rough rule: if the largest SD is less than about twice the smallest, you're fine.



```{.r}
round(tapply(survey$help_intent, survey$group, sd, na.rm = TRUE), 2)
```



```{.output}
control, continuing-gen      control, first-gen 
                   1.27                    1.30 
  CRMHL, continuing-gen        CRMHL, first-gen 
                   1.28                    1.20 
```



::: {.box .code}
Each group's SD, to check whether the spreads are similar.
:::


The SDs here run from 1.20 to 1.30, so equal variances is a safe assumption.

If variances are clearly unequal, use **Welch's ANOVA**, which doesn't assume equal variances (just like Welch's t-test). Here it agrees with the regular ANOVA:



```{.r}
oneway.test(help_intent ~ group, data = survey)
```



```{.output}

	One-way analysis of means (not assuming equal
	variances)

data:  help_intent and group
F = 11.256, num df = 3.00, denom df = 282.14,
p-value = 5.357e-07
```



::: {.box .code}
`oneway.test()` runs Welch's ANOVA, which doesn't assume equal variances.
:::


If the data are strongly skewed or ordinal and the groups are small, use the rank-based **Kruskal–Wallis test**:



```{.r}
kruskal.test(help_intent ~ group, data = survey)
```



```{.output}

	Kruskal-Wallis rank sum test

data:  help_intent by group
Kruskal-Wallis chi-squared = 29.824, df = 3,
p-value = 1.503e-06
```



::: {.box .code}
`kruskal.test()` is the rank-based alternative to one-way ANOVA.
:::


::: {.box .worked}
Practice data: nine students try three apps for learning vocabulary and take a 10-word quiz. App A: **2, 3, 4**. App B: **4, 5, 6**. App C: **6, 7, 8**.

**Problem.** Check the equal-variance assumption for the apps data.

1. Each group's SD: A $\{2,3,4\}$ = 1; B = 1; C = 1.
2. Largest ÷ smallest = 1, far below the rough limit of 2.

**Answer:** Variances are equal, so the regular ANOVA is fine. If one group's SD were 3 and another's 1, you'd switch to Welch's ANOVA (`oneway.test()`).
:::

## ANOVA is a special case of regression

ANOVA and the t-test are not separate inventions. With two groups, a one-way ANOVA gives exactly the same p-value as Student's t-test, and $F = t^2$:



```{.r}
summary(aov(stigma_post ~ condition, data = survey))[[1]][["F value"]][1]
```



```{.output}
[1] 52.40371
```



```{.r}
t.test(stigma_post ~ condition, data = survey, var.equal = TRUE)$statistic^2
```



```{.output}
       t 
52.40371 
```



::: {.box .code}
Here's what each part does:

- Line 1 runs a two-group ANOVA and pulls out its F value.
- Line 2 runs the matching t-test, takes t, and squares it (`^2`). The two numbers match: F = t².
:::


And both are special cases of linear regression with categorical predictors, which you'll meet in Chapter 14. Once you understand regression, these tests all become one idea.

::: {.box .worked}
Practice data: nine students try three apps for learning vocabulary and take a 10-word quiz. App A: **2, 3, 4**. App B: **4, 5, 6**. App C: **6, 7, 8**.

**Problem.** Fit the apps data as a regression and interpret the coefficients.



```{.r}
apps <- data.frame(app = rep(c("A", "B", "C"), each = 3), score = c(2, 3, 4, 4, 5, 6, 6, 7, 8))
coef(lm(score ~ app, data = apps))
```



```{.output}
(Intercept)        appB        appC 
          3           2           4 
```



**The code:**

`lm()` fits the same model as a regression; `coef()` shows the intercept (app A's mean) and the differences of B and C from A.


1. Intercept = 3 = App A's mean (the reference group).
2. `appB` = 2 = B's mean minus A's. `appC` = 4 = C's mean minus A's.
3. `anova(lm(...))` gives the same F = 12.

**Answer:** ANOVA is a regression with dummy variables for each group but one.
:::

## Reporting an ANOVA

> Willingness to seek help differed across the four groups, *F*(3, 531) = 11.09, *p* < .001, $\eta^2$ = 0.06. Tukey post hoc tests showed that CRMHL students generally scored higher than control students (three of four cross-condition pairs, *p*s < .01), while first-generation and continuing-generation students did not differ within either condition.

::: {.box .worked}
Practice data: nine students try three apps for learning vocabulary and take a 10-word quiz. App A: **2, 3, 4**. App B: **4, 5, 6**. App C: **6, 7, 8**.

**Problem.** Write the results paragraph.

**Answer:** "Quiz scores differed across the three apps, *F*(2, 6) = 12.00, *p* = .008, $\eta^2$ = .80. Tukey's HSD showed that App C (*M* = 7.0) outperformed App A (*M* = 3.0), *p* = .006; App B (*M* = 5.0) did not differ significantly from either."
:::

## Summary

- **ANOVA** tests whether several group means are all equal, with one test instead of many t-tests.
- It splits variability: $SS_{\text{total}} = SS_{\text{between}} + SS_{\text{within}}$.
- $F = MS_{\text{between}} / MS_{\text{within}}$: about 1 if $H_0$ is true, large if groups really differ. df = $(k - 1, N - k)$.
- **Eta squared** = $SS_{\text{between}} / SS_{\text{total}}$, the share of variation explained.
- A significant F needs follow-up: **Tukey's HSD** for all pairs, or **planned contrasts** for specific questions.
- Assumptions: independence, roughly normal residuals, equal variances. Alternatives: **Welch's ANOVA** (`oneway.test`) and **Kruskal–Wallis**.
- With two groups, $F = t^2$. ANOVA is a special case of regression.
