E = [
("true_stress <- rnorm(500, 50, 8)", [
 "- `set.seed(3)` makes the random numbers the same each time you run it.",
 "- `rnorm(500, 50, 8)` makes 500 random numbers from a bell curve with mean 50 and SD 8: each student's typical stress.",
 "- `sept` and `may` add a different bit of random luck (`rnorm(500, 0, 8)`) to the same typical level, like two test days.",
 "- `quantile(sept, 0.9)` is the score that 90% of students fall below. `sept >= ...` is TRUE for the top 10%, saved as `top`.",
 "- `sept[top]` keeps only those students' September scores and `may[top]` their May scores. `c(September = ..., May = ...)` prints both averages side by side with labels.",
]),
("rows <- sample(nrow(survey), 50)", [
 "- `nrow(survey)` is the number of students (600).",
 "- `sample(600, 50)` picks 50 different row numbers at random, like drawing names from a hat. `set.seed(42)` makes the draw repeatable.",
 "- `survey[rows, ]` keeps just those 50 rows (all columns), saved as `my_sample`.",
 "- `mean(my_sample$sleep_hrs)` averages sleep in the sample; the last line averages it for all 600, for comparison.",
]),
("str(survey[, c(\"school_id\"", [
 "- `survey[, c(...)]` keeps all rows but only the six columns listed.",
 "- `str()` shows the **str**ucture: each column's name, type and first few values.",
]),
("mean(survey$sought_help, na.rm = TRUE)", [
 "- `sought_help` is coded 1 = yes and 0 = no, so its mean is the proportion of 1s: the share who sought help.",
 "- `na.rm = TRUE` means \"ignore missing values\"; otherwise one blank would make the answer `NA`.",
]),
("survey$condition <- factor(", [
 "- `factor()` tells R this column holds categories, not text to read or numbers to average.",
 "- `levels = c(\"control\", \"CRMHL\")` sets the order of the categories; the first one is treated as the comparison group in later analyses.",
 "- `table()` counts how many students are in each category.",
]),
]
