## Page: A worked example by hand: seven students' sleep

```{r h02, include=FALSE}
s7 <- survey$sleep_hrs[1:7]; m7 <- mean(s7); d7 <- s7 - m7
```

:::: {.qpage}
::: {.qstep}
::: {.qstudy}
**How much do these seven students sleep?**

The first seven students in our survey slept: `r paste(s7, collapse = ", ")` hours.
:::

**Mean:** add them up and divide by 7: `r paste(s7, collapse = " + ")` = `r f(sum(s7), 1)`; `r f(sum(s7), 1)` ÷ 7 = **`r f(m7, 3)`** hours.

**Median:** sort them: `r paste(sort(s7), collapse = ", ")`. With 7 values, the middle one is the 4th: **`r sort(s7)[4]`** hours.

**Range:** largest − smallest = `r max(s7)` − `r min(s7)` = **`r f(max(s7) - min(s7), 1)`** hours.
:::

::: {.qstep}
**Standard deviation, step by step.** Find each student's distance from the mean, square it, add the squares, divide by n − 1, and take the square root:

| Student | X | X − X̄ | (X − X̄)² |
|---|---|---|---|
`r paste0("| ", 1:7, " | ", s7, " | ", f(d7, 3), " | ", f(d7^2, 3), " |", collapse = "\n")`
| **Sum** | `r f(sum(s7), 1)` | 0 | **`r f(sum(d7^2), 3)`** |

$$\hat{s}^2 = \frac{\sum(X - \bar{X})^2}{n - 1} = \frac{`r f(sum(d7^2), 3)`}{6} = `r f(sum(d7^2) / 6, 3)`, \qquad \hat{s} = \sqrt{`r f(sum(d7^2) / 6, 3)`} = `r f(sd(s7), 3)`$$

The distances always add up to 0 (that's what makes the mean the balance point), which is why we square them first.

**Check in R:**

```{r h02r}
survey |>
  slice(1:7) |>                       # the first 7 students
  summarise(mean = mean(sleep_hrs), median = median(sleep_hrs),
            range = max(sleep_hrs) - min(sleep_hrs), sd = sd(sleep_hrs))
```

So these students sleep about `r f(m7, 1)` hours on average, and a typical student is about `r f(sd(s7), 1)` hours away from that average.
:::

::: {.qnote}
**Analogy:** the standard deviation is like the typical distance of houses from the town center. Some are close, some far; the SD is a fair "typical" distance.
:::
::::
