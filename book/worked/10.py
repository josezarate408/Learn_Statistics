W = {
"The logic: proof by surprise": r"""
**Problem.** A friend claims a coin is fair. You flip it 10 times and get 9 heads. Walk through the logic of a hypothesis test.

1. **Null hypothesis** $H_0$: the coin is fair ($p = 0.5$).
2. If $H_0$ were true, how surprising is 9 or more heads (or 9 or more tails)? $P = 2 \times (10 + 1)/1024 = 22/1024 = 0.021$.
3. That's rare under $H_0$, so it counts as evidence **against** it.

```{r}
binom.test(9, 10, p = 0.5)$p.value
```

**Answer:** p ≈ 0.021. We don't prove the coin is unfair; we say results this extreme would be surprising if it were fair.
""",
"The test statistic: signal over noise": r"""
**Problem.** Two study methods: method A scores 7, 8, 6, 9, 8 (mean 7.6) and method B scores 5, 6, 5, 7, 6 (mean 5.8). Compute the signal, the noise and their ratio.

1. **Signal**: difference in means $= 7.6 - 5.8 = 1.8$.
2. **Noise**: variances are 1.3 (A) and 0.7 (B). Pooled variance $= (1.3 + 0.7)/2 = 1.0$. SE of the difference $= \sqrt{1.0 \times (1/5 + 1/5)} = \sqrt{0.4} = 0.632$.
3. **Ratio**: $t = 1.8/0.632 = 2.85$.

**Answer:** $t = 2.85$: the difference is almost 3 times bigger than the noise we'd expect.
""",
"Where the p-value comes from: shuffling": r"""
**Problem.** Using the same scores, shuffle the "A"/"B" labels 10,000 times. How often is the shuffled difference at least as big as 1.8?

```{r}
sc <- c(7, 8, 6, 9, 8, 5, 6, 5, 7, 6); grp <- rep(c("A", "B"), each = 5)
set.seed(10)
sh <- replicate(10000, { g <- sample(grp); mean(sc[g == "A"]) - mean(sc[g == "B"]) })
mean(abs(sh) >= 1.8)
```

**Answer:** Fewer than 1 in 100 shuffles (p ≈ 0.008). If method didn't matter, a gap of 1.8 would be very unusual.
""",
"The usual way: the t-test": r"""
**Problem.** Run the t-test on the same scores and compare with the hand calculation and the shuffle.

```{r}
t.test(c(7, 8, 6, 9, 8), c(5, 6, 5, 7, 6), var.equal = TRUE)
```

1. $t = 2.85$, matching the hand calculation, with $df = 5 + 5 - 2 = 8$.
2. $p = 0.022$. The shuffle gave 0.008. With only 10 scores the two methods can disagree a little, but both say a gap this big is unlikely to be chance.

**Answer:** Formula and shuffle tell the same story: method A scores reliably higher (difference 1.8, 95% CI 0.34 to 3.26).
""",
"Significance levels: drawing a line": r"""
**Problem.** With $\alpha = 0.05$, decide for each: (a) $p = 0.022$; (b) $p = 0.051$; (c) $p = 0.0004$.

1. (a) 0.022 < 0.05 → reject $H_0$ ("statistically significant").
2. (b) 0.051 > 0.05 → don't reject. But 0.051 and 0.049 are nearly identical evidence.
3. (c) 0.0004 < 0.05 → reject, with very strong evidence.

**Answer:** reject, don't reject, reject. Report the exact p-value, not just which side of 0.05 it fell on.
""",
"One-tailed and two-tailed tests": r"""
**Problem.** A two-tailed test gives $t = 1.80$ with 30 df, $p = 0.082$. What would the one-tailed p be if you had predicted, in advance, that the difference would be positive?

1. Two-tailed p counts both tails: $0.082$.
2. One-tailed p counts only the predicted tail: $0.082/2 = 0.041$.

```{r}
2 * pt(-1.80, df = 30)
pt(-1.80, df = 30)
```

**Answer:** 0.041. A one-tailed test is only honest if the direction was chosen **before** seeing the data, and you'd ignore a result in the other direction.
""",
"Two ways to be wrong": r"""
**Problem.** A school tests 100 programs that truly do **nothing**, each at $\alpha = 0.05$. Separately, it tests 100 programs that truly work, with power 0.80. How many errors of each kind?

1. Type I errors (false alarms) among the useless programs: $0.05 \times 100 = 5$.
2. Type II errors (misses) among the working programs: $(1 - 0.80) \times 100 = 20$.

**Answer:** About 5 useless programs look "effective," and about 20 real ones are missed.
""",
"Power: the chance of catching a real effect": r"""
**Problem.** You expect a medium effect ($d = 0.5$). How many students per group do you need for 80% power at $\alpha = 0.05$?

```{r}
power.t.test(delta = 0.5, sd = 1, power = 0.80)$n
```

**Answer:** 63.8, so round up to **64 per group** (128 total). For a small effect ($d = 0.2$) you'd need about 394 per group.
""",
"Running many tests": r"""
**Problem.** You run 10 independent tests where nothing is going on, each at $\alpha = 0.05$. What's the chance of at least one false positive? What Bonferroni threshold would fix it?

1. Chance none are false positives: $0.95^{10} = 0.599$.
2. At least one: $1 - 0.599 = 0.401$.
3. Bonferroni: $0.05/10 = 0.005$ per test.

**Answer:** 40% chance of a false alarm; use 0.005 per test to keep the overall rate near 5%.
""",
"Effect sizes: how big, not just whether": r"""
**Problem.** Compute Cohen's $d$ for method A (mean 7.6) vs method B (mean 5.8), pooled SD 1.0.

1. $d = (\bar{X}_A - \bar{X}_B)/s_{pooled} = 1.8/1.0 = 1.8$.
2. Rules of thumb: 0.2 small, 0.5 medium, 0.8 large.

**Answer:** $d = 1.8$, a very large effect (in real education research, effects this big are rare, which is a hint to double-check small studies).
""",
"What a p-value is not": r"""
**Problem.** A study reports $p = 0.03$. Which statements are correct? (a) There's a 3% chance $H_0$ is true. (b) If $H_0$ were true, data this extreme would happen about 3% of the time. (c) The effect is large. (d) There's a 97% chance the result will replicate.

1. (a) Wrong: p assumes $H_0$ is true; it can't give the probability that it is.
2. (b) **Correct**.
3. (c) Wrong: p says nothing about size; check the effect size.
4. (d) Wrong: replication chances are often much lower.

**Answer:** Only (b).
""",
"Confidence intervals and tests agree": r"""
**Problem.** The 95% CI for the difference between methods A and B is 0.34 to 3.26. Without running a test, is $p$ below 0.05? What about $H_0$: difference = 3?

1. 0 is **outside** the interval → the difference is significantly different from 0 at $\alpha = 0.05$ (indeed $p = 0.022$).
2. 3 is **inside** the interval → a true difference of 3 is still plausible; we can't reject it.

**Answer:** Yes for 0, no for 3. A 95% CI is the set of values a two-tailed test at 0.05 would **not** reject.
""",
}
