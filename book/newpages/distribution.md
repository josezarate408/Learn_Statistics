## Page: What is a distribution?

:::: {.qpage}
::: {.qstep}
A **distribution** shows **where all the values fall**: which values are common and which are rare.

- **What this means:** think of a seating chart for a stadium. It doesn't tell you about one fan; it shows where everyone is sitting, crowded in some sections and empty in others.
- **Why it helps:** once you can see the whole crowd, you can say whether any one value is typical or unusual.
:::

::: {.qstep}
The word "distribution" means **three different things** in this book. Here they are side by side, all about sleep:

```{r n03_three, echo=FALSE, fig.width=6.4, fig.height=6.2}
library(patchwork)
sl <- survey$sleep_hrs
set.seed(3); mns <- replicate(2000, mean(sample(sl, 25)))
g1 <- ggplot(data.frame(x = sl), aes(x)) + geom_histogram(binwidth = 0.25, fill = blue, colour = cream) +
  labs(title = "1. The data's distribution", subtitle = "600 real students' sleep", x = "Hours of sleep", y = "Students")
g2 <- ggplot(data.frame(x = seq(4, 12, 0.01)), aes(x)) +
  geom_area(aes(y = dnorm(x, mean(sl), sd(sl))), fill = orange, alpha = 0.35) +
  geom_line(aes(y = dnorm(x, mean(sl), sd(sl))), colour = orange, linewidth = 1.2) +
  labs(title = "2. A probability distribution", subtitle = "a model: the normal curve", x = "Hours of sleep", y = "How likely")
g3 <- ggplot(data.frame(x = mns), aes(x)) + geom_histogram(binwidth = 0.05, fill = green, colour = cream) +
  coord_cartesian(xlim = c(4, 12)) +
  labs(title = "3. A sampling distribution", subtitle = "averages of 2,000 samples of 25", x = "Average hours of sleep", y = "Samples")
g1 / g2 / g3
```
:::

::: {.qstep}
How to tell them apart:

- **1. The data's distribution** (blue) is what you **saw**: one bar per range of values, counting real students. **Where you'll use it:** describing data (Chapters 2 and 4).
- **2. A probability distribution** (orange) is a **model** of what *could* happen: a smooth curve instead of bars. Think of it as an idealized drawing of the blue bars, the shape the bars would take if we could measure millions of students. **Why it helps:** it lets you work out chances, like "what share of students sleep less than 6 hours?"
- **3. A sampling distribution** (green) shows how an **average** would vary if you took many samples. Here the computer picked 25 students at random, worked out their average sleep, and repeated that 2,000 times; each bar counts averages, not students. **Why it matters:** it's much narrower than the data (averages of 25 students rarely land far from the overall average, even though single students often do), and it's the basis of every test from Chapter 9 on.
:::

::: {.qnote}
**Remember:** whenever you read "distribution," ask: **distribution of what?** Of the data, of a model, or of an average?
:::

::: {.qstep}
Distributions come in a few common **shapes**:

```{r n03_shapes, echo=FALSE, fig.height=2.8}
set.seed(4)
sh <- rbind(data.frame(shape = "Symmetric (bell)", x = rnorm(3000)),
            data.frame(shape = "Right-skewed", x = rexp(3000)),
            data.frame(shape = "Left-skewed", x = -rexp(3000)),
            data.frame(shape = "Two peaks", x = c(rnorm(1500, -2, 0.7), rnorm(1500, 2, 0.7))))
sh$shape <- factor(sh$shape, unique(sh$shape))
ggplot(sh, aes(x)) + geom_histogram(bins = 30, fill = purple, colour = cream) +
  facet_wrap(~shape, nrow = 1, scales = "free") + labs(x = NULL, y = NULL) +
  theme(axis.text = element_blank())
```

- **Reading the shapes:** "symmetric" means the left and right halves are mirror images. "Right-skewed" means a long tail stretching to the right (a few very large values, like the number of counselor visits). "Left-skewed" is the reverse. "Two peaks" means two clumps.
- **What this means:** the shape tells you which summaries to trust. Symmetric → the mean works. Skewed → use the median (Chapter 2). Two peaks → you may be mixing two different groups.
:::

::: {.qback}
Sleep in our data looks roughly symmetric, a good sign that the normal curve will describe it well.
:::

::: {.qnext}
Next: place one value inside the distribution with a z-score.
:::
::::

<details class="check"><summary>You take 1,000 samples of 30 students and plot each sample's average stigma. Which kind of distribution is that?</summary><div>A sampling distribution: it shows how an average varies from sample to sample.</div></details>

