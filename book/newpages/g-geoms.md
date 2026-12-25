## Page: Geometric objects (geoms) and aesthetics

:::: {.qpage}
::: {.qstep}
A **geom** (geometric object) is the **shape** that shows your data. Pick it by what you have:

| You have… | Use this geom |
|---|---|
| two numbers | `geom_point()`: a scatterplot |
| one number | `geom_histogram()` or `geom_density()`: its distribution |
| a number across groups | `geom_boxplot()`: one box per group |
| counts of categories | `geom_bar()`: bars |
| change over time | `geom_line()`: lines |
| a trend | `geom_smooth()`: a fitted line |

- **What this means:** the geom is the "type" of graph. Swap the geom and the same data become a different picture.
- **Think of it like…** choosing a container for leftovers: a jar for soup, a box for pizza. The food (the data) is the same; the container (the geom) has to fit it.
:::

::: {.qstep}
An **aesthetic** is a visual property that a column controls: x position, y position, **color**, **size**, **shape**. You link columns to them inside `aes()`:

```{r n04_aes, fig.height=2.8}
ggplot(survey, aes(x = stigma_post, y = help_intent, colour = condition)) +
  geom_point()
```

**Reading the code:** it's the scatterplot from the last page, with one addition inside `aes()`: `colour = condition`. (R accepts both the British spelling `colour` and the American `color`.)

- **What this means:** `colour = condition` tells R to color each dot by its student's condition (control or CRMHL), and to add a **legend**, the little key that says which color is which.
- **Why it helps:** one more column of information, shown without another graph.
:::

::: {.qstep}
**Inside or outside `aes()`?** This is the most common mix-up.

- **Inside** `aes()`: the color **depends on the data**. `aes(colour = condition)` → one color per condition.
- **Outside** `aes()`: the color is **fixed**. `geom_point(colour = "blue")` → every dot blue.

```{r n04_fixed, fig.height=2.6}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_point(colour = "#2f86b8", size = 2)
```

- **Reading the code:** `"#2f86b8"` is a **hex code**, a precise way to name a color (this one is a medium blue); plain names like `"blue"` work too. `size = 2` makes every dot a bit bigger than the default.
- **Watch out:** writing `aes(colour = "blue")` makes R treat "blue" as a category name, so you get a legend that says "blue" and dots that are red.
:::
::::

<details class="check"><summary>You want every bar in a histogram to be orange. Inside or outside aes()?</summary><div>Outside: <code>geom_histogram(fill = "orange")</code>. Inside <code>aes()</code> is only for colors that depend on a column.</div></details>

