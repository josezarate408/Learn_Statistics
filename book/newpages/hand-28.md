## Page: A worked example by hand: what mean imputation does

```{r h28, include=FALSE}
y <- survey$mhl_post; nm <- sum(is.na(y)); n <- length(y)
yi <- ifelse(is.na(y), mean(y, na.rm = TRUE), y)
```

:::: {.qpage}
::: {.qstep}
**How much is missing?** End-of-year knowledge (`mhl_post`) is missing for `r nm` of `r n` students: `r nm` ÷ `r n` = **`r f(100 * nm / n, 1)`%**.

**Mean imputation** fills every gap with the average of the observed scores (`r f(mean(y, na.rm = TRUE), 2)`). It seems harmless, but compare:

| | Observed scores only | After mean imputation |
|---|---|---|
| n | `r n - nm` | `r n` |
| Mean | `r f(mean(y, na.rm = TRUE), 3)` | `r f(mean(yi), 3)` |
| SD | `r f(sd(y, na.rm = TRUE), 3)` | `r f(sd(yi), 3)` |

The mean doesn't change, but the **SD shrinks**: `r nm` students were given exactly the average, so they add nothing to the spread while the n goes up. Why? The SD's numerator (the sum of squared distances) stays the same, but it's divided by a bigger n − 1:

$$\hat{s}_{imputed} = \hat{s}_{observed} \times \sqrt{\frac{n_{obs} - 1}{n - 1}} = `r f(sd(y, na.rm = TRUE), 3)` \times \sqrt{\frac{`r n - nm - 1`}{`r n - 1`}} = `r f(sd(y, na.rm = TRUE) * sqrt((n - nm - 1) / (n - 1)), 3)`$$

A smaller SD gives smaller standard errors and p-values: the analysis looks more certain than it is. Mean imputation also weakens correlations with other variables. That's why **multiple imputation** is preferred: it fills gaps with plausible values plus random variation, several times over.

```{r h28r}
y <- survey$mhl_post
yi <- ifelse(is.na(y), mean(y, na.rm = TRUE), y)          # mean imputation
round(c(sd_observed = sd(y, na.rm = TRUE), sd_imputed = sd(yi)), 3)
```
:::

::: {.qnote}
**Analogy:** filling the blanks in a class photo with copies of the "average student" makes the class look much more alike than it really is.
:::
::::
