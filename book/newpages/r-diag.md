## Page: How accurate is my model? Outliers and influential cases

:::: {.qpage}
::: {.qstep}
A model can fit well overall and still be dragged around by a few students. Two different problems:

- **Outliers:** students the model predicts badly (big residuals).
- **Influential cases:** students who **change** the model a lot. Remove them and the line moves.
- **Think of it like…** a see-saw. A student far out on the end (an unusual predictor value) has more power to tip the line than a student near the middle, just as a child at the end of a see-saw has more pull than one near the pivot.
:::

::: {.qstep}
**Outliers: standardized residuals.** Each residual divided by its standard error, so it's in z-score units.

```{r n06_sr}
sr <- rstandard(fit2)
c(n = length(sr), over2 = sum(abs(sr) > 2), over2.5 = sum(abs(sr) > 2.5), over3 = sum(abs(sr) > 3))
```

**Reading the code:** `rstandard()` gives each student's standardized residual; `sum(abs(sr) > 2)` counts how many are more than 2 away from 0 in either direction (`abs()` drops the minus signs).

- **The rules of thumb:** in a normal sample, about 5% of cases exceed ±2, about 1% exceed ±2.5, and almost none exceed ±3.
- **What we found:** `r pc(mean(abs(rstandard(fit2)) > 2), 1)` beyond ±2, `r pc(mean(abs(rstandard(fit2)) > 2.5), 1)` beyond ±2.5 and `r sum(abs(rstandard(fit2)) > 3)` beyond ±3. **What this means:** right in line with what chance produces.
:::

::: {.qstep}
**Influential cases:** three ways to measure how much one student moves the model.

```{r n06_infl}
c(max_cook = max(cooks.distance(fit2)), mean_leverage = mean(hatvalues(fit2)), max_leverage = max(hatvalues(fit2)))
```

**Reading the code:** `cooks.distance()` and `hatvalues()` compute the measures below for every student; `max()` and `mean()` summarize them.

- **Cook's distance:** how much **all** predictions change without this student. Above **1** is a concern. Ours peaks at `r f(max(cooks.distance(fit2)), 3)`.
- **Leverage (hat values):** how unusual a student's **predictor** values are. Average leverage is (predictors + 1) ÷ n = `r f(mean(hatvalues(fit2)), 4)`; values above 2–3 times that deserve a look.
- **DFBeta:** how much each **slope** changes without this student (`dfbeta(fit2)`).
- **What this means:** nobody is pulling the model around.
:::
::::

<details class="check"><summary>A student has a large residual but tiny Cook's distance. Outlier, influential case, both or neither?</summary><div>An outlier (badly predicted) but not influential (removing them wouldn't change the model much).</div></details>

