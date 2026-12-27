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

::: {.qstep}
**How a boxplot shows all of this.** A boxplot draws the five-number summary and the fences in one picture. Here's one for all students' sleep:

```{r eda_boxanat, echo=FALSE, fig.width=6.4, fig.height=2.8, fig.cap="The parts of a boxplot, using all 600 students' sleep."}
bs <- boxplot.stats(survey$sleep_hrs); st <- bs$stats; ol <- bs$out
ggplot(survey, aes(x = sleep_hrs, y = 0)) +
  geom_boxplot(width = 0.35, fill = "#dbeaf5", colour = "#2f86b8", outlier.colour = red, outlier.size = 2.4) +
  annotate("segment", x = st, xend = st, y = 0.42, yend = 0.24, colour = "grey40", arrow = arrow(length = unit(.06, "in"))) +
  annotate("text", x = st, y = c(0.62, 0.5, 0.62, 0.5, 0.62), size = 3.6, family = "Comic Relief", hjust = c(0.2, 0.5, 0.5, 0.5, 0.8),
           label = c("whisker end\n(lowest non-outlier)", "Q1", "median", "Q3", "whisker end\n(highest non-outlier)")) +
  annotate("text", x = max(ol), y = -0.36, hjust = 0.9, label = "outliers\n(beyond the fences)", colour = red, size = 3.6, family = "Comic Relief") +
  annotate("text", x = mean(st[2:4]), y = -0.36, label = "box = middle 50%\n(the IQR)", colour = "#2f86b8", size = 3.6, family = "Comic Relief") +
  scale_y_continuous(limits = c(-0.5, 0.75)) + scale_x_continuous(expand = expansion(mult = 0.06)) + labs(x = "Hours of sleep", y = NULL) +
  theme(axis.text.y = element_blank(), panel.grid.major.y = element_blank())
```

::: {.qlook}
**What to look for: reading a boxplot**

- **The line inside the box** is the median: half the students are below it, half above.
- **The box** holds the middle 50% of students (Q1 to Q3). A **tall (or wide) box** means students differ a lot; a narrow box means they're similar.
- **The whiskers** reach to the most extreme values that are **not** outliers (inside the fences).
- **Dots beyond the whiskers** are flagged values: check them, but don't delete them automatically.
- **Symmetry:** a median in the middle of the box with equal whiskers suggests a symmetrical shape. A median close to one end, or one whisker much longer, means skew. For counselor visits, the box is squashed near 0 with a long upper whisker and many dots: strong right skew.
- **What a boxplot can't show:** two humps, gaps or how many students there are. Add the points (`geom_jitter()`) or a histogram when that matters.
:::
:::

::: {.qnote}
**Analogy:** the fences are like the "unusual activity" alerts on a bank card. An alert means "take a look," not "this is fraud."
:::
::::
