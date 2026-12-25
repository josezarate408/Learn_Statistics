## Page: Introduction to repeated-measures designs

:::: {.qpage}
```{r n16_data, include=FALSE}
fu16 <- read.csv("school_followup.csv")
w16 <- na.omit(merge(survey[, c("student_id", "condition", "stigma_pre", "stigma_post")], fu16, by = "student_id"))
w16 <- w16[w16$condition == "CRMHL", ]
l16 <- data.frame(id = factor(rep(w16$student_id, 3)),
                  time = factor(rep(c("Before", "After", "Later"), each = nrow(w16)), levels = c("Before", "After", "Later")),
                  stigma = c(w16$stigma_pre, w16$stigma_post, w16$stigma_followup))
```

::: {.qstep}
In a **repeated-measures** design, every person is measured under **every** condition. Here: `r nrow(w16)` CRMHL students, each measured **before** the program, right **after**, and **later** (6 months on).

- **What this means:** each student is compared with themselves, like the paired t-test (Chapter 12) but with three or more measurements.
- **Think of it like…** tracking your own weight on the same scale every week instead of comparing yourself with other people. Your own starting point is built in, so even small changes show up.
- **Why it helps:** differences between students (some always hold more stigma) drop out of the error, so the test is more sensitive and needs fewer people.
:::

::: {.qstep}
**Entering the data.** Data usually arrive **wide** (one row per student, one column per time). Most R tools need **long** format (one row per student per time):

```{r n16_long}
head(w16[, c("student_id", "stigma_pre", "stigma_post", "stigma_followup")], 3)   # wide
head(l16[order(l16$id), ], 6)                                                     # long
```

**Reading the code:** `head(..., 3)` shows the first 3 rows of the wide data; `head(l16[order(l16$id), ], 6)` sorts the long data by student and shows the first 6 rows (2 students × 3 times).

- **What this means:** 3 measurements per student → 3 rows per student in long format. `tidyr::pivot_longer()` does the reshaping in one line.
:::

::: {.qstep}
**Exploring the data:**

```{r n16_plot, fig.height=2.6}
ggplot(l16, aes(time, stigma, group = 1)) + stat_summary(fun = mean, geom = "line", colour = blue, linewidth = 1.2) +
  stat_summary(fun.data = mean_cl_normal, geom = "pointrange", colour = blue) + labs(x = NULL, y = "Mean stigma (1–5)")
```

- **What this means:** stigma dropped after the program and rose only slightly by the follow-up. (These error bars include differences between students, so they overstate the uncertainty; see Chapter 12.)
:::
::::

<details class="check"><summary>30 students are each measured at 4 times. How many rows does the long-format data have?</summary><div>30 × 4 = 120.</div></details>

