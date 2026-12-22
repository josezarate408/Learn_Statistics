E = [
("fit1 <- glm(sought_help ~ condition, family = binomial, data = survey)", [
 "- Line 1 gives the proportion who sought help in each condition.",
 "- `glm(..., family = binomial)` fits a **logistic** regression for a yes/no (1/0) outcome. `glm` stands for generalized linear model.",
 "- `summary(fit1)$coefficients` shows just the coefficient table. The estimates are in log-odds.",
]),
("exp(confint.default(fit1))", [
 "- `exp()` undoes the log, turning log-odds coefficients into odds ratios.",
 "- `confint.default()` gives 95% CIs for the coefficients; exponentiating them gives CIs for the odds ratios.",
]),
("fit <- glm(sought_help ~ condition + stigma_pre + family_support", [
 "- Several predictors are added with `+`.",
 "- `cbind(OR = exp(coef(fit)), exp(confint.default(fit)))` puts each odds ratio and its CI side by side, and `round(..., 2)` tidies them.",
]),
("new <- data.frame(condition = c(\"control\", \"CRMHL\"), stigma_pre = 3", [
 "- `new` describes two imaginary students who are the same except for condition.",
 "- `predict(..., type = \"response\")` returns probabilities (0 to 1) rather than log-odds.",
]),
("grid$p <- predict(fit, grid, type = \"response\")", [
 "- `expand.grid()` makes every combination of condition and baseline stigma from 1 to 4.75, with family support fixed at 3.5.",
 "- `predict(..., type = \"response\")` gives each row's predicted probability.",
 "- The plot draws one probability curve per condition.",
]),
("fit0 <- glm(sought_help ~ condition, family = binomial, data = d)", [
 "`anova(smaller, bigger, test = \"Chisq\")` runs a likelihood-ratio test: do the extra predictors improve the model?",
]),
("pred <- as.integer(p >= 0.3)", [
 "- `predict(fit, type = \"response\")` gives each student's predicted probability.",
 "- `p >= 0.3` is TRUE above the threshold, and `as.integer()` turns TRUE/FALSE into 1/0.",
 "- `table(Predicted = ..., Actual = ...)` crosses predictions with what really happened: the confusion matrix.",
]),
("TP <- cm[\"1\", \"1\"]; FP <- cm[\"1\", \"0\"]", [
 "- `cm[\"1\", \"1\"]` picks the cell in row \"1\" (predicted yes) and column \"1\" (actually yes): the true positives. The others are picked the same way.",
 "- The second line computes the four measures from their formulas and labels them.",
]),
("sapply(c(0.5, 0.4, 0.3, 0.2), function(t) {", [
 "- For each threshold `t`, the function makes predictions (`pr`), then computes recall and precision.",
 "- `pr == 1 & d$sought_help == 1` marks true positives. `max(1, ...)` avoids dividing by zero.",
 "- `sapply()` collects the results as a table, and `|> round(2)` rounds it.",
]),
("ths <- sort(unique(c(0, p, 1)), decreasing = TRUE)", [
 "- `ths` lists every possible threshold, from high to low.",
 "- For each threshold, `fpr` is the share of non-seekers flagged and `tpr` the share of seekers flagged (recall).",
 "- `auc` compares every seeker with every non-seeker (`outer()`) and counts how often the seeker gets the higher predicted probability (ties count half). That share is the AUC.",
 "- `geom_step()` draws the ROC curve, and `geom_abline()` the diagonal coin-flip line.",
]),
# worked
("qlogis(0.75)   # probability -> log-odds", ["`qlogis()` turns a probability into log-odds; `plogis()` turns log-odds back into a probability."]),
("coef(glm(sought ~ crmhl, family = binomial, data = pilot))", ["Fit the logistic model and show just the intercept and slope (in log-odds)."]),
("plogis(c(CRMHL = -0.5 + 0.64 - 0.30 * 3", ["Work out each student's log-odds from the coefficients, then `plogis()` converts them to probabilities."]),
("pchisq(6.9, df = 2, lower.tail = FALSE)", ["`pchisq(..., lower.tail = FALSE)` gives the area to the right of 6.9 under a χ² curve with 2 df: the p-value."]),
]
