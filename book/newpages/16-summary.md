## Summary

- **χ²** compares the counts you saw with the counts you'd expect if nothing were going on: Σ(saw − expected)² ÷ expected.
- **Goodness of fit:** does one variable match a known mix (df = categories − 1)? **Independence:** are two variables related (df = (rows − 1)(columns − 1))?
- A significant χ² says the variables are related; **standardized residuals** beyond ±2 show which cells drive it.
- χ² grows with sample size, so report **Cramér's V** (0 to 1) and the percentages.
- Expected counts should mostly be 5 or more; otherwise use **Fisher's exact test**. Each person counts once (use McNemar's test for before–after yes/no data).
- Our data: CRMHL students sought help more often (39% vs 25%), a real but small relationship.
