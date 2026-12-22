

A t-test compares two groups. What if you have three, four or five? Three study methods, five home-language groups, four combinations of program and family background. You could run a t-test for every pair, but with four groups that's six tests, and every extra test raises your chance of a false alarm (Chapter 10). **Analysis of variance (ANOVA)** tests all the groups at once with a single test.

## The question ANOVA asks

The null hypothesis is that every group has the same population mean:

$$H_0: \mu_1 = \mu_2 = \dots = \mu_k$$

The alternative is that **at least one** mean is different. ANOVA doesn't say which one; that comes later.

The name sounds odd: it's called analysis of **variance** but it tests **means**. That's because it works by comparing two kinds of variability. Let's see how with a tiny example you can check by hand.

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



R's ANOVA table shows exactly our numbers: SS of 32 and 6, mean squares of 16 and 0.667, F = 24, and a tiny p-value. The study method clearly matters.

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





```{.r}
ggplot(subset(survey, !is.na(help_intent)), aes(group, help_intent)) +
  stat_summary(fun.data = mean_cl_normal, geom = "errorbar", width = 0.15, colour = blue, linewidth = 1) +
  stat_summary(fun = mean, geom = "point", size = 4, colour = orange) +
  labs(x = NULL, y = "Mean willingness (1–7)") + theme(axis.text.x = element_text(size = 11))
```



![Willingness to seek help in four groups, with means and 95% confidence intervals.](figures/ch13-realplot-1.png)



F is large and p < .001: at least one group mean differs.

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



About 6% of the variation in willingness lies between the four groups. That's ANOVA's version of $R^2$ from regression. **Omega squared** ($\omega^2$) is a slightly less biased version you'll sometimes see reported.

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



Each row is one pair: the difference, a 95% CI adjusted for making six comparisons, and an adjusted p-value. Four of the six pairs differ clearly. Three are CRMHL-versus-control comparisons; the fourth CRMHL-versus-control pair (CRMHL continuing-gen versus control first-gen, a difference of 0.40) just misses, *p* = .07. The first-gen versus continuing-gen differences **within** a condition are small and not significant. Notice how a pattern that looks obvious in the figure can still have one pair that doesn't clear the bar once you correct for six comparisons.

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



And both are special cases of linear regression with categorical predictors, which you'll meet in Chapter 14. Once you understand regression, these tests all become one idea.

## Reporting an ANOVA

> Willingness to seek help differed across the four groups, *F*(3, 531) = 11.09, *p* < .001, $\eta^2$ = 0.06. Tukey post hoc tests showed that CRMHL students generally scored higher than control students (three of four cross-condition pairs, *p*s < .01), while first-generation and continuing-generation students did not differ within either condition.

## Summary

- **ANOVA** tests whether several group means are all equal, with one test instead of many t-tests.
- It splits variability: $SS_{\text{total}} = SS_{\text{between}} + SS_{\text{within}}$.
- $F = MS_{\text{between}} / MS_{\text{within}}$: about 1 if $H_0$ is true, large if groups really differ. df = $(k - 1, N - k)$.
- **Eta squared** = $SS_{\text{between}} / SS_{\text{total}}$, the share of variation explained.
- A significant F needs follow-up: **Tukey's HSD** for all pairs, or **planned contrasts** for specific questions.
- Assumptions: independence, roughly normal residuals, equal variances. Alternatives: **Welch's ANOVA** (`oneway.test`) and **Kruskal–Wallis**.
- With two groups, $F = t^2$. ANOVA is a special case of regression.
