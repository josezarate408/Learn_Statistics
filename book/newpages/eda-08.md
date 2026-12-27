## Page: Step 6 · Check unusual cases, and write down what you found

:::: {.qpage}
::: {.qstep}
**Unusual cases.** An easy screen for numerical variables is the z-score: values more than 3 SDs from the mean are rare in roughly normal data.

```{r eda_z}
survey |>
  mutate(z = (sleep_hrs - mean(sleep_hrs)) / sd(sleep_hrs)) |>   # sleep as z-scores
  filter(abs(z) > 3) |>                                          # more than 3 SDs from the mean
  select(student_id, grade, sleep_hrs, z)
```

`r sum(abs(scale(survey$sleep_hrs)) > 3)` students sleep unusually little or much. Possible values? Yes (4.5 and 12 hours happen). Errors? Check the raw file. If they're real, keep them, and later check whether the results change without them (a **sensitivity analysis**).

Some cases are only unusual **in combination**: a student with very high knowledge but very low willingness, say. These show up as stray points in scatterplots, or with regression diagnostics (Chapter 6).
:::

::: {.qstep}
**Write down what you found.** EDA ends with notes, not a p-value. For our survey:

1. `r nrow(survey)` students in `r length(unique(survey$school_id))` schools; the program was given to whole schools (nesting matters).
2. `r sum(noend)` students missed the end-of-year survey; their start-of-year scores look similar to everyone else's.
3. Sleep is roughly normal; willingness is a 7-point rating; counselor visits are heavily skewed with many zeros.
4. Only `r sum(survey$gender == "nonbinary")` nonbinary students: too few for separate comparisons.
5. CRMHL students seem to have lower stigma and more willingness; stigma and willingness are linked (r ≈ `r f(cor(survey$stigma_post, survey$help_intent, use = "pair"), 1)`) in both conditions.

**Questions to test properly:** Does CRMHL lower stigma and raise willingness (Chapters 12, 14, 27)? Is help-seeking related to condition (Chapter 20)? Does the program work through lowering stigma?

**Decisions to report:** which students were left out and why, how missing values were handled, and which patterns were found by exploring rather than predicted.
:::

::: {.qnote}
**Analogy:** a scout's report before a match: what the field is like, who's injured, what to watch for. The match itself (the tests) comes next, and the report shapes the game plan.
:::
::::
