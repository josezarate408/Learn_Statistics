## Page: Geometric objects (geoms) and aesthetics

:::: {.qpage}
::: {.qstep}
The **geom** is the shape that shows your data, and choosing it is the same as choosing the type of graph. Swap the geom and the same data turn into a different picture. Which one you want depends on what you're showing:

| You have… | Use this geom |
|---|---|
| two numbers | `geom_point()`: a scatterplot |
| one number | `geom_histogram()` or `geom_density()`: its distribution |
| a number across groups | `geom_boxplot()`: one box per group |
| counts of categories | `geom_bar()`: bars |
| change over time | `geom_line()`: lines |
| a trend | `geom_smooth()`: a fitted line |

It's a bit like choosing a container for leftovers: a jar for soup, a box for pizza. The food is the same; the container has to suit it.
:::

::: {.qstep}
An **aesthetic** is any visual property that a column of your data can control: where a dot sits left to right (x) and up and down (y), but also its **color**, **size** or **shape**. You connect columns to aesthetics inside `aes()`. Here's the scatterplot from the last page with one addition, `colour = condition`:

```{r n04_aes, fig.height=2.8, fig.cap="Coloring each student's dot by condition adds a third variable without a second graph."}
ggplot(survey, aes(x = stigma_post, y = help_intent, colour = condition)) +
  geom_point()
```

Now each dot is colored by its student's condition (control or CRMHL), and R adds a **legend**, the little key that says which color is which. (R accepts both the British spelling `colour` and the American `color`.) That's one more column of information squeezed into the same picture.
:::

::: {.qstep}
There's one mix-up that catches almost everyone, so it's worth slowing down for. Should a setting go **inside** `aes()` or **outside** it? The rule is about whether the setting depends on your data:

- **Inside** `aes()`, the color **depends on the data**: `aes(colour = condition)` gives one color per condition.
- **Outside** `aes()`, the color is **fixed**: `geom_point(colour = "blue")` makes every dot blue.

```{r n04_fixed, fig.height=2.6, fig.cap="A fixed color, set outside aes(), applies to every dot."}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_point(colour = "#2f86b8", size = 2)
```

Here `"#2f86b8"` is a **hex code**, a precise way to name a color (this one is a medium blue), and `size = 2` makes every dot a little bigger than usual.
:::

::: {.qnote}
**Watch out:** writing `aes(colour = "blue")` puts a fixed word inside `aes()`, so R treats "blue" as if it were a category in your data. You get a legend that says "blue" and, to add insult to injury, red dots.
:::
::::

<details class="check"><summary>You want every bar in a histogram to be orange. Inside or outside aes()?</summary><div>Outside: <code>geom_histogram(fill = "orange")</code>. Inside <code>aes()</code> is only for colors that depend on a column.</div></details>
