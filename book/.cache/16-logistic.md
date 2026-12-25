

Some outcomes aren't scores; they're **yes or no**. Did the student actually go to the counselor? Did they pass the class? Did they drop out? For a yes/no outcome, ordinary regression breaks down, and we use **logistic regression** instead. It's one of the most common tools in education and health research.

## Why not ordinary regression?

Code the outcome as 1 = yes and 0 = no. You **could** fit a straight line, but:

::: {.box .analogy}
Fitting a straight line to yes/no data is like using a ruler to trace the shape of a light switch: a switch is off, then on. A straight line will happily predict "120% chance" or "−15% chance," which makes no sense. Logistic regression uses an S-shaped curve that stays between 0 and 1.

**Remember:** yes/no outcome → an S-curve (logistic), not a straight line.
:::

- The line can predict probabilities **below 0 or above 1**, which are impossible.
- The real relationship is usually **S-shaped**: a predictor matters most in the middle and little at the extremes (once help-seeking is already near 0% or 100%, it can't move much further).
- The residuals can't be normal or equal in spread when the outcome is only 0 or 1.



![Made-up data on hours of tutoring and passing a course (dots at 0 = failed, 1 = passed). A straight line (grey) runs past 0 and 1. The logistic curve (orange) stays between them and bends into an S.](figures/ch16-scurve-1.png)



::: {.box .worked}
**Problem.** A straight-line model for passing a course gives $\hat{p} = -0.2 + 0.15 \times \text{hours of tutoring}$. Predict for 0 and 10 hours. What's wrong?

1. 0 hours: $-0.2 + 0 = -0.2$, a negative probability.
2. 10 hours: $-0.2 + 1.5 = 1.3$, a probability above 1.

**Answer:** Both are impossible. Logistic regression bends the line into an S-curve that stays between 0 and 1.
:::

## Probability, odds and log-odds

Logistic regression works through **odds**, so let's get comfortable with them (you met them briefly in Chapter 1).

::: {.box .analogy}
Think of three ways to give the same temperature: Celsius, Fahrenheit and Kelvin. Probability (0 to 1), odds (0 to infinity) and log-odds (−∞ to +∞) are three scales for the same chance. Logistic regression does its math on the log-odds scale, where a straight line works, then converts back.

**Remember:** probability → odds → log-odds are three scales for the same chance.
:::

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

::: {.box .worked}
**Problem.** Convert $p = 0.75$ to odds and log-odds; then convert log-odds = −1 back to a probability.

1. Odds $= 0.75/0.25 = 3$ ("3 to 1").
2. Log-odds $= \ln(3) = 1.10$.
3. Back from $L = -1$: $p = 1/(1 + e^{1}) = 1/(1 + 2.718) = 0.269$.



```{.r}
qlogis(0.75)   # probability -> log-odds
```



```{.output}
[1] 1.098612
```



```{.r}
plogis(-1)     # log-odds -> probability
```



```{.output}
[1] 0.2689414
```



**The code:**

`qlogis()` turns a probability into log-odds; `plogis()` turns log-odds back into a probability.


**Answer:** Odds 3, log-odds 1.10; log-odds −1 is a probability of 0.27.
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



::: {.box .code}
Here's what each part does:

- Line 1 gives the proportion who sought help in each condition.
- `glm(..., family = binomial)` fits a **logistic** regression for a yes/no (1/0) outcome. `glm` stands for generalized linear model.
- `summary(fit1)$coefficients` shows just the coefficient table. The estimates are in log-odds.
:::


`glm()` stands for **generalized linear model**; `family = binomial` makes it logistic regression.

- **Intercept** (-1.12): the log-odds of seeking help in control schools. As a probability: $1 / (1 + e^{1.12})$ = 0.246, which matches the raw control share.
- **conditionCRMHL** (0.67): how much higher the log-odds are in CRMHL schools.

Log-odds are hard to feel, so we convert.

::: {.box .worked}
**Problem.** Pilot data: 1 of 4 control students and 3 of 4 CRMHL students sought help. Find the logistic regression coefficients by hand.

1. Control: $p = 0.25$, odds $= 0.25/0.75 = 1/3$, log-odds $= \ln(1/3) = -1.10$. That's the **intercept**.
2. CRMHL: $p = 0.75$, odds $= 3$, log-odds $= \ln 3 = 1.10$.
3. Slope = difference in log-odds $= 1.10 - (-1.10) = 2.20$.



```{.r}
pilot <- data.frame(crmhl = rep(0:1, each = 4), sought = c(0, 0, 0, 1, 0, 1, 1, 1))
coef(glm(sought ~ crmhl, family = binomial, data = pilot))
```



```{.output}
(Intercept)       crmhl 
  -1.098612    2.197225 
```



**The code:**

Fit the logistic model and show just the intercept and slope (in log-odds).


**Answer:** Intercept −1.10, slope 2.20.
:::

### Odds ratios

Exponentiating a coefficient gives an **odds ratio** (OR):

::: {.box .analogy}
An odds ratio is a multiplier, like a price tag "×1.9." OR = 1.9 means the odds of seeking help are multiplied by 1.9 in CRMHL schools. OR = 1 means "no change," and below 1 means the odds shrink.

**Remember:** OR > 1 raises the odds, OR < 1 lowers them, OR = 1 does nothing.
:::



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



::: {.box .code}
Here's what each part does:

- `exp()` undoes the log, turning log-odds coefficients into odds ratios.
- `confint.default()` gives 95% CIs for the coefficients; exponentiating them gives CIs for the odds ratios.
:::


The odds of seeking help are about 2.0 times as high in CRMHL schools as in control schools.

- **OR = 1**: no difference.
- **OR > 1**: higher odds; **OR < 1**: lower odds.
- A 95% CI for the OR that doesn't include 1 means a significant effect.

::: {.box .mistake}
**Odds ratios are not risk ratios.** "OR = 2" does **not** mean "twice as likely". Here the probabilities are 0.25 and 0.39, a risk ratio of 1.58, while the odds ratio is 1.95. ORs exaggerate compared to risk ratios when the outcome is common. When you explain results to non-statisticians, also give the probabilities.
:::

::: {.box .worked}
**Problem.** Turn the slope 2.20 into an odds ratio and interpret it. Compare with the risk ratio.

1. OR $= e^{2.20} = 9$. Check: odds 3 ÷ odds 1/3 = 9.
2. Risk ratio $= 0.75/0.25 = 3$.

**Answer:** The odds of seeking help are 9 times higher in CRMHL, but the **probability** is 3 times higher. Say "9 times the odds," never "9 times as likely."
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



::: {.box .code}
Here's what each part does:

- Several predictors are added with `+`.
- `cbind(OR = exp(coef(fit)), exp(confint.default(fit)))` puts each odds ratio and its CI side by side, and `round(..., 2)` tidies them.
:::


As in multiple regression, each OR holds the other predictors constant. For a continuous predictor, the OR is the change in odds for a **one-unit** increase. For example, each extra point of baseline stigma multiplies the odds of seeking help by about 0.74.

::: {.box .worked}
**Problem.** A model gives log-odds of seeking help $= -0.5 + 0.64 \times \text{CRMHL} - 0.30 \times \text{stigma}$. Interpret the stigma coefficient as an odds ratio.

1. OR $= e^{-0.30} = 0.74$.
2. Holding condition fixed, each extra point of stigma multiplies the odds by 0.74, a 26% drop.

**Answer:** OR = 0.74: more stigma, lower odds of seeking help.
:::

### Predicted probabilities

Probabilities are the easiest thing to communicate. Pick realistic values for the predictors and ask the model:

::: {.box .analogy}
Odds ratios are like a currency exchange rate; predicted probabilities are the actual price in your pocket. Readers understand "a typical CRMHL student has a 40% chance versus 25% in control" far more easily than "OR = 1.9."

**Remember:** report predicted probabilities for realistic students alongside odds ratios.
:::



```{.r}
new <- data.frame(condition = c("control", "CRMHL"), stigma_pre = 3, family_support = 3.5)
round(predict(fit, newdata = new, type = "response"), 3)
```



```{.output}
    1     2 
0.239 0.374 
```



::: {.box .code}
Here's what each part does:

- `new` describes two imaginary students who are the same except for condition.
- `predict(..., type = "response")` returns probabilities (0 to 1) rather than log-odds.
:::


For an otherwise-typical student, the program raises the predicted chance of seeking help from about 24% to 37%.

::: {.box .story}


**Meet Maria and Jay.** They have the same baseline stigma (3) and the same family support (3.5). Maria is in a CRMHL school, Jay in a control school. The model gives Maria about a 37% chance of seeking help and Jay about a 24% chance.

**Where the odds ratio comes in:** the condition odds ratio is 1.90, so Maria's **odds** are about 1.90 times Jay's. That's why her chance is higher. The odds ratio is above 1, so CRMHL goes **with more** help-seeking.

**Now give Jay a friend, Sam,** who is also in a control school but has a baseline stigma of 4 instead of 3. Sam's chance drops from about 24% to about 19%. The stigma odds ratio is 0.74, **below** 1, so more stigma goes with **less** help-seeking: higher stigma, lower chance, for the same reason as in Chapter 14.

**Picture it:** odds ratios are multipliers. Above 1 turns the dial up, below 1 turns it down, exactly 1 leaves it alone.

**In plain words:** being in a CRMHL school raised a typical student's chance of seeking help from about 24% to about 37%, and students with more stigma were less likely to seek help.
:::



```{.r}
grid <- expand.grid(condition = c("control", "CRMHL"), stigma_pre = seq(1, 4.75, 0.05), family_support = 3.5)
grid$p <- predict(fit, grid, type = "response")
ggplot(grid, aes(stigma_pre, p, colour = condition)) + geom_line(linewidth = 1.3) + scale_colour_manual(values = c(grey, blue), name = NULL) +
  labs(x = "Stigma before the program", y = "P(seeks help)") + theme(legend.position = "bottom")
```



![Predicted probability of seeking help across baseline stigma, by condition (family support held at 3.5). The curves are gently S-shaped and the CRMHL curve sits higher everywhere.](figures/ch16-probplot-1.png)



::: {.box .code}
Here's what each part does:

- `expand.grid()` makes every combination of condition and baseline stigma from 1 to 4.75, with family support fixed at 3.5.
- `predict(..., type = "response")` gives each row's predicted probability.
- The plot draws one probability curve per condition.
:::


::: {.box .worked}
**Problem.** Using that model, predict the probability of seeking help for a CRMHL student and a control student, both with stigma 3.

1. CRMHL: $L = -0.5 + 0.64 - 0.90 = -0.76$, so $p = 1/(1 + e^{0.76}) = 0.32$.
2. Control: $L = -0.5 - 0.90 = -1.40$, so $p = 1/(1 + e^{1.40}) = 0.20$.



```{.r}
plogis(c(CRMHL = -0.5 + 0.64 - 0.30 * 3, control = -0.5 - 0.30 * 3))
```



```{.output}
    CRMHL   control 
0.3186463 0.1978161 
```



**The code:**

Work out each student's log-odds from the coefficients, then `plogis()` converts them to probabilities.


**Answer:** 32% vs 20%: a 12-point difference that anyone can understand.
:::

### Testing and comparing models

- Each coefficient comes with a **Wald z-test** (the `z value` column in `summary()`).
- To compare nested models, use a **likelihood-ratio test**, the logistic version of `anova()` for `lm`:

::: {.box .analogy}
It's like asking whether a more detailed map actually gets you there faster. The likelihood-ratio test compares the simpler model with the richer one and asks whether the extra detail improves the fit by more than chance.

**Remember:** `anova(small, big, test = "Chisq")` asks whether the added predictors help.
:::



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



::: {.box .code}
`anova(smaller, bigger, test = "Chisq")` runs a likelihood-ratio test: do the extra predictors improve the model?
:::


Logistic regression has no single $R^2$. Several **pseudo-$R^2$** measures exist (McFadden's, Nagelkerke's); treat them as rough guides, not as "variance explained".

::: {.box .worked}
**Problem.** A model with condition only has deviance 691.4; adding two predictors drops it to 684.5. Is the bigger model better?

1. Likelihood-ratio statistic = drop in deviance $= 691.4 - 684.5 = 6.9$.
2. df = number of added predictors = 2.
3. p from the chi-square distribution:



```{.r}
pchisq(6.9, df = 2, lower.tail = FALSE)
```



```{.output}
[1] 0.03174564
```



**The code:**

`pchisq(..., lower.tail = FALSE)` gives the area to the right of 6.9 under a χ² curve with 2 df: the p-value.


**Answer:** $\chi^2(2) = 6.9$, p = .032: the two extra predictors improve the model.
:::

### Assumptions

- **Independence** of observations (again, watch for clustering in schools).
- The log-odds are a **straight-line** function of continuous predictors.
- No extreme **multicollinearity**.
- Enough events: a common rule of thumb is at least 10 "yes" (and 10 "no") cases per predictor.

There is **no** assumption of normal residuals or equal variance.

::: {.box .worked}
**Problem.** You have 200 students, of whom 25 sought help, and want 6 predictors. Is that enough by the 10-events-per-predictor rule?

1. Events = the rarer outcome = 25.
2. Needed: $10 \times 6 = 60$ events.
3. Allowed predictors with 25 events: $25/10 = 2.5$, so about 2.

**Answer:** Not enough: use 2–3 predictors, or collect more data. Too many predictors for the events gives unstable, exaggerated odds ratios.
:::

## From probabilities to decisions: classification

A school might want to use a model to **flag** students who are unlikely to seek help on their own, so a counselor can reach out. That turns probabilities into yes/no **predictions** using a **threshold**: flag if $p \ge$ some cutoff.

::: {.box .analogy}
A threshold is like a spam filter setting: mark an email as spam if the chance is above some cutoff. Set it low and you catch more spam but lose some real emails; set it high and real emails get through but so does more spam.

**Remember:** the threshold turns probabilities into yes/no decisions, and every setting is a trade-off.
:::

::: {.box .worked}
**Problem.** A model gives four students probabilities of 0.82, 0.45, 0.31 and 0.08 of **not** seeking help. Using a 0.40 threshold, whom does the school counselor reach out to?

1. Flag if $p \ge 0.40$: 0.82 ✓, 0.45 ✓, 0.31 ✗, 0.08 ✗.

**Answer:** The first two students. Changing the threshold changes who gets flagged, a decision about costs, not just statistics.
:::

### The confusion matrix

Comparing predictions with what really happened gives four kinds of result:

::: {.box .analogy}
Think of a metal detector at an airport. **True positive:** it beeps and there's metal. **False positive:** it beeps at a belt buckle you forgot to take off. **False negative:** it stays silent and someone walks through with keys. **True negative:** silent, and nothing there.

**Remember:** the confusion matrix counts the four ways a yes/no prediction can turn out.
:::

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



::: {.box .code}
Here's what each part does:

- `predict(fit, type = "response")` gives each student's predicted probability.
- `p >= 0.3` is TRUE above the threshold, and `as.integer()` turns TRUE/FALSE into 1/0.
- `table(Predicted = ..., Actual = ...)` crosses predictions with what really happened: the confusion matrix.
:::


::: {.box .worked}
**Problem.** Eight students' predicted probabilities of seeking help and what they actually did: (0.9, yes), (0.8, yes), (0.7, no), (0.6, yes), (0.4, no), (0.3, yes), (0.2, no), (0.1, no). Build the confusion matrix with threshold 0.5.

1. Predicted yes ($p \ge 0.5$): 0.9, 0.8, 0.7, 0.6 → actual yes, yes, no, yes: **TP = 3, FP = 1**.
2. Predicted no: 0.4, 0.3, 0.2, 0.1 → actual no, yes, no, no: **FN = 1, TN = 3**.

| | Actually yes | Actually no |
|---|---|---|
| Predicted yes | 3 | 1 |
| Predicted no | 1 | 3 |

**Answer:** TP 3, FP 1, FN 1, TN 3.
:::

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



::: {.box .code}
Here's what each part does:

- `cm["1", "1"]` picks the cell in row "1" (predicted yes) and column "1" (actually yes): the true positives. The others are picked the same way.
- The second line computes the four measures from their formulas and labels them.
:::


::: {.box .example}
**The accuracy trap.** About 68% of students did **not** seek help. A useless model that always predicts "no" would be 68% accurate, yet it would never identify a single help-seeker. That's why we look at recall and precision, not just accuracy.
:::

::: {.box .worked}
**Problem.** From TP 3, FP 1, FN 1, TN 3, compute accuracy, recall, precision and specificity.

1. Accuracy $= (3 + 3)/8 = 0.75$.
2. Recall $= 3/(3 + 1) = 0.75$.
3. Precision $= 3/(3 + 1) = 0.75$.
4. Specificity $= 3/(3 + 1) = 0.75$.

**Answer:** All 0.75 in this tidy example. In real data they usually differ, which is why you report several.
:::

### Moving the threshold

There's no "correct" threshold; it's a trade-off. Lower it and you catch more true cases (recall goes up) but raise more false alarms (precision goes down).

::: {.box .analogy}
It's the volume knob on a baby monitor. Turn it up and you hear every cry (high recall) but also every rustle (low precision). Turn it down and you sleep better but might miss a cry.

**Remember:** lower threshold = more catches and more false alarms.
:::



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



::: {.box .code}
Here's what each part does:

- For each threshold `t`, the function makes predictions (`pr`), then computes recall and precision.
- `pr == 1 & d$sought_help == 1` marks true positives. `max(1, ...)` avoids dividing by zero.
- `sapply()` collects the results as a table, and `|> round(2)` rounds it.
:::


Which matters more depends on the costs. In a mental health screening, missing a student who needs support may be worse than an extra counselor check-in, so schools often accept lower precision for higher recall.

::: {.box .worked}
**Problem.** Lower the threshold to 0.25 for the same eight students. Recompute recall and precision.

1. Predicted yes now: 0.9, 0.8, 0.7, 0.6, 0.4, 0.3 → actual yes, yes, no, yes, no, yes: TP = 4, FP = 2.
2. Predicted no: 0.2, 0.1 → both no: TN = 2, FN = 0.
3. Recall $= 4/4 = 1.00$ (was 0.75). Precision $= 4/6 = 0.67$ (was 0.75).

**Answer:** Catching every help-seeker costs more false alarms: the recall–precision trade-off.
:::

### The ROC curve and AUC

A **ROC curve** shows every threshold at once: recall (true-positive rate) against the false-positive rate (1 − specificity). The **AUC** (area under the curve) summarizes it: 0.5 means guessing, 1.0 means perfect. AUC is the probability that a randomly chosen help-seeker gets a higher predicted probability than a randomly chosen non-seeker.

::: {.box .analogy}
AUC is like a "who's more likely" game. Pick one student who sought help and one who didn't. AUC is how often the model gives the help-seeker the higher score. 0.5 is coin-flipping; 1.0 is never wrong.

**Remember:** AUC = the chance the model ranks a random "yes" above a random "no."
:::



```{.r}
ths <- sort(unique(c(0, p, 1)), decreasing = TRUE)
roc <- data.frame(fpr = sapply(ths, function(t) mean(p[d$sought_help == 0] >= t)),
                  tpr = sapply(ths, function(t) mean(p[d$sought_help == 1] >= t)))
auc <- mean(outer(p[d$sought_help == 1], p[d$sought_help == 0], ">") + 0.5 * outer(p[d$sought_help == 1], p[d$sought_help == 0], "=="))
ggplot(roc, aes(fpr, tpr)) + geom_abline(linetype = 2, colour = grey) + geom_step(colour = blue, linewidth = 1.2) + coord_equal() +
  labs(x = "False-positive rate", y = "Recall", title = paste("AUC =", round(auc, 2)))
```



![ROC curve for the model. The dashed diagonal is a coin flip. The farther the curve bulges toward the top-left, the better the model separates the two groups.](figures/ch16-roc-1.png)



::: {.box .code}
Here's what each part does:

- `ths` lists every possible threshold, from high to low.
- For each threshold, `fpr` is the share of non-seekers flagged and `tpr` the share of seekers flagged (recall).
- `auc` compares every seeker with every non-seeker (`outer()`) and counts how often the seeker gets the higher predicted probability (ties count half). That share is the AUC.
- `geom_step()` draws the ROC curve, and `geom_abline()` the diagonal coin-flip line.
:::


An AUC of 0.62 is modest: the model separates help-seekers from non-seekers better than chance, but far from perfectly. Most of what decides whether a student seeks help isn't in these three variables.

::: {.box .mistake}
**Testing on your training data flatters the model.** A model always looks better on the data it was fitted to. To judge real-world performance, fit on one part of the data and evaluate on another (a **train/test split** or **cross-validation**). And think about fairness: a flagging model can work better for some groups of students than others, so check its errors within groups too.
:::

::: {.box .worked}
**Problem.** Compute the AUC for the eight students: compare every help-seeker with every non-seeker.

1. Help-seekers' probabilities: 0.9, 0.8, 0.6, 0.3. Non-seekers': 0.7, 0.4, 0.2, 0.1.
2. Pairs: $4 \times 4 = 16$. Count pairs where the help-seeker's probability is higher: 0.9 beats all 4; 0.8 beats 4; 0.6 beats 3 (not 0.7); 0.3 beats 2. Total $= 13$.
3. AUC $= 13/16 = 0.81$.

**Answer:** AUC = 0.81: 81% of the time, the model ranks a random help-seeker above a random non-seeker.
:::

## Reading the output and writing it in APA 7





### Reading `summary(glm())`



```{.r}
summary(fit)
```



```{.output}

Call:
glm(formula = sought_help ~ condition + stigma_pre + family_support, 
    family = binomial, data = d)

Coefficients:
               Estimate Std. Error z value Pr(>|z|)    
(Intercept)    -0.60012    0.66143  -0.907 0.364248    
conditionCRMHL  0.64292    0.18594   3.458 0.000545 ***
stigma_pre     -0.29935    0.12936  -2.314 0.020661 *  
family_support  0.09704    0.13204   0.735 0.462390    
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

(Dispersion parameter for binomial family taken to be 1)

    Null deviance: 704.86  on 563  degrees of freedom
Residual deviance: 684.53  on 560  degrees of freedom
AIC: 692.53

Number of Fisher Scoring iterations: 4
```



| What R prints | What it means | In APA |
|---|---|---|
| `Estimate` | Coefficient in **log-odds** | Report as *b* (or B), or convert to an odds ratio |
| `Std. Error` | Uncertainty of the log-odds coefficient | *SE* |
| `z value` | Estimate ÷ SE (a *Wald* test; logistic regression uses *z*, not *t*) | *z* = 3.46 |
| `Pr(>|z|)` | *p* value (`0.000545` = .0005) | *p* < .001 |
| `Null deviance … on 563 df` / `Residual deviance … on 560 df` | Badness of fit without and with predictors | Their difference is a χ² test of the whole model |
| `AIC` | Fit penalized for the number of predictors; lower is better | Only when comparing models |

R's `summary()` doesn't print odds ratios or their CIs. Exponentiate the coefficients and their CI limits:



```{.r}
round(cbind(OR = exp(coef(fit)), exp(confint.default(fit))), 2)
```



```{.output}
                 OR 2.5 % 97.5 %
(Intercept)    0.55  0.15   2.01
conditionCRMHL 1.90  1.32   2.74
stigma_pre     0.74  0.58   0.96
family_support 1.10  0.85   1.43
```



The whole-model test is the drop in deviance, 704.86 − 684.53 = 20.33, on 3 df (one per predictor).

::: {.box .apa}
A logistic regression predicting help-seeking from condition, baseline stigma and family support fit better than an intercept-only model, χ²(3, *N* = 564) = 20.33, *p* < .001. Holding the other predictors constant, students in CRMHL schools had higher odds of seeking help than students in control schools, OR = 1.90, 95% CI [1.32, 2.74], *p* < .001, and each one-point increase in baseline stigma lowered the odds, OR = 0.74, 95% CI [0.58, 0.96], *p* = .021. For a student with a baseline stigma score of 3 and family support of 3.5 (close to the averages), the predicted probability of seeking help was 24% in control schools and 37% in CRMHL schools.
:::

### An APA logistic regression table

**Table 5**

*Logistic Regression Predicting Help-Seeking*

| Predictor | *b* | *SE* | *z* | *p* | OR | 95% CI for OR |
|---|---|---|---|---|---|---|
| Intercept | −0.60 | 0.66 | −0.91 | .364 | 0.55 | [0.15, 2.01] |
| Condition (CRMHL) | 0.64 | 0.19 | 3.46 | < .001 | 1.90 | [1.32, 2.74] |
| Baseline stigma | −0.30 | 0.13 | −2.31 | .021 | 0.74 | [0.58, 0.96] |
| Family support | 0.10 | 0.13 | 0.73 | .462 | 1.10 | [0.85, 1.43] |

*Note.* *N* = 564. Outcome coded 1 = sought help, 0 = did not. OR = odds ratio; CI = confidence interval.

The CI column here uses APA's one-column bracket format, the alternative to separate *LL* and *UL* columns (APA, n.d.).

::: {.box .papers}
School studies with yes/no outcomes usually report odds ratios with CIs. One large Canadian school study wrote "aOR = 1.76, 95% CI = 1.65, 1.87" for an adjusted odds ratio (Doan et al., 2020). In APA 7 the limits go in brackets: aOR = 1.76, 95% CI [1.65, 1.87]. "aOR" (adjusted odds ratio) signals the model controlled for other variables, which is worth saying in words too.
:::

::: {.box .mistake}
An odds ratio is **not** a risk ratio. OR = 1.90 means the **odds** nearly double, not that students were "1.9 times as likely" to seek help. Give predicted probabilities, as above, when you want to say "how likely."
:::

### Reading each coefficient step by step



Sperandei (2014) explains logistic coefficients in a short sequence of steps. Here are the same steps applied to our model.

**1. Every coefficient is a change in log-odds.** The model is

$$\log\left(\frac{\pi}{1-\pi}\right) = \beta_0 + \beta_1\,\text{CRMHL} + \beta_2\,\text{stigma} + \beta_3\,\text{family support}$$

where π is the probability of seeking help. The left side is the log-odds, so each β is a change in log-odds. To get something readable, exponentiate it: exp(β) is an odds ratio.

**2. The intercept is the reference group.** β~0~ is the log-odds when every predictor is at its reference level or zero: a **control** student (control is the reference level) with stigma 0 and family support 0. exp(−0.60) = 0.55 would be that student's odds. Sperandei warns that when a continuous predictor is in the model, the intercept refers to a value of zero for it (zero years of age, in the article's example), so interpret it with care. Here a stigma or family-support score of 0 is impossible on a 1–5 scale, so the intercept on its own isn't meaningful.

**3. A yes/no predictor compares with the reference level.** exp(β~CRMHL~) = exp(0.64) = 1.90. The odds of seeking help are multiplied by 1.90 for CRMHL students compared with control students, holding stigma and family support constant. To describe a **combination** of characteristics, add the coefficients on the log-odds scale first, then exponentiate. For a CRMHL student with stigma 3 and family support 3.5:

$$\beta_0 + \beta_1 + 3\beta_2 + 3.5\beta_3 = −0.52, \qquad \text{odds} = e^{−0.52} = 0.60$$

**4. A continuous predictor works per one unit, in the units it was measured in.** In Sperandei's example the unit is one year of age. Here it's one point on the stigma scale. exp(β~stigma~) = exp(−0.30) = 0.74, so each one-point increase in baseline stigma multiplies the odds of seeking help by 0.74, about 26% lower odds per point. (The article's age coefficient, exp(−0.294) = 0.75, is read the same way: about 25% lower odds per year.)

**5. Odds are not probabilities.** Convert with probability = odds ÷ (1 + odds). For the two students with stigma 3 and family support 3.5:

| Student | Log-odds | Odds | Probability |
|---|---|---|---|
| Control | −1.16 | 0.31 | 0.31 ÷ (1 + 0.31) = .24 |
| CRMHL | −0.52 | 0.60 | 0.60 ÷ (1 + 0.60) = .37 |

An odds ratio of 1.90 turns into a change in probability from 24% to 37%. As the article stresses, a large odds ratio can correspond to a small change in probability when the starting probability is low.

**6. The reference level changes the numbers, not the model.** Sperandei shows that choosing a different reference category changes the coefficients, odds ratios, standard errors and *p* values. Make CRMHL the reference instead of control:



```{.r}
d_rel$condition <- relevel(factor(d_rel$condition), ref = "CRMHL")
round(exp(coef(glm(sought_help ~ condition + stigma_pre + family_support,
                   family = binomial, data = d_rel))), 2)
```



```{.output}
     (Intercept) conditioncontrol       stigma_pre 
            1.04             0.53             0.74 
  family_support 
            1.10 
```



::: {.box .code}
Here's what each part does:

- `relevel(factor(...), ref = "CRMHL")` makes CRMHL the reference level, so the other group (control) is compared **with** it.
- The model is refitted, and `exp(coef(...))` turns the log-odds coefficients into odds ratios.
:::

Now the condition odds ratio is 0.53: control students' odds are 0.53 times CRMHL students' odds. That's 1 ÷ 1.90, the same finding told from the other side. With more than two categories, the article recommends a reference level with enough students in it, so its comparisons are stable.

::: {.box .remember}
To read a logistic coefficient: know the **reference level**, know the **unit** of the predictor, exponentiate to get the **odds ratio**, and convert to a **probability** when you want to say how likely something is.
:::

### What the numbers mean in plain words



Logistic regression is where "a 1-point increase means…" gets confusing, because R gives you numbers on three different scales. Here's how to move between them.

::: {.box .analogy}
Think of an odds ratio as a **multiplier on a price**, like a sale sign that says "× 0.74." It doesn't take a fixed amount off; it multiplies whatever the price was. Apply it twice and you multiply twice (0.74 × 0.74), not subtract twice. And to undo a "× 0.74," you don't add 26% back; you divide by 0.74.

**Remember:** an odds ratio multiplies the odds. OR > 1 makes them bigger, OR < 1 makes them smaller, OR = 1 changes nothing.
:::

::: {.box .meaning}
Here's each number, from the raw output to plain English:

| Number | Scale | Plain-English meaning |
|---|---|---|
| `conditionCRMHL` Estimate = 0.64 | log-odds | Positive, so CRMHL raises the chance of seeking help. Log-odds are hard to picture; use only the **sign**, then exponentiate. |
| OR = 1.90 | odds ratio | The **odds** of seeking help were 1.90 **times** as high in CRMHL schools, i.e. 90% **higher**, for students with the same baseline stigma and family support. |
| `stigma_pre` Estimate = −0.30 | log-odds | Negative, so more stigma lowers the chance of seeking help. |
| OR = 0.74 | odds ratio | Each **1-point increase** in baseline stigma **multiplies** the odds by 0.74: the odds are 26% **lower**. |
| Flip it: a 1-point **decrease** | odds ratio | Divide instead: 1 ÷ 0.74 = 1.35. A 1-point **decrease** in stigma makes the odds 35% **higher**, not 26%. |
| Scale it: a 2-point increase | odds ratio | Multiply twice: 0.74 × 0.74 = 0.55, so the odds are 45% lower, not 2 × 26% = 52%. |
| Predicted probabilities | probability | For a control student with family support 3.5, raising stigma from 2 to 3 lowers the predicted chance of seeking help from 30% to 24%, a drop of 6 **percentage points**. |
:::

**How to turn an OR into a percentage.** Subtract 1 and multiply by 100:

- OR = 1.90 → (1.90 − 1) × 100 = 90% higher odds.
- OR = 0.74 → (0.74 − 1) × 100 = −26%, i.e. 26% lower odds.

::: {.box .mistake}
The three traps in logistic output:

1. **Odds aren't probabilities.** "90% higher odds" does **not** mean "90% more likely." The predicted probabilities (24% vs 37%) show how much more likely.
2. **Percent vs percentage points.** Going from 24% to 37% is a 13-**percentage-point** increase, but a 56% increase relative to the starting chance. Say which one you mean.
3. **Odds ratios aren't symmetric.** An OR of 0.50 (halving) is as strong as an OR of 2.00 (doubling), even though 0.50 looks "closer" to 1.
:::

### Practice

::: {.box .worked}
**Problem.** Write the results for the pilot study (OR = 9, 95% CI 0.37 to 221, p = .18, probabilities 25% vs 75%).

**Answer:** "In the pilot, 75% of CRMHL students and 25% of control students sought help (OR = 9.00), but with only eight students the estimate was very imprecise, 95% CI [0.37, 221.00], *p* = .18." A huge OR with a huge CI is a reason for a bigger study, not a headline.
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

American Psychological Association. (n.d.). *Sample tables*. APA Style. https://apastyle.apa.org/style-grammar-guidelines/tables-figures/sample-tables

Doan, N., Patte, K. A., Ferro, M. A., & Leatherdale, S. T. (2020). Reluctancy towards help-seeking for mental health concerns at secondary school among students in the COMPASS study. *International Journal of Environmental Research and Public Health, 17*(19), Article 7128. https://doi.org/10.3390/ijerph17197128

Sperandei, S. (2014). Understanding logistic regression analysis. *Biochemia Medica, 24*(1), 12–18. https://doi.org/10.11613/BM.2014.003

## Summary

- Use **logistic regression** for yes/no outcomes: `glm(..., family = binomial)`.
- It models the **log-odds**, $\ln(p / (1 - p))$, as a straight line; this becomes an S-curve for probabilities.
- Exponentiated coefficients are **odds ratios**: OR > 1 means higher odds. ORs are **not** risk ratios.
- Report **predicted probabilities** for clarity. Compare models with **likelihood-ratio tests**.
- To **classify**, pick a **threshold** and build a **confusion matrix**.
- **Recall** = TP/(TP+FN), **precision** = TP/(TP+FP), **specificity** = TN/(TN+FP). Accuracy misleads when outcomes are unbalanced.
- Lowering the threshold trades precision for recall. The **ROC curve** and **AUC** summarize all thresholds.
- Evaluate on new data, and check that the model works fairly across groups.
