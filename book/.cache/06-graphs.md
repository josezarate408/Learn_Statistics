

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



::: {.box .code}
This is a pattern, not real code:

- `ggplot(data, aes(x = ..., y = ...))` names the data and says which columns go on which axis. `aes` is short for *aesthetics*: what each column controls.
- `geom_something()` picks the shape to draw: `geom_point()`, `geom_histogram()`, `geom_boxplot()` and so on.
- `labs()` sets the axis labels.
- Each `+` adds a layer. It must go at the **end** of a line, not the start of the next one.
:::


::: {.box .analogy}
Think of building a graph like building a sandwich. `ggplot()` is the bread (the data and the plan). Each `+ geom_...()` adds a layer of filling. `labs()` and `theme()` are the toppings that make it look good. You can keep adding layers until it's what you want.
:::



```{.r}
library(ggplot2)
survey <- read.csv("school_survey.csv")
```



::: {.box .code}
`library(ggplot2)` switches on the graph package (install it once first with `install.packages("ggplot2")`), and `read.csv()` loads the survey.
:::


::: {.box .worked}
**Problem.** You want a scatterplot of sleep (x) against willingness to seek help (y), with points coloured by condition. Name the data, aesthetics and geom, then write the code.

1. **Data**: `survey`.
2. **Aesthetics** (which variable goes where): `x = sleep_hrs`, `y = help_intent`, `colour = condition`.
3. **Geom** (what shape draws each row): points, `geom_point()`.



```{.r}
ggplot(subset(survey, !is.na(help_intent)), aes(x = sleep_hrs, y = help_intent, colour = condition)) +
  geom_point(alpha = 0.5)
```



![](figures/ch06-wk-grammar-1.png)



**The code:**

`colour = condition` inside `aes()` colours each dot by group; `alpha = 0.5` makes dots half see-through.


**Answer:** Every ggplot is data + aesthetics + geom, added together with `+`.
:::

## Histograms: the shape of one variable

A **histogram** shows how one numeric variable is distributed. It splits the number line into **bins** (intervals) and draws a bar for how many values fall in each.

::: {.box .analogy}
Think of sorting coins into jars by year: one jar for 2010–2014, one for 2015–2019, and so on. Line the jars up and look at how full each one is. A histogram does that with numbers: the jars are the **bins**, and the bar heights show how many values landed in each.

**Remember:** a histogram is jars of values, lined up so you can see the shape.
:::



```{.r}
ggplot(survey, aes(x = sleep_hrs)) +
  geom_histogram(binwidth = 0.5, fill = blue, colour = "white") +
  labs(x = "Hours of sleep", y = "Number of students")
```



![Hours of sleep for 600 students. Most sleep between 7 and 9 hours, with a symmetric, hump-shaped spread.](figures/ch06-hist1-1.png)



::: {.box .code}
Here's what each part does:

- `aes(x = sleep_hrs)`: a histogram needs only an x variable; R counts the y for you.
- `geom_histogram(binwidth = 0.5, ...)` makes bins half an hour wide. `fill` colours the bars and `colour = "white"` outlines them so they don't blur together. (`blue` is a colour code stored at the start of the chapter.)
- `labs()` names the axes.
:::


::: {.box .worked}
**Problem.** Ten students' sleep hours: 6.0, 6.5, 7.0, 7.2, 7.5, 7.8, 8.0, 8.1, 8.6, 9.4. Make a histogram by hand with 1-hour bins starting at 6.

1. Bin 6–7: 6.0, 6.5 → **2**. (A value exactly on the edge, like 7.0, goes in the next bin.)
2. Bin 7–8: 7.0, 7.2, 7.5, 7.8 → **4**.
3. Bin 8–9: 8.0, 8.1, 8.6 → **3**.
4. Bin 9–10: 9.4 → **1**.
5. Draw bars of heights 2, 4, 3, 1. Check: $2 + 4 + 3 + 1 = 10$.



```{.r}
sl <- data.frame(h = c(6.0, 6.5, 7.0, 7.2, 7.5, 7.8, 8.0, 8.1, 8.6, 9.4))
ggplot(sl, aes(h)) + geom_histogram(breaks = 6:10, closed = "left", fill = blue, colour = "white") + labs(x = "Sleep (hours)", y = "Students")
```



![](figures/ch06-wk-hist-1.png)



**The code:**

`breaks = 6:10` sets the bin edges at 6, 7, 8, 9, 10, and `closed = "left"` puts a value like 7.0 in the 7–8 bin.


**Answer:** The peak is in the 7–8 hour bin, with a few students on each side.
:::

### Bin width changes the story

The bin width is your choice, and it matters. Too wide and you blur everything into a few blocks; too narrow and random bumps look like real patterns.

::: {.box .analogy}
Bin width is like the zoom on a camera. Zoom out too far (wide bins) and every face in the crowd blurs together. Zoom in too close (narrow bins) and you're staring at pores and freckles that don't tell you anything about the crowd. Try a few zoom levels before you decide what the picture shows.

**Remember:** too wide hides the shape; too narrow invents bumps.
:::



![The same 600 sleep values with very wide, sensible and very narrow bins. Always try a few widths before you trust a shape.](figures/ch06-bins-1.png)



A common starting point is **Sturges' rule**, which suggests about $\log_2(n) + 1$ bins. For 600 students that's about 10 or 11 bins. Treat it as a first guess, then try wider and narrower bins and see which features hold up.

::: {.box .worked}
**Problem.** Using the same ten sleep values, redraw with 2-hour bins (6–8, 8–10). What changes?

1. Bin 6–8: 6.0, 6.5, 7.0, 7.2, 7.5, 7.8 → 6.
2. Bin 8–10: 8.0, 8.1, 8.6, 9.4 → 4.
3. Only two bars: the peak around 7–8 hours and the lone 9.4 disappear into wide bins.

**Answer:** Wider bins hide detail; very narrow bins make noise look like bumps. Try a few widths before choosing.
:::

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



::: {.box .code}
Same recipe as before, with `binwidth = 1` because visits are whole numbers.
:::


::: {.box .worked}
**Problem.** A histogram of counselor visits has a tall bar at 0, shorter bars at 1, 2 and 3, and a few tiny bars stretching out to 20. Describe it with the four Ss: shape, center, spread, strange things.

1. **Shape**: one peak at 0, long tail to the right → **right-skewed**.
2. **Center**: most students are at 0–2 visits, so the median is low (likely 0 or 1).
3. **Spread**: wide, from 0 to 20.
4. **Strange**: a few students with 15–20 visits, worth checking (real high users, or data errors?).

**Answer:** Right-skewed, centered near 0–1 visits, spread out to 20, with a handful of extreme values. Use the median, not the mean, to summarize it.
:::

## Box plots: comparing groups

A **box plot** squeezes a distribution into five numbers: the box runs from the 25th to the 75th percentile (so its length is the IQR), the line inside is the median, and the whiskers reach to the farthest values that aren't unusually far out. Points beyond the whiskers are drawn individually. Box plots shine when you compare groups side by side:

::: {.box .analogy}
A box plot is a summary of a race at a glance. The line in the box is the runner who finished in the middle. The box holds the middle half of the runners. The whiskers stretch to the fastest and slowest regular finishers, and the dots are the unusual ones: the sprinter who flew and the runner who stopped for lunch.

**Remember:** line = median, box = middle half, whiskers = the regular range, dots = the unusual ones.
:::



```{.r}
ggplot(survey, aes(x = condition, y = stigma_post)) +
  geom_boxplot(fill = c(grey, blue), width = 0.5, na.rm = TRUE) +
  labs(x = NULL, y = "Stigma after the program (1–5)")
```



![Post-program stigma scores in each condition. The CRMHL box sits lower: students in program schools reported less stigma.](figures/ch06-box-1.png)



::: {.box .code}
Here's what each part does:

- `aes(x = condition, y = stigma_post)`: one box per condition.
- `geom_boxplot()` draws the boxes. `fill` colours the two boxes, `width` makes them narrower, and `na.rm = TRUE` quietly skips missing scores.
- `x = NULL` in `labs()` removes the x-axis title, since the group names say enough.
:::


::: {.box .worked}
**Problem.** Draw a box plot by hand for quiz scores 2, 5, 6, 6, 7, 8, 8, 9, 10, 18.

1. Five-number summary (R's default quantiles): min 2, Q1 = 6, median = $(7 + 8)/2 = 7.5$, Q3 = 8.75, max 18.
2. IQR $= 8.75 - 6 = 2.75$. Fences: lower $6 - 1.5 \times 2.75 = 1.875$; upper $8.75 + 1.5 \times 2.75 = 12.875$.
3. 18 is above the upper fence → plotted as a separate dot (an outlier). The whisker stops at 10, the largest value inside the fence. 2 is inside the lower fence, so the lower whisker reaches 2.



```{.r}
q <- data.frame(s = c(2, 5, 6, 6, 7, 8, 8, 9, 10, 18))
quantile(q$s)
```



```{.output}
   0%   25%   50%   75%  100% 
 2.00  6.00  7.50  8.75 18.00 
```



```{.r}
ggplot(q, aes(x = s, y = "")) + geom_boxplot(fill = blue, alpha = 0.4, width = 0.4) + labs(x = "Quiz score", y = NULL)
```



![](figures/ch06-wk-box-1.png)



**The code:**

`quantile()` prints the five-number summary; `y = ""` draws a single sideways box.


**Answer:** Box from 6 to 8.75, line at 7.5, whiskers to 2 and 10, and a dot at 18.
:::

### Show the data, not just the box

A box hides how many people are in it and how they're spread out. Adding the raw points (slightly jittered so they don't sit on top of each other) or a **violin** (a smoothed outline of the distribution) shows more:

::: {.box .analogy}
A box plot is like a restaurant's star rating; the dots are the individual reviews. Four stars from 3 reviews and four stars from 3,000 reviews look identical as a rating. Showing the points lets readers see how many people are behind the summary and how they're spread.

**Remember:** when you can, show the reviews, not just the rating.
:::



```{.r}
ggplot(survey, aes(x = condition, y = stigma_post)) +
  geom_violin(fill = "#e8f4f8", colour = NA, na.rm = TRUE) +
  geom_jitter(width = 0.15, height = 0.05, alpha = 0.3, colour = blue, na.rm = TRUE) +
  geom_boxplot(width = 0.12, outlier.shape = NA, fill = NA, na.rm = TRUE) +
  labs(x = NULL, y = "Stigma after the program (1–5)")
```



![The same comparison as a violin plot with every student shown as a dot.](figures/ch06-violin-1.png)



::: {.box .code}
Three layers on top of each other:

- `geom_violin()` draws the smooth shape of each distribution. `colour = NA` removes its outline.
- `geom_jitter()` draws every student as a dot, nudged slightly sideways (`width`) and up/down (`height`) so dots don't hide each other. `alpha = 0.3` makes them see-through.
- `geom_boxplot(width = 0.12, outlier.shape = NA, fill = NA)` adds a thin, hollow box without separate outlier dots, since every point is already shown.
:::


::: {.box .worked}
**Problem.** Two classes both have median 7 and the same box, but class A has 30 students and class B has 4. Why add the raw points?

1. A box plot of 4 students uses only 4 numbers, but looks just as "solid" as a box for 30.
2. Adding jittered points shows how many students sit behind each box and where they cluster.

**Answer:** Add `geom_jitter()` (or use a violin plus points) so readers can see sample size and any gaps or clusters the box hides.
:::

## Bar charts: counting categories

A **bar chart** shows counts (or percentages) for a categorical variable. Use `geom_bar()` when R should count the rows for you:

::: {.box .analogy}
A bar chart is a tally on a whiteboard turned into bars. Each category gets one bar, and its height is the number of tally marks.

**Remember:** bar charts count categories; histograms show the shape of numbers.
:::



```{.r}
ggplot(survey, aes(x = home_language)) +
  geom_bar(fill = blue) +
  labs(x = NULL, y = "Number of students")
```



![Number of students by home language.](figures/ch06-bar-1.png)



::: {.box .code}
`geom_bar()` counts the rows in each category for you, so you only give an x variable.
:::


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



::: {.box .code}
Here's what each part does:

- `aggregate(sought_help ~ condition, data = survey, FUN = mean)` averages `sought_help` (1 = yes, 0 = no) for each condition: the proportion who sought help.
- `pct$percent <- 100 * ...` turns proportions into percentages.
- `geom_col()` draws bars whose heights you supply (`y = percent`).
- `geom_text(aes(label = ...), vjust = -0.5)` writes the percentage just above each bar. `paste0(round(percent), "%")` glues the rounded number to a % sign.
- `scale_y_continuous(limits = c(0, 50))` makes the y-axis run from 0 to 50.
:::


::: {.box .worked}
**Problem.** A class of 20 picks a favorite lunch: pizza 8, tacos 6, salad 2, pasta 4. Make the bar chart and give each bar's percentage.

1. Percentages: pizza $8/20 = 40\%$, tacos 30%, pasta 20%, salad 10%.
2. Order bars from most to least popular so the pattern is easy to read.



```{.r}
lunch <- data.frame(food = c("pizza", "tacos", "pasta", "salad"), n = c(8, 6, 4, 2))
ggplot(lunch, aes(reorder(food, -n), n)) + geom_col(fill = blue) + labs(x = NULL, y = "Students")
```



![](figures/ch06-wk-bar-1.png)



**The code:**

`reorder(food, -n)` sorts the bars from largest to smallest count (the minus flips the order).


**Answer:** Pizza 40%, tacos 30%, pasta 20%, salad 10%.
:::

### Two categorical variables

To compare two categorical variables, split each bar by a second variable using `fill`. `position = "dodge"` puts the bars side by side; `position = "fill"` stacks them to 100%, which is best for comparing proportions:

::: {.box .analogy}
`position = "dodge"` is like a team photo with each team standing side by side: easy to compare **counts**. `position = "fill"` is like a pie cut into a bar: each bar adds up to 100%, which makes it easy to compare **shares** even when the groups are different sizes.

**Remember:** dodge to compare counts; fill to compare percentages.
:::



```{.r}
survey$help <- ifelse(survey$sought_help == 1, "Sought help", "Did not")
ggplot(subset(survey, !is.na(help)), aes(x = factor(grade), fill = help)) +
  geom_bar(position = "fill") +
  scale_fill_manual(values = c(grey, blue)) +
  scale_y_continuous(labels = scales::percent) +
  labs(x = "Grade", y = "Share of students", fill = NULL)
```



![Share of students who sought help, within each grade. Stacking to 100% makes groups of different sizes easy to compare.](figures/ch06-bar2-1.png)



::: {.box .code}
Here's what each part does:

- The first line makes a text column: "Sought help" if `sought_help` is 1, otherwise "Did not".
- `subset(survey, !is.na(help))` drops students with no answer.
- `aes(x = factor(grade), fill = help)`: one bar per grade (`factor()` treats grade as a category), coloured by help-seeking.
- `position = "fill"` stretches every bar to 100%, so each bar shows shares.
- `scale_fill_manual(values = ...)` picks the two colours, and `scales::percent` labels the y-axis as percentages.
:::


::: {.box .mistake}
Bar length shows amount, so a bar chart's y-axis must start at **zero**. A bar chart that starts at 46% can make 48% versus 52% look like a tripling. (Dot plots and line charts can zoom in, as long as the axis is clearly labeled.)
:::

::: {.box .worked}
**Problem.** In grade 6, 12 of 40 students sought help; in grade 8, 15 of 30 did. Which grade sought help more, and how should you plot it?

1. Raw counts say grade 8 (15 vs 12), but the grades are different sizes.
2. Percentages: grade 6 $12/40 = 30\%$; grade 8 $15/30 = 50\%$.
3. Plot **percentages** (a filled bar with `position = "fill"`), not counts.

**Answer:** Grade 8 sought help more often: 50% vs 30%. Compare groups of different sizes with proportions.
:::

## Scatterplots: two numeric variables

A **scatterplot** puts one numeric variable on each axis, one dot per person. It's the graph for "how do these two variables relate?"

::: {.box .analogy}
A scatterplot is a map of the class. Each student is a pin placed by two coordinates, such as hours studied (left to right) and score (bottom to top). Step back and you can see whether the pins form a trail going up, going down or just a crowd.

**Remember:** one dot per person, placed by two numbers.
:::



```{.r}
ggplot(survey, aes(x = mhl_post, y = help_intent)) +
  geom_jitter(width = 0.25, height = 0.25, alpha = 0.35, colour = blue, na.rm = TRUE) +
  geom_smooth(method = "lm", se = FALSE, colour = orange, formula = y ~ x, na.rm = TRUE) +
  labs(x = "Mental health knowledge (0–20)", y = "Would seek help (1–7)")
```



![Mental health knowledge and willingness to seek help. Dots are slightly jittered and semi-transparent so overlapping students show up; the line shows the overall trend.](figures/ch06-scat-1.png)



::: {.box .code}
Here's what each part does:

- `geom_jitter()` draws the dots with a little random nudge, because many students share the same scores.
- `geom_smooth(method = "lm", se = FALSE)` adds a straight trend line (`lm` = linear model) without its shaded uncertainty band. `formula = y ~ x` just says "y depends on x."
:::


Two tricks make crowded scatterplots readable:

- **Transparency** (`alpha = 0.3`) shows where points pile up.
- **Jitter** (`geom_jitter()`) nudges points that share exactly the same values, which is common with whole-number scales.

`geom_smooth(method = "lm")` adds a straight trend line. You'll learn what that line is in Chapter 14.

::: {.box .worked}
**Problem.** Plot hours studied against quiz score for (1, 2), (2, 4), (3, 5), (4, 4), (5, 5), and describe what you see.



```{.r}
d5 <- data.frame(hours = 1:5, score = c(2, 4, 5, 4, 5))
ggplot(d5, aes(hours, score)) + geom_point(size = 3, colour = blue) + labs(x = "Hours studied", y = "Quiz score")
```



![](figures/ch06-wk-scatter-1.png)



**The code:**

One dot per row; `size = 3` makes the dots bigger.


1. Direction: upward.
2. Form: rises quickly, then levels off around 4–5.
3. Strength: fairly strong (Chapter 5 found $r = 0.77$).

**Answer:** A positive relationship that flattens out: extra hours help less after about three.
:::

## Line plots: change over time

Use lines when the x-axis is time (or another ordered sequence) and you want to show change. Here are the average stigma scores before and after the program, for each condition:

::: {.box .analogy}
A line plot is like a growth chart on a doorframe: marks at different ages, joined up to show the path. Lines say "these points are connected in order," so use them when the x-axis is time or another sequence, not for unrelated categories.

**Remember:** lines connect points in order; they're for change over time.
:::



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



::: {.box .code}
Here's what each part does:

- The `data.frame()` builds a 4-row table of averages:
    - `time` repeats Before/After twice, made a factor so Before is drawn first.
    - `condition` repeats each group twice.
    - `stigma` holds four means. `survey$stigma_pre[survey$condition == "control"]` picks control students' pre-test scores before averaging them.
- In `ggplot()`, `colour = condition` gives each group its own colour and `group = condition` tells R which points to join with a line.
- `geom_line()` draws the lines and `geom_point()` the dots; `scale_colour_manual()` sets the colours.
:::


::: {.box .worked}
**Problem.** Average stigma in CRMHL schools was 2.9 before, 2.5 after and 2.6 six months later. Plot the trend and describe it.



```{.r}
tr <- data.frame(time = factor(c("Before", "After", "6 months"), levels = c("Before", "After", "6 months")), stigma = c(2.9, 2.5, 2.6))
ggplot(tr, aes(time, stigma, group = 1)) + geom_line(colour = blue, linewidth = 1.2) + geom_point(size = 3) + labs(x = NULL, y = "Mean stigma")
```



![](figures/ch06-wk-line-1.png)



**The code:**

`factor(..., levels = ...)` keeps the time points in order, and `group = 1` tells R all three points belong to one line.


**Answer:** Stigma drops 0.4 after the program, then creeps up 0.1. Lines suit values measured in order over time.
:::

## Showing groups: color and facets

There are two ways to show a third variable. **Color** draws groups on the same panel; **facets** draw a separate small panel for each group with `facet_wrap()`. Facets are often clearer when groups overlap a lot:

::: {.box .analogy}
**Color** is everyone in one group photo, wearing team shirts. **Facets** are separate photos, one per team, laid side by side. If the group photo is too crowded to see anyone, take separate photos.

**Remember:** color = one crowded picture; facets = several tidy pictures.
:::



```{.r}
ggplot(survey, aes(x = sleep_hrs)) +
  geom_histogram(binwidth = 0.5, fill = blue, colour = "white") +
  facet_wrap(~ grade, labeller = label_both) +
  labs(x = "Hours of sleep", y = "Students")
```



![Sleep hours in each grade, one small panel per grade.](figures/ch06-facet-1.png)



::: {.box .code}
`facet_wrap(~ grade)` draws a separate small histogram for each grade. `labeller = label_both` labels the panels "grade: 6" rather than just "6".
:::


::: {.box .worked}
**Problem.** You want to compare the distribution of sleep across 3 grades and 2 conditions (6 groups). Which approach is clearer: 6 colours on one histogram, or small panels?

1. Six overlapping coloured histograms are hard to read.
2. **Facets** draw one small panel per group on the same axes, so you compare shapes directly.



```{.r}
ggplot(survey, aes(sleep_hrs)) + geom_histogram(binwidth = 0.5, fill = blue, colour = "white") + facet_grid(condition ~ grade) + labs(x = "Sleep (hours)", y = NULL)
```



![](figures/ch06-wk-facet-1.png)



**The code:**

`facet_grid(condition ~ grade)` makes a grid of panels: rows for conditions, columns for grades.


**Answer:** Use `facet_grid()` or `facet_wrap()` when there are more than two or three groups.
:::

## Making graphs readable

A few small changes make a big difference:

::: {.box .analogy}
A graph is a road sign. Drivers have a second or two to understand it, so it needs a clear label, big enough text and no clutter. If someone has to squint or ask what an axis means, the sign has failed.

**Remember:** label everything, make it big, cut the clutter.
:::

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



::: {.box .code}
Here's what each part does:

- `table()` counts each language and `as.data.frame()` turns the counts into a table with two columns, which `names()` renames to `language` and `n`.
- `reorder(language, n)` sorts the bars by count.
- `coord_flip()` turns the chart sideways so long labels are easy to read.
- `title` in `labs()` adds a title, and `theme_minimal(base_size = 16)` uses a clean look with larger text.
:::


::: {.box .worked}
**Problem.** A graph has axis labels `help_intent` and `cond`, a grey background and tiny text. List four fixes.

1. Replace code names with words: "Willingness to seek help (1–7)" and "Condition", using `labs()`.
2. Add a title that states the finding, e.g. "CRMHL students were more willing to seek help."
3. Use a clean theme and larger text: `theme_minimal(base_size = 16)`.
4. Use colours that are colour-blind friendly and keep them consistent across graphs.

**Answer:** Clear labels with units, a message title, readable text, sensible colours.
:::

## How graphs mislead

Graphs persuade, so they're easy to misuse, sometimes on purpose and often by accident. Watch for:

::: {.box .analogy}
A truncated y-axis is like a photo taken from a low angle: a short person can look like a giant. The person didn't change; the camera angle did. Always check where the y-axis starts before you judge how big a difference is.

**Remember:** check the axis before you believe the size of a gap.
:::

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

::: {.box .worked}
**Problem.** A bar chart shows means of 4.5 and 5.1, with the y-axis running from 4.4 to 5.2. How much bigger does the second bar **look**, and how much bigger is it really?

1. Bar heights above 4.4: $4.5 - 4.4 = 0.1$ and $5.1 - 4.4 = 0.7$. The second bar looks $0.7/0.1 = 7$ times taller.
2. Real ratio: $5.1/4.5 = 1.13$, about 13% bigger.

**Answer:** It looks 7× bigger but is only 13% bigger. Bars should start at zero (or at the scale's minimum, with that stated clearly).
:::

## Saving graphs

`ggsave()` saves the most recent ggplot. Journals usually want at least 300 dots per inch (dpi); PDF and SVG files stay sharp at any size:



```{.r}
ggsave("output/sleep_histogram.png", width = 6, height = 4, dpi = 300)
ggsave("output/sleep_histogram.pdf", width = 6, height = 4)
```



::: {.box .code}
Here's what each part does:

- `ggsave()` saves the last plot you made. The file ending (.png, .pdf) sets the format.
- `width` and `height` are in inches; `dpi = 300` sets the sharpness for PNGs.
:::


::: {.box .worked}
**Problem.** Save your last plot as a 6 × 4 inch PNG good enough for a slide.



```{.r}
p <- ggplot(survey, aes(sleep_hrs)) + geom_histogram(binwidth = 0.5)
ggsave("figures/sleep_hist.png", p, width = 6, height = 4, dpi = 300)
```



**The code:**

Storing the plot as `p` lets you pass it to `ggsave()` by name.


**Answer:** `ggsave()` with width, height and `dpi = 300` gives a sharp image. Save into a `figures/` folder inside your project.
:::

## Quick graphs in base R

R also has simple built-in graph functions. They're handy for a fast look while you're exploring, even if `ggplot2` is better for finished figures:

::: {.box .analogy}
Base R graphs are a quick phone snapshot; ggplot2 is a properly framed photo. Use the snapshot to see what's there while exploring, and the framed photo for anything you'll show other people.

**Remember:** base R to explore, ggplot2 to present.
:::



```{.r}
par(mfrow = c(2, 2), mar = c(4, 4, 2, 1))
hist(survey$sleep_hrs, main = "hist()", xlab = "Sleep")
boxplot(stigma_post ~ condition, data = survey, main = "boxplot()")
plot(survey$mhl_post, survey$help_intent, main = "plot()", xlab = "Knowledge", ylab = "Help")
barplot(table(survey$grade), main = "barplot()")
```



![Base R's quick graphs: a histogram, a box plot by group, a scatterplot and a bar chart.](figures/ch06-baser-1.png)



::: {.box .code}
Here's what each part does:

- `par(mfrow = c(2, 2))` splits the picture into 2 × 2 panels; `mar` sets the margin sizes.
- `hist()` draws a histogram, `boxplot(y ~ group, data = ...)` one box per group, `plot(x, y)` a scatterplot and `barplot(table(...))` a bar chart of counts.
- `main`, `xlab` and `ylab` set the title and axis labels.
:::


::: {.box .worked}
**Problem.** You just want a quick look at sleep and its link with help-seeking, without ggplot.



```{.r}
par(mfrow = c(1, 2))
hist(survey$sleep_hrs, main = "Sleep", xlab = "Hours")
plot(survey$sleep_hrs, survey$help_intent, xlab = "Sleep", ylab = "Willingness")
```



![](figures/ch06-wk-base-1.png)



**The code:**

`par(mfrow = c(1, 2))` puts two plots side by side; `hist()` and `plot()` draw them with one line each.


**Answer:** `hist()`, `boxplot()` and `plot()` are great for a 5-second check; use ggplot for graphs you'll share.
:::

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
