## Page: A worked example by hand: updating a belief with data

```{r h29, include=FALSE}
d <- survey[survey$condition == "CRMHL" & !is.na(survey$sought_help), ]; k <- sum(d$sought_help); n <- nrow(d)
a0 <- 2; b0 <- 2; a1 <- a0 + k; b1 <- b0 + n - k
```

:::: {.qpage}
::: {.qstep}
**What share of CRMHL students seek help?** Before seeing data, suppose we hold a weak belief: probably somewhere in the middle, but we're not sure. A **Beta(2, 2)** prior says exactly that. Think of it as "2 imaginary students who sought help and 2 who didn't."

**The data:** `r k` of `r n` CRMHL students sought help.

**Updating is just adding** (for this kind of prior):

- Posterior "yes" count: a = 2 + `r k` = **`r a1`**
- Posterior "no" count: b = 2 + `r n - k` = **`r b1`**

So the **posterior** is Beta(`r a1`, `r b1`).

**Posterior mean** = a ÷ (a + b) = `r a1` ÷ `r a1 + b1` = **`r f(a1 / (a1 + b1), 3)`**. Compare with the sample proportion `r k` ÷ `r n` = `r f(k / n, 3)`: the 4 imaginary students barely matter next to `r n` real ones.

**95% credible interval:** the middle 95% of the posterior:

```{r h29r}
d <- survey[survey$condition == "CRMHL" & !is.na(survey$sought_help), ]
a1 <- 2 + sum(d$sought_help); b1 <- 2 + sum(d$sought_help == 0)   # posterior Beta(a1, b1)
qbeta(c(.025, .975), a1, b1)        # 2.5th and 97.5th percentiles
```

We can say: given the data and the prior, there's a 95% probability the true share is between `r f(qbeta(.025, a1, b1), 3)` and `r f(qbeta(.975, a1, b1), 3)`. That direct probability statement is what a credible interval allows and a confidence interval doesn't.

**Probability of a claim:** the chance that more than a third seek help is `1 - pbeta(1/3, `r a1`, `r b1`)` = **`r f(1 - pbeta(1 / 3, a1, b1), 3)`**.
:::

::: {.qnote}
**Analogy:** a weather forecaster starts with the season's usual chance of rain (the prior), then looks out the window (the data). With a clear view, the window wins.
:::
::::
