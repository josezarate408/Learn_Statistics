## Page: A worked example by hand: skew, kurtosis and variance ratios

```{r h10, include=FALSE}
cv <- survey$counselor_visits; n <- length(cv)
sk <- psych::skew(cv); ku <- psych::kurtosi(cv)
ses <- sqrt(6 / n); sek <- sqrt(24 / n)
vv <- tapply(survey$help_intent, survey$condition, var, na.rm = TRUE)
```

:::: {.qpage}
::: {.qstep}
::: {.qstudy}
**Are counselor visits normal?**

Counselor visits for all `r n` students have skew = `r f(sk)` and (excess) kurtosis = `r f(ku)`. For a normal distribution, both are 0.
:::

A rough test turns each into a z score by dividing by its standard error. For large samples, the standard errors are about:

$$SE_{skew} \approx \sqrt{\frac{6}{n}} = \sqrt{\frac{6}{`r n`}} = `r f(ses, 3)`, \qquad SE_{kurtosis} \approx \sqrt{\frac{24}{n}} = `r f(sek, 3)`$$

$$z_{skew} = \frac{`r f(sk)`}{`r f(ses, 3)`} = `r f(sk / ses, 1)`, \qquad z_{kurtosis} = \frac{`r f(ku)`}{`r f(sek, 3)`} = `r f(ku / sek, 1)`$$

Both are far beyond ±1.96 (even beyond ±3.29, a stricter cut-off often used for big samples), so counselor visits are clearly **not** normal: strongly right-skewed with heavy tails.

**But beware:** with large samples, even tiny departures from normality give big z scores. That's why graphs (histograms, Q-Q plots) matter more than these tests when n is large, and why the Central Limit Theorem often rescues tests of means anyway.
:::

::: {.qstep}
**Homogeneity of variance by hand.** A quick check is the **variance ratio** (Hartley's F~max~): the largest group variance divided by the smallest. For willingness to seek help:

- control variance = `r f(vv[1], 3)`, CRMHL variance = `r f(vv[2], 3)`
- ratio = `r f(max(vv), 3)` ÷ `r f(min(vv), 3)` = **`r f(max(vv) / min(vv))`**

Under about 2 (for groups of similar size) is generally fine; under 4 is often accepted (Chapter 13). Here the variances are close.

```{r h10r}
cv <- survey$counselor_visits
c(skew = psych::skew(cv), z_skew = psych::skew(cv) / sqrt(6 / length(cv)))
v <- survey |> group_by(condition) |> summarise(variance = var(help_intent, na.rm = TRUE))
max(v$variance) / min(v$variance)          # variance ratio
```
:::

::: {.qnote}
**Analogy:** a z score for skew is like a metal detector. With a huge sample, it beeps at every bottle cap, so look (graph) before you dig.
:::
::::
