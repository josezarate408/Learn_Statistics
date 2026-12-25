

A good graph shows in two seconds what a table of numbers hides. The first rule of data analysis: **plot your data**. This chapter teaches the graphs you'll use most, drawn with the `ggplot2` package, and how to spot graphs that mislead, in eight illustrated pages. The code is shown on purpose: copy it and change it.

::: {.qnote}
**The whole chapter in one breath:** every ggplot is **data + aes (what goes where) + geom (what shape)**, joined with `+`. Pick the graph by your variables: one number → histogram; number by group → box plot; categories → bar chart; two numbers → scatterplot; over time → line plot.
:::

::: {.qprev}
Chapter 5 summarized data with numbers. Now we draw it, because pictures reveal what numbers hide.
:::

::: {.qproblem}
Show the school board, **in pictures**, whether students in CRMHL schools differ from students in control schools. Each page picks the right graph for one part of that story.
:::



## Page 1: The grammar of graphics

:::: {.qpage}
::: {.qstep}
Building a ggplot is like building a **sandwich**: `ggplot()` is the bread (the data and which column goes where), each `+ geom_...()` adds a layer of filling, and `labs()` adds the toppings.



```{.r}
ggplot(data, aes(x = variable1, y = variable2)) +
  geom_something() +
  labs(x = "Nice x label", y = "Nice y label")
```


:::

::: {.qstep}
Pick the graph from your variables:

| You have… | Use | Geom |
|---|---|---|
| one numeric variable | histogram | `geom_histogram()` |
| a number across groups | box plot | `geom_boxplot()` |
| categories | bar chart | `geom_bar()` |
| two numbers | scatterplot | `geom_point()` |
| change over time | line plot | `geom_line()` |
:::

::: {.qnote}
**The `+` goes at the end of a line**, never at the start of the next one. Load the package first: `library(ggplot2)`.
:::



::: {.qback}
Every graph we make will name the data, decide what goes on each axis, and pick a geom.
:::

::: {.qnext}
Every graph has the same recipe. Next: the first graph for one number, the histogram.
:::
::::

<details class="check"><summary>Sleep (x) vs willingness (y), colored by condition. What are the aesthetics and the geom?</summary><div>aes(x = sleep_hrs, y = help_intent, colour = condition) with geom_point().</div></details>

## Page 2: Histograms: the shape of one variable

:::: {.qpage}
::: {.qstep}
A histogram drops values into bins and counts them:



```{.r}
ggplot(survey, aes(x = sleep_hrs)) +
  geom_histogram(binwidth = 0.5, fill = "#2f86b8", colour = "white") +
  labs(x = "Hours of sleep", y = "Students")
```



![](figures/ch06-p2-1.png)


:::

::: {.qstep}
**Bin width changes the story.** Too wide hides detail; too narrow looks like noise. Try two or three widths.
:::

::: {.qformula}
$$\text{number of bins} \approx \frac{\max - \min}{\text{bin width}}$$

| Symbol | Means | Sleep |
|---|---|---|
| max − min | the range of the data | about 12 − 4 = 8 hours |
| bin width | how wide each bar is | 0.5 hours |
| number of bins | how many bars you get | about 16 |
:::

::: {.qstep}
Describe it in words: **center** (around 8 hours), **spread** (mostly 6 to 10), **shape** (roughly symmetric, one peak) and **unusual values** (a few under 5).
:::



::: {.qback}
A histogram shows what sleep looks like for everyone, before we compare groups.
:::

::: {.qnext}
Histograms show one group's shape. Next: box plots compare groups side by side.
:::
::::

<details class="check"><summary>What four things should you describe about a histogram?</summary><div>Center, spread, shape and unusual values.</div></details>

## Page 3: Box plots: comparing groups

:::: {.qpage}
::: {.qstep}
A box plot shows the median, the middle half and the extremes for each group, side by side. Add the dots so readers see the **real data**:



```{.r}
ggplot(survey, aes(x = condition, y = stigma_post)) +
  geom_jitter(width = 0.15, alpha = 0.25, colour = "#2f86b8") +
  geom_boxplot(width = 0.35, fill = NA, outlier.shape = NA) +
  labs(x = NULL, y = "Stigma after the program")
```



```{.output .warn}
Warning: Removed 36 rows containing non-finite values
(`stat_boxplot()`).
```



```{.output .warn}
Warning: Removed 36 rows containing missing values
(`geom_point()`).
```



![](figures/ch06-p3-1.png)


:::

::: {.qformula}
$$\text{whiskers reach } Q_1 - 1.5 \times IQR \text{ and } Q_3 + 1.5 \times IQR$$

| Symbol | Means | In the picture |
|---|---|---|
| $Q_1, Q_3$ | the 25th and 75th percentiles | bottom and top of the box |
| $IQR$ | $Q_3 - Q_1$ | height of the box |
| $1.5 \times IQR$ | how far whiskers may reach past the box | dots beyond = possible outliers |
:::

::: {.qstep}
`geom_jitter()` spreads the dots sideways a little so they don't pile up. `outlier.shape = NA` stops the box plot from drawing outliers twice.
:::



::: {.qback}
A box plot with dots compares stigma in CRMHL and control schools: CRMHL sits lower.
:::

::: {.qnext}
Box plots are for numbers. Next: bar charts for categories.
:::
::::

<details class="check"><summary>Why add the dots behind a box plot?</summary><div>A box hides how many people there are and how they're spread; dots show the real data.</div></details>

## Page 4: Bar charts: counting categories

:::: {.qpage}
::: {.qstep}
`geom_bar()` counts the rows in each category for you. Putting the categories on the **y**-axis keeps long labels readable:



```{.r}
ggplot(survey, aes(y = home_language)) +
  geom_bar(fill = "#e07b00") +
  labs(x = "Students", y = NULL)
```



![](figures/ch06-p4-1.png)


:::

::: {.qstep}
Two categorical variables? Use `fill =` and `position = "fill"` to compare **percentages**:



```{.r}
ggplot(subset(survey, !is.na(sought_help)), aes(x = condition, fill = factor(sought_help))) +
  geom_bar(position = "fill") +
  scale_fill_manual(values = c("#9aa5b1", "#2f86b8"), labels = c("didn't", "sought help"), name = NULL) +
  labs(x = NULL, y = "Share of students")
```



![](figures/ch06-p4b-1.png)


:::

::: {.qnote}
**Bars start at zero**, always. And sort the bars by size when the categories have no natural order.
:::



::: {.qback}
A bar chart of percentages shows more CRMHL students sought help.
:::

::: {.qnext}
One variable at a time so far. Next: two numbers together in a scatterplot.
:::
::::

<details class="check"><summary>What does position = "fill" do in a bar chart?</summary><div>It stretches every bar to 100%, so you compare percentages instead of counts.</div></details>

## Page 5: Scatterplots: two numbers

:::: {.qpage}
::: {.qstep}
One dot per student. Add a trend line with `geom_smooth()`:



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_jitter(width = 0.05, height = 0.2, alpha = 0.3, colour = "#2f86b8") +
  geom_smooth(method = "lm", colour = "#e07b00") +
  labs(x = "Stigma", y = "Willingness to seek help")
```



```{.output .msg}
`geom_smooth()` using formula = 'y ~ x'
```



```{.output .warn}
Warning: Removed 65 rows containing non-finite values
(`stat_smooth()`).
```



```{.output .warn}
Warning: Removed 65 rows containing missing values
(`geom_point()`).
```



![](figures/ch06-p5-1.png)


:::

::: {.qstep}
`method = "lm"` draws a straight line (Chapter 14); the grey band is its uncertainty. Many students share the same scores, so `geom_jitter()` nudges dots apart, and `alpha` makes overlapping dots darker.
:::



::: {.qback}
A scatterplot shows students with more stigma tend to be less willing, the reason the program targets stigma.
:::

::: {.qnext}
Next: show change over time, and split graphs by group with colors and facets.
:::
::::

<details class="check"><summary>Why use alpha = 0.3 in a scatterplot with 600 points?</summary><div>Semi-transparent dots show where points pile up, instead of a solid blob.</div></details>

## Page 6: Lines, colors and facets

:::: {.qpage}
::: {.qstep}
**Line plots** show change over time. Group means by time and condition, then connect them:



```{.r}
long <- data.frame(condition = rep(c("control", "CRMHL"), each = 2), time = factor(rep(c("Before", "After"), 2), levels = c("Before", "After")),
                   stigma = c(2.94, 2.88, 2.84, 2.45))
ggplot(long, aes(x = time, y = stigma, colour = condition, group = condition)) +
  geom_line(linewidth = 1.3) + geom_point(size = 3) +
  scale_colour_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8")) +
  labs(x = NULL, y = "Mean stigma")
```



![](figures/ch06-p6-1.png)


:::

::: {.qstep}
`colour = condition` splits the data into one line per group. Too many groups to read? Use **facets**: `+ facet_wrap(~ grade)` draws a small panel for each grade.
:::



::: {.qback}
A line plot shows CRMHL stigma dropping after the program while control barely moves.
:::

::: {.qnext}
You can draw anything now. Next: how graphs can mislead, so you don't.
:::
::::

<details class="check"><summary>What does facet_wrap(~ grade) do?</summary><div>Draws a separate small panel for each grade.</div></details>

## Page 7: How graphs mislead

:::: {.qpage}
::: {.qstep}
The same 4-point change, twice:



![](figures/ch06-p7-1.png)



A cut-off axis is like a photo taken from a low angle: a short person looks like a giant.
:::

::: {.qstep}
Also watch for: **cherry-picked time ranges**, **two y-axes** (any two lines can look linked), **3-D and pie charts** (we judge angles badly), and **means without spread** (bars can hide that groups overlap almost completely).
:::



::: {.qback}
We'll keep every axis honest (bars start at 0) so the board isn't misled about the size of the gap.
:::

::: {.qnext}
Last page: make your graph easy to read, then save it.
:::
::::

<details class="check"><summary>A bar chart shows 48% vs 52% with the axis starting at 46%. What's wrong?</summary><div>The truncated axis makes a small 4-point difference look like a tripling.</div></details>

## Page 8: Make it readable, then save it

:::: {.qpage}
::: {.qstep}
Readable graphs have **clear labels with units**, a **sensible order**, **few colors** (and readable without color), and a **title that says the finding** ("CRMHL students reported less stigma"), not just the variables.
:::

::: {.qstep}
Save the last plot to a file:

`ggsave("output/stigma_by_condition.png", width = 6, height = 4, dpi = 300)`

PNG works for documents and slides; PDF or SVG stays sharp at any size.
:::

::: {.qnote}
**Quick look without ggplot:** base R's `hist(x)`, `boxplot(y ~ group)` and `plot(x, y)` are fine for checking data while you work.
:::



::: {.qsolved}
**Problem solved:** four honest, labeled graphs tell the board the story: CRMHL students have lower stigma (box plot), more of them sought help (bar chart), stigma goes with less willingness (scatterplot), and the drop appeared after the program (line plot). Saved with `ggsave()`, they're ready for the slides.
:::

::: {.qnext}
Next chapter: graphs often reveal messy data. Chapter 7 shows how to clean it, step by step.

[Go to Chapter 7 →](07-cleaning.html)
:::
::::

<details class="check"><summary>Which function saves a ggplot to a file?</summary><div>ggsave().</div></details>

## Summary

- **Always plot your data** before trusting a summary number.
- `ggplot(data, aes(x, y)) + geom_...()`: data, aesthetics and geoms, added in layers with `+`.
- **Histograms** show one variable's shape; try several bin widths.
- **Box plots**, **violins** and jittered points compare a numeric variable across groups.
- **Bar charts** show counts or percentages of categories; they must start at zero. `position = "fill"` compares proportions.
- **Scatterplots** show how two numeric variables relate; use transparency and jitter when points overlap.
- **Line plots** show change over time; **color** and **facets** show a third variable.
- Readable graphs have labeled axes with units, big text, purposeful colorblind-friendly colors and a stated sample size.
- Watch for truncated axes, cherry-picked ranges, dual axes, 3-D and pie charts, and means without spread.
- Save with `ggsave()` at 300 dpi or as PDF/SVG.
