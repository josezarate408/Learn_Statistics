## Page: Casewise diagnostics and effect size

:::: {.qpage}
::: {.qstep}
**Casewise diagnostics**, as in linear regression (Chapter 6): checks on individual students ("cases") who are badly predicted or who pull the model around. The code computes each measure for every student and summarizes it:

```{r n23_diag}
c(over2 = mean(abs(rstandard(fit)) > 2), max_cook = max(cooks.distance(fit)),
  mean_leverage = mean(hatvalues(fit)), max_leverage = max(hatvalues(fit)), max_dfbeta = max(abs(dfbeta(fit))))
```

- **Standardized residuals:** about 5% beyond ±2 is normal; here `r pc(mean(abs(rstandard(fit)) > 2))`.
- **Cook's distance:** above 1 is a concern; ours peaks at `r f(max(cooks.distance(fit)), 3)`.
- **Leverage:** values above 2–3 times the average (`r f(mean(hatvalues(fit)), 4)`) deserve a look.
- **DFBeta:** above 1 is a concern.
- **What this means:** no student is badly predicted in an unusual way or pulls the model around.
:::

::: {.qstep}
**Calculating the effect size.** The **odds ratio** is the usual effect size for each predictor (with its CI); for the whole model, report a pseudo-R² (Nagelkerke = `r f(r2s(fit)["NK"], 2)`) and, for classification, the AUC (next page).
:::
::::

<details class="check"><summary>What's the usual effect size for a single predictor in logistic regression?</summary><div>Its odds ratio, with a 95% confidence interval.</div></details>

