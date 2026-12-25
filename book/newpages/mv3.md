## Page: Practical issues: assumptions and choosing a test statistic

:::: {.qpage}
::: {.qstep}
**Assumptions and how to check them:**

- **Independence** and **random sampling**, as always.
- **Multivariate normality:** the outcomes together are normal within each group (each outcome roughly bell-shaped, and their combinations too). Check each outcome's Q-Q plot per group (Chapter 10); with large samples MANOVA is fairly robust.
- **Homogeneity of covariance matrices:** each group has similar variances **and** correlations. (This is the several-outcome version of "equal spreads" from Chapter 10. A **covariance matrix** is a grid holding each outcome's spread and how each pair of outcomes moves together.) **Box's M test** checks it:

```{r n21_box}
rstatix::box_m(md[, c("stigma_post", "mhl_post", "help_intent")], md$grp)
```

- **What this means:** p-value = `r f(rstatix::box_m(md[, c("stigma_post", "mhl_post", "help_intent")], md$grp)$p.value, 2)`: no evidence the covariance matrices differ. (Box's M is very sensitive in big samples, so many use p < .001 as the warning level.)
:::

::: {.qstep}
**Choosing a test statistic.** With one outcome, ANOVA gives one F. With several outcomes, there's more than one sensible way to sum up "how different are the groups," so R offers four, all built from the eigenvalues (last page). The code runs the MANOVA summary with each and keeps the statistic and its approximate F:

```{r n21_tests}
sapply(c("Pillai", "Wilks", "Hotelling-Lawley", "Roy"), function(t) round(summary(mv, test = t)$stats[1, 2:3], 3))
```

- **Pillai's trace:** the most **robust**, especially with unequal groups or wobbly assumptions. A good default.
- **Wilks's lambda:** the classic; the share of variance **not** explained (smaller = bigger effect).
- **Hotelling's trace** and **Roy's largest root:** Roy's is most powerful when the groups differ along a **single** dimension (as here), but least robust.
- **What this means:** all four agree here: the groups differ (p-value < .001).
:::

::: {.qstep}
**Follow-up analysis.** Two options after a significant MANOVA:

1. **Separate ANOVAs** on each outcome (with a correction): simple, but ignores how outcomes combine.
2. **Discriminant analysis:** finds the combination of outcomes that separates the groups. Usually more informative (page after next).
:::
::::

<details class="check"><summary>Which MANOVA statistic is the most robust when assumptions are shaky?</summary><div>Pillai's trace.</div></details>

