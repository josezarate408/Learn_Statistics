## Page: Factorial repeated-measures designs

:::: {.qpage}
```{r n16_fdata, include=FALSE}
set.seed(16)
nn <- 30; fr <- expand.grid(id = factor(1:nn), format = c("Paper", "Screen"), length = c("Short", "Long"))
pers <- rnorm(nn, 0, 1.2)
fr$recall <- round(7 + pers[as.integer(fr$id)] - 0.4 * (fr$format == "Screen") - 1 * (fr$length == "Long") - 0.9 * (fr$format == "Screen" & fr$length == "Long") + rnorm(nrow(fr), 0, 0.8), 1)
```

::: {.qstep}
A **factorial repeated-measures** design has **two or more within-person factors**. Our survey only has one (time), so here is a small made-up example: `r nn` students each read **four** texts: paper or screen × short or long, then recall what they read.

- **Think of it like…** a taste test where every judge tries every dish, rather than each judge tasting only one.
- **What this means:** every student does every combination, so both factors and their interaction are tested within people.
:::

::: {.qstep}
**Entering and exploring the data** (long format: one row per student per combination):

```{r n16_fexplore, fig.height=2.6}
head(fr, 4)
ggplot(fr, aes(length, recall, colour = format, group = format)) + stat_summary(fun = mean, geom = "line", linewidth = 1.2) +
  stat_summary(fun = mean, geom = "point", size = 2.5) + scale_colour_manual(values = c(blue, orange)) + labs(x = NULL, y = "Mean recall", colour = NULL)
```
:::

::: {.qstep}
**Factorial repeated-measures ANOVA.** In `aov_ez()`, `id` names the person column, `dv` (dependent variable) the outcome, and `within` the repeated-measures factors:

```{r n16_faov, message=FALSE}
frm <- afex::aov_ez(id = "id", dv = "recall", data = fr, within = c("format", "length"))
frm
```

- **What this means:** each effect is tested against its **own** error term (how consistently students show that effect). Here, long texts are recalled worse, screens are worse, and the screen penalty is **bigger for long texts** (the interaction).
- **Sphericity:** with only 2 levels per factor, sphericity can't be violated (there's only one difference), so no correction is needed.
- **As a GLM** (general linear model): the same model is a multilevel regression (Chapter 27), `lmer(recall ~ format * length + (1 | id))`.
- **Robust option:** bootstrap the effects, or use WRS2's trimmed-mean methods.
:::
::::

<details class="check"><summary>A within-subjects factor has only 2 levels. Do you need to check sphericity for it?</summary><div>No. With 2 levels there's only one set of differences, so sphericity always holds.</div></details>

