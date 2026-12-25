## Summary

- A **partial correlation** removes a control variable from **both** X and Y, then correlates what's left: "among people alike on Z, do X and Y go together?"
- Compute it from residuals, from the formula, or with `psych::partial.r()`. Test it with df = *n* − 2 − (number of controls).
- Controlling changes a correlation only when the control relates to **both** variables. Family support's link with willingness mostly traveled through stigma; knowledge's link didn't.
- A **semi-partial (part) correlation** removes the control from X only; its square is the rise in R² when X is added to a regression.
- Partial correlations remove only what you measured; they don't prove cause.
