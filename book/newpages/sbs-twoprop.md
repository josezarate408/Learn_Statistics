## Page: Comparing two proportions, step by step

```{r s12q_data, include=FALSE}
xc <- 10; nc <- 40; xt <- 18; nt <- 40
pc12 <- xc / nc; pt12 <- xt / nt; pp12 <- (xc + xt) / (nc + nt)
se12q <- sqrt(pp12 * (1 - pp12) * (1 / nc + 1 / nt)); z12q <- (pt12 - pc12) / se12q; p12q <- 2 * pnorm(-abs(z12q))
```

:::: {.qpage}
::: {.qstep}
**When to use it.** When the outcome is **yes or no** and you're comparing **two separate groups** (for example, the share of CRMHL students vs control students who sought help), you use the two-proportion z-test.

**What's being tested.** H~0~: *p*~1~ = *p*~2~, the two population proportions are equal. The alternative: *p*~1~ ≠ *p*~2~.

**The formula:**

$$z = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}$$

where $\hat{p}_1$ and $\hat{p}_2$ are the two sample proportions, *n*~1~ and *n*~2~ are the group sizes, and $\hat{p}$ (without a number) is the **pooled** proportion: everyone who said yes, divided by everyone in both groups.
:::

::: {.qstep}
**How to calculate it, step by step:**

1. **Calculate each group's proportion**: yeses ÷ group size.
2. **Find the difference** between the two proportions.
3. **Calculate the pooled proportion**: all the yeses from both groups ÷ all the people.
4. **Calculate the standard error** using the pooled proportion (the bottom of the formula).
5. **Divide step 2 by step 4.** That's the **z-value**. Then look up its p-value.
:::

::: {.qstep}
**A worked example.** 40 control students and 40 CRMHL students; `r xc` control and `r xt` CRMHL students sought help.

1. **Proportions:** control `r xc` ÷ 40 = `r f(pc12)`; CRMHL `r xt` ÷ 40 = `r f(pt12)`.
2. **Difference:** `r f(pt12)` − `r f(pc12)` = **`r f(pt12 - pc12)`**.
3. **Pooled proportion:** (`r xc` + `r xt`) ÷ 80 = **`r f(pp12)`**.
4. **Standard error:** √(`r f(pp12)` × `r f(1 - pp12)` × (1/40 + 1/40)) = **`r f(se12q, 3)`**.
5. **z-value:** `r f(pt12 - pc12)` ÷ `r f(se12q, 3)` = **`r f(z12q)`**, p-value = **`r f(p12q, 3)`**.

**What it means:** 45% vs 25% looks like a big gap, but with only 40 students per group the evidence is borderline (p-value just above .05). The same gap with a few hundred students per group would be clearly significant.
:::

::: {.qstep}
**Checking it in R:**

```{r s12q_r}
prop.test(x = c(18, 10), n = c(40, 40), correct = FALSE)
```
:::
::::

<details class="check"><summary>Why does the standard error use the pooled proportion?</summary><div>Because the null hypothesis says the two groups share one proportion, so the test estimates that shared value from everyone combined.</div></details>
