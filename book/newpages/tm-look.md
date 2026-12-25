## Page: Looking at differences

:::: {.qpage}
::: {.qstep}
There are two ways to collect data for comparing two conditions:

- **Independent design:** **different** people in each condition (CRMHL students vs control students).
- **Repeated measures:** the **same** people in both conditions (each student's knowledge before **and** after).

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

- **What this means:** the CRMHL mean is higher, and the two intervals don't overlap.
:::

::: {.qstep}
**Sampling distributions and the standard error, again.** If the program did nothing, the difference between two sample means would still bounce around zero by luck. The spread of those luck-differences is the **standard error of the difference**.

- **What this means:** it's the yardstick for "how big a difference does luck usually make?"
- **Why it helps:** every t-test is just **difference ÷ standard error of the difference**. The two designs only differ in how they measure that standard error.
:::
::::

<details class="check"><summary>Each student is tested with and without music. Independent or repeated-measures design?</summary><div>Repeated measures: the same students are in both conditions.</div></details>

