## Page: A worked example by hand: adjusted means

```{r h14, include=FALSE}
d14 <- survey[!is.na(survey$stigma_post) & !is.na(survey$stigma_pre), ]
my <- tapply(d14$stigma_post, d14$condition, mean); mx <- tapply(d14$stigma_pre, d14$condition, mean); gx <- mean(d14$stigma_pre)
bw <- coef(lm(stigma_post ~ condition + stigma_pre, data = d14))["stigma_pre"]
adj <- my - bw * (mx - gx)
```

:::: {.qpage}
::: {.qstep}
ANCOVA compares groups **as if** they had started at the same level of the covariate. The key numbers are the **adjusted means**. Here's how they're found, using end-of-year stigma (outcome) and start-of-year stigma (covariate):

| | Control | CRMHL |
|---|---|---|
| Mean stigma at the start (covariate, X̄) | `r f(mx[1], 3)` | `r f(mx[2], 3)` |
| Mean stigma at the end (outcome, Ȳ) | `r f(my[1], 3)` | `r f(my[2], 3)` |

The grand mean of the covariate (all `r nrow(d14)` students) is `r f(gx, 3)`.

**Step 1: the common slope.** Within each group, how much does end-of-year stigma rise for each 1 point of starting stigma? ANCOVA pools the two groups into one **within-groups slope**, b~w~ = **`r f(bw, 3)`** (the stigma_pre coefficient in `lm(stigma_post ~ condition + stigma_pre)`).

**Step 2: adjust each group's mean** to where it would be if the group had started at the grand mean:

$$\bar{Y}_{adj} = \bar{Y} - b_w(\bar{X}_{group} - \bar{X}_{grand})$$

- Control: `r f(my[1], 3)` − `r f(bw, 3)` × (`r f(mx[1], 3)` − `r f(gx, 3)`) = **`r f(adj[1], 3)`**
- CRMHL: `r f(my[2], 3)` − `r f(bw, 3)` × (`r f(mx[2], 3)` − `r f(gx, 3)`) = **`r f(adj[2], 3)`**

The control group started a little `r ifelse(mx[1] > mx[2], "higher", "lower")`, so its mean is adjusted `r ifelse(mx[1] > gx, "down", "up")`, and CRMHL's is adjusted `r ifelse(mx[2] > gx, "down", "up")`. The adjusted difference is `r f(adj[2] - adj[1], 3)`, compared with a raw difference of `r f(my[2] - my[1], 3)`.

```{r h14r}
fit14 <- lm(stigma_post ~ condition + stigma_pre, data = survey)
emmeans::emmeans(fit14, ~ condition)       # R's adjusted means
```
:::

::: {.qnote}
**Analogy:** a golf handicap. Players who start out stronger get their scores adjusted, so you can compare how well each played relative to where they started.
:::
::::
