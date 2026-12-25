## Page: One-way ANOVA, step by step

```{r s13_data, include=FALSE}
g13 <- list(A = c(2, 3, 3, 4), B = c(4, 5, 5, 6), C = c(5, 6, 7, 6))
all13 <- unlist(g13); gm13 <- mean(all13); m13 <- sapply(g13, mean)
ssb13 <- sum(4 * (m13 - gm13)^2); ssw13 <- sum(sapply(g13, function(v) sum((v - mean(v))^2)))
msb13 <- ssb13 / 2; msw13 <- ssw13 / 9; F13 <- msb13 / msw13; p13 <- pf(F13, 2, 9, lower.tail = FALSE)
```

:::: {.qpage}
::: {.qstep}
**When to use it.** When you compare the averages of **three or more separate groups** on a numeric variable, you use one-way ANOVA. (With exactly two groups, you'd use the independent t-test; ANOVA gives the same answer then.)

**What's being tested.** H~0~: all the population averages are equal (μ~1~ = μ~2~ = μ~3~). The alternative: at least one average differs from the others. Notice the alternative doesn't say **which** one; that's a job for follow-up tests later in the chapter.

**The formula:**

$$F = \frac{SS_{\text{between}} / (k - 1)}{SS_{\text{within}} / (N - k)}$$

where SS~between~ is how spread out the group averages are, SS~within~ is how spread out the scores are inside each group, *k* is the number of groups and *N* is the total number of people. Each SS divided by its degrees of freedom is called a **mean square** (MS).
:::

::: {.qstep}
**How to calculate it, step by step:**

1. **Find each group's average, and the grand average** (everyone together).
2. **Calculate SS~between~**: for each group, (group average − grand average)², times the group size; add them up.
3. **Calculate SS~within~**: for each person, (their score − their group's average)²; add them all up.
4. **Turn each into a mean square**: MS~between~ = SS~between~ ÷ (*k* − 1); MS~within~ = SS~within~ ÷ (*N* − *k*).
5. **Divide MS~between~ by MS~within~.** That's the **F-test value**. Then look up its p-value with (*k* − 1, *N* − *k*) degrees of freedom.
:::

::: {.qstep}
**A worked example.** Three groups of four students rate something on a 1–7 scale:

| Group | Scores | Group average |
|---|---|---|
| A | `r paste(g13$A, collapse = ", ")` | `r f(m13["A"])` |
| B | `r paste(g13$B, collapse = ", ")` | `r f(m13["B"])` |
| C | `r paste(g13$C, collapse = ", ")` | `r f(m13["C"])` |

1. **Averages:** groups `r f(m13["A"])`, `r f(m13["B"])` and `r f(m13["C"])`; grand average **`r f(gm13)`**.
2. **SS~between~:** 4 × (`r f(m13["A"])` − `r f(gm13)`)² + 4 × (`r f(m13["B"])` − `r f(gm13)`)² + 4 × (`r f(m13["C"])` − `r f(gm13)`)² = **`r f(ssb13)`**.
3. **SS~within~:** group A contributes `r f(sum((g13$A - m13["A"])^2))`, B `r f(sum((g13$B - m13["B"])^2))` and C `r f(sum((g13$C - m13["C"])^2))`, for a total of **`r f(ssw13)`**.
4. **Mean squares:** MS~between~ = `r f(ssb13)` ÷ 2 = **`r f(msb13)`**; MS~within~ = `r f(ssw13)` ÷ 9 = **`r f(msw13, 3)`**.
5. **F-test value:** `r f(msb13)` ÷ `r f(msw13, 3)` = **`r f(F13, 1)`**, with 2 and 9 degrees of freedom, so p-value `r pv(p13)`.

**What it means:** the group averages are far more spread out than the scores inside each group, so at least one group really differs.
:::

::: {.qstep}
**Checking it in R:** the data go in long format, one row per student.

```{r s13_r}
toy <- data.frame(group = rep(c("A", "B", "C"), each = 4), score = c(2, 3, 3, 4, 4, 5, 5, 6, 5, 6, 7, 6))
summary(aov(score ~ group, data = toy))
```
:::
::::

<details class="check"><summary>If all three groups had exactly the same average, what would SS between be, and what would F be?</summary><div>SS between would be 0, so F would be 0: no spread at all between the group averages.</div></details>
