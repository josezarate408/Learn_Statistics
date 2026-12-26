"""Step-by-step workflows: variables -> assumption checks (per variable) -> run -> what next -> write-up.
Generates newpages/wf-<cid>.md. Chapter numbers in text use the OLD numbering (renum() maps them)."""
import os, re

# Each workflow: title, when, vars [(name, role)], checks [(what, how_code, passes, fails)], run (code), next [..], report
W = {}

W['05'] = [dict(
 title="Pearson's correlation",
 when="Two **numeric** variables measured on the same students, and you want the strength and direction of their straight-line relationship.",
 vars=[("stigma_post", "first numeric variable (1 to 5)"), ("help_intent", "second numeric variable (1 to 7)")],
 checks=[
  ("**Both variables are numeric** (`stigma_post` and `help_intent`).", "str(survey[, c(\"stigma_post\", \"help_intent\")])", "both show `num` or `int`.", "a category (like `condition`) needs a different tool: a t-test (Chapter 12) or chi-square (Chapter 20)."),
  ("**The relationship is a straight line, not a curve** (the two variables together).", "plot(survey$stigma_post, survey$help_intent)", "the cloud of points slopes up or down roughly in a straight line, or shows no pattern.", "a clear curve (like a U-shape) means r will miss it. Describe the curve, or use Spearman's rho if it only rises (or falls) steadily."),
  ("**No extreme outliers** in either variable.", "boxplot(survey$stigma_post); boxplot(survey$help_intent)", "no points far beyond the whiskers, and the scatterplot has no lone point pulling the pattern.", "check it's not a typo (Chapter 0.4). If it's real, report r with and without it, or use Spearman's rho, which uses ranks."),
  ("**Each variable is roughly normal**, mainly for the p-value and confidence interval.", "hist(survey$stigma_post); hist(survey$help_intent)", "roughly hill-shaped. With 564 students, mild skew is fine.", "with a small sample and strong skew, use Spearman's rho: `cor.test(x, y, method = \"spearman\")`."),
  ("**Each student counted once** (independence).", "Check the design, not the data: one row per student?", "yes, one row per student.", "repeated rows per person need a multilevel model (Chapter 27)."),
 ],
 run='cor.test(survey$stigma_post, survey$help_intent)',
 next=["Read **r** (direction and strength), its **95% confidence interval** and the **p-value**.",
       "Square r to get **r²**: the share of the spread in one variable that goes with the other.",
       "Worried a third variable explains the link? Go to partial correlation (Chapter 7).",
       "Want to predict one from the other? Go to regression (Chapter 6)."],
 report="Stigma and willingness to seek help were negatively correlated, *r*(df) = −.xx, 95% CI [−.xx, −.xx], *p* < .001.")]

W['06'] = [dict(
 title="Linear regression",
 when="A **numeric outcome** and one or more **predictors** (numeric or categories), and you want to predict the outcome or see each predictor's effect while holding the others steady.",
 vars=[("help_intent", "outcome (1 to 7)"), ("stigma_post", "numeric predictor"), ("family_support", "numeric predictor"), ("condition", "category predictor (control or CRMHL)")],
 checks=[
  ("**Look at each variable first**: types, missing values, and a scatterplot of each numeric predictor against the outcome.", "str(survey[, c(\"help_intent\", \"stigma_post\", \"family_support\", \"condition\")])\nplot(survey$stigma_post, survey$help_intent)\nplot(survey$family_support, survey$help_intent)", "the outcome is numeric, categories are factors, and each scatterplot shows a rough straight-line pattern (or none), with no wild points.", "fix typos and coding first (Chapter 0.4). A clear curve means you'll need a curve term in the model."),
  ("**Linearity: each numeric predictor relates to the outcome in a straight line** (`stigma_post`, `family_support` vs `help_intent`).", "fit <- lm(help_intent ~ stigma_post + family_support + condition, data = survey)\nplot(fit, which = 1)   # residuals vs fitted", "the red line in the residuals-vs-fitted plot stays roughly flat around 0.", "add a curve term (for example `I(stigma_post^2)`) or transform the predictor."),
  ("**Equal spread of the residuals** (homoscedasticity) across the predicted values.", "plot(fit, which = 3)   # scale-location", "the points form an even band, with no funnel shape.", "use robust standard errors: `lmtest::coeftest(fit, vcov = sandwich::vcovHC(fit, type = \"HC3\"))`."),
  ("**Residuals roughly normal** (this is about the misses, not the raw variables).", "plot(fit, which = 2)   # Q-Q plot", "the points hug the diagonal line. With a large sample, small wiggles at the ends are fine.", "with a small sample and a strong bend, use bootstrapped confidence intervals (Chapter 26)."),
  ("**No single student steering the line** (influential points).", "plot(fit, which = 5)   # residuals vs leverage, with Cook's distance", "no point beyond the dashed Cook's distance lines (roughly, Cook's D below 1).", "check for typos, then report the model with and without that student."),
  ("**Predictors not too similar to each other** (multicollinearity), when you have two or more.", "car::vif(fit)", "every VIF below about 5.", "drop or combine predictors that measure nearly the same thing."),
  ("**Independent students.**", "Check the design: are students clustered in schools?", "no clustering, or the clustering is small.", "students in 20 schools are clustered, so check with a multilevel model (Chapter 27)."),
 ],
 run='fit <- lm(help_intent ~ stigma_post + family_support + condition, data = survey)\nsummary(fit)\nconfint(fit)',
 next=["Read each **b** (the `Estimate` column): how much the outcome changes for a 1-point step in that predictor, holding the others steady.",
       "Check each predictor's **p-value** and **confidence interval**.",
       "Read **R²** (and adjusted R²): how much of the outcome's spread the model explains.",
       "The outcome is yes/no instead of a number? Use logistic regression (Chapter 23)."],
 report="Stigma predicted lower willingness to seek help, *b* = −x.xx, 95% CI [−x.xx, −x.xx], *p* < .001, holding family support and condition constant; the model explained xx% of the variance, *R*² = .xx.")]

W['07'] = [dict(
 title="Partial correlation",
 when="Two **numeric** variables, and you suspect a **third numeric variable** explains some of their link.",
 vars=[("family_support", "first variable"), ("help_intent", "second variable"), ("stigma_post", "control variable (the one removed)")],
 checks=[
  ("**All three variables are numeric.**", "str(survey[, c(\"family_support\", \"help_intent\", \"stigma_post\")])", "all `num` or `int`.", "a category as the control variable? Use regression with it as a predictor (Chapter 6)."),
  ("**Each pair has a straight-line relationship** (all three pairs).", "pairs(survey[, c(\"family_support\", \"help_intent\", \"stigma_post\")])", "no clear curves in any of the three scatterplots.", "a curve breaks the method; describe it or transform the variable."),
  ("**No extreme outliers** in any of the three.", "boxplot(survey[, c(\"family_support\", \"help_intent\", \"stigma_post\")])", "nothing far beyond the whiskers.", "check for typos; report results with and without the outlier."),
  ("**Same students for all three** (complete cases).", "pd <- na.omit(survey[, c(\"family_support\", \"help_intent\", \"stigma_post\")])\nnrow(pd)", "you know how many students have all three.", "a big drop in students is worth reporting (Chapter 28 covers missing data)."),
 ],
 run='pd <- na.omit(survey[, c("family_support", "help_intent", "stigma_post")])\ncor.test(pd$family_support, pd$help_intent)        # before\nppcor::pcor.test(pd$family_support, pd$help_intent, pd$stigma_post)   # after removing stigma',
 next=["Compare the **ordinary r** with the **partial r**. A big drop means the control variable explained much of the link.",
       "A link that stays about the same means it doesn't run through the control variable.",
       "Need several control variables or a category? Use multiple regression (Chapter 6)."],
 report="Family support and willingness to seek help were correlated, *r* = .xx, and remained so after controlling for stigma, partial *r* = .xx, *p* < .001.")]

W['11'] = [dict(
 title="One-sample t-test",
 when="One group, one **numeric** variable, and a **fixed number** to compare its average with (a benchmark).",
 vars=[("sleep_hrs", "numeric variable (hours)"), ("9", "the benchmark (recommended hours)")],
 checks=[
  ("**The variable is numeric** (`sleep_hrs`).", "str(survey$sleep_hrs)", "`num`.", "a yes/no variable needs the one-proportion test (next workflow)."),
  ("**Roughly normal, or a large sample** (`sleep_hrs`).", "hist(survey$sleep_hrs)\nqqnorm(survey$sleep_hrs); qqline(survey$sleep_hrs)", "a rough hill shape and points near the line. With 30+ students, mild skew is fine (the central limit theorem, Chapter 9).", "small sample and strongly skewed? Use the Wilcoxon signed-rank test: `wilcox.test(survey$sleep_hrs, mu = 9)` (Chapter 19)."),
  ("**No extreme outliers.**", "boxplot(survey$sleep_hrs)", "no wild values (like 24 hours).", "check for typos first (Chapter 0.4)."),
  ("**Independent students.**", "Check the design.", "each student measured once.", "clustered data need a multilevel model (Chapter 27)."),
 ],
 run='t.test(survey$sleep_hrs, mu = 9)',
 next=["Read the **mean**, the **t-test value**, **df** and the **p-value**.",
       "Read the **95% confidence interval**: does it include the benchmark (9)?",
       "Add an effect size: `effectsize::cohens_d(survey$sleep_hrs, mu = 9)`."],
 report="Students slept less than the recommended 9 hours (*M* = x.xx, *SD* = x.xx), *t*(df) = −x.xx, *p* < .001, 95% CI [x.xx, x.xx].")
, dict(
 title="One-proportion z-test",
 when="One group, one **yes/no** variable, and a **benchmark percentage** to compare with.",
 vars=[("sought_help", "yes/no variable (0 = no, 1 = yes)"), ("0.25", "the benchmark share (25%)")],
 checks=[
  ("**The variable is yes/no** (`sought_help`).", "table(survey$sought_help)", "two values only.", "a numeric variable needs the one-sample t-test."),
  ("**Enough yeses and nos expected**: *n* × *p*~0~ and *n* × (1 − *p*~0~) both at least 10.", "n <- sum(!is.na(survey$sought_help))\nc(n * 0.25, n * 0.75)", "both numbers are 10 or more.", "use the exact binomial test: `binom.test(x, n, p = 0.25)`."),
  ("**Independent students.**", "Check the design.", "each student counted once.", "clustered data need a multilevel logistic model."),
 ],
 run='x <- sum(survey$sought_help == 1, na.rm = TRUE); n <- sum(!is.na(survey$sought_help))\nprop.test(x, n, p = 0.25, correct = FALSE)',
 next=["Read the **sample percentage**, the **p-value** and the **95% confidence interval** for the percentage.",
       "Does the interval include the benchmark (25%)?"],
 report="xx% of students had sought help, higher than the 25% benchmark, χ²(1) = xx.xx, *p* < .001, 95% CI [xx%, xx%].")]

W['12'] = [dict(
 title="Independent t-test",
 when="A **numeric** outcome compared between **two separate groups** of different students.",
 vars=[("help_intent", "numeric outcome (1 to 7)"), ("condition", "grouping variable: control or CRMHL (different students)")],
 checks=[
  ("**The outcome is numeric and the groups are separate people** (`help_intent` by `condition`).", "table(survey$condition)", "two groups, and no student appears in both.", "the same students twice? Use the paired t-test (next workflow)."),
  ("**Roughly normal within each group, or large groups** (`help_intent` in each condition).", "car::qqPlot(help_intent ~ condition, data = survey)", "points mostly near the line in both groups. With 30+ per group, mild skew is fine.", "small groups and strong skew? Use the Mann–Whitney test: `wilcox.test(help_intent ~ condition, data = survey)` (Chapter 19)."),
  ("**Similar spread in the two groups** (equal variances).", "tapply(survey$help_intent, survey$condition, sd, na.rm = TRUE)\ncar::leveneTest(help_intent ~ condition, data = survey)", "the SDs are within about 2× of each other. (Either way, R's default **Welch** t-test already allows unequal spreads.)", "nothing to change: keep Welch's test, the default. Only use `var.equal = TRUE` if you have a strong reason."),
  ("**No extreme outliers** in either group.", "boxplot(help_intent ~ condition, data = survey)", "no wild points beyond the whiskers.", "check for typos; report with and without them, or use Mann–Whitney."),
  ("**Independent students.**", "Check the design.", "each student in one group, measured once.", "students clustered in schools: check with a multilevel model (Chapter 27)."),
 ],
 run='t.test(help_intent ~ condition, data = survey)   # Welch by default',
 next=["Read each **group mean**, the **t-test value**, **df**, the **p-value** and the **95% CI** for the difference.",
       "Add an effect size: `effectsize::cohens_d(help_intent ~ condition, data = survey)`.",
       "Three or more groups? Use one-way ANOVA (Chapter 13)."],
 report="CRMHL students were more willing to seek help (*M* = x.xx, *SD* = x.xx) than control students (*M* = x.xx, *SD* = x.xx), Welch's *t*(df) = x.xx, *p* < .001, *d* = 0.xx.")
, dict(
 title="Paired t-test",
 when="A **numeric** variable measured **twice on the same students** (before and after).",
 vars=[("mhl_pre", "knowledge before (0 to 20)"), ("mhl_post", "knowledge after, same students")],
 checks=[
  ("**The two scores belong to the same students** (`mhl_pre`, `mhl_post`).", "both <- survey[!is.na(survey$mhl_post), ]\nnrow(both)", "one row per student, with both scores.", "different students in each column? Use the independent t-test."),
  ("**The differences are roughly normal, or there are many pairs** (check `mhl_post − mhl_pre`, not each column).", "d <- both$mhl_post - both$mhl_pre\nhist(d); qqnorm(d); qqline(d)", "the changes form a rough hill. With 30+ pairs, mild skew is fine.", "few pairs and strong skew? Use the Wilcoxon signed-rank test: `wilcox.test(both$mhl_post, both$mhl_pre, paired = TRUE)`."),
  ("**No extreme changes** (outliers in the differences).", "boxplot(d)", "no wild changes (like +20).", "check for data-entry errors; report with and without them."),
 ],
 run='both <- survey[!is.na(survey$mhl_post), ]\nt.test(both$mhl_post, both$mhl_pre, paired = TRUE)',
 next=["Read the **mean change**, the **t-test value**, **df**, the **p-value** and the **95% CI** for the change.",
       "Add an effect size for the change: `effectsize::cohens_d(both$mhl_post, both$mhl_pre, paired = TRUE)`.",
       "Three or more time points? Use repeated-measures ANOVA (Chapter 17)."],
 report="Knowledge rose from before (*M* = x.xx) to after the program (*M* = x.xx), *t*(df) = x.xx, *p* < .001, mean change = x.xx, 95% CI [x.xx, x.xx].")
, dict(
 title="Two-proportion z-test",
 when="A **yes/no** outcome compared between **two separate groups**.",
 vars=[("sought_help", "yes/no outcome"), ("condition", "two separate groups")],
 checks=[
  ("**The outcome is yes/no and the groups are separate students.**", "table(survey$condition, survey$sought_help)", "a 2 × 2 table of counts.", "more than two groups or answers? Use chi-square (Chapter 20)."),
  ("**Enough yeses and nos in each group**: at least about 5 to 10 in every cell.", "table(survey$condition, survey$sought_help)", "every cell has 10 or more.", "small counts? Use Fisher's exact test: `fisher.test(table(...))`."),
  ("**Independent students.**", "Check the design.", "each student counted once.", "clustered data need a multilevel logistic model."),
 ],
 run='tab <- table(survey$condition, survey$sought_help)\nprop.test(tab[, "1"], rowSums(tab), correct = FALSE)',
 next=["Read each group's **percentage**, the **p-value** and the **95% CI** for the difference in percentages.",
       "Want to adjust for other variables? Use logistic regression (Chapter 23)."],
 report="More CRMHL students sought help (xx%) than control students (xx%), χ²(1) = xx.xx, *p* < .001, difference = xx percentage points, 95% CI [xx, xx].")]

W['20'] = [dict(
 title="Chi-square test of independence",
 when="Two **categorical** variables, and you want to know whether they're related.",
 vars=[("condition", "first category (control or CRMHL)"), ("sought_help", "second category (no or yes)")],
 checks=[
  ("**Both variables are categories, and you have counts** (not percentages).", "tab <- table(survey$condition, survey$sought_help)\ntab", "a table of whole-number counts.", "a numeric outcome needs a t-test or ANOVA."),
  ("**Each student appears in exactly one cell** (independence).", "Check the design.", "every student is counted once.", "the same students measured twice? Use McNemar's test: `mcnemar.test()`."),
  ("**Expected counts large enough**: every expected count at least 5.", "chisq.test(tab)$expected", "all expected counts are 5 or more.", "for a 2 × 2 table use Fisher's exact test (`fisher.test(tab)`); for bigger tables, combine small categories."),
 ],
 run='chisq.test(tab, correct = FALSE)',
 next=["Read **χ²**, **df** and the **p-value**.",
       "Add an effect size: `effectsize::cramers_v(tab)`.",
       "Bigger than 2 × 2? Look at the standardized residuals, `chisq.test(tab)$stdres`, to see which cells drive the result (values beyond ±2)."],
 report="Condition and help-seeking were related, χ²(1, *N* = xxx) = xx.xx, *p* < .001, Cramér's *V* = .xx.")
, dict(
 title="Chi-square goodness-of-fit test",
 when="One **categorical** variable, and you want to know whether its counts match a set of expected shares.",
 vars=[("home_language", "one category with several answers"), ("expected shares", "the shares you compare with (for example, district figures)")],
 checks=[
  ("**One categorical variable with counts.**", "table(survey$home_language)", "a count for each answer.", "a numeric variable needs a one-sample t-test."),
  ("**Expected counts at least 5** in every category.", "n <- sum(!is.na(survey$home_language)); n * p_expected", "all 5 or more.", "combine small categories, or use an exact test."),
  ("**Each student counted once.**", "Check the design.", "yes.", "repeated answers per person break the test."),
 ],
 run='p_expected <- c(0.40, 0.08, 0.35, 0.07, 0.10)   # your expected shares, in the table\'s order; must add to 1\nchisq.test(table(survey$home_language), p = p_expected)',
 next=["Read **χ²**, **df** and the **p-value**.", "Look at `chisq.test(...)$stdres` to see which categories differ most from expected."],
 report="The language mix differed from the district figures, χ²(df, *N* = xxx) = xx.xx, *p* = .xxx.")]

W['13'] = [dict(
 title="One-way ANOVA",
 when="A **numeric** outcome compared across **three or more separate groups**.",
 vars=[("help_intent", "numeric outcome (1 to 7)"), ("group", "four separate groups (condition × first-generation status)")],
 checks=[
  ("**The outcome is numeric and the groups are separate students.**", "table(survey$group)", "three or more groups, each student in one.", "the same students in every condition? Use repeated-measures ANOVA (Chapter 17)."),
  ("**Roughly normal within each group, or large groups** (`help_intent` in each group).", "car::qqPlot(help_intent ~ group, data = survey)", "points near the line in each group. With 30+ per group, mild skew is fine.", "small groups and strong skew? Use the Kruskal–Wallis test: `kruskal.test(help_intent ~ group, data = survey)` (Chapter 19)."),
  ("**Similar spread in every group** (homogeneity of variance).", "tapply(survey$help_intent, survey$group, sd, na.rm = TRUE)\ncar::leveneTest(help_intent ~ group, data = survey)", "the largest SD is no more than about twice the smallest, and Levene's p > .05 (though with big samples, judge the SDs, not just p).", "use Welch's ANOVA: `oneway.test(help_intent ~ group, data = survey)`, and the Games–Howell post hoc test."),
  ("**No extreme outliers** in any group.", "boxplot(help_intent ~ group, data = survey)", "no wild points.", "check for typos; report with and without them."),
  ("**Independent students.**", "Check the design.", "each student in one group.", "clustered in schools: multilevel model (Chapter 27)."),
 ],
 run='fit <- aov(help_intent ~ group, data = survey)\nsummary(fit)',
 next=["Read **F**, both **df** and the **p-value**. A significant F says *some* groups differ, not which ones.",
       "If significant, run a **post hoc test** to find which pairs differ: `TukeyHSD(fit)`.",
       "Add an effect size: `effectsize::eta_squared(fit)`.",
       "Not significant? Report it and stop: no post hoc tests."],
 report="Willingness to seek help differed across the four groups, *F*(3, xxx) = xx.xx, *p* < .001, η² = .xx. Tukey tests showed …")]

W['14'] = [dict(
 title="ANCOVA",
 when="A **numeric** outcome compared across groups, **adjusting for a numeric covariate** (often a pre-test score).",
 vars=[("stigma_post", "numeric outcome"), ("condition", "groups"), ("stigma_pre", "numeric covariate (measured before the program)")],
 checks=[
  ("**The covariate was measured before the groups were treated** (`stigma_pre`).", "Check the design.", "yes: measured before the program.", "a covariate the program could change may remove part of the real effect; drop it or rethink the analysis."),
  ("**The covariate relates to the outcome in a straight line** (`stigma_pre` vs `stigma_post`).", "plot(survey$stigma_pre, survey$stigma_post)", "a roughly straight pattern.", "a curve? Add a squared term or transform the covariate."),
  ("**The covariate's slope is the same in every group** (homogeneity of regression slopes).", "car::Anova(lm(stigma_post ~ stigma_pre * condition, data = survey), type = 3)", "the `stigma_pre:condition` line is **not** significant.", "the slopes differ, so one adjustment doesn't fit all groups. Report the interaction instead (the program's effect depends on the starting score)."),
  ("**Residuals roughly normal, with similar spread across groups.**", "anc <- lm(stigma_post ~ stigma_pre + condition, data = survey)\nplot(anc, which = 1:2)\ncar::leveneTest(residuals(anc) ~ condition, data = anc$model)", "flat residual plot, points near the Q-Q line, Levene's test p > .05.", "use robust standard errors (as for regression), or a rank-based alternative."),
  ("**Independent students.**", "Check the design.", "each student counted once.", "schools: multilevel model (Chapter 27)."),
 ],
 run='anc <- lm(stigma_post ~ stigma_pre + condition, data = survey)\ncar::Anova(anc, type = 3)\nemmeans::emmeans(anc, ~ condition)   # adjusted means',
 next=["Read the **condition** line: **F**, **df** and **p**.",
       "Report the **adjusted means** from `emmeans()` (each group's mean if everyone had started equal).",
       "Add an effect size: `effectsize::eta_squared(car::Anova(anc, type = 3), partial = TRUE)`.",
       "More than two groups? Use `pairs(emmeans::emmeans(anc, ~ condition))` for post hoc comparisons."],
 report="Controlling for stigma before the program, condition affected stigma after it, *F*(1, xxx) = xx.xx, *p* < .001, η²~p~ = .xx; adjusted means were x.xx (CRMHL) and x.xx (control).")]

W['15'] = [dict(
 title="Two-way ANOVA",
 when="A **numeric** outcome and **two grouping variables** (factors), and you want each one's effect and whether they **interact**.",
 vars=[("help_intent", "numeric outcome"), ("condition", "factor 1 (control or CRMHL)"), ("fg", "factor 2 (continuing- or first-generation)")],
 checks=[
  ("**Both factors are categories, with separate students in every combination.**", "table(survey$condition, survey$fg)", "every cell has students (ideally 20 or more).", "an empty or tiny cell means you can't estimate the interaction; combine groups or drop the factor."),
  ("**Roughly normal residuals** (within each combination).", "fit <- lm(help_intent ~ condition * fg, data = survey)\nplot(fit, which = 2)", "points near the Q-Q line; with big cells, mild skew is fine.", "use robust methods, or a rank-based alternative."),
  ("**Similar spread in every combination** (homogeneity of variance).", "car::leveneTest(help_intent ~ condition * fg, data = survey)", "Levene's p > .05, or SDs within about 2× of each other.", "use robust (HC3) standard errors: `car::Anova(fit, type = 2, white.adjust = \"hc3\")`."),
  ("**Unequal cell sizes?** Decide the type of sums of squares.", "table(survey$condition, survey$fg)", "equal sizes: any type gives the same answer.", "unequal: use Type II (`car::Anova(fit, type = 2)`) when the interaction isn't significant, Type III when it is (Chapter 16)."),
  ("**Independent students.**", "Check the design.", "each student counted once.", "schools: multilevel model (Chapter 27)."),
 ],
 run='fit <- lm(help_intent ~ condition * fg, data = survey)\ncar::Anova(fit, type = 2)',
 next=["Read the **interaction** line first (`condition:fg`).",
       "**Significant interaction:** the effect of one factor depends on the other. Plot it and run simple effects: `emmeans::emmeans(fit, pairwise ~ condition | fg)`. Don't interpret the main effects on their own.",
       "**No interaction:** read the two **main effects**.",
       "Add effect sizes: `effectsize::eta_squared(car::Anova(fit, type = 2), partial = TRUE)`."],
 report="There was a main effect of condition, *F*(1, xxx) = xx.xx, *p* < .001, η²~p~ = .xx, but no condition × generation interaction, *F*(1, xxx) = x.xx, *p* = .xx.")]

W['16'] = [dict(
 title="Factorial ANOVA (three or more factors)",
 when="A **numeric** outcome and **three or more factors**, including their interactions.",
 vars=[("help_intent", "numeric outcome"), ("condition", "factor 1"), ("fg", "factor 2"), ("gender", "factor 3")],
 checks=[
  ("**Enough students in every combination of all the factors.**", "ftable(table(survey$condition, survey$fg, survey$gender))", "no empty cells, ideally 15 to 20+ students in each.", "combine small groups, or drop a factor: each factor multiplies the number of cells."),
  ("**Roughly normal residuals.**", "fit3 <- lm(help_intent ~ condition * fg * gender, data = survey)\nplot(fit3, which = 2)", "points near the Q-Q line.", "robust methods, or simplify the model."),
  ("**Similar spread in every cell.**", "car::leveneTest(help_intent ~ condition * fg * gender, data = survey)", "Levene's p > .05, or similar SDs.", "use HC3 robust standard errors in `car::Anova()`."),
  ("**Unequal cells: choose Type III sums of squares, with sum-to-zero contrasts.**", "options(contrasts = c(\"contr.sum\", \"contr.poly\"))", "set before fitting, then use `type = 3`.", "without this setting, Type III results can be wrong."),
 ],
 run='options(contrasts = c("contr.sum", "contr.poly"))\nfit3 <- lm(help_intent ~ condition * fg * gender, data = survey)\ncar::Anova(fit3, type = 3)',
 next=["Start with the **highest-order interaction** (the three-way line) and work down.",
       "**Significant three-way interaction:** look at the two-way interaction separately at each level of the third factor: `emmeans::emmeans(fit3, pairwise ~ condition | fg * gender)`.",
       "Then two-way interactions, then main effects, only where nothing above them is significant.",
       "Add partial eta squared for each effect."],
 report="The three-way interaction was not significant, *F*(x, xxx) = x.xx, *p* = .xx; …")]

W['17'] = [dict(
 title="Repeated-measures ANOVA",
 when="A **numeric** variable measured on the **same students three or more times** (or under three or more conditions).",
 vars=[("stigma", "numeric outcome, in long format (one row per student per time)"), ("time", "within-subjects factor: before, after, 6 months"), ("id", "student ID")],
 checks=[
  ("**Data in long format, with every student measured at every time.**", "head(l16); table(table(l16$id))", "each ID appears once per time point.", "students with missing times are dropped; a mixed-effects model (`lmer()`) can keep them."),
  ("**Roughly normal at each time point, or many students.**", "car::qqPlot(stigma ~ time, data = l16)", "points near the line at each time; with 30+ students, mild skew is fine.", "use the Friedman test: `friedman.test()` (Chapter 19)."),
  ("**Sphericity: the differences between every pair of times have similar spread.**", "rm <- afex::aov_ez(id = \"id\", dv = \"stigma\", data = l16, within = \"time\")\nsummary(rm)   # shows Mauchly's test", "Mauchly's test p > .05 (only matters with three or more time points).", "apply the **Greenhouse–Geisser correction** (afex reports it as `GG`), which shrinks the df. It's safest to report it anyway."),
  ("**No extreme outliers** at any time point.", "boxplot(stigma ~ time, data = l16)", "no wild points.", "check for typos; report with and without them."),
 ],
 run='rm <- afex::aov_ez(id = "id", dv = "stigma", data = l16, within = "time")\nrm   # Greenhouse–Geisser corrected by default',
 next=["Read **F**, the corrected **df** and the **p-value**.",
       "If significant, find which times differ: `pairs(emmeans::emmeans(rm, ~ time), adjust = \"holm\")`.",
       "Report the effect size afex gives (generalized eta squared, `ges`)."],
 report="Stigma changed over time, *F*(x.xx, xxx.xx) = xx.xx, *p* < .001, η²~G~ = .xx (Greenhouse–Geisser corrected). Holm-adjusted comparisons showed …")]

W['18'] = [dict(
 title="Mixed-design ANOVA",
 when="At least one **between-subjects** factor (different students) and one **within-subjects** factor (same students over time).",
 vars=[("stigma", "numeric outcome, in long format"), ("condition", "between-subjects factor (different students)"), ("time", "within-subjects factor (same students, three times)"), ("id", "student ID")],
 checks=[
  ("**Long format, every student at every time, each student in one condition.**", "table(l18$condition, l18$time)", "equal counts across times within each condition.", "missing times: consider a mixed-effects model (`lmer()`)."),
  ("**Roughly normal in each condition × time cell.**", "car::qqPlot(stigma ~ interaction(condition, time), data = l18)", "points near the line; large cells tolerate mild skew.", "robust or mixed-effects methods."),
  ("**Equal spread across the between-subjects groups at each time** (homogeneity of variance).", "for (t in levels(l18$time)) print(car::leveneTest(stigma ~ condition, data = l18[l18$time == t, ]))", "Levene's p > .05 at each time.", "be cautious if the group sizes are also unequal; consider a mixed-effects model."),
  ("**Sphericity for the within-subjects factor.**", "mx <- afex::aov_ez(id = \"id\", dv = \"stigma\", data = l18, between = \"condition\", within = \"time\")\nsummary(mx)", "Mauchly's p > .05.", "use the Greenhouse–Geisser correction (afex's default)."),
 ],
 run='mx <- afex::aov_ez(id = "id", dv = "stigma", data = l18, between = "condition", within = "time")\nmx',
 next=["Read the **condition × time interaction** first: it answers \"did the groups change differently?\"",
       "If significant, compare the groups at each time: `pairs(emmeans::emmeans(mx, ~ condition | time))`, and plot the means.",
       "Then read the main effects, only if there's no interaction."],
 report="There was a condition × time interaction, *F*(x.xx, xxx.xx) = xx.xx, *p* < .001, η²~G~ = .xx: stigma fell more in CRMHL schools than in control schools.")]

W['19'] = [dict(
 title="Non-parametric (rank-based) tests",
 when="Your data break the normality assumption with a small sample, have extreme outliers, or are ordinal (ranked) rather than truly numeric.",
 vars=[("counselor_visits", "a skewed count (example outcome)"), ("condition", "two separate groups")],
 checks=[
  ("**Pick the test that matches your design.**", "wilcox.test(y ~ group)               # two separate groups (Mann–Whitney)\nwilcox.test(x, y, paired = TRUE)     # same students twice (signed-rank)\nkruskal.test(y ~ group)              # 3+ separate groups (Kruskal–Wallis)\nfriedman.test(scores_matrix)         # same students 3+ times (Friedman)", "you've matched the design (separate groups vs the same students).", "mixing up separate and paired designs gives the wrong answer."),
  ("**Similar shape in each group**, if you want to talk about medians.", "hist(survey$counselor_visits[survey$condition == \"CRMHL\"])\nhist(survey$counselor_visits[survey$condition == \"control\"])", "the groups have similar shapes; then a significant result means the medians differ.", "different shapes: describe the result as one group tending to score higher (\"stochastic dominance\"), not as different medians."),
  ("**Independent observations** (except within paired designs).", "Check the design.", "yes.", "clustered data need a multilevel model."),
 ],
 run='wilcox.test(counselor_visits ~ condition, data = survey, exact = FALSE)',
 next=["Read **W** (or **V**, **H** or χ² for the other tests) and the **p-value**.",
       "Report **medians** (and IQRs) rather than means.",
       "Add an effect size: `effectsize::rank_biserial(counselor_visits ~ condition, data = survey)`.",
       "Significant Kruskal–Wallis? Follow up with pairwise tests: `pairwise.wilcox.test(y, group, p.adjust.method = \"holm\")`."],
 report="CRMHL students made more counselor visits (*Mdn* = x) than control students (*Mdn* = x), *W* = xxxxx, *p* = .xxx, *r*~rb~ = .xx.")]

W['21'] = [dict(
 title="MANOVA",
 when="**Several related numeric outcomes** compared across groups at once.",
 vars=[("stigma_post, mhl_post, help_intent", "three numeric outcomes"), ("condition", "groups")],
 checks=[
  ("**Outcomes are related, but not nearly identical.**", "md <- na.omit(survey[, c(\"condition\", \"stigma_post\", \"mhl_post\", \"help_intent\")])\ncor(md[, -1])", "correlations moderate (roughly .2 to .7).", "near zero: run separate ANOVAs. Above about .9: the outcomes measure the same thing, so combine them."),
  ("**More students than outcomes in every group.**", "table(md$condition)", "every group has far more students than outcomes (here, more than 3).", "too few students: the test can't run or has little power."),
  ("**Multivariate normality and no multivariate outliers.**", "d2 <- mahalanobis(md[, -1], colMeans(md[, -1]), cov(md[, -1]))\nsum(d2 > qchisq(0.999, df = 3))", "few or no students beyond the cutoff.", "check those students for errors; report with and without them."),
  ("**Equal covariance matrices across groups** (Box's M test).", "heplots::boxM(md[, -1], md$condition)   # needs the heplots package", "Box's M p > .001 (it's very sensitive, so use a strict cutoff).", "use **Pillai's trace** (R's default), which is the most robust."),
 ],
 run='mv <- manova(cbind(stigma_post, mhl_post, help_intent) ~ condition, data = md)\nsummary(mv, test = "Pillai")',
 next=["Read **Pillai's trace**, its **F** and the **p-value**.",
       "If significant, look at each outcome: `summary.aov(mv)` (with a Bonferroni or Holm correction), or use discriminant analysis to see which combination separates the groups: `MASS::lda(condition ~ stigma_post + mhl_post + help_intent, data = md)`."],
 report="Condition affected the outcomes together, Pillai's trace = .xx, *F*(3, xxx) = xx.xx, *p* < .001. Follow-up ANOVAs showed …")]

W['22'] = [dict(
 title="Exploratory factor analysis",
 when="Many questionnaire **items**, and you want to know how many hidden factors explain the way they move together.",
 vars=[("att", "12 items: stig1–stig4, open1–open4, peer1–peer4")],
 checks=[
  ("**Enough students**: at least 5 to 10 per item, and ideally 200+.", "nrow(att); ncol(att)", "here, 600 students for 12 items.", "small samples give unstable factors; collect more data or use fewer items."),
  ("**Items correlate enough to share factors** (sampling adequacy).", "psych::KMO(att)", "overall KMO (`MSA`) above 0.6, ideally above 0.8.", "drop items with low individual MSA (below about 0.5)."),
  ("**The correlations aren't all zero** (Bartlett's test).", "psych::cortest.bartlett(cor(att), n = nrow(att))", "p < .05.", "the items share nothing: factor analysis isn't useful."),
  ("**Reverse-worded items flipped first.**", "att$open4 <- 6 - att$open4   # on a 1 to 5 scale", "all items point the same way.", "unflipped items show negative loadings and lower reliability."),
  ("**How many factors?**", "psych::fa.parallel(att, fa = \"fa\")", "keep the number parallel analysis suggests, and check the scree plot and whether the factors make sense.", "try one more and one fewer factor; choose the clearest solution."),
 ],
 run='efa <- psych::fa(att, nfactors = 3, rotate = "oblimin", fm = "ml")\nprint(efa$loadings, cutoff = 0.3)',
 next=["Read the **loadings**: which items belong to which factor (loadings above about 0.4).",
       "Name each factor from its items.",
       "Check each factor's **reliability**: `psych::alpha(att[, c(\"open1\", \"open2\", \"open3\", \"open4\")])`. An alpha above about .70 is acceptable."],
 report="An exploratory factor analysis (maximum likelihood, oblimin rotation) of the 12 items supported three factors (KMO = .xx; Bartlett's χ²(66) = xxx, *p* < .001), explaining xx% of the variance.")]

W['23'] = [dict(
 title="Logistic regression",
 when="A **yes/no outcome** and one or more predictors.",
 vars=[("sought_help", "yes/no outcome (0 or 1)"), ("condition", "category predictor"), ("stigma_pre", "numeric predictor"), ("family_support", "numeric predictor")],
 checks=[
  ("**The outcome is coded 0/1** (or as a two-level factor).", "table(survey$sought_help)", "two values.", "three or more unordered outcomes need multinomial regression."),
  ("**Enough events**: about 10 or more of the rarer outcome per predictor.", "min(table(survey$sought_help)) / 3   # 3 predictors", "10 or more.", "use fewer predictors."),
  ("**Each numeric predictor relates to the log-odds in a straight line.**", "fit <- glm(sought_help ~ condition + stigma_pre + family_support, family = binomial, data = survey)\ncar::crPlots(fit)", "the smooth line follows the straight line in each plot.", "add a squared term or split the predictor into groups."),
  ("**Predictors not too similar** (multicollinearity).", "car::vif(fit)", "every VIF below about 5.", "drop or combine overlapping predictors."),
  ("**No hugely influential students, and no perfect separation.**", "plot(fit, which = 4)   # Cook's distance\nsummary(fit)   # watch for huge SEs", "no extreme Cook's distances, and standard errors of reasonable size.", "huge SEs suggest a predictor perfectly predicts the outcome; combine categories."),
  ("**Independent students.**", "Check the design.", "each student counted once.", "schools: multilevel logistic model, `lme4::glmer()`."),
 ],
 run='fit <- glm(sought_help ~ condition + stigma_pre + family_support, family = binomial, data = survey)\nsummary(fit)\nexp(cbind(OR = coef(fit), confint(fit)))   # odds ratios',
 next=["Read the **odds ratios**: above 1 raises the odds, below 1 lowers them. A 95% CI that excludes 1 means the predictor is significant.",
       "Turn the results into **predicted chances**, which are easier to explain: `predict(fit, type = \"response\")`.",
       "Check how well the model fits, for example with `performance::r2_tjur(fit)`."],
 report="CRMHL students had higher odds of seeking help, OR = x.xx, 95% CI [x.xx, x.xx], *p* < .001, controlling for stigma and family support.")]

W['27'] = [dict(
 title="Multilevel (mixed-effects) model",
 when="Students **clustered** in groups (schools, classes) or **repeated measurements** of the same students.",
 vars=[("stigma_post", "numeric outcome"), ("condition", "predictor measured at the school level"), ("school_id", "cluster (20 schools)")],
 checks=[
  ("**Is there clustering worth modeling?** Check the ICC.", "m0 <- lme4::lmer(stigma_post ~ 1 + (1 | school_id), data = survey)\nperformance::icc(m0)", "any ICC above about .05, or a design with clusters, means use a multilevel model.", "ICC near 0: ordinary regression gives similar answers, but the multilevel model is still safe."),
  ("**Enough clusters.**", "length(unique(survey$school_id))", "about 20 or more clusters; 30+ is better for school-level effects.", "few clusters: use REML with the Kenward–Roger correction (`lmerTest`), or cluster-robust standard errors."),
  ("**Residuals roughly normal, with even spread.**", "m1 <- lmerTest::lmer(stigma_post ~ condition + (1 | school_id), data = survey)\nplot(m1); qqnorm(resid(m1)); qqline(resid(m1))", "an even cloud and points near the Q-Q line.", "a transformation or robust methods."),
  ("**School-level effects roughly normal.**", "qqnorm(lme4::ranef(m1)$school_id[, 1])", "points roughly on a line (with 20 schools, judge loosely).", "report it as a limitation; results are usually robust."),
 ],
 run='m1 <- lmerTest::lmer(stigma_post ~ condition + (1 | school_id), data = survey)\nsummary(m1)\nconfint(m1)',
 next=["Read the **fixed effect** of condition (its estimate, SE, df and p), corrected for clustering.",
       "Read the **random effect** variances: how much schools differ from each other.",
       "Add predictors (like the pre-test) and random slopes if theory says effects vary by school (Chapter 27)."],
 report="Accounting for clustering in 20 schools (ICC = .xx), CRMHL students reported lower stigma, *b* = −x.xx, *SE* = x.xx, *t*(df) = −x.xx, *p* = .xxx.")]



AFTER_MARKERS = ("plot(fit", "plot(anc", "plot(fit3", "residuals(", "vif(", "crPlots", "aov_ez", "resid(", "ranef(", "plot(m1")
BEFORE_OVERRIDE = ("performance::icc(m0)", "options(contrasts")
def phase(how):
    if any(m in how for m in BEFORE_OVERRIDE): return 'before'
    return 'after' if any(m in how for m in AFTER_MARKERS) else 'before'

def split_run(run):
    """Fitting lines (model <- ...) vs lines that show results."""
    fit, show = [], []
    for ln in run.strip().split('\n'):
        (fit if ('<-' in ln and any(k in ln for k in ('lm(', 'glm(', 'aov(', 'aov_ez(', 'lmer(', 'manova(', 'fa('))) or ln.startswith('options(') else show).append(ln)
    return fit, show

def strip_fit(code, fitlines):
    keep = [ln for ln in code.split('\n') if ln.strip() not in [f.strip() for f in fitlines] and not (ln.strip().startswith(tuple(f.split('<-')[0].strip() + ' <-' for f in fitlines if '<-' in f)))]
    return '\n'.join(keep).strip()

def plain(s):
    import re
    m = re.search(r'\*\*(.+?)\*\*', s); s = m.group(1) if m else s
    s = re.sub(r'`([^`]*)`', r'\1', s).rstrip('.: ')
    s = s[0].lower() + s[1:]
    return {'independent students': 'each student counted once (independence)', 'look at each variable first': 'look at each variable (type, missing values, scatterplots)'}.get(s, s)

PAGES = {
 '06': {'vars': 'Pages 1, 7, 8', 'before': 'Pages 6, 13', 'fit': 'Pages 2, 6', 'after': 'Pages 12, 13', 'read': 'Pages 3, 4, 5, 9', 'next': 'Pages 10, 11, 14', 'write': 'Page 15'},
 '05': {'vars': 'Page 11', 'before': 'Pages 1, 9, 10', 'read': 'Pages 5, 6, 7', 'next': 'Pages 8, 12, 13', 'write': 'Page 13'},
 '07': {'vars': 'Page 1', 'before': 'Page 6', 'read': 'Pages 2, 3', 'next': 'Page 4', 'write': 'Page 5'},
 '11': {'vars': 'Page 1', 'before': 'Page 9', 'run': 'Pages 3, 7', 'read': 'Pages 5, 6', 'write': 'Page 9'},
 '12': {'vars': 'Page 13', 'before': 'Pages 1, 8', 'run': 'Pages 3, 7, 11', 'read': 'Pages 3, 6, 7', 'write': 'Page 14'},
 '20': {'vars': 'Page 1', 'before': 'Page 7', 'run': 'Pages 2, 3', 'read': 'Pages 5, 6', 'write': 'Page 8'},
 '13': {'vars': 'Page 1', 'before': 'Pages 6, 8', 'read': 'Pages 7, 8', 'next': 'Pages 9 to 13', 'write': 'Page 14'},
 '14': {'vars': 'Page 1', 'before': 'Page 2', 'fit': 'Page 3', 'after': 'Page 2', 'read': 'Page 3', 'next': 'Pages 4, 5', 'write': 'Page 5'},
 '15': {'vars': 'Page 1', 'before': 'Pages 6, 8', 'fit': 'Pages 6, 7', 'after': 'Page 10', 'read': 'Pages 3, 7', 'next': 'Pages 9, 10', 'write': 'Page 10'},
 '16': {'vars': 'Page 1', 'before': 'Page 5', 'fit': 'Page 2', 'after': 'Page 6', 'read': 'Pages 2, 3', 'next': 'Page 4', 'write': 'Page 5'},
 '17': {'vars': 'Page 1', 'before': 'Page 4', 'fit': 'Page 4', 'after': 'Page 3', 'read': 'Page 4', 'next': 'Page 4', 'write': 'Page 6'},
 '18': {'vars': 'Page 1', 'before': 'Page 1', 'fit': 'Page 2', 'after': 'Page 2', 'read': 'Page 2', 'next': 'Page 3', 'write': 'Page 4'},
 '19': {'vars': 'Page 1', 'before': 'Page 1', 'read': 'Pages 2 to 5', 'next': 'Pages 2 to 5', 'write': 'Page 6'},
 '21': {'vars': 'Page 1', 'before': 'Page 3', 'read': 'Page 4', 'next': 'Page 5', 'write': 'Page 6'},
 '22': {'vars': 'Page 1', 'before': 'Page 3', 'read': 'Page 4', 'next': 'Page 6', 'write': 'Page 5'},
 '23': {'vars': 'Page 1', 'before': 'Page 10', 'fit': 'Pages 5, 9', 'after': 'Pages 10, 11', 'read': 'Pages 4, 6, 7, 8', 'next': 'Pages 12, 14', 'write': 'Page 13'},
 '27': {'vars': 'Page 1', 'before': 'Pages 2, 10', 'fit': 'Pages 5, 11', 'after': 'Page 10', 'read': 'Pages 6, 11', 'next': 'Pages 8, 9, 12', 'write': 'Page 13'},
}
def pg(cid, k):
    s = PAGES.get(cid, {}).get(k)
    return f" *({s})*" if s else ""

def roadmap(cid, wfs):
    """Short 'steps in this chapter' box for the chapter opening."""
    if len(wfs) > 1:
        lc = lambda t: t[0].lower() + t[1:]
        names = ', '.join(lc(w['title']) for w in wfs[:-1]) + ' and ' + lc(wfs[-1]['title'])
        qs = questions(cid)
        qline = ("**This chapter's questions:** " + " ".join(f"({i}) {q}" for i, q in enumerate(qs, 1)) + "\n\n") if qs else ""
        return ("::: {.qroad}\n" + qline + "**The steps in this chapter.** You'll meet the " + names + ". Every one of them is done in the same order:\n\n" +
                "1. **Name your variables:** which is the outcome, and is it a number or a category?" + pg(cid, 'vars') + "\n" +
                "2. **Look at the data before testing:** check the variable types, the shape (normal, or a large sample), outliers, and that each student is counted once." + pg(cid, 'before') + "\n" +
                "3. **Run the test** in R." + pg(cid, 'run') + "\n" +
                "4. **Read the results:** the test value, p-value and confidence interval, then the effect size." + pg(cid, 'read') + "\n" +
                "5. **Write it up.**" + pg(cid, 'write') + "\n\n" +
                ("Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how a test works rather than a step you do. " if cid in PAGES else "The pages explain each idea first. ") + ("The last page answers these questions with our real data, following the steps one by one, with the R code and output for each test.\n:::\n" if questions(cid) else "The last page puts all the steps together in this order, with the R code for each test.\n:::\n"))
    w = wfs[0]
    before = [c for c in w['checks'] if phase(c[1]) == 'before']
    after = [c for c in w['checks'] if phase(c[1]) == 'after']
    fit, show = split_run(w['run'])
    qs = questions(cid)
    lines = ["::: {.qroad}"] + ([f"**This chapter's question:** {qs[0]}", ""] if qs else []) + [f"**The steps in this chapter.** Here's the order you'll work in for {w['title'][0].lower() + w['title'][1:] if not w['title'].startswith(('Pearson', 'ANCOVA', 'MANOVA', 'ANOVA')) else w['title']}:", ""]
    n = 1
    lines.append(f"{n}. **Name your variables:** " + "; ".join(f"`{v}` ({r.split('(')[0].strip()})" if ' ' not in v and ',' not in v and not v[0].isdigit() else f"{v} ({r.split('(')[0].strip()})" for v, r in w['vars']) + "." + pg(cid, 'vars')); n += 1
    if before:
        lines.append(f"{n}. **Look at the data before fitting anything:** " + "; ".join(plain(c[0]) for c in before) + "." + pg(cid, 'before')); n += 1
    if after:
        lines.append(f"{n}. **Fit the model** in R. You need it first, because the next checks are run on the fitted model." + pg(cid, 'fit')); n += 1
        lines.append(f"{n}. **Check the fitted model:** " + "; ".join(plain(c[0]) for c in after) + "." + pg(cid, 'after')); n += 1
        lines.append(f"{n}. **Read the results:** only once the checks pass (or you've switched to the fix they point to)." + pg(cid, 'read')); n += 1
    else:
        lines.append(f"{n}. **Run the test** in R, then **read the results**." + pg(cid, 'read')); n += 1
    lines.append(f"{n}. **Decide what's next:** effect size, follow-up tests, and when to stop." + pg(cid, 'next')); n += 1
    lines.append(f"{n}. **Write it up.**" + pg(cid, 'write'))
    lines += ["", ("Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. " if cid in PAGES else "The pages explain each idea first. ") + ("The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each." if questions(cid) else "The last page puts all the steps together in this order, with the R code for each."), ":::", ""]
    return "\n".join(lines)

def chunk_code(code):
    return "```{r, eval=FALSE}\n" + code.strip() + "\n```"

def check_block(i, what, how, ok, bad, fitlines=()):
    out = [f"*Check {i}.* {what}", ""]
    code = how if ('(' in how or '<-' in how or '$' in how) else None
    if code and fitlines: code = strip_fit(code, fitlines) or None
    if code: out += [chunk_code(code), ""]
    elif not ('(' in how or '<-' in how or '$' in how): out += [f"How to check: {how}", ""]
    out += [f"**Passes if:** {ok[0].upper() + ok[1:]}", "", f"**If it fails:** {bad[0].upper() + bad[1:]}", ""]
    return out

def fail_guide(wfs):
    out = ["::: {.qstep}", "### If a check fails in your own data", "",
           "Our data passed most checks, but yours might not. Here's what to do for each one:", ""]
    for w in wfs:
        if len(wfs) > 1: out += [f"**{w['title']}**", ""]
        for what, how, ok, bad in w['checks']:
            out.append(f"- *{plain(what)[0].upper() + plain(what)[1:]}:* {bad[0].upper() + bad[1:]}")
        out.append("")
    out += [":::", ""]
    return "\n".join(out)

def questions(cid):
    proj = os.path.join(os.path.dirname(os.path.abspath(__file__)), "projects", f"{cid}.md")
    if not os.path.exists(proj): return []
    return re.findall(r"\*\*Our question:\*\* (.+)", open(proj).read())

def render(cid, wfs):
    out = ["## Page: Step by step: checks, test, next steps", "",
           ":::: {.qpage}", "::: {.qstep}",
           "Here's the whole routine for " + ("this test" if len(wfs) == 1 else "each test in this chapter") +
           ", in the order you'd do it with your own data. Some checks look at the **raw data**, so you do them before anything else. "
           "Others look at the **fitted model** (for example, its residuals: the gaps between what it predicts and what really happened), so you have to fit the model first and check it **before you read any results**.", ":::", ""]
    for w in wfs:
        before = [c for c in w['checks'] if phase(c[1]) == 'before']
        after = [c for c in w['checks'] if phase(c[1]) == 'after']
        fit, show = split_run(w['run'])
        out += ["::: {.qstep}", f"### {w['title']}", "", f"**When to use it.** {w['when']}", "",
                "**Step 1. Name your variables.**", ""]
        out += [f"- `{n}`: {r}" if not n[0].isdigit() and ',' not in n and ' ' not in n else f"- **{n}**: {r}" for n, r in w['vars']]
        s = 2
        out += ["", f"**Step {s}. Look at the data before fitting anything.**", ""]
        for i, c in enumerate(before, 1): out += check_block(i, *c)
        s += 1
        if after:
            out += [f"**Step {s}. Fit the model.** The remaining checks look at the fitted model, so it has to exist first. Don't read the results yet.", "", chunk_code('\n'.join(fit)), ""]
            s += 1
            out += [f"**Step {s}. Check the fitted model.**", ""]
            for i, c in enumerate(after, len(before) + 1): out += check_block(i, *c, fitlines=fit)
            s += 1
            out += [f"**Step {s}. Read the results** (now that the checks are done).", "", chunk_code('\n'.join(show) if show else '\n'.join(fit)), ""]
        else:
            out += [f"**Step {s}. Run the test and read the results.**", "", chunk_code(w['run']), ""]
        s += 1
        out += [f"**Step {s}. What to do next.**", ""] + [f"- {x}" for x in w['next']] + [""]
        s += 1
        out += [f"**Step {s}. Write it up** (replace the x's with your numbers):", "", f"> {w['report']}", ":::", ""]
    out += ["::::", ""]
    return "\n".join(out)

if __name__ == "__main__":
    for cid, wfs in W.items():
        proj = os.path.join("projects", f"{cid}.md")
        if os.path.exists(proj):
            body = open(proj).read().rstrip()
            assert body.endswith("::::")
            body = body[:-4].rstrip() + "\n\n" + fail_guide(wfs) + "::::\n"
            body = re.sub(r"```\{r (p\d+_[a-z])(,?)", lambda m: "```{r " + m.group(1) + ", warning=FALSE, message=FALSE" + m.group(2), body)
            open(f"newpages/wf-{cid}.md", "w").write(open("projects/_head.md").read() + "\n" + body)
        else:
            open(f"newpages/wf-{cid}.md", "w").write(render(cid, wfs))
    import json; json.dump({cid: roadmap(cid, wfs) for cid, wfs in W.items()}, open("roadmaps.json", "w"))
    print(len(W), "workflow pages")
