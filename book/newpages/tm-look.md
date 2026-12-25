## Page: Looking at differences

:::: {.qpage}
::: {.qstep}
**Where we're going.** This chapter compares **two** groups or two time points: do CRMHL students differ from control students? Did students change from before to after the program?

There are two ways to collect data for comparing two conditions:

- **Independent design:** **different** people in each condition (CRMHL students vs control students).
- **Repeated measures:** the **same** people in both conditions (each student's knowledge before **and** after).

- **Think of it like…** testing two running shoes. You could give shoe A to one group of runners and shoe B to another (independent), or have every runner try both shoes (repeated measures). Trying both is fairer, because each runner is compared with themselves.
- **Why it matters:** the two designs need different t-tests, and different error bars.
:::

::: {.qstep}
A good first look at an independent design: each group's mean with **error bars** (95% confidence intervals).

```{r n12_eb, echo=FALSE, fig.height=2.8}
ggplot(survey, aes(condition, help_intent, colour = condition)) +
  stat_summary(fun.data = mean_cl_normal, geom = "pointrange", size = 0.8, linewidth = 1.2) +
  scale_colour_manual(values = c(control = grey, CRMHL = blue), guide = "none") +
  labs(x = NULL, y = "Mean willingness (1–7)")
```

- **Reading the graph:** each dot is a group's mean willingness; the line through it is the 95% confidence interval, the range where the group's true mean probably lies.
- **What this means:** the CRMHL mean is higher, and the two intervals don't overlap.
:::

::: {.qstep}
**Sampling distributions and the standard error, again.** If the program did nothing, the difference between two sample means would still bounce around zero by luck. The spread of those luck-differences is the **standard error of the difference**.

- **What this means:** it's the yardstick for "how big a difference does luck usually make?" If luck usually makes differences of about 0.2 points, a difference of 1 point stands out; a difference of 0.1 doesn't.
- **Why it helps:** every t-test is just **difference ÷ standard error of the difference**. The two designs only differ in how they measure that standard error.
:::
::::

<details class="check"><summary>Each student is tested with and without music. Independent or repeated-measures design?</summary><div>Repeated measures: the same students are in both conditions.</div></details>

