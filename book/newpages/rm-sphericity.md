## Page: The assumption of sphericity

:::: {.qpage}
::: {.qstep}
**Where we are.** Repeated-measures ANOVA has one extra assumption that ordinary ANOVA doesn't: **sphericity**. It sounds intimidating, but the idea is simple.

**What is sphericity?** Take every pair of times and work out each student's **difference** (after − before, later − after, later − before). Sphericity means those differences all have about the **same spread** (variance).

```{r n16_vardiff}
c(after_minus_before = var(w16$stigma_post - w16$stigma_pre),
  later_minus_after  = var(w16$stigma_followup - w16$stigma_post),
  later_minus_before = var(w16$stigma_followup - w16$stigma_pre))
```

- **What this means:** the variances are very different (about `r f(var(w16$stigma_followup - w16$stigma_post), 2)` up to `r f(var(w16$stigma_followup - w16$stigma_pre), 2)`), so sphericity is clearly broken. Students changed by different amounts from before to after, but barely changed between after and later.
- **Why it matters:** like a ruler whose markings are evenly spaced at one end and stretched at the other, the F-test misjudges how much information it has.
:::

::: {.qstep}
**How is sphericity measured?**

- **Mauchly's test** tests it (p-value below .05 = violated). **Watch out:** it over-flags in big samples, misses problems in small ones and breaks down with non-normal data, so don't rely on it alone.
- **Epsilon (ε)**, a Greek letter, measures **how severe** the violation is. 1 = perfect sphericity; the lowest possible is 1 ÷ (number of conditions − 1), here 0.5. Think of ε as a "trust score" for the F-test: 1 = trust it fully, 0.5 = trust it much less.
  - **Greenhouse–Geisser ε:** the most common estimate; slightly **conservative** (cautious: it may correct a bit too much).
  - **Huynh–Feldt ε:** slightly more **liberal** (less cautious: it may correct a bit too little).
:::

::: {.qstep}
**What is the effect of violating sphericity?** The F-test acts as if it had more information than it does, so it raises **too many false alarms**. The bigger the violation, the worse.

**What do you do?**

1. **Correct the degrees of freedom:** multiply both df (degrees of freedom, the test's "amount of information") by ε (Greenhouse–Geisser). Fewer degrees of freedom make the test more cautious, which cancels out its overconfidence. R's afex package does this by default. A common guide: use Greenhouse–Geisser when ε is below about .75, Huynh–Feldt when it's above.
2. **Use a multilevel model** (next pages), which doesn't assume sphericity.
3. **Use a multivariate test (MANOVA)**, which also doesn't assume it.
:::
::::

<details class="check"><summary>Greenhouse–Geisser ε = 0.98. Is sphericity a problem?</summary><div>No: ε close to 1 means the data are close to sphericity, so the correction barely changes anything.</div></details>

