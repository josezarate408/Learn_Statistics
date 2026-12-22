E = [
("toy <- data.frame(method = rep(", [
 "- `rep(c(...), each = 4)` writes each method name 4 times, one per student.",
 "- `aov(score ~ method, data = toy)` fits a one-way ANOVA: score by method.",
 "- `summary()` prints the ANOVA table: df, sums of squares, mean squares, F and the p-value (`Pr(>F)`).",
]),
("aggregate(help_intent ~ group, data = survey, FUN = function(x) round(mean(x), 2))", [
 "- `aggregate(y ~ group, FUN = ...)` gives each group's mean, rounded to 2 decimals.",
 "- `fit <- aov(...)` fits the ANOVA and stores it, so later code can reuse it.",
 "- `summary(fit)` prints the ANOVA table.",
]),
("stat_summary(fun.data = mean_cl_normal, geom = \"errorbar\"", [
 "- The first `stat_summary()` computes each group's mean and 95% CI (`mean_cl_normal`) and draws the CI as an error bar.",
 "- The second draws each mean as an orange dot.",
 "- `theme(axis.text.x = element_text(size = 11))` makes the group labels smaller so they fit.",
]),
("ss <- summary(fit)[[1]][[\"Sum Sq\"]]", [
 "- `summary(fit)[[1]]` is the ANOVA table, and `[[\"Sum Sq\"]]` pulls out its sums-of-squares column (between, then within).",
 "- `ss[1] / sum(ss)` is η²: between-groups SS ÷ total SS.",
]),
("=TukeyHSD(fit)", [
 "`TukeyHSD()` compares every pair of groups. Each row gives the difference (`diff`), its 95% CI (`lwr`, `upr`) and an adjusted p-value (`p adj`).",
]),
("w <- c(-1, -1, 1, 1) / 2", [
 "- `w` holds the contrast weights: −½ for each control group and +½ for each CRMHL group, so the contrast is \"CRMHL average minus control average.\"",
 "- `m` holds the group means and `nn` the group sizes.",
 "- `mse` is the within-groups mean square from the ANOVA table (row 2 of `Mean Sq`).",
 "- `est` is the contrast value, `sum(w * m)`, and `se` is its standard error.",
 "- The last line prints the estimate, t and a two-tailed p-value using the ANOVA's residual df.",
]),
("round(tapply(survey$help_intent, survey$group, sd, na.rm = TRUE), 2)", [
 "Each group's SD, to check whether the spreads are similar.",
]),
("oneway.test(help_intent ~ group, data = survey)", [
 "`oneway.test()` runs Welch's ANOVA, which doesn't assume equal variances.",
]),
("kruskal.test(help_intent ~ group, data = survey)", [
 "`kruskal.test()` is the rank-based alternative to one-way ANOVA.",
]),
("summary(aov(stigma_post ~ condition, data = survey))[[1]][[\"F value\"]][1]", [
 "- Line 1 runs a two-group ANOVA and pulls out its F value.",
 "- Line 2 runs the matching t-test, takes t, and squares it (`^2`). The two numbers match: F = t².",
]),
# worked
("summary(aov(score ~ app, data = apps))", ["`aov()` fits the ANOVA and `summary()` prints the table."]),
("TukeyHSD(aov(score ~ app, data = apps))", ["Fit the ANOVA and pass it straight to `TukeyHSD()` for all pairwise comparisons."]),
("coef(lm(score ~ app, data = apps))", ["`lm()` fits the same model as a regression; `coef()` shows the intercept (app A's mean) and the differences of B and C from A."]),
]
