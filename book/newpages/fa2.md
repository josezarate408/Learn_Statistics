## Page: Factor analysis vs PCA, extraction and rotation

:::: {.qpage}
::: {.qstep}
**Factor analysis vs principal components analysis (PCA).**

- **Factor analysis** assumes hidden factors **cause** the items, and separates shared spread from each item's unique spread. Use it to understand constructs.
- **PCA** simply repackages **all** the spread into a few components, with no model of hidden causes. Use it to reduce data.
- **Theory behind PCA:** it finds the combination of items with the most variance (the first component), then the next combination uncorrelated with it, and so on. The variance of each component is its **eigenvalue**: how much of the items' shared story that one component tells. An eigenvalue of 3 means the factor carries as much information as 3 items' worth.
- In practice they often give similar answers; for questionnaires, factor analysis is the usual choice.
:::

::: {.qstep}
**Factor extraction: eigenvalues and the scree plot.** How many factors to keep? ("Extraction" just means pulling the factors out of the correlations.)

**Reading the code:** `cor(att)` correlates all 12 items; `eigen(...)$values` gets the eigenvalues, one per possible factor; the rest plots them in order, with a dashed line at 1.

```{r n22_scree, fig.height=2.8}
ev <- eigen(cor(att))$values
ggplot(data.frame(k = 1:12, ev = ev), aes(k, ev)) + geom_line(colour = blue) + geom_point(size = 2.5, colour = blue) +
  geom_hline(yintercept = 1, linetype = 2, colour = grey) + scale_x_continuous(breaks = 1:12) + labs(x = "Factor", y = "Eigenvalue")
```

- **Kaiser's rule:** keep factors with eigenvalues above 1 (here 3). Simple, but often keeps too many.
- **The scree plot** ("scree" is the rubble at the bottom of a cliff): keep the factors before the curve flattens (the "elbow", after factor 3).
- **Parallel analysis** (best practice): keep factors whose eigenvalues beat those from random data. `fa.parallel(att, fa = "fa")` suggests `r set.seed(1); suppressMessages(fa.parallel(att, fm = "ml", fa = "fa", plot = FALSE))$nfact` factors.
:::

::: {.qstep}
**Improving interpretation: factor rotation.** Unrotated factors are hard to read because most items load on the first one. Rotation turns the axes so each item loads strongly on **one** factor.

**Think of it like…** turning a photo until the people in it line up neatly in rows. Nothing about the people changes; you're just looking from a better angle, so it's easy to see who belongs with whom.

- **Orthogonal rotation** (varimax): keeps factors uncorrelated.
- **Oblique rotation** (oblimin, promax): lets factors **correlate**. In psychology, constructs like stigma and openness usually do correlate, so oblique is usually more realistic.
:::
::::

<details class="check"><summary>Why does parallel analysis compare your eigenvalues with eigenvalues from random data?</summary><div>To keep only factors that explain more than random noise would; eigenvalues above 1 can appear by chance.</div></details>

