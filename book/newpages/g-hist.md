## Page: Histograms: a good way to spot obvious problems

:::: {.qpage}
::: {.qstep}
Scatterplots show two numbers at once. For **one** number at a time, the classic graph is the **histogram**. It sorts values into **bins** (ranges, such as "7 to 7.5 hours") and draws a bar for each bin, as tall as the number of students in it. It's like sorting mail into pigeonholes: each slot holds one range of values, and the tallest pile shows where most values are.

```{r n04_h1, fig.height=2.6, fig.cap="Hours of sleep for our students, in half-hour bins."}
ggplot(survey, aes(x = sleep_hrs)) +
  geom_histogram(binwidth = 0.5, fill = "#2f86b8", colour = "white") +
  labs(x = "Hours of sleep", y = "Students")
```

A good habit is to describe any histogram in four parts: its **center** (here, around 8 hours), its **spread** (mostly 6 to 10 hours), its **shape** (roughly symmetric, with one peak) and any **unusual values** (a few students under 5 hours). Those four words turn a picture into a sentence anyone can follow.
:::

::: {.qstep}
Histograms are also brilliant at catching mistakes. Here is the same question asked of the **raw**, uncleaned survey file from Chapter 0.4:

```{r n04_h2, fig.height=2.6, warning=FALSE, fig.cap="Sleep in the raw, uncleaned survey file. The lonely bars at 25 and 71 hours are data errors."}
raw <- read.csv("school_survey_raw.csv", colClasses = "character")[-(1:2), ]
raw$sleep <- suppressWarnings(as.numeric(raw$Sleep))
ggplot(raw, aes(x = sleep)) +
  geom_histogram(binwidth = 1, fill = "#d64545", colour = "white") +
  labs(x = "Hours of sleep (raw file)", y = "Students")
```

See the lonely bars near **25** and **71** hours? Nobody sleeps that long in one night, so those are typos or answers in the wrong units. An average would have quietly absorbed them, but the picture makes them jump out. That's why it's worth drawing a histogram of every number variable **before** you analyze it. (The first two lines of code read the raw file and turn the sleep answers into numbers; answers that aren't numbers, like "about 8," become missing.)
:::

::: {.qstep}
One last thing to know: the bin width changes the story. Bins that are too wide hide the detail, and bins that are too narrow make the histogram look like noise. Try two or three values of `binwidth` before deciding what shape your data really have.
:::
::::

<details class="check"><summary>A histogram of age shows a bar at 150. What should you do?</summary><div>Treat it as a data error: check the original record and fix it or mark it missing before any analysis.</div></details>
