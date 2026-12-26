## Summary

- **Parametric** tests concern population parameters and assume things like normality; **non-parametric** tests, like χ², concern the shapes of distributions or make fewer assumptions.
- χ² is defined as z², and sums of z²'s are also χ²'s. Its sampling distribution is positively skewed, never negative, has mean = df, and approaches normal as df grows.
- For frequencies: **χ² = Σ(f~O~ − f~E~)² ÷ f~E~**, summed over categories (Pearson's χ²). With df = 1, χ² = z²; **Yates's correction** subtracts .5 from each |f~O~ − f~E~|.
- Assumptions: a random sample; independent frequencies (each case counted once); and large enough expected frequencies (df = 1: all f~E~ ≥ 5; df > 1: no more than 1 in 5 below 5).
- **Goodness of fit:** f~E~ = n × the H₀ proportion; df = categories − 1. In R: `chisq.test(counts, p = c(...))`.
- **Contingency table:** f~E~ = row total × column total ÷ n; df = (R − 1)(C − 1). In R: `chisq.test(table(x, y))`; look at `$expected`, row percentages and `$stdres`.
- **Cramér's V** = √(χ² ÷ [n × min(R − 1, C − 1)]) measures the strength of association: under .2 weak, .2–.4 moderate, .4–.6 strong.
