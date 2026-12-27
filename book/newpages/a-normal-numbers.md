## Page: Quantifying normality with numbers, and exploring groups

:::: {.qpage}
::: {.qstep}
Two numbers describe the shape (Chapter 2):

- **Skew:** lopsidedness. 0 = symmetric; positive = long right tail; negative = long left tail.
- **Kurtosis:** heaviness of the tails. 0 = like a normal curve (psych reports "excess" kurtosis); positive = more extreme values than normal.

**Reading the code:** `psych::describe()` summarizes each column; the square brackets keep only the five columns we need (`n` = number of students, then the mean, SD, skew and kurtosis).

```{r n10_desc}
survey |>
  select(sleep_hrs, counselor_visits) |>        # keep two columns
  psych::describe() |>                          # describe each one
  select(n, mean, sd, skew, kurtosis)           # keep the numbers we need
```
:::

::: {.qstep}
- **Sleep:** skew `r f(psych::describe(survey$sleep_hrs)$skew)`, kurtosis `r f(psych::describe(survey$sleep_hrs)$kurtosis)`. **What this means:** both close to 0, so roughly normal.
- **Visits:** skew `r f(psych::describe(survey$counselor_visits)$skew)`, kurtosis `r f(psych::describe(survey$counselor_visits)$kurtosis)`. **What this means:** very lopsided with very heavy tails.
- **A common rough guide:** skew beyond about ±2 or kurtosis beyond about ±7 signals a real departure from normal in large samples.
- **Why numbers help:** they put a size on what the picture shows, which you can report.
:::

::: {.qstep}
**Exploring groups of data.** `describeBy()` does the same summary **separately for each group** (`group = survey$condition`; `mat = TRUE` returns a neat table). `facet_wrap(~condition)` draws one Q-Q panel per group. When you compare groups, check the shape **inside each group**, not all students lumped together:

```{r n10_groups}
psych::describeBy(survey$help_intent, group = survey$condition, mat = TRUE)[, c("group1", "n", "mean", "sd", "skew", "kurtosis")]
```

```{r n10_groupplot, fig.height=2.6}
ggplot(survey, aes(sample = help_intent)) + stat_qq(alpha = 0.3) + stat_qq_line(colour = red) +
  facet_wrap(~condition) + labs(x = "Expected if normal", y = "Willingness")
```

- **What this means:** in both groups willingness is close to symmetric (skew near 0). The steps in the Q-Q plot come from the 1–7 scale, not from a problem.
:::
::::

<details class="check"><summary>You're comparing two groups. Should you check normality for all students together or for each group?</summary><div>For each group (or the residuals), because the test assumes each group's scores are roughly normal.</div></details>

