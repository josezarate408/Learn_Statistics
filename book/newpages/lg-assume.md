## Page: Assumptions and things that can go wrong

:::: {.qpage}
::: {.qstep}
**Assumptions** of logistic regression:

- **Linearity of the logit:** each number predictor relates to the **log odds** in a straight line. (The **logit** is another name for the log odds; Page 3 explains it. The model draws a straight line on that scale, so the predictor's effect must be steady there.)
- **Independence of errors:** each case is independent (students in schools bend this; Chapter 27).
- **No multicollinearity:** predictors aren't near-copies.
- **Not needed:** normal residuals or equal spread.
:::

::: {.qstep}
**Testing for multicollinearity:**

```{r n23_vif}
car::vif(fit)
```

- **What this means:** all VIFs near 1: no overlap problem.

**Testing for linearity of the logit (Box–Tidwell):** add each number predictor × its own log (an extra term that can only matter if the relationship curves); a significant term means the relationship bends.

```{r n23_bt}
db <- d; db$s_log <- db$stigma_pre * log(db$stigma_pre); db$f_log <- db$family_support * log(db$family_support)
round(coef(summary(glm(sought_help ~ condition + stigma_pre + family_support + s_log + f_log, family = binomial, data = db)))[5:6, ], 3)
```

- **What this means:** neither bend term is significant, so linearity of the logit holds. (Box–Tidwell needs positive values, and can miss small bends.)
:::

::: {.qstep}
**Incomplete information from the predictors.** If some combinations of predictor values have very few (or no) cases, for example no control students with very high family support who sought help, estimates for those combinations become unstable with huge standard errors. Check crosstabs of categorical predictors with the outcome before modeling.
:::

::: {.qstep}
**Complete separation.** If a predictor **perfectly** splits yes from no (say, every student who did X sought help and no one else did), the model can't find a finite coefficient: it keeps making the effect bigger forever, because "infinitely likely" fits the data best.

In this made-up example, `y` is a copy of `x`, so `x` predicts `y` perfectly:

```{r n23_sep, warning=FALSE}
x <- c(rep(0, 10), rep(1, 10)); y <- x      # y is perfectly predicted by x
round(coef(summary(glm(y ~ x, family = binomial))), 1)
```

- **What this means:** an absurd coefficient with an enormous SE. The fix: Firth's penalized logistic regression (the logistf package) or a simpler model.
:::
::::

<details class="check"><summary>A logistic model gives b = 45 with SE = 90,000. What's the likely problem?</summary><div>Complete (or quasi-complete) separation: the predictor perfectly splits the outcome.</div></details>

