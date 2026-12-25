## Page: Avoiding overplotting

:::: {.qpage}
::: {.qstep}
Stigma and willingness are whole or half points, so many students share **exactly** the same pair of scores. Their dots land on top of each other:

```{r n04_over1, fig.height=2.6}
ggplot(survey, aes(x = stigma_post, y = help_intent)) + geom_point()
```

- **What this means:** one dot might be 1 student or 20. You can't tell.
- **The problem:** the graph hides where most students are. This is **overplotting** ("over" + "plotting": points plotted over each other).
- **Think of it like…** a photo of a crowd taken from straight above: you see the tops of the front row's heads, and everyone standing behind them disappears.
:::

::: {.qstep}
Three fixes, often used together:

```{r n04_over2, fig.height=2.8}
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_jitter(width = 0.1, height = 0.15, alpha = 0.35, size = 1.5)
```

**Reading the code:** `geom_jitter()` replaces `geom_point()`. `width = 0.1` and `height = 0.15` set how far (at most) each dot may be nudged left–right and up–down, in the units of each axis. `alpha = 0.35` makes the dots 35% solid (65% see-through).

- **Jitter** (`geom_jitter()`): nudges each dot a tiny random distance so stacked dots spread out.
- **Transparency** (`alpha =`, from 0 to 1): see-through dots, so piles look darker.
- **Smaller points** (`size =`).
- **Why it helps:** now you can see that most students sit in the middle, and that the cloud slopes downhill.
:::

::: {.qnote}
**Watch out:** jitter moves dots for the **picture only**; it never changes your data. Keep the nudge small (here 0.1) so dots stay close to their true values.
:::
::::

<details class="check"><summary>Your scatterplot of two 1–5 rating scales shows just 25 dots for 600 students. What's going on, and what's the fix?</summary><div>Overplotting: students with the same pair of ratings share one dot. Use <code>geom_jitter()</code> and <code>alpha</code>.</div></details>

