## Page: Saving graphs, and putting it all together

:::: {.qpage}
::: {.qstep}
When a graph is ready to share, `ggsave()` saves the last graph you drew:

```r
ggsave("output/stigma_by_condition.png", width = 6, height = 4, dpi = 300)
```

The file name's ending picks the format (`.png` makes a PNG image), the width and height are in inches, and `dpi` ("dots per inch") sets the sharpness: 300 is the usual standard for print. PNG files are fine for documents and slides; PDF and SVG files stay sharp at any size, which journals often prefer.
:::

::: {.qstep}
To finish, here is one complete graph built from everything in this chapter: willingness to seek help by condition, with a boxplot for the summary, the real students as dots on top, labels, a clean theme and a title that states the finding.

```{r n04_tutorial, fig.height=3, warning=FALSE, fig.cap="The finished graph: boxplots with every student shown as a dot."}
ggplot(survey, aes(x = condition, y = help_intent)) +
  geom_boxplot(outlier.shape = NA, fill = "#e8f3fa") +
  geom_jitter(width = 0.15, height = 0.1, alpha = 0.3, colour = "#2f86b8") +
  labs(x = NULL, y = "Willingness to seek help (1–7)",
       title = "CRMHL students were more willing to seek help") +
  theme_minimal()
```

A few new pieces appear in the code. `outlier.shape = NA` stops the boxplot from drawing its own outlier dots (the jittered dots already show everyone), `x = NULL` removes the bottom axis title (the group names speak for themselves), and `theme_minimal()` gives a clean white background. The CRMHL box sits higher, so the typical CRMHL student is more willing to seek help.
:::
::::

<details class="check"><summary>Which ggsave() setting makes a graph sharp enough for printing?</summary><div><code>dpi = 300</code>.</div></details>
