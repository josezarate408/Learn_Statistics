## Page: Histograms: a good way to spot obvious problems

:::: {.qpage}
::: {.qstep}
A **histogram** drops values into **bins** (ranges, like "7 to 7.5 hours") and counts how many students fall in each. Each bar's height is that count.

**Think of it like…** sorting mail into pigeonholes: each slot holds one range of values, and the tallest pile shows where most values are.

In the code, `binwidth = 0.5` makes each bin half an hour wide, `fill` colors the bars and `colour = "white"` draws thin white gaps between them so the bars are easy to tell apart:

```{r n04_h1, fig.height=2.6}
ggplot(survey, aes(x = sleep_hrs)) +
  geom_histogram(binwidth = 0.5, fill = "#2f86b8", colour = "white") +
  labs(x = "Hours of sleep", y = "Students")
```

Describe it in four parts:

- **Center:** around 8 hours. **Spread:** mostly 6 to 10. **Shape:** roughly symmetric, one peak. **Unusual values:** a few under 5.
- **Why it helps:** these four words turn a picture into a sentence anyone can follow.
:::

::: {.qstep}
**Spotting problems.** Here's the same question **before** cleaning (the raw survey file from Chapter 0.4):

```{r n04_h2, fig.height=2.6, warning=FALSE}
raw <- read.csv("school_survey_raw.csv", colClasses = "character")[-(1:2), ]
raw$sleep <- suppressWarnings(as.numeric(raw$Sleep))
ggplot(raw, aes(x = sleep)) +
  geom_histogram(binwidth = 1, fill = "#d64545", colour = "white") +
  labs(x = "Hours of sleep (raw file)", y = "Students")
```

**Reading the code:** the first line reads the raw (messy) survey file; `colClasses = "character"` reads every column as text, and `[-(1:2), ]` drops the first two rows, which hold question wording rather than answers. The second line turns the sleep answers into numbers (`as.numeric()`); answers that aren't numbers, like "about 8", become missing, and `suppressWarnings()` stops R from complaining about them.

- **What this means:** a lonely bar near **71 hours** and another near **25**. Nobody sleeps that long in a night: those are typos or wrong units.
- **Why it helps:** one picture catches mistakes a table of averages would hide. Always draw a histogram of every number variable **before** analyzing it.
:::

::: {.qstep}
**Bin width changes the story.**

- **The problem:** bins that are too wide hide detail; bins that are too narrow look like noise.
- **The fix:** try two or three `binwidth` values before deciding what the shape is.
:::
::::

<details class="check"><summary>A histogram of age shows a bar at 150. What should you do?</summary><div>Treat it as a data error: check the original record and fix it or mark it missing before any analysis.</div></details>

