## Page: Growth models

:::: {.qpage}
```{r n27_gdata, include=FALSE}
fu27 <- read.csv("school_followup.csv")
w27 <- na.omit(merge(survey[, c("student_id", "school_id", "condition", "stigma_pre", "stigma_post")], fu27, by = "student_id"))
g27 <- data.frame(id = factor(rep(w27$student_id, 3)), condition = rep(w27$condition, 3), time = rep(0:2, each = nrow(w27)),
                  stigma = c(w27$stigma_pre, w27$stigma_post, w27$stigma_followup))
```

::: {.qstep}
A **growth model** is a multilevel model for **change over time**: measurements (level 1) are nested within people (level 2). Each student gets their own starting point and, optionally, their own rate of change.

**Growth curves (polynomials):** time can enter as a straight line (**linear**), with one bend (**quadratic**, time²), or more bends (cubic). Our example: stigma before (time 0), after (1) and later (2), for `r nrow(w27)` students.

**Restructuring the data:** wide → long, one row per student per time (Chapter 17). Time is coded 0, 1, 2 so that the intercept is the starting point (before the program).

**Think of it like…** each student drawing their own line (or curve) through their three scores; the model finds the average line and how much students' lines differ.
:::

::: {.qstep}
**Building the model step by step.** `I(time^2)` adds time squared: the quadratic term that lets the line bend (`I()` tells R to do the math literally). `(1 + time | id)` gives each student their own starting level and their own rate of change:

```{r n27_growth, message=FALSE, warning=FALSE}
suppressMessages(library(lmerTest))
gr1 <- lmer(stigma ~ time + (1 | id), data = g27, REML = FALSE)                   # time as a fixed effect
gr2 <- lmer(stigma ~ time + (1 + time | id), data = g27, REML = FALSE)            # random slopes for time
gr3 <- lmer(stigma ~ time + I(time^2) + (1 + time | id), data = g27, REML = FALSE)  # add a quadratic
gr4 <- lmer(stigma ~ condition * (time + I(time^2)) + (1 + time | id), data = g27, REML = FALSE)
anova(gr1, gr2, gr3, gr4)
```

- **Random slopes** (gr2): students change at different rates, a big improvement.
- **Quadratic term** (gr3): change isn't a straight line; it bends.
- **Condition × time** (gr4): the shape of change differs by condition. The best model by far.
:::

::: {.qstep}
```{r n27_gcoef}
round(coef(summary(gr4))[, c("Estimate", "Std. Error", "Pr(>|t|)")], 3)
```

- **What this means:** control students barely changed (time and time² near 0). For CRMHL students, the **linear** term is strongly negative (stigma fell) and the **quadratic** term is positive (the fall levelled off): drop, then flatten.
- **Modelling the covariance structure:** with more time points you could compare structures like AR(1) using **nlme**; with three points, random intercepts and slopes are enough.
- **Higher-order polynomials:** with 3 time points, a quadratic is the most you can fit; more points allow cubic curves.
- **Further analysis:** add predictors of **who** changed more (for example, family support) as interactions with time.
:::
::::

<details class="check"><summary>In a growth model, what does a positive quadratic term combined with a negative linear term describe?</summary><div>A decline that slows down and levels off (a curve that bends upward).</div></details>

