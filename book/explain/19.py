E = [
("boot_med <- replicate(5000, median(sample(sleep, replace = TRUE)))", [
 "- `na.omit()` removes missing values.",
 "- `sample(sleep, replace = TRUE)` makes one bootstrap sample: the same size as the data, drawn with replacement.",
 "- `replicate(5000, median(...))` repeats that 5,000 times and keeps each median.",
 "- `sd(boot_med)` is the bootstrap standard error, and `quantile(..., c(0.025, 0.975))` gives the 95% percentile CI.",
]),
("ggplot(data.frame(m = boot_med), aes(m)) + geom_bar", [
 "`geom_bar()` counts how often each bootstrap median occurred.",
]),
("boot_diff <- replicate(5000, mean(sample(trt, replace = TRUE)) - mean(sample(ctl, replace = TRUE)))", [
 "- `st` keeps students with both values, and `ctl` and `trt` hold each group's scores.",
 "- Each repetition resamples **within** each group and records the difference in means.",
 "- The next line prints the actual difference next to the bootstrap 95% CI.",
 "- The last line gives the t-test's CI, for comparison.",
]),
("perm <- replicate(5000, {", [
 "- `obs` is the real difference in mean visits (CRMHL − control).",
 "- Each repetition shuffles the labels (`sample(cv$condition)`) and recomputes the difference, which shows what chance alone produces.",
 "- `obs` prints the real difference, and the last line is the p-value: the share of shuffles at least as far from 0.",
]),
("geom_vline(xintercept = c(-obs, obs), colour = orange", [
 "Histogram of the shuffled differences, with lines at the real difference and its mirror image (both tails count).",
]),
("sch <- aggregate(cbind(counselor_visits) ~ school_id + condition", [
 "- `aggregate()` averages visits per school, giving one row per school.",
 "- The shuffle then swaps condition labels between **schools**, the level at which the study was randomized.",
 "- The last line prints the observed difference and the p-value.",
]),
("set.seed(21); fold <- sample(rep(1:5, length.out = nrow(d)))", [
 "- `fold` randomly assigns each student to one of 5 groups (folds).",
 "- For each fold `k`, the model is fitted on the other four folds (`fold != k`) and used to predict the held-out fold. The error is measured as RMSE: the square root of the mean squared prediction error.",
 "- The last line compares the in-sample error (`sigma()` of the model fitted to everyone) with the average cross-validated error.",
]),
# worked
("bmeans <- replicate(10000, mean(sample(sl4, replace = TRUE)))", ["The SD of 10,000 bootstrap means is the bootstrap SE; the last line is the formula SE."]),
("bmed <- replicate(5000, median(sample(v7, replace = TRUE)))", ["For a 90% CI, take the 5th and 95th percentiles."]),
("bd <- replicate(5000, mean(sample(ga, replace = TRUE)) - mean(sample(gb, replace = TRUE)))", ["Resample each group separately, record the difference, and take the middle 95%."]),
]
