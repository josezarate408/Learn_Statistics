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
- **Design:** how many students per school and condition?

```{r eda_design}
table(survey$condition)
table(survey$school_id, survey$condition)[1:6, ]    # first 6 schools: each in one condition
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
