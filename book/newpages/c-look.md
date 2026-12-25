## Page: Looking at relationships

:::: {.qpage}
```{r n05_data, include=FALSE}
cd <- na.omit(survey[, c("stigma_post", "help_intent", "mhl_post", "condition", "family_support")])
```

::: {.qstep}
**Where we're going.** This chapter is about one question: when one variable goes up, does another tend to go up or down with it? That's called a **relationship** (or an **association**). Here, our question is: do students with more stigma tend to be less willing to seek help?

Always **look** first. Each dot is one student: stigma across, willingness up.

```{r n05_look, echo=FALSE, fig.height=3}
ggplot(cd, aes(stigma_post, help_intent)) + geom_jitter(width = 0.08, height = 0.15, alpha = 0.3, colour = blue) +
  labs(x = "Stigma (1–5)", y = "Willingness to seek help (1–7)")
```

A scatterplot shows three things:

- **Direction:** the cloud slopes **down**, so more stigma goes with less willingness (a **negative** relationship).
- **Strength:** the dots form a loose cloud, not a tight line, so the link is moderate.
- **Form:** roughly a straight line, not a curve.
- **Think of it like…** two dancers. If one steps forward whenever the other steps forward, they move together (positive). If one steps back whenever the other steps forward, they move in opposite directions (negative). If their steps have nothing to do with each other, there's no relationship.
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

- **Reading the three panels:** in "Positive," higher x goes with higher y. In "None," the dots form a shapeless blob. In "Negative," higher x goes with lower y, like our stigma and willingness.
- **Why it helps:** the number we build next (the correlation) only makes sense once you've seen which pattern you have, and that it's a straight line rather than a curve.
:::

::: {.qstep}
**Why you must always plot first.** Here is a made-up pattern that is very strong but **curved**: a U-shape, like how anxiety and performance are sometimes described (too little or too much both hurt).

```{r n05_ushape, fig.height=2.6}
set.seed(8)
u <- data.frame(x = seq(-2, 2, length.out = 150))
u$y <- u$x^2 + rnorm(150, 0, 0.3)
cor(u$x, u$y)
ggplot(u, aes(x, y)) + geom_point(alpha = 0.5, colour = purple) + labs(x = "X", y = "Y")
```

- **What this means:** the dots follow a clear, tight U, yet the correlation is about `r set.seed(8); u2 <- data.frame(x = seq(-2, 2, length.out = 150)); u2$y <- u2$x^2 + rnorm(150, 0, 0.3); f(cor(u2$x, u2$y))`, essentially **zero**.
- **Why:** Pearson's r only measures **straight-line** togetherness. On the left half Y falls as X rises; on the right half Y rises. The two halves cancel out.
- **The lesson:** r = 0 means "no straight-line relationship," not "no relationship." Look at the picture before you trust the number.
:::
::::

<details class="check"><summary>A scatterplot's dots rise from bottom left to top right in a tight band. Describe the relationship.</summary><div>Positive (both go up together) and strong (a tight band).</div></details>

