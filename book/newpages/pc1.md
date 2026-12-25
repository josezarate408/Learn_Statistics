## Page: The theory behind part and partial correlation

:::: {.qpage}
```{r n07_data, include=FALSE}
pd <- na.omit(survey[, c("family_support", "help_intent", "stigma_post", "mhl_post")])
r_fw <- cor(pd$family_support, pd$help_intent); r_fs <- cor(pd$family_support, pd$stigma_post); r_sw <- cor(pd$stigma_post, pd$help_intent)
```

::: {.qstep}
**Where we're going.** Sometimes two variables are linked only because a third variable is linked to both. **Partial correlation** asks: if we take that third variable out of the picture, is there still a link?

**Our question:** students with more family support are a bit more willing to seek help. Is that because of family support itself, or because supported students have less stigma, and less stigma means more willingness?

The three plain correlations:

```{r n07_mat}
round(cor(pd[, c("family_support", "stigma_post", "help_intent")]), 2)
```

- Family support and willingness: `r f(r_fw)` (a small positive link).
- Family support and stigma: `r f(r_fs)`: more support, less stigma.
- Stigma and willingness: `r f(r_sw)`: more stigma, less willingness.
- **The problem:** some of family support's link with willingness might travel **through** stigma.
:::

::: {.qstep}
Picture each variable's spread as a circle. Where two circles overlap, the variables share variance (that's *r*²).

```{r n07_venn, echo=FALSE, fig.height=3.2}
circ <- function(x0, y0, r = 1, n = 200) { t <- seq(0, 2 * pi, length = n); data.frame(x = x0 + r * cos(t), y = y0 + r * sin(t)) }
cc <- rbind(cbind(circ(0, 0), v = "Willingness"), cbind(circ(1.1, 0.2), v = "Family support"), cbind(circ(0.55, -0.85), v = "Stigma"))
ggplot(cc, aes(x, y, fill = v)) + geom_polygon(alpha = 0.3, colour = "grey30") + coord_equal() +
  annotate("text", x = -0.45, y = 0.15, label = "Willingness", family = "Comic Relief", size = 3.6) +
  annotate("text", x = 1.6, y = 0.55, label = "Family\nsupport", family = "Comic Relief", size = 3.6) +
  annotate("text", x = 0.55, y = -1.35, label = "Stigma", family = "Comic Relief", size = 3.6) +
  annotate("text", x = 0.62, y = 0.32, label = "A", fontface = "bold", size = 5) +
  annotate("text", x = 0.6, y = -0.25, label = "B", fontface = "bold", size = 5) +
  scale_fill_manual(values = c(Willingness = blue, `Family support` = orange, Stigma = green), guide = "none") + theme_void()
```

- **A** is what family support shares with willingness **only**.
- **B** is what all three share: the part that might just be stigma.
- **What this means:** the plain correlation counts A **and** B. Partial and part correlations remove B.
- **The classic example:** ice cream sales and drownings rise and fall together. But both go up in **hot weather**. Compare only days with the **same temperature**, and the link between ice cream and drowning disappears. That's exactly what a partial correlation does: it "holds temperature constant," leveling the playing field.
- **Think of it like…** two friends who both like a band. Do they like each other, or do they just keep turning up at the same concerts? Removing B is like asking how close they'd be if the band didn't exist.
:::

::: {.qstep}
**Two ways to remove B:**

- **Partial correlation:** remove stigma from **both** family support and willingness, then correlate what's left. **What this means:** "comparing students with the same stigma, does family support still go with willingness?"
- **Semi-partial (part) correlation:** remove stigma from family support **only**. **What this means:** "how much of all the differences in willingness does family support explain uniquely?"
:::
::::

<details class="check"><summary>In the circle picture, which area does a partial correlation keep?</summary><div>The overlap between X and Y that isn't shared with the control variable (area A), relative to what's left of each after removing the control.</div></details>

