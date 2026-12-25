## Page: The anatomy of the ggplot() function, and stats

:::: {.qpage}
::: {.qstep}
Every ggplot follows the same template:

```r
ggplot(DATA, aes(x = COLUMN, y = COLUMN)) +   # the bread: data and axes
  GEOM() +                                    # one or more layers
  labs(x = "...", y = "...", title = "...") + # labels
  THEME()                                     # the look (optional)
```

- **Reading the template:** the lines starting with `#` after the code are **comments**: notes for humans that R ignores. `THEME()` is optional, so many graphs stop after the labels.
- **What this means:** you only ever fill in the capital-letter blanks. Learn the template once and you can make any graph in this chapter.
:::

::: {.qstep}
You can **save** a graph in an object and keep adding to it:

```{r n04_obj, fig.height=2.6}
p <- ggplot(survey, aes(x = sleep_hrs))
p + geom_histogram(binwidth = 0.5, fill = "#2f86b8", colour = "white")
```

**Reading the code:**

- `p <- ggplot(...)` stores the base of the graph in an object called `p`. The arrow `<-` means "store this under this name" (Chapter 0.2).
- `p + geom_histogram(...)` takes that base and adds a histogram layer. `binwidth = 0.5` makes each bar cover half an hour of sleep; `fill` sets the inside color of the bars and `colour` their outline.

- **Why it helps:** you can try different layers on the same base without retyping it.
:::

::: {.qstep}
**Stats** are the calculations some geoms do for you before drawing.

- `geom_histogram()` **counts** how many values fall in each bin (its stat is `stat_bin`).
- `geom_bar()` **counts** the rows in each category (`stat_count`).
- `geom_smooth()` **fits** a line (`stat_smooth`).
- `stat_summary()` **summarizes**, for example drawing each group's mean.

- **What this means:** you hand ggplot the raw data, one row per student, and it does the counting or averaging.
- **Why it helps:** no need to build summary tables first.
:::

::: {.qstep}
For example, `stat_summary()` draws each condition's average willingness straight from the raw data. In the code, `fun = mean` says which summary to calculate (the mean), `geom = "point"` says to draw it as a dot, and `size = 4` makes the dot big:

```{r n04_stat, fig.height=2.6}
ggplot(survey, aes(x = condition, y = help_intent)) +
  stat_summary(fun = mean, geom = "point", size = 4, colour = "#e07b00")
```
:::
::::

<details class="check"><summary>Why don't you need to count students yourself before drawing a histogram?</summary><div>Because <code>geom_histogram()</code> has a built-in stat that counts the values in each bin.</div></details>

