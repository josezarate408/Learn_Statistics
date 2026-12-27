## Page: Step 2 · Find the missing values

:::: {.qpage}
::: {.qstep}
Next, count what's missing in every column:

```{r eda_miss}
colSums(is.na(survey))          # number of missing values per variable
sum(complete.cases(survey))     # students with no missing values at all
```

Most variables are complete, but **`r miss["stigma_post"]`** students are missing every end-of-year item, and **`r miss["help_intent"]`** are missing `help_intent`. Only `r sum(complete.cases(survey))` of `r nrow(survey)` students have everything.

**Notice, then ask.** Are the same `r miss["stigma_post"]` students missing all the end-of-year measures? Here the answer is yes: `r sum(noend)` students skipped the whole end-of-year survey (they were probably absent that day), while `r miss["help_intent"] - sum(noend & is.na(survey$help_intent))` others answered the survey but skipped just the willingness question.


::: {.qlook}
**What to look for: missing values**

- **How many?** A few percent missing is common; above about 10–20% in an important variable deserves a careful plan (Chapter 28).
- **Which variables?** Missingness concentrated in one block (here, all the end-of-year items) usually has one cause, like absence on survey day.
- **Who?** Compare the people with and without missing values on things you **do** know about them (condition, start-of-year scores). Similar groups suggest the gaps are close to random; different groups mean dropping them could bias your results.
- **Hidden missing values:** codes like 999, −99 or blank text aren't counted by `is.na()`. A maximum of 999 in `describe()` is a missing-value code, not a real score.
:::

:::

::: {.qstep}
**Is the missingness random?** Compare who is missing with who isn't:

```{r eda_misswho}
survey <- survey |> mutate(missing_end = is.na(stigma_post))      # TRUE if they missed the end-of-year survey
survey |> count(condition, missing_end)                             # missing by condition
survey |>
  group_by(missing_end) |>
  summarise(stigma_pre = mean(stigma_pre), mhl_pre = mean(mhl_pre))   # start-of-year scores
```

If missing students differed a lot at the start of the year (say, much higher stigma), dropping them would bias the results. Here the start-of-year means are `r ifelse(abs(diff(tapply(survey$stigma_pre, is.na(survey$stigma_post), mean))) < .2, "similar", "different")` for the two groups, which is reassuring. Chapter 28 covers what to do when missingness isn't random.
:::

::: {.qnote}
**Analogy:** gaps in a photo album. A few missing photos scattered at random barely matter; if every photo from one summer is gone, the album tells a misleading story about that year.
:::
::::
