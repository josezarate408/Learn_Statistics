## Page: Graphing relationships: the scatterplot

:::: {.qpage}
::: {.qstep}
**Simple scatterplot.** One dot per student: stigma across, willingness up.

```{r n04_sc1, fig.height=2.8, warning=FALSE}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_jitter(width = 0.1, height = 0.15, alpha = 0.3) +
  labs(x = "Stigma (1–5)", y = "Willingness (1–7)")
```

- **How to read a scatterplot:** each dot is one student. Find a dot, look straight down to read their stigma score, then straight left to read their willingness.
- **What this means:** the cloud slopes downhill. Students with more stigma tend to be less willing to seek help.
- **Why it helps:** you see the direction, the strength and any odd students in one glance.
:::

::: {.qstep}
**Adding a line.** `geom_smooth()` draws the trend through the cloud.

```{r n04_sc2, fig.height=2.8, warning=FALSE, message=FALSE}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_jitter(width = 0.1, height = 0.15, alpha = 0.25) +
  geom_smooth(method = "lm", colour = "#e07b00") +
  labs(x = "Stigma (1–5)", y = "Willingness (1–7)")
```

- **What this means:** `method = "lm"` draws the **straight** best-fit line ("lm" stands for "linear model"; Chapter 6 explains how the line is chosen). The grey band shows its uncertainty: narrow where there are lots of students, wider at the ends.
- **Tip:** leave out `method = "lm"` and R draws a flexible curve instead, which is useful for checking whether a straight line is fair.
:::

::: {.qstep}
**Grouped scatterplot.** Add `colour =` to split the dots **and** the lines by group:

```{r n04_sc3, fig.height=3, warning=FALSE, message=FALSE}
ggplot(survey, aes(x = stigma_post, y = help_intent, colour = condition)) +
  geom_jitter(width = 0.1, height = 0.15, alpha = 0.3) +
  geom_smooth(method = "lm", se = FALSE, linewidth = 1.2) +
  scale_colour_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8")) +
  labs(x = "Stigma (1–5)", y = "Willingness (1–7)", colour = NULL)
```

**Reading the new pieces of code:** `se = FALSE` hides the grey uncertainty bands so the two lines are easier to compare (se = standard error). `linewidth = 1.2` makes the lines thicker. `scale_colour_manual()` picks the colors yourself instead of using R's defaults: grey for control, blue for CRMHL. `colour = NULL` inside `labs()` removes the legend's title.

- **What this means:** two roughly parallel lines, with CRMHL higher. At **any** stigma level, CRMHL students tend to be more willing.
- **Why it helps:** you can see whether a relationship is the same in every group, or different.
:::
::::

<details class="check"><summary>What does adding <code>colour = condition</code> inside aes() do to geom_smooth()?</summary><div>It fits a separate line for each condition, in its own color.</div></details>

