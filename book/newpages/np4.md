## Page: Differences between several independent groups: the Kruskal–Wallis test

:::: {.qpage}
::: {.qstep}
**Theory.** This is the rank version of one-way ANOVA (Chapter 13), for three or more separate groups. Rank everyone together, then compare each group's **average rank**. The statistic *H* grows as the groups' average ranks move apart; it follows a χ² distribution with (groups − 1) df.

- **What this means:** it's a one-way ANOVA on ranks. Here: willingness (a 1–7 rating) across the four condition × background groups.
:::

::: {.qstep}
**Running the analysis:**

```{r n19_kw}
kw <- kruskal.test(help_intent ~ grp, data = survey)
kw
survey |>
  filter(!is.na(help_intent)) |>
  mutate(rank = rank(help_intent)) |>
  group_by(grp) |>
  summarise(mean_rank = mean(rank))          # mean ranks
```

**Reading the code:** `kruskal.test(help_intent ~ grp, ...)` runs the test across the four groups. The long second line ranks everyone's willingness (`rank()`), leaving out missing answers, then averages the ranks within each group.

- **What this means:** H(`r kw$parameter`) = `r f(kw$statistic)`, p-value < .001: the groups differ. The two CRMHL groups have the higher mean ranks.
:::

::: {.qstep}
**Post hoc tests** (which pairs differ? Chapter 13): pairwise rank-sum tests with Holm's correction for running many tests:

```{r n19_kwph}
pairwise.wilcox.test(survey$help_intent, survey$grp, p.adjust.method = "holm", exact = FALSE)
```

- **What this means:** the significant pairs are CRMHL vs control groups, matching the ANOVA in Chapter 13. (Dunn's test, in the FSA or rstatix packages, is another common choice.)
:::

::: {.qstep}
**Testing for trends: the Jonckheere–Terpstra test.** When groups have a natural **order** (grade 6 → 7 → 8), this test asks whether scores tend to rise (or fall) **across** the order, which is more powerful than Kruskal–Wallis for that question. It counts, for every pair of groups, how often a student in the later group scores higher. Here we get its p-value by shuffling the grade labels (a **permutation test**, Chapter 26): if grade made no difference, shuffling the labels wouldn't change anything, so we see how often shuffled data give a count as extreme as ours.

**Reading the code (you don't need to follow every line):** `jt()` is a small home-made function that does the counting. `obs` is the count for the real data; `perm` repeats the count for 1,000 shuffles (`sample(dd$grade)` mixes up the grades); the last line is the share of shuffles at least as extreme as the real count: the p-value.

```{r n19_jt}
jt <- function(y, g) { lv <- sort(unique(g)); s <- 0
  for (i in 1:(length(lv) - 1)) for (j in (i + 1):length(lv)) {
    a <- y[g == lv[i]]; b <- y[g == lv[j]]; s <- s + sum(outer(a, b, "<")) + 0.5 * sum(outer(a, b, "==")) }
  s }
dd <- survey |> select(stigma_post, grade) |> drop_na()
obs <- jt(dd$stigma_post, dd$grade)
set.seed(1); perm <- replicate(1000, jt(dd$stigma_post, sample(dd$grade)))
mean(abs(perm - mean(perm)) >= abs(obs - mean(perm)))   # two-sided p-value
```

- **What this means:** p-value = `r f(mean(abs(perm - mean(perm)) >= abs(obs - mean(perm))), 2)`: no trend in stigma across grades.
:::

::: {.qstep}
**Calculating an effect size:** η²~H~ = (H − groups + 1) ÷ (N − groups) = `r f((kw$statistic - 4 + 1) / (sum(!is.na(survey$help_intent)) - 4), 3)`, a small effect.

**Writing and interpreting the results:**

> Willingness differed across the four groups, *H*(`r kw$parameter`) = `r f(kw$statistic)`, *p* < .001, η²~H~ = `r nz((kw$statistic - 4 + 1) / (sum(!is.na(survey$help_intent)) - 4), 2)`. Holm-corrected pairwise comparisons showed that CRMHL students were more willing than control students, with no differences between family backgrounds within a condition.
:::
::::

<details class="check"><summary>Your groups are ordered (low, medium, high dose) and you expect scores to rise across them. Which test fits best?</summary><div>The Jonckheere–Terpstra test, which tests for an ordered trend.</div></details>

