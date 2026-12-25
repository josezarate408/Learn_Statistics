

Up to now we've compared groups. But many questions are about two **numbers**: do students with more stigma say they're less willing to seek help? Does more sleep go with higher grades? For these, we use **correlation** (how strongly two numbers move together) and **regression** (a line that predicts one from the other). Regression turns out to be the most useful tool in this whole book: the t-test and ANOVA are special cases of it.

## A quick refresher on correlation

You met Pearson's correlation $r$ in Chapter 5. It runs from −1 to +1:

::: {.box .analogy}
Back to the dancers from Chapter 5: r tells you whether they move in the same direction and how tightly they stay in step. Regression goes a step further and writes down the choreography, so you can predict one dancer's move from the other's.

**Remember:** correlation describes how tightly two variables move together; regression gives the line for predicting one from the other.
:::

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



::: {.box .code}
Here's what each part does:

- `cor()` gives just r.
- `cor.test()` adds a test of whether r differs from 0: t, df, p-value and a 95% CI for r.
:::


The correlation is -0.44: moderately negative. Students with more stigma report less willingness to seek help, and the test says this is very unlikely to be chance.

::: {.box .mistake}
**Correlation only measures straight-line relationships.** A perfect U-shape can have $r = 0$. And one extreme point can create or hide a correlation. **Always plot first.**
:::

::: {.box .worked}
Practice data: five students' hours studied ($x$) and quiz score ($y$): (1, 2), (2, 4), (3, 5), (4, 4), (5, 5).

**Problem.** Chapter 5 found $r = 0.77$. Describe it and compute $r^2$.

1. Direction: positive. Strength: strong.
2. $r^2 = 0.77^2 = 0.60$.

**Answer:** Hours studied "explains" 60% of the variation in quiz scores for these five students.
:::

### Rank correlation

If the data are ranks, strongly skewed, or have outliers, use **Spearman's rho** ($\rho$): it correlates the ranks instead of the raw values, so it measures any steadily-increasing (or decreasing) relationship, not just straight lines.

::: {.box .analogy}
As in Chapter 5, Spearman judges by order of finish rather than exact times, so a single runner who walks the course can't pull the whole result.

**Remember:** skewed data, ranks or outliers → Spearman.
:::



```{.r}
cor(d$stigma_post, d$help_intent, method = "spearman")
```



```{.output}
[1] -0.41356
```



::: {.box .code}
`method = "spearman"` correlates the ranks instead of the raw values.
:::


::: {.box .worked}
**Problem.** Scores 10, 20, 30, 40 and 1,000 (one huge outlier) paired with hours 1, 2, 3, 4, 5. Compare Pearson and Spearman.



```{.r}
hrs <- 1:5; pts <- c(10, 20, 30, 40, 1000)
cor(hrs, pts)
```



```{.output}
[1] 0.7249994
```



```{.r}
cor(hrs, pts, method = "spearman")
```



```{.output}
[1] 1
```



**The code:**

Pearson uses raw values, so the outlier pulls r down; Spearman uses ranks, which are perfectly in order.


**Answer:** Pearson's r is about 0.73 (pulled around by the outlier), Spearman's ρ is exactly 1 because the ranks rise perfectly. Spearman measures "always going up," not "a straight line."
:::

## Drawing the best line

Correlation gives one number. Regression gives a **line** you can use to make predictions. A straight line has two parts:

$$\hat{y} = b_0 + b_1 x$$

- $\hat{y}$ ("y-hat") is the **predicted** value.
- $b_0$ is the **intercept**: the prediction when $x = 0$.
- $b_1$ is the **slope**: how much the prediction changes when $x$ goes up by 1.

::: {.box .analogy}
Think of a taxi fare: \$3 to get in plus \$2 per mile. The intercept is \$3 (the fare at zero miles) and the slope is \$2 (what each extra mile adds). Regression finds the "fare rule" that best fits the data.
:::

::: {.box .worked}
Practice data: five students' hours studied ($x$) and quiz score ($y$): (1, 2), (2, 4), (3, 5), (4, 4), (5, 5).

**Problem.** Find the regression line by hand.

1. From Chapter 5: $r = 0.775$, $s_x = 1.581$, $s_y = 1.225$, $\bar{x} = 3$, $\bar{y} = 4$.
2. Slope: $b_1 = r \times s_y/s_x = 0.775 \times 1.225/1.581 = 0.60$.
3. Intercept: $b_0 = \bar{y} - b_1\bar{x} = 4 - 0.60 \times 3 = 2.2$.

**Answer:** $\hat{y} = 2.2 + 0.6x$: each extra hour of study predicts 0.6 more quiz points.
:::

### Which line is "best"?

Every point has a **residual**: the gap between its real value and the line's prediction, $e = y - \hat{y}$. Regression picks the line that makes the **sum of squared residuals** as small as possible. That's why it's called **ordinary least squares** (OLS).

::: {.box .analogy}
Imagine every dot connected to the line by a rubber band. Each band stretches by that dot's residual, and squaring means long stretches pull much harder. The least-squares line is where the line settles when all the bands are pulling against each other.

**Remember:** OLS picks the line with the smallest total of squared residuals.
:::



![A regression line (orange) through 40 students. Each grey segment is a residual: the miss between a student's real score and the line's prediction. Least squares picks the line that makes the squared segments add up to the smallest total.](figures/ch14-residplot-1.png)



The formulas for the best slope and intercept are neat:

$$b_1 = r \times \frac{s_y}{s_x} \qquad b_0 = \bar{y} - b_1 \bar{x}$$

So the slope is just the correlation, rescaled into the units of $y$ and $x$. And the line always passes through the point $(\bar{x}, \bar{y})$.

::: {.box .worked}
Practice data: five students' hours studied ($x$) and quiz score ($y$): (1, 2), (2, 4), (3, 5), (4, 4), (5, 5).

**Problem.** Compute the residuals and the sum of squared residuals for $\hat{y} = 2.2 + 0.6x$. Compare with a worse line, $\hat{y} = 1 + x$.

| $x$ | $y$ | $\hat{y}$ (best) | residual | $\hat{y}$ ($1 + x$) | residual |
|---|---|---|---|---|---|
| 1 | 2 | 2.8 | −0.8 | 2 | 0 |
| 2 | 4 | 3.4 | 0.6 | 3 | 1 |
| 3 | 5 | 4.0 | 1.0 | 4 | 1 |
| 4 | 4 | 4.6 | −0.6 | 5 | −1 |
| 5 | 5 | 5.2 | −0.2 | 6 | −1 |

1. Best line: $0.64 + 0.36 + 1 + 0.36 + 0.04 = 2.4$.
2. Other line: $0 + 1 + 1 + 1 + 1 = 4$.

**Answer:** 2.4 < 4. No straight line can get the sum of squared residuals below 2.4; that's what "least squares" means.
:::

## Fitting a regression in R

R's function is `lm()`, for "linear model". The formula reads "outcome **predicted by** predictor":

::: {.box .analogy}
The formula `help_intent ~ stigma_post` reads like a sentence: "willingness to seek help, explained by stigma." The thing on the left is what you want to predict; the things on the right are your clues.

**Remember:** `lm(outcome ~ predictor)`: read `~` as "explained by."
:::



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



::: {.box .code}
Here's what each part does:

- `lm(outcome ~ predictor, data = d)` fits a straight line and stores it as `fit1`.
- `summary(fit1)` prints the results. In the `Coefficients` table, `(Intercept)` is b₀ and the `stigma_post` row is the slope b₁, each with its SE, t and p-value. `Multiple R-squared` is R².
:::


Here is how to read the key parts:

- **Intercept** (6.86): the predicted willingness for a student with a stigma score of 0. Stigma is measured from 1 to 5, so 0 isn't a real score; the intercept is just where the line starts.
- **Slope** for `stigma_post` (-0.79): each 1-point increase in stigma goes with a 0.79-point **decrease** in predicted willingness.
- **Std. Error, t value, Pr(>|t|)**: a t-test of whether the slope is 0 in the population. Here p is tiny.
- **Multiple R-squared** (0.19): the share of variation in willingness the line explains. With one predictor, $R^2 = r^2$ (-0.44² = 0.19).
- **Residual standard error** (1.17): the typical size of a miss, in the outcome's units.

::: {.box .story}


**Meet Maria and Jay.** Maria's stigma score is 2; Jay's is 3, exactly 1 point more. The line predicts Maria's willingness at 5.28 and Jay's at 4.49: Jay is 0.79 points lower. A student with stigma 4 (2 points more than Maria) is predicted at 3.69, which is about 1.59 lower: about 0.79 for each step.

**Why is Jay lower if his stigma is higher?** Because the slope is **negative** (-0.79): the two scores move in **opposite** directions. A high stigma score means a student holds more negative beliefs about mental health problems, like thinking that needing help is embarrassing. A student who feels that way is less likely to ask a counselor for help.

**Picture it:** the line is a path down a hill. Each step to the right (1 more point of stigma) drops you 0.79 points of willingness. Or think of fear of the dentist: the more someone dreads it, the less likely they are to book an appointment.

**Careful:** "predicted" means the line's best guess for a typical student; some students with stigma 3 are more willing than some with stigma 2. And "goes with" means students with more stigma **tend** to be less willing; it doesn't prove stigma causes it.

**In plain words:** students who hold more stigma tend to be less willing to seek help. For every 1-point step up the stigma scale, predicted willingness drops by about 0.79 points.
:::

::: {.box .worked}
Practice data: five students' hours studied ($x$) and quiz score ($y$): (1, 2), (2, 4), (3, 5), (4, 4), (5, 5).

**Problem.** Fit the line in R and read the output.



```{.r}
hs <- data.frame(hours = 1:5, score = c(2, 4, 5, 4, 5))
summary(lm(score ~ hours, data = hs))
```



```{.output}

Call:
lm(formula = score ~ hours, data = hs)

Residuals:
   1    2    3    4    5 
-0.8  0.6  1.0 -0.6 -0.2 

Coefficients:
            Estimate Std. Error t value Pr(>|t|)
(Intercept)   2.2000     0.9381   2.345    0.101
hours         0.6000     0.2828   2.121    0.124

Residual standard error: 0.8944 on 3 degrees of freedom
Multiple R-squared:    0.6,	Adjusted R-squared:  0.4667 
F-statistic:   4.5 on 1 and 3 DF,  p-value: 0.124
```



**The code:**

Fit the line and print the summary in one go.


1. Intercept 2.2 and slope 0.6, matching the hand calculation.
2. $R^2 = 0.60$, matching $r^2$.
3. Residual standard error = $\sqrt{2.4/3} = 0.894$ (SS residual ÷ $(n - 2)$, then square root).
4. The slope's p = 0.12: with only 5 students, we can't rule out zero.

**Answer:** Same line as by hand; a big $R^2$ from a tiny sample can still be non-significant.
:::

### Making predictions



```{.r}
predict(fit1, newdata = data.frame(stigma_post = c(2, 4)))
```



```{.output}
       1        2 
5.278040 3.692124 
```



::: {.box .code}
`predict()` plugs new x values into the fitted line. `newdata` must be a table whose column name matches the predictor.
:::


A student with stigma 2 is predicted to score about 5.3; one with stigma 4, about 3.7.

::: {.box .analogy}
A fitted line is a recipe: "start at the intercept, add the slope for each unit of x." `predict()` follows the recipe for whatever x you give it, like converting Celsius to Fahrenheit with a formula.

**Remember:** prediction = intercept + slope × x.
:::

::: {.box .mistake}
**Don't extrapolate.** The line is only trustworthy inside the range of the data. Predicting outside it assumes the straight line keeps going, which nothing guarantees.
:::

::: {.box .worked}
Practice data: five students' hours studied ($x$) and quiz score ($y$): (1, 2), (2, 4), (3, 5), (4, 4), (5, 5).

**Problem.** Predict the score for 3.5 hours of study. Should you predict for 12 hours?

1. $\hat{y} = 2.2 + 0.6 \times 3.5 = 2.2 + 2.1 = 4.3$.
2. For 12 hours: $2.2 + 0.6 \times 12 = 9.4$, but the data only cover 1–5 hours, and scores already level off around 5. That's extrapolation.

**Answer:** About 4.3 points for 3.5 hours. Don't trust the 12-hour prediction.
:::

## Multiple regression

Real outcomes have many causes. **Multiple regression** uses several predictors at once:

::: {.box .analogy}
Think of a house price. Size matters, but so do location and age. Multiple regression asks: "How much does an extra bedroom add to the price **for houses in the same neighborhood and of the same age**?" Each slope is a predictor's effect with the others held still.

**Remember:** each slope = the effect of that predictor, holding the others constant.
:::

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



::: {.box .code}
Add predictors with `+`. Each slope is now the effect of that predictor **holding the others constant**. For `condition`, R makes a row called `conditionCRMHL`: the CRMHL difference from control.
:::


The big new idea: each slope is now the effect of that predictor **holding the others constant**.

- `stigma_post` (-0.72): comparing two students with the **same** family support and the **same** condition, one point more stigma goes with 0.72 points less willingness.
- `family_support` (0.09): one point more family support, with stigma and condition held fixed. This slope is small and its p-value is about .22, so once stigma and condition are known, family support adds little.
- `conditionCRMHL` (0.29): a **categorical** predictor. R turned it into a **dummy variable** (0 = control, 1 = CRMHL). Its slope is the difference between CRMHL and control students who have the same stigma and family support.

Notice the stigma slope changed from -0.79 to -0.72. Part of what looked like a stigma effect was really the program (which lowers stigma **and** raises willingness). This is why multiple regression is so useful for "holding things constant" (Chapter 17 explains its limits).

::: {.box .story}


**Maria and Jay again, now in the same kind of school.** Both are in control schools and both report the same family support. Jay still has 1 more point of stigma. Now the model predicts Jay 0.72 points less willing (instead of 0.79), because they're compared like with like.

**Now meet Ana and Leo.** They have the **same** stigma and the **same** family support, but Ana's school got the CRMHL program and Leo's didn't. The model predicts Ana 0.29 points **more** willing (the `conditionCRMHL` slope is positive, so CRMHL goes with **higher** willingness).

**Why did the stigma slope shrink?** In the first model, Jay's extra stigma came bundled with something else: students with more stigma were more often in control schools. Holding condition constant removes that piece.

**Picture it:** comparing apples with apples. "Holding the others constant" means comparing two students who are alike on everything else in the model and differ only on the one predictor you're reading.

**In plain words:** among students in the same kind of school with the same family support, 1 more point of stigma goes with about 0.72 points less willingness; and students in CRMHL schools are about 0.29 points more willing than similar students in control schools.
:::

::: {.box .remember}
**The t-test is a regression.** `lm(help_intent ~ condition)` gives a slope equal to the difference between the two group means, with the same t and p as Student's t-test. ANOVA is regression with a dummy for each group but one.
:::

::: {.box .worked}
**Problem.** The survey model is: willingness $= 6.22 - 0.72 \times \text{stigma} + 0.09 \times \text{support} + 0.29 \times \text{CRMHL}$. Predict willingness for a CRMHL student with stigma 3 and family support 4. What does −0.72 mean?

1. Plug in: $6.22 - 0.72(3) + 0.09(4) + 0.29(1) = 6.22 - 2.16 + 0.36 + 0.29 = 4.71$.
2. −0.72: comparing two students with the **same** family support and condition, one point more stigma predicts 0.72 points less willingness.

**Answer:** Predicted willingness 4.71. Each slope is an effect "holding the other predictors constant."
:::

### Standardized coefficients

Slopes depend on units, so you can't compare "per point of stigma" with "per point of family support" directly if the scales differ. **Standardized** slopes (often called **beta**, $\beta$) come from turning every variable into z-scores first. They mean "SDs of change in the outcome per 1 SD change in the predictor".

::: {.box .analogy}
Comparing a slope "per point of stigma" with one "per dollar of income" is like comparing distances in miles and kilometers. Standardizing converts everything to the same unit (SDs), so you can see which predictor moves the outcome most.

**Remember:** β = SDs of change in the outcome per 1-SD change in the predictor.
:::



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



::: {.box .code}
`scale()` turns each variable into z-scores inside the formula, so the slopes are standardized (in SD units). `coef()` pulls out the coefficients and `round(..., 2)` tidies them.
:::


::: {.box .worked}
Practice data: five students' hours studied ($x$) and quiz score ($y$): (1, 2), (2, 4), (3, 5), (4, 4), (5, 5).

**Problem.** Convert the slope 0.6 into a standardized slope ($\beta$).

1. $\beta = b \times s_x/s_y = 0.6 \times 1.581/1.225 = 0.77$.
2. With one predictor, $\beta$ equals $r$ (0.77).

**Answer:** $\beta = 0.77$: one SD more study time predicts 0.77 SD higher scores.
:::

## Reading the coefficients, one step at a time



Here's one routine for reading any regression coefficient, using the multiple regression above (willingness to seek help, 1–7, predicted from stigma, family support and condition). Chapter 16 uses the same routine for logistic regression, so learn it once here.

**Step 1. Know the outcome's unit.** Every coefficient is measured in the outcome's units. Here that's **points of willingness** on the 1–7 scale. A coefficient of −0.72 means "0.72 points of willingness."

**Step 2. A number predictor: each 1-point increase adds the coefficient.** The stigma coefficient is −0.72. For every 1-point increase in stigma, **add** −0.72 to predicted willingness, holding family support and condition constant. Adding a negative number means subtracting.

| Student (control, family support 3.5) | Stigma | Predicted willingness | Change |
|---|---|---|---|
| Maria | 2 | 5.08 | |
| Jay | 3 | 4.36 | −0.72 |
| Sam | 4 | 3.64 | −0.72 |

The step is the same size every time: it's a straight line. For 2 points more, add the coefficient twice: 2 × −0.72 = −1.44.

**Step 3. A group predictor: compare with the reference group.** `conditionCRMHL` = 0.29. Control is the reference group (it isn't listed). So a CRMHL student is predicted 0.29 points **more** willing than a control student with the same stigma and family support. Ana (CRMHL, stigma 3): 4.65. Leo (control, stigma 3): 4.36.

**Step 4. The sign tells the direction.** Plus means the outcome goes up with the predictor; minus means it goes down. Stigma is minus: more stigma, less willingness (that's why Jay is lower than Maria). CRMHL is plus: more willingness than control.

**Step 5. The intercept is the reference student with every number predictor at 0.** Here that's a control student with stigma 0 and family support 0, which can't exist on these scales, so don't interpret it on its own. It just anchors the line.

::: {.box .meaning}
Summary for this model:

| Change | What happens to predicted willingness |
|---|---|
| +1 point stigma | add −0.72 points (lower) |
| +1 point family support | add 0.09 points (higher) |
| CRMHL instead of control | add 0.29 points (higher) |
:::

::: {.box .analogy}
A regression coefficient is a **price per item**. If apples cost $0.50 each, 1 more apple adds $0.50 and 2 more add $1.00: the same amount for every apple. A group predictor is a **flat fee**: a CRMHL "ticket" adds 0.29 points no matter what else is true.

**Remember:** in ordinary regression, 1 more unit **adds** the coefficient, every time.
:::

::: {.box .plain}
**Coming up in Chapter 16.** Logistic regression uses the same five steps. The only difference is Step 1: its outcome unit is **log odds**, which nobody can picture. So you do one extra step there, `exp()`, which turns "add the coefficient" into "multiply the odds."
:::

## How good is the model?

**$R^2$** is the share of variation explained. **Adjusted $R^2$** shrinks it slightly to penalize adding predictors that don't really help: plain $R^2$ always goes up when you add a predictor, even a useless one.

::: {.box .analogy}
R² is how much of the mystery your clues solve. If students' willingness varies a lot and your predictors explain 30% of that variation, R² = .30. Adjusted R² is a stricter judge that docks points for every extra clue, so useless clues can't inflate the score.

**Remember:** R² = share of variation explained; adjusted R² penalizes adding weak predictors.
:::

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



::: {.box .code}
`anova(smaller, bigger)` tests whether the extra predictors in the bigger model improve the fit. A small p-value means they do.
:::


Adding family support and condition explains significantly more variation than stigma alone. Most of that gain comes from condition, since family support on its own was not significant.

::: {.box .worked}
Practice data: five students' hours studied ($x$) and quiz score ($y$): (1, 2), (2, 4), (3, 5), (4, 4), (5, 5).

**Problem.** $R^2 = 0.60$ with $n = 5$ and $k = 1$ predictor. Compute adjusted $R^2$.

1. Adjusted $R^2 = 1 - (1 - R^2)\dfrac{n - 1}{n - k - 1}$.
2. $= 1 - 0.40 \times \dfrac{4}{3} = 1 - 0.533 = 0.467$.

**Answer:** Adjusted $R^2 = 0.47$. With few students, the penalty is big; with 500 students it would barely change.
:::

## Checking assumptions

Regression's assumptions are mostly about the **residuals**. A handy memory aid is **LINE**:

::: {.box .analogy}
Residuals are the leftovers after the model has done its best. If the leftovers show a pattern (a curve, a funnel), the model missed something, like crumbs on a plate showing which part of the meal nobody ate.

**Remember:** check the residuals: no pattern, even spread, roughly normal.
:::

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



::: {.box .code}
Here's what each part does:

- `fitted()` gives each student's predicted value and `resid()` their residual (actual − predicted).
- `p1` plots residuals against predicted values, with a dashed zero line and a smooth curve (`loess`) to show any pattern.
- `p2` is a Q-Q plot of the residuals (`stat_qq()` plus `stat_qq_line()`).
- `patchwork::wrap_plots(p1, p2)` puts them side by side.
:::


The band is flat and even, and the Q-Q points follow the line except at the very ends (willingness is capped at 1 and 7). These assumptions look fine.

::: {.box .worked}
**Problem.** For each residual-vs-fitted plot, name the problem: (a) residuals form a U shape; (b) residuals fan out wider as predictions grow; (c) a shapeless band around 0.

1. (a) A curve the line missed → **non-linearity**. Try adding $x^2$ or transforming.
2. (b) Spread grows → **unequal variance** (heteroscedasticity). Try a log outcome or robust standard errors.
3. (c) **No problem.**

**Answer:** non-linearity; unequal variance; fine.
:::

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



::: {.box .code}
Here's what each part does:

- `cooks.distance()` measures how much each student moves the fitted line; `max()` shows the biggest. Values near 1 are worrying.
- `model.matrix(fit2)[, -1]` is the table of predictors the model used, minus the intercept column.
- The last line computes VIFs: the diagonal of the inverse correlation matrix (`solve()` inverts it and `diag()` takes the diagonal). VIFs above about 5 signal collinearity.
:::


All VIFs are near 1: the predictors don't overlap much.

::: {.box .worked}
**Problem.** Two predictors, stigma and shame, correlate $r = 0.80$. Compute each one's VIF in a two-predictor model.

1. $R^2$ from predicting one predictor from the other $= 0.80^2 = 0.64$.
2. VIF $= 1/(1 - 0.64) = 1/0.36 = 2.78$.

**Answer:** VIF = 2.78: their standard errors are inflated by $\sqrt{2.78} = 1.67$ times. Not alarming (worry above about 5–10), but their separate effects will be fuzzy.
:::

## Confidence versus prediction intervals

Two different questions:

::: {.box .analogy}
Predicting the **average** height of all 12-year-olds is easy to pin down. Predicting the height of **one particular** 12-year-old is much harder, because individuals vary. The confidence interval is for the average; the prediction interval is for one person, and it's always wider.

**Remember:** CI = the average person; prediction interval = one person (wider).
:::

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



::: {.box .code}
Here's what each part does:

- `interval = "confidence"` gives the 95% CI for the **average** student with stigma 3.
- `interval = "prediction"` gives the much wider range for **one** student.
- `fit` is the prediction, and `lwr` and `upr` are the lower and upper limits.
:::


::: {.box .worked}
Practice data: five students' hours studied ($x$) and quiz score ($y$): (1, 2), (2, 4), (3, 5), (4, 4), (5, 5).

**Problem.** At 3 hours, find the 95% CI for the average score and the 95% prediction interval for one student.



```{.r}
hs <- data.frame(hours = 1:5, score = c(2, 4, 5, 4, 5))
fit14 <- lm(score ~ hours, data = hs)
predict(fit14, data.frame(hours = 3), interval = "confidence")
```



```{.output}
  fit      lwr      upr
1   4 2.727021 5.272979
```



```{.r}
predict(fit14, data.frame(hours = 3), interval = "prediction")
```



```{.output}
  fit       lwr      upr
1   4 0.8818522 7.118148
```



**The code:**

Same model; `predict()` with a one-row table at hours = 3 gives the CI and then the prediction interval.


**Answer:** Both are centered at 4. The average of all 3-hour students is probably 2.7–5.3; any one student could score anywhere from about 0.9 to 7.1. Individuals vary far more than averages.
:::

## Reading the output and writing it in APA 7





### Reading `summary(lm())`



```{.r}
summary(lm(help_intent ~ stigma_post + family_support + condition, data = d))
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



Work through it in four blocks:

| Block | What R prints | What it means | In APA |
|---|---|---|---|
| **Call** | The formula you ran | Check it's the model you meant | Describe the model in words |
| **Residuals** | Min, quartiles, max of the residuals | Should be roughly centered on 0 and symmetric | Not reported; check the plots |
| **Coefficients** | `Estimate` | The slope *b* (for `(Intercept)`, the predicted value when every predictor is 0) | *b* = −0.72 |
| | `Std. Error` | How uncertain each slope is | *SE* = 0.07 |
| | `t value`, `Pr(>|t|)` | Test of whether the slope is 0; df = residual df | *t*(531) = −9.78, *p* < .001 |
| **Model fit** | `Residual standard error … on 531 degrees of freedom` | Typical size of a prediction error; 531 is the df for each *t* | The df in *t*(531) |
| | `Multiple R-squared`, `Adjusted R-squared` | Share of variation explained | *R*² = .21 (no leading zero) |
| | `F-statistic: 45.92 on 3 and 531 DF, p-value: < 2.2e-16` | Test of the whole model | *F*(3, 531) = 45.92, *p* < .001 |

If R prints a line like `(65 observations deleted due to missingness)` above the *R*², those students were dropped. Your *N* is the number actually analyzed. In this chapter `d` already holds complete cases, so no line appears and *N* = 535.

R doesn't print CIs for the slopes; `confint()` does:



```{.r}
confint(lm(help_intent ~ stigma_post + family_support + condition, data = d))
```



```{.output}
                     2.5 %     97.5 %
(Intercept)     5.52153141  6.9199273
stigma_post    -0.86630006 -0.5764864
family_support -0.05347320  0.2270950
conditionCRMHL  0.08926066  0.4991581
```



::: {.box .apa}
A multiple regression predicting willingness to seek help from post-program stigma, family support and condition explained 21% of the variance, *R*² = .21, *F*(3, 531) = 45.92, *p* < .001. Holding the other predictors constant, students with more stigma were less willing to seek help, *b* = −0.72, 95% CI [−0.87, −0.58], *t*(531) = −9.78, *p* < .001, and students in CRMHL schools were more willing than students in control schools, *b* = 0.29, 95% CI [0.09, 0.50], *p* = .005. Family support was not a significant unique predictor, *b* = 0.09, *p* = .225.
:::

### An APA regression table

**Table 4**

*Regression of Willingness to Seek Help on Stigma, Family Support and Condition*

| Predictor | *b* | *SE* | 95% CI *LL* | 95% CI *UL* | β | *t* | *p* |
|---|---|---|---|---|---|---|---|
| Intercept | 6.22 | 0.36 | 5.52 | 6.92 | | 17.48 | < .001 |
| Stigma | −0.72 | 0.07 | −0.87 | −0.58 | −0.40 | −9.78 | < .001 |
| Family support | 0.09 | 0.07 | −0.05 | 0.23 | 0.05 | 1.22 | .225 |
| Condition (CRMHL) | 0.29 | 0.10 | 0.09 | 0.50 | 0.11 | 2.82 | .005 |

*Note.* *N* = 535. *R*² = .21, adjusted *R*² = .20. *b* = unstandardized coefficient; β = standardized coefficient; *LL* and *UL* = lower and upper limits of the confidence interval. Condition is coded 0 = control, 1 = CRMHL.

APA's sample regression table puts *LL* and *UL* side by side under one spanning "95% CI" header (APA, n.d.). A web table can't span columns, so here each column carries the label.

::: {.box .mistake}
*b* (unstandardized, in the outcome's units) and β (standardized, in SD units) are different numbers, so label which one you report. β is a Greek letter, so it isn't italic. Unlike *r*, β can occasionally be larger than 1 when predictors overlap a lot, so it keeps its leading zero (β = −0.40).
:::

### What the numbers mean in plain words



::: {.box .analogy}
A slope is a **price tag**. If apples cost \$0.72 each, one more apple adds \$0.72 to the bill and one fewer takes \$0.72 off. In regression, the "item" is one unit of the predictor and the "price" is the change in the outcome. A **negative** price works like a coupon: each extra unit takes points **off**.

**Remember:** slope = change in the outcome for each 1-unit step up in the predictor. The sign says up or down; the number says how much.
:::

Every regression coefficient can be read with one template:

> For every **1-unit increase** in *predictor*, *outcome* is expected to **[go up / go down]** by **|b|** *outcome units*, holding the other predictors constant.

Use the sign of *b* to pick "go up" (positive) or "go down" (negative), and drop the minus sign when you say the amount. Here's that template applied to every number in the model:

::: {.box .meaning}
Here's each number from the model, decoded:

| Number from R | Plain-English meaning |
|---|---|
| `stigma_post` *b* = −0.72 | Each **1-point increase** in stigma (on the 1–5 scale) goes with willingness about 0.72 points **lower** (on the 1–7 scale), comparing students with the same family support and condition. |
| Flip it: a 1-point **decrease** | Each 1-point **decrease** in stigma goes with willingness about 0.72 points **higher**. Same number, opposite direction. |
| Scale it: 2 points | A 2-point difference in stigma goes with about 2 × 0.72 = 1.44 points lower willingness. Slopes multiply. |
| `conditionCRMHL` *b* = 0.29 | A **yes/no** predictor has no "1-point increase"; it compares two groups. CRMHL students scored about 0.29 points **higher** than control students who had the **same** stigma and family support. Control is the comparison group because it's the first factor level. |
| `family_support` *b* = 0.09, *p* = .225 | Each 1-point increase in family support goes with willingness 0.09 points higher, but the CI includes 0, so we can't rule out **no** link once stigma and condition are accounted for. |
| `(Intercept)` = 6.22 | The predicted willingness when **every** predictor is 0: stigma 0, family support 0, control school. Stigma and family support can't be 0 on a 1–5 scale, so this number is just the line's starting point and isn't interpreted. |
| β = −0.40 for stigma | In SD units: students 1 SD higher in stigma were about 0.40 SD lower in willingness. Use β to compare predictors measured on different scales. |
| *R*² = .21 | The three predictors together explain about 21% of the differences in willingness between students. The other 79% comes from things not in the model. |
| 95% CI for stigma [−0.87, −0.58] | The true slope is plausibly anywhere from 0.58 to 0.87 points lower per point of stigma. Both ends are negative, so the direction is clear. |
:::

**Check it with a prediction.** Take two control students who both have family support of 3.5. One has stigma 2, the other stigma 3. The model predicts 5.08 and 4.36: a difference of exactly 0.72 points, the size of the stigma slope. That's what "per 1-point increase" means.

::: {.box .mistake}
Two common misreadings:

- **"Stigma causes a 0.72-point drop."** This is observational: stigma wasn't randomly assigned. Say "is associated with" or "predicts," not "causes." (The condition coefficient comes from a randomized comparison, so for it causal language is fairer.)
- **Reading a negative slope as "decreases stigma."** The slope belongs to the **outcome**. *b* = −0.72 means **more** stigma goes with **less** willingness; it says nothing about what lowers stigma.
:::

::: {.box .readmore}
[Schneider, Hommel and Blettner (2010)](https://doi.org/10.3238/arztebl.2010.0776) is a plain-language introduction to linear regression. It shows that a negative coefficient (*b* < 0) means a falling line and a positive one a rising line, and it walks through common errors of interpretation with practical examples.

**Use it to read:** the `Estimate` column of `summary(lm())`, especially the sign and size of each slope.
:::

### Practice

::: {.box .worked}
Practice data: five students' hours studied ($x$) and quiz score ($y$): (1, 2), (2, 4), (3, 5), (4, 4), (5, 5).

**Problem.** Write the results sentence.

**Answer:** "Hours studied was positively related to quiz score, *b* = 0.60, *SE* = 0.28, *t*(3) = 2.12, *p* = .12, $R^2$ = .60. Each additional hour predicted 0.6 more points, though with only five students the estimate is very uncertain."
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

American Psychological Association. (n.d.). *Sample tables*. APA Style. https://apastyle.apa.org/style-grammar-guidelines/tables-figures/sample-tables

Schneider, A., Hommel, G., & Blettner, M. (2010). Linear regression analysis: Part 14 of a series on evaluation of scientific publications. *Deutsches Ärzteblatt International, 107*(44), 776–782. https://doi.org/10.3238/arztebl.2010.0776

## Summary

- **Correlation** ($r$) measures the strength and direction of a straight-line relationship; **Spearman's** $\rho$ uses ranks. Always plot first.
- **Regression** fits $\hat{y} = b_0 + b_1 x$ by **least squares**: the smallest sum of squared residuals.
- The **slope** is the change in prediction for one unit more of $x$; $b_1 = r \cdot s_y / s_x$.
- **Multiple regression** slopes are effects **holding other predictors constant**. Categorical predictors become **dummy variables**.
- **$R^2$** = share of variation explained; **adjusted $R^2$** penalizes useless predictors; compare nested models with `anova()`.
- Assumptions (**LINE**): linearity, independence, normal residuals, equal variance. Check residual plots, Cook's distance and VIF.
- **Confidence intervals** are for the average; **prediction intervals** are for one person, and are wider.
- t-tests and ANOVA are special cases of regression.
