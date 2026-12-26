## Summary

- Two-sample tests usually test H₀ that two populations have the **same** mean or proportion. "Significantly different" means the difference is unlikely to be chance, not that it's large or important. In experiments, a significant difference points to a cause; in comparisons of existing groups (like boys and girls), it doesn't.
- The test statistic comes from the **sampling distribution of differences**: centered on 0 if H₀ is true, with a standard error that we estimate from the samples.
- **Independent t-test:** pool the two variances (s²~P~), find s~X̄₁−X̄₂~ = √(s²~P~/n~1~ + s²~P~/n~2~), and t = difference ÷ standard error, with df = (n~1~ − 1) + (n~2~ − 1). It assumes normal populations with equal variances, but it's **robust** with about 10+ per group of similar sizes. In R: `t.test(x, y, var.equal = TRUE)`, or the default Welch version. Check with `shapiro.test()` and `car::leveneTest()`.
- **Correlated t-test:** for repeated measures, matched pairs or natural pairs. The correlation between pairs shrinks the standard error, making it more powerful; df = n~pairs~ − 1. It's the same as a one-sample t-test on the difference scores. In R: `t.test(x, y, paired = TRUE)`; if normality is doubtful, use `wilcox.test(x, y, paired = TRUE)`.
- **Effect sizes:** Cohen's d = difference ÷ SD (0.2 small, 0.5 medium, 0.8 large); r²~pb~ = t² ÷ (t² + df), the share of variation that goes with the group or condition.
- **Confidence interval for a difference:** difference ± t × standard error.
- **Two proportions:** pool the proportions for the test, z = (P~1~ − P~2~) ÷ s~P₁−P₂~; use each sample's own P for the interval. In R: `prop.test(c(k1, k2), n = c(n1, n2), correct = FALSE)`.
- Show the data, not just the means: bar charts with error bars, raincloud plots for groups, and connected lines for pairs.
