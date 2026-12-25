## Page: Mixed designs: entering and exploring the data

:::: {.qpage}
```{r n18_data, include=FALSE}
library(afex); library(emmeans)
fu18 <- read.csv("school_followup.csv")
w18 <- na.omit(merge(survey[, c("student_id", "condition", "first_gen", "stigma_pre", "stigma_post")], fu18, by = "student_id"))
w18$fg <- factor(ifelse(w18$first_gen, "first-gen", "continuing-gen"))
l18 <- data.frame(id = factor(rep(w18$student_id, 3)), condition = rep(w18$condition, 3), fg = rep(w18$fg, 3),
                  time = factor(rep(c("Before", "After", "Later"), each = nrow(w18)), levels = c("Before", "After", "Later")),
                  stigma = c(w18$stigma_pre, w18$stigma_post, w18$stigma_followup))
```

::: {.qstep}
**Where we're going.** A **mixed design** mixes the two kinds of factor you've met: **between-groups** factors (different people in each group, Chapters 13–16) and **repeated-measures** (within-person) factors (the same people measured several times, Chapter 17).

**Think of it like…** a weight-loss study: people are split into a diet group and a no-diet group (between), and everyone is weighed every month (within). The question is whether the two groups' weights **change differently** over time.

**Our design:** 2 (condition: between) × 2 (family background: between) × 3 (time: within), for `r nrow(w18)` students with all three stigma scores.

- **What this means:** each student is in **one** condition and **one** background group, but is measured at **all three** times.
- **Why it helps:** it answers the program question directly: did the two conditions change differently?
:::

::: {.qstep}
**Packages and procedure:** **afex** for the mixed ANOVA (with automatic sphericity correction), **emmeans** for follow-ups, **lme4**/**lmerTest** for the multilevel version. Procedure: long-format data → explore → fit → interpret from the highest interaction down → follow up → report.

**Entering the data:** long format, one row per student per time, with the between factors repeated on each row (a student's condition doesn't change, so it appears on all three of their rows):

```{r n18_head}
head(l18[order(l18$id), ], 6)
```
:::

::: {.qstep}
**Exploring the data:**

```{r n18_plot, fig.height=3.8}
ggplot(l18, aes(time, stigma, colour = condition, group = condition)) +
  stat_summary(fun = mean, geom = "line", linewidth = 1.2) + stat_summary(fun = mean, geom = "point", size = 2.4) +
  facet_wrap(~fg) + scale_colour_manual(values = c(control = grey, CRMHL = blue)) +
  labs(x = NULL, y = "Mean stigma (1–5)", colour = NULL) + theme(legend.position = "bottom", axis.text.x = element_text(size = 12))
```

- **Reading the graph:** one panel per family background; in each, one line per condition, joining the mean stigma at the three times.
- **What this means:** in both background groups, CRMHL stigma drops after the program and stays lower, while control barely moves. The lines aren't parallel: a condition × time interaction is likely.
:::
::::

<details class="check"><summary>In a mixed design with condition (between) and time (within), which factor's levels contain different people?</summary><div>Condition: each student is in only one condition, but appears at every time.</div></details>

