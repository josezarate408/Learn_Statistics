## Page: Graphing means: bar charts with error bars, and line graphs

:::: {.qpage}
::: {.qstep}
Often you want to show just the **average** of each group. A bar chart does that, with one bar per group, as tall as the group's mean. On top of each bar sits an **error bar**, which shows the group's 95% confidence interval (Chapter 9): the range of believable values for the true mean. Think of a weather forecast that says "around 70°F, give or take 3." The bar is the best guess; the error bar is the "give or take."

```{r n04_m1, fig.height=2.8, warning=FALSE, fig.cap="Mean willingness to seek help in each condition, with 95% confidence intervals."}
ggplot(survey, aes(x = condition, y = help_intent, fill = condition)) +
  stat_summary(fun = mean, geom = "bar", width = 0.6) +
  stat_summary(fun.data = mean_cl_normal, geom = "errorbar", width = 0.15) +
  scale_fill_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8"), guide = "none") +
  labs(x = NULL, y = "Mean willingness (1–7)")
```

The CRMHL bar is taller, and the two error bars don't overlap, which hints that the difference is real. (In the code, the first `stat_summary()` draws the means as bars, and the second uses `mean_cl_normal` to draw the confidence limits as error bars.)
:::

::: {.qnote}
**Watch out:** bars hide the data. These two bars look very different, yet the density plot on the previous page showed how much the groups overlap. Show the spread too, or show the dots.
:::

::: {.qstep}
When the x-axis is **time**, join the means with lines instead of bars, because the slope of a line shows change. Here is stigma before the program, right after it, and six months later:

```{r n04_m2, fig.height=2.9, warning=FALSE, fig.cap="Mean stigma before, right after and six months after the program, by condition."}
fu <- read.csv("school_followup.csv")
long <- survey |>
  select(student_id, condition, stigma_pre, stigma_post) |>
  inner_join(fu, by = "student_id") |>                     # add the follow-up scores
  pivot_longer(c(stigma_pre, stigma_post, stigma_followup), names_to = "time", values_to = "stigma") |>
  mutate(time = factor(time, levels = c("stigma_pre", "stigma_post", "stigma_followup"),
                       labels = c("Before", "After", "6 months")))
ggplot(long, aes(x = time, y = stigma, colour = condition, group = condition)) +
  stat_summary(fun = mean, geom = "line", linewidth = 1.2) +
  stat_summary(fun.data = mean_cl_normal, geom = "pointrange") +
  scale_colour_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8")) +
  labs(x = NULL, y = "Mean stigma (1–5)", colour = NULL)
```

CRMHL students' stigma dropped after the program and stayed lower, while control students barely moved. Lines that aren't parallel, like these, tell you the groups changed differently, an idea we'll test properly in Chapter 17. (Most of the code reshapes the data into **long format**, with one row per student per time point, which is what ggplot needs for a line graph.)
:::
::::

<details class="check"><summary>When should you join means with a line instead of drawing bars?</summary><div>When the x-axis is ordered in time (or another meaningful order), so the line shows change.</div></details>
