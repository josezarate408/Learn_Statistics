E = [
("=nrow(survey)", [
 "`read.csv()` opens the survey file as a table called `survey`; `nrow()` counts its rows (students).",
]),
("sum(sleep) / length(sleep)", [
 "- `sleep <- c(...)` stores the five values.",
 "- `sum()` adds them (35) and `length()` counts them (5).",
 "- The last line divides one by the other: the mean, worked out the long way.",
]),
("=mean(sleep)", [
 "`mean()` does the adding and dividing in one step.",
]),
("=mean(survey$sleep_hrs)", [
 "`survey$sleep_hrs` picks the sleep column from the survey table, and `mean()` averages all 600 values.",
]),
("mean(survey$help_intent, na.rm = TRUE)", [
 "- Line 1 returns `NA`, because some students left this question blank.",
 "- `na.rm = TRUE` (\"NA remove\") tells R to skip the blanks and average the rest.",
]),
("median(c(sleep, 10))", [
 "- `median()` finds the middle value once the values are sorted.",
 "- `c(sleep, 10)` adds a sixth value (10) to the five, so the median becomes the average of the two middle values.",
]),
("sleep_flu <- c(6, 7, 8, 5, 20)", [
 "One extreme value (20) is stored with four ordinary ones; compare how far `mean()` moves with how little `median()` does.",
]),
("income <- c(42, 45, 51", [
 "The ninth household's income (950,000 thousand) is so large that the mean jumps, while the median stays at a typical household's income. Text after `#` is a note for you; R ignores it.",
]),
("median(survey$counselor_visits)", [
 "The mean and median of counselor visits, for comparison. Most students made few visits and a handful made many, so the mean is pulled higher than the median.",
]),
("mean(homework, trim = 0.1)", [
 "- `trim = 0.1` drops the lowest 10% and highest 10% of values (here one from each end) before averaging: a **trimmed mean**.",
 "- Compare it with the ordinary mean and the median.",
]),
("=table(survey$home_language)", [
 "`table()` counts how many students gave each home language. The biggest count is the mode.",
]),
("sort(table(survey$home_language), decreasing = TRUE)", [
 "Inside out: `table()` counts each language, then `sort(..., decreasing = TRUE)` lists the counts from largest to smallest.",
]),
("range(sleep)               # gives", [
 "- `range()` returns two numbers: the smallest and the largest.",
 "- `max(sleep) - min(sleep)` subtracts them to give the range as one number.",
]),
("quantile(survey$sleep_hrs)", [
 "- `quantile()` gives the 0%, 25%, 50%, 75% and 100% points: minimum, Q1, median, Q3, maximum.",
 "- `IQR()` is Q3 − Q1, the spread of the middle half.",
]),
("mean(abs(sleep - mean(sleep)))", [
 "Inside out: `sleep - mean(sleep)` gives each value's distance from the mean, `abs()` removes the minus signs, and the outer `mean()` averages those distances.",
]),
("=var(sleep)", [
 "`var()` computes the variance using N − 1, just like the formula above.",
]),
("sd(survey$sleep_hrs)", [
 "`sd()` gives the standard deviation (the square root of the variance), first for the five sleepers, then for all 600 students.",
]),
("mad(sleep, constant = 1)", [
 "- `mad(sleep, constant = 1)` is the plain median absolute deviation.",
 "- `mad(sleep)` multiplies it by 1.4826 (R's default) so it's on the same scale as the SD for normal data.",
]),
("kurtosi(survey$counselor_visits)", [
 "- `library(psych)` switches on the psych package (install it once with `install.packages(\"psych\")`).",
 "- `skew()` measures lopsidedness: near 0 is symmetric, positive means a long right tail.",
 "- `kurtosi()` (spelled without the final s) measures how heavy the tails are.",
]),
("=summary(survey$sleep_hrs)", [
 "Six numbers in one go: minimum, Q1, median, mean, Q3, maximum.",
]),
("summary(survey$first_gen)", [
 "For a TRUE/FALSE column, `summary()` counts each answer; for a number column with blanks, it adds a count of `NA`s.",
]),
("summary(factor(survey$condition))", [
 "`factor()` turns the text into categories, and `summary()` of a factor counts each category.",
]),
("summary(survey[, c(\"grade\"", [
 "`survey[, c(...)]` keeps four columns; `summary()` summarizes each one.",
]),
("describe(survey[, c(\"sleep_hrs\"", [
 "`describe()` (from psych, switched on earlier) gives one row per variable: n, mean, SD, median, trimmed mean, MAD, min, max, range, skew, kurtosis and standard error.",
]),
("describeBy(survey$stigma_post", [
 "`describeBy(variable, group = ...)` runs `describe()` separately for each group: here, control and CRMHL.",
]),
("(78 - 70) / 5", [
 "Each line is the z-score formula, (score − mean) ÷ SD, typed as plain arithmetic.",
]),
("z_sleep <- scale(survey$sleep_hrs)", [
 "- `scale()` turns every value into a z-score and stores them as `z_sleep`.",
 "- The next two lines check the result: the mean is 0 (rounded to 3 decimals) and the SD is 1.",
]),
("study <- round(runif(40, 0, 10), 1)", [
 "- `set.seed(11)` makes the random numbers repeatable.",
 "- `runif(40, 0, 10)` makes 40 random study times between 0 and 10 hours, rounded to 1 decimal.",
 "- `score` is built as 55 + 3.5 points per hour studied + random noise (`rnorm(40, 0, 7)`), rounded to whole points.",
 "- `head(data.frame(study, score))` shows the first 6 students.",
]),
("ggplot(data.frame(study, score), aes(study, score))", [
 "- `ggplot(data, aes(x, y))` sets up the plot: study on the x-axis, score on the y-axis.",
 "- `+ geom_point()` draws one dot per student (`colour` and `size` style the dots).",
 "- `+ labs()` labels the axes. Chapter 6 covers ggplot2 in detail.",
]),
("=cor(study, score)", [
 "`cor(x, y)` computes Pearson's correlation between the two variables.",
]),
("sum(scale(study) * scale(score))", [
 "`scale()` turns each variable into z-scores, `*` multiplies them pair by pair, `sum()` adds the products, and dividing by N − 1 gives r.",
]),
("cor(survey$mhl_post, survey$help_intent, use = \"complete.obs\")", [
 "`use = \"complete.obs\"` tells `cor()` to use only students who answered both questions.",
]),
("round(cor(survey[, c(\"mhl_post\"", [
 "Give `cor()` a table of several columns and it correlates every pair; `round(..., 2)` keeps 2 decimals so the matrix is easy to read.",
]),
("sapply(1:4, function(k) cor(anscombe", [
 "- `anscombe` is a small data set built into R, with columns x1–x4 and y1–y4.",
 "- `paste0(\"x\", k)` builds a column name like \"x1\", and `anscombe[[...]]` pulls out that column.",
 "- `sapply(1:4, function(k) ...)` repeats the correlation for k = 1, 2, 3, 4, giving four r's (all about 0.82).",
]),
("cor(study, score, method = \"spearman\")", [
 "`method = \"spearman\"` computes Spearman's correlation, which uses ranks instead of raw values. The second line adds `use = \"complete.obs\"` because of missing answers.",
]),
("scores <- c(12, 15, NA, 18, 20)", [
 "- `NA` marks a missing value, so plain `mean()` returns `NA`.",
 "- `na.rm = TRUE` averages the four known values.",
 "- `is.na()` marks the missing values TRUE, and `sum()` counts them.",
]),
("=colSums(is.na(survey))", [
 "`is.na(survey)` marks every missing cell TRUE; `colSums()` adds each column, giving the number missing per variable.",
]),
# worked
("screen <- c(2, 3, 3, 4, 5, 6, 12)\nsum", [
]),
]
E = [e for e in E if e[1]]
E += [
("sum(screen) / length(screen)", ["The long way (total ÷ count) and the shortcut `mean()` should give the same answer."]),
("mean(c(2, 3, 3, 4, 5, 6, 12), trim = 1/7)", ["`trim = 1/7` drops 1 of the 7 values from each end before averaging."]),
("table(c(\"math\", \"art\"", ["`table()` counts each subject; the largest count is the mode."]),
("quantile(screen, c(0.25, 0.75))", ["`quantile(x, c(0.25, 0.75))` asks for just Q1 and Q3; `IQR()` subtracts them. R's quartile method can differ slightly from hand methods."]),
("=var(c(2, 3, 3, 4, 5, 6, 12))", ["`var()` gives the sample variance (dividing by N − 1)."]),
("=sd(c(2, 3, 3, 4, 5, 6, 12))", ["`sd()` is the square root of the variance."]),
("=mad(c(2, 3, 3, 4, 5, 6, 12))", ["`mad()` includes the 1.4826 scaling by default."]),
("psych::skew(c(2, 3, 3, 4, 5, 6, 12))", ["`psych::skew()` uses `skew()` from the psych package without switching the whole package on."]),
("psych::describe(c(2, 3, 3, 4, 5, 6, 12))", ["`describe()` prints n, mean, SD, median and more in one row."]),
("psych::describe(svy[, c(\"sleep_hrs\", \"family_support\")])", ["`describe()` makes the full table; `[, c(\"n\", \"mean\", ...)]` then keeps only the columns we want to read."]),
("cor(c(1, 2, 3, 4, 5), c(2, 4, 5, 4, 5))", ["Line 1 checks the hand calculation; the last line correlates stigma with willingness to seek help, using students who answered both."]),
("cor(rank(c(2, 4, 5, 4, 5)), 1:5)", ["`rank()` replaces values with their ranks (ties share the average rank). Pearson's r on ranks equals Spearman's correlation, which line 2 confirms."]),
("sleep_ex <- c(7, 8, NA, 6, 9)", ["`na.rm = TRUE` skips the blank for the mean; `use = \"complete.obs\"` keeps only students with both values for the correlation."]),
]
