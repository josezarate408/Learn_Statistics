### What the numbers mean in plain words

```{r units-16, include=FALSE}
lab7 <- function(x) c("very unlikely", "unlikely", "somewhat unlikely", "not sure", "somewhat likely", "likely", "very likely")[round(x)]
lab5 <- function(x) c("strongly disagree", "disagree", "neutral", "agree", "strongly agree")[round(x)]
```

Not sure what "1 point" is on a scale? Chapter 2's section *What does "1 point" mean?* translates every scale in this study into answer steps, hours or questions.


```{r plain16, include=FALSE}
orc <- or16["conditionCRMHL"]; ors <- or16["stigma_pre"]
pct <- function(or) round(100 * abs(or - 1))
nd <- data.frame(condition = "control", stigma_pre = c(2, 3), family_support = 3.5)
pp16 <- predict(fit, nd, type = "response")
```

Logistic regression is where "a 1-point increase means…" gets confusing, because R gives you numbers on three different scales. Here's how to move between them.

::: {.box .analogy}
Think of an odds ratio as a **multiplier on a price**, like a sale sign that says "× 0.74." It doesn't take a fixed amount off; it multiplies whatever the price was. Apply it twice and you multiply twice (0.74 × 0.74), not subtract twice. And to undo a "× 0.74," you don't add 26% back; you divide by 0.74.

**Remember:** an odds ratio multiplies the odds. OR > 1 makes them bigger, OR < 1 makes them smaller, OR = 1 changes nothing.
:::

::: {.box .meaning}
Here's each number, from the raw output to plain English:

| Number | Scale | Plain-English meaning |
|---|---|---|
| `conditionCRMHL` Estimate = `r f(sf[2, 1])` | log-odds | Positive, so CRMHL raises the chance of seeking help. Log-odds are hard to picture; use only the **sign**, then exponentiate. |
| OR = `r f(orc)` | odds ratio | The **odds** of seeking help were `r f(orc)` **times** as high in CRMHL schools, i.e. `r pct(orc)`% **higher**, for students with the same baseline stigma and family support. |
| `stigma_pre` Estimate = `r f(sf[3, 1])` | log-odds | Negative, so more stigma lowers the chance of seeking help. |
| OR = `r f(ors)` | odds ratio | Each **1-point increase** in baseline stigma **multiplies** the odds by `r f(ors)`: the odds are `r pct(ors)`% **lower**. |
| Flip it: a 1-point **decrease** | odds ratio | Divide instead: 1 ÷ `r f(ors)` = `r f(1 / ors)`. A 1-point **decrease** in stigma makes the odds `r pct(1 / ors)`% **higher**, not `r pct(ors)`%. |
| Scale it: a 2-point increase | odds ratio | Multiply twice: `r f(ors)` × `r f(ors)` = `r f(ors^2)`, so the odds are `r pct(ors^2)`% lower, not 2 × `r pct(ors)`% = `r 2 * pct(ors)`%. |
| Predicted probabilities | probability | For a control student with family support 3.5, raising stigma from 2 to 3 lowers the predicted chance of seeking help from `r round(100 * pp16[1])`% to `r round(100 * pp16[2])`%, a drop of `r round(100 * (pp16[1] - pp16[2]))` **percentage points**. |
| What "1 point of baseline stigma" means | One answer step on all four statements: a big change, larger than the typical difference between students (*SD* = `r f(sd(d$stigma_pre))`). For a more realistic 1-*SD* difference, the odds multiply by `r f(ors)` raised to the power `r f(sd(d$stigma_pre))`, which is `r f(ors^sd(d$stigma_pre))`, i.e. `r pct(ors^sd(d$stigma_pre))`% lower. |
:::

**How to turn an OR into a percentage.** Subtract 1 and multiply by 100:

- OR = `r f(orc)` → (`r f(orc)` − 1) × 100 = `r pct(orc)`% higher odds.
- OR = `r f(ors)` → (`r f(ors)` − 1) × 100 = −`r pct(ors)`%, i.e. `r pct(ors)`% lower odds.

::: {.box .mistake}
The three traps in logistic output:

1. **Odds aren't probabilities.** "`r pct(orc)`% higher odds" does **not** mean "`r pct(orc)`% more likely." The predicted probabilities (`r round(100 * pr16[1])`% vs `r round(100 * pr16[2])`%) show how much more likely.
2. **Percent vs percentage points.** Going from `r round(100 * pr16[1])`% to `r round(100 * pr16[2])`% is a `r round(100 * (pr16[2] - pr16[1]))`-**percentage-point** increase, but a `r round(100 * (pr16[2] / pr16[1] - 1))`% increase relative to the starting chance. Say which one you mean.
3. **Odds ratios aren't symmetric.** An OR of 0.50 (halving) is as strong as an OR of 2.00 (doubling), even though 0.50 looks "closer" to 1.
:::
