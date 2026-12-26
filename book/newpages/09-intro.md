```{r c9setup, include=FALSE}
set.seed(5); sl100 <- sample(survey$sleep_hrs, 100)
xb <- mean(sl100); s100 <- sd(sl100); se <- s100 / sqrt(100); mu0 <- 8.2
zv <- (xb - mu0) / se
lo2 <- mu0 - 1.96 * se; hi2 <- mu0 + 1.96 * se; lo1 <- mu0 - 1.645 * se
xb2 <- 8.05; z2 <- (xb2 - mu0) / se
beta2 <- pnorm(hi2, xb2, se) - pnorm(lo2, xb2, se)
tiny <- c(ID020 = 3, ID001 = 4, ID002 = 5)
```
Everything so far has described the students we actually measured. From here on, the question changes: **what can our sample tell us about students we didn't measure?** That's called **statistical inference**. It rests on one idea, the **sampling distribution**. A sampling distribution shows how much a number like the average would bounce around if we drew sample after sample, just by chance.

This is the chapter that makes the rest of the book work. If it clicks, you understand the logic behind every t-test, ANOVA and regression that follows. Take it slowly; it's normal to read it twice.

::: {.qnote}
**The whole chapter in one breath:** a **sampling distribution** shows the values a statistic takes across many random samples. The **Central Limit Theorem** says the sampling distribution of the mean is roughly normal, centered on the population mean, with SD = σ/√n (the **standard error**). **Hypothesis testing** asks: would a sample like ours be unusual if nothing were going on? **Confidence intervals** give a range of believable values for the whole population. Both can be wrong (**Type I** and **Type II errors**), and **power** is the chance of catching a real effect.
:::
