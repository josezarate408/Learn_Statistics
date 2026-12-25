## Page: The t, chi-square and F distributions

:::: {.qpage}
::: {.qstep}
Every test turns your result into a **test statistic**: a result measured against its noise. Then it asks: **if nothing were going on, how often would luck give a statistic this big?** To answer, each statistic has its own **distribution**: the pile of values luck alone would produce.

**Think of it like…** a "normal range" on a medical test. A doctor knows what values healthy people usually get; a result far outside that range stands out. Each distribution below is the "normal range" for a test statistic when nothing is going on, so we can see whether our result stands out.

Three distributions cover almost every test in this book.
:::

::: {.qstep}
```{r n09_dists, echo=FALSE, fig.height=8.4}
library(patchwork)
tt <- t.test(stigma_post ~ condition, data = survey)
ch <- chisq.test(table(survey$condition, survey$sought_help), correct = FALSE)
aa <- anova(lm(help_intent ~ interaction(condition, first_gen), data = survey))
g1 <- ggplot(data.frame(x = seq(-5, 5, 0.01)), aes(x)) + geom_area(aes(y = dt(x, 30)), fill = blue, alpha = 0.35) +
  geom_line(aes(y = dnorm(x)), linetype = 2, colour = grey) + geom_line(aes(y = dt(x, 3)), colour = orange, linewidth = 1) +
  geom_line(aes(y = dt(x, 30)), colour = blue, linewidth = 1.1) +
  lab(1.3, 0.38, "df = 30", blue, hjust = 0) + lab(2.2, 0.12, "df = 3:\nfatter tails", orange, hjust = 0) +
  labs(title = "t distribution", subtitle = "used by t-tests and regression slopes", x = "t", y = NULL)
g2 <- ggplot(data.frame(x = seq(0.05, 15, 0.02)), aes(x)) + geom_line(aes(y = dchisq(x, 1)), colour = blue, linewidth = 1.1) +
  geom_line(aes(y = dchisq(x, 4)), colour = orange, linewidth = 1.1) + coord_cartesian(ylim = c(0, 0.6)) +
  lab(1.6, 0.5, "df = 1", blue, hjust = 0) + lab(5, 0.17, "df = 4", orange, hjust = 0) +
  labs(title = "χ² distribution", subtitle = "used by chi-square tests", x = "χ²", y = NULL)
g3 <- ggplot(data.frame(x = seq(0.01, 6, 0.01)), aes(x)) + geom_line(aes(y = df(x, 3, 500)), colour = blue, linewidth = 1.1) +
  geom_line(aes(y = df(x, 1, 20)), colour = orange, linewidth = 1.1) + coord_cartesian(ylim = c(0, 1.1)) +
  lab(1.4, 0.85, "df = 3 and 500", blue, hjust = 0) + lab(2.2, 0.25, "df = 1 and 20", orange, hjust = 0) +
  labs(title = "F distribution", subtitle = "used by ANOVA and model comparisons", x = "F", y = NULL)
g1 / g2 / g3 & scale_y_continuous(n.breaks = 3) & theme(plot.subtitle = element_text(size = 13))
```
:::

::: {.qstep}
How they differ:

- **t:** symmetric like the normal curve, but with **fatter tails** when samples are small, because the spread is estimated from the data. With large samples it's almost the normal curve. **Used for:** comparing one or two means, correlations and regression slopes.
- **χ² (chi-square):** only positive values, skewed right. **Used for:** counts in categories (Chapter 20).
- **F:** only positive values, skewed right; it's a ratio of two variances. **Used for:** comparing several means (ANOVA) and comparing models.
- **Reading the graphs:** the higher a curve at some value, the more often luck alone produces that value. In the top panel, the grey dashed line is the normal curve; the t curves look like it but with more room in the tails.
- **Degrees of freedom (df)** set each curve's exact shape. They come from the sample size and the number of groups.
:::

::: {.qstep}
**The p-value is a tail area.** The **tail** is the thin end of a curve, far from the middle. The p-value is the share of the curve's area that lies beyond your result: the share of "luck-only" results that would be at least as extreme as yours. Our real results, placed on their distributions:

- the stigma gap: t(`r f(tt$parameter, 0)`) = `r f(abs(tt$statistic))`. **What this means:** far out in the tail, where luck almost never reaches, so p-value < .001.
- seeking help by condition: χ²(1) = `r f(ch$statistic)`, also deep in the tail: p-value < .001.
- willingness across four groups: F(`r aa$Df[1]`, `r aa$Df[2]`) = `r f(aa$F[1])`: p-value < .001.
- **Why it helps:** every test in the book works the same way. Only the distribution changes.
:::

::: {.qnote}
**Remember:** these are **sampling distributions of test statistics**: what luck alone would produce. Your data don't need to look like them.
:::
::::

<details class="check"><summary>Which distribution would you use for a test comparing four groups' means?</summary><div>The F distribution (one-way ANOVA).</div></details>

