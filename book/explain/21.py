E = [
("mean(complete.cases(survey))", [
 "- Line 1 counts missing values per column and shows only columns with at least one.",
 "- `complete.cases()` is TRUE for rows with nothing missing, so its mean is the share of complete students.",
]),
("pres$skipped <- is.na(pres$help_intent)", [
 "- `pres` keeps students who took the post-test, and `skipped` is TRUE if they left `help_intent` blank.",
 "- The logistic regression (`glm(..., family = binomial)`) asks which observed variables predict skipping; `round(..., 3)` tidies the coefficient table.",
 "- The last line compares average family support for skippers (TRUE) and answerers (FALSE).",
]),
("x_mean <- ifelse(is.na(x), mean(x, na.rm = TRUE), x)", [
 "- `ifelse(is.na(x), mean(...), x)` fills every blank with the average: mean imputation.",
 "- The last line compares the SD before and after. It shrinks, because the filled-in values add no spread.",
]),
("imp <- mice(vars, m = 20, printFlag = FALSE, seed = 21)", [
 "- `library(mice)` switches on the mice package (`suppressMessages()` hides its startup notes).",
 "- `vars` keeps the variables used to predict the missing values.",
 "- `mice(vars, m = 20)` makes 20 completed copies of the data, each with different plausible values filled in. `seed` makes it repeatable, and `printFlag = FALSE` hides progress messages.",
 "- `with(imp, lm(...))` fits the model on all 20 copies, and `pool()` combines the results with Rubin's rules.",
 "- The last two lines show the pooled result next to the complete-case regression.",
]),
("k / (k - 1) * (1 - sum(apply(items, 2, var)) / var(rowSums(items)))", [
 "- `items` keeps the four stigma items for students who answered all of them.",
 "- `cor(items)` shows how the items correlate with each other.",
 "- The last line is the alpha formula. `apply(items, 2, var)` gives each item's variance (the `2` means \"by column\"), and `var(rowSums(items))` is the variance of the total score.",
]),
("a <- psych::alpha(items)", [
 "`psych::alpha()` computes alpha and item statistics. `a$item.stats` holds them; `r.drop` is each item's correlation with the total of the **other** items.",
]),
("round(cor(survey$stigma_post, survey[, c(\"help_intent\", \"sleep_hrs\")], use = \"pairwise\"), 2)", [
 "Correlate stigma with two other variables at once. `use = \"pairwise\"` uses every student who has both values for each pair.",
]),
("cfa_fit <- cfa(\"stigma =~ stig1 + stig2 + stig3 + stig4\", data = survey)", [
 "- `library(lavaan)` switches on the lavaan package for latent variable models.",
 "- In the model text, `=~` means \"is measured by\": the latent factor `stigma` is measured by the four items.",
 "- `standardizedSolution()` gives the standardized loadings (`est.std`); `[1:4, ...]` shows the four loading rows.",
 "- `fitMeasures()` gives fit indices: χ², CFI, TLI, RMSEA and SRMR.",
]),
("stigma ~ a * crmhl", [
 "The model is written as text between quotes:",
 "",
 "- `=~` defines the latent factor (as in the CFA).",
 "- `~` means \"is predicted by\". `a *`, `b *` and `c *` give each path a name.",
 "- `:=` defines a new quantity from named paths: the indirect effect `a * b`.",
 "",
 "Then:",
 "",
 "- `crmhl` is a 1/0 version of condition.",
 "- `sem(..., missing = \"fiml\")` fits the model, using every student's available data.",
 "- `parameterEstimates()` lists every estimate; the last line keeps only the four named ones, with estimate, SE, p-value and CI.",
]),
# worked
("sd(c(2, 4, 6)); sd(c(2, 4, 6, 4, 4))", ["SD before and after filling two blanks with the mean (4)."]),
("psych::alpha(items3)$total$raw_alpha", ["`psych::alpha()` computes alpha; `$total$raw_alpha` pulls out just the alpha value."]),
]
