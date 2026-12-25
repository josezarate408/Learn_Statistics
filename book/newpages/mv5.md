## Page: Following up MANOVA with discriminant analysis

:::: {.qpage}
::: {.qstep}
**Discriminant analysis** ("discriminate" = tell apart) flips the question: which **weighted combination** of the outcomes best separates the groups? Each combination is a **discriminant function**.

**Think of it like…** a recipe for a single "separation score": take this much stigma, minus that much knowledge, plus a pinch of willingness. The recipe is chosen to push the groups' scores as far apart as possible.

**Reading the code:** `MASS::lda()` runs linear discriminant analysis, predicting group from the three outcomes. `da$scaling` shows each function's recipe (the weight on each outcome). `da$svd^2 / sum(da$svd^2)` is the share of the total separation each function provides.

```{r n21_lda}
da <- MASS::lda(grp ~ stigma_post + mhl_post + help_intent, data = md)
round(da$scaling, 3)                  # weights for each function
round(da$svd^2 / sum(da$svd^2), 3)    # share of separation per function
```
:::

::: {.qstep}
- **What this means:** the first function does almost all the work (`r pc(da$svd[1]^2 / sum(da$svd^2), 0)` of the separation). Its biggest weights are on **stigma** (positive) and **knowledge** (negative): it's essentially a "high stigma, low knowledge" dimension, with control groups at the high end.
- **Why it helps:** instead of three separate results, you learn that the groups differ mainly along **one combined dimension**.

```{r n21_ldplot, echo=FALSE, fig.height=4.4}
ldp <- data.frame(LD1 = predict(da)$x[, 1], grp = md$grp)
ggplot(ldp, aes(LD1, fill = grp)) + geom_density(alpha = 0.4) + labs(x = "Discriminant score (high = more stigma)", y = NULL, fill = NULL) +
  scale_fill_manual(values = c(grey, "#5d6873", blue, orange)) + theme(legend.position = "bottom") + guides(fill = guide_legend(ncol = 1)) + theme(axis.text.y = element_blank())
```
:::

::: {.qstep}
**Robust MANOVA.** If assumptions are badly broken, Pillai's trace is the safest standard statistic; robust alternatives include rank-based and bootstrap MANOVA (for example in the WRS2 or MANOVA.RM packages).

**Univariate ANOVA or discriminant analysis?** Use univariate ANOVAs when each outcome matters on its own; use discriminant analysis when the question is about the **combination**.
:::

::: {.qstep}
**Reporting MANOVA and discriminant analysis:**

> A one-way MANOVA showed that the four groups differed on stigma, knowledge and willingness taken together, Pillai's *V* = `r nz(summary(mv, test = "Pillai")$stats[1, 2], 2)`, *F*(`r summary(mv)$stats[1, 4]`, `r summary(mv)$stats[1, 5]`) = `r f(summary(mv)$stats[1, 3])`, *p* < .001. A follow-up discriminant analysis revealed one meaningful function, accounting for `r pc(da$svd[1]^2 / sum(da$svd^2), 0)` of the between-group variance, which was defined mainly by higher stigma and lower knowledge and separated control from CRMHL students.
:::
::::

<details class="check"><summary>A discriminant function has large weights on stigma (+) and knowledge (−). How would you describe a group with high scores on it?</summary><div>A group with relatively high stigma and low knowledge.</div></details>

