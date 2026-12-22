E = [
("mu <- mean(survey$sleep_hrs)", [
 "`mu` (the Greek letter μ, used for a population mean) stores the average of all 600 students; typing `mu` prints it.",
]),
("one_sample <- sample(survey$sleep_hrs, 25)", [
 "`sample(survey$sleep_hrs, 25)` picks 25 students' sleep values at random; `mean()` averages them. `set.seed(1)` makes the draw repeatable.",
]),
("means25 <- replicate(5000, mean(sample(survey$sleep_hrs, 25)))", [
 "- Inside out: draw 25 students, average them, and `replicate(5000, ...)` repeats that 5,000 times.",
 "- `means25` holds the 5,000 sample means; `head(round(..., 2))` shows the first six, rounded.",
]),
("geom_histogram(binwidth = 0.05, fill = blue, colour = \"white\") +\n", []),
]
E = [e for e in E if e[1]]
E += [
("labs(x = \"Sample mean (hours of sleep, n = 25)\"", [
 "A histogram of the 5,000 sample means. `geom_vline(xintercept = mu, linetype = 2)` adds a dashed vertical line at the true mean.",
]),
("sd(means25)          # spread of the sample means", [
 "- `mean(means25)` is the center of the sampling distribution.",
 "- `sd(means25)` is how much the sample means vary: the standard error.",
 "- The last line is how much individual students vary, for comparison.",
]),
("=sd(survey$sleep_hrs) / sqrt(25)", [
 "The SE formula, σ ÷ √n: the students' SD divided by the square root of the sample size (`sqrt()`). It should match `sd(means25)` closely.",
]),
("sims <- do.call(rbind, lapply(c(5, 25, 100)", [
 "- `lapply(c(5, 25, 100), function(n) ...)` repeats a job for each sample size: draw 3,000 samples of size n and store their means in a small table labelled \"n = 5\" and so on.",
 "- `do.call(rbind, ...)` stacks the three tables into one.",
 "- `factor(..., levels = ...)` keeps the labels in size order.",
 "- `geom_density()` draws a smooth curve for each sample size, overlapping, with `alpha` making them see-through.",
]),
("sapply(c(5, 25, 100, 400), function(n) round(", [
 "`sapply()` runs the SE formula for each sample size and returns the four answers together.",
]),
("lapply(c(5, 30, 100), function(n) data.frame(n = paste(\"Means, n =\"", [
 "- The first table holds the raw counselor visits; `lapply()` adds tables of 4,000 sample means for n = 5, 30 and 100, and `do.call(rbind, ...)` stacks them.",
 "- `levels = unique(sims$n)` keeps the panels in the order they were made.",
 "- `facet_wrap(~n, scales = \"free\", nrow = 1)` draws one panel per group in a row, each with its own axis range.",
 "- `theme(axis.text.y = element_blank())` hides the y-axis numbers.",
]),
("v_n  <- replicate(20000, {", [
 "- `true_var` is the variance of all 600 students: the average squared distance from `mu`.",
 "- The curly braces `{ }` group several steps into one job: draw 5 students, then compute their sum of squared deviations divided by 5 (`v_n`) or by 4 (`v_n1`). `replicate(20000, ...)` repeats each job 20,000 times.",
 "- The last line compares the truth with the average of each version. Dividing by n − 1 lands on the truth; dividing by n comes out too small.",
]),
("t.test(survey$sleep_hrs)$conf.int", [
 "`t.test()` computes a lot of things; `$conf.int` pulls out just the 95% confidence interval.",
]),
("ci <- t(replicate(100, {", [
 "- `replicate(100, {...})` draws 100 samples of 30 students and keeps each sample's CI (two numbers). `t()` flips the result so each CI is a row.",
 "- The CIs go into a table with columns `lo` and `hi`; `ci$hit` is TRUE if the interval contains the true mean (`lo <= mu & hi >= mu`).",
 "- `geom_errorbarh()` draws each interval as a horizontal line, coloured by whether it hit.",
 "- `sum(ci$hit)` counts the hits.",
]),
("data.frame(n, t_star = round(qt(0.975, df = n - 1), 3))", [
 "`qt(0.975, df)` gives the t value with 97.5% of the curve below it (2.5% in each tail leaves 95% in the middle). `df = n - 1` gives each sample size its degrees of freedom, and `data.frame()` lays them out as a table.",
]),
("p_hat <- 179 / 564", [
 "- `p_hat` is the sample proportion (179 of 564), and `se` is its standard error, √(p(1 − p)/n).",
 "- `c(p_hat - 1.96 * se, p_hat + 1.96 * se)` gives the lower and upper ends of the 95% CI.",
 "- `prop.test(179, 564, correct = FALSE)$conf.int` gives R's more accurate Wilson interval.",
]),
("1.96^2 * 0.5 * 0.5 / 0.03^2", [
 "The sample-size formula, z² × p(1 − p) ÷ margin², with `^2` meaning \"squared.\"",
]),
("boot_medians <- replicate(5000, median(sample(", [
 "- `sample(x, replace = TRUE)` draws a new sample the same size as the data, **with replacement**, so some students appear twice and others not at all. That's one bootstrap sample.",
 "- `replicate(5000, median(...))` does that 5,000 times and keeps each median.",
 "- `quantile(..., c(0.025, 0.975))` takes the middle 95% of those medians: the bootstrap CI. The last two lines do the same for the mean.",
]),
# worked
("round(replicate(5, mean(rnorm(25, mean = 7.5, sd = 1))), 2)", ["`rnorm(25, 7.5, 1)` makes 25 fake students; `replicate(5, mean(...))` gives five sample means."]),
("means9 <- replicate(2000, mean(sample(svy9$counselor_visits, 40, replace = TRUE)))", ["Draw 40 students with replacement, average them, repeat 2,000 times, then draw a quick base-R histogram of the means (`breaks = 30` sets about 30 bars)."]),
("t.test(c(6, 7, 7, 8, 8, 9))$conf.int", ["`t.test()` on six values; `$conf.int` shows just the CI."]),
("round(qt(0.975, df = ns9 - 1), 3)", ["`qt(0.975, df)` gives the critical t for each sample size."]),
("bm <- replicate(5000, median(sample(sl6, replace = TRUE)))", ["Resample the six values with replacement 5,000 times, keep each median, and take the middle 95%."]),
]
