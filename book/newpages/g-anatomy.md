## Page: Introducing ggplot2: the anatomy of a plot

```{r n04_opts, include=FALSE}
knitr::opts_chunk$set(warning = FALSE, message = FALSE)
```

:::: {.qpage}
::: {.qstep}
Every graph has the same parts, whatever it shows:

- **Data:** the table of numbers behind it.
- **Axes:** which variable goes left–right (x) and up–down (y).
- **Shapes:** the dots, bars or lines that show the data.
- **Labels:** axis titles, a title, a legend.
- **The look:** background, gridlines, fonts.

**ggplot2** lets you build a graph by adding these parts one at a time.
:::

::: {.qstep}
Think of it like making a **sandwich**: the bread first (the data and the axes), then each filling as a separate layer, then the toppings (labels and look). Each `+` adds one layer:

```{r n04_build1, fig.height=2.6}
ggplot(survey, aes(x = stigma_post, y = help_intent))
```

- **What this means:** just the bread. R knows the data and the axes, but nothing is drawn yet.
:::

::: {.qstep}
Add the filling: a layer of points.

```{r n04_build2, fig.height=2.6}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_point()
```

Add the toppings: labels.

```{r n04_build3, fig.height=2.6}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_point() +
  labs(x = "Stigma (1–5)", y = "Willingness to seek help (1–7)")
```

- **Why it helps:** you never start over. To change a graph, you add, remove or swap one layer.
:::

::: {.qnote}
**Remember:** the `+` goes at the **end** of a line, never at the start of the next one. Otherwise R thinks the graph is finished.
:::

::: {.qnote}
**A message you'll see often:** "Removed 65 rows containing missing values." That's R telling you some students skipped the question, so it left them out of the graph. It's a note, not an error. (We hide it in the rest of this chapter.)
:::
::::

<details class="check"><summary>Your ggplot shows axes but no data. What did you forget?</summary><div>A geom layer, such as <code>+ geom_point()</code>.</div></details>

