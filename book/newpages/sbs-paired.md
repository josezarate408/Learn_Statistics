## Page: The paired t-test, step by step

```{r s12p_data, include=FALSE}
b12 <- c(3.5, 3.0, 4.0, 2.5, 3.5, 3.0, 4.5, 3.0); a12 <- c(3.0, 2.5, 3.5, 2.5, 2.75, 2.5, 3.5, 3.0)
d12 <- a12 - b12; tp12 <- t.test(a12, b12, paired = TRUE)
```

:::: {.qpage}
::: {.qstep}
**When to use it.** There are two ways to compare two sets of scores, and it's important to tell them apart:

- With the **difference in averages** (the independent t-test, earlier in this chapter), you compare two **separate** groups of people.
- With the **average difference** (the paired t-test, this page), each score in one set is **matched** with a score in the other: the same student before and after, or two students paired up because they're alike. You work out each pair's difference, and those differences become **one** sample. The test then boils down to a one-sample t-test (Chapter 11) asking whether the average difference is 0.

**What's being tested.** H~0~: μ~d~ = 0, where μ~d~ is the true average difference (after − before). If the program did nothing, the differences would average zero.

**The formula:**

$$t = \frac{\bar{d}}{s_d / \sqrt{n}}$$

where $\bar{d}$ ("d-bar") is the average of the differences, *s*~d~ is the standard deviation of the differences and *n* is the number of pairs.

**Why a t-test?** We only have a **sample** of students, so the spread of the changes (*s*~d~) is an estimate of the true spread in the population. The t distribution builds in a little extra caution for that estimate (Chapter 11 explains why).

:::

::: {.qstep}
**How to calculate it, step by step:**

1. **For each pair, find the difference** (after − before).
2. **Average the differences**: that's $\bar{d}$.
3. **Find the standard deviation of the differences**, *s*~d~.
4. **Calculate the standard error**: *s*~d~ ÷ √*n*.
5. **Divide step 2 by step 4.** That's the **t-test value**, with *n* − 1 degrees of freedom.
:::

::: {.qstep}
**A worked example.** Eight CRMHL students' stigma scores (1–5), before and after the program:

| # | Before | After | Change |
|---|---|---|---|
`r paste(sprintf("| %d | %s | %s | %s |", 1:8, b12, a12, ifelse(d12 > 0, paste0("+", d12), d12)), collapse = "\n")`

1. **Differences:** the "Change" column (after − before).
2. **Average difference:** $\bar{d}$ = `r f(sum(d12))` ÷ 8 = **`r f(mean(d12), 3)`**.
3. **Standard deviation of the differences:** *s*~d~ = **`r f(sd(d12), 3)`**.
4. **Standard error:** `r f(sd(d12), 3)` ÷ √8 = **`r f(sd(d12)/sqrt(8), 3)`**.
5. **t-test value:** `r f(mean(d12), 3)` ÷ `r f(sd(d12)/sqrt(8), 3)` = **`r f(tp12$statistic)`**, with 7 degrees of freedom, so p-value `r pv(tp12$p.value)`.

**What it means:** stigma dropped by about `r f(abs(mean(d12)), 2)` points on average, and nearly every student moved in the same direction, which is why such a small group still gives clear evidence.
:::

::: {.qstep}
**Checking it in R:** `paired = TRUE` tells R the two columns belong to the same students.

```{r s12p_r}
before <- c(3.5, 3.0, 4.0, 2.5, 3.5, 3.0, 4.5, 3.0)
after  <- c(3.0, 2.5, 3.5, 2.5, 2.75, 2.5, 3.5, 3.0)
t.test(after, before, paired = TRUE)
```
:::
::::

<details class="check"><summary>Why can't you use the independent t-test on these before-and-after scores?</summary><div>The two sets of scores come from the same students, so they're linked. The paired test uses each student as their own comparison, which removes the big differences between students.</div></details>
