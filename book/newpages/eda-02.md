## Page: Step 1 · Know the structure of your data

:::: {.qpage}
::: {.qstep}
Start with the basics: how many cases, how many variables, and what type is each one?

```{r eda_str}
dim(survey)                 # rows (students) and columns (variables)
str(survey)                 # each variable's type and first few values
```

Check what you see against what you expect:

- **`r nrow(survey)` rows:** one per student? Check that every ID is unique: `sum(duplicated(survey$student_id))` = `r sum(duplicated(survey$student_id))`. ✓
- **Types:** numbers should be `num` or `int`; categories `chr` or `Factor`. `first_gen` is `logi` (TRUE/FALSE). A rating stored as text would be a problem to fix first.



::: {.qlook}
**What to look for: reading `str()`**

`str()` prints one line per variable: its **name**, its **type** (after the colon) and its **first few values**.

- **The top line:** "600 obs. of 20 variables" means 600 rows (students) and 20 columns. Is that the number of people you expected?
- **Types:** `num`/`int` = numbers, `chr` = text, `logi` = TRUE/FALSE, `Factor` = categories. A **number stored as `chr`** is the most common problem: usually a typo like "eight" or "7 hrs" somewhere in the column.
- **First values:** do they look sensible? Ratings should be small whole numbers, IDs should look like IDs, and `NA` near the start means missing values to count in Step 2.
:::
- **Design:** how many students per school and condition?

```{r eda_design}
survey |> count(condition)                          # students per condition
survey |> count(school_id, condition) |> head(6)    # first 6 schools: each is in one condition
```

So `r nrow(survey)` students in `r length(unique(survey$school_id))` schools, with every school entirely in **one** condition. That's an important fact for later: students are **nested** in schools, and the program was given to whole schools (Chapter 27 handles this).
:::

::: {.qstep}
**Keep a codebook.** For every variable, write down what it means, its possible values and its units. Ours: `help_intent` is a 1–7 rating (higher = more willing), stigma scores run 1–5 (higher = more stigma), knowledge (`mhl_`) is a 0–20 test score, sleep is in hours, and `counselor_visits` is a count. You'll need this to recognize impossible values.
:::

::: {.qnote}
**Analogy:** before cooking, read the ingredient labels. You want to know what's in each jar, and whether anything is past its date, before it goes into the pot.
:::
::::
