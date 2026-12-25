## Page: The anatomy of the ggplot() function, and stats

:::: {.qpage}
::: {.qstep}
Every ggplot you'll ever write follows the same template. The parts in capital letters are the blanks you fill in; the text after each `#` is a comment, a note for humans that R ignores:

```r
ggplot(DATA, aes(x = COLUMN, y = COLUMN)) +   # the bread: data and axes
  GEOM() +                                    # one or more layers
  labs(x = "...", y = "...", title = "...") + # labels
  THEME()                                     # the look (optional)
```

Learn this template once and you can make every graph in this chapter. The last line is optional, so many graphs stop after the labels.
:::

::: {.qstep}
You can also store the base of a graph in an object and add layers to it later. The arrow `<-` means "store this under this name" (Chapter 0.2):

```{r n04_obj, fig.height=2.6, fig.cap="A histogram built on a stored base, p."}
p <- ggplot(survey, aes(x = sleep_hrs))
p + geom_histogram(binwidth = 0.5, fill = "#2f86b8", colour = "white")
```

The first line saves the bread as `p`. The second line takes `p` and adds a histogram layer, where `binwidth = 0.5` makes each bar cover half an hour of sleep, `fill` sets the inside color of the bars and `colour` sets their outline. Saving the base this way lets you try different layers without retyping the first line.
:::

::: {.qstep}
Some geoms do a little arithmetic before they draw anything. These calculations are called **stats**. `geom_histogram()` counts how many values fall in each bin, `geom_bar()` counts the rows in each category, and `geom_smooth()` fits a line through the points. The upshot is that you can hand ggplot the raw data, one row per student, and let it do the counting or averaging for you, with no need to build a summary table first.

`stat_summary()` makes this explicit. Here it calculates each condition's average willingness (`fun = mean`) and draws it as a big dot (`geom = "point"`, `size = 4`):

```{r n04_stat, fig.height=2.6, fig.cap="stat_summary() works out each condition's mean straight from the raw data."}
ggplot(survey, aes(x = condition, y = help_intent)) +
  stat_summary(fun = mean, geom = "point", size = 4, colour = "#e07b00")
```
:::
::::

<details class="check"><summary>Why don't you need to count students yourself before drawing a histogram?</summary><div>Because <code>geom_histogram()</code> has a built-in stat that counts the values in each bin.</div></details>
