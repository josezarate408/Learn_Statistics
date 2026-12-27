## Page: A worked example by hand: Cronbach's alpha

```{r h22, include=FALSE}
it <- survey |> select(stig1, stig2, stig3, stig4) |> drop_na()
vi <- sapply(it, var); vt <- var(rowSums(it)); k <- 4; al <- k / (k - 1) * (1 - sum(vi) / vt)
```

:::: {.qpage}
::: {.qstep}
The four stigma items (`stig1` to `stig4`, each 1 to 5) are added up to make the stigma score. Are they consistent with each other? **Cronbach's alpha** answers that:

$$\alpha = \frac{k}{k - 1}\left(1 - \frac{\sum s^2_{item}}{s^2_{total}}\right)$$

where k is the number of items, Σs²~item~ is the sum of the items' variances, and s²~total~ is the variance of the total score.

For our `r nrow(it)` students:

- Item variances: `r paste(f(vi, 3), collapse = ", ")`; their sum = **`r f(sum(vi), 3)`**
- Variance of the total (sum of the 4 items) = **`r f(vt, 3)`**

$$\alpha = \frac{4}{3}\left(1 - \frac{`r f(sum(vi), 3)`}{`r f(vt, 3)`}\right) = `r f(4 / 3, 3)` \times `r f(1 - sum(vi) / vt, 3)` = `r f(al, 3)`$$

**Why it works:** if the items measure the same thing, they rise and fall together, so the total varies much more than the items do separately (the covariances add up). Then Σs²~item~ ÷ s²~total~ is small and α is high. Values around .70 or higher are usually considered acceptable; above .90 may mean the items are redundant.

```{r h22r, message=FALSE}
it <- survey |> select(stig1, stig2, stig3, stig4) |> drop_na()
psych::alpha(it)$total$raw_alpha        # R's alpha
```
:::

::: {.qnote}
**Analogy:** four judges scoring the same diver. If their scores move up and down together from dive to dive, they agree (high α); if each judge is all over the place, they don't.
:::
::::
