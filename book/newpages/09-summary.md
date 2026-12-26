## Summary

- A **sampling distribution** shows the values a statistic takes across all possible random samples of a given size. For a tiny population you can list them all; for real ones, theory takes over.
- The **Central Limit Theorem:** the sampling distribution of the mean tends toward normal (even for skewed data), is centered on μ, and has a **standard error** of σ/√n.
- **Hypothesis testing**, step by step: (1) state the null hypothesis (H₀, "nothing has changed") and the alternative (H~A~); (2) choose α, usually .05; (3) ask where your sample result would fall if H₀ were true, for example with a **z-test**; (4) if it lands in the extreme tails (the **area of rejection**), reject H₀. A two-tailed test watches both tails; a one-tailed test watches one, and must be chosen before seeing the data.
- **Confidence interval:** sample mean ± z × standard error (z = 1.645 for 90%, 1.96 for 95%). It gives a range of believable values for the population mean. "95%" means 95 out of 100 intervals built this way would include the true mean.
- A **Type I error** is a false alarm (rejecting H₀ when it's true); its chance is α. A **Type II error** is a miss (keeping H₀ when it's false); its chance is β. **Power** (1 − β) is the chance of catching a real effect. It goes up with bigger effects, less spread in the scores, bigger samples, a less strict α, and a correctly chosen one-tailed test.
- Good estimators are **unbiased** (the mean; variance with n − 1) and **precise** (the mean beats the median).
- "Significant" means unlikely to be chance, not important. Always report an **effect size** and a confidence interval, and adjust when running **many tests**.
- **With real data you only have a sample:** you never know σ, so you estimate it with the sample SD (ŝ, dividing by n − 1) and use the t distribution: `t.test()` for tests and confidence intervals. With large samples, t and z give almost the same answer; with small samples, only t is right.
