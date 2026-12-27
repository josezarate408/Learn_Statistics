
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

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** How can pictures show the patterns in the survey at a glance?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)
- `sleep_hrs`: hours of sleep on a school night. *Coded:* hours, e.g. 7.5

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition | stigma_post| help_intent| sleep_hrs|
|:----------|:---------|-----------:|-----------:|---------:|
|ID001      |control   |        2.75|           4|       6.4|
|ID002      |control   |        4.00|           5|       8.5|
|ID003      |control   |          NA|          NA|      10.0|
|ID004      |control   |        2.00|           4|       8.9|
|ID061      |CRMHL     |        2.25|           5|       8.8|
|ID062      |CRMHL     |        1.50|           5|       7.1|
|ID063      |CRMHL     |        3.00|           3|       6.5|
|ID064      |CRMHL     |        2.25|           7|       8.2|


:::

## Page 1: Introducing ggplot2: the anatomy of a plot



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



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent))
```



![Just the bread: ggplot() knows the data and the axes, but nothing is drawn yet.](figures/ch04-n04_build1-1.png)



The command has two pieces. `ggplot(survey, ...)` starts a graph using our `survey` data, and `aes(x = stigma_post, y = help_intent)` says which columns go where: each student's stigma score after the program along the bottom, and their willingness to seek help up the side. R draws the axes and stops there, because we haven't told it what shape to draw.
:::

::: {.qstep}
So let's add the filling. `geom_point()` means "draw one dot per student":



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_point()
```



![Adding a layer of points: one dot per student.](figures/ch04-n04_build2-1.png)



And then the toppings. `labs()` sets the axis titles, so a reader knows what each axis measures and on what scale:



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_point() +
  labs(x = "Stigma (1–5)", y = "Willingness to seek help (1–7)")
```



![Adding labels, so readers know what each axis measures.](figures/ch04-n04_build3-1.png)



Notice that we never started over. Each version is the previous one plus one more line, and that's the habit to build: to change a graph, you add, remove or swap one layer.
:::

::: {.qnote}
**Remember:** the `+` goes at the **end** of a line, never at the start of the next one. If a line doesn't end with `+`, R assumes the graph is finished.
:::

::: {.qnote}
**A message you'll see often:** "Removed 65 rows containing missing values." This is R telling you that some students skipped the question, so it left them out of the graph. It's a note, not an error, and we hide it for the rest of this chapter.
:::
::: {.qnext}
Every ggplot is built from the same parts. Next: a closer look at two of them, the geoms (the shapes) and the aesthetics (what each column controls).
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



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent, colour = condition)) +
  geom_point()
```



![Coloring each student's dot by condition adds a third variable without a second graph.](figures/ch04-n04_aes-1.png)



Now each dot is colored by its student's condition (control or CRMHL), and R adds a **legend**, the little key that says which color is which. (R accepts both the British spelling `colour` and the American `color`.) That's one more column of information squeezed into the same picture.
:::

::: {.qstep}
There's one mix-up that catches almost everyone, so it's worth slowing down for. Should a setting go **inside** `aes()` or **outside** it? The rule is about whether the setting depends on your data:

- **Inside** `aes()`, the color **depends on the data**: `aes(colour = condition)` gives one color per condition.
- **Outside** `aes()`, the color is **fixed**: `geom_point(colour = "blue")` makes every dot blue.



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_point(colour = "#2f86b8", size = 2)
```



![A fixed color, set outside aes(), applies to every dot.](figures/ch04-n04_fixed-1.png)



Here `"#2f86b8"` is a **hex code**, a precise way to name a color (this one is a medium blue), and `size = 2` makes every dot a little bigger than usual.
:::

::: {.qnote}
Be careful, though: writing `aes(colour = "blue")` puts a fixed word inside `aes()`, so R treats "blue" as if it were a category in your data. You get a legend that says "blue" and, to add insult to injury, red dots.
:::
::: {.qnext}
You can pick a shape and map variables onto it. Next: the full ggplot() recipe, including the summaries (stats) a geom can calculate for you.
:::
::::

<details class="check"><summary>You want every bar in a histogram to be orange. Inside or outside aes()?</summary><div>Outside: <code>geom_histogram(fill = "orange")</code>. Inside <code>aes()</code> is only for colors that depend on a column.</div></details>

## Page 3: The anatomy of the ggplot() function, and stats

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



```{.r}
p <- ggplot(survey, aes(x = sleep_hrs))
p + geom_histogram(binwidth = 0.5, fill = "#2f86b8", colour = "white")
```



![A histogram built on a stored base, p.](figures/ch04-n04_obj-1.png)



The first line saves the bread as `p`. The second line takes `p` and adds a histogram layer, where `binwidth = 0.5` makes each bar cover half an hour of sleep, `fill` sets the inside color of the bars and `colour` sets their outline. Saving the base this way lets you try different layers without retyping the first line.
:::

::: {.qstep}
Some geoms do a little arithmetic before they draw anything. These calculations are called **stats**. `geom_histogram()` counts how many values fall in each bin, `geom_bar()` counts the rows in each category, and `geom_smooth()` fits a line through the points. The upshot is that you can hand ggplot the raw data, one row per student, and let it do the counting or averaging for you, with no need to build a summary table first.

`stat_summary()` makes this explicit. Here it calculates each condition's average willingness (`fun = mean`) and draws it as a big dot (`geom = "point"`, `size = 4`):



```{.r}
ggplot(survey, aes(x = condition, y = help_intent)) +
  stat_summary(fun = mean, geom = "point", size = 4, colour = "#e07b00")
```



![stat_summary() works out each condition's mean straight from the raw data.](figures/ch04-n04_stat-1.png)


:::
::: {.qnext}
You know the recipe. Now we use it, starting with the graph for **two** numbers: the scatterplot.
:::
::::

<details class="check"><summary>Why don't you need to count students yourself before drawing a histogram?</summary><div>Because <code>geom_histogram()</code> has a built-in stat that counts the values in each bin.</div></details>

## Page 4: Graphing relationships: the scatterplot

:::: {.qpage}
::: {.qstep}
Now let's put the toolkit to work, starting with the graph for **two** numbers: the **scatterplot**. Each dot is one student. To read it, pick a dot, look straight down to find that student's stigma score, then straight across to find their willingness to seek help.



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_jitter(width = 0.1, height = 0.15, alpha = 0.3) +
  labs(x = "Stigma (1–5)", y = "Willingness (1–7)")
```



![Stigma and willingness to seek help for each student. The cloud slopes downhill.](figures/ch04-n04_sc1-1.png)



The cloud of dots slopes downhill from left to right: students with more stigma tend to be less willing to seek help. In one glance a scatterplot shows you the **direction** of a relationship (uphill or downhill), its **strength** (a tight band or a loose cloud) and any odd students who don't fit the pattern. (You'll notice we used `geom_jitter()` rather than `geom_point()`; the next page explains why.)
:::

::: {.qstep}
A line through the middle of the cloud makes the trend easier to see. `geom_smooth()` draws one, and `method = "lm"` asks for a **straight** best-fit line ("lm" stands for "linear model," and Chapter 7 explains how the line is chosen):



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_jitter(width = 0.1, height = 0.15, alpha = 0.25) +
  geom_smooth(method = "lm", colour = "#e07b00") +
  labs(x = "Stigma (1–5)", y = "Willingness (1–7)")
```



![The same scatterplot with a straight best-fit line and its uncertainty band.](figures/ch04-n04_sc2-1.png)



The grey band around the line shows how uncertain we are about where the line really goes. It's narrow in the middle, where there are lots of students, and wider at the ends, where there are fewer. If you leave out `method = "lm"`, R draws a flexible curve instead, which is a handy way of checking whether a straight line is a fair summary in the first place.
:::

::: {.qstep}
Finally, adding `colour = condition` inside `aes()` splits both the dots **and** the lines by group:



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent, colour = condition)) +
  geom_jitter(width = 0.1, height = 0.15, alpha = 0.3) +
  geom_smooth(method = "lm", se = FALSE, linewidth = 1.2) +
  scale_colour_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8")) +
  labs(x = "Stigma (1–5)", y = "Willingness (1–7)", colour = NULL)
```



![Separate best-fit lines for control and CRMHL students.](figures/ch04-n04_sc3-1.png)



The two lines are roughly parallel, with CRMHL higher, which means that at any level of stigma, CRMHL students tend to be more willing to seek help. A grouped scatterplot like this is the quickest way to see whether a relationship is the same in every group. (In the code, `se = FALSE` hides the uncertainty bands so the lines are easier to compare, and `scale_colour_manual()` lets us pick the two colors ourselves.)
:::
::: {.qnext}
Real scatterplots often have a problem: dots piled on top of each other. Next: how to fix it.
:::
::::

<details class="check"><summary>What does adding <code>colour = condition</code> inside aes() do to geom_smooth()?</summary><div>It fits a separate line for each condition, in its own color.</div></details>

## Page 5: Avoiding overplotting

:::: {.qpage}
::: {.qstep}
There's a catch with scatterplots of real survey data. Stigma and willingness are recorded in whole or half points, so lots of students share **exactly** the same pair of scores, and their dots land right on top of one another. Here's what the plain `geom_point()` version looks like:



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent)) + geom_point()
```



![With plain geom_point(), students with identical scores hide behind one another.](figures/ch04-n04_over1-1.png)



You can't tell whether a dot is one student or twenty, so the graph hides where most students actually are. This is called **overplotting**. It's like a photo of a crowd taken from directly above: you see the people in front, and everyone standing behind them disappears.
:::

::: {.qstep}
Three small changes fix it, and they work best together:



```{.r}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_jitter(width = 0.1, height = 0.15, alpha = 0.35, size = 1.5)
```



![Jittered, see-through dots reveal where most students sit.](figures/ch04-n04_over2-1.png)



First, `geom_jitter()` nudges each dot a tiny random distance (here up to 0.1 left or right and 0.15 up or down), so stacked dots spread out. Second, `alpha = 0.35` makes the dots see-through (35% solid), so places where many students pile up look darker. Third, `size = 1.5` makes the dots a bit smaller. Now you can see that most students sit in the middle and that the cloud slopes downhill.
:::

::: {.qnote}
Be careful, though: jitter only moves the dots in the **picture**; it never changes your data. Keep the nudge small so every dot stays close to its true value.
:::
::: {.qnext}
Clear dots make honest scatterplots. Next: graphs for **one** number at a time, starting with the histogram, which shows a variable's shape.
:::
::::

<details class="check"><summary>Your scatterplot of two 1–5 rating scales shows just 25 dots for 600 students. What's going on, and what's the fix?</summary><div>Overplotting: students with the same pair of ratings share one dot. Use <code>geom_jitter()</code> and <code>alpha</code>.</div></details>

## Page 6: Histograms: a good way to spot obvious problems

:::: {.qpage}
::: {.qstep}
Scatterplots show two numbers at once. For **one** number at a time, the classic graph is the **histogram**. It sorts values into **bins** (ranges, such as "7 to 7.5 hours") and draws a bar for each bin, as tall as the number of students in it. It's like sorting mail into pigeonholes: each slot holds one range of values, and the tallest pile shows where most values are.



```{.r}
ggplot(survey, aes(x = sleep_hrs)) +
  geom_histogram(binwidth = 0.5, fill = "#2f86b8", colour = "white") +
  labs(x = "Hours of sleep", y = "Students")
```



![Hours of sleep for our students, in half-hour bins.](figures/ch04-n04_h1-1.png)



A good habit is to describe any histogram in four parts: its **center** (here, around 8 hours), its **spread** (mostly 6 to 10 hours), its **shape** (roughly symmetric, with one peak) and any **unusual values** (a few students under 5 hours). Those four words turn a picture into a sentence anyone can follow.
:::

::: {.qstep}
Histograms are also brilliant at catching mistakes. Here is the same question asked of the **raw**, uncleaned survey file from Chapter 0.4:



```{.r}
raw <- read.csv("school_survey_raw.csv", colClasses = "character")[-(1:2), ]
raw$sleep <- suppressWarnings(as.numeric(raw$Sleep))
ggplot(raw, aes(x = sleep)) +
  geom_histogram(binwidth = 1, fill = "#d64545", colour = "white") +
  labs(x = "Hours of sleep (raw file)", y = "Students")
```



![Sleep in the raw, uncleaned survey file. The lonely bars at 25 and 71 hours are data errors.](figures/ch04-n04_h2-1.png)



See the lonely bars near **25** and **71** hours? Nobody sleeps that long in one night, so those are typos or answers in the wrong units. An average would have quietly absorbed them, but the picture makes them jump out. That's why it's worth drawing a histogram of every number variable **before** you analyze it. (The first two lines of code read the raw file and turn the sleep answers into numbers; answers that aren't numbers, like "about 8," become missing.)
:::

::: {.qstep}
One last thing to know: the bin width changes the story. Bins that are too wide hide the detail, and bins that are too narrow make the histogram look like noise. Try two or three values of `binwidth` before deciding what shape your data really have.
:::
::: {.qnext}
A histogram shows one variable's shape. Next: the boxplot, which squeezes that shape into a summary that's easy to compare across groups.
:::
::::

<details class="check"><summary>A histogram of age shows a bar at 150. What should you do?</summary><div>Treat it as a data error: check the original record and fix it or mark it missing before any analysis.</div></details>

## Page 7: Boxplots (box-whisker diagrams)

::: {.qwords}
**New words on this page**

- **Boxplot:** A graph showing the median, the middle half of the data (the box) and any outliers.
:::

:::: {.qpage}
::: {.qstep}
A histogram is perfect for one group, but comparing several histograms is hard work. For comparing groups, the go-to graph is the **boxplot** (also called a box-and-whisker diagram), which you met in Chapter 1. Each group gets a box: the line in the middle is the median, the box holds the middle half of the students, and the whiskers stretch out to the rest. Putting the boxes side by side makes comparisons easy. It's even better if you draw the real students as dots behind the boxes:



```{.r}
ggplot(survey, aes(x = condition, y = stigma_post)) +
  geom_jitter(width = 0.15, alpha = 0.25, colour = "#2f86b8") +
  geom_boxplot(width = 0.35, fill = NA, outlier.shape = NA) +
  labs(x = NULL, y = "Stigma after the program")
```



![Stigma after the program by condition, with every student shown as a dot.](figures/ch04-o06_p3-1.png)



If one group's box sits higher than another's, its typical student scores higher. Here the CRMHL box sits lower: CRMHL students tend to report less stigma after the program. The dots matter because a box on its own can hide how many students there are and how they're spread out; with the dots, readers can see the real data for themselves.
:::


::: {.qstep}
In the code, `geom_jitter()` spreads the dots sideways a little so they don't pile up on one another, `fill = NA` makes the boxes see-through so the dots show, and `outlier.shape = NA` stops the boxplot from drawing the outliers a second time.
:::



::: {.qback}
A box plot with dots compares stigma in CRMHL and control schools: CRMHL sits lower.
:::

::: {.qnext}
Boxplots compare groups at a glance. Next: the density plot, a smooth version of the histogram that's good for overlapping groups.
:::
::::

<details class="check"><summary>Why add the dots behind a box plot?</summary><div>A box hides how many people there are and how they're spread; dots show the real data.</div></details>

::: {.qtip}
**Tip:** Make the ugly, quick version of a graph first to see the pattern. Polish only the graphs you're going to show someone.
:::

## Page 8: Density plots

:::: {.qpage}
::: {.qstep}
A **density plot** is a smoothed histogram. Instead of bars, it draws one smooth curve, a bit like pouring sand over a histogram and letting it settle into a hill. High parts of the curve are common values and low parts are rare ones. The total area under the curve is 1 (all of the students), so the area over any stretch of the x-axis is the share of students in that range.



```{.r}
ggplot(survey, aes(x = sleep_hrs)) +
  geom_density(fill = "#2f86b8", alpha = 0.4) +
  labs(x = "Hours of sleep", y = "Density")
```



![A density plot of our students' sleep.](figures/ch04-n04_d1-1.png)



Its advantage over a histogram is that the shape isn't affected by where you happen to put the bin edges.
:::

::: {.qstep}
Density plots really shine when you compare groups, because overlapping curves are much easier to read than overlapping bars. Here `fill = condition` draws one curve per condition, and `alpha = 0.45` makes them see-through:



```{.r}
ggplot(survey, aes(x = stigma_post, fill = condition)) +
  geom_density(alpha = 0.45, adjust = 1.5) +
  scale_fill_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8")) +
  labs(x = "Stigma after the program (1–5)", y = "Density", fill = NULL)
```



![Stigma after the program in control and CRMHL schools. The CRMHL curve sits further left, but the two overlap a lot.](figures/ch04-n04_d2-1.png)



The CRMHL curve sits further to the left, so CRMHL students tend to have lower stigma. But look how much the curves overlap: plenty of control students have less stigma than plenty of CRMHL students. A density plot shows both the difference between groups **and** how much individuals overlap, which a bar showing two averages simply can't.
:::

::: {.qnote}
Be careful, though: the y-axis ("density") is not a count of students, so don't read it as one. And `adjust =` controls how smooth the curve is, much like bin width: too smooth and you hide real detail.
:::
::: {.qnext}
We've seen each group's whole spread. Next: graphs of group **means**, with error bars showing how sure we are of each mean.
:::
::::

<details class="check"><summary>Two density curves overlap almost completely. What does that say about the two groups?</summary><div>Their distributions are very similar: any difference in averages is small compared with how much individuals vary.</div></details>

## Page 9: Graphing means: bar charts with error bars, and line graphs

::: {.qwords}
**New words on this page**

- **Long format:** A data layout with one row per measurement (so a student measured 3 times gets 3 rows).
:::

:::: {.qpage}
::: {.qstep}
Often you want to show just the **average** of each group. A bar chart does that, with one bar per group, as tall as the group's mean. On top of each bar sits an **error bar**, which shows the group's 95% confidence interval (Chapter 10): the range of believable values for the true mean. Think of a weather forecast that says "around 70°F, give or take 3." The bar is the best guess; the error bar is the "give or take."



```{.r}
ggplot(survey, aes(x = condition, y = help_intent, fill = condition)) +
  stat_summary(fun = mean, geom = "bar", width = 0.6) +
  stat_summary(fun.data = mean_cl_normal, geom = "errorbar", width = 0.15) +
  scale_fill_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8"), guide = "none") +
  labs(x = NULL, y = "Mean willingness (1–7)")
```



![Mean willingness to seek help in each condition, with 95% confidence intervals.](figures/ch04-n04_m1-1.png)



The CRMHL bar is taller, and the two error bars don't overlap, which hints that the difference is real. (In the code, the first `stat_summary()` draws the means as bars, and the second uses `mean_cl_normal` to draw the confidence limits as error bars.)
:::

::: {.qnote}
Be careful, though: bars hide the data. These two bars look very different, yet the density plot on the previous page showed how much the groups overlap. Show the spread too, or show the dots.
:::

::: {.qstep}
When the x-axis is **time**, join the means with lines instead of bars, because the slope of a line shows change. Here is stigma before the program, right after it, and six months later:



```{.r}
fu <- read.csv("school_followup.csv")
long <- survey |>
  select(student_id, condition, stigma_pre, stigma_post) |>
  inner_join(fu, by = "student_id") |>                     # add the follow-up scores
  pivot_longer(c(stigma_pre, stigma_post, stigma_followup), names_to = "time", values_to = "stigma") |>
  mutate(time = factor(time, levels = c("stigma_pre", "stigma_post", "stigma_followup"),
                       labels = c("Before", "After", "6 months")))
ggplot(long, aes(x = time, y = stigma, colour = condition, group = condition)) +
  stat_summary(fun = mean, geom = "line", linewidth = 1.2) +
  stat_summary(fun.data = mean_cl_normal, geom = "pointrange") +
  scale_colour_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8")) +
  labs(x = NULL, y = "Mean stigma (1–5)", colour = NULL)
```



![Mean stigma before, right after and six months after the program, by condition.](figures/ch04-n04_m2-1.png)



CRMHL students' stigma dropped after the program and stayed lower, while control students barely moved. Lines that aren't parallel, like these, tell you the groups changed differently, an idea we'll test properly in Chapter 19. (Most of the code reshapes the data into **long format**, with one row per student per time point, which is what ggplot needs for a line graph.)
:::
::: {.qnext}
Bars and lines show means. Next: bars for a different job, counting how many people fall in each category.
:::
::::

<details class="check"><summary>When should you join means with a line instead of drawing bars?</summary><div>When the x-axis is ordered in time (or another meaningful order), so the line shows change.</div></details>

## Page 10: Bar charts for counting categories

:::: {.qpage}
::: {.qstep}
Everything so far has been about numbers. For **categories**, such as the language a student speaks at home, the usual graph is a **bar chart** of counts. `geom_bar()` counts the students in each category for you. Putting the categories on the **y**-axis (so the bars run sideways) keeps long labels readable:



```{.r}
ggplot(survey, aes(y = home_language)) +
  geom_bar(fill = "#e07b00") +
  labs(x = "Students", y = NULL)
```



![Number of students by home language.](figures/ch04-o06_p4-1.png)


:::

::: {.qstep}
What about two categorical variables at once, like condition and whether a student sought help? Counts can mislead if the groups are different sizes, so it's usually better to compare **percentages**. Coloring the bars by the second variable (`fill =`) and stretching every bar to 100% (`position = "fill"`) does exactly that:



```{.r}
survey |>
  filter(!is.na(sought_help)) |>
  ggplot(aes(x = condition, fill = factor(sought_help))) +
  geom_bar(position = "fill") +
  scale_fill_manual(values = c("#9aa5b1", "#2f86b8"), labels = c("didn't", "sought help"), name = NULL) +
  labs(x = NULL, y = "Share of students")
```



![The share of students who sought help in each condition.](figures/ch04-o06_p4b-1.png)


:::

::: {.qnote}
**Remember:** bars always start at zero. And when your categories have no natural order, sort the bars by size so the pattern is easy to read.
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
A **theme** controls everything that isn't data: the background, the gridlines and the fonts. ggplot2 comes with several built in, and the figure below shows the same boxplot in four of them. (The `+` signs between the four graphs come from the **patchwork** package, which arranges graphs side by side.)



```{.r}
base <- ggplot(survey, aes(x = condition, y = help_intent)) + geom_boxplot(fill = "#e8f3fa") + labs(x = NULL, y = "Willingness")
(base + theme_grey() + ggtitle("theme_grey()")) + (base + theme_minimal() + ggtitle("theme_minimal()")) +
  (base + theme_classic() + ggtitle("theme_classic()")) + (base + theme_bw() + ggtitle("theme_bw()"))
```



![One graph, four built-in themes.](figures/ch04-n04_t1-1.png)



`theme_classic()`, with its white background and no gridlines, is the closest to the style most psychology journals expect.
:::

::: {.qstep}
Beyond themes, a handful of options cover most of what you'll ever need. `labs()` sets the labels (always include units, like "hours" or "1–7"). `scale_colour_manual()` and `scale_fill_manual()` let you choose colors yourself. `coord_cartesian(ylim = c(1, 7))` zooms in on part of an axis without throwing away any data. `facet_wrap(~ grade)` draws one small panel per grade, and `theme()` handles fine-tuning, such as moving the legend to the bottom or making the text bigger.

Whatever options you choose, a readable graph has clear labels with units, groups in a sensible order, few colors (ideally still readable in black and white) and a title that states the finding rather than just the variable names.
:::
::: {.qnext}
Your graphs look professional. Next: how to save them for a paper or slides, with the whole recipe in one place.
:::
::::

<details class="check"><summary>Which built-in theme is closest to APA style?</summary><div><code>theme_classic()</code>: white background, axis lines, no gridlines.</div></details>

## Page 12: Saving graphs, and putting it all together

:::: {.qpage}
::: {.qstep}
When a graph is ready to share, `ggsave()` saves the last graph you drew:

```r
ggsave("output/stigma_by_condition.png", width = 6, height = 4, dpi = 300)
```

The file name's ending picks the format (`.png` makes a PNG image), the width and height are in inches, and `dpi` ("dots per inch") sets the sharpness: 300 is the usual standard for print. PNG files are fine for documents and slides; PDF and SVG files stay sharp at any size, which journals often prefer.
:::

::: {.qstep}
To finish, here is one complete graph built from everything in this chapter: willingness to seek help by condition, with a boxplot for the summary, the real students as dots on top, labels, a clean theme and a title that states the finding.



```{.r}
ggplot(survey, aes(x = condition, y = help_intent)) +
  geom_boxplot(outlier.shape = NA, fill = "#e8f3fa") +
  geom_jitter(width = 0.15, height = 0.1, alpha = 0.3, colour = "#2f86b8") +
  labs(x = NULL, y = "Willingness to seek help (1–7)",
       title = "CRMHL students were more willing to seek help") +
  theme_minimal()
```



![The finished graph: boxplots with every student shown as a dot.](figures/ch04-n04_tutorial-1.png)



A few new pieces appear in the code. `outlier.shape = NA` stops the boxplot from drawing its own outlier dots (the jittered dots already show everyone), `x = NULL` removes the bottom axis title (the group names speak for themselves), and `theme_minimal()` gives a clean white background. The CRMHL box sits higher, so the typical CRMHL student is more willing to seek help.
:::
::: {.qnext}
You can now make, polish and save every common graph. Last page: how graphs can mislead, so you can spot (and avoid) the tricks.
:::
::::

<details class="check"><summary>Which ggsave() setting makes a graph sharp enough for printing?</summary><div><code>dpi = 300</code>.</div></details>

## Page 13: How graphs mislead

:::: {.qpage}
::: {.qstep}
Graphs are persuasive, which means they can also persuade people of things that aren't true. The most common trick is chopping off the bottom of a bar chart's axis. Here is the same 4-point change shown two ways:



![The same 4-point change with a truncated axis (left) and an honest axis starting at 0 (right).](figures/ch04-o06_p7-1.png)



On the left, the axis starts at 46%, so a rise from 48% to 52% looks like the number nearly tripled. On the right, the axis starts at 0, and you can see the change for what it is: modest. Cutting off the bottom of the axis is like photographing someone from ground level to make them look like a giant. The fix is simple: start bar charts at 0.
:::

::: {.qstep}
A few other tricks are worth knowing so you can spot them (and avoid them in your own work). **Cherry-picked time ranges** show only the stretch of time that tells the story someone wants. **Two y-axes** on one graph can make almost any two lines look connected. **3-D effects and pie charts** are hard to read because people judge angles and depth badly. And **means without spread**, as you saw earlier, can make groups look completely different when they actually overlap a lot.
:::



::: {.qback}
We'll keep every axis honest (bars start at 0) so the board isn't misled about the size of the gap.
:::

::: {.qnext}
Last page. Next: putting it all together.
:::
::::

<details class="check"><summary>A bar chart shows 48% vs 52% with the axis starting at 46%. What's wrong?</summary><div>The truncated axis makes a small 4-point difference look like a tripling.</div></details>

## Page 14: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. In ggplot2, `aes()` maps \_\_\_\_\_ to visual properties like x, y and colour.</summary><div>variables</div></details>

<details class="check"><summary>b. A \_\_\_\_\_ shows the distribution of one numerical variable; a \_\_\_\_\_ shows the relationship between two.</summary><div>histogram; scatterplot</div></details>

<details class="check"><summary>c. When many points sit on top of each other, use \_\_\_\_\_ or transparency to avoid overplotting.</summary><div>jitter (`geom_jitter()`)</div></details>

<details class="check"><summary>d. A boxplot's box shows the \_\_\_\_\_, and the line inside is the \_\_\_\_\_.</summary><div>middle 50% (IQR); median</div></details>

<details class="check"><summary>e. Bars that show means should come with \_\_\_\_\_ to show uncertainty.</summary><div>error bars (such as 95% confidence intervals)</div></details>

<details class="check"><summary>f. Starting a bar chart's y-axis far above 0 can \_\_\_\_\_.</summary><div>exaggerate small differences (mislead)</div></details>

**2. Histogram.** Write the code for a histogram of `sleep_hrs` with bins half an hour wide. What shape do you expect?

<details class="check"><summary>Answer</summary><div>`ggplot(survey, aes(sleep_hrs)) + geom_histogram(binwidth = 0.5)`. Sleep is roughly symmetrical and bell-shaped, centered near 7.91 hours.</div></details>

**3. Scatterplot.** Plot `stigma_post` (x) against `help_intent` (y), with jitter and a straight trend line, coloured by condition.

<details class="check"><summary>Answer</summary><div>`ggplot(survey, aes(stigma_post, help_intent, colour = condition)) + geom_jitter(width = 0.05, height = 0.2, alpha = 0.5) + geom_smooth(method = "lm", se = FALSE)`. Expect a downward trend: more stigma goes with less willingness to seek help.</div></details>

**4. Means with error bars.** Show mean willingness by condition with 95% confidence intervals.

<details class="check"><summary>Answer</summary><div>`ggplot(survey, aes(condition, help_intent)) + stat_summary(fun = mean, geom = "col") + stat_summary(fun.data = mean_cl_normal, geom = "errorbar", width = 0.2)`. Keep the y-axis starting at 0 for bars.</div></details>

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
**Next chapter:** Chapter 5 shows how to explore a new data set before testing anything: exploratory data analysis.

[Go to Chapter 5 →](04b-eda.html)
:::
