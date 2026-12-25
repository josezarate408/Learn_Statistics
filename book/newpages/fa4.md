## Page: Running the factor analysis in R

:::: {.qpage}
::: {.qstep}
**Packages:** **psych** (`fa()`, `fa.parallel()`, `KMO()`, `alpha()`, `omega()`) and **GPArotation** (for oblique rotations).

**Factor extraction and rotation:**

```{r n22_fa}
efa <- fa(att, nfactors = 3, rotate = "oblimin", fm = "ml")
print(efa$loadings, cutoff = 0.3, sort = TRUE)
```
:::

::: {.qstep}
**Reading the loadings** (loadings below .3 are hidden):

- One factor gathers `stig1`–`stig4` → name it **Stigma**.
- One gathers `open1`–`open3` with **positive** loadings and `open4` with a **negative** one → **Openness to help**. The negative loading is the reverse-worded item behaving correctly.
- One gathers `peer1`–`peer4` → **Peer support**.
- **What this means:** the questionnaire measures the three ideas it was written for, and every item loads clearly on one factor only.
:::

::: {.qstep}
**Communalities and factor correlations:**

```{r n22_comm}
round(efa$communality, 2)
round(efa$Phi, 2)
```

- **Communalities:** `stig4` and `open4` are the weakest items (about .2–.25): most of their spread is unique.
- **Factor correlations:** stigma correlates negatively with openness (`r f(efa$Phi[1, 2])` or similar) and with peer support. **What this means:** the factors are related, which is why an oblique rotation fits.
:::

::: {.qstep}
**Factor scores** for each student, ready to use in other analyses:

```{r n22_scores}
head(round(efa$scores, 2), 3)
```

- **Watch out:** many researchers simply average each subscale's items instead (after reversing reversed items); that's simpler and usually correlates almost perfectly with factor scores.
:::
::::

<details class="check"><summary>An item loads −.45 on a factor whose other items load +.6 to +.7. What's the most likely reason?</summary><div>The item is worded in the opposite direction (reverse-keyed), so it needs reversing before scoring.</div></details>

