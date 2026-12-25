## Page: Non-orthogonal, standard and polynomial contrasts

:::: {.qpage}
::: {.qstep}
**Non-orthogonal comparisons** overlap: they reuse the same groups, so their answers aren't independent (for example, comparing each CRMHL group with the same control group).

- **What this means:** they're fine to run, but the more overlapping tests you do, the more false alarms pile up, so adjust the p-values (for example with Holm's method).
:::

::: {.qstep}
**Standard contrasts** built into R, set with `contrasts(factor) <- ...`:

- **Treatment (dummy)** `contr.treatment`: each group vs a reference group. R's default.
- **Helmert** `contr.helmert`: each group vs the average of the ones before it.
- **Sum (deviation)** `contr.sum`: each group vs the grand mean.
- **Polynomial** `contr.poly`: trends across **ordered** groups (below).
- **Why it helps:** you don't have to type weights for common questions.
:::

::: {.qstep}
**Polynomial contrasts: trend analysis.** When groups have a natural **order**, like grade 6, 7, 8, you can ask about the **shape** of the change:

- **Linear trend:** a steady rise or fall.
- **Quadratic trend:** one bend (up then down, or down then up).

```{r n13_trend}
survey$grade_o <- factor(survey$grade, ordered = TRUE)   # ordered factor -> polynomial contrasts
round(summary.lm(aov(help_intent ~ grade_o, data = survey))$coefficients, 3)
```

- **What R gives you:** `.L` is the linear trend and `.Q` the quadratic trend.
- **What this means:** neither is significant, so willingness doesn't change steadily or bend across grades 6–8.
:::

```{r n13_trendplot, echo=FALSE, fig.height=2.4}
ggplot(survey, aes(factor(grade), help_intent, group = 1)) + stat_summary(fun = mean, geom = "line", colour = blue, linewidth = 1.1) +
  stat_summary(fun.data = mean_cl_normal, geom = "pointrange", colour = blue) + labs(x = "Grade", y = "Mean willingness")
```
::::

<details class="check"><summary>Groups are low, medium and high doses. Scores rise from low to medium and then flatten. Which trend would be significant?</summary><div>Probably both a linear trend (overall rise) and a quadratic trend (the bend where it flattens).</div></details>

