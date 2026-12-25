## Page: Post hoc procedures

:::: {.qpage}
::: {.qstep}
**Post hoc tests** compare **every pair** of groups when you had no specific predictions, while protecting against piled-up false alarms.

- **Type I error rate (false alarms):** with 4 groups there are 6 pairs; testing each at .05 gives about a 26% chance of at least one false alarm.
- **Type II error rate (misses):** stricter corrections raise the chance of missing real differences.
- **The trade-off:** every post hoc method balances these two.
:::

::: {.qstep}
**A summary of post hoc procedures:**

| Method | When to use it |
|---|---|
| **Bonferroni** | few comparisons; simple but strict (divides α by the number of tests) |
| **Holm** | like Bonferroni but more powerful; a good default |
| **Tukey's HSD** | all pairs, equal spreads, similar group sizes |
| **Games–Howell** | all pairs when **spreads or group sizes differ** |

- **Violations of assumptions:** Tukey assumes equal spreads; if they differ, use Games–Howell.
:::

::: {.qstep}
**Post hoc tests in R:**

```{r n13_bonf}
pairwise.t.test(survey$help_intent, survey$group, p.adjust.method = "holm")
```

- **What this means:** each cell is the adjusted p-value for one pair. The pairs below .05 are all **CRMHL vs control**; within each condition, the two background groups don't differ. Tukey's test (next page) agrees.
:::
::::

<details class="check"><summary>Your four groups have quite different sizes and spreads. Which post hoc test fits best?</summary><div>Games–Howell, which doesn't assume equal spreads or group sizes.</div></details>

