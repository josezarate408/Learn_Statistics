## Page: The one-sample t-test, step by step

```{r s11_data, include=FALSE}
sl11 <- c(7.5, 8, 6.5, 7, 9, 6, 7.5, 8); mu11 <- 9
se11 <- sd(sl11) / sqrt(length(sl11)); t11 <- (mean(sl11) - mu11) / se11
tt11 <- t.test(sl11, mu = mu11)
```

:::: {.qpage}
::: {.qstep}
**When to use it.** When you've measured **one group** on a **numeric variable** and want to know whether the group's average differs from a **known or claimed number** (a benchmark), you use the one-sample t-test. For example, sleep experts recommend about 9 hours a night for teenagers. Do our students' sleep averages fall short?

**What's being tested.** The **null hypothesis** says the population average equals the benchmark: in symbols, H~0~: μ = μ~0~, where μ ("mu") is the true average for all students and μ~0~ is the benchmark (here, 9 hours). The **alternative hypothesis** says it doesn't: μ ≠ 9 (or, if you only care about one direction, μ < 9).

**The formula:**

$$t = \frac{\bar{x} - \mu_0}{s / \sqrt{n}}$$

where $\bar{x}$ is your sample's average, μ~0~ is the benchmark, *s* is the sample's standard deviation and *n* is the number of people. The bottom, *s* ÷ √*n*, is the **standard error**: how much the average would wobble from sample to sample.
:::

::: {.qstep}
**How to calculate it, step by step:**

1. **Calculate the sample average**, x̄, by adding up the scores and dividing by *n*.
2. **Find x̄ − μ~0~**, the gap between your average and the benchmark.
3. **Calculate the standard error**, *s* ÷ √*n*.
4. **Divide step 2 by step 3.** That's the **t-test value**: how many standard errors your average sits from the benchmark.
5. **Look up the p-value** for that t-test value, with *n* − 1 degrees of freedom (R does this for you).
:::

::: {.qstep}
**A worked example.** Eight students report their hours of sleep: `r paste(sl11, collapse = ", ")`.

1. **Average:** x̄ = `r f(sum(sl11))` ÷ 8 = **`r f(mean(sl11), 3)`** hours.
2. **Gap:** `r f(mean(sl11), 3)` − 9 = **`r f(mean(sl11) - 9, 3)`** hours.
3. **Standard error:** the standard deviation is *s* = `r f(sd(sl11), 3)`, so SE = `r f(sd(sl11), 3)` ÷ √8 = **`r f(se11, 3)`**.
4. **t-test value:** `r f(mean(sl11) - 9, 3)` ÷ `r f(se11, 3)` = **`r f(t11)`**.
5. **Look up the p-value:** with 7 degrees of freedom, p-value `r pv(tt11$p.value)`.

**What it means:** these students average about `r f(abs(mean(sl11) - 9), 1)` hours less than the recommended 9, and a gap that big would be very unlikely if the true average really were 9.
:::

::: {.qstep}
**Checking it in R:** `mu = 9` sets the benchmark.

```{r s11_t}
t.test(c(7.5, 8, 6.5, 7, 9, 6, 7.5, 8), mu = 9)
```
:::
::::

<details class="check"><summary>A one-sample t-test gives t = 0.4. In plain words, what does that mean?</summary><div>The sample average is only 0.4 standard errors from the benchmark: well within what luck alone usually produces, so there's no real evidence of a difference.</div></details>
