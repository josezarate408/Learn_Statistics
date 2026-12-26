## Summary

- **Linear regression** writes the equation Y′ = A + B₁X₁ + B₂X₂ + … that best predicts a criterion (Y) from one or more predictors. One predictor makes a line; two make a plane.
- The **least-squares criterion** picks A and the B values that make Σ(Y − Y′)², the squared prediction errors (residuals), as small as possible. In R: `lm()`.
- Each **B** says how much the prediction changes when that predictor goes up by 1, comparing students who are alike on the other predictors. **β** values do the same in SD units, so predictors can be compared fairly. Each B gets a **t-test** (B ÷ its standard error) and a p-value.
- Keep predictors that contribute; beware **multicollinearity** (predictors that overlap strongly).
- The **F-test** checks the equation as a whole. **R²** is the share of Y predicted (adjusted R² corrects for shrinkage), and the **standard error of estimate** is the typical prediction error.
- A **prediction interval** shows how uncertain a single prediction is: `predict(model, newdata, interval = "prediction")`.
- Total variance = unpredicted variance + predicted variance, and r² = predicted ÷ total.
- Always check outliers and assumptions with `plot(model)`.
- **Categories** enter as **dummy variables** (one per group except the reference).
- **Building models:** enter predictors by theory and compare models with `anova(m1, m2)`; avoid stepwise selection for testing ideas.
- **Accuracy checks:** standardized residuals (about 5% beyond ±2), Cook's distance (above 1), leverage and DFBeta; Durbin–Watson for independence, VIF for multicollinearity.
- **Generalizing:** cross-validate, and have enough students (about 50 + 8k for the whole model, 104 + k for each predictor, where k is the number of predictors).
