## Page: Comparing two related conditions: the Wilcoxon signed-rank test

:::: {.qpage}
::: {.qstep}
**Theory.** This is the rank version of the paired t-test (Chapter 12). For each student, compute the **difference** (after − before). Drop zero differences, rank the rest by **size** (ignoring the sign), then add up the ranks of the positive differences and of the negative ones.

**A tiny example:** differences of +3, −1, +2 and +4 rank by size (ignoring signs) as 1 → rank 1, 2 → rank 2, 3 → rank 3, 4 → rank 4. Positive ranks: 3 + 2 + 4 = 9; negative ranks: 1. The ups clearly outweigh the downs.

- **What this means:** if the program did nothing, ups and downs would be equally common and equally big, so the two sums would be similar. R reports *V*, the sum of the positive ranks.
:::

::: {.qstep}
**Running the analysis**: knowledge before and after, for the same students. `paired = TRUE` tells R the two columns belong to the same students:

```{r n19_sr}
ws <- wilcox.test(kb$mhl_post, kb$mhl_pre, paired = TRUE, exact = FALSE)
ws
median(kb$mhl_post - kb$mhl_pre)
```

- **What this means:** V = `r format(ws$statistic, big.mark = ",")`, p-value < .001. Knowledge clearly rose; the typical student gained `r median(kb$mhl_post - kb$mhl_pre)` question.
:::

::: {.qstep}
**Calculating an effect size:** *r* = z ÷ √N, where N is the number of **observations** (2 per student):

```{r n19_rsr}
z2 <- qnorm(ws$p.value / 2); abs(z2) / sqrt(2 * nrow(kb))
```

- **What this means:** *r* = `r f(abs(qnorm(ws$p.value / 2)) / sqrt(2 * nrow(kb)), 2)`, a medium effect.

**Writing the results:**

> Knowledge scores were higher after the program (*Mdn* = `r median(kb$mhl_post)`) than before (*Mdn* = `r median(kb$mhl_pre)`), *V* = `r format(ws$statistic, big.mark = ",")`, *p* < .001, *r* = `r nz(abs(qnorm(ws$p.value / 2)) / sqrt(2 * nrow(kb)), 2)`.
:::
::::

<details class="check"><summary>What does the signed-rank test do with students whose score didn't change?</summary><div>It drops their zero differences before ranking.</div></details>

