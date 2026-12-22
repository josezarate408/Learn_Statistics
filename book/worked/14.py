T = "Practice data: five students' hours studied ($x$) and quiz score ($y$): (1, 2), (2, 4), (3, 5), (4, 4), (5, 5)."
W = {
"A quick refresher on correlation": T + r"""

**Problem.** Chapter 5 found $r = 0.77$. Describe it and compute $r^2$.

1. Direction: positive. Strength: strong.
2. $r^2 = 0.77^2 = 0.60$.

**Answer:** Hours studied "explains" 60% of the variation in quiz scores for these five students.
""",
"Rank correlation": r"""
**Problem.** Scores 10, 20, 30, 40 and 1,000 (one huge outlier) paired with hours 1, 2, 3, 4, 5. Compare Pearson and Spearman.

```{r}
hrs <- 1:5; pts <- c(10, 20, 30, 40, 1000)
cor(hrs, pts)
cor(hrs, pts, method = "spearman")
```

**Answer:** Pearson's r is about 0.73 (pulled around by the outlier), Spearman's ρ is exactly 1 because the ranks rise perfectly. Spearman measures "always going up," not "a straight line."
""",
"Drawing the best line": T + r"""

**Problem.** Find the regression line by hand.

1. From Chapter 5: $r = 0.775$, $s_x = 1.581$, $s_y = 1.225$, $\bar{x} = 3$, $\bar{y} = 4$.
2. Slope: $b_1 = r \times s_y/s_x = 0.775 \times 1.225/1.581 = 0.60$.
3. Intercept: $b_0 = \bar{y} - b_1\bar{x} = 4 - 0.60 \times 3 = 2.2$.

**Answer:** $\hat{y} = 2.2 + 0.6x$: each extra hour of study predicts 0.6 more quiz points.
""",
"Which line is \"best\"?": T + r"""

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
""",
"Fitting a regression in R": T + r"""

**Problem.** Fit the line in R and read the output.

```{r}
hs <- data.frame(hours = 1:5, score = c(2, 4, 5, 4, 5))
summary(lm(score ~ hours, data = hs))
```

1. Intercept 2.2 and slope 0.6, matching the hand calculation.
2. $R^2 = 0.60$, matching $r^2$.
3. Residual standard error = $\sqrt{2.4/3} = 0.894$ (SS residual ÷ $(n - 2)$, then square root).
4. The slope's p = 0.12: with only 5 students, we can't rule out zero.

**Answer:** Same line as by hand; a big $R^2$ from a tiny sample can still be non-significant.
""",
"Making predictions": T + r"""

**Problem.** Predict the score for 3.5 hours of study. Should you predict for 12 hours?

1. $\hat{y} = 2.2 + 0.6 \times 3.5 = 2.2 + 2.1 = 4.3$.
2. For 12 hours: $2.2 + 0.6 \times 12 = 9.4$, but the data only cover 1–5 hours, and scores already level off around 5. That's extrapolation.

**Answer:** About 4.3 points for 3.5 hours. Don't trust the 12-hour prediction.
""",
"Multiple regression": r"""
**Problem.** The survey model is: willingness $= 6.22 - 0.72 \times \text{stigma} + 0.09 \times \text{support} + 0.29 \times \text{CRMHL}$. Predict willingness for a CRMHL student with stigma 3 and family support 4. What does −0.72 mean?

1. Plug in: $6.22 - 0.72(3) + 0.09(4) + 0.29(1) = 6.22 - 2.16 + 0.36 + 0.29 = 4.71$.
2. −0.72: comparing two students with the **same** family support and condition, one point more stigma predicts 0.72 points less willingness.

**Answer:** Predicted willingness 4.71. Each slope is an effect "holding the other predictors constant."
""",
"Standardized coefficients": T + r"""

**Problem.** Convert the slope 0.6 into a standardized slope ($\beta$).

1. $\beta = b \times s_x/s_y = 0.6 \times 1.581/1.225 = 0.77$.
2. With one predictor, $\beta$ equals $r$ (0.77).

**Answer:** $\beta = 0.77$: one SD more study time predicts 0.77 SD higher scores.
""",
"How good is the model?": T + r"""

**Problem.** $R^2 = 0.60$ with $n = 5$ and $k = 1$ predictor. Compute adjusted $R^2$.

1. Adjusted $R^2 = 1 - (1 - R^2)\dfrac{n - 1}{n - k - 1}$.
2. $= 1 - 0.40 \times \dfrac{4}{3} = 1 - 0.533 = 0.467$.

**Answer:** Adjusted $R^2 = 0.47$. With few students, the penalty is big; with 500 students it would barely change.
""",
"Checking assumptions": r"""
**Problem.** For each residual-vs-fitted plot, name the problem: (a) residuals form a U shape; (b) residuals fan out wider as predictions grow; (c) a shapeless band around 0.

1. (a) A curve the line missed → **non-linearity**. Try adding $x^2$ or transforming.
2. (b) Spread grows → **unequal variance** (heteroscedasticity). Try a log outcome or robust standard errors.
3. (c) **No problem.**

**Answer:** non-linearity; unequal variance; fine.
""",
"Influential points and multicollinearity": r"""
**Problem.** Two predictors, stigma and shame, correlate $r = 0.80$. Compute each one's VIF in a two-predictor model.

1. $R^2$ from predicting one predictor from the other $= 0.80^2 = 0.64$.
2. VIF $= 1/(1 - 0.64) = 1/0.36 = 2.78$.

**Answer:** VIF = 2.78: their standard errors are inflated by $\sqrt{2.78} = 1.67$ times. Not alarming (worry above about 5–10), but their separate effects will be fuzzy.
""",
"Confidence versus prediction intervals": T + r"""

**Problem.** At 3 hours, find the 95% CI for the average score and the 95% prediction interval for one student.

```{r}
hs <- data.frame(hours = 1:5, score = c(2, 4, 5, 4, 5))
fit14 <- lm(score ~ hours, data = hs)
predict(fit14, data.frame(hours = 3), interval = "confidence")
predict(fit14, data.frame(hours = 3), interval = "prediction")
```

**Answer:** Both are centered at 4. The average of all 3-hour students is probably 2.7–5.3; any one student could score anywhere from about 0.9 to 7.1. Individuals vary far more than averages.
""",
"Reporting a regression": T + r"""

**Problem.** Write the results sentence.

**Answer:** "Hours studied was positively related to quiz score, *b* = 0.60, *SE* = 0.28, *t*(3) = 2.12, *p* = .12, $R^2$ = .60. Each additional hour predicted 0.6 more points, though with only five students the estimate is very uncertain."
""",
}
