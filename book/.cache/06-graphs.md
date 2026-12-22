

A good graph can show in two seconds what a table of numbers hides. In Chapter 5 you saw Anscombe's quartet: four data sets with identical means, SDs and correlations that look completely different once you plot them. That's the first rule of data analysis: **always look at your data.**

This chapter teaches you to draw the graphs you'll use most, with the `ggplot2` package, and to spot graphs that mislead.

## The grammar of graphics

`ggplot2` builds every graph from the same three ingredients:

1. **Data**: the data frame you're plotting.
2. **Aesthetics** (`aes()`): which variable goes where. Which column goes on the x-axis, which on the y-axis, which sets the color.
3. **Geoms**: the kind of marks to draw. Points (`geom_point`), bars (`geom_bar`), boxes (`geom_boxplot`), lines (`geom_line`)...

You add layers with `+`. Here's the template you'll use over and over:



```{.r}
ggplot(data, aes(x = variable1, y = variable2)) +
  geom_something() +
  labs(x = "Nice x label", y = "Nice y label")
```



::: {.box .analogy}
Think of building a graph like building a sandwich. `ggplot()` is the bread (the data and the plan). Each `+ geom_...()` adds a layer of filling. `labs()` and `theme()` are the toppings that make it look good. You can keep adding layers until it's what you want.
:::



```{.r}
library(ggplot2)
survey <- read.csv("school_survey.csv")
```



## Histograms: the shape of one variable

A **histogram** shows how one numeric variable is distributed. It splits the number line into **bins** (intervals) and draws a bar for how many values fall in each.



```{.r}
ggplot(survey, aes(x = sleep_hrs)) +
  geom_histogram(binwidth = 0.5, fill = blue, colour = "white") +
  labs(x = "Hours of sleep", y = "Number of students")
```



![Hours of sleep for 600 students. Most sleep between 7 and 9 hours, with a symmetric, hump-shaped spread.](figures/ch06-hist1-1.png)



### Bin width changes the story

The bin width is your choice, and it matters. Too wide and you blur everything into a few blocks; too narrow and random bumps look like real patterns.



![The same 600 sleep values with very wide, sensible and very narrow bins. Always try a few widths before you trust a shape.](figures/ch06-bins-1.png)



A common starting point is **Sturges' rule**, which suggests about $\log_2(n) + 1$ bins. For 600 students that's about 10 or 11 bins. Treat it as a first guess, then try wider and narrower bins and see which features hold up.

### Describing a shape in words

When you describe a histogram, say:

- **Center**: where's the middle?
- **Spread**: how wide is it?
- **Shape**: symmetric? skewed (a long tail on one side)? **bimodal** (two humps, often a sign of two groups mixed together)?
- **Unusual values**: any values far away from the rest?



```{.r}
ggplot(survey, aes(x = counselor_visits)) +
  geom_histogram(binwidth = 1, fill = orange, colour = "white") +
  labs(x = "Counselor visits this year", y = "Number of students")
```



![Counselor visits are strongly right-skewed: most students made none, a few made many.](figures/ch06-skewhist-1.png)



## Box plots: comparing groups

A **box plot** squeezes a distribution into five numbers: the box runs from the 25th to the 75th percentile (so its length is the IQR), the line inside is the median, and the whiskers reach to the farthest values that aren't unusually far out. Points beyond the whiskers are drawn individually. Box plots shine when you compare groups side by side:



```{.r}
ggplot(survey, aes(x = condition, y = stigma_post)) +
  geom_boxplot(fill = c(grey, blue), width = 0.5, na.rm = TRUE) +
  labs(x = NULL, y = "Stigma after the program (1–5)")
```



![Post-program stigma scores in each condition. The CRMHL box sits lower: students in program schools reported less stigma.](figures/ch06-box-1.png)



### Show the data, not just the box

A box hides how many people are in it and how they're spread out. Adding the raw points (slightly jittered so they don't sit on top of each other) or a **violin** (a smoothed outline of the distribution) shows more:



```{.r}
ggplot(survey, aes(x = condition, y = stigma_post)) +
  geom_violin(fill = "#e8f4f8", colour = NA, na.rm = TRUE) +
  geom_jitter(width = 0.15, height = 0.05, alpha = 0.3, colour = blue, na.rm = TRUE) +
  geom_boxplot(width = 0.12, outlier.shape = NA, fill = NA, na.rm = TRUE) +
  labs(x = NULL, y = "Stigma after the program (1–5)")
```



![The same comparison as a violin plot with every student shown as a dot.](figures/ch06-violin-1.png)



## Bar charts: counting categories

A **bar chart** shows counts (or percentages) for a categorical variable. Use `geom_bar()` when R should count the rows for you:



```{.r}
ggplot(survey, aes(x = home_language)) +
  geom_bar(fill = blue) +
  labs(x = NULL, y = "Number of students")
```



![Number of students by home language.](figures/ch06-bar-1.png)



Use `geom_col()` when you've already calculated the heights yourself. Here we calculate the percentage of students who sought help in each condition, then plot it:



```{.r}
pct <- aggregate(sought_help ~ condition, data = survey, FUN = mean)
pct$percent <- 100 * pct$sought_help
ggplot(pct, aes(x = condition, y = percent)) +
  geom_col(fill = c(grey, blue), width = 0.5) +
  geom_text(aes(label = paste0(round(percent), "%")), vjust = -0.5, size = 5) +
  scale_y_continuous(limits = c(0, 50)) +
  labs(x = NULL, y = "Sought help (%)")
```



![Percentage of students who sought help, by condition.](figures/ch06-col-1.png)



### Two categorical variables

To compare two categorical variables, split each bar by a second variable using `fill`. `position = "dodge"` puts the bars side by side; `position = "fill"` stacks them to 100%, which is best for comparing proportions:



```{.r}
survey$help <- ifelse(survey$sought_help == 1, "Sought help", "Did not")
ggplot(subset(survey, !is.na(help)), aes(x = factor(grade), fill = help)) +
  geom_bar(position = "fill") +
  scale_fill_manual(values = c(grey, blue)) +
  scale_y_continuous(labels = scales::percent) +
  labs(x = "Grade", y = "Share of students", fill = NULL)
```



![Share of students who sought help, within each grade. Stacking to 100% makes groups of different sizes easy to compare.](figures/ch06-bar2-1.png)



::: {.box .mistake}
Bar length shows amount, so a bar chart's y-axis must start at **zero**. A bar chart that starts at 46% can make 48% versus 52% look like a tripling. (Dot plots and line charts can zoom in, as long as the axis is clearly labeled.)
:::

## Scatterplots: two numeric variables

A **scatterplot** puts one numeric variable on each axis, one dot per person. It's the graph for "how do these two variables relate?"



```{.r}
ggplot(survey, aes(x = mhl_post, y = help_intent)) +
  geom_jitter(width = 0.25, height = 0.25, alpha = 0.35, colour = blue, na.rm = TRUE) +
  geom_smooth(method = "lm", se = FALSE, colour = orange, formula = y ~ x, na.rm = TRUE) +
  labs(x = "Mental health knowledge (0–20)", y = "Would seek help (1–7)")
```



![Mental health knowledge and willingness to seek help. Dots are slightly jittered and semi-transparent so overlapping students show up; the line shows the overall trend.](figures/ch06-scat-1.png)



Two tricks make crowded scatterplots readable:

- **Transparency** (`alpha = 0.3`) shows where points pile up.
- **Jitter** (`geom_jitter()`) nudges points that share exactly the same values, which is common with whole-number scales.

`geom_smooth(method = "lm")` adds a straight trend line. You'll learn what that line is in Chapter 14.

## Line plots: change over time

Use lines when the x-axis is time (or another ordered sequence) and you want to show change. Here are the average stigma scores before and after the program, for each condition:



```{.r}
means <- data.frame(
  time = factor(rep(c("Before", "After"), 2), levels = c("Before", "After")),
  condition = rep(c("control", "CRMHL"), each = 2),
  stigma = c(mean(survey$stigma_pre[survey$condition == "control"]),
             mean(survey$stigma_post[survey$condition == "control"], na.rm = TRUE),
             mean(survey$stigma_pre[survey$condition == "CRMHL"]),
             mean(survey$stigma_post[survey$condition == "CRMHL"], na.rm = TRUE)))
ggplot(means, aes(x = time, y = stigma, colour = condition, group = condition)) +
  geom_line(linewidth = 1.3) + geom_point(size = 3.5) +
  scale_colour_manual(values = c(control = grey, CRMHL = blue)) +
  labs(x = NULL, y = "Average stigma (1–5)", colour = NULL)
```



![Average stigma before and after the program. Both groups started at similar levels; stigma fell much more in CRMHL schools.](figures/ch06-line-1.png)



## Showing groups: color and facets

There are two ways to show a third variable. **Color** draws groups on the same panel; **facets** draw a separate small panel for each group with `facet_wrap()`. Facets are often clearer when groups overlap a lot:



```{.r}
ggplot(survey, aes(x = sleep_hrs)) +
  geom_histogram(binwidth = 0.5, fill = blue, colour = "white") +
  facet_wrap(~ grade, labeller = label_both) +
  labs(x = "Hours of sleep", y = "Students")
```



![Sleep hours in each grade, one small panel per grade.](figures/ch06-facet-1.png)



## Making graphs readable

A few small changes make a big difference:

- **Label axes with units**: "Hours of sleep," not `sleep_hrs`. Use `labs()`.
- **Make text big enough** to read on a phone or a projector: `theme_minimal(base_size = 16)`.
- **Use color on purpose**, not for decoration, and choose colors that colorblind readers can tell apart (blue and orange work well; red and green together don't).
- **Sort categories** by size or a meaningful order, not alphabetically by default.
- **Say how many people** are in the graph, in the caption or title.



```{.r}
counts <- as.data.frame(table(survey$home_language))
names(counts) <- c("language", "n")
ggplot(counts, aes(x = reorder(language, n), y = n)) +
  geom_col(fill = blue) + coord_flip() +
  labs(x = NULL, y = "Number of students", title = "Home languages (n = 600)") +
  theme_minimal(base_size = 16)
```



![A tidied-up bar chart: sorted bars, clear labels, readable text and the sample size.](figures/ch06-pretty-1.png)



## How graphs mislead

Graphs persuade, so they're easy to misuse, sometimes on purpose and often by accident. Watch for:

- **Truncated axes** on bar charts, which exaggerate small differences.
- **Cherry-picked time ranges**: showing only the three years when scores rose.
- **Two y-axes** with different scales, which can make any two lines look connected.
- **3-D effects and pie charts**: people judge angles and 3-D areas badly. A sorted bar chart almost always works better.
- **Means without spread**: two bars of averages can hide that the groups overlap almost completely.
- **Unequal bins or areas** that make some categories look bigger than they are.



![The same 4-point difference twice. Starting the axis at 46% (left) makes it look like a tripling.](figures/ch06-trunc-1.png)



::: {.box .fun}
If a graph makes you gasp, check the y-axis before you check your heart rate.
:::

## Saving graphs

`ggsave()` saves the most recent ggplot. Journals usually want at least 300 dots per inch (dpi); PDF and SVG files stay sharp at any size:



```{.r}
ggsave("output/sleep_histogram.png", width = 6, height = 4, dpi = 300)
ggsave("output/sleep_histogram.pdf", width = 6, height = 4)
```



## Quick graphs in base R

R also has simple built-in graph functions. They're handy for a fast look while you're exploring, even if `ggplot2` is better for finished figures:



```{.r}
par(mfrow = c(2, 2), mar = c(4, 4, 2, 1))
hist(survey$sleep_hrs, main = "hist()", xlab = "Sleep")
boxplot(stigma_post ~ condition, data = survey, main = "boxplot()")
plot(survey$mhl_post, survey$help_intent, main = "plot()", xlab = "Knowledge", ylab = "Help")
barplot(table(survey$grade), main = "barplot()")
```



![Base R's quick graphs: a histogram, a box plot by group, a scatterplot and a bar chart.](figures/ch06-baser-1.png)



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
