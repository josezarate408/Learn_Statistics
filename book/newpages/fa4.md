## Page: Running the factor analysis in R

:::: {.qpage}
::: {.qstep}
**Packages:** **psych** (`fa()`, `fa.parallel()`, `KMO()`, `alpha()`, `omega()`) and **GPArotation** (for oblique rotations).

**Factor extraction and rotation.** In `fa()`, `nfactors = 3` asks for three factors (what parallel analysis suggested), `rotate = "oblimin"` lets the factors correlate, and `fm = "ml"` uses maximum likelihood. `print(..., cutoff = 0.3, sort = TRUE)` hides small loadings and sorts items by factor, so the pattern is easy to see:

```{r n22_fa}
efa <- fa(att, nfactors = 3, rotate = "oblimin", fm = "ml")
print(efa$loadings, cutoff = 0.3, sort = TRUE)
```
:::

::: {.qstep}
**Reading the loadings** (loadings below .3 are hidden). The columns `ML1`, `ML2` and `ML3` are the three factors (R names them by method; their order doesn't matter). Each row is an item, and the numbers show how strongly it loads on each factor:

- One factor gathers `stig1`–`stig4` → name it **Stigma**.
- One gathers `open1`–`open3` with **positive** loadings and `open4` with a **negative** one → **Openness to help**. The negative loading is the reverse-worded item behaving correctly.
- One gathers `peer1`–`peer4` → **Peer support**.
- **What this means:** the questionnaire measures the three ideas it was written for, and every item loads clearly on one factor only.
:::

::: {.qstep}
**Communalities and factor correlations.** `efa$communality` holds each item's communality; `efa$Phi` (the Greek letter phi) holds the correlations between the factors:

```{r n22_comm}
round(efa$communality, 2)
round(efa$Phi, 2)
```

- **Communalities:** `stig4` and `open4` are the weakest items (about .2–.25): most of their spread is unique.
- **Factor correlations:** stigma correlates negatively with openness (`r f(efa$Phi[1, 2])` or similar) and with peer support. **What this means:** the factors are related, which is why an oblique rotation fits.
:::

::: {.qstep}
**Factor scores** for each student, ready to use in other analyses (each student's estimated position on each factor, in z-score units: 0 = average):

```{r n22_scores}
head(round(efa$scores, 2), 3)
```

- **Watch out:** many researchers simply average each subscale's items instead (after reversing reversed items); that's simpler and usually correlates almost perfectly with factor scores.
:::
::::

<details class="check"><summary>An item loads −.45 on a factor whose other items load +.6 to +.7. What's the most likely reason?</summary><div>The item is worded in the opposite direction (reverse-keyed), so it needs reversing before scoring.</div></details>

