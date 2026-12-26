## Summary

- A **partial correlation** (r~12.3~) is the Pearson correlation between two variables after a third has been removed from **both**. Removing one variable is **first-order**, two is **second-order** (r~12.34~), and a plain r is **zero-order**.
- It works through regression: predict each variable from the one being removed, keep the **residuals**, and correlate them. In R: `psych::partial.r()`.
- Partialling changes a correlation only when the removed variable is linked to **both** others. Knowledge's link with willingness dropped from .43 to .30 once start-of-year knowledge was removed.
- A **part (semi-partial) correlation** removes the third variable from only one side. It's always smaller than or equal to the partial, and its square is the rise in R² when that predictor joins a regression.
- If the removed variables might matter in their own right, use **multiple regression** instead. And partial correlations remove only what you measured; they never prove cause.
