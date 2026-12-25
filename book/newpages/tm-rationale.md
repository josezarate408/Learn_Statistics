## Page: The t-test: rationale, and the t-test as a general linear model

:::: {.qpage}
::: {.qstep}
**The rationale for the t-test**, in four steps:

1. Two samples give two means; they'll differ a little even if the program did nothing.
2. Work out how much they'd usually differ by luck: the **standard error of the difference**.
3. Divide the real difference by it: **t = difference ÷ standard error**.
4. Look up how often luck alone gives a t that big. A t of 1 means the difference is the size luck typically makes; a t of 5 means five times that. Then look it up (the t distribution, Chapter 9): the **p-value**.
:::

::: {.qstep}
**The t-test as a general linear model.** Here's a surprise that will save you a lot of learning later. Code the groups as 0 (control) and 1 (CRMHL) and fit a regression (Chapter 6). R does the 0/1 coding itself when the predictor is a category:

```{r n12_glm}
round(coef(summary(lm(help_intent ~ condition, data = survey))), 3)
```

- **What this means:** the intercept (`r f(coef(lm(help_intent ~ condition, data = survey))[1])`) is the control mean. The slope (`r f(coef(lm(help_intent ~ condition, data = survey))[2])`) is the **difference** between the means, and its t value (`r f(coef(summary(lm(help_intent ~ condition, data = survey)))[2, 3])`) is exactly the Student's t-test.
- **Think of it like…** a Swiss Army knife: one tool that folds out into many. A **general linear model** is that tool, and the t-test is one of its blades.
- **Why it helps:** t-tests, ANOVA and regression are all the **same model** (outcome = model + error). Learn it once and every later chapter is a variation.
:::

::: {.qnote}
**Assumptions to check:** independence; roughly normal scores in each group (or a large sample); equal spreads (for Student's t only; Welch's t doesn't need it). How to check each one: [Chapter 10, Exploring assumptions](10-assumptions.html).
:::
::::

<details class="check"><summary>In lm(outcome ~ group) with groups coded 0 and 1, what does the slope equal?</summary><div>The difference between the two groups' means.</div></details>

