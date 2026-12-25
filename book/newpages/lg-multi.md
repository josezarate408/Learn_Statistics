## Page: Predicting several categories: multinomial logistic regression

:::: {.qpage}
```{r n23_mdata, include=FALSE}
dm <- na.omit(survey[, c("help_intent", "condition", "stigma_pre")])
dm$will3 <- cut(dm$help_intent, c(0, 3, 5, 7), labels = c("low", "medium", "high"))
```

::: {.qstep}
**So far the outcome had two answers** (sought help: yes or no). When the outcome has **three or more unordered categories**, **multinomial** logistic regression compares each category with a **reference** category. Example: willingness grouped as low (1–3), medium (4–5) or high (6–7), with "low" as the reference:

**Reading the code:** `cut()` (hidden, above) sorts each student's willingness into low, medium or high. `table()` counts each category. `nnet::multinom()` fits the model (`trace = FALSE` hides the fitting messages). `exp(coef(mn))` gives odds ratios; dividing each coefficient by its standard error gives z values (beyond about ±2 = significant).

```{r n23_multi}
table(dm$will3)
mn <- nnet::multinom(will3 ~ condition + stigma_pre, data = dm, trace = FALSE)
round(exp(coef(mn)), 2)                       # odds ratios
round(summary(mn)$coefficients / summary(mn)$standard.errors, 2)   # z values
```
:::

::: {.qstep}
**Interpreting the output:** each row compares one category with "low."

- **Medium vs low:** CRMHL students had `r f(exp(coef(mn))["medium", "conditionCRMHL"])` times the odds of being "medium" rather than "low."
- **High vs low:** CRMHL students had `r f(exp(coef(mn))["high", "conditionCRMHL"])` times the odds of being "high" rather than "low"; each point of stigma multiplied those odds by `r f(exp(coef(mn))["high", "stigma_pre"])`.
- **What this means:** the program shifted students upward, and stigma held them back, most strongly at the high end.
- **Watch out:** since these categories are **ordered**, an **ordinal** logistic regression (`MASS::polr()`) would be simpler; multinomial is for unordered categories (like which kind of help a student chose).
:::
::::

<details class="check"><summary>A multinomial model has 4 outcome categories. How many sets of coefficients does it estimate?</summary><div>3: one for each category compared with the reference category.</div></details>

