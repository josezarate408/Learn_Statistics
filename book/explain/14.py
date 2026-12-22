E = [
("cor.test(d$stigma_post, d$help_intent)", [
 "- `cor()` gives just r.",
 "- `cor.test()` adds a test of whether r differs from 0: t, df, p-value and a 95% CI for r.",
]),
("=cor(d$stigma_post, d$help_intent, method = \"spearman\")", [
 "`method = \"spearman\"` correlates the ranks instead of the raw values.",
]),
("fit1 <- lm(help_intent ~ stigma_post, data = d)", [
 "- `lm(outcome ~ predictor, data = d)` fits a straight line and stores it as `fit1`.",
 "- `summary(fit1)` prints the results. In the `Coefficients` table, `(Intercept)` is b₀ and the `stigma_post` row is the slope b₁, each with its SE, t and p-value. `Multiple R-squared` is R².",
]),
("predict(fit1, newdata = data.frame(stigma_post = c(2, 4)))", [
 "`predict()` plugs new x values into the fitted line. `newdata` must be a table whose column name matches the predictor.",
]),
("fit2 <- lm(help_intent ~ stigma_post + family_support + condition", [
 "Add predictors with `+`. Each slope is now the effect of that predictor **holding the others constant**. For `condition`, R makes a row called `conditionCRMHL`: the CRMHL difference from control.",
]),
("zfit <- lm(scale(help_intent) ~ scale(stigma_post)", [
 "`scale()` turns each variable into z-scores inside the formula, so the slopes are standardized (in SD units). `coef()` pulls out the coefficients and `round(..., 2)` tidies them.",
]),
("=anova(fit1, fit2)", [
 "`anova(smaller, bigger)` tests whether the extra predictors in the bigger model improve the fit. A small p-value means they do.",
]),
("dd <- data.frame(fitted = fitted(fit2), resid = resid(fit2))", [
 "- `fitted()` gives each student's predicted value and `resid()` their residual (actual − predicted).",
 "- `p1` plots residuals against predicted values, with a dashed zero line and a smooth curve (`loess`) to show any pattern.",
 "- `p2` is a Q-Q plot of the residuals (`stat_qq()` plus `stat_qq_line()`).",
 "- `patchwork::wrap_plots(p1, p2)` puts them side by side.",
]),
("max(cooks.distance(fit2))", [
 "- `cooks.distance()` measures how much each student moves the fitted line; `max()` shows the biggest. Values near 1 are worrying.",
 "- `model.matrix(fit2)[, -1]` is the table of predictors the model used, minus the intercept column.",
 "- The last line computes VIFs: the diagonal of the inverse correlation matrix (`solve()` inverts it and `diag()` takes the diagonal). VIFs above about 5 signal collinearity.",
]),
("predict(fit1, new, interval = \"confidence\")", [
 "- `interval = \"confidence\"` gives the 95% CI for the **average** student with stigma 3.",
 "- `interval = \"prediction\"` gives the much wider range for **one** student.",
 "- `fit` is the prediction, and `lwr` and `upr` are the lower and upper limits.",
]),
# worked
("hrs <- 1:5; pts <- c(10, 20, 30, 40, 1000)", ["Pearson uses raw values, so the outlier pulls r down; Spearman uses ranks, which are perfectly in order."]),
("summary(lm(score ~ hours, data = hs))", ["Fit the line and print the summary in one go."]),
("fit14 <- lm(score ~ hours, data = hs)", ["Same model; `predict()` with a one-row table at hours = 3 gives the CI and then the prediction interval."]),
]
