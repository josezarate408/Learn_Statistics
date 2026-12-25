## Page: Robust ANCOVA, effect sizes and reporting

:::: {.qpage}
::: {.qstep}
**Some final remarks.** ANCOVA is at its best in **randomized** studies like ours: randomization balances the covariate, and the covariate soaks up noise. In non-randomized comparisons, adjusting for a covariate can't make groups truly comparable (Chapter 24).
:::

::: {.qstep}
**Robust ANCOVA.** (Robust = still trustworthy when assumptions are bent.) If the residuals are non-normal or their spread differs between groups, use robust (HC3) standard errors (a way of calculating the standard errors that doesn't assume equal spreads; `white.adjust = "hc3"` in the code switches it on), or bootstrap the adjusted difference (Chapter 26). (The WRS2 package also offers a trimmed-mean ANCOVA.)

```{r n14_robust}
car::Anova(anc, type = 3, white.adjust = "hc3")
```

- **What this means:** the program effect stays just as clear with robust standard errors.
:::

::: {.qstep}
**Calculating the effect size.** Partial η² (partial eta squared) for each effect. "Partial" means each effect's share is worked out after setting aside the spread explained by the other effects:

- condition: `r f(pes14[2], 3)`. **What this means:** among the spread not explained by starting stigma, the program explains about `r round(100 * pes14[2])`%.
- stigma before: `r f(pes14[1], 3)`.
- For the group difference itself, report the adjusted difference and its confidence interval.
:::

::: {.qstep}
**Reporting** (*M*~adj~ means adjusted mean):

> An ANCOVA compared stigma after the program between conditions, adjusting for stigma before the program. The covariate was related to stigma afterwards, *F*(1, `r aa$Df[4]`) = `r f(aa[2, "F value"])`, *p* < .001, partial η² = `r nz(pes14[1], 2)`. There was also a significant effect of condition, *F*(1, `r aa$Df[4]`) = `r f(aa[3, "F value"])`, *p* < .001, partial η² = `r nz(pes14[2], 2)`: adjusting for starting stigma, CRMHL students reported lower stigma (*M*~adj~ = `r f(summary(emmeans(anc, ~ condition))$emmean[2])`) than control students (*M*~adj~ = `r f(summary(emmeans(anc, ~ condition))$emmean[1])`). Regression slopes were homogeneous across conditions.
:::
::::

<details class="check"><summary>Why is ANCOVA most trustworthy in randomized studies?</summary><div>Randomization makes the groups similar on the covariate, so the covariate only reduces noise rather than having to repair differences between groups.</div></details>

