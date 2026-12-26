## Summary

- A raw score means little on its own. A **standard score** shows where a score stands among everyone else's.
- A **percentile rank** is the percentage of scores at or below a score. It's easy to read but **nonlinear**: it distorts the distances between scores, so you can't do math with it.
- A **z-score** = (score − mean) ÷ SD: how many standard deviations above (+) or below (−) average. It keeps distances, has no units, and lets you compare scores from different tests.
- Converting to z-scores always gives a mean of 0 and an SD of 1, but **doesn't change the shape**.
- Other standard scores are z-scores rescaled: T = z × 10 + 50; IQ-style = z × 15 + 100.
- **Normal distributions** are a family of bell curves set by μ (mean) and σ (SD). The **area** under the curve is a percentage: `pnorm()` and `qnorm()` do the work. Check normality with a **Q-Q plot**.
