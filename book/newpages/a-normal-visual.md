## Page: The assumption of normality: checking it visually

:::: {.qpage}
::: {.qstep}
**Normal of what?** The assumption is about the **sampling distribution** (how means would vary) or the **residuals** (each person's distance from their group's mean or from the line). For a single group, the scores themselves stand in for both.

- **Why it matters:** checking the wrong thing (like all students mixed together, when you're comparing two groups) can make good data look bad.
:::

::: {.qstep}
It's that frequency distribution again. Start with a **histogram** and a **Q-Q plot**, side by side:

```{r n10_vis, fig.height=4.6}
library(patchwork)
h1 <- ggplot(survey, aes(sleep_hrs)) + geom_histogram(binwidth = 0.5, fill = blue, colour = cream) + labs(title = "Sleep: histogram", x = "Hours", y = NULL)
q1 <- ggplot(survey, aes(sample = sleep_hrs)) + stat_qq(alpha = 0.4) + stat_qq_line(colour = red) + labs(title = "Sleep: Q-Q plot", x = "Expected if normal", y = "Actual")
h2 <- ggplot(survey, aes(counselor_visits)) + geom_histogram(binwidth = 1, fill = orange, colour = cream) + labs(title = "Visits: histogram", x = "Visits", y = NULL)
q2 <- ggplot(survey, aes(sample = counselor_visits)) + stat_qq(alpha = 0.4) + stat_qq_line(colour = red) + labs(title = "Visits: Q-Q plot", x = "Expected if normal", y = "Actual")
(h1 + q1) / (h2 + q2)
```
:::

::: {.qstep}
How to read them:

- **Sleep:** a symmetric hump, and the Q-Q dots hug the red line. **What this means:** roughly normal.
- **Counselor visits:** most students at 0, with a long tail to the right, and the Q-Q dots curve away from the line. **What this means:** strongly **right-skewed**, not normal.
- **How a Q-Q plot works:** it lines up your sorted values against where they'd be if the data were perfectly normal. On the line = normal; a curve = skew; dots peeling off at the ends = heavy tails or outliers.
:::
::::

<details class="check"><summary>A Q-Q plot's dots bend upward at the right end. What does that suggest?</summary><div>A long right tail: more large values than a normal distribution would have (right skew).</div></details>

