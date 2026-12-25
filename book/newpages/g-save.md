## Page: Saving graphs, and putting it all together

:::: {.qpage}
::: {.qstep}
**Saving.** `ggsave()` saves the last graph you drew:

```r
ggsave("output/stigma_by_condition.png", width = 6, height = 4, dpi = 300)
```

- **What each part means:** the file name (its ending picks the format: `.png` makes a PNG image), the size in inches, and the sharpness (`dpi`, "dots per inch": 300 for print). `output/` is a folder inside your project; R saves the file there.
- **Why the code has no `{r}`:** the grey box shows code without running it here, because saving files isn't needed to read this page.
- **Which format?** PNG for documents and slides; PDF or SVG stay sharp at any size, which journals often want.
:::

::: {.qstep}
**Putting it all together: a quick tutorial.** Build one graph, step by step: willingness by condition.

1. **Data and axes:** `ggplot(survey, aes(x = condition, y = help_intent))`
2. **A geom:** `+ geom_boxplot()`
3. **The real data on top:** `+ geom_jitter(width = 0.15, alpha = 0.3)`
4. **Labels:** `+ labs(x = NULL, y = "Willingness to seek help (1–7)")`
5. **A theme:** `+ theme_minimal()`
6. **Save:** `ggsave("willingness.png", width = 5, height = 4)`
:::

::: {.qstep}
All six steps together:

```{r n04_tutorial, fig.height=3, warning=FALSE}
ggplot(survey, aes(x = condition, y = help_intent)) +
  geom_boxplot(outlier.shape = NA, fill = "#e8f3fa") +
  geom_jitter(width = 0.15, height = 0.1, alpha = 0.3, colour = "#2f86b8") +
  labs(x = NULL, y = "Willingness to seek help (1–7)",
       title = "CRMHL students were more willing to seek help") +
  theme_minimal()
```

**Reading the new pieces of code:**

- `outlier.shape = NA` tells the boxplot not to draw its own outlier dots, because the jittered dots already show every student (`NA` means "nothing").
- `fill = "#e8f3fa"` colors the inside of the boxes a pale blue.
- `x = NULL` removes the bottom axis title, since "control" and "CRMHL" already say what the groups are.
- `theme_minimal()` swaps the grey background for a clean white one.

- **What this means:** the CRMHL box sits higher, so the typical CRMHL student is more willing to seek help. (The line in the middle of each box is the **median**: half the students in that group score above it.)
- **Why the title helps:** it states the **finding**, not just the variable names.
:::
::::

<details class="check"><summary>Which ggsave() setting makes a graph sharp enough for printing?</summary><div><code>dpi = 300</code>.</div></details>

