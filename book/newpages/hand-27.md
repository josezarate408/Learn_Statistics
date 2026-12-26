## Page: A worked example by hand: the ICC and the design effect

```{r h27, include=FALSE}
m0 <- lme4::lmer(help_intent ~ 1 + (1 | school_id), data = survey)
vc <- as.data.frame(lme4::VarCorr(m0)); tau <- vc$vcov[1]; sig <- vc$vcov[2]; icc <- tau / (tau + sig)
nb <- mean(table(survey$school_id[!is.na(survey$help_intent)])); deff <- 1 + (nb - 1) * icc; ntot <- sum(!is.na(survey$help_intent))
```

:::: {.qpage}
::: {.qstep}
A model with no predictors, just schools, splits the variation in willingness into two parts:

```{r h27r, message=FALSE}
m0 <- lme4::lmer(help_intent ~ 1 + (1 | school_id), data = survey)
lme4::VarCorr(m0)                  # standard deviations of the two parts
```

- Between schools: τ~00~ = `r f(sqrt(tau), 3)`² = **`r f(tau, 3)`**
- Within schools (between students): σ² = `r f(sqrt(sig), 3)`² = **`r f(sig, 3)`**

**The intraclass correlation (ICC)** is the share of the variation that lies between schools:

$$ICC = \frac{\tau_{00}}{\tau_{00} + \sigma^2} = \frac{`r f(tau, 3)`}{`r f(tau, 3)` + `r f(sig, 3)`} = `r f(icc, 3)`$$

About `r f(100 * icc, 1)`% of the differences in willingness are differences between schools.
:::

::: {.qstep}
**Why even a small ICC matters: the design effect.** Students in the same school are a bit alike, so they carry less independent information than strangers. With about m = `r f(nb, 1)` students per school:

$$\text{Design effect} = 1 + (m - 1) \times ICC = 1 + (`r f(nb, 1)` - 1)(`r f(icc, 3)`) = `r f(deff, 2)`$$

The **effective sample size** is n ÷ design effect = `r ntot` ÷ `r f(deff, 2)` ≈ **`r round(ntot / deff)`**. Analyzing the `r ntot` students as if they were independent would make standard errors too small, by a factor of about √`r f(deff, 2)` = `r f(sqrt(deff), 2)`. That's what multilevel models correct.
:::

::: {.qnote}
**Analogy:** asking 30 people from one family about the family's holidays gives you less new information than asking 30 strangers. Classmates are like a loose family: they share teachers and surroundings.
:::
::::
