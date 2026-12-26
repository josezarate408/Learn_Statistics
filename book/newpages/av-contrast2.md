## Page: Non-orthogonal, standard and polynomial contrasts

:::: {.qpage}
::: {.qstep}
**Orthogonal** contrasts (last page) each ask a **separate** question, like cutting a cake into slices that don't overlap. **Non-orthogonal** comparisons overlap: they reuse the same groups, so their answers aren't independent (for example, comparing each CRMHL group with the **same** control group means that control group is used twice).

- **What this means:** they're fine to run, but the more overlapping tests you do, the more false alarms pile up, so adjust the p-values (for example with Holm's method).
:::

::: {.qstep}
**Standard contrasts.** Some comparisons are so common that R has them ready-made, so you don't have to type the weights. Set them with `contrasts(factor) <- ...`:

- **Treatment (dummy)** `contr.treatment`: each group vs a reference group. R's default.
- **Helmert** `contr.helmert`: each group vs the average of the ones before it.
- **Sum (deviation)** `contr.sum`: each group vs the grand mean.
- **Polynomial** `contr.poly`: trends across **ordered** groups (below).
- **Why it helps:** you don't have to type weights for common questions.
:::

::: {.qstep}
**Polynomial contrasts: trend analysis.** When groups have a natural **order**, like grade 6, 7, 8, you can ask about the **shape** of the change, not just whether groups differ. ("Polynomial" just means a line that can be straight or curved.)

**Think of it like…** describing a hike: is the trail a steady climb (linear), or does it go up and then down again (quadratic)?

- **Linear trend:** a steady rise or fall.
- **Quadratic trend:** one bend (up then down, or down then up).

```{r n13_trend}
survey$grade_o <- factor(survey$grade, ordered = TRUE)   # ordered factor -> polynomial contrasts
round(summary.lm(aov(help_intent ~ grade_o, data = survey))$coefficients, 3)
```

- **What R gives you:** `.L` is the linear trend and `.Q` the quadratic trend.
- **What this means:** neither is significant, so willingness doesn't change steadily or bend across grades 6–8.
:::

```{r n13_trendplot, echo=FALSE, fig.height=3.6, warning=FALSE}
ggplot(survey, aes(factor(grade), help_intent, group = 1)) + stat_summary(fun = mean, geom = "line", colour = blue, linewidth = 1.1) +
  stat_summary(fun.data = mean_cl_normal, geom = "pointrange", colour = blue) + labs(x = "Grade", y = "Mean willingness")
```
::::

<details class="check"><summary>Groups are low, medium and high doses. Scores rise from low to medium and then flatten. Which trend would be significant?</summary><div>Probably both a linear trend (overall rise) and a quadratic trend (the bend where it flattens).</div></details>

