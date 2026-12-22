E = [
("m <- tapply(survey$stigma_post, survey$condition, mean, na.rm = TRUE)", [
 "- `tapply(x, group, mean, na.rm = TRUE)` averages `x` separately for each group, so `m` holds two means: control and CRMHL. The next line does the same for SDs (`s`).",
 "- `n` counts students with a score in each group: `!is.na()` is TRUE for answered, and `sum` counts the TRUEs.",
 "- `m[\"CRMHL\"]` picks one group's value by name. `diff` is the difference in means (the signal).",
 "- `se` is the standard error of that difference, √(s₁²/n₁ + s₂²/n₂) (the noise).",
 "- The last line prints the difference, the SE and t = signal ÷ noise. `unname()` drops the leftover \"CRMHL\" labels so the output is tidy.",
]),
("shuffled <- replicate(5000, diff(tapply(d$stigma_post, sample(d$condition), mean)))", [
 "- `d` keeps only students with a post-test score.",
 "- `obs` is the real difference: `tapply()` gives each group's mean and `diff()` subtracts them.",
 "- `sample(d$condition)` shuffles the group labels at random. Recomputing the difference with shuffled labels, 5,000 times (`replicate`), shows what chance alone produces.",
 "- The histogram shows the shuffled differences, with the real one as an orange line.",
 "- The last line is the p-value: the share of shuffles at least as far from 0 as the real difference (`abs()` ignores the sign).",
]),
("t.test(stigma_post ~ condition, data = survey)", [
 "`t.test(outcome ~ group, data = ...)` compares the outcome between the two groups. Read `~` as \"by\": stigma by condition. The output shows t, the degrees of freedom, the p-value, a 95% CI for the difference and each group's mean.",
]),
("p_null <- replicate(5000, t.test(rnorm(30), rnorm(30))$p.value)", [
 "- `rnorm(30)` makes 30 random values with mean 0. Two such groups truly don't differ, so H₀ is true.",
 "- Each repetition runs a t-test and keeps only `$p.value`; `replicate(5000, ...)` does 5,000 fake studies.",
 "- `fill = p < 0.05` colours the bars below 0.05 differently.",
 "- `mean(p_null < 0.05)` is the share of false alarms, close to 5%.",
]),
("t.test(survey$sleep_hrs, mu = 8)$p.value", [
 "- `mu = 8` tests whether the mean differs from 8.",
 "- `alternative = \"less\"` makes it a one-tailed test: is the mean **less** than 8?",
]),
("power.t.test(delta = 0.3, sd = 1, power = 0.80, sig.level = 0.05)", [
 "Give `power.t.test()` everything except one quantity and it solves for the missing one. Here n is missing: `delta` is the difference you hope to detect, `sd` the spread, `power` the chance of detecting it and `sig.level` the α.",
]),
("power.t.test(n = 50, delta = 0.3, sd = 1, sig.level = 0.05)$power", [
 "Now n is given and power is missing, so R calculates power; `$power` prints just that number.",
]),
("grid <- expand.grid(d = seq(0, 1, by = 0.02), n = c(20, 50, 200))", [
 "- `expand.grid()` makes every combination of effect size (0 to 1 in steps of 0.02) and sample size (20, 50, 200).",
 "- `mapply()` runs `power.t.test()` on each row's pair of `d` and `n` and stores the power.",
 "- The plot draws one power curve per sample size, with a dashed line at 80%.",
]),
("data.frame(tests = k, chance_of_a_false_alarm", [
 "`1 - 0.95^k` is the chance of at least one false alarm in k tests; `data.frame()` lays the results out as a table.",
]),
("round(p.adjust(p, method = \"bonferroni\"), 3)", [
 "`p.adjust()` corrects p-values for running several tests. `method` picks the correction: Bonferroni, Holm or Benjamini–Hochberg (`\"BH\"`). Compare each adjusted p with 0.05.",
]),
("s_pooled <- sqrt(((n[1] - 1) * s[1]^2", [
 "- The pooled SD formula, using the counts `n` and SDs `s` from earlier. `n[1]` and `s[1]` are the first group's values, `n[2]` and `s[2]` the second's.",
 "- `diff / s_pooled` is Cohen's d: the difference in SD units.",
]),
# worked
("binom.test(9, 10, p = 0.5)$p.value", ["`binom.test(9, 10, p = 0.5)` asks how surprising 9 out of 10 is if the true chance is 0.5; `$p.value` shows just the p-value."]),
("sh <- replicate(10000, { g <- sample(grp)", ["Each repetition shuffles the labels (`sample(grp)`) and recomputes mean A − mean B. The last line is the share at least as extreme as 1.8."]),
("t.test(c(7, 8, 6, 9, 8), c(5, 6, 5, 7, 6), var.equal = TRUE)", ["Two vectors give a two-group t-test; `var.equal = TRUE` uses the classic pooled-variance version, matching the hand calculation."]),
("2 * pt(-1.80, df = 30)", ["`pt(-1.80, df = 30)` is the area below t = −1.80 (one tail); doubling it gives the two-tailed p."]),
("power.t.test(delta = 0.5, sd = 1, power = 0.80)$n", ["Leave out `n` and R solves for it; round up to whole students."]),
]
