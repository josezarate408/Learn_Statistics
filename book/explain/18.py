E = [
("fake <- rbinom(nrow(survey), 1, 0.5)", [
 "- `rbinom(n, 1, 0.5)` flips a coin for each student, giving a fake treatment (1/0) that can't affect anything.",
 "- `outcomes` names 6 real survey columns, and `replicate(14, rnorm(...))` makes 14 more made-up ones. `paste0(\"made_up_\", 1:14)` names them made_up_1 to made_up_14.",
 "- `cbind()` puts all 20 outcomes side by side.",
 "- `apply(all_y, 2, function(y) ...)` runs a t-test on each column (the `2` means \"by column\") and keeps each p-value.",
 "- The last two lines show the three smallest p-values and count how many fall below 0.05, purely by chance.",
]),
("ggplot(data.frame(m, p = 1 - 0.95^m), aes(m, p))", [
 "`m <- 1:40` lists 1 to 40 tests, and `1 - 0.95^m` gives the chance of at least one false positive for each. `scales::percent` shows the y-axis as percentages.",
]),
("round(sort(p.adjust(pvals, \"holm\"))[1:3], 3)", [
 "`p.adjust()` corrects the 20 p-values (Holm, then Benjamini–Hochberg). `sort()` puts them smallest first, and `[1:3]` shows the three smallest. None survives the correction.",
]),
("peek_once <- function() {", [
 "- `peek_once()` is a homemade function that simulates one study with **no** real effect: 200 random scores and two groups.",
 "- `for (n in seq(20, 200, by = 10))` is a loop. It repeats the next part for n = 20, 30, … 200, each time testing the first n students.",
 "- `if (... < 0.05) return(TRUE)` stops early and reports \"significant\" as soon as p dips below 0.05. If that never happens, the function returns `FALSE`.",
 "- `mean(replicate(1000, peek_once()))` runs 1,000 such studies and gives the share that falsely \"found\" an effect.",
]),
("p_control <- 0.02; p_program <- 0.01", [
 "Store the two dropout rates, then compute the relative reduction, the absolute reduction, and the number of students you'd need to treat to prevent one dropout (1 ÷ absolute reduction).",
]),
("mm <- aggregate(help_intent ~ condition, survey, mean)", [
 "- `mm` holds each condition's mean, and `se` its standard error (SD ÷ √n).",
 "- `coord_cartesian(ylim = c(4.4, 5.1))` zooms the y-axis, which exaggerates the gap in the first plot.",
 "- The second plot uses the full 1–7 scale and adds 95% CIs (mean ± 1.96 × SE) with `geom_errorbar()`.",
 "- `patchwork::wrap_plots()` puts the two side by side.",
]),
# worked
("1 - 0.95^c(13, 14)", ["The false-positive formula for 13 and 14 tests."]),
("p5 <- c(0.003, 0.012, 0.020, 0.040, 0.300)", ["`rbind()` stacks the three corrections as rows so you can compare them."]),
]
