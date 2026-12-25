## Page: Looking at relationships

:::: {.qpage}
```{r n05_data, include=FALSE}
cd <- na.omit(survey[, c("stigma_post", "help_intent", "mhl_post", "condition", "family_support")])
```

::: {.qstep}
Always **look** first. Each dot is one student: stigma across, willingness up.

```{r n05_look, echo=FALSE, fig.height=3}
ggplot(cd, aes(stigma_post, help_intent)) + geom_jitter(width = 0.08, height = 0.15, alpha = 0.3, colour = blue) +
  labs(x = "Stigma (1–5)", y = "Willingness to seek help (1–7)")
```

A scatterplot shows three things:

- **Direction:** the cloud slopes **down**, so more stigma goes with less willingness (a **negative** relationship).
- **Strength:** the dots form a loose cloud, not a tight line, so the link is moderate.
- **Form:** roughly a straight line, not a curve.
:::

::: {.qstep}
The three basic patterns:

```{r n05_patterns, echo=FALSE, fig.height=2.3}
set.seed(5); x <- rnorm(150)
pp <- rbind(data.frame(p = "Positive", x = x, y = x + rnorm(150, 0, 0.7)),
            data.frame(p = "None", x = x, y = rnorm(150)),
            data.frame(p = "Negative", x = x, y = -x + rnorm(150, 0, 0.7)))
pp$p <- factor(pp$p, c("Positive", "None", "Negative"))
ggplot(pp, aes(x, y)) + geom_point(alpha = 0.5, colour = purple, size = 1) + facet_wrap(~p) +
  labs(x = NULL, y = NULL) + theme(axis.text = element_blank())
```

- **Why it helps:** the number we build next (the correlation) only makes sense once you've seen which pattern you have, and that it's a straight line rather than a curve.
:::
::::

<details class="check"><summary>A scatterplot's dots rise from bottom left to top right in a tight band. Describe the relationship.</summary><div>Positive (both go up together) and strong (a tight band).</div></details>

