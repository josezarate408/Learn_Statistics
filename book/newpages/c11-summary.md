## Summary

- The **four steps** of a test and the **three steps** of a confidence interval stay the same for every test in the book.
- We almost never know σ, so we estimate it with ŝ and get the **estimated standard error**, s~X̄~ = ŝ/√n.
- With an estimated standard error, the test statistic follows the **t distribution**: centered on 0 like the normal curve, but with fatter tails, especially for small samples. Its shape depends on the **degrees of freedom**; for one sample, df = n − 1. By about n = 25, it's almost normal.
- The **one-sample t-test**: t = (X̄ − μ) ÷ s~X̄~, compared with a cut-off from `qt()`. In R: `t.test(x, mu = ...)`, adding `alternative = "less"` or `"greater"` for a one-tailed test.
- A confidence interval for μ: X̄ ± t × s~X̄~, with t from the t distribution instead of 1.65 or 1.96.
- For **proportions**: P = number in the category ÷ n, and Q = 1 − P. The **binomial test** (`binom.test()`) gives an exact p-value. With a big enough sample (n × p and n × q both above 5), the **large-sample z-test** works: z = (P − p) ÷ √(pq/n). Its interval is P ± z × √(PQ/n). In R: `prop.test(..., correct = FALSE)`.
- Not rejecting H₀ doesn't prove it's true; small samples often can't tell.
