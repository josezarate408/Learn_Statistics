## Page: Interpreting interaction graphs

:::: {.qpage}
::: {.qstep}
**Why graphs?** Interactions are much easier to see than to read from a table. An **interaction graph** puts one factor on the x-axis and draws a separate line for each **level** (group) of the other. The key is whether the lines are **parallel**.

```{r n14_patterns, echo=FALSE, fig.height=5.4}
ip <- data.frame(panel = rep(c("A: no interaction", "B: same direction,\ndifferent size", "C: crossover", "D: effect only\nin one group"), each = 4),
                 x = rep(c("Control", "Program"), 8), g = rep(rep(c("Group 1", "Group 2"), each = 2), 4),
                 y = c(3, 5, 4, 6,  3, 4, 3, 6,  3, 5, 5, 3,  4, 4, 4, 6))
ip$panel <- factor(ip$panel, unique(ip$panel))
ggplot(ip, aes(x, y, colour = g, group = g)) + geom_line(linewidth = 1.2) + geom_point(size = 2.5) + facet_wrap(~panel, nrow = 2) +
  scale_colour_manual(values = c(blue, orange)) + scale_y_continuous(breaks = c(3, 4, 5, 6)) + labs(x = NULL, y = "Outcome", colour = NULL) + theme(legend.position = "bottom")
```
:::

::: {.qstep}
How to read each pattern:

- **A, parallel lines:** the program adds the same amount for both groups. **No interaction.**
- **B, same direction, different steepness:** the program helps both, but one group more. An interaction (**ordinal**).
- **C, lines cross:** the program helps one group and hurts the other. A **crossover** (disordinal) interaction. Here the main effects alone would be badly misleading.
- **D, one flat line:** the program helps only one group.
- **Think of it like…** sunscreen and skin type. If sunscreen cuts sunburn by the same amount for everyone, the lines are parallel. If it helps fair-skinned people much more, the lines spread apart: the effect of sunscreen **depends on** skin type.
:::

::: {.qstep}
**Plots in factorial ANOVA**, for our data:

```{r n14_plot, fig.height=2.9, warning=FALSE}
ggplot(survey, aes(condition, help_intent, colour = fg, group = fg)) +
  stat_summary(fun = mean, geom = "line", linewidth = 1.2) +
  stat_summary(fun.data = mean_cl_normal, geom = "pointrange", position = position_dodge(0.1)) +
  scale_colour_manual(values = c(blue, orange)) + labs(x = NULL, y = "Mean willingness", colour = NULL)
```

**Reading the code:** `colour = fg, group = fg` draws one line per family background. The first `stat_summary()` joins the means with lines; the second adds each mean's confidence interval, and `position_dodge(0.1)` nudges the two groups' bars sideways so they don't hide each other.

- **What this means:** close to pattern A: nearly parallel lines, matching the non-significant interaction.
- **Watch out:** judge interactions with the test, not just the picture; lines that look a little apart can easily be luck.
:::
::::

<details class="check"><summary>The lines in an interaction plot cross in an X. What kind of interaction is that, and why does it matter?</summary><div>A crossover (disordinal) interaction: the effect reverses between groups, so the main effects alone would mislead.</div></details>

