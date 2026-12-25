## Page: Multilevel modelling in R, step by step

:::: {.qpage}
::: {.qstep}
**Now we build a multilevel model in R, one step at a time**, checking at each step whether the new piece earns its place.

**Packages:** **lme4** (`lmer()`, "linear mixed-effects regression"), **lmerTest** (adds p-values), **ggplot2**. **Entering the data:** long format, one row per student, with a school ID column. **Picturing the data:** each school's mean (Page 6 showed them).

**Ignoring the data structure** first, for comparison:

```{r n27_ignore}
summary(aov(stigma_post ~ condition, data = mld))                    # ANOVA
round(coef(summary(lm(stigma_post ~ condition + stigma_pre, data = mld)))[2, ], 3)   # ANCOVA
```

- **What this means:** both treat the 564 students as independent, so their standard errors are too small if schools matter.
:::

::: {.qstep}
**Assessing the need for a multilevel model:** compare an intercept-only regression (no predictors, everyone gets the same prediction) with an intercept-only multilevel model (each school gets its own average). In `lmer()`, `(1 | school_id)` means "let the intercept (`1`) differ by school"; `REML = FALSE` uses ordinary maximum likelihood so the models can be compared:

```{r n27_need, message=FALSE}
l0 <- lm(stigma_post ~ 1, data = mld)
mm0 <- lmer(stigma_post ~ 1 + (1 | school_id), data = mld, REML = FALSE)
anova(mm0, l0)
```

- **What this means:** letting schools have their own intercepts improves the fit (χ²(1) = `r f(as.numeric(2 * (logLik(mm0) - logLik(l0))), 1)`, p-value < .001). Schools differ, so a multilevel model is needed.
:::

::: {.qstep}
**Adding fixed effects, random slopes and an interaction**, one at a time. `(1 + pre_gm | school_id)` lets both the intercept **and** the effect of starting stigma differ by school (a random slope); `condition * pre_gm` adds their interaction. `anova()` compares the five models in order:

```{r n27_build, message=FALSE, warning=FALSE}
mm1 <- lmer(stigma_post ~ condition + (1 | school_id), data = mld, REML = FALSE)
mm2 <- lmer(stigma_post ~ condition + pre_gm + (1 | school_id), data = mld, REML = FALSE)
mm3 <- lmer(stigma_post ~ condition + pre_gm + (1 + pre_gm | school_id), data = mld, REML = FALSE)
mm4 <- lmer(stigma_post ~ condition * pre_gm + (1 + pre_gm | school_id), data = mld, REML = FALSE)
anova(mm0, mm1, mm2, mm3, mm4)
```

- **Condition** (mm1) and **starting stigma** (mm2) each improve the model clearly.
- **A random slope** for starting stigma (mm3) adds nothing: schools don't differ in how strongly starting stigma predicts later stigma. R may warn of a **singular fit**, meaning a variance was estimated at 0: simplify the model.
- **The interaction** (mm4) adds nothing either: the program helped students at every starting level.
- **A notable result:** once starting stigma is in the model, the schools' own variance drops to about 0. School differences in stigma afterwards were mostly differences in where their students **started**.
:::
::::

<details class="check"><summary>R warns "boundary (singular) fit" after you add a random slope. What does that usually mean?</summary><div>A random-effect variance was estimated as (nearly) zero, so the model is too complex for the data; drop that random effect.</div></details>

