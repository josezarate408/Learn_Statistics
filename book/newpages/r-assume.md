## Page: Testing the model's assumptions, and what to do if they fail

:::: {.qpage}
::: {.qstep}
**When do these checks happen?** In your own analysis: right after you fit the model and **before** you read `summary()` (Step 4 in the box at the start of this chapter). We cover them here, after the results pages, only because you now know what residuals and slopes are.

**Why check assumptions?** The p-values and confidence intervals from a regression are only trustworthy if certain conditions hold. Think of them as the safety checks before a flight: the plane might fly fine without them, but you want to know. (Chapter 10 covers assumptions in depth; here we check them for this model.)

**Independence of errors: the Durbin–Watson test.** The "errors" are the residuals (each student's miss). Are neighbouring residuals related (as when data are collected in order)?

```{r n06_dw}
car::durbinWatsonTest(fit2)
```

- **How to read it:** the statistic runs from 0 to 4; **2** means no correlation, and values below 1 or above 3 are a concern. Ours is `r f(car::durbinWatsonTest(fit2)$dw)`.
- **Watch out:** it only checks order effects. Students clustered in schools still break independence (Chapter 27).
:::

::: {.qstep}
**No multicollinearity.** Predictors shouldn't be near-copies of each other.

```{r n06_vif}
car::vif(fit2)
```

- **Think of it like…** two witnesses who always tell the same story. Hearing both adds little, and you can't tell which one you're really relying on. Overlapping predictors cause the same confusion for the model.
- **How to read it:** the **VIF** (variance inflation factor) shows how much a slope's uncertainty is inflated by overlap with the other predictors. Around 1 = no overlap; above about 10 (some say 5) deserves attention. **Tolerance** is 1 ÷ VIF (below about 0.2 is a concern).
- **What we found:** all near 1.
:::

::: {.qstep}
**Checking assumptions about the residuals**: linearity, equal spread (homoscedasticity) and normality. One command draws the four standard plots. In the code, `par(mfrow = c(2, 2))` arranges the next plots in a 2 × 2 grid, `plot(fit2)` draws the four checks, and `par(mfrow = c(1, 1))` puts the layout back to one plot at a time:

```{r n06_plots, fig.height=6}
par(mfrow = c(2, 2), mar = c(4, 4, 2.5, 1)); plot(fit2, id.n = 0); par(mfrow = c(1, 1))
```

- **Residuals vs Fitted:** a shapeless band = linear with equal spread; a curve = not linear; a **funnel** = unequal spread (heteroscedasticity).
- **Q-Q plot:** dots on the line = roughly normal residuals.
- **Scale-Location:** a flat line = equal spread.
- **Residuals vs Leverage:** points beyond the dashed Cook's distance lines are influential.
- **What we found:** all four look healthy. (Chapter 10 explains each assumption in depth.)
:::

::: {.qstep}
**What if I violate an assumption? Robust regression: bootstrapping.** Resample the students thousands of times, refit the model each time, and take the middle 95% of each slope (Chapter 26):

```{r n06_boot}
set.seed(1)
boots <- t(replicate(2000, coef(lm(help_intent ~ stigma_post + family_support + condition, data = d[sample(nrow(d), replace = TRUE), ]))))
round(apply(boots, 2, quantile, c(0.025, 0.975)), 2)
```

**Reading the code:** each of the 2,000 repeats draws a pretend sample of students (`sample(..., replace = TRUE)`), refits the same model and keeps its coefficients. `t()` flips the result so each column is one coefficient. `apply(boots, 2, quantile, c(0.025, 0.975))` finds the middle 95% of each column.

- **What this means:** the bootstrap intervals almost match `confint(fit2)`, so the usual results are trustworthy here. When assumptions fail, trust the bootstrap intervals instead.
:::
::::

<details class="check"><summary>The Residuals vs Fitted plot fans out from narrow on the left to wide on the right. Which assumption is broken?</summary><div>Equal spread of residuals (homoscedasticity): the spread grows with the predicted values.</div></details>

