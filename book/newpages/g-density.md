## Page: Density plots

:::: {.qpage}
::: {.qstep}
A **density plot** is a smoothed histogram. Instead of bars, it draws one smooth curve, a bit like pouring sand over a histogram and letting it settle into a hill. High parts of the curve are common values and low parts are rare ones. The total area under the curve is 1 (all of the students), so the area over any stretch of the x-axis is the share of students in that range.

```{r n04_d1, fig.height=2.6, fig.cap="A density plot of our students' sleep."}
ggplot(survey, aes(x = sleep_hrs)) +
  geom_density(fill = "#2f86b8", alpha = 0.4) +
  labs(x = "Hours of sleep", y = "Density")
```

Its advantage over a histogram is that the shape isn't affected by where you happen to put the bin edges.
:::

::: {.qstep}
Density plots really shine when you compare groups, because overlapping curves are much easier to read than overlapping bars. Here `fill = condition` draws one curve per condition, and `alpha = 0.45` makes them see-through:

```{r n04_d2, fig.height=2.8, warning=FALSE, fig.cap="Stigma after the program in control and CRMHL schools. The CRMHL curve sits further left, but the two overlap a lot."}
ggplot(survey, aes(x = stigma_post, fill = condition)) +
  geom_density(alpha = 0.45, adjust = 1.5) +
  scale_fill_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8")) +
  labs(x = "Stigma after the program (1–5)", y = "Density", fill = NULL)
```

The CRMHL curve sits further to the left, so CRMHL students tend to have lower stigma. But look how much the curves overlap: plenty of control students have less stigma than plenty of CRMHL students. A density plot shows both the difference between groups **and** how much individuals overlap, which a bar showing two averages simply can't.
:::

::: {.qnote}
**Watch out:** the y-axis ("density") is not a count of students, so don't read it as one. And `adjust =` controls how smooth the curve is, much like bin width: too smooth and you hide real detail.
:::
::::

<details class="check"><summary>Two density curves overlap almost completely. What does that say about the two groups?</summary><div>Their distributions are very similar: any difference in averages is small compared with how much individuals vary.</div></details>
