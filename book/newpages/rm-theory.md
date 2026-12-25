## Page: Theory of one-way repeated-measures ANOVA

:::: {.qpage}
```{r n16_toy, include=FALSE}
toy16 <- data.frame(id = factor(rep(1:5, 3)), time = factor(rep(c("T1", "T2", "T3"), each = 5)),
                    score = c(8, 9, 6, 5, 7,  6, 8, 4, 4, 5,  5, 6, 3, 3, 3))
gm16 <- mean(toy16$score); pm16 <- tapply(toy16$score, toy16$id, mean); tm16 <- tapply(toy16$score, toy16$time, mean)
SST <- sum((toy16$score - gm16)^2); SSB <- 3 * sum((pm16 - gm16)^2); SSW <- SST - SSB
SSM <- 5 * sum((tm16 - gm16)^2); SSR <- SSW - SSM
```

::: {.qstep}
**A page about what happens inside**, using a tiny example so you can follow every number. The big idea: split all the differences between scores into pieces, and throw the "some students are just different" piece away.

A small example: 5 students rate their stress at 3 times. Scores: T1 = 8, 9, 6, 5, 7; T2 = 6, 8, 4, 4, 5; T3 = 5, 6, 3, 3, 3.

**The total sum of squares (SS~T~):** every score's squared distance from the grand mean (`r f(gm16)`): **`r f(SST)`**.

**The between-participant sum of squares (SS~B~):** how much the **students' own averages** differ: `r f(SSB)`. **What this means:** individual differences (some students are just more stressed).
:::

::: {.qstep}
**The within-participant sum of squares (SS~W~)** = SS~T~ − SS~B~ = `r f(SSW)`: each score's distance from **that student's own** mean. **What this means:** how much students change across the times. It splits in two:

- **The model sum of squares (SS~M~):** how far the **time** means are from the grand mean: `r f(SSM)`. **What this means:** the change we're testing.
- **The residual sum of squares (SS~R~)** = SS~W~ − SS~M~ = `r f(SSR)`: changes that differ from student to student. **What this means:** noise.
- **Why it helps:** SS~B~ is removed from the noise entirely. That's what makes repeated measures so sensitive.
:::

::: {.qstep}
**The mean squares and the F-ratio:**

- MS~M~ = SS~M~ ÷ (conditions − 1) = `r f(SSM)` ÷ 2 = `r f(SSM / 2)`
- MS~R~ = SS~R~ ÷ [(conditions − 1)(people − 1)] = `r f(SSR)` ÷ 8 = `r f(SSR / 8, 3)`
- **F = MS~M~ ÷ MS~R~ = `r f((SSM / 2) / (SSR / 8), 1)`**

**Reading the code:** `Error(id / time)` is how `aov()` is told that each student (`id`) was measured at several times: it makes R separate the between-student piece from the rest.

```{r n16_toyaov}
summary(aov(score ~ time + Error(id / time), data = toy16))
```

- **What this means:** R agrees: the change over time is large compared with the student-to-student noise in that change.
:::

::: {.qformula}
$$SS_T = SS_B + SS_W, \qquad SS_W = SS_M + SS_R, \qquad F = \frac{SS_M / (k - 1)}{SS_R / [(k - 1)(n - 1)]}$$

| Symbol | Means | Here |
|---|---|---|
| $k$ | number of conditions or times | 3 |
| $n$ | number of people | 5 |
:::
::::

<details class="check"><summary>Why does removing SS_B make a repeated-measures test more sensitive than a between-groups test?</summary><div>Because differences between people no longer count as noise; only inconsistent changes within people do.</div></details>

