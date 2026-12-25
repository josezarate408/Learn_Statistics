### What the numbers mean in plain words

```{r plain16, include=FALSE}
orc <- or16["conditionCRMHL"]; ors <- or16["stigma_pre"]
pct <- function(or) round(100 * abs(or - 1))
nd <- data.frame(condition = "control", stigma_pre = c(2, 3), family_support = 3.5)
pp16 <- predict(fit, nd, type = "response")
```

Here's everything from the output in plain English.

::: {.box .analogy}
Think of an odds ratio as a **multiplier on a price**, like a sale sign that says "× 0.74." It doesn't take a fixed amount off; it multiplies whatever the price was. Apply it twice and you multiply twice (0.74 × 0.74), not subtract twice. And to undo a "× 0.74," you don't add 26% back; you divide by 0.74.

**Remember:** an odds ratio multiplies the odds. OR > 1 makes them bigger, OR < 1 makes them smaller, OR = 1 changes nothing.
:::

::: {.box .meaning}
Here's each number you need, in plain English:

| Number | Plain-English meaning |
|---|---|
| CRMHL OR = `r f(orc)` | Above 1, so CRMHL students were **more** likely to seek help. Their odds were `r f(orc)` times as high (`r pct(orc)`% higher) as control students with the same stigma and family support. |
| Stigma OR = `r f(ors)` | Below 1, so more stigma means **less** likely. Each extra point of stigma multiplies the odds by `r f(ors)`: `r pct(ors)`% lower odds. |
| Predicted chances | For a typical student, `r round(100 * pr16[1])`% in control schools versus `r round(100 * pr16[2])`% in CRMHL schools. |
| In one sentence | "Students in CRMHL schools were more likely to seek help (`r round(100 * pr16[2])`% vs `r round(100 * pr16[1])`%), and students with more stigma were less likely to." |
:::

**How to turn an OR into a percentage.** Subtract 1 and multiply by 100:

- OR = `r f(orc)` → (`r f(orc)` − 1) × 100 = `r pct(orc)`% higher odds.
- OR = `r f(ors)` → (`r f(ors)` − 1) × 100 = −`r pct(ors)`%, i.e. `r pct(ors)`% lower odds.

::: {.box .mistake}
The two traps in logistic output:

1. **Odds aren't chances.** "`r pct(orc)`% higher odds" does **not** mean "`r pct(orc)`% more likely." The predicted chances (`r round(100 * pr16[1])`% vs `r round(100 * pr16[2])`%) show how much more likely.
2. **Percent vs percentage points.** Going from `r round(100 * pr16[1])`% to `r round(100 * pr16[2])`% is a `r round(100 * (pr16[2] - pr16[1]))`-**percentage-point** increase. Say "percentage points" when you subtract two chances.
:::

<details class="deeper"><summary>Going further with odds ratios</summary>

- **Flip it:** for a 1-point **decrease** in stigma, divide instead of multiplying: 1 ÷ `r f(ors)` = `r f(1 / ors)`, so the odds are `r pct(1 / ors)`% **higher** (not `r pct(ors)`%).
- **Scale it:** for a 2-point increase, multiply twice: `r f(ors)` × `r f(ors)` = `r f(ors^2)`, so the odds are `r pct(ors^2)`% lower (not 2 × `r pct(ors)`%).
- **Raising stigma from 2 to 3** for a control student lowers the predicted chance from `r round(100 * pp16[1])`% to `r round(100 * pp16[2])`%.
- **Odds ratios aren't symmetric:** an OR of 0.50 (halving) is as strong as 2.00 (doubling).

</details>
