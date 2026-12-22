E = [
("z <- (p_hat - 0.25) / se\n", []),
]
E = []
E += [
("se <- sqrt(0.25 * 0.75 / 564)", [
 "- `p_hat` is the sample proportion.",
 "- `se` is the standard error **if H₀ is true** (p = 0.25), so it uses 0.25 rather than `p_hat`.",
 "- `z` is the formula above.",
 "- `2 * pnorm(-abs(z))` is the two-tailed p-value: the area beyond −|z|, doubled to count both tails.",
]),
("prop.test(179, 564, p = 0.25, correct = FALSE)$p.value", [
 "- `prop.test(successes, total, p = 0.25)` runs the same z-test; `correct = FALSE` turns off a small-sample adjustment so it matches the hand calculation.",
 "- `binom.test()` gives the exact version. Both lines print just the p-value (`$p.value`).",
]),
("p1 <- 110 / 283; p2 <- 69 / 281; pool <- 179 / 564", [
 "- Line 1 stores each group's proportion and the pooled proportion (both groups together).",
 "- Line 2 is the two-proportion z formula above.",
 "- Line 4 gives the same test with `prop.test()`: the first vector holds each group's successes and the second each group's totals.",
]),
("observed <- table(factor(survey$home_language", [
 "- `factor(..., levels = ...)` fixes the order of the five languages, and `table()` counts them.",
 "- `district` stores the expected shares, and `expected` turns them into expected counts out of 600.",
 "- `rbind()` stacks the observed and expected counts as two rows for easy comparison.",
]),
("=chisq.test(observed, p = district)", [
 "`chisq.test(counts, p = shares)` runs the goodness-of-fit test: do the counts match these expected shares?",
]),
("chi <- chisq.test(tab, correct = FALSE)", [
 "- `chisq.test(tab)` tests whether the table's rows and columns are independent. The result is saved as `chi`.",
 "- `chi$expected` holds the expected counts, rounded to 1 decimal here.",
 "- Typing `chi` prints χ², df and the p-value.",
]),
("=round(chi$stdres, 2)", [
 "`chi$stdres` holds the standardized residual for each cell. Values beyond about ±2 mark cells that differ most from independence.",
]),
("sqrt(chi$statistic / (sum(tab) * (min(dim(tab)) - 1)))", [
 "Cramér's V: `chi$statistic` is χ², `sum(tab)` is N, and `min(dim(tab))` is the smaller of the number of rows and columns.",
]),
("ci <- t(mapply(function(x, n) prop.test(x, n, correct = FALSE)$conf.int", [
 "- `r` is a small table of counts per condition.",
 "- `mapply()` runs `prop.test()` on each condition's count and total and keeps the CI; `t()` turns the result so each row is one condition.",
 "- The third line adds the proportion and the CI's ends as columns.",
 "- `geom_col()` draws the bars and `geom_errorbar(aes(ymin, ymax))` the CI whiskers. Everything is × 100 to show percentages.",
]),
("small <- matrix(c(3, 9, 8, 2), nrow = 2", [
 "- `matrix(c(...), nrow = 2)` builds a 2 × 2 table, filling **down the columns** first. `dimnames` labels the rows and columns.",
 "- `fisher.test()` runs Fisher's exact test, which is accurate even with small counts.",
]),
("before_after <- matrix(", [
 "The same student is in both \"before\" and \"after\", so `mcnemar.test()` is used. It looks only at students who changed their answer.",
]),
# worked
("prop.test(36, 100, p = 0.25, correct = FALSE)$p.value", ["`prop.test()` checks the hand calculation."]),
("prop.test(c(45, 30), c(100, 100), correct = FALSE)$p.value", ["Successes in each group, then each group's total."]),
("chisq.test(c(30, 20, 10), p = c(0.5, 0.3, 0.2))", ["Observed counts, then expected shares."]),
("tab11 <- matrix(c(30, 20, 10, 40), nrow = 2, dimnames = list(c(\"CRMHL\", \"control\"), c(\"yes\", \"no\")))\nchisq.test", []),
]
E = [e for e in E if e[1]]
E += [
("=chisq.test(tab11, correct = FALSE)", ["`matrix()` fills down the columns: yes = 30 and 20, no = 10 and 40. `dimnames` adds the labels."]),
("round(chisq.test(tab11, correct = FALSE)$stdres, 2)", ["`$stdres` pulls the standardized residuals from the test."]),
("fisher.test(matrix(c(4, 1, 1, 4), nrow = 2))$p.value", ["Build the 2 × 2 table inline and run Fisher's exact test."]),
]
