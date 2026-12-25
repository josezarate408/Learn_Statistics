## Page: When to use non-parametric tests

:::: {.qpage}
```{r n19_data, include=FALSE}
library(rstatix)
survey$grp <- factor(paste(survey$condition, ifelse(survey$first_gen, "first-gen", "continuing-gen"), sep = ", "),
                     levels = c("control, continuing-gen", "control, first-gen", "CRMHL, continuing-gen", "CRMHL, first-gen"))
kb <- survey[!is.na(survey$mhl_post), ]
```

::: {.qstep}
**Where we're going.** Every test so far (t-tests, ANOVA) works with the actual scores and assumes they're roughly bell-shaped. **Non-parametric tests** work with **ranks** instead (each score's place in line: 1st, 2nd, 3rd…), so they don't need that assumption.

Use a non-parametric test when:

- data are **badly skewed** or have **outliers**, especially in **small** samples;
- the outcome is **ordinal** (ranks, or ratings where the steps may not be equal);
- you care about the **typical** value (median-like) more than the mean.

- **Why ranks help:** ranking is like judging a race by finishing places instead of times. One runner who takes three hours is simply last; they can't drag the result.
:::

::: {.qstep}
**The cost:** ranks throw away some information (how far apart the scores were), so when the data **are** roughly normal, non-parametric tests are slightly less powerful. With large samples and mild skew, t-tests and ANOVA are usually fine (Chapter 10).

| Design | Parametric test | Non-parametric test |
|---|---|---|
| two independent groups | independent t-test | Wilcoxon rank-sum |
| same people, two times | paired t-test | Wilcoxon signed-rank |
| three or more groups | one-way ANOVA | Kruskal–Wallis |
| same people, three or more times | repeated-measures ANOVA | Friedman's ANOVA |
:::

::: {.qstep}
**Packages used in this chapter:** base R (`wilcox.test()`, `kruskal.test()`, `friedman.test()`, `pairwise.wilcox.test()`) and **rstatix** for effect sizes.
:::
::::

<details class="check"><summary>Why can't one extreme value distort a rank-based test?</summary><div>Because it just gets the highest (or lowest) rank, the same as it would if it were only slightly extreme.</div></details>

