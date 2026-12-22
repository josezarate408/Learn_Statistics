E = [
("with(survey, round(tapply(help_intent, list(condition, fg), mean, na.rm = TRUE), 2))", [
 "- `with(survey, ...)` lets you write column names without `survey$`.",
 "- `tapply(help_intent, list(condition, fg), mean)` averages willingness for every condition × family-background combination, giving a 2 × 2 table of means.",
 "- `aov(help_intent ~ condition * fg)`: the `*` means both main effects **and** their interaction (`condition:fg` in the output).",
]),
("stat_summary(fun = mean, geom = \"line\", linewidth = 1.2, position = position_dodge(0.1))", [
 "- `colour = fg, group = fg` draws one line per family-background group.",
 "- The first `stat_summary()` joins the group means with lines; the second draws each mean with its 95% CI (`pointrange`).",
 "- `position_dodge(0.1)` nudges the two groups slightly apart so they don't overlap.",
]),
("ss <- tab[[\"Sum Sq\"]]; within <- ss[length(ss)]", [
 "- `tab` is the ANOVA table and `ss` its sums of squares. The last one (`ss[length(ss)]`) is the within-groups (residual) SS.",
 "- `ss[-length(ss)]` means \"all but the last\": the effects. Each is divided by itself plus the within SS, which gives partial η².",
]),
("car::Anova(lm(help_intent ~ condition * fg, data = survey), type = 2)", [
 "- Line 1 lists the factors in the opposite order. With unequal group sizes, `summary(aov())` (Type I) gives different sums of squares when the order changes.",
 "- `car::Anova(..., type = 2)` from the car package gives Type II tests, which don't depend on the order.",
]),
("emm <- emmeans(lm(help_intent ~ condition * fg, data = survey), ~ condition | fg)", [
 "- `library(emmeans)` switches on the emmeans package (estimated marginal means).",
 "- `~ condition | fg` asks for the condition means **separately within each** family-background group (read `|` as \"within\").",
 "- `pairs(emm)` compares CRMHL with control inside each group: the simple effects.",
]),
("wide <- merge(survey[, c(\"student_id\"", [
 "- `read.csv()` loads the follow-up file.",
 "- `merge(..., by = \"student_id\")` joins the two files, matching students by ID.",
 "- `na.omit()` drops students missing any measurement.",
 "- `tidyr::pivot_longer()` stacks the three stigma columns into one, with a `time` column saying which measurement it was.",
 "- `factor(..., labels = ...)` renames the times to Before, After and 6 months, in order.",
 "- The last line shows how many students remain and the first 6 rows of the long table.",
]),
("ggplot(long, aes(time, stigma, colour = condition, group = condition))", [
 "One line per condition joining the mean at each time (`stat_summary(fun = mean, geom = \"line\")`), plus each mean with its 95% CI (`pointrange`).",
]),
("rm_fit <- afex::aov_ez(", [
 "`afex::aov_ez()` runs a mixed ANOVA. You name the ID column, the outcome (`dv`), the within-subjects factor (`time`, measured on everyone) and the between-subjects factor (`condition`). It applies the sphericity correction automatically.",
]),
("emm_t <- emmeans(rm_fit, ~ time | condition)", [
 "`emmeans(..., ~ time | condition)` gets the mean at each time within each condition; `pairs(..., adjust = \"holm\")` compares every pair of times, with Holm's correction for multiple tests.",
]),
("cr <- subset(wide, condition == \"CRMHL\")", [
 "- `subset()` keeps CRMHL students.",
 "- `friedman.test()` needs a matrix with one row per student and one column per time, so `as.matrix()` converts the three columns.",
]),
# worked
("cm <- data.frame(tut = rep(c(\"No tutoring\", \"Tutoring\"), 2)", ["One line per starting group (`group = start`) joining its two means."]),
("summary(aov(score ~ tut * start, data = tut15))", ["`rep(..., each = 2, times = 2)` builds the design. `tut * start` fits both main effects and the interaction."]),
("emmeans::emmeans(lm(score ~ tut * start, data = tut15), pairwise ~ tut | start)$contrasts", ["`pairwise ~ tut | start` compares tutoring yes vs no within each starting level; `$contrasts` shows just those comparisons."]),
("stress_long <- tidyr::pivot_longer(stress, c(wk1, wk2, wk3), names_to = \"week\", values_to = \"stress\")\nhead", []),
]
E = [e for e in E if e[1]]
E += [
("=nrow(stress_long)", ["`pivot_longer()` stacks the three week columns: 4 students × 3 weeks = 12 rows."]),
("summary(aov(stress ~ week + Error(factor(id) / week), data = stress_long))", ["`Error(factor(id) / week)` tells `aov()` that each student was measured every week, so it separates student-to-student differences from the week effect."]),
("p_raw <- c(w1_w2 = t.test(", ["Each `t.test(..., paired = TRUE)$p.value` compares two weeks for the same students; `c(name = value)` labels the p-values."]),
("friedman.test(as.matrix(data.frame(wk1", ["Build the student × week table and pass it to `friedman.test()` as a matrix."]),
]
