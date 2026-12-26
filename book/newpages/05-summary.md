## Summary

- A **scatterplot** shows two number variables together. Read the overall cloud: sloping up = **positive**, sloping down = **negative**, no tilt = no relationship.
- **Pearson's r** is the (near-)average product of z-scores, from −1 to +1. The sign gives the direction; the size gives the strength (below .20 trivial, .20–.35 weak, .35–.50 moderate, .50–.65 strong, above .65 very strong).
- **r²** is the share of one variable predicted by the other. Use it to compare correlations.
- Five cautions: r misses **curves**, bounces around in **small samples**, never proves **cause**, shrinks with a **restricted range**, and can be created or hidden by **mixing groups**.
- For several variables, build a **correlation matrix** and read it in four steps.
- Relatives: **Spearman's rho** (ranks), **point-biserial r** (a two-group variable), **eta** (several groups).
- In R: `cor()` for r, `cor.test()` for its p-value and confidence interval.
