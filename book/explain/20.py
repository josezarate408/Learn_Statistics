E = [
("length(unique(survey$school_id))", [
 "- `unique()` lists each school once, and `length()` counts them.",
 "- `table(table(...))`: the inner `table()` counts students per school; the outer one counts how many schools have each size.",
 "- `table(school_id, condition)[1:4, ]` shows which condition the first 4 schools were in.",
]),
("sm <- aggregate(stigma_post ~ school_id + condition", [
 "- `sm` holds each school's mean stigma (used later).",
 "- `reorder(school_id, stigma_post, mean)` sorts schools along the x-axis by their mean.",
 "- `stat_summary(fun.data = mean_cl_normal, geom = \"pointrange\")` draws each school's mean with a 95% CI.",
 "- `element_text(angle = 90)` turns the school labels sideways so they fit.",
]),
("m <- lmer(stigma_post ~ condition + (1 | school_id), data = survey)", [
 "- `lmer()` (from the lme4 package, loaded at the start of the chapter) fits a multilevel model. `(1 | school_id)` gives each school its own intercept (starting level), which is the random intercept.",
 "- `VarCorr(m)` holds the variance pieces. `as.data.frame()` makes them a table, and the next line shows the group, variance (`vcov`) and SD.",
 "- `icc` is the school variance ÷ total variance; `; icc` prints it on the same line.",
]),
("deff <- 1 + (30 - 1) * icc", [
 "The design-effect formula with 30 students per school; dividing 600 by it gives the effective sample size.",
]),
("ols <- lm(stigma_post ~ condition, data = survey)", [
 "- `ols` is an ordinary regression that ignores schools.",
 "- `summary(...)$coefficients[\"conditionCRMHL\", 1:2]` picks the program effect and its SE from each model, and `rbind()` stacks them for comparison.",
]),
("t_val <- summary(m)$coefficients[\"conditionCRMHL\", \"t value\"]", [
 "Pull out the program's t value, then compute a two-tailed p-value with 18 df (20 schools − 2), because schools are what was randomized.",
]),
("=t.test(stigma_post ~ condition, data = sm)", [
 "A t-test on the 20 **school means** (`sm`): one value per school, which is the simplest honest analysis.",
]),
("re <- ranef(m)$school_id; fe <- fixef(m)", [
 "- `ranef()` gives each school's random effect (how far it sits from its condition's average); `fixef()` gives the overall intercept and program effect.",
 "- `match()` lines up schools between the two tables, so each school gets its condition and raw mean.",
 "- `pooled` is the model's estimate for each school: intercept + program effect (for CRMHL schools) + that school's random effect.",
 "- The plot draws each school's raw mean (open circle) and model estimate (filled), joined by a segment, with dashed lines at the two condition averages.",
]),
# worked
("2 * pt(-4.6, df = 18)", ["The two-tailed p-value for t = −4.6 with 18 df."]),
]
