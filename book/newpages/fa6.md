## Page: Reliability analysis

:::: {.qpage}
::: {.qstep}
**Measures of reliability.** A reliable scale gives consistent results.

**Think of it like…** a bathroom scale. A reliable one shows nearly the same weight if you step on it three times in a row. A questionnaire subscale is reliable when its items "agree" with each other, giving a consistent reading of the same idea. For questionnaires, the usual measure is **internal consistency**: do the items of a subscale agree with each other?

- **Split-half reliability:** split the items in two and correlate the halves; but it depends on how you split.
- **Cronbach's α:** in effect the average of all possible split-halves. From 0 to 1; about .70 or above is usually acceptable.
- **McDonald's ω (omega):** a modern alternative that doesn't assume all items are equally good indicators.
:::

::: {.qstep}
**Reliability analysis using R** for the Openness subscale. `alpha()` from the psych package computes Cronbach's α; `$total$raw_alpha` pulls out just the α value. First **without** reversing `open4` (`check.keys = FALSE` stops R from fixing it automatically):

```{r n22_alpha_bad, warning=FALSE}
alpha(att[, c("open1", "open2", "open3", "open4")], check.keys = FALSE)$total$raw_alpha
```

Now telling R that `open4` is reverse-keyed (`keys = "open4"` flips its scores, so 5 becomes 1, 4 becomes 2, and so on):

```{r n22_alpha_good}
op <- alpha(att[, c("open1", "open2", "open3", "open4")], keys = "open4")
op$total$raw_alpha
```

- **What this means:** α jumps from `r f(alpha(att[, 5:8], check.keys = FALSE, warnings = FALSE)$total$raw_alpha)` to `r f(op$total$raw_alpha)`. Forgetting to reverse items is the most common reliability mistake.
:::

::: {.qstep}
**Interpreting the output.** `alpha()` also shows, for each item, what α would be **if the item were dropped** and how well the item correlates with the rest:

```{r n22_drop}
round(data.frame(alpha_if_dropped = op$alpha.drop$raw_alpha, r.drop = op$item.stats$r.drop, row.names = rownames(op$alpha.drop)), 2)
```

- **What this means:** dropping any single item would lower α (only barely for `open4`, the weakest item), and every item correlates reasonably with the rest (r.drop), so all four earn their place.
:::

::: {.qstep}
**Interpreting Cronbach's α: cautionary tales.**

- α **rises with more items**, even mediocre ones, so long scales look reliable easily.
- A high α does **not** prove the items measure **one** thing; check that with factor analysis.
- α above about .90 can mean redundant, near-duplicate items.
- Compute α **separately for each subscale**, never for a whole multi-factor questionnaire.
:::

::: {.qstep}
**Reporting reliability analysis:**

> Internal consistency was acceptable for each subscale: Stigma, α = `r nz(alpha(att[, 1:4])$total$raw_alpha, 2)`; Openness to help (with the reverse-worded item reversed), α = `r nz(op$total$raw_alpha, 2)`; Peer support, α = `r nz(alpha(att[, 9:12])$total$raw_alpha, 2)`.
:::
::::

<details class="check"><summary>A 40-item questionnaire covering four different topics has α = .93. Does that show the items measure one thing?</summary><div>No. Alpha rises with the number of items and doesn't test whether items measure a single construct; compute it per subscale and use factor analysis for structure.</div></details>

