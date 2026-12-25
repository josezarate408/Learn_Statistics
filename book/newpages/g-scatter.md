## Page: Graphing relationships: the scatterplot

:::: {.qpage}
::: {.qstep}
Now let's put the toolkit to work, starting with the graph for **two** numbers: the **scatterplot**. Each dot is one student. To read it, pick a dot, look straight down to find that student's stigma score, then straight across to find their willingness to seek help.

```{r n04_sc1, fig.height=2.8, warning=FALSE, fig.cap="Stigma and willingness to seek help for each student. The cloud slopes downhill."}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_jitter(width = 0.1, height = 0.15, alpha = 0.3) +
  labs(x = "Stigma (1–5)", y = "Willingness (1–7)")
```

The cloud of dots slopes downhill from left to right: students with more stigma tend to be less willing to seek help. In one glance a scatterplot shows you the **direction** of a relationship (uphill or downhill), its **strength** (a tight band or a loose cloud) and any odd students who don't fit the pattern. (You'll notice we used `geom_jitter()` rather than `geom_point()`; the next page explains why.)
:::

::: {.qstep}
A line through the middle of the cloud makes the trend easier to see. `geom_smooth()` draws one, and `method = "lm"` asks for a **straight** best-fit line ("lm" stands for "linear model," and Chapter 6 explains how the line is chosen):

```{r n04_sc2, fig.height=2.8, warning=FALSE, message=FALSE, fig.cap="The same scatterplot with a straight best-fit line and its uncertainty band."}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_jitter(width = 0.1, height = 0.15, alpha = 0.25) +
  geom_smooth(method = "lm", colour = "#e07b00") +
  labs(x = "Stigma (1–5)", y = "Willingness (1–7)")
```

The grey band around the line shows how uncertain we are about where the line really goes. It's narrow in the middle, where there are lots of students, and wider at the ends, where there are fewer. If you leave out `method = "lm"`, R draws a flexible curve instead, which is a handy way of checking whether a straight line is a fair summary in the first place.
:::

::: {.qstep}
Finally, adding `colour = condition` inside `aes()` splits both the dots **and** the lines by group:

```{r n04_sc3, fig.height=3, warning=FALSE, message=FALSE, fig.cap="Separate best-fit lines for control and CRMHL students."}
ggplot(survey, aes(x = stigma_post, y = help_intent, colour = condition)) +
  geom_jitter(width = 0.1, height = 0.15, alpha = 0.3) +
  geom_smooth(method = "lm", se = FALSE, linewidth = 1.2) +
  scale_colour_manual(values = c(control = "#9aa5b1", CRMHL = "#2f86b8")) +
  labs(x = "Stigma (1–5)", y = "Willingness (1–7)", colour = NULL)
```

The two lines are roughly parallel, with CRMHL higher, which means that at any level of stigma, CRMHL students tend to be more willing to seek help. A grouped scatterplot like this is the quickest way to see whether a relationship is the same in every group. (In the code, `se = FALSE` hides the uncertainty bands so the lines are easier to compare, and `scale_colour_manual()` lets us pick the two colors ourselves.)
:::
::::

<details class="check"><summary>What does adding <code>colour = condition</code> inside aes() do to geom_smooth()?</summary><div>It fits a separate line for each condition, in its own color.</div></details>
