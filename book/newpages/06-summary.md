## Summary

- A straight line is an **intercept** plus a **slope**; regression finds the line with the smallest squared misses (**least squares**).
- **Goodness of fit:** R² (share explained), the F-test (better than the mean?), adjusted R² and AIC (rewarding simpler models).
- **Each predictor:** its slope, t-test (b ÷ SE) and confidence interval. Standardized betas compare predictors on one ruler.
- **Methods:** forced entry or hierarchical entry by theory; compare models with `anova(m1, m2)`. Avoid stepwise for testing ideas.
- **Accuracy:** standardized residuals (about 5% beyond ±2), Cook's distance (above 1), leverage and DFBeta; Durbin–Watson for independence, VIF for multicollinearity and the four `plot(model)` panels for the residuals. If assumptions fail, bootstrap the slopes.
- **Generalization:** cross-validate, and have enough people (about 50 + 8k for the model, 104 + k per predictor).
- **Categories** enter as **dummy variables** (one per group except the reference).
