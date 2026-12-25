# Assumption cards. mode "after": insert after the block containing anchor.
# mode "page": replace the body of the page whose heading contains anchor (keeps qsolved/qback/qnext).

def card(title, items, verdict):
    out = ["::: {.qassume}", f"**{title}**", ""]
    for it in items:
        out += ["::: {.qa}", it.strip(), ":::", ""]
    out += ["::: {.qverdict}", "**Verdict:** " + verdict.strip(), ":::", ":::"]
    return "\n".join(out)

def A(name, what, why, check, result, fail):
    return f"""[{name}]{{.qa-t}}

**What it means:** {what}

**Why it matters:** {why}

**Check it in R:**

{check}

**What we found:** {result}

**If it fails:** {fail}"""

IND_WHY = "Every test counts each row as a brand-new piece of information. If schoolmates copy each other's answers, you have less real information than the test thinks, so the p-value comes out too small. It's like asking 30 friends at the same party whether the party is fun: that's closer to one opinion than to 30."

def ind(label, extra=""):
    return A("Independence: each student's answer stands alone",
        "No student's answer affects another's. One row per student, and no hidden groups of people who are alike.",
        IND_WHY,
        f"""No test can prove independence. You check the **design**: how were students chosen and grouped?

```{{r {label}, comment=""}}
length(unique(survey$school_id))                 # how many schools
table(survey$condition, survey$school_id)[, 1:4]  # first 4 schools
```""",
        "600 students sit in 20 schools of 30, and **whole schools** got the program. Schoolmates are a little alike (about 5% of the spread in stigma is between schools). So independence is **bent**, not broken: the p-value here is a bit too optimistic. " + extra,
        "Use a **multilevel model** that knows students are grouped in schools (Chapter 20). It gives honest, wider uncertainty.")

W = {}

# ---------------- Ch5 correlation
W["05"] = [("after", "Why a Pearson correlation here?", card("✅ Check the assumptions: Pearson correlation", [
A("Linear: the dots follow a straight-ish line",
  "As one variable goes up, the other goes up (or down) at a steady rate, not in a curve.",
  "*r* (the correlation) only measures **straight-line** togetherness. A perfect U-shape can have *r* = 0. It's like measuring a winding road with a straight ruler.",
  """Look at the scatterplot, then compare Pearson with Spearman (which doesn't need a straight line):

```{r a5a, comment=""}
d5 <- na.omit(survey[, c("stigma_post", "help_intent")])
cor(d5$stigma_post, d5$help_intent)                       # Pearson
cor(d5$stigma_post, d5$help_intent, method = "spearman")  # Spearman
```""",
  "−0.44 and −0.41: nearly the same. If a curve or an outlier were distorting things, the two would disagree.",
  "Use **Spearman's** correlation, or describe the curve (Chapter 14 fits curves)."),
A("No extreme outliers",
  "No single student sits far away from everyone else.",
  "One extreme point can drag *r* up or down by itself, like one very tall person changing the class's average height.",
  "The same Pearson-vs-Spearman comparison catches this: Spearman uses ranks, so outliers can't pull it.",
  "The two agree, and both scales are short (1–5 and 1–7), so no score can be extreme.",
  "Check the point is a real value (not a typo, Chapter 7). If it's real, report Spearman or report *r* with and without it."),
A("Independence",
  "Each student appears once, and students don't influence each other.",
  IND_WHY,
  "Check the design: one row per student. Students are grouped in 20 schools.",
  "One row per student. Schools make students slightly alike, which mostly affects the p-value of *r*, not *r* itself.",
  "Use a multilevel model (Chapter 20) when you need an honest p-value."),
A("Roughly normal, only for the p-value",
  "Both variables are roughly bell-shaped. This matters only for `cor.test()`'s p-value and confidence interval, not for *r* itself.",
  "The p-value formula assumes bell shapes. With hundreds of students, the central limit theorem makes this nearly irrelevant.",
  "Look at each variable's histogram (Chapter 6).",
  "Both scores are roughly symmetric, and *n* (the number of students) is over 500.",
  "Use Spearman, or a bootstrap confidence interval (Chapter 19)."),
], "the straight-line correlation is appropriate here."))]

# ---------------- Ch9 CIs
W["09"] = [("after", "Why a t-based confidence interval here?", card("✅ Check the assumptions: confidence intervals", [
A("A random (representative) sample",
  "The students in the data are a fair picture of the students you want to talk about.",
  "A confidence interval only covers **sampling luck**. It can't fix a biased sample. It's like a scale that's precise but zeroed wrong: every weighing is consistent and consistently off.",
  "No R test for this: check how students were recruited (Chapter 2).",
  "Our students come from 20 schools in one district, so the interval describes students like these, not all students everywhere.",
  "Say who the results apply to, or weight the data to match the population."),
A("Independence",
  "Students don't influence each other's answers.",
  IND_WHY,
  "Check the design: 600 students in 20 schools.",
  "Schoolmates are a little alike, so the interval is slightly too narrow.",
  "A multilevel model (Chapter 20) gives an honest, wider interval."),
A("The average behaves like a bell curve",
  "If you drew many samples, their averages would pile up in a bell shape. This is true when the data are roughly symmetric **or** the sample is large (the central limit theorem).",
  "The *t* multiplier (about 1.96) comes from the bell shape. If the averages aren't bell-shaped, the 95% interval may really be a 90% interval.",
  """Look at the shape and the sample size:

```{r a9a, comment=""}
sum(!is.na(survey$sleep_hrs))   # how many students
summary(survey$sleep_hrs)       # mean and median close = roughly symmetric
```""",
  "600 students, and the mean and median of sleep are nearly equal (roughly symmetric). The bell shape is safe.",
  "Use the **bootstrap** (Page 8 and Chapter 19)."),
A("For a percentage: enough yes and no answers",
  "At least about **10 \"yes\" and 10 \"no\"** answers.",
  "The simple percentage interval assumes a bell shape. With very few yes answers, it can even go below 0%.",
  """Count the answers:

```{r a9b, comment=""}
table(survey$sought_help)
```""",
  "179 yes and 385 no: plenty of both.",
  "Use the Wilson interval, which `prop.test()` gives you."),
], "all three intervals are trustworthy, with the caveat that school clustering makes them slightly too narrow."))]

# ---------------- Ch10 t-test
W["10"] = [("after", "Why a t-test here?", card("✅ Check the assumptions: independent-samples t-test", [
ind("a10a", "Chapter 20 fixes this, and the program effect still holds."),
A("Roughly normal scores in each group",
  "Within each group, stigma scores pile up in a rough bell shape, without strong lopsidedness (skew).",
  "The p-value assumes the group averages behave like a bell curve. With large groups this happens anyway (the central limit theorem), so this matters mostly for small samples. Think of it as training wheels: essential for a 5-person study, barely needed for 280 per group.",
  """A **Q-Q plot** lines up the data against a perfect bell curve. Dots on the line = bell-shaped.

```{r a10b, fig.height=2.6}
ggplot(dd, aes(sample = stigma_post)) + stat_qq(alpha = 0.3) +
  stat_qq_line(colour = "red") + facet_wrap(~condition)
```""",
  "The dots hug the line in both groups, and each group has about 280 students. Normality is fine.",
  "With small, skewed groups, use the rank-based **Wilcoxon test** (Chapter 12)."),
A("Equal spreads (homogeneity of variance)",
  "The two groups have about the same spread (SD, standard deviation). When spreads differ, statisticians call it **heteroscedasticity** (\"unequal scatter\").",
  "The classic Student's t-test pools the two spreads into one. If one group is much more spread out, the pooled number is wrong for both, like using one shoe size for two people.",
  """Compare the SDs (rule of thumb: the larger under twice the smaller), then run **Levene's test**, which asks \"are the spreads different?\":

```{r a10c, comment=""}
tapply(dd$stigma_post, dd$condition, sd)
car::leveneTest(stigma_post ~ condition, data = dd)
```""",
  "SDs of 0.69 and 0.69, and Levene's p-value is .81 (no evidence of different spreads).",
  "Use **Welch's t-test**, which doesn't assume equal spreads. R's `t.test()` already uses Welch by default, so you're protected either way."),
A("No extreme outliers",
  "No student is wildly far from the rest of their group.",
  "Averages are pulled by extreme values, like one billionaire raising a town's average income.",
  "Look at the Q-Q plot's ends or a boxplot (Chapter 6).",
  "Stigma runs from 1 to 5, so no score can be extreme.",
  "Check for typos; if the values are real, use a rank-based test."),
], "the t-test is appropriate. Only independence is bent (school clustering), which Chapter 20 handles."))]

# ---------------- Ch11 chi-square (replace page 8)
W["11"] = [("page", "Page 8: Check the assumptions", card("✅ Check the assumptions: chi-square and proportion tests", [
A("Independence: each student counts once, in one cell",
  "Every student lands in exactly one cell of the table, and students don't influence each other.",
  IND_WHY,
  "Check the design: one row per student, students grouped in 20 schools, whole schools assigned to the program.",
  "Each student is counted once. School clustering makes the p-value a bit optimistic.",
  "Use a multilevel logistic model (Chapters 16 and 20)."),
A("Big enough expected counts",
  "If nothing were going on, every cell would be **expected** to hold at least **5** students.",
  "The chi-square p-value is an approximation that only works with decent counts. It's like a kitchen scale that's fine for cups of flour but not for a pinch of salt.",
  """Ask R for the expected counts:

```{r a11a, comment=""}
tab <- table(survey$condition, survey$sought_help)
round(chisq.test(tab, correct = FALSE)$expected, 1)
```""",
  "Every expected count is far above 5 (the smallest is close to 90).",
  "Use **Fisher's exact test**, `fisher.test(tab)`, which works with any counts."),
A("Separate groups, not the same people twice",
  "The groups being compared are different students.",
  "Yes/no answers from the **same** students before and after are linked, so the test would count the same people twice.",
  "Check the design: are the rows different people?",
  "Yes: CRMHL and control students are different people.",
  "For before/after yes-no data, use **McNemar's test**, `mcnemar.test()`."),
], "the chi-square test is appropriate; only school clustering bends independence."))]

# ---------------- Ch12 t-tests (replace page 6)
W["12"] = [("page", "Page 6: Check the assumptions", card("✅ Check the assumptions: the three t-tests", [
ind("a12a"),
A("Roughly normal, but of the right thing",
  "**One-sample:** the scores. **Paired:** each student's **change** (after − before). **Independent:** the scores in each group.",
  "The p-value assumes the average behaves like a bell curve. With large samples this happens anyway (the central limit theorem). It's training wheels: essential for small studies, barely needed for big ones.",
  """A **Q-Q plot**: dots near the line = roughly normal.

```{r p6, fig.height=3}
qd <- rbind(data.frame(v = "Stigma: close to the line", y = survey$stigma_post),
            data.frame(v = "Counselor visits: curved", y = survey$counselor_visits))
ggplot(na.omit(qd), aes(sample = y)) + stat_qq(alpha = 0.4) +
  stat_qq_line(colour = "red") + facet_wrap(~v, scales = "free_y")
```""",
  "Stigma hugs the line; sleep, knowledge change and willingness look the same, and every sample has hundreds of students. Counselor visits are badly curved (most students have 0), which is why Page 7 uses ranks for them.",
  "Use a rank-based test (next page)."),
A("Equal spreads (only for the independent t-test)",
  "The two groups have similar spreads. Unequal spreads are called **heteroscedasticity**.",
  "Student's t-test pools the two spreads. If they differ a lot, the pooled number is wrong for both groups.",
  """Compare the SDs and run **Levene's test** for willingness:

```{r a12b, comment=""}
tapply(survey$help_intent, survey$condition, sd, na.rm = TRUE)
car::leveneTest(help_intent ~ condition, data = survey)
```""",
  "SDs of 1.29 and 1.23, Levene's p-value .098: close enough. And we used **Welch's** t-test anyway, which doesn't need equal spreads.",
  "Use Welch's t-test (R's default in `t.test()`)."),
A("No extreme outliers",
  "No value is wildly far from the rest.",
  "Averages get dragged by extreme values.",
  "Look at the ends of the Q-Q plot or a boxplot.",
  "Fine for sleep, knowledge and willingness. Counselor visits have a long tail of high values.",
  "Rank-based tests (next page)."),
], "the t-tests are trustworthy for sleep, knowledge and willingness. Counselor visits break the normality and outlier assumptions, so they get a rank-based test.")
 + "\n\n::: {.qnote}\n**Careful with normality tests** (like Shapiro–Wilk): with big samples they flag tiny, harmless differences; with small samples they miss real problems. Trust the plot.\n:::")]

# ---------------- Ch13 ANOVA (replace page 7)
W["13"] = [("page", "Page 7: Check the assumptions", card("✅ Check the assumptions: one-way ANOVA", [
ind("a13a"),
A("Roughly normal residuals",
  "A **residual** is each student's distance from their own group's mean. Those distances should pile up in a rough bell shape.",
  "The F-test p-value assumes bell-shaped residuals. With groups of 100+ students the central limit theorem protects you, like training wheels you barely need.",
  """Q-Q plot of the residuals:

```{r a13b, fig.height=2.6}
fit <- aov(help_intent ~ group, data = survey)
ggplot(data.frame(r = resid(fit)), aes(sample = r)) +
  stat_qq(alpha = 0.3) + stat_qq_line(colour = "red")
```""",
  "The dots follow the line (the steps come from the 1–7 scale), and every group has 105–158 students.",
  "For small, skewed groups use **Kruskal–Wallis**, `kruskal.test()`, which uses ranks."),
A("Equal spreads in every group (homogeneity of variance)",
  "Each group has about the same spread. Unequal spreads are **heteroscedasticity**.",
  "ANOVA's \"spread inside the groups\" is one pooled number. If one group is far more spread out, that number misrepresents everyone, and the F-test can raise false alarms, especially when group sizes differ.",
  """Compare the SDs (largest under twice the smallest) and run **Levene's test**:

```{r a13c, comment=""}
tapply(survey$help_intent, survey$group, sd, na.rm = TRUE)
car::leveneTest(help_intent ~ group, data = survey)
```""",
  "The SDs are similar, and Levene's p-value is .36: no evidence of unequal spreads.",
  "Use **Welch's ANOVA**, `oneway.test(help_intent ~ group, data = survey)`, and the Games–Howell follow-up instead of Tukey."),
], "all ANOVA assumptions hold, apart from the usual school clustering."))]

# ---------------- Ch14 regression (replace page 8)
W["14"] = [("page", "Page 8: Check the assumptions", card("✅ Check the assumptions: linear regression (LINE + 2)", [
A("L — Linear: a straight line fits",
  "Each number predictor relates to the outcome in a straight line, not a curve.",
  "If the truth curves, the line is wrong in a systematic way: too high in some places, too low in others. Like fitting a ruler to a rainbow.",
  """Plot residuals against predicted values (a **residual plot**). The orange smooth line should be flat. The **RESET test** asks \"would a curve fit better?\"

```{r p8, fig.height=3.1}
rd <- data.frame(fit = fitted(fit2), res = resid(fit2))
ggplot(rd, aes(fit, res)) + geom_hline(yintercept = 0, linetype = 2) +
  geom_jitter(width = 0.02, height = 0.1, alpha = 0.3) +
  geom_smooth(method = "loess", formula = y ~ x, se = FALSE, colour = "orange")
```

```{r a14a, comment=""}
lmtest::resettest(fit2)
```""",
  "The smooth line is flat and the RESET p-value is .37: no sign of a curve.",
  "Add a curve term, like `I(stigma_post^2)`, or transform the predictor."),
ind("a14b"),
A("N — Normal residuals",
  "The residuals (each student's miss) pile up in a rough bell shape.",
  "The p-values and confidence intervals assume it. With hundreds of students, it barely matters (the central limit theorem).",
  """Q-Q plot of the residuals:

```{r a14c, fig.height=2.6}
ggplot(data.frame(r = resid(fit2)), aes(sample = r)) +
  stat_qq(alpha = 0.3) + stat_qq_line(colour = "red")
```""",
  "Close to the line, with 535 students.",
  "Use robust standard errors or a bootstrap (Chapter 19)."),
A("E — Equal spread (homoscedasticity)",
  "The residuals have the same spread at every predicted value. The opposite, **heteroscedasticity**, looks like a **funnel** in the residual plot: narrow on one side, wide on the other.",
  "With a funnel, the standard errors are wrong, so p-values and confidence intervals can't be trusted. It's like a weather forecaster who's precise for sunny days and wild for rainy ones, but reports one accuracy for both.",
  """Look at the residual plot above for a funnel, then run the **Breusch–Pagan test**, which asks \"does the spread change with the predictions?\":

```{r a14d, comment=""}
lmtest::bptest(fit2)
```""",
  "A shapeless band, and the Breusch–Pagan p-value is .76: no evidence of heteroscedasticity.",
  "Use **robust (heteroscedasticity-consistent) standard errors**: `lmtest::coeftest(fit2, vcov = sandwich::vcovHC(fit2))`."),
A("No multicollinearity",
  "The predictors aren't near-copies of each other.",
  "If two predictors carry the same information, the model can't tell which one deserves credit, so their slopes become unstable. Like two people pushing a car together: you can't tell who did the work.",
  """The **VIF** (variance inflation factor) shows how much each slope's uncertainty is inflated. Under 5 is fine; over 10 is a problem.

```{r a14e, comment=""}
car::vif(fit2)
```""",
  "All VIFs are about 1.0–1.1: the predictors are nearly unrelated.",
  "Drop or combine the overlapping predictors."),
A("No overly influential students",
  "No single student pulls the line much by themselves.",
  "One unusual student can tilt the whole line, like one heavy kid on a seesaw.",
  """**Cook's distance** measures each student's pull. Values above 1 deserve a look.

```{r a14f, comment=""}
max(cooks.distance(fit2))
```""",
  "The biggest Cook's distance is about 0.02, far below 1.",
  "Check the student's data for errors, and report results with and without them."),
], "every regression assumption holds. Only the usual school clustering bends independence.")
 + "\n\n::: {.qnote}\n**Two kinds of interval:** a **confidence interval** is for the *average* willingness of students with stigma 3 (narrow). A **prediction interval** is for *one* student (much wider, because individuals scatter).\n:::")]

# ---------------- Ch15 factorial + repeated measures (replace page 7)
W["15"] = [("page", "Page 7: Assumptions and follow-ups", card("✅ Check the assumptions: factorial and repeated-measures ANOVA", [
ind("a15a"),
A("Roughly normal residuals",
  "Each student's distance from their cell's mean piles up in a rough bell shape.",
  "The F-test p-values assume it; with 120+ students per cell the central limit theorem protects you.",
  """Q-Q plot of the two-way ANOVA's residuals:

```{r a15b, fig.height=2.6}
ggplot(data.frame(r = resid(fit)), aes(sample = r)) +
  stat_qq(alpha = 0.3) + stat_qq_line(colour = "red")
```""",
  "Close to the line.",
  "Use a rank-based or bootstrap approach."),
A("Equal spreads in every cell (homogeneity of variance)",
  "All four condition × generation cells have similar spreads. Unequal spreads are **heteroscedasticity**.",
  "The F-test uses one pooled spread. Very unequal spreads, especially with unequal cell sizes, can create false alarms.",
  """**Levene's test** across the four cells:

```{r a15c, comment=""}
car::leveneTest(help_intent ~ condition * fg, data = survey)
```""",
  "Levene's p-value is .36: no evidence of unequal spreads.",
  "Use robust standard errors in a regression version of the model."),
A("Unequal cell sizes are handled",
  "Cells hold different numbers of students (here 120 to 180).",
  "With unequal cells, the order of the factors changes the usual (Type I) results.",
  """Count the students in each cell:

```{r a15d, comment=""}
table(survey$condition, survey$fg)
```""",
  "Unequal, so we used **Type II** sums of squares (`car::Anova(..., type = 2)`), which don't depend on order.",
  "Use Type II (or Type III with proper contrasts)."),
A("Sphericity (repeated measures only)",
  "With three or more time points, the changes between every pair of times (before→after, after→6 months, before→6 months) have similar spreads.",
  "If some changes are much more variable than others, the F-test acts as if it had more information than it does, and raises false alarms. Like a ruler whose markings are evenly spaced on one end and stretched on the other.",
  """**Mauchly's test** checks it (p below .05 = sphericity broken):

```{r a15e, comment=""}
summary(rm_fit)$sphericity.tests
summary(rm_fit)$pval.adjustments[, c("GG eps", "Pr(>F[GG])")]
```""",
  "**Broken!** Mauchly's test is clearly significant. So we use the **Greenhouse–Geisser** correction (\"GG eps\" of about 0.64 shrinks the degrees of freedom). Even after the correction, both the time effect and the condition × time interaction stay clearly significant.",
  "Report the Greenhouse–Geisser-corrected results (afex does this automatically), or use a multilevel model, which doesn't assume sphericity."),
], "the two-way ANOVA's assumptions hold. Sphericity failed for the repeated-measures ANOVA, so we report the corrected results, and the conclusion still stands.")
 + "\n\n::: {.qstep}\n**Follow-ups**: compare time points **within each condition**, with a correction for several tests: `pairs(emmeans(rm_fit, ~ time | condition), adjust = \"holm\")`.\n:::")]

# ---------------- Ch16 logistic (replace page 7)
W["16"] = [("page", "Page 7: Check the assumptions", card("✅ Check the assumptions: logistic regression", [
A("A yes/no outcome",
  "The outcome has exactly two categories, coded 1 (yes) and 0 (no).",
  "Logistic regression models the chance of \"yes.\" With more categories you need a different model.",
  """```{r a16a, comment=""}
table(d$sought_help)
```""",
  "Only 0s and 1s.",
  "Three or more ordered categories: ordinal regression. Unordered: multinomial regression."),
ind("a16b"),
A("Straight line on the log-odds scale",
  "Each number predictor changes the log-odds (the model's internal scale) at a steady rate.",
  "If the real pattern curves, the odds ratio misdescribes the effect, too strong in one range and too weak in another.",
  """The **Box–Tidwell test** adds a \"bend\" term (x × log x) for each number predictor. A significant bend = not linear.

```{r a16c, comment=""}
db <- d
db$s_bend <- db$stigma_pre * log(db$stigma_pre)
db$f_bend <- db$family_support * log(db$family_support)
bt <- glm(sought_help ~ condition + stigma_pre + family_support + s_bend + f_bend,
          family = binomial, data = db)
round(coef(summary(bt))[c("s_bend", "f_bend"), ], 3)
```""",
  "Neither bend term is significant (p-values .77 and .73), so the straight-line assumption holds.",
  "Add a curve term or split the predictor into groups."),
A("Enough yes and no cases",
  "Rule of thumb: at least **10 of the rarer outcome per predictor**.",
  "Too few events and the odds ratios become huge and unstable, like judging a basketball player from three shots.",
  "Count the rarer outcome (above): it's the 1s.",
  "179 students sought help, for 3 predictors: about 60 per predictor.",
  "Use fewer predictors or penalized (Firth) logistic regression."),
A("No multicollinearity",
  "The predictors aren't near-copies of each other.",
  "Overlapping predictors make each odds ratio unstable, because the model can't tell which one deserves the credit.",
  """```{r a16d, comment=""}
car::vif(fit)
```""",
  "All VIFs are about 1.0.",
  "Drop or combine overlapping predictors."),
A("No overly influential students",
  "No single student changes the results much.",
  "One unusual student can tilt the curve.",
  """```{r a16e, comment=""}
max(cooks.distance(fit))
```""",
  "The biggest Cook's distance is about 0.01, far below 1.",
  "Check for data errors; report results with and without the student."),
], "logistic regression's assumptions hold. **Not needed here:** unlike ordinary regression, logistic regression does **not** assume normal residuals or equal spread (homoscedasticity)."))]

# ---------------- Ch17 ANCOVA
W["17"] = [("after", "Why ANCOVA here?", card("✅ Check the assumptions: ANCOVA", [
A("The covariate was measured before the program",
  "The \"before\" score can't have been changed by the program.",
  "If the program changed the covariate, adjusting for it would remove part of the program's own effect, like judging a diet by weight after subtracting the weight that was lost.",
  "Check the design: when was it measured?",
  "Stigma before was measured before the program started.",
  "Don't use that variable as a covariate."),
A("Linear link between covariate and outcome",
  "Before and after scores relate in a straight line.",
  "ANCOVA adjusts with a straight line. A curve would be adjusted wrongly.",
  """```{r a17a, comment=""}
cor(survey$stigma_pre, survey$stigma_post, use = "complete.obs")
```""",
  "A clear straight-line link (correlation about 0.55), and the scatterplot shows no curve.",
  "Add a curve term for the covariate."),
A("Homogeneity of regression slopes",
  "The before→after line has the **same slope** in both groups.",
  "ANCOVA compares the groups at the same \"before\" score. If the lines aren't parallel, the gap depends on where you look, so one number can't describe it. Like comparing two runners whose lead keeps changing during the race.",
  """Add the interaction and test it (we want it **not** significant):

```{r a17b, comment=""}
m3 <- lm(stigma_post ~ condition * stigma_pre, data = survey)
round(coef(summary(m3))["conditionCRMHL:stigma_pre", ], 3)
```""",
  "The interaction p-value is .92: the slopes are parallel.",
  "Report the interaction model and describe the effect at several \"before\" values."),
A("Equal spread of residuals (homoscedasticity)",
  "The residuals have similar spread across groups and predicted values.",
  "Unequal spread (heteroscedasticity) makes the standard errors wrong.",
  """```{r a17c, comment=""}
lmtest::bptest(m2)
```""",
  "Breusch–Pagan p-value .88: no evidence of heteroscedasticity.",
  "Use robust standard errors."),
ind("a17d"),
A("Roughly normal residuals",
  "The residuals pile up in a rough bell shape.",
  "For the p-values; with hundreds of students it barely matters.",
  "Q-Q plot of `resid(m2)`, as in Chapter 14.",
  "Close to the line.",
  "Use a bootstrap."),
], "all ANCOVA assumptions hold, apart from the usual school clustering."))]

# ---------------- Ch19 resampling
W["19"] = [("after", "Why the bootstrap here?", card("✅ Check the assumptions: bootstrap and permutation tests", [
A("Independence (still needed!)",
  "Each row is an independent draw. Resampling does **not** remove this assumption.",
  "The bootstrap resamples **rows**, pretending each is an independent student. If schoolmates are alike, the bootstrap underestimates uncertainty just like a formula would.",
  """```{r a19a, comment=""}
length(unique(survey$school_id))
```""",
  "Students are grouped in 20 schools, so plain bootstraps are a bit too confident.",
  "Resample **whole schools** (a cluster bootstrap), or use a multilevel model (Chapter 20)."),
A("The sample represents the population",
  "Your sample looks like the population, so resampling it mimics drawing new samples.",
  "The bootstrap treats your sample as the population. A weird or tiny sample gives a weird answer, like guessing a whole pizza's toppings from one corner slice.",
  "Check the design and size: 600 students from 20 schools.",
  "Large enough, from one district.",
  "Collect more or better data; small samples (under about 20) make bootstraps unreliable."),
A("Exchangeability (permutation tests)",
  "If the program did nothing, the condition labels could be swapped between students without changing anything.",
  "The permutation test works by shuffling labels. If labels were assigned to whole schools, shuffling them between individual students mimics a different study.",
  "Check how labels were assigned: here, whole schools got the program.",
  "Shuffling individual students' labels is a simplification. Shuffling **whole schools'** labels would match the real design.",
  "Permute at the level where the treatment was assigned (schools)."),
A("Not needed: normality",
  "Bootstraps and permutation tests don't assume bell-shaped data.",
  "That's their main advantage for skewed data like counselor visits or medians.",
  "Nothing to check.",
  "—",
  "—"),
], "resampling frees you from the bell curve, but not from independence. School clustering still matters here."))]

# ---------------- Ch20 multilevel
W["20"] = [("after", "Why a multilevel model here?", card("✅ Check the assumptions: multilevel model", [
A("Independence between schools",
  "Students within a school can be alike (that's what the model handles), but **schools** must be independent of each other.",
  "The model fixes within-school dependence, but if schools share something extra (same district office, same counselor), there's another hidden layer.",
  """```{r a20a, comment=""}
VarCorr(m)   # spread between schools and within schools
```""",
  "Schools are separate. The school SD (0.16) is small next to the student SD (0.68): about 5% of the spread is between schools.",
  "Add another level (for example, districts)."),
A("Roughly normal residuals at both levels",
  "Students' residuals **and** the schools' random effects (each school's bump up or down) are roughly bell-shaped.",
  "The model's uncertainty estimates assume it. Mostly matters with few schools.",
  """Q-Q plots of both:

```{r a20b, fig.height=2.6}
qq <- rbind(data.frame(level = "Students", r = resid(m)),
            data.frame(level = "Schools", r = ranef(m)$school_id[, 1]))
ggplot(qq, aes(sample = r)) + stat_qq(alpha = 0.4) +
  stat_qq_line(colour = "red") + facet_wrap(~level, scales = "free")
```""",
  "Both are close to the line.",
  "Use robust standard errors or a bootstrap at the school level."),
A("Equal spread of residuals (homoscedasticity)",
  "Students' residuals have similar spread in every school.",
  "If some schools are far more variable, the model's single residual SD misdescribes them (heteroscedasticity).",
  """**Levene's test** on the residuals, by school:

```{r a20c, comment=""}
car::leveneTest(resid(m) ~ factor(m@frame$school_id))
```""",
  "No evidence that spreads differ by school (p-value above .05).",
  "Model the spread by school (`nlme::lme` with `weights =`)."),
A("Enough schools",
  "There are enough groups to estimate how much schools differ. Rough guide: at least about 20.",
  "With only a handful of schools, the between-school spread (and so the program's uncertainty) is poorly estimated, like judging a league from three teams.",
  """```{r a20d, comment=""}
length(unique(survey$school_id))
```""",
  "20 schools: just enough. That's why lmerTest uses only about 18 degrees of freedom for the program effect: the real sample size for it is the schools.",
  "Use small-sample corrections (Kenward–Roger) or a Bayesian model."),
], "the multilevel model's assumptions hold, and it fixes the independence problem that the earlier chapters only flagged."))]

# ---------------- Ch21
W["21"] = [
("after", "Why multiple imputation here?", card("✅ Check the assumptions: multiple imputation", [
A("Missing at random (MAR)",
  "Whether an answer is missing can depend on things you **measured**, but not on the missing value itself.",
  "Imputation predicts missing values from what you know. If students skipped a question **because** of their (unseen) answer, no prediction can recover it. Like guessing a test score for a student who skipped the test because they'd fail.",
  """MAR can't be proven, but you can see what predicts missingness:

```{r a21a, comment=""}
round(summary(glm(skipped ~ family_support + condition + stigma_post,
                  family = binomial, data = pres))$coef, 3)
```""",
  "Family support and condition predict who skipped willingness. That's MAR-friendly, **as long as** those variables are in the imputation model, and they are.",
  "Do a sensitivity analysis: see how results change if the missing values were systematically higher or lower."),
A("A good imputation model",
  "The imputation model includes the analysis variables and the variables that predict missingness.",
  "Leaving out a variable makes imputed values unrelated to it, which weakens real relationships.",
  "Check the variables passed to `mice()`.",
  "It includes condition, family support, stigma before and after, knowledge and first-gen status.",
  "Add the missing predictors to the imputation model."),
A("Enough imputations",
  "Enough completed datasets to capture the uncertainty.",
  "Too few imputations give results that change each time you run them.",
  "Check `m =` in `mice()`.",
  "20 imputations: plenty for about 5% missing data.",
  "Increase `m`."),
], "multiple imputation is appropriate, under the (untestable but plausible) MAR assumption.")),
("after", "Why confirmatory factor analysis (CFA) here?", card("✅ Check the assumptions: CFA", [
A("The model fits the data",
  "One hidden \"stigma\" factor explains why the four items go together.",
  "If the items actually measure two different things, forcing one factor gives a misleading score.",
  """**Fit indices** compare the model with the data. Good fit: CFI (comparative fit index) ≥ .95, RMSEA (root mean square error of approximation) ≤ .06, SRMR (standardized root mean square residual) ≤ .08.

```{r a21b, comment=""}
round(fitMeasures(cfa_fit, c("cfi", "rmsea", "srmr")), 3)
```""",
  "CFI 1.00, RMSEA 0.00, SRMR .004: excellent fit for one factor.",
  "Try a two-factor model, or drop items that don't fit."),
A("Items treated as continuous",
  "The default estimator treats the 1–5 answers as continuous numbers.",
  "With few answer options or lopsided answers, treating them as continuous can distort the loadings.",
  """```{r a21c, comment=""}
table(survey$stig1)
```""",
  "Five options, all used (though few 5s). Treating them as continuous is acceptable.",
  "Declare the items as ordered: `cfa(..., ordered = TRUE)`."),
A("Enough students and independence",
  "A rough guide is at least 200 people; each person answers independently.",
  "Small samples give unstable loadings and fit indices.",
  "Count the complete answers.",
  "About 550 students: plenty. (Schools again bend independence slightly.)",
  "Collect more data; use a multilevel CFA for clustering."),
], "the one-factor stigma measure is well supported.")),
("after", "Why SEM here?", card("✅ Check the assumptions: SEM and mediation", [
A("The right order of causes",
  "The program comes before stigma, and stigma before willingness, in time.",
  "A mediation chain claims X changes M, which changes Y. If M actually comes after Y, the story is backwards.",
  "Check the design: the program came first and was randomized; stigma and willingness were measured afterwards, at the same time.",
  "The program → stigma link is causal (randomized). The stigma → willingness link is measured at the same time, so its direction is an assumption.",
  "Measure the mediator before the outcome in future studies."),
A("No hidden common cause of mediator and outcome",
  "Nothing unmeasured drives both stigma and willingness.",
  "If, say, a supportive friend lowers stigma **and** raises willingness, the indirect effect is overstated. Randomizing the program doesn't protect this link.",
  "Can't be tested with the data. Think about plausible common causes and include them.",
  "Family support, a likely common cause, is measured and can be added.",
  "Add measured confounders; run a sensitivity analysis."),
A("The model fits, and missing data are MAR",
  "The model matches the data, and FIML (full information maximum likelihood, which uses all available answers) assumes data are missing at random.",
  "A poorly fitting model gives misleading paths; data missing for reasons tied to the missing values bias FIML just like imputation.",
  """```{r a21d, comment=""}
round(fitMeasures(sem_fit, c("cfi", "rmsea", "srmr")), 3)
```""",
  "CFI 1.00, RMSEA 0.00, SRMR .005: all well inside the cut-offs (CFI ≥ .95, RMSEA ≤ .06, SRMR ≤ .08), so the model fits.",
  "Revise the model based on theory, not just fit."),
], "the program → stigma part is solid; the stigma → willingness part rests on assumptions about order and hidden causes, so describe the indirect effect cautiously.")),
]

# ---------------- Ch22 Bayesian
W["22"] = [("after", "Why a Bayesian analysis here?", card("✅ Check the assumptions: Bayesian analysis", [
A("The likelihood fits the data",
  "The model for the data matches how the data were produced. Here: each student either sought help or not, with some chance (a binomial model).",
  "Bayes' rule is only as good as the model inside it. The wrong model gives a confident wrong answer.",
  """```{r a22a, comment=""}
table(survey$sought_help)
```""",
  "Yes/no outcomes, so the binomial model fits.",
  "Choose a model that matches the data (for example, a normal model for scores)."),
ind("a22b"),
A("A sensible prior, checked for sensitivity",
  "The prior (your belief before the data) is reasonable, and the conclusion doesn't hinge on it.",
  "With little data, the prior can steer the answer. A **sensitivity check** tries different priors to make sure the data, not the prior, are talking.",
  """Compare the posterior mean for control schools under a flat prior and an \"about 40%\" prior:

```{r a22c, comment=""}
c(flat    = (1 + sum(ctl)) / (2 + length(ctl)),
  earlier = (8 + sum(ctl)) / (20 + length(ctl)))
```""",
  "Both priors give nearly the same answer (about 25% vs 26%): with 280 students, the data dominate.",
  "Report results under several priors and explain the differences."),
], "the Bayesian results are trustworthy, with the usual caveat about school clustering."))]
