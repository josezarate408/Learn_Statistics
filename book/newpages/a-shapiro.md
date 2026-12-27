## Page: Testing whether a distribution is normal

:::: {.qpage}
::: {.qstep}
The **Shapiro–Wilk test** asks: "could these data have come from a normal distribution?"

- **Think of it like…** a smoke detector for non-normality: it beeps (small p-value) when the data stray from a bell shape.
- **Null hypothesis** (the starting assumption the test tries to rule out): the data are normal. So a **small** p-value (below .05) says "not normal."
- **What R gives you:** *W*, between 0 and 1. Closer to 1 = closer to normal.
:::

::: {.qstep}
Doing the Shapiro–Wilk test in R:

```{r n10_sw}
shapiro.test(survey$sleep_hrs)
shapiro.test(survey$counselor_visits)
```

- **Sleep:** p-value = `r f(shapiro.test(survey$sleep_hrs)$p.value, 2)`, not significant. **What this means:** no evidence against normality.
- **Visits:** W = `r f(shapiro.test(survey$counselor_visits)$statistic)`, p-value below .001. **What this means:** clearly not normal, which matches the picture.
:::

::: {.qstep}
**For groups,** test each one. With the tidyverse, group the students and run the test inside `summarise()`: `survey |> group_by(condition) |> summarise(W = shapiro.test(sleep_hrs)$statistic, p = shapiro.test(sleep_hrs)$p.value)`.

**Reporting the Shapiro–Wilk test** (APA style):

> Counselor visits were not normally distributed, *W* = `r nz(shapiro.test(survey$counselor_visits)$statistic, 2)`, *p* < .001, with strong positive skew (skew = `r f(psych::describe(survey$counselor_visits)$skew)`).
:::

::: {.qnote}
**Watch out: the test depends on sample size.**

- With **big** samples it flags tiny, harmless bumps. Willingness looks fine in the plots, yet with 535 students Shapiro–Wilk gives p-value `r pv(shapiro.test(survey$help_intent)$p.value)`.
- With **small** samples it misses real problems. A random 30 students' sleep gives p-value = `r set.seed(1); f(shapiro.test(sample(na.omit(survey$sleep_hrs), 30))$p.value, 2)`.
- **Best practice:** always look at the plots and the skew first. Use the test as a supporting detail, never on its own.
:::
::::

<details class="check"><summary>Shapiro–Wilk gives p = .02 for 2,000 students, but the Q-Q plot is almost a straight line. Should you worry?</summary><div>Probably not. With huge samples the test flags tiny departures; the plot shows the shape is close to normal, and large samples protect the test anyway.</div></details>

