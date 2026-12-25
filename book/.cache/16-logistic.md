

Some outcomes aren't scores; they're **yes or no**. Did the student actually go to the counselor? Did they pass the class? Did they drop out? For a yes/no outcome, ordinary regression breaks down, and we use **logistic regression** instead. It's one of the most common tools in education and health research.

::: {.box .plain}
**The whole chapter in 30 seconds.** Logistic regression answers one question: **what's the chance of a "yes"?** Out of everything R prints, a beginner needs only two numbers:

1. The **odds ratio (OR)**. Above 1 means "yes" is more likely; below 1 means less likely; exactly 1 means no difference.
2. The **predicted chance**, a percentage such as "37% versus 24%". This is the number you tell people.

Everything else in the output is there to get you to those two numbers. Sections marked **Optional** are extra; skip them on a first read.
:::

## Why not ordinary regression?

Code the outcome as 1 = yes and 0 = no. You **could** fit a straight line, but:

::: {.box .analogy}
Fitting a straight line to yes/no data is like using a ruler to trace the shape of a light switch: a switch is off, then on. A straight line will happily predict "120% chance" or "−15% chance," which makes no sense. Logistic regression uses an S-shaped curve that stays between 0 and 1.

**Remember:** yes/no outcome → an S-curve (logistic), not a straight line.
:::

- The line can predict chances **below 0% or above 100%**, which are impossible.
- The real relationship is usually **S-shaped**: once help-seeking is already near 0% or 100%, it can't move much further.



![Made-up data on hours of tutoring and passing a course (dots at 0 = failed, 1 = passed). A straight line (grey) runs past 0 and 1. The logistic curve (orange) stays between them and bends into an S.](figures/ch16-scurve-1.png)



::: {.box .worked}
**Problem.** A straight-line model for passing a course gives $\hat{p} = -0.2 + 0.15 \times \text{hours of tutoring}$. Predict for 0 and 10 hours. What's wrong?

1. 0 hours: $-0.2 + 0 = -0.2$, a negative chance.
2. 10 hours: $-0.2 + 1.5 = 1.3$, a chance above 100%.

**Answer:** Both are impossible. Logistic regression bends the line into an S-curve that stays between 0 and 1.
:::

## Chance and odds: two ways to say the same thing

Logistic regression talks in **odds**, so let's make odds feel ordinary.

Picture 100 students in control schools: 25 sought help and 75 didn't.

- The **chance** (probability) of seeking help is 25 out of 100 = **25%**.
- The **odds** compare the yeses with the nos: 25 yes for 75 no, which is **1 yes for every 3 no**. As a single number, 25 ÷ 75 = **0.33**.

::: {.box .analogy}
Odds are a **win–loss record**. A team that won 25 games and lost 75 has a record of "1 win for every 3 losses." Its chance of winning is "25% of its games." Same team, two ways of describing it. An even record (one win for every loss) is odds of 1, a 50% chance. Odds above 1 mean more wins than losses; odds below 1 mean more losses than wins.

**Remember:** chance = yeses out of everyone; odds = yeses compared with nos.
:::

| Chance | Odds | In words |
|---|---|---|
| 10% | 0.11 | 1 yes for every 9 no |
| 25% | 0.33 | 1 yes for every 3 no |
| 50% | 1 | 1 yes for every 1 no (even) |
| 75% | 3 | 3 yes for every 1 no |

To switch between them:

- chance → odds: **odds = chance ÷ (1 − chance)**
- odds → chance: **chance = odds ÷ (1 + odds)**

::: {.box .worked}
**Problem.** 20% of students in a school sought help. What are the odds? Then: another school's odds are 0.5. What's its chance?

1. Odds $= 0.20 \div 0.80 = 0.25$: 1 yes for every 4 no.
2. Chance $= 0.5 \div (1 + 0.5) = 0.33$: about 33%.

**Answer:** Odds 0.25 ("1 for every 4"); odds of 0.5 is a 33% chance.
:::

<details class="deeper"><summary>What R does behind the scenes: log-odds</summary>

You can use logistic regression without this. It explains why R's raw `Estimate` column looks strange.

Chances are stuck between 0 and 1, and odds can't go below 0, so a straight line can't model either one safely. R takes one more step: the **log** of the odds, which can be any number, positive or negative. It fits a straight line on that scale, then converts the answers back to chances.

::: {.box .analogy}
Think of three ways to give the same temperature: Celsius, Fahrenheit and Kelvin. Chance (0 to 1), odds (0 to infinity) and log-odds (−∞ to +∞) are three scales for the same thing. R does its math in log-odds and you read the results in odds ratios and chances.

**Remember:** a positive log-odds estimate means "more likely," a negative one means "less likely." Wrap it in `exp()` to get an odds ratio.
:::

| Scale | Formula | Range | Example (25%) |
|---|---|---|---|
| Chance | $p$ | 0 to 1 | 0.25 |
| Odds | $p / (1 - p)$ | 0 to ∞ | 0.33 |
| Log-odds | $\ln\big(p / (1 - p)\big)$ | −∞ to ∞ | −1.10 |

$$\ln\left(\frac{p}{1 - p}\right) = b_0 + b_1 x_1 + \dots + b_k x_k$$



```{.r}
qlogis(0.75)   # chance -> log-odds
```



```{.output}
[1] 1.098612
```



```{.r}
plogis(-1)     # log-odds -> chance
```



```{.output}
[1] 0.2689414
```



```{.r}
exp(-1.10)     # log-odds -> odds
```



```{.output}
[1] 0.3328711
```



**The code:** `qlogis()` turns a chance into log-odds; `plogis()` turns log-odds back into a chance; `exp()` turns log-odds into odds.

</details>

## A first model

Did CRMHL students actually seek help more often? Start with the plain chances:



```{.r}
with(survey, round(tapply(sought_help, condition, mean, na.rm = TRUE), 2))
```



```{.output}
control   CRMHL 
   0.25    0.39 
```



About 25% of control students and 39% of CRMHL students sought help. Now let logistic regression describe the same gap. Wrap the result in `exp()` so R gives you odds:



```{.r}
fit1 <- glm(sought_help ~ condition, family = binomial, data = survey)
round(exp(coef(fit1)), 2)
```



```{.output}
   (Intercept) conditionCRMHL 
          0.33           1.95 
```



::: {.box .code}
Here's what each part does:

- `glm(..., family = binomial)` fits a **logistic** regression for a yes/no (1/0) outcome. `glm` stands for generalized linear model.
- `coef(fit1)` pulls out the model's numbers. R stores them in log-odds, a scale nobody can picture.
- `exp()` converts them into odds and odds ratios. **Always do this step.**
:::

Read the two numbers like this:

- **(Intercept) = 0.33**: the odds for the **reference group**, control schools. That's about 1 yes for every 3 no, the same 25% we saw above.
- **conditionCRMHL = 1.95**: the **odds ratio**. CRMHL students' odds are 1.95 times control students' odds.

::: {.box .story}
**Check it with the win–loss record.** Control schools: about 1 yes for every 3 no, odds 0.33. Multiply by the odds ratio: 0.33 × 1.95 = 0.64, about 2 yes for every 3 no. That's the CRMHL schools' record.

**Back to a chance:** 0.64 ÷ (1 + 0.64) = 39%, exactly the CRMHL share we started with.

**In plain words:** the odds ratio is just the number that turns the control group's record into the CRMHL group's record.
:::

### Odds ratios

::: {.box .analogy}
An odds ratio is a **multiplier**, like a price tag that says "× 1.9." It multiplies the odds of the comparison group. OR = 1.9 means CRMHL's odds are the control odds multiplied by 1.9.

**Remember:** OR > 1 raises the odds, OR < 1 lowers them, OR = 1 does nothing.
:::

R can also give a 95% confidence interval for each odds ratio:



```{.r}
round(exp(confint.default(fit1)), 2)
```



```{.output}
               2.5 % 97.5 %
(Intercept)     0.25   0.43
conditionCRMHL  1.36   2.81
```



::: {.box .code}
`confint.default()` gives a 95% CI for each number, and `exp()` turns it into a CI for the odds ratio.
:::

If the CI for an odds ratio **doesn't include 1**, the difference is statistically significant. Here the CRMHL interval runs from 1.36 to 2.81, all above 1.

::: {.box .mistake}
**OR = 2.0 does not mean "2.0 times as likely."** The chances were 25% and 39%, so CRMHL students were about 1.6 times as likely. Odds ratios look bigger than "times as likely" when "yes" is common. When you explain results to people, give them the chances.
:::

::: {.box .worked}
**Problem.** Pilot data: 1 of 4 control students and 3 of 4 CRMHL students sought help. Find the odds ratio.

1. Control odds: 1 yes for 3 no $= 1/3 = 0.33$.
2. CRMHL odds: 3 yes for 1 no $= 3$.
3. OR $= 3 \div 0.33 = 9$.



```{.r}
pilot <- data.frame(crmhl = rep(0:1, each = 4), sought = c(0, 0, 0, 1, 0, 1, 1, 1))
exp(coef(glm(sought ~ crmhl, family = binomial, data = pilot)))
```



```{.output}
(Intercept)       crmhl 
  0.3333333   9.0000000 
```



**The code:** fit the logistic model and turn its numbers into odds (intercept) and an odds ratio (slope).

**Answer:** OR = 9. But the chances are 25% and 75%: CRMHL students were 3 times as likely, not 9.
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

Two rules for reading this table:

- **Each OR compares students who are alike on the other predictors**, just as in multiple regression.
- **For a number predictor, the OR is the multiplier for each 1-point step.** Baseline stigma has OR = 0.74: every extra point of stigma multiplies the odds of seeking help by 0.74.

**Turning an OR into a percentage:** subtract 1, then multiply by 100. OR = 0.74 → (0.74 − 1) × 100 = −26%, so each extra point of stigma means about 26% **lower** odds.

::: {.box .worked}
**Problem.** A model gives OR = 1.90 for CRMHL and OR = 0.74 for stigma. Say what each means.

1. CRMHL: 1.90 is above 1, so CRMHL students have higher odds of seeking help. (1.90 − 1) × 100 = 90% higher odds than similar control students.
2. Stigma: 0.74 is below 1, so more stigma means lower odds. (0.74 − 1) × 100 = −26%: each extra point means 26% lower odds.

**Answer:** CRMHL raises the odds by about 90%; each point of stigma lowers them by about 26%.
:::

## Reading the coefficients, one step at a time



This is the same routine as Chapter 14's regression, with one extra step. It follows the order of a short online guide (Insufficient, 2025): odds, then log odds, then the coefficients.

**Step 1. Odds.** Odds are the chance something happens divided by the chance it doesn't: $p \div (1 - p)$. Jay (control school, stigma 3, family support 3.5) has a 24% chance of seeking help, so his odds are 0.24 ÷ 0.76 = **0.31**: about 1 yes for every 3.2 no.

**Step 2. Log odds.** The log odds are the natural log of the odds. Jay's are ln(0.31) = **−1.16**. R uses this scale because on it the model is a **straight line**, just like ordinary regression, and it can take any value, positive or negative. That's the outcome unit of every coefficient in `summary()`.

**Step 3. A number predictor: each 1-point increase adds the coefficient to the log odds.** The stigma coefficient is −0.30. Exactly as in Chapter 14, each 1-point increase in stigma **adds** −0.30, holding the other predictors constant. Then exponentiate to get something readable:

| Student (control, family support 3.5) | Stigma | Log odds | Odds | Chance |
|---|---|---|---|---|
| Maria | 2 | −0.86 | 0.42 | 30% |
| Jay | 3 | −1.16 | 0.31 | 24% |
| Sam | 4 | −1.46 | 0.23 | 19% |
| **What 1 point does** | | **add −0.30** | **× 0.74** | gets smaller each step |

- **Log odds:** add −0.30 every time, a straight line.
- **Odds:** $e^{−0.30}$ = 0.74, so each point **multiplies** the odds by 0.74. As a percentage: (0.74 − 1) × 100 = −26%, about 26% lower odds per point.
- **Chance:** 30% → 24% → 19%. The steps aren't equal (the S-curve flattens near 0), so compare real students instead of quoting "per point."

**Step 4. A group predictor: compare with the reference group.** `conditionCRMHL` = 0.64, compared with control (the reference). Being in a CRMHL school **adds** 0.64 to the log odds; $e^{0.64}$ = 1.90, so the odds are multiplied by 1.90 (90% higher). Ana (CRMHL, stigma 3) has a 37% chance; Leo (control, stigma 3) has 24%.

**Step 5. The sign tells the direction, the same as in regression.** Minus (stigma): less likely. Plus (CRMHL, family support): more likely. On the odds scale, minus becomes an OR below 1 and plus becomes an OR above 1.

::: {.box .meaning}
Summary for this model:

| Change | Log odds | Odds | Percent |
|---|---|---|---|
| +1 point stigma | Log odds: add −0.30 | Odds: × 0.74 | 26% lower odds |
| +1 point family support | Log odds: add 0.10 | Odds: × 1.10 | 10% higher odds |
| CRMHL instead of control | Log odds: add 0.64 | Odds: × 1.90 | 90% higher odds |
:::

::: {.box .analogy}
Think of the **earthquake (Richter) scale**. Going from 5 to 6 adds just 1 on the scale, but the shaking gets 10 times stronger. Log odds are the scale: each point of stigma **adds** −0.30. Odds are the shaking: each point **multiplies** them by 0.74. Same step, described two ways.

**Remember:** regression: 1 more unit adds the coefficient. Logistic: 1 more unit adds the coefficient to the log odds, which multiplies the odds by exp(coefficient).
:::

::: {.box .readmore}
Insufficient. (2025, May 13). *Interpreting logistic regressions coefficients and odds*. Medium. https://medium.com/@insufficient/interpreting-logistic-regressions-coefficients-and-odds-3119f5315d8b

A four-minute read that walks through odds, log odds and the coefficients in the same order as this section, using a "will someone click an ad?" example (an ad clicked 20% of the time has odds of 0.25, one click for every four non-clicks): a coefficient of 0.05 for age means about 5% higher odds per year.
:::

## Predicted probabilities

Chances are the easiest thing to communicate. Describe a realistic student and ask the model for their chance:

::: {.box .analogy}
Odds ratios are like a currency exchange rate; predicted chances are the actual price in your pocket. Readers understand "a typical CRMHL student has a 37% chance versus 24% in control" far more easily than "OR = 1.9."

**Remember:** report predicted chances for realistic students alongside odds ratios.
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
- `predict(..., type = "response")` returns chances (0 to 1). Without `type = "response"` you'd get log-odds.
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
  labs(x = "Stigma before the program", y = "Chance of seeking help") + theme(legend.position = "bottom")
```



![Predicted chance of seeking help across baseline stigma, by condition (family support held at 3.5). The CRMHL curve sits higher everywhere, and both curves go down as stigma goes up.](figures/ch16-probplot-1.png)



::: {.box .code}
Here's what each part does:

- `expand.grid()` makes every combination of condition and baseline stigma from 1 to 4.75, with family support fixed at 3.5.
- `predict(..., type = "response")` gives each row's predicted chance.
- The plot draws one curve per condition.
:::

::: {.box .worked}
**Problem.** Ask the model for two CRMHL students with family support 3.5: one with stigma 2 and one with stigma 4.



```{.r}
two <- data.frame(condition = "CRMHL", stigma_pre = c(2, 4), family_support = 3.5)
round(predict(fit, newdata = two, type = "response"), 2)
```



```{.output}
   1    2 
0.45 0.31 
```



**The code:** describe the two students, then `predict(..., type = "response")` gives each one's chance.

**Answer:** about 45% versus 31%. Same program, but the student with more stigma is less likely to seek help.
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

**What to look at:** in the `Estimate` column, look only at the **sign**. Plus means "more likely," minus means "less likely." Ignore the size; it's in log-odds. The odds ratios below are what you interpret.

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

<details class="deeper"><summary>Reading each coefficient step by step (Sperandei, 2014)</summary>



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

</details>

### What the numbers mean in plain words



Here's everything from the output in plain English.

::: {.box .analogy}
Think of an odds ratio as a **multiplier on a price**, like a sale sign that says "× 0.74." It doesn't take a fixed amount off; it multiplies whatever the price was. Apply it twice and you multiply twice (0.74 × 0.74), not subtract twice. And to undo a "× 0.74," you don't add 26% back; you divide by 0.74.

**Remember:** an odds ratio multiplies the odds. OR > 1 makes them bigger, OR < 1 makes them smaller, OR = 1 changes nothing.
:::

::: {.box .meaning}
Here's each number you need, in plain English:

| Number | Plain-English meaning |
|---|---|
| CRMHL OR = 1.90 | Above 1, so CRMHL students were **more** likely to seek help. Their odds were 1.90 times as high (90% higher) as control students with the same stigma and family support. |
| Stigma OR = 0.74 | Below 1, so more stigma means **less** likely. Each extra point of stigma multiplies the odds by 0.74: 26% lower odds. |
| Predicted chances | For a typical student, 24% in control schools versus 37% in CRMHL schools. |
| In one sentence | "Students in CRMHL schools were more likely to seek help (37% vs 24%), and students with more stigma were less likely to." |
:::

**How to turn an OR into a percentage.** Subtract 1 and multiply by 100:

- OR = 1.90 → (1.90 − 1) × 100 = 90% higher odds.
- OR = 0.74 → (0.74 − 1) × 100 = −26%, i.e. 26% lower odds.

::: {.box .mistake}
The two traps in logistic output:

1. **Odds aren't chances.** "90% higher odds" does **not** mean "90% more likely." The predicted chances (24% vs 37%) show how much more likely.
2. **Percent vs percentage points.** Going from 24% to 37% is a 13-**percentage-point** increase. Say "percentage points" when you subtract two chances.
:::

<details class="deeper"><summary>Going further with odds ratios</summary>

- **Flip it:** for a 1-point **decrease** in stigma, divide instead of multiplying: 1 ÷ 0.74 = 1.35, so the odds are 35% **higher** (not 26%).
- **Scale it:** for a 2-point increase, multiply twice: 0.74 × 0.74 = 0.55, so the odds are 45% lower (not 2 × 26%).
- **Raising stigma from 2 to 3** for a control student lowers the predicted chance from 30% to 24%.
- **Odds ratios aren't symmetric:** an OR of 0.50 (halving) is as strong as 2.00 (doubling).

</details>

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
- **Odds** compare yeses with nos (1 yes for every 3 no = 0.33). R works in log-odds behind the scenes; `exp()` turns its numbers into **odds ratios**.
- OR > 1 means more likely, OR < 1 less likely, OR = 1 no difference. An OR is **not** "times as likely."
- Report **predicted chances** for realistic students: they're what people understand. Compare models with **likelihood-ratio tests**.
- To **classify**, pick a **threshold** and build a **confusion matrix**.
- **Recall** = TP/(TP+FN), **precision** = TP/(TP+FP), **specificity** = TN/(TN+FP). Accuracy misleads when outcomes are unbalanced.
- Lowering the threshold trades precision for recall. The **ROC curve** and **AUC** summarize all thresholds.
- Evaluate on new data, and check that the model works fairly across groups.
