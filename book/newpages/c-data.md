## Page: Data entry and the general procedure in R

:::: {.qpage}
::: {.qstep}
**Data entry.** For a correlation, each **row is one person** and each **variable is a column**, so the two scores you're correlating sit side by side:

| student_id | stigma_post | help_intent |
|---|---|---|
| ID001 | 2.75 | 4 |
| ID002 | 3.25 | 5 |
| … | … | … |
:::

::: {.qstep}
**Packages for correlation in R** (a package is an add-on toolkit; load one with `library(name)`, or use one function from it with `name::function()`):

- base R: `cor()` and `cor.test()`;
- **psych**: `corr.test()` for whole tables of correlations with p-values, plus `r.test()` and `biserial()`;
- **ggplot2**: scatterplots.
:::

::: {.qstep}
**The general procedure:**

1. **Look:** draw a scatterplot (straight line? outliers?).
2. **Pick the coefficient:** Pearson for roughly normal numbers; Spearman or Kendall for ranks, skew or outliers.
3. **Run it:** `cor.test(x, y)` for one pair, `psych::corr.test(data)` for many.
4. **Report** *r*, its confidence interval and p-value, and *r*² (end of chapter).
:::

::: {.qstep}
`cor()` on several columns gives a **correlation matrix**: every pair at once.

```{r n05_mat}
round(cor(cd[, c("stigma_post", "help_intent", "mhl_post", "family_support")]), 2)
```

**Reading the code:** `cd[, c(...)]` picks four columns from our data (`mhl_post` is mental health literacy after the program; `family_support` is how supported students feel at home). `cor()` correlates every pair, and `round(..., 2)` rounds to two decimals so the table is readable.

- **What this means:** each cell is the correlation between its row and column. For example, find the `stigma_post` row and the `help_intent` column to read the correlation between them. The diagonal is 1 (each variable with itself), and the table is a mirror image across it.
- **Why it helps:** you see every relationship at once. `psych::corr.test()` adds a p-value for each.
:::

::: {.qnote}
**Missing values:** `cor()` returns NA if any value is missing. Add `use = "complete.obs"` (only students with every score) or `use = "pairwise.complete.obs"` (each pair uses everyone who answered both).
:::
::::

<details class="check"><summary>In a correlation matrix, what do the 1s on the diagonal mean?</summary><div>Each variable correlated with itself, which is always exactly 1.</div></details>

