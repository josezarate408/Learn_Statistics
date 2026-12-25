### Reading each coefficient step by step

```{r sper16, include=FALSE}
b <- coef(fit)
lo_ref <- b[1]
lo_c3 <- b[1] + b["conditionCRMHL"] + 3 * b["stigma_pre"] + 3.5 * b["family_support"]
lo_k3 <- b[1] + 3 * b["stigma_pre"] + 3.5 * b["family_support"]
d_rel <- d; d_rel$condition <- relevel(factor(d_rel$condition), ref = "CRMHL")
fit_rel <- glm(sought_help ~ condition + stigma_pre + family_support, family = binomial, data = d_rel)
```

Sperandei (2014) explains logistic coefficients in a short sequence of steps. Here are the same steps applied to our model.

**1. Every coefficient is a change in log-odds.** The model is

$$\log\left(\frac{\pi}{1-\pi}\right) = \beta_0 + \beta_1\,\text{CRMHL} + \beta_2\,\text{stigma} + \beta_3\,\text{family support}$$

where π is the probability of seeking help. The left side is the log-odds, so each β is a change in log-odds. To get something readable, exponentiate it: exp(β) is an odds ratio.

**2. The intercept is the reference group.** β~0~ is the log-odds when every predictor is at its reference level or zero: a **control** student (control is the reference level) with stigma 0 and family support 0. exp(`r f(lo_ref)`) = `r f(exp(lo_ref))` would be that student's odds. Sperandei warns that when a continuous predictor is in the model, the intercept refers to a value of zero for it (zero years of age, in the article's example), so interpret it with care. Here a stigma or family-support score of 0 is impossible on a 1–5 scale, so the intercept on its own isn't meaningful.

**3. A yes/no predictor compares with the reference level.** exp(β~CRMHL~) = exp(`r f(b["conditionCRMHL"])`) = `r f(exp(b["conditionCRMHL"]))`. The odds of seeking help are multiplied by `r f(exp(b["conditionCRMHL"]))` for CRMHL students compared with control students, holding stigma and family support constant. To describe a **combination** of characteristics, add the coefficients on the log-odds scale first, then exponentiate. For a CRMHL student with stigma 3 and family support 3.5:

$$\beta_0 + \beta_1 + 3\beta_2 + 3.5\beta_3 = `r f(lo_c3)`, \qquad \text{odds} = e^{`r f(lo_c3)`} = `r f(exp(lo_c3))`$$

**4. A continuous predictor works per one unit, in the units it was measured in.** In Sperandei's example the unit is one year of age. Here it's one point on the stigma scale. exp(β~stigma~) = exp(`r f(b["stigma_pre"])`) = `r f(exp(b["stigma_pre"]))`, so each one-point increase in baseline stigma multiplies the odds of seeking help by `r f(exp(b["stigma_pre"]))`, about `r round(100 * (1 - exp(b["stigma_pre"])))`% lower odds per point. (The article's age coefficient, exp(−0.294) = 0.75, is read the same way: about 25% lower odds per year.)

**5. Odds are not probabilities.** Convert with probability = odds ÷ (1 + odds). For the two students with stigma 3 and family support 3.5:

| Student | Log-odds | Odds | Probability |
|---|---|---|---|
| Control | `r f(lo_k3)` | `r f(exp(lo_k3))` | `r f(exp(lo_k3))` ÷ (1 + `r f(exp(lo_k3))`) = `r nz(plogis(lo_k3))` |
| CRMHL | `r f(lo_c3)` | `r f(exp(lo_c3))` | `r f(exp(lo_c3))` ÷ (1 + `r f(exp(lo_c3))`) = `r nz(plogis(lo_c3))` |

An odds ratio of `r f(exp(b["conditionCRMHL"]))` turns into a change in probability from `r round(100 * plogis(lo_k3))`% to `r round(100 * plogis(lo_c3))`%. As the article stresses, a large odds ratio can correspond to a small change in probability when the starting probability is low.

**6. The reference level changes the numbers, not the model.** Sperandei shows that choosing a different reference category changes the coefficients, odds ratios, standard errors and *p* values. Make CRMHL the reference instead of control:

```{r sper16-relevel}
d_rel$condition <- relevel(factor(d_rel$condition), ref = "CRMHL")
round(exp(coef(glm(sought_help ~ condition + stigma_pre + family_support,
                   family = binomial, data = d_rel))), 2)
```

::: {.box .code}
Here's what each part does:

- `relevel(factor(...), ref = "CRMHL")` makes CRMHL the reference level, so the other group (control) is compared **with** it.
- The model is refitted, and `exp(coef(...))` turns the log-odds coefficients into odds ratios.
:::

Now the condition odds ratio is `r f(exp(coef(fit_rel)[2]))`: control students' odds are `r f(exp(coef(fit_rel)[2]))` times CRMHL students' odds. That's 1 ÷ `r f(exp(b["conditionCRMHL"]))`, the same finding told from the other side. With more than two categories, the article recommends a reference level with enough students in it, so its comparisons are stable.

::: {.box .remember}
To read a logistic coefficient: know the **reference level**, know the **unit** of the predictor, exponentiate to get the **odds ratio**, and convert to a **probability** when you want to say how likely something is.
:::

### What the numbers mean in plain words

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
