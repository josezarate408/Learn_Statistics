## Page: Planned contrasts and post hoc tests in ANCOVA

:::: {.qpage}
::: {.qstep}
With more than two groups, ANCOVA follows up just like ANOVA, but on the **adjusted** means. Our four groups (condition × family background: control or CRMHL, crossed with continuing-gen or first-gen), adjusting for starting stigma. The code is the same as before, with the four-group factor `grp` in place of condition:

```{r n14_four}
anc4 <- lm(stigma_post ~ stigma_pre + grp, data = ad)
car::Anova(anc4, type = 3)
```
:::

::: {.qstep}
**Planned contrasts** (comparisons you chose in advance, Chapter 13): set weights on the group factor before fitting, or ask emmeans for a specific comparison. Here the weights −1, −1, 1, 1 (divided by 2, so the answer is a difference of averages) compare the two CRMHL groups with the two control groups:

```{r n14_contr}
contrast(emmeans(anc4, ~ grp), list(CRMHL_vs_control = c(-1, -1, 1, 1) / 2))
```

- **What this means:** averaging over background, CRMHL students' adjusted stigma is about `r f(abs(summary(contrast(emmeans(anc4, ~ grp), list(a = c(-1, -1, 1, 1) / 2)))$estimate))` points lower.
:::

::: {.qstep}
**Post hoc tests** (every pair, with a correction for running many tests, Chapter 13) on all pairs of adjusted means. `pairs()` compares every pair, and `adjust = "holm"` applies Holm's correction:

```{r n14_post}
pairs(emmeans(anc4, ~ grp), adjust = "holm")
```

- **What this means:** every CRMHL group differs from every control group; within each condition, first-gen and continuing-gen students don't differ.
:::

::: {.qstep}
**Plots in ANCOVA.** Plot the adjusted means with their confidence intervals:

Each dot is a group's adjusted mean, and each bar its confidence interval:

```{r n14_plotadj, fig.height=2.8}
plot(emmeans(anc4, ~ grp)) + labs(x = "Adjusted mean stigma after", y = NULL)
```
:::

```{r n14_resetc, include=FALSE}
options(contrasts = c("contr.treatment", "contr.poly"))
```
::::

<details class="check"><summary>In ANCOVA, are post hoc tests run on the raw group means or the adjusted means?</summary><div>On the adjusted means.</div></details>

