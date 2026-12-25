## Page: Density plots

:::: {.qpage}
::: {.qstep}
A **density plot** is a **smoothed histogram**: instead of bars, one smooth curve.

```{r n04_d1, fig.height=2.6}
ggplot(survey, aes(x = sleep_hrs)) +
  geom_density(fill = "#2f86b8", alpha = 0.4) +
  labs(x = "Hours of sleep", y = "Density")
```

- **What this means:** high parts of the curve = common values; low parts = rare ones. The total area under the curve is 1 (100% of students), so the area over any stretch of the x-axis is the share of students in that range.
- **Think of it like…** pouring sand over the histogram's bars and letting it settle into a smooth hill: the bumps disappear but the overall shape stays.
- **Why it helps:** it shows the shape without the jaggedness that bins create.
:::

::: {.qstep}
Density plots shine when you **compare groups**: overlapping curves are easier to read than overlapping bars.

```{r n04_d2, fig.height=2.8, warning=FALSE}
ggplot(survey, aes(x = stigma_post, fill = condition)) +
  geom_density(alpha = 0.45, adjust = 1.5) +
  scale_fill_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8")) +
  labs(x = "Stigma after the program (1–5)", y = "Density", fill = NULL)
```

**Reading the code:** `fill = condition` inside `aes()` draws one curve per condition, each filled with its own color. `alpha = 0.45` makes them see-through so you can see where they overlap. `adjust = 1.5` makes the curves a little smoother than R's default.

- **What this means:** the CRMHL curve sits further left: lower stigma. But the curves **overlap a lot**, so many control students have less stigma than many CRMHL students.
- **Why it helps:** it shows a group difference **and** how much individuals overlap, which a bar of two means can't.
:::

::: {.qnote}
**Watch out:** the y-axis ("density") isn't a count of students, so don't read it as one. And `adjust =` controls smoothness, like bin width: too smooth hides detail.
:::
::::

<details class="check"><summary>Two density curves overlap almost completely. What does that say about the two groups?</summary><div>Their distributions are very similar: any difference in averages is small compared with how much individuals vary.</div></details>

