

Some outcomes aren't scores; they're **yes or no**. Did the student actually go to the counselor? Did they pass the class? Did they drop out? For a yes/no outcome, ordinary regression breaks down, and we use **logistic regression** instead. It's one of the most common tools in education and health research.

## Why not ordinary regression?

Code the outcome as 1 = yes and 0 = no. You **could** fit a straight line, but:

- The line can predict probabilities **below 0 or above 1**, which are impossible.
- The real relationship is usually **S-shaped**: a predictor matters most in the middle and little at the extremes (once help-seeking is already near 0% or 100%, it can't move much further).
- The residuals can't be normal or equal in spread when the outcome is only 0 or 1.



![Made-up data on hours of tutoring and passing a course (dots at 0 = failed, 1 = passed). A straight line (grey) runs past 0 and 1. The logistic curve (orange) stays between them and bends into an S.](figures/ch16-scurve-1.png)



## Probability, odds and log-odds

Logistic regression works through **odds**, so let's get comfortable with them (you met them briefly in Chapter 1).

| Scale | Formula | Range | Example (p = 0.25) |
|---|---|---|---|
| Probability | $p$ | 0 to 1 | 0.25 |
| Odds | $p / (1 - p)$ | 0 to ∞ | 0.25 / 0.75 = 1/3 ("1 to 3") |
| Log-odds (logit) | $\ln\big(p / (1 - p)\big)$ | −∞ to ∞ | ln(1/3) = −1.10 |

The **log-odds** can be any number, positive or negative, so a straight line can model it safely. That's the trick:

$$\ln\left(\frac{p}{1 - p}\right) = b_0 + b_1 x_1 + \dots + b_k x_k$$

The model is a straight line **on the log-odds scale**, which becomes an S-curve on the probability scale. To go back from log-odds $L$ to a probability:

$$p = \frac{1}{1 + e^{-L}}$$

::: {.box .plain}
**Three scales, one model.** The coefficients live on the log-odds scale. Exponentiate them to get **odds ratios**. Push predictions through the formula above to get **probabilities**. Most confusion about logistic regression is mixing these up.
:::

## A first model

Did CRMHL students actually seek help more often?



```{.r}
with(survey, round(tapply(sought_help, condition, mean, na.rm = TRUE), 3))
```



```{.output}
control   CRMHL 
  0.246   0.389 
```



```{.r}
fit1 <- glm(sought_help ~ condition, family = binomial, data = survey)
summary(fit1)$coefficients
```



```{.output}
                 Estimate Std. Error   z value
(Intercept)    -1.1224798  0.1385991 -8.098754
conditionCRMHL  0.6696685  0.1846103  3.627471
                   Pr(>|z|)
(Intercept)    5.552493e-16
conditionCRMHL 2.862104e-04
```



`glm()` stands for **generalized linear model**; `family = binomial` makes it logistic regression.

- **Intercept** (-1.12): the log-odds of seeking help in control schools. As a probability: $1 / (1 + e^{1.12})$ = 0.246, which matches the raw control share.
- **conditionCRMHL** (0.67): how much higher the log-odds are in CRMHL schools.

Log-odds are hard to feel, so we convert.

### Odds ratios

Exponentiating a coefficient gives an **odds ratio** (OR):



```{.r}
exp(coef(fit1))
```



```{.output}
   (Intercept) conditionCRMHL 
     0.3254717      1.9535897 
```



```{.r}
exp(confint.default(fit1))
```



```{.output}
                  2.5 %    97.5 %
(Intercept)    0.248049 0.4270601
conditionCRMHL 1.360482 2.8052651
```



The odds of seeking help are about 2.0 times as high in CRMHL schools as in control schools.

- **OR = 1**: no difference.
- **OR > 1**: higher odds; **OR < 1**: lower odds.
- A 95% CI for the OR that doesn't include 1 means a significant effect.

::: {.box .mistake}
**Odds ratios are not risk ratios.** "OR = 2" does **not** mean "twice as likely". Here the probabilities are 0.25 and 0.39, a risk ratio of 1.58, while the odds ratio is 1.95. ORs exaggerate compared to risk ratios when the outcome is common. When you explain results to non-statisticians, also give the probabilities.
:::

## Several predictors



```{.r}
fit <- glm(sought_help ~ condition + stigma_pre + family_support, family = binomial, data = d)
round(cbind(OR = exp(coef(fit)), exp(confint.default(fit))), 2)
```



```{.output}
                 OR 2.5 % 97.5 %
(Intercept)    0.55  0.15   2.01
conditionCRMHL 1.90  1.32   2.74
stigma_pre     0.74  0.58   0.96
family_support 1.10  0.85   1.43
```



As in multiple regression, each OR holds the other predictors constant. For a continuous predictor, the OR is the change in odds for a **one-unit** increase. For example, each extra point of baseline stigma multiplies the odds of seeking help by about 0.74.

### Predicted probabilities

Probabilities are the easiest thing to communicate. Pick realistic values for the predictors and ask the model:



```{.r}
new <- data.frame(condition = c("control", "CRMHL"), stigma_pre = 3, family_support = 3.5)
round(predict(fit, newdata = new, type = "response"), 3)
```



```{.output}
    1     2 
0.239 0.374 
```



For an otherwise-typical student, the program raises the predicted chance of seeking help from about 24% to 37%.



```{.r}
grid <- expand.grid(condition = c("control", "CRMHL"), stigma_pre = seq(1, 4.75, 0.05), family_support = 3.5)
grid$p <- predict(fit, grid, type = "response")
ggplot(grid, aes(stigma_pre, p, colour = condition)) + geom_line(linewidth = 1.3) + scale_colour_manual(values = c(grey, blue), name = NULL) +
  labs(x = "Stigma before the program", y = "P(seeks help)") + theme(legend.position = "bottom")
```



![Predicted probability of seeking help across baseline stigma, by condition (family support held at 3.5). The curves are gently S-shaped and the CRMHL curve sits higher everywhere.](figures/ch16-probplot-1.png)



### Testing and comparing models

- Each coefficient comes with a **Wald z-test** (the `z value` column in `summary()`).
- To compare nested models, use a **likelihood-ratio test**, the logistic version of `anova()` for `lm`:



```{.r}
fit0 <- glm(sought_help ~ condition, family = binomial, data = d)
anova(fit0, fit, test = "Chisq")
```



```{.output}
Analysis of Deviance Table

Model 1: sought_help ~ condition
Model 2: sought_help ~ condition + stigma_pre + family_support
  Resid. Df Resid. Dev Df Deviance Pr(>Chi)  
1       562     691.43                       
2       560     684.53  2   6.9064  0.03164 *
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



Logistic regression has no single $R^2$. Several **pseudo-$R^2$** measures exist (McFadden's, Nagelkerke's); treat them as rough guides, not as "variance explained".

### Assumptions

- **Independence** of observations (again, watch for clustering in schools).
- The log-odds are a **straight-line** function of continuous predictors.
- No extreme **multicollinearity**.
- Enough events: a common rule of thumb is at least 10 "yes" (and 10 "no") cases per predictor.

There is **no** assumption of normal residuals or equal variance.

## From probabilities to decisions: classification

A school might want to use a model to **flag** students who are unlikely to seek help on their own, so a counselor can reach out. That turns probabilities into yes/no **predictions** using a **threshold**: flag if $p \ge$ some cutoff.

### The confusion matrix

Comparing predictions with what really happened gives four kinds of result:

| | Really sought help | Didn't |
|---|---|---|
| **Predicted yes** | True positive (TP) | False positive (FP) |
| **Predicted no** | False negative (FN) | True negative (TN) |

Here we'll predict **seeking help** (1) with a threshold of 0.3:



```{.r}
p <- predict(fit, type = "response")
pred <- as.integer(p >= 0.3)
cm <- table(Predicted = pred, Actual = d$sought_help)
cm
```



```{.output}
         Actual
Predicted   0   1
        0 204  61
        1 181 118
```



### Measures of performance

- **Accuracy** = (TP + TN) / everyone: the share of correct predictions. Misleading when one outcome is rare.
- **Recall** (sensitivity) = TP / (TP + FN): of the students who really sought help, how many did we catch?
- **Precision** = TP / (TP + FP): of the students we predicted would seek help, how many really did?
- **Specificity** = TN / (TN + FP): of the students who didn't, how many did we correctly predict wouldn't?



```{.r}
TP <- cm["1", "1"]; FP <- cm["1", "0"]; FN <- cm["0", "1"]; TN <- cm["0", "0"]
round(c(accuracy = (TP + TN) / sum(cm), recall = TP / (TP + FN),
        precision = TP / (TP + FP), specificity = TN / (TN + FP)), 2)
```



```{.output}
   accuracy      recall   precision specificity 
       0.57        0.66        0.39        0.53 
```



::: {.box .example}
**The accuracy trap.** About 68% of students did **not** seek help. A useless model that always predicts "no" would be 68% accurate, yet it would never identify a single help-seeker. That's why we look at recall and precision, not just accuracy.
:::

### Moving the threshold

There's no "correct" threshold; it's a trade-off. Lower it and you catch more true cases (recall goes up) but raise more false alarms (precision goes down).



```{.r}
sapply(c(0.5, 0.4, 0.3, 0.2), function(t) {
  pr <- as.integer(p >= t)
  c(threshold = t, recall = sum(pr == 1 & d$sought_help == 1) / sum(d$sought_help == 1),
    precision = sum(pr == 1 & d$sought_help == 1) / max(1, sum(pr == 1)))
}) |> round(2)
```



```{.output}
          [,1] [,2] [,3] [,4]
threshold 0.50 0.40 0.30 0.20
recall    0.02 0.31 0.66 0.96
precision 0.44 0.46 0.39 0.33
```



Which matters more depends on the costs. In a mental health screening, missing a student who needs support may be worse than an extra counselor check-in, so schools often accept lower precision for higher recall.

### The ROC curve and AUC

A **ROC curve** shows every threshold at once: recall (true-positive rate) against the false-positive rate (1 − specificity). The **AUC** (area under the curve) summarizes it: 0.5 means guessing, 1.0 means perfect. AUC is the probability that a randomly chosen help-seeker gets a higher predicted probability than a randomly chosen non-seeker.



```{.r}
ths <- sort(unique(c(0, p, 1)), decreasing = TRUE)
roc <- data.frame(fpr = sapply(ths, function(t) mean(p[d$sought_help == 0] >= t)),
                  tpr = sapply(ths, function(t) mean(p[d$sought_help == 1] >= t)))
auc <- mean(outer(p[d$sought_help == 1], p[d$sought_help == 0], ">") + 0.5 * outer(p[d$sought_help == 1], p[d$sought_help == 0], "=="))
ggplot(roc, aes(fpr, tpr)) + geom_abline(linetype = 2, colour = grey) + geom_step(colour = blue, linewidth = 1.2) + coord_equal() +
  labs(x = "False-positive rate", y = "Recall", title = paste("AUC =", round(auc, 2)))
```



![ROC curve for the model. The dashed diagonal is a coin flip. The farther the curve bulges toward the top-left, the better the model separates the two groups.](figures/ch16-roc-1.png)



An AUC of 0.62 is modest: the model separates help-seekers from non-seekers better than chance, but far from perfectly. Most of what decides whether a student seeks help isn't in these three variables.

::: {.box .mistake}
**Testing on your training data flatters the model.** A model always looks better on the data it was fitted to. To judge real-world performance, fit on one part of the data and evaluate on another (a **train/test split** or **cross-validation**). And think about fairness: a flagging model can work better for some groups of students than others, so check its errors within groups too.
:::

## Reporting

> In a logistic regression controlling for baseline stigma and family support, students in CRMHL schools had higher odds of seeking help than students in control schools, OR = 1.90, 95% CI [1.32, 2.74]. For a student with average stigma and family support, the predicted probability of seeking help was 24% in control schools and 37% in CRMHL schools.

## Summary

- Use **logistic regression** for yes/no outcomes: `glm(..., family = binomial)`.
- It models the **log-odds**, $\ln(p / (1 - p))$, as a straight line; this becomes an S-curve for probabilities.
- Exponentiated coefficients are **odds ratios**: OR > 1 means higher odds. ORs are **not** risk ratios.
- Report **predicted probabilities** for clarity. Compare models with **likelihood-ratio tests**.
- To **classify**, pick a **threshold** and build a **confusion matrix**.
- **Recall** = TP/(TP+FN), **precision** = TP/(TP+FP), **specificity** = TN/(TN+FP). Accuracy misleads when outcomes are unbalanced.
- Lowering the threshold trades precision for recall. The **ROC curve** and **AUC** summarize all thresholds.
- Evaluate on new data, and check that the model works fairly across groups.
