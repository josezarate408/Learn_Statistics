## Page: ANCOVA in R: fitting and interpreting the model

:::: {.qpage}
::: {.qstep}
**Packages:** **car** (`Anova()` with Type III sums of squares), **emmeans** (adjusted means and follow-ups), **ggplot2**.

**General procedure** (the same steps as ANOVA, plus the covariate checks): enter data in long format (one row per person: group, covariate, outcome); explore (means per group, covariate–outcome plot); check independence of covariate and treatment and homogeneity of slopes; fit the model; get adjusted means; follow up; report.
:::

::: {.qstep}
**Fitting an ANCOVA model.** Put the covariate first, then the group factor; use Type III sums of squares with sum-to-zero contrasts. In the code, `lm()` fits the model (outcome ~ covariate + group), and `car::Anova(anc, type = 3)` gives an ANOVA table in which each row is tested after accounting for the other:

```{r n14_fit}
anc <- lm(stigma_post ~ stigma_pre + condition, data = ad)
car::Anova(anc, type = 3)
```

```{r n14_store, include=FALSE}
aa <- car::Anova(anc, type = 3); pes14 <- aa[["Sum Sq"]][2:3] / (aa[["Sum Sq"]][2:3] + aa[["Sum Sq"]][4])
```

- **Interpreting the main model:** condition F(1, `r aa$Df[4]`) = `r f(aa[3, "F value"])`, p-value < .001. **What this means:** comparing students with the same starting stigma, the groups clearly differ afterwards.
- **Interpreting the covariate:** stigma before, F = `r f(aa[2, "F value"])`, p-value < .001. Its slope (`r f(coef(anc)[2])`) means each extra point of starting stigma goes with about `r f(coef(anc)[2], 1)` points more stigma afterwards.
:::

::: {.qstep}
**Adjusted means:** each group's mean stigma **if everyone had started at the average level**. `emmeans()` (estimated marginal means) calculates them from the model:

**Think of it like…** comparing two classes' test scores after giving the class that started further behind credit for where it began.

```{r n14_emm}
emmeans(anc, ~ condition)
```

- **Reading the output:** `emmean` is the adjusted mean, `SE` its standard error, and `lower.CL`/`upper.CL` its 95% confidence interval.
- **What this means:** adjusted means of `r f(summary(emmeans(anc, ~ condition))$emmean[1])` (control) and `r f(summary(emmeans(anc, ~ condition))$emmean[2])` (CRMHL): an adjusted program effect of about `r f(diff(summary(emmeans(anc, ~ condition))$emmean))` points.
- **Compared with no covariate:** the simple t-test gives the same direction, but the ANCOVA's standard error is smaller, so the estimate is more **precise**.
:::
::::

<details class="check"><summary>What does an adjusted mean in ANCOVA represent?</summary><div>The group's mean outcome if every group had the same (average) score on the covariate.</div></details>

