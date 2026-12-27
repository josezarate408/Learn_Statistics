## Page: A worked example by hand: the five-number summary and outlier fences

```{r eda_h, include=FALSE}
v9 <- survey$counselor_visits[c(1:8, which.max(survey$counselor_visits))]
sv <- sort(v9); qq <- quantile(v9, c(.25, .5, .75)); i9 <- qq[3] - qq[1]
```

:::: {.qpage}
::: {.qstep}
::: {.qstudy}
**Nine students' counselor visits**

The first eight students plus the student with the most visits: `r paste(v9, collapse = ", ")`.
:::

**Sort them:** `r paste(sv, collapse = ", ")`.

**The five-number summary:**

- **Minimum:** `r sv[1]`
- **Q1 (25th percentile):** `r qq[1]`
- **Median:** the middle (5th of 9) value: `r qq[2]`
- **Q3 (75th percentile):** `r qq[3]`
- **Maximum:** `r sv[9]`

(R's `quantile()` finds Q1 and Q3 by interpolating between values; different software uses slightly different rules, so hand answers can differ a little.)
:::

::: {.qstep}
**Outlier fences (Tukey's rule).** The interquartile range is IQR = Q3 − Q1 = `r qq[3]` − `r qq[1]` = `r i9`. A value is a possible outlier if it's more than 1.5 IQRs beyond the box:

- Lower fence: Q1 − 1.5 × IQR = `r qq[1]` − 1.5 × `r i9` = `r qq[1] - 1.5 * i9`
- Upper fence: Q3 + 1.5 × IQR = `r qq[3]` + 1.5 × `r i9` = **`r qq[3] + 1.5 * i9`**

The value `r sv[9]` is beyond the upper fence, so it's flagged. Boxplots draw these fences automatically: points beyond the whiskers are the flagged values.

**For all `r length(v)` students:** Q1 = `r q1`, Q3 = `r q3`, so the upper fence is `r q3` + 1.5 × `r iq` = `r hi_f`, and **`r sum(v > hi_f)`** students are flagged.

```{r eda_fence}
v <- survey$counselor_visits
q <- quantile(v, c(.25, .75)); fence <- q[2] + 1.5 * diff(q)
c(upper_fence = unname(fence), flagged = sum(v > fence))
boxplot.stats(v)$stats              # R's five numbers for the boxplot (whisker ends, hinges, median)
```

**Flagged doesn't mean wrong.** In a skewed count like this, many students beyond the fence are real: some students really do see a counselor 10 or 20 times. Check flagged values against the codebook and the raw data; fix them only if they're errors, and never delete them just because they're inconvenient.
:::

::: {.qnote}
**Analogy:** the fences are like the "unusual activity" alerts on a bank card. An alert means "take a look," not "this is fraud."
:::
::::
