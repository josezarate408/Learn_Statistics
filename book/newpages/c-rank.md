## Page: Spearman's correlation and Kendall's tau

:::: {.qpage}
::: {.qstep}
**Why another correlation?** Pearson's r works on the actual scores, so one extreme score, or a very lopsided (skewed) variable, can pull it around. Rank-based correlations solve that.

**Spearman's correlation** (*r*~s~, "rho") replaces each value with its **rank** (1st, 2nd, 3rd…) and then computes Pearson's *r* on the ranks.

**A tiny example:** scores of 2, 5, 9 and 100 become ranks 1, 2, 3 and 4. The 100 is simply "4th": it no longer counts as 90 points bigger than the next score.

**Think of it like…** a race result. Ranks record who finished 1st, 2nd and 3rd, not by how many seconds. A runner who finishes an hour behind is still just "last."

In the code, `method = "spearman"` switches to Spearman, and `exact = FALSE` tells R to use a quick approximation for the p-value, which is needed when several students share the same score (ties):

```{r n05_sp}
cor.test(cd$stigma_post, cd$help_intent, method = "spearman", exact = FALSE)
```

- **What this means:** *r*~s~ = `r f(cor(cd$stigma_post, cd$help_intent, method = "spearman"))`, very close to Pearson's `r f(cor(cd$stigma_post, cd$help_intent))`.
- **Why it helps:** ranks ignore exact distances, so outliers and skew can't pull it around, and it catches any steady up-or-down pattern, not just straight lines. When Pearson and Spearman agree, as here, a curve or outlier isn't distorting things.
:::

::: {.qstep}
**Kendall's tau** (τ, the Greek letter "tau") also uses ranks, but counts pairs of students: does the student with more stigma also have less willingness? It's the share of pairs that agree minus the share that disagree.

```{r n05_kt}
cor(cd$stigma_post, cd$help_intent, method = "kendall")
```

- **What this means:** τ = `r f(cor(cd$stigma_post, cd$help_intent, method = "kendall"))`. Kendall's values are naturally smaller than Pearson's or Spearman's, so don't compare them directly.
- **When to use it:** small samples with many tied scores (like rating scales). Run it with `cor.test(..., method = "kendall")`.
:::

::: {.qnote}
**Which one?** Roughly normal numbers, straight-line pattern → **Pearson**. Skewed data, outliers or ranks → **Spearman**. Small samples with lots of ties → **Kendall**.
:::
::::

<details class="check"><summary>One student has 20 counselor visits, far above everyone else. Which correlation is least affected by that student?</summary><div>A rank correlation (Spearman or Kendall): the student is simply ranked first, however extreme the value.</div></details>

