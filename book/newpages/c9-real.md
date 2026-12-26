## Page: From theory to your own data: you only have a sample

:::: {.qpage}
::: {.qstep}
This chapter explained inference with the population's σ, because it makes the logic easier to see. **In real research you only have a sample.** You never know μ or σ; you estimate them. Here's what changes when you move from the theory to your own data set:

| In the theory (population known) | With your real data (sample only) |
|---|---|
| Population mean, μ | Sample mean, X̄ (R: `mean(x)`) |
| Population SD, σ | Sample SD, ŝ, dividing by n − 1 (R: `sd(x)`) |
| Standard error σ/√n | Estimated standard error ŝ/√n |
| z-test, cut-off ±1.96 | **t-test**, cut-off from the t distribution with df = n − 1 (R: `t.test()`) |
| CI = X̄ ± 1.96 × σ/√n | CI = X̄ ± t × ŝ/√n (R: `t.test(x)$conf.int`) |

**Does it matter?** With large samples, hardly; with small ones, a lot. Here is the counselor's test from this chapter done the real-data way, with the same 100 students:

```{r c9_real}
t.test(sl100, mu = 8.2)       # sample SD and the t distribution: what you'd actually run
qt(0.975, df = 99)            # t cut-off for n = 100: almost 1.96
qt(0.975, df = 9)             # for n = 10: much bigger
```

With 100 students, the t cut-off (`r f(qt(.975, 99), 3)`) is almost the same as 1.96, so the z-test answer and the t-test answer barely differ (t = `r f(t.test(sl100, mu = 8.2)$statistic)`, p = `r f(t.test(sl100, mu = 8.2)$p.value, 3)`). With 10 students, the cut-off is `r f(qt(.975, 9), 2)`: using 1.96 would give too many false alarms.

**The rule for your own work:** whenever you estimate the SD from your data (which is always), use the t-based tools: `t.test()`, `lm()`, `aov()`. They do this automatically. The rest of the book does exactly that; Chapter 11 explains the t distribution in detail.
:::

::: {.qnote}
**Analogy:** learning to drive in a simulator (the population is known) before driving on real roads (only a sample). The rules are the same, but on real roads you allow a bit more room for the unexpected; the t distribution is that extra room.
:::
::::
