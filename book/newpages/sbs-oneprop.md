## Page: The one-proportion z-test, step by step

```{r s11p_data, include=FALSE}
n11p <- 50; x11p <- 18; p0 <- 0.25; ph <- x11p / n11p
se11p <- sqrt(p0 * (1 - p0) / n11p); z11p <- (ph - p0) / se11p; p11p <- 2 * pnorm(-abs(z11p))
```

:::: {.qpage}
::: {.qstep}
**When to use it.** When the variable is **categorical** with two answers (sought help: yes or no) and you're studying **one group**, you use this test to check a claim about the **population proportion**: the share of everyone in the population who has that characteristic. For example, suppose a national report says **25%** of students have sought help for their mental health. Is the share in our district different?

**What's being tested.** The null hypothesis is H~0~: *p* = *p*~0~, where *p* is the true proportion in the population and *p*~0~ is the claimed value. If the claim is 25%, *p*~0~ = 0.25. The alternative is one of *p* > *p*~0~, *p* < *p*~0~ or *p* ≠ *p*~0~.

**The formula:**

$$z = \frac{\hat{p} - p_0}{\sqrt{\dfrac{p_0(1 - p_0)}{n}}}$$

where $\hat{p}$ ("p-hat") is the proportion in your sample with the characteristic, *p*~0~ is the claimed value, *n* is the sample size, and *z* is a value on the standard normal curve (Chapter 3).
:::

::: {.qstep}
**How to calculate it, step by step:**

1. **Calculate the sample proportion**, $\hat{p}$: the number of people in the sample with the characteristic, divided by *n*.
2. **Find** $\hat{p}$ − *p*~0~, the gap between your sample and the claim.
3. **Calculate the standard error**: √[*p*~0~ × (1 − *p*~0~) ÷ *n*].
4. **Divide step 2 by step 3.** That's the **z-value**.
5. **Look up the p-value** for that z-value on the normal curve.

**A condition to check first:** this formula works when *n* × *p*~0~ and *n* × (1 − *p*~0~) are both at least 10. Here, 50 × 0.25 = 12.5 and 50 × 0.75 = 37.5. Good to go.
:::

::: {.qstep}
**A worked example.** We survey 50 students; 18 say they've sought help.

1. **Sample proportion:** $\hat{p}$ = 18 ÷ 50 = **`r f(ph)`**.
2. **Gap:** `r f(ph)` − 0.25 = **`r f(ph - p0)`**.
3. **Standard error:** √(0.25 × 0.75 ÷ 50) = **`r f(se11p, 3)`**.
4. **z-value:** `r f(ph - p0)` ÷ `r f(se11p, 3)` = **`r f(z11p)`**.
5. **p-value** (two-sided): **`r f(p11p, 3)`**.

**What it means:** 36% is higher than the claimed 25%, but with only 50 students, a gap this size could fairly easily happen by luck (p-value above .05). We can't say our district differs from the national figure.
:::

::: {.qstep}
**Checking it in R:** `prop.test()` does the same test (it reports χ², which is simply z²):

```{r s11p_r}
prop.test(x = 18, n = 50, p = 0.25, correct = FALSE)
```
:::
::::

<details class="check"><summary>Why does the standard error use p₀ (the claimed value) instead of p̂?</summary><div>Because the test asks how surprising your sample would be if the claim were true, so it uses the spread you'd expect under that claim.</div></details>
