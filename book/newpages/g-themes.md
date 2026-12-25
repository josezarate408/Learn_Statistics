## Page: Themes and options

:::: {.qpage}
::: {.qstep}
A **theme** controls everything that isn't data: the background, the gridlines and the fonts. ggplot2 comes with several built in, and the figure below shows the same boxplot in four of them. (The `+` signs between the four graphs come from the **patchwork** package, which arranges graphs side by side.)

```{r n04_t1, fig.height=3.2, warning=FALSE, fig.cap="One graph, four built-in themes."}
base <- ggplot(survey, aes(x = condition, y = help_intent)) + geom_boxplot(fill = "#e8f3fa") + labs(x = NULL, y = "Willingness")
(base + theme_grey() + ggtitle("theme_grey()")) + (base + theme_minimal() + ggtitle("theme_minimal()")) +
  (base + theme_classic() + ggtitle("theme_classic()")) + (base + theme_bw() + ggtitle("theme_bw()"))
```

`theme_classic()`, with its white background and no gridlines, is the closest to the style most psychology journals expect.
:::

::: {.qstep}
Beyond themes, a handful of options cover most of what you'll ever need. `labs()` sets the labels (always include units, like "hours" or "1–7"). `scale_colour_manual()` and `scale_fill_manual()` let you choose colors yourself. `coord_cartesian(ylim = c(1, 7))` zooms in on part of an axis without throwing away any data. `facet_wrap(~ grade)` draws one small panel per grade, and `theme()` handles fine-tuning, such as moving the legend to the bottom or making the text bigger.

Whatever options you choose, a readable graph has clear labels with units, groups in a sensible order, few colors (ideally still readable in black and white) and a title that states the finding rather than just the variable names.
:::
::::

<details class="check"><summary>Which built-in theme is closest to APA style?</summary><div><code>theme_classic()</code>: white background, axis lines, no gridlines.</div></details>
