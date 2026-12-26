```{r c6setup, include=FALSE}
rd <- na.omit(survey[, c("student_id", "help_intent", "stigma_post", "mhl_post", "mhl_pre", "family_support")])
g1 <- lm(help_intent ~ stigma_post, data = rd)
g2 <- lm(help_intent ~ stigma_post + mhl_post, data = rd)
g3 <- lm(help_intent ~ stigma_post + mhl_post + mhl_pre, data = rd)
g4 <- lm(help_intent ~ stigma_post + mhl_post + mhl_pre + family_support, data = rd)
b1 <- coef(g1); b2 <- coef(g2); b3 <- coef(g3)
pm1 <- unname(b1[1] + b1[2] * 4)
pm2 <- unname(b2[1] + b2[2] * 4 + b2[3] * 16)
pm3 <- unname(b3[1] + b3[2] * 4 + b3[3] * 16 + b3[4] * 15)
R2 <- function(m) summary(m)$r.squared
```
In Chapter 5, stigma and willingness to seek help were correlated (r = `r f(cor(rd$stigma_post, rd$help_intent))`). A school counselor wants to go one step further. **For a new student, can we predict how willing they'll be to seek help, using things we can measure?** If so, the school could reach out early to students who might otherwise struggle in silence.

That's what **linear regression** does. It finds the straight-line equation that best predicts one variable (the **criterion**, Y) from one or more others (the **predictors**, X). With one predictor it's **bivariate** (simple) regression; with two or more it's **multiple** regression. Everything here is done in R with our survey.

::: {.qnote}
**The whole chapter in one breath:** regression writes an equation, Y′ = A + B₁X₁ + B₂X₂ + …, chosen so the squared prediction errors are as small as possible (**least squares**). Each B says how much the prediction changes per unit of its predictor, holding the others constant. **R²** says how much of Y the equation predicts, and the **standard error of estimate** says how far off a typical prediction is.
:::

::: {.qtip}
**Remember:** You'll meet **p-values** in this chapter, before we've properly explained them. For now, read a p-value as *how easily luck alone could produce a result like this*. Small (below .05) means luck is a poor explanation. Chapter 9 shows exactly where the number comes from.
:::
