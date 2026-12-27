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

Read it like a checklist:

- **n:** matches what you found missing? ✓
- **min and max:** inside the possible range (codebook)? `help_intent` runs `r min(survey$help_intent, na.rm = TRUE)`–`r max(survey$help_intent, na.rm = TRUE)` ✓; sleep `r min(survey$sleep_hrs)`–`r max(survey$sleep_hrs)` hours: possible, though 12 hours is worth a look.
- **mean vs median, and skew:** close together and skew near 0 means roughly symmetrical. Counselor visits has mean `r f(mean(v))` but median `r median(v)` and skew `r f(psych::skew(v))`: **strongly right-skewed**.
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
:::

::: {.qstep}
**Categorical variables.** Counts and percentages:

```{r eda_cat}
survey |> count(home_language)
survey |> count(gender) |> mutate(percent = round(100 * n / sum(n), 1))
```

Look for **rare categories**: only `r sum(survey$gender == "nonbinary")` students are nonbinary. That's too few for reliable group comparisons, so many analyses in this book compare boys and girls only, while noting that nonbinary students are left out. Decisions like this should be written down.
:::

::: {.qnote}
**Analogy:** meeting a new class one student at a time before seating them in groups. You learn who is quiet, who is unusual and who might need special attention.
:::
::::
