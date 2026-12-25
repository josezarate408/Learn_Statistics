## Summary

- **Assumptions** are conditions a test needs for trustworthy p-values. Parametric tests assume **normality**, **homogeneity of variance**, **interval data** and **independence**.
- Check **normality** of the right thing (each group, or the residuals) with **histograms and Q-Q plots** first, then skew and kurtosis. **Shapiro–Wilk** is a supporting detail: it over-flags in big samples and misses problems in small ones.
- Check **equal spreads** with SDs, **Hartley's F~max~** (variance ratio; under about 2 is usually fine) and **Levene's test**. Use **Welch's** t-test and ANOVA routinely rather than letting Levene's test choose.
- **Independence** is judged from the design, not from the data.
- **Outliers:** fix errors, keep real values, reduce their pull and report results with and without them.
- **When assumptions fail:** large samples often protect you; otherwise use Welch's tests, rank tests, the bootstrap, a transformation (like `log(x + 1)`) or a model built for your kind of data.

::: {.qrefs}
**📚 Where these rules come from**

- Delacre, M., Lakens, D., & Leys, C. (2017). Why psychologists should by default use Welch's *t*-test instead of Student's *t*-test. *International Review of Social Psychology, 30*(1), 92–101. https://doi.org/10.5334/irsp.82
- Zimmerman, D. W. (2004). A note on preliminary tests of equality of variances. *British Journal of Mathematical and Statistical Psychology, 57*(1), 173–181.
- Lumley, T., Diehr, P., Emerson, S., & Chen, L. (2002). The importance of the normality assumption in large public health data sets. *Annual Review of Public Health, 23*, 151–169.
:::
