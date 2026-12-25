## Page: Assumptions and issues in ANCOVA

:::: {.qpage}
::: {.qstep}
ANCOVA needs the usual ANOVA assumptions (Chapter 10), plus two of its own. Both make sure that "adjusting for the covariate" is a fair thing to do.

**1. Independence of the covariate and the treatment effect.** The groups shouldn't differ on the covariate because of the treatment, and ideally not at all.

```{r n14_indep}
t.test(stigma_pre ~ condition, data = ad)
```

**Reading the code:** an ordinary t-test (Chapter 12) comparing **starting** stigma between the conditions.

- **What this means:** before the program, the groups were similar (p-value = `r nz(t.test(stigma_pre ~ condition, data = ad)$p.value, 2)`), as expected from random assignment. ANCOVA is on safe ground.
- **Why it matters:** if groups differ on the covariate for reasons tied to the groups themselves (say, comparing anxious and non-anxious people while "controlling for" depression, which is part of anxiety), ANCOVA can't fix it: it removes part of the very difference you care about.
- **The golden rule:** measure the covariate **before** the treatment.
:::

::: {.qstep}
**2. Homogeneity of regression slopes.** The covariate–outcome line should have the **same slope** in every group (parallel lines, as on the last page). In plain words: the covariate should relate to the outcome **in the same way** in each group. Test it by adding the **interaction** (whether the before–after relationship depends on condition). In the code, `stigma_pre * condition` fits stigma before, condition **and** their interaction; the `options(...)` line sets up R's contrast coding so that **Type III** tests (each effect tested after all the others) work correctly:

```{r n14_slopes}
options(contrasts = c("contr.sum", "contr.poly"))
car::Anova(lm(stigma_post ~ stigma_pre * condition, data = ad), type = 3)
```

- **What this means:** the `stigma_pre:condition` interaction is not significant (p-value = `r nz(car::Anova(lm(stigma_post ~ stigma_pre * condition, data = ad), type = 3)[4, "Pr(>F)"], 2)`): the slopes are parallel.
- **Why it matters:** if the slopes differed, the program effect would depend on the starting level, and one adjusted difference couldn't describe it.
:::
::::

<details class="check"><summary>The slope of the covariate differs a lot between groups. What does that mean for ANCOVA?</summary><div>The homogeneity of regression slopes assumption is broken: the group difference depends on the covariate's value, so a single adjusted effect is misleading.</div></details>

