## Page: Themes and options

:::: {.qpage}
::: {.qstep}
A **theme** controls everything that isn't data: background, gridlines, fonts. ggplot has several built in:

```{r n04_t1, fig.height=3.2, warning=FALSE}
base <- ggplot(survey, aes(x = condition, y = help_intent)) + geom_boxplot(fill = "#e8f3fa") + labs(x = NULL, y = "Willingness")
(base + theme_grey() + ggtitle("theme_grey()")) + (base + theme_minimal() + ggtitle("theme_minimal()")) +
  (base + theme_classic() + ggtitle("theme_classic()")) + (base + theme_bw() + ggtitle("theme_bw()"))
```

**Reading the code:** `base` stores one boxplot; each of the four copies adds a different theme and a title (`ggtitle()`). The `+` signs between the four copies come from the **patchwork** package, which places graphs side by side.

- **What this means:** same graph, four looks. `theme_classic()` (white background, no gridlines) is close to APA style.
:::

::: {.qstep}
**Options** you'll use most:

- **Labels:** `labs(x = , y = , title = , colour = )`. Always include units (like "hours" or "1–7").
- **Colors:** `scale_colour_manual(values = c(...))` and `scale_fill_manual()`.
- **Axis range:** `coord_cartesian(ylim = c(1, 7))` zooms without dropping data.
- **Small multiples:** `facet_wrap(~ grade)` draws one panel per grade.
- **Fine-tuning:** `theme(legend.position = "bottom", text = element_text(size = 14))`.
:::

::: {.qstep}
A readable graph has:

- **clear labels with units**;
- a **sensible order** of groups;
- **few colors**, still readable in black and white;
- a **title that states the finding**.
- **Why it helps:** readers get the point in a glance, and the graph survives being printed or photocopied.
:::
::::

<details class="check"><summary>Which built-in theme is closest to APA style?</summary><div><code>theme_classic()</code>: white background, axis lines, no gridlines.</div></details>

