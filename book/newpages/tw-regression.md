## Page: Factorial ANOVA as regression

:::: {.qpage}
::: {.qstep}
**Factorial designs.** Crossing two factors makes every combination a **cell**: 2 conditions × 2 backgrounds = 4 cells. Here, every student is in exactly one cell, so it's an **independent factorial design**.
:::

::: {.qstep}
**An example with two independent variables.** Code each factor as 0/1 and add a third column: their **product**, the **interaction term**.

| Cell | CRMHL (A) | first-gen (B) | A × B |
|---|---|---|---|
| control, continuing-gen | 0 | 0 | 0 |
| control, first-gen | 0 | 1 | 0 |
| CRMHL, continuing-gen | 1 | 0 | 0 |
| CRMHL, first-gen | 1 | 1 | 1 |

willingness = b~0~ + b~1~A + b~2~B + b~3~(A × B) + error
:::

::: {.qstep}
```{r n14_reg}
round(coef(lm(help_intent ~ condition * fg, data = survey)), 3)
```

- **b~0~** (intercept): the control, continuing-gen mean.
- **b~1~** (`conditionCRMHL`): the program effect **for continuing-gen students**.
- **b~2~** (`fgfirst-gen`): the background difference **in control schools**.
- **b~3~** (the interaction): how much **more** (or less) the program helps first-gen students than continuing-gen students. Here it's small (`r f(coef(lm(help_intent ~ condition * fg, data = survey))[4])`).
- **Extending the model:** more factors add more columns and more products (Chapter 16 adds a third factor).
:::
::::

<details class="check"><summary>In the regression version of a 2 × 2 ANOVA, which coefficient tests the interaction?</summary><div>The coefficient for the product term (A × B).</div></details>

