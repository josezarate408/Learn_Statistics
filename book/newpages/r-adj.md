## Page: Multiple regression: fit, parsimony and methods

:::: {.qpage}
::: {.qstep}
**Sums of squares, R and R².** In multiple regression the logic is the same as with one predictor:

**SS** stands for **sum of squares**: take each student's miss (actual score minus predicted score), square it so negatives don't cancel positives, and add them all up. It's a total amount of "wrongness."

- **Total SS:** misses from just guessing the mean.
- **Residual SS:** misses left over from the model.
- **R² = (total − residual) ÷ total:** the share of misses the model removes. For our three-predictor model, R² = **`r f(summary(fit2)$r.squared, 3)`**.
- **Multiple R** = √R² = `r f(sqrt(summary(fit2)$r.squared))`: the correlation between the predicted and the actual scores.
:::

::: {.qstep}
**Parsimony-adjusted measures of fit.** R² **always** creeps up when you add a predictor, even a useless one. Two fixes reward simpler (more **parsimonious**) models:

- **Adjusted R²** = `r f(summary(fit2)$adj.r.squared, 3)`. **What this means:** R² with a penalty per predictor; it can go down when a predictor adds nothing.
- **Think of it like…** packing for a trip: every extra item might come in handy, but a lighter bag is easier to carry. Parsimony means keeping only the predictors that earn their place.
- **AIC** (Akaike information criterion, named after the statistician Hirotugu Akaike): `r f(AIC(fit1), 1)` for stigma alone vs `r f(AIC(fit2), 1)` for three predictors. **What this means:** **smaller is better**, and only differences between models fitted to the same data mean anything.
:::

::: {.qstep}
**Methods of regression**: how predictors get into the model.

- **Hierarchical (blockwise) entry:** you decide the order from theory, usually known predictors first, then new ones. **Why it helps:** it answers "does X add anything beyond what we already know?" (next page).
- **Forced entry:** all predictors at once, chosen by theory. A good default.
- **Stepwise:** the computer adds or drops predictors one at a time by p-value or AIC. **Watch out:** it capitalizes on chance and gives models that often don't replicate. Avoid it for testing ideas.
:::
::::

<details class="check"><summary>Adding a fourth predictor raises R² from .206 to .207 but lowers adjusted R². What does that suggest?</summary><div>The new predictor adds almost nothing; the tiny rise in R² is the kind any predictor would give by chance.</div></details>

