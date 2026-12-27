## Page: Step 3 · Look at each variable on its own

:::: {.qpage}
::: {.qstep}
**Numerical variables.** For each one, get a summary and a picture. `psych::describe()` gives most of what you need at once:

```{r eda_desc}
survey |>
  select(help_intent, stigma_post, mhl_post, sleep_hrs, counselor_visits) |>
  psych::describe() |>
  select(n, mean, sd, median, min, max, skew) |>
  round(2)
```


::: {.qlook}
**What to look for: reading a summary table**

Read each column with a question in mind:

- **n:** how many students have a value. *Look for:* fewer than expected? That's missing data (Step 2).
- **mean and median:** the average and the middle value. *Look for:* close together means roughly symmetrical. Mean much **bigger** than the median means a long tail to the right (a few very high values); much **smaller** means a tail to the left.
- **sd:** the typical distance from the mean. *Look for:* compare it with the range of the scale (an SD of 1.2 on a 1–7 scale is moderate spread). An SD bigger than the mean, for a variable that can't go below 0, signals strong skew.
- **min and max:** the smallest and largest values. *Look for:* anything **outside the possible range** is an error (a 0 or 8 on a 1–7 scale, or 25 hours of sleep). Inside the range but extreme? Worth a look.
- **skew:** lopsidedness, where 0 = symmetrical. *Look for:* roughly −1 to +1 is mild; beyond ±1 is clearly skewed; beyond ±2 is very skewed.

**In our table:** every n matches Step 2 ✓. All values are inside their possible ranges: `help_intent` runs `r min(survey$help_intent, na.rm = TRUE)`–`r max(survey$help_intent, na.rm = TRUE)` and sleep `r min(survey$sleep_hrs)`–`r max(survey$sleep_hrs)` hours (possible, though 12 hours is worth a look). Mean and median are close for everything except counselor visits: mean `r f(mean(v))`, median `r median(v)`, SD (`r f(sd(v))`) bigger than the mean, and skew `r f(psych::skew(v))`. That's **strongly right-skewed**.
:::

:::

::: {.qstep}
**Always look, not just summarize.** Histograms of several variables side by side:

```{r eda_hists, fig.height=4.6, fig.cap="Distributions of five variables. Sleep is bell-shaped; counselor visits pile up at 0 with a long right tail."}
long <- survey |>
  select(help_intent, stigma_post, mhl_post, sleep_hrs, counselor_visits) |>
  pivot_longer(everything(), names_to = "variable", values_to = "value") |>   # stack the 5 columns
  drop_na()
ggplot(long, aes(value)) + geom_histogram(bins = 20, fill = blue, colour = "white") +
  facet_wrap(~variable, scales = "free", ncol = 2) + labs(x = NULL, y = "Students")
```

What the pictures add: `help_intent` is a 1–7 rating, so it has only 7 bars, a reminder it's not truly continuous. Counselor visits is a count with `r sum(v == 0)` students (`r round(100 * mean(v == 0))`%) at zero; a mean is a poor summary, and tests that assume normality need care (Chapter 10, Chapter 19).


::: {.qlook}
**What to look for: reading a histogram**

A histogram's bars show how many students fall in each range of values. Describe it with **shape, center, spread and oddities**:

- **Shape:** one hump in the middle (**symmetrical**, like sleep)? A long tail to the right (**right-skewed**, like counselor visits) or left (**left-skewed**)? Two humps (**bimodal**), which often means two different groups mixed together?
- **Center:** where's the middle of the pile? Does it match the mean and median in the summary?
- **Spread:** are the bars bunched tightly or spread wide?
- **Oddities:**
  - **a pile-up at the lowest or highest possible value** (a **floor** or **ceiling** effect: the scale may be too easy or too hard to show differences)
  - **gaps** with no students at all
  - **spikes** at round numbers (people rounding: "8 hours")
  - **lone bars far from the rest** (possible outliers or typos)

**Tip:** the number of bars (`bins`) changes the picture. Try a couple of settings before deciding what the shape is.
:::

:::

::: {.qstep}
**Categorical variables.** Counts and percentages:

```{r eda_cat}
survey |> count(home_language)
survey |> count(gender) |> mutate(percent = round(100 * n / sum(n), 1))
```

Look for **rare categories**: only `r sum(survey$gender == "nonbinary")` students are nonbinary. That's too few for reliable group comparisons, so many analyses in this book compare boys and girls only, while noting that nonbinary students are left out. Decisions like this should be written down.


::: {.qlook}
**What to look for: counts of categories**

- **Unexpected categories:** "girl", "Girl" and "girl " counted separately mean a cleaning problem (Chapter 0.4).
- **Rare categories:** groups with only a handful of people give unreliable averages. Decide (and report) whether to combine them, analyze them separately with caution, or leave them out.
- **Balance:** very unequal group sizes matter for some tests (Chapters 13 and 15).
:::

:::

::: {.qnote}
**Analogy:** meeting a new class one student at a time before seating them in groups. You learn who is quiet, who is unusual and who might need special attention.
:::
::::
