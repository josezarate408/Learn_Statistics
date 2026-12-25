## Page: The research example: is the data suitable?

:::: {.qpage}
::: {.qstep}
**Sample size.** Common guides: at least 10 people per item, or 300+ people overall; with strong loadings, fewer can work. We have 600 people for 12 items: comfortable.
:::

::: {.qstep}
**Before running a factor analysis, check the data are suitable**, like checking the ingredients before baking.

**Correlations between variables.** Items must correlate enough to share factors, but not so much that they're duplicates.

```{r n22_kmo}
KMO(att)$MSA                                   # overall sampling adequacy
cortest.bartlett(cor(att), n = nrow(att))$p.value
```

**Reading the code:** `KMO(att)$MSA` gives the overall KMO value; `cortest.bartlett()` runs Bartlett's test on the correlation matrix and we keep just its p-value.

- **KMO** (Kaiser–Meyer–Olkin, a "measure of sampling adequacy" from 0 to 1): `r f(KMO(att)$MSA)`. Values above about .6 are acceptable, above .8 good. **What this means:** the items share enough to be factored.
- **Bartlett's test:** p-value < .001. **What this means:** the items aren't all unrelated. (It's almost always significant in big samples, so it's a minimal check.)
- Also check for items correlating above about .9 with another (near-duplicates).
:::

::: {.qstep}
**The distribution of data.** Look at each item's histogram (Chapter 10). With 5-point items that are roughly symmetric, maximum likelihood is fine; with very skewed items, use principal axis factoring or a polychoric correlation matrix (a type of correlation designed for rating-scale answers) (`fa(..., cor = "poly")`).
:::
::::

<details class="check"><summary>KMO = .45. What should you conclude?</summary><div>The items don't share enough variance for factor analysis to be useful; reconsider the item set.</div></details>

