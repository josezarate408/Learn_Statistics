## Page: Graphing means: bar charts with error bars, and line graphs

:::: {.qpage}
::: {.qstep}
**Bar charts and error bars.** A bar shows a group's **mean**; the **error bar** shows its 95% confidence interval (Chapter 9): the range of believable values for the true mean.

```{r n04_m1, fig.height=2.8, warning=FALSE}
ggplot(survey, aes(x = condition, y = help_intent, fill = condition)) +
  stat_summary(fun = mean, geom = "bar", width = 0.6) +
  stat_summary(fun.data = mean_cl_normal, geom = "errorbar", width = 0.15) +
  scale_fill_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8"), guide = "none") +
  labs(x = NULL, y = "Mean willingness (1–7)")
```

**Reading the code:** there are two `stat_summary()` layers. The first calculates each group's mean (`fun = mean`) and draws it as a bar. The second uses `mean_cl_normal` (the mean with its confidence limits, based on the normal curve) and draws those limits as an error bar. `guide = "none"` hides the legend, since the x-axis already names the groups.

- **What this means:** CRMHL's mean is higher, and the two error bars don't overlap, a hint the difference is real.
- **Think of it like…** a weather forecast that says "around 70°F, give or take 3." The bar is the best guess; the error bar is the "give or take." 
- **Why it helps:** the error bar shows **how sure** we are about each mean.
:::

::: {.qnote}
**Watch out:** bars hide the data. These two bars look very different, but the density plot on the previous page showed the groups overlap a lot. Report the spread too, or show the dots.
:::

::: {.qstep}
**Line graphs.** When the x-axis is **time**, join the means with lines. Stigma before, after and 6 months later:

```{r n04_m2, fig.height=2.9, warning=FALSE}
fu <- read.csv("school_followup.csv")
w <- merge(survey[, c("student_id", "condition", "stigma_pre", "stigma_post")], fu, by = "student_id")
long <- data.frame(condition = rep(w$condition, 3),
                   time = factor(rep(c("Before", "After", "6 months"), each = nrow(w)),
                                 levels = c("Before", "After", "6 months")),
                   stigma = c(w$stigma_pre, w$stigma_post, w$stigma_followup))
ggplot(long, aes(x = time, y = stigma, colour = condition, group = condition)) +
  stat_summary(fun = mean, geom = "line", linewidth = 1.2) +
  stat_summary(fun.data = mean_cl_normal, geom = "pointrange") +
  scale_colour_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8")) +
  labs(x = NULL, y = "Mean stigma (1–5)", colour = NULL)
```

**Reading the code:** most of it reshapes the data. `merge()` joins the main survey to the follow-up file by student ID, so each student's three stigma scores sit in one row. `data.frame(...)` then stacks those scores into **long format**: one row per student per time point, with a `time` column saying which. `factor(..., levels = ...)` puts the times in the right order (otherwise R sorts them alphabetically). In the graph, `group = condition` tells ggplot which points to join with a line, and `"pointrange"` draws each mean as a dot with its confidence interval.

- **What this means:** CRMHL stigma dropped after the program and stayed lower; control barely moved.
- **Why lines help:** the slope of each line shows **change**, and lines that aren't parallel show that groups changed differently (Chapter 17).
:::
::::

<details class="check"><summary>When should you join means with a line instead of drawing bars?</summary><div>When the x-axis is ordered in time (or another meaningful order), so the line shows change.</div></details>

