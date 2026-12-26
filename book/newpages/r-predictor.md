## Page: Assessing individual predictors, and the general procedure in R

:::: {.qpage}
::: {.qstep}
**Packages:** base R's `lm()` ("linear model") fits the model; **car** adds diagnostics (`vif()`, `durbinWatsonTest()`); **ggplot2** draws the plots.

**General procedure:**

1. **Look:** scatterplots of each predictor with the outcome.
2. **Fit:** `model <- lm(outcome ~ predictor, data = mydata)`.
3. **Check:** outliers, influential cases and assumptions, using the fitted model (Pages 12–13).
4. **Read:** `summary(model)` for the fit and the slopes; `confint(model)` for their intervals.
5. **Report.**

In your own analysis, check (step 3) before you read (step 4): if a check fails, the numbers in `summary()` may not be trustworthy. This chapter teaches *reading* first, because the checks only make sense once you know what a slope and a residual are.
:::

::: {.qstep}
`fit1` is the one-predictor model from earlier in this chapter: `lm(help_intent ~ stigma_post, data = …)`. The `~` (tilde) means "is predicted by": willingness is predicted by stigma. `summary()` prints everything about it:

```{r n06_sum}
summary(fit1)
```
:::

::: {.qstep}
**Interpreting a simple regression**, from the bottom of the output up. (Don't worry about every line; these three parts are the ones you'll use.)

- **Overall fit of the model:** F(1, `r fit1$df.residual`) = `r f(summary(fit1)$fstatistic[1], 1)`, p-value < .001. **What this means:** the line predicts willingness better than just guessing the mean for everyone.
- **R² = `r f(summary(fit1)$r.squared)`:** stigma explains about `r round(100 * summary(fit1)$r.squared)`% of the differences in willingness.
- **Model parameters:** the `Coefficients` table. The `(Intercept)` row is the predicted willingness for a student with stigma 0 (not very meaningful here, since stigma runs from 1 to 5). The `stigma_post` row. Its **Estimate** (`r f(co1[2])`) is the slope; its **t value** (`r f(coef(summary(fit1))[2, 3], 1)`) is the slope ÷ its standard error.
:::

::: {.qstep}
**Assessing an individual predictor** means asking: is its slope different from 0? The **t-test** does that, t = b ÷ SE(b).

- **Think of it like…** asking whether the taxi really charges per mile, or whether the "$2 per mile" was just random variation in a few fares. SE(b), the **standard error**, is how much the slope would wobble from sample to sample; t compares the slope with that wobble.
- **What this means:** a slope of 0 means "no relationship." With t = `r f(coef(summary(fit1))[2, 3], 1)` and p-value < .001, stigma's slope is clearly not 0.
- **The confidence interval** gives the believable range for the true slope:

```{r n06_ci}
confint(fit1)
```

- **Why it helps:** each extra point of stigma lowers predicted willingness by somewhere between `r f(abs(confint(fit1)[2, 2]))` and `r f(abs(confint(fit1)[2, 1]))` points.
:::
::::

<details class="check"><summary>A predictor's slope has a 95% confidence interval from −0.10 to 0.40. Is the predictor significant?</summary><div>No: the interval includes 0, so a slope of zero (no relationship) is believable.</div></details>

