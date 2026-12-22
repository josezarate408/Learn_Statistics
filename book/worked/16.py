W = {
"Why not ordinary regression?": r"""
**Problem.** A straight-line model for passing a course gives $\hat{p} = -0.2 + 0.15 \times \text{hours of tutoring}$. Predict for 0 and 10 hours. What's wrong?

1. 0 hours: $-0.2 + 0 = -0.2$, a negative probability.
2. 10 hours: $-0.2 + 1.5 = 1.3$, a probability above 1.

**Answer:** Both are impossible. Logistic regression bends the line into an S-curve that stays between 0 and 1.
""",
"Probability, odds and log-odds": r"""
**Problem.** Convert $p = 0.75$ to odds and log-odds; then convert log-odds = −1 back to a probability.

1. Odds $= 0.75/0.25 = 3$ ("3 to 1").
2. Log-odds $= \ln(3) = 1.10$.
3. Back from $L = -1$: $p = 1/(1 + e^{1}) = 1/(1 + 2.718) = 0.269$.

```{r}
qlogis(0.75)   # probability -> log-odds
plogis(-1)     # log-odds -> probability
```

**Answer:** Odds 3, log-odds 1.10; log-odds −1 is a probability of 0.27.
""",
"A first model": r"""
**Problem.** Pilot data: 1 of 4 control students and 3 of 4 CRMHL students sought help. Find the logistic regression coefficients by hand.

1. Control: $p = 0.25$, odds $= 0.25/0.75 = 1/3$, log-odds $= \ln(1/3) = -1.10$. That's the **intercept**.
2. CRMHL: $p = 0.75$, odds $= 3$, log-odds $= \ln 3 = 1.10$.
3. Slope = difference in log-odds $= 1.10 - (-1.10) = 2.20$.

```{r}
pilot <- data.frame(crmhl = rep(0:1, each = 4), sought = c(0, 0, 0, 1, 0, 1, 1, 1))
coef(glm(sought ~ crmhl, family = binomial, data = pilot))
```

**Answer:** Intercept −1.10, slope 2.20.
""",
"Odds ratios": r"""
**Problem.** Turn the slope 2.20 into an odds ratio and interpret it. Compare with the risk ratio.

1. OR $= e^{2.20} = 9$. Check: odds 3 ÷ odds 1/3 = 9.
2. Risk ratio $= 0.75/0.25 = 3$.

**Answer:** The odds of seeking help are 9 times higher in CRMHL, but the **probability** is 3 times higher. Say "9 times the odds," never "9 times as likely."
""",
"Several predictors": r"""
**Problem.** A model gives log-odds of seeking help $= -0.5 + 0.64 \times \text{CRMHL} - 0.30 \times \text{stigma}$. Interpret the stigma coefficient as an odds ratio.

1. OR $= e^{-0.30} = 0.74$.
2. Holding condition fixed, each extra point of stigma multiplies the odds by 0.74, a 26% drop.

**Answer:** OR = 0.74: more stigma, lower odds of seeking help.
""",
"Predicted probabilities": r"""
**Problem.** Using that model, predict the probability of seeking help for a CRMHL student and a control student, both with stigma 3.

1. CRMHL: $L = -0.5 + 0.64 - 0.90 = -0.76$, so $p = 1/(1 + e^{0.76}) = 0.32$.
2. Control: $L = -0.5 - 0.90 = -1.40$, so $p = 1/(1 + e^{1.40}) = 0.20$.

```{r}
plogis(c(CRMHL = -0.5 + 0.64 - 0.30 * 3, control = -0.5 - 0.30 * 3))
```

**Answer:** 32% vs 20%: a 12-point difference that anyone can understand.
""",
"Testing and comparing models": r"""
**Problem.** A model with condition only has deviance 691.4; adding two predictors drops it to 684.5. Is the bigger model better?

1. Likelihood-ratio statistic = drop in deviance $= 691.4 - 684.5 = 6.9$.
2. df = number of added predictors = 2.
3. p from the chi-square distribution:

```{r}
pchisq(6.9, df = 2, lower.tail = FALSE)
```

**Answer:** $\chi^2(2) = 6.9$, p = .032: the two extra predictors improve the model.
""",
"Assumptions": r"""
**Problem.** You have 200 students, of whom 25 sought help, and want 6 predictors. Is that enough by the 10-events-per-predictor rule?

1. Events = the rarer outcome = 25.
2. Needed: $10 \times 6 = 60$ events.
3. Allowed predictors with 25 events: $25/10 = 2.5$, so about 2.

**Answer:** Not enough: use 2–3 predictors, or collect more data. Too many predictors for the events gives unstable, exaggerated odds ratios.
""",
"From probabilities to decisions: classification": r"""
**Problem.** A model gives four students probabilities of 0.82, 0.45, 0.31 and 0.08 of **not** seeking help. Using a 0.40 threshold, whom does the school counselor reach out to?

1. Flag if $p \ge 0.40$: 0.82 ✓, 0.45 ✓, 0.31 ✗, 0.08 ✗.

**Answer:** The first two students. Changing the threshold changes who gets flagged, a decision about costs, not just statistics.
""",
"The confusion matrix": r"""
**Problem.** Eight students' predicted probabilities of seeking help and what they actually did: (0.9, yes), (0.8, yes), (0.7, no), (0.6, yes), (0.4, no), (0.3, yes), (0.2, no), (0.1, no). Build the confusion matrix with threshold 0.5.

1. Predicted yes ($p \ge 0.5$): 0.9, 0.8, 0.7, 0.6 → actual yes, yes, no, yes: **TP = 3, FP = 1**.
2. Predicted no: 0.4, 0.3, 0.2, 0.1 → actual no, yes, no, no: **FN = 1, TN = 3**.

| | Actually yes | Actually no |
|---|---|---|
| Predicted yes | 3 | 1 |
| Predicted no | 1 | 3 |

**Answer:** TP 3, FP 1, FN 1, TN 3.
""",
"Measures of performance": r"""
**Problem.** From TP 3, FP 1, FN 1, TN 3, compute accuracy, recall, precision and specificity.

1. Accuracy $= (3 + 3)/8 = 0.75$.
2. Recall $= 3/(3 + 1) = 0.75$.
3. Precision $= 3/(3 + 1) = 0.75$.
4. Specificity $= 3/(3 + 1) = 0.75$.

**Answer:** All 0.75 in this tidy example. In real data they usually differ, which is why you report several.
""",
"Moving the threshold": r"""
**Problem.** Lower the threshold to 0.25 for the same eight students. Recompute recall and precision.

1. Predicted yes now: 0.9, 0.8, 0.7, 0.6, 0.4, 0.3 → actual yes, yes, no, yes, no, yes: TP = 4, FP = 2.
2. Predicted no: 0.2, 0.1 → both no: TN = 2, FN = 0.
3. Recall $= 4/4 = 1.00$ (was 0.75). Precision $= 4/6 = 0.67$ (was 0.75).

**Answer:** Catching every help-seeker costs more false alarms: the recall–precision trade-off.
""",
"The ROC curve and AUC": r"""
**Problem.** Compute the AUC for the eight students: compare every help-seeker with every non-seeker.

1. Help-seekers' probabilities: 0.9, 0.8, 0.6, 0.3. Non-seekers': 0.7, 0.4, 0.2, 0.1.
2. Pairs: $4 \times 4 = 16$. Count pairs where the help-seeker's probability is higher: 0.9 beats all 4; 0.8 beats 4; 0.6 beats 3 (not 0.7); 0.3 beats 2. Total $= 13$.
3. AUC $= 13/16 = 0.81$.

**Answer:** AUC = 0.81: 81% of the time, the model ranks a random help-seeker above a random non-seeker.
""",
"Reporting": r"""
**Problem.** Write the results for the pilot study (OR = 9, 95% CI 0.37 to 221, p = .18, probabilities 25% vs 75%).

**Answer:** "In the pilot, 75% of CRMHL students and 25% of control students sought help (OR = 9.0), but with only eight students the estimate was very imprecise, 95% CI [0.37, 221], *p* = .18." A huge OR with a huge CI is a reason for a bigger study, not a headline.
""",
}
