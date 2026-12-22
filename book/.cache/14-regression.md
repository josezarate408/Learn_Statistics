

Up to now we've compared groups. But many questions are about two **numbers**: do students with more stigma say they're less willing to seek help? Does more sleep go with higher grades? For these, we use **correlation** (how strongly two numbers move together) and **regression** (a line that predicts one from the other). Regression turns out to be the most useful tool in this whole book: the t-test and ANOVA are special cases of it.

## A quick refresher on correlation

You met Pearson's correlation $r$ in Chapter 5. It runs from −1 to +1:

- **Sign**: positive means "more of one goes with more of the other"; negative means "more of one goes with less of the other".
- **Size**: 0 means no straight-line relationship; ±1 means the points sit perfectly on a line.



![Four clouds of points with different correlations. The closer r is to ±1, the tighter the cloud hugs a line.](figures/ch14-corrgrid-1.png)



For our question:



```{.r}
cor(d$stigma_post, d$help_intent)
```



```{.output}
[1] -0.4377007
```



```{.r}
cor.test(d$stigma_post, d$help_intent)
```



```{.output}

	Pearson's product-moment correlation

data:  d$stigma_post and d$help_intent
t = -11.239, df = 533, p-value < 2.2e-16
alternative hypothesis: true correlation is not equal to 0
95 percent confidence interval:
 -0.5037795 -0.3665293
sample estimates:
       cor 
-0.4377007 
```



The correlation is -0.44: moderately negative. Students with more stigma report less willingness to seek help, and the test says this is very unlikely to be chance.

::: {.box .mistake}
**Correlation only measures straight-line relationships.** A perfect U-shape can have $r = 0$. And one extreme point can create or hide a correlation. **Always plot first.**
:::

### Rank correlation

If the data are ranks, strongly skewed, or have outliers, use **Spearman's rho** ($\rho$): it correlates the ranks instead of the raw values, so it measures any steadily-increasing (or decreasing) relationship, not just straight lines.



```{.r}
cor(d$stigma_post, d$help_intent, method = "spearman")
```



```{.output}
[1] -0.41356
```



## Drawing the best line

Correlation gives one number. Regression gives a **line** you can use to make predictions. A straight line has two parts:

$$\hat{y} = b_0 + b_1 x$$

- $\hat{y}$ ("y-hat") is the **predicted** value.
- $b_0$ is the **intercept**: the prediction when $x = 0$.
- $b_1$ is the **slope**: how much the prediction changes when $x$ goes up by 1.

::: {.box .analogy}
Think of a taxi fare: \$3 to get in plus \$2 per mile. The intercept is \$3 (the fare at zero miles) and the slope is \$2 (what each extra mile adds). Regression finds the "fare rule" that best fits the data.
:::

### Which line is "best"?

Every point has a **residual**: the gap between its real value and the line's prediction, $e = y - \hat{y}$. Regression picks the line that makes the **sum of squared residuals** as small as possible. That's why it's called **ordinary least squares** (OLS).



![A regression line (orange) through 40 students. Each grey segment is a residual: the miss between a student's real score and the line's prediction. Least squares picks the line that makes the squared segments add up to the smallest total.](figures/ch14-residplot-1.png)



The formulas for the best slope and intercept are neat:

$$b_1 = r \times \frac{s_y}{s_x} \qquad b_0 = \bar{y} - b_1 \bar{x}$$

So the slope is just the correlation, rescaled into the units of $y$ and $x$. And the line always passes through the point $(\bar{x}, \bar{y})$.

## Fitting a regression in R

R's function is `lm()`, for "linear model". The formula reads "outcome **predicted by** predictor":



```{.r}
fit1 <- lm(help_intent ~ stigma_post, data = d)
summary(fit1)
```



```{.output}

Call:
lm(formula = help_intent ~ stigma_post, data = d)

Residuals:
    Min      1Q  Median      3Q     Max 
-4.2780 -0.6921 -0.0798  0.9114  2.7132 

Coefficients:
            Estimate Std. Error t value Pr(>|t|)    
(Intercept)  6.86396    0.19364   35.45   <2e-16 ***
stigma_post -0.79296    0.07055  -11.24   <2e-16 ***
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

Residual standard error: 1.165 on 533 degrees of freedom
Multiple R-squared:  0.1916,	Adjusted R-squared:  0.1901 
F-statistic: 126.3 on 1 and 533 DF,  p-value: < 2.2e-16
```



Here is how to read the key parts:

- **Intercept** (6.86): the predicted willingness for a student with a stigma score of 0. Stigma is measured from 1 to 5, so 0 isn't a real score; the intercept is just where the line starts.
- **Slope** for `stigma_post` (-0.79): each 1-point increase in stigma goes with a 0.79-point **decrease** in predicted willingness.
- **Std. Error, t value, Pr(>|t|)**: a t-test of whether the slope is 0 in the population. Here p is tiny.
- **Multiple R-squared** (0.19): the share of variation in willingness the line explains. With one predictor, $R^2 = r^2$ (-0.44² = 0.19).
- **Residual standard error** (1.17): the typical size of a miss, in the outcome's units.

### Making predictions



```{.r}
predict(fit1, newdata = data.frame(stigma_post = c(2, 4)))
```



```{.output}
       1        2 
5.278040 3.692124 
```



A student with stigma 2 is predicted to score about 5.3; one with stigma 4, about 3.7.

::: {.box .mistake}
**Don't extrapolate.** The line is only trustworthy inside the range of the data. Predicting outside it assumes the straight line keeps going, which nothing guarantees.
:::

## Multiple regression

Real outcomes have many causes. **Multiple regression** uses several predictors at once:

$$\hat{y} = b_0 + b_1 x_1 + b_2 x_2 + \dots + b_k x_k$$



```{.r}
fit2 <- lm(help_intent ~ stigma_post + family_support + condition, data = d)
summary(fit2)
```



```{.output}

Call:
lm(formula = help_intent ~ stigma_post + family_support + condition, 
    data = d)

Residuals:
    Min      1Q  Median      3Q     Max 
-4.1078 -0.8075 -0.0084  0.8517  2.8286 

Coefficients:
               Estimate Std. Error t value Pr(>|t|)    
(Intercept)     6.22073    0.35593  17.478  < 2e-16 ***
stigma_post    -0.72139    0.07376  -9.780  < 2e-16 ***
family_support  0.08681    0.07141   1.216  0.22466    
conditionCRMHL  0.29421    0.10433   2.820  0.00498 ** 
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

Residual standard error: 1.157 on 531 degrees of freedom
Multiple R-squared:  0.206,	Adjusted R-squared:  0.2015 
F-statistic: 45.92 on 3 and 531 DF,  p-value: < 2.2e-16
```



The big new idea: each slope is now the effect of that predictor **holding the others constant**.

- `stigma_post` (-0.72): comparing two students with the **same** family support and the **same** condition, one point more stigma goes with 0.72 points less willingness.
- `family_support` (0.09): one point more family support, with stigma and condition held fixed. This slope is small and its p-value is about .22, so once stigma and condition are known, family support adds little.
- `conditionCRMHL` (0.29): a **categorical** predictor. R turned it into a **dummy variable** (0 = control, 1 = CRMHL). Its slope is the difference between CRMHL and control students who have the same stigma and family support.

Notice the stigma slope changed from -0.79 to -0.72. Part of what looked like a stigma effect was really the program (which lowers stigma **and** raises willingness). This is why multiple regression is so useful for "holding things constant" (Chapter 17 explains its limits).

::: {.box .remember}
**The t-test is a regression.** `lm(help_intent ~ condition)` gives a slope equal to the difference between the two group means, with the same t and p as Student's t-test. ANOVA is regression with a dummy for each group but one.
:::

### Standardized coefficients

Slopes depend on units, so you can't compare "per point of stigma" with "per point of family support" directly if the scales differ. **Standardized** slopes (often called **beta**, $\beta$) come from turning every variable into z-scores first. They mean "SDs of change in the outcome per 1 SD change in the predictor".



```{.r}
zfit <- lm(scale(help_intent) ~ scale(stigma_post) + scale(family_support), data = d)
round(coef(zfit), 2)
```



```{.output}
          (Intercept)    scale(stigma_post) 
                 0.00                 -0.43 
scale(family_support) 
                 0.05 
```



## How good is the model?

**$R^2$** is the share of variation explained. **Adjusted $R^2$** shrinks it slightly to penalize adding predictors that don't really help: plain $R^2$ always goes up when you add a predictor, even a useless one.

The **F test** at the bottom of `summary()` asks whether the predictors, taken together, explain anything at all.

To compare two **nested** models (one model is the other plus extra predictors), use `anova()`:



```{.r}
anova(fit1, fit2)
```



```{.output}
Analysis of Variance Table

Model 1: help_intent ~ stigma_post
Model 2: help_intent ~ stigma_post + family_support + condition
  Res.Df    RSS Df Sum of Sq      F   Pr(>F)   
1    533 723.41                                
2    531 710.52  2    12.896 4.8187 0.008434 **
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



Adding family support and condition explains significantly more variation than stigma alone. Most of that gain comes from condition, since family support on its own was not significant.

## Checking assumptions

Regression's assumptions are mostly about the **residuals**. A handy memory aid is **LINE**:

- **L**inearity: the relationship really is a straight line.
- **I**ndependence: one student's residual tells you nothing about another's (watch out for students clustered in schools, Chapter 20).
- **N**ormality: residuals are roughly normal (matters most for small samples).
- **E**qual variance: the spread of residuals is similar all along the line (**homoscedasticity**).

The most useful single check is a plot of residuals against fitted values:



```{.r}
dd <- data.frame(fitted = fitted(fit2), resid = resid(fit2))
p1 <- ggplot(dd, aes(fitted, resid)) + geom_hline(yintercept = 0, linetype = 2) + geom_point(colour = blue, alpha = 0.5) +
  geom_smooth(se = FALSE, colour = orange, method = "loess", formula = y ~ x) + labs(x = "Predicted", y = "Residual")
p2 <- ggplot(dd, aes(sample = resid)) + stat_qq(colour = blue, alpha = 0.5) + stat_qq_line(colour = orange) + labs(x = "Theoretical", y = "Sample")
patchwork::wrap_plots(p1, p2)
```



![Left: residuals against predicted values. You want a shapeless band around zero; a curve means non-linearity and a funnel means unequal variance. Right: a Q-Q plot; points near the line mean the residuals are roughly normal.](figures/ch14-diag-1.png)



The band is flat and even, and the Q-Q points follow the line except at the very ends (willingness is capped at 1 and 7). These assumptions look fine.

### Influential points and multicollinearity

- **Influential points** are single observations that pull the line a lot. **Cook's distance** flags them; values far above the rest deserve a look (not automatic deletion).
- **Multicollinearity** happens when predictors are strongly correlated with each other. The model can't tell their effects apart, and the standard errors balloon. The **variance inflation factor (VIF)** measures it; values above about 5–10 are a warning.



```{.r}
max(cooks.distance(fit2))
```



```{.output}
[1] 0.0219809
```



```{.r}
X <- model.matrix(fit2)[, -1]
round(diag(solve(cor(X))), 2)    # VIFs
```



```{.output}
   stigma_post family_support conditionCRMHL 
          1.11           1.03           1.09 
```



All VIFs are near 1: the predictors don't overlap much.

## Confidence versus prediction intervals

Two different questions:

- **Confidence interval** for the line: where is the **average** willingness of all students with stigma = 3? Narrow, because averages are stable.
- **Prediction interval** for one student: where will **this particular** student's score fall? Wide, because individuals vary around the average.



```{.r}
new <- data.frame(stigma_post = 3)
predict(fit1, new, interval = "confidence")
```



```{.output}
       fit      lwr      upr
1 4.485082 4.374886 4.595277
```



```{.r}
predict(fit1, new, interval = "prediction")
```



```{.output}
       fit      lwr     upr
1 4.485082 2.193853 6.77631
```



## Reporting a regression

> A multiple regression showed that stigma, family support and program condition together explained 21% of the variation in willingness to seek help, *F*(3, 531) = 45.92, *p* < .001. Holding the other predictors constant, each one-point increase in stigma predicted a 0.72-point decrease in willingness, *b* = -0.72, 95% CI [-0.87, -0.58].

## Summary

- **Correlation** ($r$) measures the strength and direction of a straight-line relationship; **Spearman's** $\rho$ uses ranks. Always plot first.
- **Regression** fits $\hat{y} = b_0 + b_1 x$ by **least squares**: the smallest sum of squared residuals.
- The **slope** is the change in prediction for one unit more of $x$; $b_1 = r \cdot s_y / s_x$.
- **Multiple regression** slopes are effects **holding other predictors constant**. Categorical predictors become **dummy variables**.
- **$R^2$** = share of variation explained; **adjusted $R^2$** penalizes useless predictors; compare nested models with `anova()`.
- Assumptions (**LINE**): linearity, independence, normal residuals, equal variance. Check residual plots, Cook's distance and VIF.
- **Confidence intervals** are for the average; **prediction intervals** are for one person, and are wider.
- t-tests and ANOVA are special cases of regression.
