## Page: Avoiding overplotting

:::: {.qpage}
::: {.qstep}
There's a catch with scatterplots of real survey data. Stigma and willingness are recorded in whole or half points, so lots of students share **exactly** the same pair of scores, and their dots land right on top of one another. Here's what the plain `geom_point()` version looks like:

```{r n04_over1, fig.height=2.6, fig.cap="With plain geom_point(), students with identical scores hide behind one another."}
ggplot(survey, aes(x = stigma_post, y = help_intent)) + geom_point()
```

You can't tell whether a dot is one student or twenty, so the graph hides where most students actually are. This is called **overplotting**. It's like a photo of a crowd taken from directly above: you see the people in front, and everyone standing behind them disappears.
:::

::: {.qstep}
Three small changes fix it, and they work best together:

```{r n04_over2, fig.height=2.8, fig.cap="Jittered, see-through dots reveal where most students sit."}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_jitter(width = 0.1, height = 0.15, alpha = 0.35, size = 1.5)
```

First, `geom_jitter()` nudges each dot a tiny random distance (here up to 0.1 left or right and 0.15 up or down), so stacked dots spread out. Second, `alpha = 0.35` makes the dots see-through (35% solid), so places where many students pile up look darker. Third, `size = 1.5` makes the dots a bit smaller. Now you can see that most students sit in the middle and that the cloud slopes downhill.
:::

::: {.qnote}
**Watch out:** jitter only moves the dots in the **picture**; it never changes your data. Keep the nudge small so every dot stays close to its true value.
:::
::::

<details class="check"><summary>Your scatterplot of two 1–5 rating scales shows just 25 dots for 600 students. What's going on, and what's the fix?</summary><div>Overplotting: students with the same pair of ratings share one dot. Use <code>geom_jitter()</code> and <code>alpha</code>.</div></details>
