## Page: Categorical predictors: dummy coding

:::: {.qpage}
::: {.qstep}
Regression needs numbers. A category with **two** groups is easy: code it 0 and 1 (control = 0, CRMHL = 1). Its slope is then the difference between the groups' means.

With **more than two** groups, like home language (English, Spanish, Tagalog, Vietnamese, Other), make **one 0/1 column per group except one**. The group left out is the **reference group**.
:::

::: {.qstep}
| Student's language | Spanish | Tagalog | Vietnamese | Other |
|---|---|---|---|---|
| English (reference) | 0 | 0 | 0 | 0 |
| Spanish | 1 | 0 | 0 | 0 |
| Tagalog | 0 | 1 | 0 | 0 |

- **What this means:** each column asks "is this student in this group?" English speakers are 0 on all of them.
- **Why it helps:** each slope compares one group **with the reference group**.
:::

::: {.qstep}
**Regression with dummy variables.** R makes the dummies for you when the predictor is a factor. Set the reference group with `relevel()`:

```{r n06_dummy}
dl <- na.omit(survey[, c("help_intent", "home_language")])
dl$home_language <- relevel(factor(dl$home_language), ref = "English")
round(coef(summary(lm(help_intent ~ home_language, data = dl))), 3)
```

- **What this means:** the intercept (`r f(coef(lm(help_intent ~ relevel(factor(home_language), "English"), data = dl))[1])`) is the English speakers' mean willingness. Each other row is that group's mean **minus** the English mean; all are small and none is significant.
- **To test the whole category at once**, use `anova(lm(help_intent ~ home_language, data = dl))`: F = `r f(anova(lm(help_intent ~ home_language, data = dl))$F[1])`, p-value = `r f(anova(lm(help_intent ~ home_language, data = dl))[1, "Pr(>F)"], 2)`. Language doesn't predict willingness.
:::
::::

<details class="check"><summary>A categorical predictor has 4 groups. How many dummy variables does the regression need?</summary><div>3: one for each group except the reference group.</div></details>

