## Page: Semi-partial (part) correlations

:::: {.qpage}
::: {.qstep}
**A close cousin.** The partial correlation removed stigma from **both** variables. A **semi-partial (part) correlation** removes stigma from family support **only**, then correlates that leftover with **all** of willingness:

```{r n07_semi}
cor(fs_left, pd$help_intent)
```

- **Think of it like…** asking what one ingredient adds to a soup that already has everything else in it. You judge the whole soup (all of willingness), but count only the flavor that ingredient brings on its own.
- **What this means:** *sr* = `r f(cor(fs_left, pd$help_intent))`. Squared, it's the share of **all** the differences in willingness that family support explains **on its own**: `r f(cor(fs_left, pd$help_intent)^2, 3)`, under 1%.
:::

::: {.qstep}
**Partial vs semi-partial:**

| | Removes Z from | Answers |
|---|---|---|
| Partial | both X and Y | "Among students alike on Z, do X and Y go together?" |
| Semi-partial | X only | "How much of **all** of Y does X explain uniquely?" |

- **Why it matters:** the semi-partial is always the same size or smaller than the partial, and it's the one used in regression (Chapter 6).
:::

::: {.qstep}
**The link to regression.** Fit willingness from stigma, then add family support. The rise in R² equals the squared semi-partial correlation:

```{r n07_reg}
r2_1 <- summary(lm(help_intent ~ stigma_post, data = pd))$r.squared
r2_2 <- summary(lm(help_intent ~ stigma_post + family_support, data = pd))$r.squared
c(R2_change = r2_2 - r2_1, sr_squared = cor(fs_left, pd$help_intent)^2)
```

- **What this means:** both are `r f(r2_2 - r2_1, 4)`. Adding family support explains almost nothing beyond stigma.
- **Why it helps:** it shows that "unique contribution" in regression **is** a semi-partial correlation.
:::
::::

<details class="check"><summary>Which is used to describe a predictor's unique share of the outcome in regression: partial or semi-partial?</summary><div>The semi-partial (part) correlation: its square is the rise in R² when that predictor is added last.</div></details>

