## Page: What is a distribution?

:::: {.qpage}
::: {.qstep}
A **distribution** is simply a description of where all the values fall: which values are common and which are rare. Think of a seating chart for a stadium after the crowd has arrived. It doesn't tell you anything about one particular fan, but it shows you where everyone is sitting, packed into some sections and empty in others. Once you can see the whole crowd like that, it's easy to say whether any one seat is in a busy spot or out on its own.
:::

::: {.qstep}
Here's the confusing part. Statisticians use the word "distribution" for three different things, and they rarely tell you which one they mean. Figure 3.1 shows all three, using our students' sleep.

```{r n03_three, echo=FALSE, fig.width=4.8, fig.height=9.5, fig.cap="Three meanings of distribution, all using sleep: the data from 600 students (top), a smooth probability model (middle), and the averages of 2,000 random samples of 25 students (bottom)."}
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
g1 / g2 / g3 & scale_y_continuous(n.breaks = 3) & theme(plot.title = element_text(size = 16), plot.subtitle = element_text(size = 13))
```
:::

::: {.qstep}
The top panel is **the data's distribution**: what we actually saw. Each bar counts how many of our 600 real students slept that many hours. This is the kind of distribution you'll describe with the tools from Chapter 2 and draw with the tools from Chapter 4.

The middle panel is a **probability distribution**. It isn't data at all; it's a *model*, a smooth idealized version of the bars, the shape we'd expect if we could measure millions of students instead of 600. Its job is to let us work out chances, such as "what share of students sleep less than 6 hours?", which we'll do later in this chapter.

The bottom panel is a **sampling distribution**, and it's the strangest of the three. Here the computer picked 25 students at random, worked out their average sleep, and then did the same thing 2,000 times. Each bar counts *averages*, not students. Notice how much narrower it is than the top panel: a single student can easily sleep 5 or 10 hours, but an average of 25 students almost never lands that far from the overall mean. Sampling distributions are the foundation of every test from Chapter 9 onward, so you'll see this idea again.
:::

::: {.qnote}
**Remember:** whenever you read the word "distribution," ask yourself: a distribution of *what*? Of the data, of a model, or of an average?
:::

::: {.qstep}
Distributions also come in a handful of common **shapes**, shown in Figure 3.2.

```{r n03_shapes, echo=FALSE, fig.height=4.4, fig.cap="Four common shapes of distribution."}
set.seed(4)
sh <- rbind(data.frame(shape = "Symmetric", x = rnorm(3000)),
            data.frame(shape = "Right-skewed", x = rexp(3000)),
            data.frame(shape = "Left-skewed", x = -rexp(3000)),
            data.frame(shape = "Two peaks", x = c(rnorm(1500, -2, 0.7), rnorm(1500, 2, 0.7))))
sh$shape <- factor(sh$shape, unique(sh$shape))
ggplot(sh, aes(x)) + geom_histogram(bins = 30, fill = purple, colour = cream) +
  facet_wrap(~shape, nrow = 2, scales = "free") + labs(x = NULL, y = NULL) +
  theme(axis.text = element_blank())
```

A **symmetric** distribution looks the same on both sides, like a mirror image. A **right-skewed** one has a long tail stretching out to the right, the way counselor visits do (most students near zero, a few with many). A **left-skewed** one is the reverse. And a distribution with **two peaks** usually means you've mixed two different groups together, like the heights of a class that includes both fourth-graders and their parents. The shape matters because it tells you which summaries to trust: the mean works well for symmetric data, while skewed data call for the median (Chapter 2).
:::

::: {.qback}
Back to our 9-hour sleeper: our students' sleep looks roughly symmetric, which is good news. It means the normal curve should describe it well, and we'll use that shortly.
:::

::: {.qnext}
Next: place one value inside the distribution with a z-score.
:::
::::

<details class="check"><summary>You take 1,000 samples of 30 students and plot each sample's average stigma. Which kind of distribution is that?</summary><div>A sampling distribution: it shows how an average varies from sample to sample.</div></details>

