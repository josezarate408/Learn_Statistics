## Page: Introducing ggplot2: the anatomy of a plot

```{r n04_opts, include=FALSE}
knitr::opts_chunk$set(warning = FALSE, message = FALSE)
```

:::: {.qpage}
::: {.qstep}
Numbers are good at being precise, but terrible at showing patterns. Look at a table of 600 sleep times and your eyes glaze over; look at a histogram of the same numbers and you instantly see where most students sit. That's why, before running any test, good analysts draw their data. This chapter shows you how.

We'll use **ggplot2**, an R package (an add-on toolkit) for making graphs. Its big idea is in the name: "gg" stands for the "grammar of graphics." Just as every sentence is built from the same kinds of parts (nouns, verbs, adjectives), every graph is built from the same kinds of parts:

- the **data**, the table of numbers behind the graph;
- the **aesthetics**, which say which column goes on which axis (and which column, if any, controls color or size);
- the **geometric objects**, or **geoms**: the dots, bars or lines that actually show the data;
- the **labels**, such as axis titles;
- the **theme**, the look of everything that isn't data, like the background and fonts.

Once you know the parts, you can build almost any graph by snapping them together.
:::

::: {.qstep}
A good way to think about it is making a sandwich. The bread goes down first (the data and the axes), then each filling as its own layer, then the toppings (labels and look). In ggplot2, each `+` adds one layer. Here's the bread on its own:

```{r n04_build1, fig.height=2.6, fig.cap="Just the bread: ggplot() knows the data and the axes, but nothing is drawn yet."}
ggplot(survey, aes(x = stigma_post, y = help_intent))
```

The command has two pieces. `ggplot(survey, ...)` starts a graph using our `survey` data, and `aes(x = stigma_post, y = help_intent)` says which columns go where: each student's stigma score after the program along the bottom, and their willingness to seek help up the side. R draws the axes and stops there, because we haven't told it what shape to draw.
:::

::: {.qstep}
So let's add the filling. `geom_point()` means "draw one dot per student":

```{r n04_build2, fig.height=2.6, fig.cap="Adding a layer of points: one dot per student."}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_point()
```

And then the toppings. `labs()` sets the axis titles, so a reader knows what each axis measures and on what scale:

```{r n04_build3, fig.height=2.6, fig.cap="Adding labels, so readers know what each axis measures."}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_point() +
  labs(x = "Stigma (1–5)", y = "Willingness to seek help (1–7)")
```

Notice that we never started over. Each version is the previous one plus one more line, and that's the habit to build: to change a graph, you add, remove or swap one layer.
:::

::: {.qnote}
**Remember:** the `+` goes at the **end** of a line, never at the start of the next one. If a line doesn't end with `+`, R assumes the graph is finished.
:::

::: {.qnote}
**A message you'll see often:** "Removed 65 rows containing missing values." This is R telling you that some students skipped the question, so it left them out of the graph. It's a note, not an error, and we hide it for the rest of this chapter.
:::
::::

<details class="check"><summary>Your ggplot shows axes but no data. What did you forget?</summary><div>A geom layer, such as <code>+ geom_point()</code>.</div></details>
