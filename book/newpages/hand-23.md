## Page: A worked example by hand: odds, odds ratios and predictions

```{r h23, include=FALSE}
sh <- survey[!is.na(survey$sought_help), ]
t23 <- table(sh$condition, sh$sought_help)
oc <- t23["control", "1"] / t23["control", "0"]; ok <- t23["CRMHL", "1"] / t23["CRMHL", "0"]
g23 <- glm(sought_help ~ condition, data = sh, family = binomial); b <- coef(g23)
```

:::: {.qpage}
::: {.qstep}
::: {.qstudy}
**Did CRMHL students seek help more often?**

```{r h23t}
sh <- survey |> filter(!is.na(sought_help))
table(sh$condition, sh$sought_help)        # rows: condition; columns: 0 = no, 1 = yes
```
:::

**Odds** = number of "yes" ÷ number of "no" (not ÷ the total, which would be a probability):

- Control: `r t23["control", "1"]` ÷ `r t23["control", "0"]` = **`r f(oc, 3)`** (about `r round(oc * 100)` students sought help for every 100 who didn't)
- CRMHL: `r t23["CRMHL", "1"]` ÷ `r t23["CRMHL", "0"]` = **`r f(ok, 3)`**

**Odds ratio** = CRMHL odds ÷ control odds = `r f(ok, 3)` ÷ `r f(oc, 3)` = **`r f(ok / oc, 2)`**: the odds of seeking help were about `r f(ok / oc, 1)` times higher in CRMHL.

**Log-odds:** logistic regression works with the natural log of the odds. log(`r f(oc, 3)`) = `r f(log(oc), 3)` is the intercept (control), and log(`r f(ok / oc, 2)`) = `r f(log(ok / oc), 3)` is the CRMHL coefficient. Compare with R:

```{r h23g}
coef(glm(sought_help ~ condition, data = sh, family = binomial))
```
:::

::: {.qstep}
**Going back to a probability.** For CRMHL, the predicted log-odds are b~0~ + b~1~ = `r f(b[1], 3)` + `r f(b[2], 3)` = `r f(sum(b), 3)`. Turn that into a probability:

$$p = \frac{e^{\text{log-odds}}}{1 + e^{\text{log-odds}}} = \frac{e^{`r f(sum(b), 3)`}}{1 + e^{`r f(sum(b), 3)`}} = `r f(plogis(sum(b)), 3)`$$

which is exactly `r t23["CRMHL", "1"]` ÷ `r sum(t23["CRMHL", ])`, the share of CRMHL students who sought help.
:::

::: {.qnote}
**Analogy:** odds, log-odds and probabilities are like Celsius, Fahrenheit and Kelvin: three scales for the same temperature. Logistic regression does its math in log-odds, and we convert back to whichever scale is easiest to explain.
:::
::::
