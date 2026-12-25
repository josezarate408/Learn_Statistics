## Page: Correcting problems: non-normality, unequal variances and transformations

:::: {.qpage}
::: {.qstep}
**Dealing with non-normality and unequal variances.** You have four kinds of fix, from gentlest to strongest:

1. **Do nothing**, if the sample is large and the problem is mild. The central limit theorem protects tests of means.
2. **Use a test that doesn't need the assumption:** Welch's t-test or Welch's ANOVA for unequal spreads; rank tests (Wilcoxon, Kruskal–Wallis) or the bootstrap (Chapter 26) for non-normal data.
3. **Transform the data** (below).
4. **Use a model built for that kind of data**, like a count model for visits.
:::

::: {.qstep}
**Transforming the data in R.** A transformation applies the same math to every value. For right-skewed data, the most common ones pull in the long tail:

- **log:** `log(x + 1)` (the +1 because log(0) doesn't exist). A log squeezes big numbers much more than small ones: on a log scale, 1, 10 and 100 become equally spaced, so a long tail of big values gets pulled in;
- **square root:** `sqrt(x)`;
- **reciprocal:** `1 / (x + 1)`.

```{r n10_trans, fig.height=2.6}
survey$visits_log <- log(survey$counselor_visits + 1)
library(patchwork)
(ggplot(survey, aes(counselor_visits)) + geom_histogram(binwidth = 1, fill = orange, colour = cream) + labs(title = "Original", x = "Visits", y = NULL)) +
(ggplot(survey, aes(visits_log)) + geom_histogram(bins = 12, fill = blue, colour = cream) + labs(title = "log(visits + 1)", x = "Log visits", y = NULL))
```

- **Think of it like…** zooming out on a map: far-away places get pulled closer together, so the long tail of the map fits on the page.
- **Reading the code:** the first line makes a new column, `visits_log`, holding log(visits + 1) for every student. The rest draws the original and the transformed histograms side by side.
- **What this means:** skew drops from `r f(psych::describe(survey$counselor_visits)$skew)` to `r f(psych::describe(log(survey$counselor_visits + 1))$skew)`. Better, but still not normal: more than half the students have 0 visits, and no transformation can spread out a pile of identical zeros.
:::

::: {.qstep}
**Watch out with transformations:**

- Results are now in **transformed units** (log visits), which are harder to explain.
- Apply the same transformation to **every** group and variable you compare.
- A transformation changes the question: comparing means of log values is close to comparing **medians**, not means.
:::

::: {.qstep}
**When it all goes horribly wrong**, and nothing fixes the data (a **robust** method is one that still gives trustworthy answers when an assumption is broken), don't force a test that doesn't fit. Use a tool that doesn't need the broken assumption:

- **Bootstrap** confidence intervals (Chapter 26);
- **Rank tests** (Chapter 19);
- **Robust methods** (for example trimmed means, in the WRS2 package);
- **Models for the data you have:** logistic regression for yes/no (Chapter 23), count models for visits, multilevel models for students in schools (Chapter 27).
:::
::::

<details class="check"><summary>Why do we use log(x + 1) instead of log(x) for counselor visits?</summary><div>Because many students have 0 visits, and the log of 0 doesn't exist. Adding 1 first keeps every value usable.</div></details>

