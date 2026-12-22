E = [
("running <- cumsum(flips == \"H\") / seq_along(flips)", [
 "- `sample(c(\"H\", \"T\"), 1000, replace = TRUE)` flips a fair coin 1,000 times. `replace = TRUE` lets each side come up again and again.",
 "- `flips == \"H\"` is TRUE for heads. `cumsum()` keeps a running total of heads: after flip 1, after flip 2, and so on.",
 "- `seq_along(flips)` counts 1, 2, …, 1000. Dividing gives the proportion of heads so far after each flip.",
 "- The plot draws that running proportion as a line, with a dashed reference line at 0.5 (`geom_hline()`).",
]),
("13/52                    # P(heart)", [
 "Each line is a probability rule typed as arithmetic: one heart out of 52 cards; the complement rule (1 − P); the addition rule (subtracting the king of hearts so it isn't counted twice); and the multiplication rule for two independent flips.",
]),
("tab <- table(survey$condition, survey$sought_help)", [
 "Giving `table()` two columns makes a two-way table: conditions in the rows, help-seeking (0 = no, 1 = yes) in the columns. `tab <-` stores it and `tab` prints it.",
]),
("round(prop.table(tab, margin = 1), 2)", [
 "`prop.table(tab, margin = 1)` turns counts into proportions **within each row** (`margin = 1` means rows), so each row adds to 1. That gives P(sought help | condition). `round(..., 2)` keeps 2 decimals.",
]),
("sens <- 0.90; fpr <- 0.10; base <- 0.05", [
 "- Line 1 stores three numbers: the test catches 90% of true cases, wrongly flags 10% of others, and 5% of students truly have the condition.",
 "- Line 2 is Bayes' rule from the formula above, typed with those names.",
]),
("base <- 0.30", [
 "Only the base rate changes; the same formula is run again to show how much it matters.",
]),
("probs <- dbinom(k, size = 10, prob = 0.32)", [
 "- `k <- 0:10` lists every possible count, from 0 to 10.",
 "- `dbinom(k, size = 10, prob = 0.32)` gives the probability of exactly k \"successes\" in 10 tries when each has a 0.32 chance.",
 "- The plot draws one bar per count. `factor(k)` treats each count as a separate bar label.",
]),
("1 - pbinom(5, size = 10, prob = 0.32)", [
 "- `pbinom(5, ...)` is the probability of **5 or fewer**; 1 minus that gives 6 or more.",
 "- `lower.tail = FALSE` asks directly for the upper tail (more than 5), giving the same answer.",
]),
("dpois(0:4, lambda = 1.5)", [
 "- `dpois(0:4, lambda = 1.5)` gives the chance of exactly 0, 1, 2, 3 or 4 events when the average (`lambda`) is 1.5.",
 "- `ppois(3, ...)` is the chance of 3 or fewer, so 1 minus it is the chance of 4 or more.",
]),
("x <- seq(-6, 10, length.out = 400)", [
 "- `seq(-6, 10, length.out = 400)` makes 400 evenly spaced x values.",
 "- `dnorm(x, mean, sd)` gives the height of a normal curve at each x.",
 "- Three small tables (one per curve, labelled in column `c`) are stacked with `rbind()`.",
 "- `colour = c` draws each curve in its own colour; `theme(legend.position = \"top\")` moves the key above the plot.",
]),
("totals <- replicate(10000, sum(sample(c(-1, 1), 12", [
 "- `sample(c(-1, 1), 12, replace = TRUE)` makes 12 random nudges of +1 or −1, and `sum()` adds them.",
 "- `replicate(10000, ...)` repeats that 10,000 times, giving 10,000 totals.",
 "- `geom_bar()` counts how often each total occurred.",
]),
("=pnorm(6, mean = 7.91, sd = 1.19)", [
 "`pnorm(x, mean, sd)` gives the area under the normal curve to the **left** of x: the share of students below 6 hours.",
]),
("qnorm(0.90, 7.91, 1.19)", [
 "- Area below 9 minus area below 7 gives the share between 7 and 9 hours. (You can leave out the names `mean =` and `sd =` if you keep the order.)",
 "- `qnorm()` goes the other way: given an area (0.90), it returns the value with that much below it, the 90th percentile.",
]),
("pnorm(1) - pnorm(-1)", [
 "With no mean or SD given, `pnorm()` uses the standard normal (mean 0, SD 1). Each line is the area within 1, 2 and 3 SDs of the mean.",
]),
("qqnorm(survey$sleep_hrs, main = \"Sleep hours\")", [
 "- `par(mfrow = c(1, 2))` puts two plots side by side.",
 "- `qqnorm()` draws a Q-Q plot, and `qqline()` adds the reference line. Points close to the line mean the data are close to normal.",
 "- The semicolon lets two commands share a line.",
]),
# worked
("mean(sample(c(0, 1), 10, replace = TRUE))", ["`sample(c(0, 1), 10, replace = TRUE)` makes 10 flips coded 0/1; their `mean()` is the share of 1s (heads). The second line does 10,000 flips."]),
("dbinom(3, size = 5, prob = 0.3)", ["`dbinom()` gives P(exactly 3); `1 - pbinom(1, ...)` gives P(at least 2) as 1 − P(1 or fewer)."]),
("dpois(c(0, 2), lambda = 2)", ["`dpois()` gives P(exactly 0) and P(exactly 2); `1 - ppois(2, ...)` gives P(3 or more)."]),
("pnorm(9, mean = 7.5, sd = 1) - pnorm(6", ["Area below 9 minus area below 6 is the area between them."]),
("shapiro.test(sl8)$p.value", ["`qqnorm()` and `qqline()` draw the Q-Q plot; `shapiro.test()` runs a normality test, and `$p.value` pulls out just its p-value."]),
("qnorm(0.90, mean = 7.5, sd = 1)", ["`pnorm(1.5)` is the area below z = 1.5; `qnorm(0.90, ...)` returns the sleep value with 90% below it."]),
]
