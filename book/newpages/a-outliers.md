## Page: Correcting problems: dealing with outliers

:::: {.qpage}
::: {.qstep}
An **outlier** is a value far away from the rest. One outlier can drag a mean, a standard deviation or a regression line, like one billionaire raising a town's average income.

**Spotting them:**

- **Pictures:** dots beyond a box plot's whiskers, or a lonely bar in a histogram.
- **Numbers:** convert to z-scores (Chapter 3). A common rule flags values more than **3.29** SDs from the mean (only 1 in 1,000 normal values are that far out).

**Reading the code:** `scale()` turns visits into z-scores, and `as.numeric()` turns the result into a plain list of numbers. `abs(z) > 3.29` marks each student TRUE if their z-score is beyond ±3.29, and `sum()` counts the TRUEs. `sort(..., decreasing = TRUE)[1:5]` lists the five biggest values.

```{r n10_out}
z <- as.numeric(scale(survey$counselor_visits))
sum(abs(z) > 3.29, na.rm = TRUE)                    # how many outliers
sort(survey$counselor_visits, decreasing = TRUE)[1:5] # the biggest values
```

- **What this means:** `r sum(abs(as.numeric(scale(survey$counselor_visits))) > 3.29, na.rm = TRUE)` students have unusually many visits (up to 20).
:::

::: {.qstep}
**What to do, in order:**

1. **Check it's real.** A typo (71 hours of sleep) gets fixed or set to missing (Chapter 0.4).
2. **If it's real, keep it.** A student who visited the counselor 20 times is part of the story, not a mistake.
3. **Reduce its pull** instead of deleting it: use a method that resists outliers (the median, rank tests, the bootstrap, robust regression), or a transformation (next page).
4. **Report both ways** if a result depends on a few students: with and without them.

- **Watch out:** deleting inconvenient values to get a nicer p-value is **p-hacking** (tweaking an analysis until the p-value drops below .05) (Chapter 25). Decide your outlier rule **before** looking at the results.
:::
::::

<details class="check"><summary>A real student has a z-score of 4.1 on visits. Should you delete them?</summary><div>No. Real values stay. Use methods that resist outliers or a transformation, and report whether results change without them.</div></details>

