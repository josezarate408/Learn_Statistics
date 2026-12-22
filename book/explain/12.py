E = [
("t.test(survey$sleep_hrs, mu = 9)", [
 "A one-sample t-test: is average sleep different from 9 hours? `mu = 9` sets the comparison value. The output gives t, df, the p-value, a 95% CI for the mean and the sample mean.",
]),
("t.test(both$mhl_post, both$mhl_pre, paired = TRUE)", [
 "- `both` keeps students who have a post-test score.",
 "- `paired = TRUE` tells R that the two columns come from the same students, so it tests each student's after − before difference.",
]),
("set.seed(3); s40 <- both[sample(nrow(both), 40), ]", [
 "- Line 1 picks 40 random students so the plot isn't crowded.",
 "- Line 2 reshapes them into a long table: one row per student per time point (`rep()` repeats IDs and labels).",
 "- `library(patchwork)` lets you place two ggplots side by side with `p1 + p2`.",
 "- `p1` joins each student's before and after scores with a line (`group = id`); `p2` is a histogram of each student's change.",
]),
("=t.test(help_intent ~ condition, data = survey)", [
 "`outcome ~ group` compares the two groups. By default R runs **Welch's** t-test, which doesn't assume equal spreads.",
]),
("t.test(help_intent ~ condition, data = survey, var.equal = TRUE)$statistic", [
 "`var.equal = TRUE` switches to Student's t-test; `$statistic` prints just the t value, for comparison.",
]),
("stat_summary(fun = mean, geom = \"point\", shape = 18", [
 "- `subset(survey, !is.na(help_intent))` drops missing answers.",
 "- `geom_jitter()` draws every student; `geom_boxplot(fill = NA, outlier.shape = NA)` adds a hollow box on top.",
 "- `stat_summary(fun = mean, geom = \"point\", shape = 18)` calculates each group's mean and draws it as a diamond (shape 18).",
]),
("cohens_d <- function(y, g) {", [
 "This builds your own function, `cohens_d()`, then uses it twice.",
 "",
 "- `function(y, g) { ... }` defines a function with two inputs: scores `y` and groups `g`. Everything between the braces runs each time you call it.",
 "- Line 2 tidies the inputs: `factor()` and `droplevels()` make clean groups, and `ok` drops students with missing scores.",
 "- Line 3 gets each group's mean, SD and count with `tapply()`.",
 "- Line 4 computes the pooled SD.",
 "- Line 5 returns d = (mean₂ − mean₁) ÷ pooled SD.",
 "- The last two lines call the function for two outcomes.",
]),
("qqnorm(survey$stigma_post, main = \"Stigma (after)\")", [
 "Two Q-Q plots side by side (`par(mfrow = c(1, 2))`). `qqnorm()` plots the points and `qqline()` adds the line that normal data would follow.",
]),
("shapiro.test(survey$stigma_post[survey$condition == \"CRMHL\"])", [
 "`shapiro.test()` tests normality. The square brackets keep only the CRMHL students' scores. A small p-value means \"not normal.\"",
]),
("wilcox.test(counselor_visits ~ condition, data = survey)", [
 "- `wilcox.test(y ~ group)` is the rank-based (Mann–Whitney) version of the two-group t-test.",
 "- With two columns and `paired = TRUE` it becomes the Wilcoxon signed-rank test, the rank-based paired test.",
]),
("tapply(survey$help_intent, survey$condition, function(x) round(", [
 "`tapply()` runs a small function on each group's scores; the function returns the mean (`M`) and SD, rounded to 2 decimals, ready for a write-up.",
]),
# worked
("t.test(c(6.5, 7, 6, 7.5, 6, 7), mu = 8)", ["Six values tested against 8."]),
("2 * pnorm(-2.2)", ["`pnorm()` uses the normal curve, `pt(..., df = 5)` the t curve; doubling gives two tails."]),
("t.test(c(3, 4, 3, 5, 4), c(2, 3, 3, 3, 3), paired = TRUE)", ["`paired = TRUE`: the 1st value in each vector is the same person, and so on."]),
("t.test(c(5, 6, 7, 6), c(3, 4, 5, 4))", ["Two vectors give a two-group (Welch) t-test."]),
("shapiro.test(rgamma(10, shape = 20))$p.value", ["`rgamma(n, shape = 20)` makes slightly skewed random values; the test is run on 10 and then on 5,000 of them."]),
("wilcox.test(c(1, 2, 3, 4, 10), c(5, 6, 7, 8, 9))", ["The rank test on two small groups."]),
]
