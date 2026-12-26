## Page: A worked example by hand: how fast false alarms add up

:::: {.qpage}
::: {.qstep}
If every null hypothesis is true and you run k independent tests at α = .05, the chance of **at least one** false alarm is

$$1 - (1 - .05)^k$$

| Tests (k) | 1 | 5 | 10 | 20 | 50 |
|---|---|---|---|---|---|
| Chance of ≥ 1 false alarm | `r paste(sub("^0", "", formatC(1 - .95^c(1, 5, 10, 20, 50), format = "f", digits = 2)), collapse = " | ")` |

With 20 tests, a "significant" result is more likely than not, even when nothing is going on.

**The Bonferroni correction** divides α by the number of tests: with 10 tests, use .05 ÷ 10 = .005 for each. Then the overall chance stays at or below .05: 1 − (1 − .005)¹⁰ = `r sub("^0", "", formatC(1 - .995^10, format = "f", digits = 3))`.
:::

::: {.qstep}
**See it happen.** Give every student 20 columns of pure random noise and correlate each with willingness to seek help. Nothing is real, yet:

```{r h25r}
set.seed(25)
noise <- replicate(20, rnorm(nrow(survey)))                       # 20 made-up variables
p <- apply(noise, 2, function(z) cor.test(z, survey$help_intent)$p.value)
round(sort(p), 3)                                                # the 20 p-values, smallest first
sum(p < .05)                                                     # how many look "significant"
sum(p.adjust(p, method = "bonferroni") < .05)                    # after Bonferroni
```

Any "significant" result here is a false alarm, by design. Report how many tests you ran, decide your main tests in advance, and correct for multiple comparisons.
:::

::: {.qnote}
**Analogy:** flipping a coin 5 times and getting 5 heads is surprising. Watch 100 people each do it, and someone will; that person's coin isn't special.
:::
::::
