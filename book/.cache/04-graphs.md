
A good graph shows in a second what a table hides: the shape of the data, how groups compare and whether something has gone wrong. This chapter teaches **ggplot2**, R's graphing package, one piece at a time, then uses it for every graph a researcher needs.

::: {.qnote}
**The whole chapter in one breath:** a ggplot is built in **layers**. Start with the data and say which column goes on which axis (**aesthetics**), then add shapes (**geoms**) and finish with labels and a **theme**. Pick the graph by your variables: scatterplots for two numbers, histograms, box plots and density plots for one number, and bar or line graphs for means.
:::

::: {.qprev}
Chapter 3 placed single values inside a distribution. Chapter 4 draws whole distributions, and comparisons between groups.
:::

::: {.qkey}
| Word | In plain words |
|---|---|
| ggplot2 | R's most popular graphing package. You build each graph in layers. |
| layer | one piece of a graph, added with `+`. |
| geom | the shape that shows the data: points, bars, lines, boxes. |
| aesthetic (`aes()`) | which column controls which visual property: x position, y position, color, size. |
| stat | the calculation behind a geom, like counting values for a histogram. |
| overplotting | dots piling on top of each other so you can't see how many there are. |
| theme | the look of everything that isn't data: background, fonts, gridlines. |
| error bar | a line showing the uncertainty around a mean, usually its 95% confidence interval. |
:::

::: {.qproblem}
**Show the CRMHL program's results in pictures.** By the end of the chapter we'll have a set of clear, honest graphs of stigma, willingness and sleep.
:::

## Page 1: Introducing ggplot2: the anatomy of a plot



:::: {.qpage}
::: {.qstep}
Every graph has the same parts, whatever it shows:

- **Data:** the table of numbers behind it.
- **Axes:** which variable goes left–right (x) and up–down (y).
- **Shapes:** the dots, bars or lines that show the data.
- **Labels:** axis titles, a title, a legend.
- **The look:** background, gridlines, fonts.

**ggplot2** is an R **package** (an add-on toolkit) for making graphs. It lets you build a graph by adding these parts one at a time. The "gg" stands for "grammar of graphics": the idea that every graph is made of the same building blocks, the way every sentence is made of nouns and verbs.
:::

::: {.qstep}
Think of it like making a **sandwich**: the bread first (the data and the axes), then each filling as a separate layer, then the toppings (labels and look). Each `+` adds one layer:



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent))
```



![](figures/ch04-n04_build1-1.png)



**Reading the code, piece by piece:**

- `ggplot(...)` starts a new graph.
- `survey` is the data: our table with one row per student.
- `aes(...)` stands for **aesthetics**: it says which columns go where. Here `x = stigma_post` puts each student's stigma score (after the program) along the bottom, and `y = help_intent` puts their willingness to seek help up the side.

- **What this means:** just the bread. R knows the data and the axes, but nothing is drawn yet: we haven't told it **what shape** to draw.
:::

::: {.qstep}
Add the filling: a layer of points. `geom_point()` means "draw one dot per student." **Geom** is short for geometric object: the shape used to show the data.



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_point()
```



![](figures/ch04-n04_build2-1.png)



Add the toppings: labels. `labs()` sets the axis titles, so readers know what each axis measures and on what scale (stigma runs from 1 to 5, willingness from 1 to 7).



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_point() +
  labs(x = "Stigma (1–5)", y = "Willingness to seek help (1–7)")
```



![](figures/ch04-n04_build3-1.png)



- **Why it helps:** you never start over. To change a graph, you add, remove or swap one layer.
:::

::: {.qnote}
**Remember:** the `+` goes at the **end** of a line, never at the start of the next one. Otherwise R thinks the graph is finished.
:::

::: {.qnote}
**A message you'll see often:** "Removed 65 rows containing missing values." That's R telling you some students skipped the question, so it left them out of the graph. It's a note, not an error. (We hide it in the rest of this chapter.)
:::
::: {.qnext}
Every ggplot is built from layers: data, aesthetics and geoms. Next: a closer look at the geoms (the shapes) and aesthetics (what each variable controls).
:::
::::

<details class="check"><summary>Your ggplot shows axes but no data. What did you forget?</summary><div>A geom layer, such as <code>+ geom_point()</code>.</div></details>

## Page 2: Geometric objects (geoms) and aesthetics

::: {.qwords}
**New words on this page**

- **Scatterplot:** A graph with one dot per person, placing two measurements against each other.
:::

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



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent, colour = condition)) +
  geom_point()
```



![](figures/ch04-n04_aes-1.png)



**Reading the code:** it's the scatterplot from the last page, with one addition inside `aes()`: `colour = condition`. (R accepts both the British spelling `colour` and the American `color`.)

- **What this means:** `colour = condition` tells R to color each dot by its student's condition (control or CRMHL), and to add a **legend**, the little key that says which color is which.
- **Why it helps:** one more column of information, shown without another graph.
:::

::: {.qstep}
**Inside or outside `aes()`?** This is the most common mix-up.

- **Inside** `aes()`: the color **depends on the data**. `aes(colour = condition)` → one color per condition.
- **Outside** `aes()`: the color is **fixed**. `geom_point(colour = "blue")` → every dot blue.



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_point(colour = "#2f86b8", size = 2)
```



![](figures/ch04-n04_fixed-1.png)



- **Reading the code:** `"#2f86b8"` is a **hex code**, a precise way to name a color (this one is a medium blue); plain names like `"blue"` work too. `size = 2` makes every dot a bit bigger than the default.
- **Watch out:** writing `aes(colour = "blue")` makes R treat "blue" as a category name, so you get a legend that says "blue" and dots that are red.
:::
::: {.qnext}
You can pick a shape and map variables onto it. Next: the full ggplot() recipe, including the summaries (stats) a geom can calculate for you.
:::
::::

<details class="check"><summary>You want every bar in a histogram to be orange. Inside or outside aes()?</summary><div>Outside: <code>geom_histogram(fill = "orange")</code>. Inside <code>aes()</code> is only for colors that depend on a column.</div></details>

## Page 3: The anatomy of the ggplot() function, and stats

::: {.qwords}
**New words on this page**

- **Histogram:** A bar graph showing how many values fall in each range.
:::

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



```{.r}
p <- ggplot(survey, aes(x = sleep_hrs))
p + geom_histogram(binwidth = 0.5, fill = "#2f86b8", colour = "white")
```



![](figures/ch04-n04_obj-1.png)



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



```{.r}
ggplot(survey, aes(x = condition, y = help_intent)) +
  stat_summary(fun = mean, geom = "point", size = 4, colour = "#e07b00")
```



![](figures/ch04-n04_stat-1.png)


:::
::: {.qnext}
You know the recipe. Now we use it, starting with the graph for **two** numbers: the scatterplot.
:::
::::

<details class="check"><summary>Why don't you need to count students yourself before drawing a histogram?</summary><div>Because <code>geom_histogram()</code> has a built-in stat that counts the values in each bin.</div></details>

## Page 4: Graphing relationships: the scatterplot

::: {.qwords}
**New words on this page**

- **Slope:** How much the predicted outcome changes when the predictor goes up by 1.
- **Standard error (SE):** How much an estimate would wobble from sample to sample: its typical error.
:::

:::: {.qpage}
::: {.qstep}
**Simple scatterplot.** One dot per student: stigma across, willingness up.



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_jitter(width = 0.1, height = 0.15, alpha = 0.3) +
  labs(x = "Stigma (1–5)", y = "Willingness (1–7)")
```



![](figures/ch04-n04_sc1-1.png)



- **How to read a scatterplot:** each dot is one student. Find a dot, look straight down to read their stigma score, then straight left to read their willingness.
- **What this means:** the cloud slopes downhill. Students with more stigma tend to be less willing to seek help.
- **Why it helps:** you see the direction, the strength and any odd students in one glance.
:::

::: {.qstep}
**Adding a line.** `geom_smooth()` draws the trend through the cloud.



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_jitter(width = 0.1, height = 0.15, alpha = 0.25) +
  geom_smooth(method = "lm", colour = "#e07b00") +
  labs(x = "Stigma (1–5)", y = "Willingness (1–7)")
```



![](figures/ch04-n04_sc2-1.png)



- **What this means:** `method = "lm"` draws the **straight** best-fit line ("lm" stands for "linear model"; Chapter 6 explains how the line is chosen). The grey band shows its uncertainty: narrow where there are lots of students, wider at the ends.
- **Tip:** leave out `method = "lm"` and R draws a flexible curve instead, which is useful for checking whether a straight line is fair.
:::

::: {.qstep}
**Grouped scatterplot.** Add `colour =` to split the dots **and** the lines by group:



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent, colour = condition)) +
  geom_jitter(width = 0.1, height = 0.15, alpha = 0.3) +
  geom_smooth(method = "lm", se = FALSE, linewidth = 1.2) +
  scale_colour_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8")) +
  labs(x = "Stigma (1–5)", y = "Willingness (1–7)", colour = NULL)
```



![](figures/ch04-n04_sc3-1.png)



**Reading the new pieces of code:** `se = FALSE` hides the grey uncertainty bands so the two lines are easier to compare (se = standard error). `linewidth = 1.2` makes the lines thicker. `scale_colour_manual()` picks the colors yourself instead of using R's defaults: grey for control, blue for CRMHL. `colour = NULL` inside `labs()` removes the legend's title.

- **What this means:** two roughly parallel lines, with CRMHL higher. At **any** stigma level, CRMHL students tend to be more willing.
- **Why it helps:** you can see whether a relationship is the same in every group, or different.
:::
::: {.qnext}
Real scatterplots often have a problem: dots piled on top of each other. Next: how to fix it.
:::
::::

<details class="check"><summary>What does adding <code>colour = condition</code> inside aes() do to geom_smooth()?</summary><div>It fits a separate line for each condition, in its own color.</div></details>

## Page 5: Avoiding overplotting

:::: {.qpage}
::: {.qstep}
Stigma and willingness are whole or half points, so many students share **exactly** the same pair of scores. Their dots land on top of each other:



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent)) + geom_point()
```



![](figures/ch04-n04_over1-1.png)



- **What this means:** one dot might be 1 student or 20. You can't tell.
- **The problem:** the graph hides where most students are. This is **overplotting** ("over" + "plotting": points plotted over each other).
- **Think of it like…** a photo of a crowd taken from straight above: you see the tops of the front row's heads, and everyone standing behind them disappears.
:::

::: {.qstep}
Three fixes, often used together:



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_jitter(width = 0.1, height = 0.15, alpha = 0.35, size = 1.5)
```



![](figures/ch04-n04_over2-1.png)



**Reading the code:** `geom_jitter()` replaces `geom_point()`. `width = 0.1` and `height = 0.15` set how far (at most) each dot may be nudged left–right and up–down, in the units of each axis. `alpha = 0.35` makes the dots 35% solid (65% see-through).

- **Jitter** (`geom_jitter()`): nudges each dot a tiny random distance so stacked dots spread out.
- **Transparency** (`alpha =`, from 0 to 1): see-through dots, so piles look darker.
- **Smaller points** (`size =`).
- **Why it helps:** now you can see that most students sit in the middle, and that the cloud slopes downhill.
:::

::: {.qnote}
**Watch out:** jitter moves dots for the **picture only**; it never changes your data. Keep the nudge small (here 0.1) so dots stay close to their true values.
:::
::: {.qnext}
Clear dots make honest scatterplots. Next: graphs for **one** number at a time, starting with the histogram, which shows a variable's shape.
:::
::::

<details class="check"><summary>Your scatterplot of two 1–5 rating scales shows just 25 dots for 600 students. What's going on, and what's the fix?</summary><div>Overplotting: students with the same pair of ratings share one dot. Use <code>geom_jitter()</code> and <code>alpha</code>.</div></details>

## Page 6: Histograms: a good way to spot obvious problems

:::: {.qpage}
::: {.qstep}
A **histogram** drops values into **bins** (ranges, like "7 to 7.5 hours") and counts how many students fall in each. Each bar's height is that count.

**Think of it like…** sorting mail into pigeonholes: each slot holds one range of values, and the tallest pile shows where most values are.

In the code, `binwidth = 0.5` makes each bin half an hour wide, `fill` colors the bars and `colour = "white"` draws thin white gaps between them so the bars are easy to tell apart:



```{.r}
ggplot(survey, aes(x = sleep_hrs)) +
  geom_histogram(binwidth = 0.5, fill = "#2f86b8", colour = "white") +
  labs(x = "Hours of sleep", y = "Students")
```



![](figures/ch04-n04_h1-1.png)



Describe it in four parts:

- **Center:** around 8 hours. **Spread:** mostly 6 to 10. **Shape:** roughly symmetric, one peak. **Unusual values:** a few under 5.
- **Why it helps:** these four words turn a picture into a sentence anyone can follow.
:::

::: {.qstep}
**Spotting problems.** Here's the same question **before** cleaning (the raw survey file from Chapter 0.4):



```{.r}
raw <- read.csv("school_survey_raw.csv", colClasses = "character")[-(1:2), ]
raw$sleep <- suppressWarnings(as.numeric(raw$Sleep))
ggplot(raw, aes(x = sleep)) +
  geom_histogram(binwidth = 1, fill = "#d64545", colour = "white") +
  labs(x = "Hours of sleep (raw file)", y = "Students")
```



![](figures/ch04-n04_h2-1.png)



**Reading the code:** the first line reads the raw (messy) survey file; `colClasses = "character"` reads every column as text, and `[-(1:2), ]` drops the first two rows, which hold question wording rather than answers. The second line turns the sleep answers into numbers (`as.numeric()`); answers that aren't numbers, like "about 8", become missing, and `suppressWarnings()` stops R from complaining about them.

- **What this means:** a lonely bar near **71 hours** and another near **25**. Nobody sleeps that long in a night: those are typos or wrong units.
- **Why it helps:** one picture catches mistakes a table of averages would hide. Always draw a histogram of every number variable **before** analyzing it.
:::

::: {.qstep}
**Bin width changes the story.**

- **The problem:** bins that are too wide hide detail; bins that are too narrow look like noise.
- **The fix:** try two or three `binwidth` values before deciding what the shape is.
:::
::: {.qnext}
A histogram shows one variable's shape. Next: the boxplot, which squeezes that shape into a summary that's easy to compare across groups.
:::
::::

<details class="check"><summary>A histogram of age shows a bar at 150. What should you do?</summary><div>Treat it as a data error: check the original record and fix it or mark it missing before any analysis.</div></details>

::: {.qtip}
**Tip:** Make the ugly, quick version of a graph first to see the pattern. Polish only the graphs you're going to show someone.
:::

## Page 7: Boxplots (box-whisker diagrams)

::: {.qwords}
**New words on this page**

- **Boxplot:** A graph showing the median, the middle half of the data (the box) and any outliers.
:::

:::: {.qpage}
::: {.qstep}
A box plot shows each group's median, middle half and extremes, side by side. Add the dots so readers see the **real data**:



```{.r}
ggplot(survey, aes(x = condition, y = stigma_post)) +
  geom_jitter(width = 0.15, alpha = 0.25, colour = "#2f86b8") +
  geom_boxplot(width = 0.35, fill = NA, outlier.shape = NA) +
  labs(x = NULL, y = "Stigma after the program")
```



![](figures/ch04-o06_p3-1.png)



- **What this means:** if one group's box sits higher, its typical student scores higher.
- **Why the dots help:** a box can hide how many students there are and how they're spread.
:::


::: {.qstep}
`geom_jitter()` spreads the dots sideways a little so they don't pile up. `outlier.shape = NA` stops the box plot from drawing outliers twice.
:::



::: {.qback}
A box plot with dots compares stigma in CRMHL and control schools: CRMHL sits lower.
:::

::: {.qnext}
Boxplots compare medians and spreads. Next: the density plot, a smooth version of the histogram that's good for overlapping groups.
:::
::::

<details class="check"><summary>Why add the dots behind a box plot?</summary><div>A box hides how many people there are and how they're spread; dots show the real data.</div></details>

## Page 8: Density plots

:::: {.qpage}
::: {.qstep}
A **density plot** is a **smoothed histogram**: instead of bars, one smooth curve.



```{.r}
ggplot(survey, aes(x = sleep_hrs)) +
  geom_density(fill = "#2f86b8", alpha = 0.4) +
  labs(x = "Hours of sleep", y = "Density")
```



![](figures/ch04-n04_d1-1.png)



- **What this means:** high parts of the curve = common values; low parts = rare ones. The total area under the curve is 1 (100% of students), so the area over any stretch of the x-axis is the share of students in that range.
- **Think of it like…** pouring sand over the histogram's bars and letting it settle into a smooth hill: the bumps disappear but the overall shape stays.
- **Why it helps:** it shows the shape without the jaggedness that bins create.
:::

::: {.qstep}
Density plots shine when you **compare groups**: overlapping curves are easier to read than overlapping bars.



```{.r}
ggplot(survey, aes(x = stigma_post, fill = condition)) +
  geom_density(alpha = 0.45, adjust = 1.5) +
  scale_fill_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8")) +
  labs(x = "Stigma after the program (1–5)", y = "Density", fill = NULL)
```



![](figures/ch04-n04_d2-1.png)



**Reading the code:** `fill = condition` inside `aes()` draws one curve per condition, each filled with its own color. `alpha = 0.45` makes them see-through so you can see where they overlap. `adjust = 1.5` makes the curves a little smoother than R's default.

- **What this means:** the CRMHL curve sits further left: lower stigma. But the curves **overlap a lot**, so many control students have less stigma than many CRMHL students.
- **Why it helps:** it shows a group difference **and** how much individuals overlap, which a bar of two means can't.
:::

::: {.qnote}
**Watch out:** the y-axis ("density") isn't a count of students, so don't read it as one. And `adjust =` controls smoothness, like bin width: too smooth hides detail.
:::
::: {.qnext}
We've seen each group's whole spread. Next: graphs of group **means**, with error bars showing how sure we are of each mean.
:::
::::

<details class="check"><summary>Two density curves overlap almost completely. What does that say about the two groups?</summary><div>Their distributions are very similar: any difference in averages is small compared with how much individuals vary.</div></details>

## Page 9: Graphing means: bar charts with error bars, and line graphs

::: {.qwords}
**New words on this page**

- **Confidence interval (CI):** A range of believable values for the true answer, usually 95%.
- **Long format:** A data layout with one row per measurement (so a student measured 3 times gets 3 rows).
:::

:::: {.qpage}
::: {.qstep}
**Bar charts and error bars.** A bar shows a group's **mean**; the **error bar** shows its 95% confidence interval (Chapter 9): the range of believable values for the true mean.



```{.r}
ggplot(survey, aes(x = condition, y = help_intent, fill = condition)) +
  stat_summary(fun = mean, geom = "bar", width = 0.6) +
  stat_summary(fun.data = mean_cl_normal, geom = "errorbar", width = 0.15) +
  scale_fill_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8"), guide = "none") +
  labs(x = NULL, y = "Mean willingness (1–7)")
```



![](figures/ch04-n04_m1-1.png)



**Reading the code:** there are two `stat_summary()` layers. The first calculates each group's mean (`fun = mean`) and draws it as a bar. The second uses `mean_cl_normal` (the mean with its confidence limits, based on the normal curve) and draws those limits as an error bar. `guide = "none"` hides the legend, since the x-axis already names the groups.

- **What this means:** CRMHL's mean is higher, and the two error bars don't overlap, a hint the difference is real.
- **Think of it like…** a weather forecast that says "around 70°F, give or take 3." The bar is the best guess; the error bar is the "give or take." 
- **Why it helps:** the error bar shows **how sure** we are about each mean.
:::

::: {.qnote}
**Watch out:** bars hide the data. These two bars look very different, but the density plot on the previous page showed the groups overlap a lot. Report the spread too, or show the dots.
:::

::: {.qstep}
**Line graphs.** When the x-axis is **time**, join the means with lines. Stigma before, after and 6 months later:



```{.r}
fu <- read.csv("school_followup.csv")
w <- merge(survey[, c("student_id", "condition", "stigma_pre", "stigma_post")], fu, by = "student_id")
long <- data.frame(condition = rep(w$condition, 3),
                   time = factor(rep(c("Before", "After", "6 months"), each = nrow(w)),
                                 levels = c("Before", "After", "6 months")),
                   stigma = c(w$stigma_pre, w$stigma_post, w$stigma_followup))
ggplot(long, aes(x = time, y = stigma, colour = condition, group = condition)) +
  stat_summary(fun = mean, geom = "line", linewidth = 1.2) +
  stat_summary(fun.data = mean_cl_normal, geom = "pointrange") +
  scale_colour_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8")) +
  labs(x = NULL, y = "Mean stigma (1–5)", colour = NULL)
```



![](figures/ch04-n04_m2-1.png)



**Reading the code:** most of it reshapes the data. `merge()` joins the main survey to the follow-up file by student ID, so each student's three stigma scores sit in one row. `data.frame(...)` then stacks those scores into **long format**: one row per student per time point, with a `time` column saying which. `factor(..., levels = ...)` puts the times in the right order (otherwise R sorts them alphabetically). In the graph, `group = condition` tells ggplot which points to join with a line, and `"pointrange"` draws each mean as a dot with its confidence interval.

- **What this means:** CRMHL stigma dropped after the program and stayed lower; control barely moved.
- **Why lines help:** the slope of each line shows **change**, and lines that aren't parallel show that groups changed differently (Chapter 17).
:::
::: {.qnext}
Bars and lines show means. Next: bars for a different job, counting how many people fall in each category.
:::
::::

<details class="check"><summary>When should you join means with a line instead of drawing bars?</summary><div>When the x-axis is ordered in time (or another meaningful order), so the line shows change.</div></details>

## Page 10: Bar charts for counting categories

:::: {.qpage}
::: {.qstep}
`geom_bar()` counts the rows in each category for you. Putting the categories on the **y**-axis keeps long labels readable:



```{.r}
ggplot(survey, aes(y = home_language)) +
  geom_bar(fill = "#e07b00") +
  labs(x = "Students", y = NULL)
```



![](figures/ch04-o06_p4-1.png)


:::

::: {.qstep}
Two categorical variables? Use `fill =` and `position = "fill"` to compare **percentages**:



```{.r}
ggplot(subset(survey, !is.na(sought_help)), aes(x = condition, fill = factor(sought_help))) +
  geom_bar(position = "fill") +
  scale_fill_manual(values = c("#9aa5b1", "#2f86b8"), labels = c("didn't", "sought help"), name = NULL) +
  labs(x = NULL, y = "Share of students")
```



![](figures/ch04-o06_p4b-1.png)


:::

::: {.qnote}
**Bars start at zero**, always. And sort the bars by size when the categories have no natural order.
:::



::: {.qback}
A bar chart of percentages shows more CRMHL students sought help.
:::

::: {.qnext}
You can now draw every common graph. Next: themes and options that make a graph clean and ready to share.
:::
::::

<details class="check"><summary>What does position = "fill" do in a bar chart?</summary><div>It stretches every bar to 100%, so you compare percentages instead of counts.</div></details>

## Page 11: Themes and options

:::: {.qpage}
::: {.qstep}
A **theme** controls everything that isn't data: background, gridlines, fonts. ggplot has several built in:



```{.r}
base <- ggplot(survey, aes(x = condition, y = help_intent)) + geom_boxplot(fill = "#e8f3fa") + labs(x = NULL, y = "Willingness")
(base + theme_grey() + ggtitle("theme_grey()")) + (base + theme_minimal() + ggtitle("theme_minimal()")) +
  (base + theme_classic() + ggtitle("theme_classic()")) + (base + theme_bw() + ggtitle("theme_bw()"))
```



![](figures/ch04-n04_t1-1.png)



**Reading the code:** `base` stores one boxplot; each of the four copies adds a different theme and a title (`ggtitle()`). The `+` signs between the four copies come from the **patchwork** package, which places graphs side by side.

- **What this means:** same graph, four looks. `theme_classic()` (white background, no gridlines) is close to APA style.
:::

::: {.qstep}
**Options** you'll use most:

- **Labels:** `labs(x = , y = , title = , colour = )`. Always include units (like "hours" or "1–7").
- **Colors:** `scale_colour_manual(values = c(...))` and `scale_fill_manual()`.
- **Axis range:** `coord_cartesian(ylim = c(1, 7))` zooms without dropping data.
- **Small multiples:** `facet_wrap(~ grade)` draws one panel per grade.
- **Fine-tuning:** `theme(legend.position = "bottom", text = element_text(size = 14))`.
:::

::: {.qstep}
A readable graph has:

- **clear labels with units**;
- a **sensible order** of groups;
- **few colors**, still readable in black and white;
- a **title that states the finding**.
- **Why it helps:** readers get the point in a glance, and the graph survives being printed or photocopied.
:::
::: {.qnext}
Your graphs look professional. Next: how to save them for a paper or slides, with the whole recipe in one place.
:::
::::

<details class="check"><summary>Which built-in theme is closest to APA style?</summary><div><code>theme_classic()</code>: white background, axis lines, no gridlines.</div></details>

## Page 12: Saving graphs, and putting it all together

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



```{.r}
ggplot(survey, aes(x = condition, y = help_intent)) +
  geom_boxplot(outlier.shape = NA, fill = "#e8f3fa") +
  geom_jitter(width = 0.15, height = 0.1, alpha = 0.3, colour = "#2f86b8") +
  labs(x = NULL, y = "Willingness to seek help (1–7)",
       title = "CRMHL students were more willing to seek help") +
  theme_minimal()
```



![](figures/ch04-n04_tutorial-1.png)



**Reading the new pieces of code:**

- `outlier.shape = NA` tells the boxplot not to draw its own outlier dots, because the jittered dots already show every student (`NA` means "nothing").
- `fill = "#e8f3fa"` colors the inside of the boxes a pale blue.
- `x = NULL` removes the bottom axis title, since "control" and "CRMHL" already say what the groups are.
- `theme_minimal()` swaps the grey background for a clean white one.

- **What this means:** the CRMHL box sits higher, so the typical CRMHL student is more willing to seek help. (The line in the middle of each box is the **median**: half the students in that group score above it.)
- **Why the title helps:** it states the **finding**, not just the variable names.
:::
::: {.qnext}
You can now make, polish and save every common graph. Last page: how graphs can mislead, so you can spot (and avoid) the tricks.
:::
::::

<details class="check"><summary>Which ggsave() setting makes a graph sharp enough for printing?</summary><div><code>dpi = 300</code>.</div></details>

## Page 13: How graphs mislead

:::: {.qpage}
::: {.qstep}
The same 4-point change, shown twice:



![](figures/ch04-o06_p7-1.png)



- **What this means:** cutting off the bottom of the axis makes a small change look huge, like a photo taken from a low angle that makes a short person look like a giant.
- **The fix:** start bar charts at 0.
:::

::: {.qstep}
Also watch for:

- **cherry-picked time ranges** (showing only the part that tells your story);
- **two y-axes** (any two lines can be made to look linked);
- **3-D and pie charts** (we judge angles and depth badly);
- **means without spread** (bars can hide that groups overlap almost completely).
:::



::: {.qback}
We'll keep every axis honest (bars start at 0) so the board isn't misled about the size of the gap.
:::

::: {.qnext}
Last page. Next: putting it all together.
:::
::::

<details class="check"><summary>A bar chart shows 48% vs 52% with the axis starting at 46%. What's wrong?</summary><div>The truncated axis makes a small 4-point difference look like a tripling.</div></details>

::: {.qwrong}
**What could go wrong?** **Graphs that fib.** Chop the bottom off a bar chart's y-axis and a tiny difference suddenly looks like a cliff. Start bar axes at 0, and show the spread so readers can see how much people vary.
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

::: {.qnext}
**Next chapter:** Chapter 5 shows how to measure how two variables move together with Pearson's correlation.

[Go to Chapter 5 →](05-pearson-correlation.html)
:::
