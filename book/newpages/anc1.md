## Page: What is ANCOVA?

:::: {.qpage}
```{r n14_data, include=FALSE}
library(car); library(emmeans)
ad <- na.omit(survey[, c("stigma_post", "stigma_pre", "condition", "first_gen")])
ad$grp <- factor(paste(ad$condition, ifelse(ad$first_gen, "first-gen", "continuing-gen"), sep = ", "),
                 levels = c("control, continuing-gen", "control, first-gen", "CRMHL, continuing-gen", "CRMHL, first-gen"))
```

::: {.qstep}
**Where we're going.** ANCOVA stands for **analysis of covariance**. A **covariate** is an extra measured variable, taken **before** the program, that is related to the outcome. Here the outcome is stigma after the program, and the covariate is stigma **before** it.

ANCOVA adds a covariate to an ANOVA. It does two jobs:

1. **Reduces noise.** Much of why students differ in stigma **after** the program is simply where they **started**. Taking that out of the error makes the test of the program more precise.
2. **Adjusts for differences at the start.** If one group began a bit higher, ANCOVA compares the groups **as if** they had started at the same level.

- **Think of it like** a race with a staggered start: to judge who ran fastest, you account for where each runner began.
:::

::: {.qstep}
```{r n14_scatter, echo=FALSE, fig.height=3}
ggplot(ad, aes(stigma_pre, stigma_post, colour = condition)) + geom_jitter(width = 0.06, height = 0.06, alpha = 0.3) +
  geom_smooth(method = "lm", se = FALSE, linewidth = 1.3, formula = y ~ x) +
  scale_colour_manual(values = c(control = grey, CRMHL = blue)) + labs(x = "Stigma before", y = "Stigma after", colour = NULL)
```

- **What this means:** students who started higher ended higher (both lines rise). The CRMHL line sits **below** the control line all the way along: at **any** starting level, CRMHL students ended lower. The vertical gap between the lines is the **adjusted** program effect.
- **Reading the graph:** each dot is a student (stigma before across, stigma after up). Each line is the best-fit line for one condition.
- **ANCOVA as a GLM** (general linear model, Chapter 12): it's just a regression, stigma after = b~0~ + b~1~ × stigma before + b~2~ × CRMHL.
:::
::::

<details class="check"><summary>What two jobs does a covariate do in ANCOVA?</summary><div>It reduces error (noise) and adjusts the group comparison for differences on the covariate.</div></details>

