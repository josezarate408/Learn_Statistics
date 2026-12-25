## Summary

- Two designs: **independent** (different people) and **repeated measures** (the same people twice).
- Every t-test is **difference ÷ standard error of the difference**; the t-test is also a **regression** with a 0/1 predictor.
- **Independent t-test:** use **Welch's** version (R's default); Student's pools the variances and assumes equal spreads.
- **Dependent t-test:** a one-sample t-test on each person's **difference**; more sensitive because differences between people drop out.
- Ordinary error bars overstate uncertainty for repeated measures; **adjust** the scores (grand mean − each person's mean) before plotting.
- Report the difference, its CI and **Cohen's d**; for percentages, compare two proportions with `prop.test()`.
- Let the **design** choose the test.
