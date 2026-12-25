## Page: The chi-square test, step by step

```{r s20_data, include=FALSE}
o20 <- matrix(c(20, 80, 35, 65), nrow = 2, byrow = TRUE, dimnames = list(c("Control", "CRMHL"), c("Sought help", "Didn't")))
e20 <- outer(rowSums(o20), colSums(o20)) / sum(o20); comp20 <- (o20 - e20)^2 / e20
ch20 <- sum(comp20); p20 <- pchisq(ch20, 1, lower.tail = FALSE)
```

:::: {.qpage}
::: {.qstep}
**When to use it.** When **both** variables are **categorical** (like condition: control or CRMHL, and sought help: yes or no) and you want to know whether they're related, you use the chi-square (χ²) test of independence.

**What's being tested.** H~0~: the two variables are **independent**, meaning unrelated: the share who sought help is the same in both conditions. The alternative: they're related.

**The formula:**

$$\chi^2 = \sum \frac{(O - E)^2}{E}$$

where *O* is the **observed** count in a cell (what you actually saw), *E* is the **expected** count (what you'd see if the variables were unrelated), and Σ means "add up over every cell."
:::

::: {.qstep}
**How to calculate it, step by step:**

1. **Make a table of the counts** (the observed counts, *O*), with row and column totals.
2. **Work out each cell's expected count**: *E* = row total × column total ÷ grand total.
3. **For each cell, calculate (O − E)² ÷ E.**
4. **Add those up.** That's the **chi-square value**.
5. **Look up the p-value** with (rows − 1) × (columns − 1) degrees of freedom; for a 2 × 2 table, that's 1.
:::

::: {.qstep}
**A worked example.** 100 control and 100 CRMHL students:

| | Sought help | Didn't | Total |
|---|---|---|---|
| Control | 20 | 80 | 100 |
| CRMHL | 35 | 65 | 100 |
| Total | 55 | 145 | 200 |

1. **Observed counts:** in the table.
2. **Expected counts:** for control and sought help, 100 × 55 ÷ 200 = **`r f(e20[1, 1], 1)`**. The same for CRMHL; and 100 × 145 ÷ 200 = **`r f(e20[1, 2], 1)`** for each "didn't" cell.
3. **Each cell's piece:** (20 − 27.5)² ÷ 27.5 = `r f(comp20[1, 1], 3)`; (80 − 72.5)² ÷ 72.5 = `r f(comp20[1, 2], 3)`; (35 − 27.5)² ÷ 27.5 = `r f(comp20[2, 1], 3)`; (65 − 72.5)² ÷ 72.5 = `r f(comp20[2, 2], 3)`.
4. **Chi-square value:** add them up = **`r f(ch20)`**.
5. **p-value:** with 1 degree of freedom, **`r f(p20, 3)`**.

**What it means:** 35% of CRMHL students sought help vs 20% of control students. If condition and help-seeking were unrelated, a gap this big would happen only about `r round(100 * p20)` times in 100, so the two are related.
:::

::: {.qstep}
**Checking it in R:** `correct = FALSE` turns off a small adjustment, so R matches the hand calculation.

```{r s20_r}
counts <- matrix(c(20, 80, 35, 65), nrow = 2, byrow = TRUE)
chisq.test(counts, correct = FALSE)
```
:::
::::

<details class="check"><summary>Every observed count exactly equals its expected count. What is χ²?</summary><div>0: there's no gap anywhere between what you saw and what "unrelated" predicts.</div></details>
