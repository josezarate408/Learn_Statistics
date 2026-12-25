## Page: Test-by-test checklist

:::: {.qpage}
::: {.qstep}
Each test adds its own assumptions to the basic four. Tap a test to see its checklist: what to check, and what to do if it fails.

**Don't worry if many of these tests are new.** Most of them come later in the book (each card says which chapter). This page is a **reference** you'll come back to: every later chapter sends you here with a link. For now, open one or two cards to get a feel for them, and tap any underlined word for a quick definition.
:::

<details class="deeper">
<summary>Pearson correlation (Chapter 5)</summary>

- **Linear.** As one variable goes up, the other goes up (or down) at a steady rate, not in a curve. *If it fails:* Use **Spearman's** correlation, or describe the curve (Chapter 6 fits curves).
- **No extreme outliers.** No single student sits far away from everyone else. *If it fails:* Check the point is a real value (not a typo, Chapter 0.4). If it's real, report Spearman or report *r* with and without it.
- **Independence.** Each student appears once, and students don't influence each other. *If it fails:* Use a multilevel model (Chapter 27) when you need an honest p-value.
- **Roughly normal, only for the p-value.** Both variables are roughly bell-shaped. This matters only for `cor.test()`'s p-value and confidence interval, not for *r* itself. *If it fails:* Use Spearman, or a bootstrap confidence interval (Chapter 26).

</details>

<details class="deeper">
<summary>Confidence intervals (Chapter 9)</summary>

- **A random (representative) sample.** The students in the data are a fair picture of the students you want to talk about. *If it fails:* Say who the results apply to, or weight the data to match the population.
- **Independence.** Students don't influence each other's answers. *If it fails:* A multilevel model (Chapter 27) gives an honest, wider interval.
- **The average behaves like a bell curve.** If you drew many samples, their averages would pile up in a bell shape. This is true when the data are roughly symmetric **or** the sample is large (the central limit theorem). *If it fails:* Use the **bootstrap** (Chapters 9 and 26).
- **For a percentage.** At least about **10 "yes" and 10 "no"** answers. *If it fails:* Use the Wilson interval, which `prop.test()` gives you.

</details>

<details class="deeper">
<summary>The three t-tests (Chapters 11–12)</summary>

- **Independence.** No student's answer affects another's. One row per student, and no hidden groups of people who are alike. *If it fails:* Use a **multilevel model** that knows students are grouped in schools (Chapter 27). It gives honest, wider uncertainty.
- **Roughly normal, but of the right thing.** **One-sample:** the scores. **Paired:** each student's **change** (after − before). **Independent:** the scores in each group. *If it fails:* Use a rank-based test (next page).
- **Equal spreads (only for the independent t-test).** The two groups have similar spreads. Unequal spreads are called **heteroscedasticity**. *If it fails:* Nothing to switch: Welch's t-test is R's default in `t.test()`.
- **No extreme outliers.** No value is wildly far from the rest. *If it fails:* Rank-based tests (next page).

</details>

<details class="deeper">
<summary>Independent t-test (Chapter 12)</summary>

- **Independence.** No student's answer affects another's. One row per student, and no hidden groups of people who are alike. *If it fails:* Use a **multilevel model** that knows students are grouped in schools (Chapter 27). It gives honest, wider uncertainty.
- **Roughly normal scores in each group.** Within each group, stigma scores pile up in a rough bell shape, without strong lopsidedness (skew). *If it fails:* With small, skewed groups, use the rank-based **Wilcoxon test** (Chapter 19).
- **Equal spreads (homogeneity of variance).** The two groups have about the same spread (SD, standard deviation). When spreads differ, statisticians call it **heteroscedasticity** ("unequal scatter"). *If it fails:* Nothing to switch: R's `t.test()` already runs Welch's t-test by default.
- **No extreme outliers.** No student is wildly far from the rest of their group. *If it fails:* Check for typos; if the values are real, use a rank-based test.

</details>

<details class="deeper">
<summary>One-way ANOVA (Chapter 13)</summary>

- **Independence.** No student's answer affects another's. One row per student, and no hidden groups of people who are alike. *If it fails:* Use a **multilevel model** that knows students are grouped in schools (Chapter 27). It gives honest, wider uncertainty.
- **Roughly normal residuals.** A **residual** is each student's distance from their own group's mean. Those distances should pile up in a rough bell shape. *If it fails:* For small, skewed groups use **Kruskal–Wallis**, `kruskal.test()`, which uses ranks.
- **Equal spreads in every group (homogeneity of variance).** Each group has about the same spread. Unequal spreads are **heteroscedasticity**. *If it fails:* Report **Welch's ANOVA** and use the Games–Howell follow-up instead of Tukey.

</details>

<details class="deeper">
<summary>Two-way, factorial, repeated-measures and mixed ANOVA (Chapters 15–18)</summary>

- **Independence.** No student's answer affects another's. One row per student, and no hidden groups of people who are alike. *If it fails:* Use a **multilevel model** that knows students are grouped in schools (Chapter 27). It gives honest, wider uncertainty.
- **Roughly normal residuals.** Each student's distance from their cell's mean piles up in a rough bell shape. *If it fails:* Use a rank-based or bootstrap approach.
- **Equal spreads in every cell (homogeneity of variance).** All four condition × generation cells have similar spreads. Unequal spreads are **heteroscedasticity**. *If it fails:* Use robust standard errors in a regression version of the model.
- **Unequal cell sizes are handled.** Cells hold different numbers of students (here 120 to 180). *If it fails:* Use Type II (or Type III with proper contrasts).
- **Sphericity (repeated measures only).** With three or more time points, the changes between every pair of times (before→after, after→6 months, before→6 months) have similar spreads. *If it fails:* Report the Greenhouse–Geisser-corrected results (afex does this automatically), or use a multilevel model for the repeated measures, which doesn't assume sphericity.

</details>

<details class="deeper">
<summary>Linear regression (Chapter 6)</summary>

- **L — Linear.** Each number predictor relates to the outcome in a straight line, not a curve. *If it fails:* Add a curve term, like `I(stigma_post^2)`, or transform the predictor.
- **Independence.** No student's answer affects another's. One row per student, and no hidden groups of people who are alike. *If it fails:* Use a **multilevel model** that knows students are grouped in schools (Chapter 27). It gives honest, wider uncertainty.
- **N — Normal residuals.** The residuals (each student's miss) pile up in a rough bell shape. *If it fails:* Use robust standard errors or a bootstrap (Chapter 26).
- **E — Equal spread (homoscedasticity).** The residuals have the same spread at every predicted value. The opposite, **heteroscedasticity**, looks like a **funnel** in the residual plot: narrow on one side, wide on the other. *If it fails:* Use **robust (heteroscedasticity-consistent) standard errors**, the **HC3** type recommended by research: `lmtest::coeftest(fit2, vcov = sandwich::vcovHC(fit2, type = "HC3"))`. Here they barely change anything (the program's p-value stays about .006), another sign that spreads are fine.
- **No multicollinearity.** The predictors aren't near-copies of each other. *If it fails:* Don't drop a predictor just because its VIF passes a cut-off. A high VIF only means that slope is less precise (wider confidence interval). Drop or combine predictors only if they truly measure the same thing.
- **No overly influential students.** No single student pulls the line much by themselves. *If it fails:* Check the student's data for errors, and report results with and without them.

</details>

<details class="deeper">
<summary>Logistic regression (Chapter 23)</summary>

- **A yes/no outcome.** The outcome has exactly two categories, coded 1 (yes) and 0 (no). *If it fails:* Three or more ordered categories: ordinal regression. Unordered: multinomial regression.
- **Independence.** No student's answer affects another's. One row per student, and no hidden groups of people who are alike. *If it fails:* Use a **multilevel model** that knows students are grouped in schools (Chapter 27). It gives honest, wider uncertainty.
- **Straight line on the log-odds scale.** Each number predictor changes the log-odds (the model's internal scale) at a steady rate. *If it fails:* Add a curve term or split the predictor into groups.
- **Enough yes and no cases.** A popular rule of thumb: at least **10 of the rarer outcome per predictor** ("events per variable"). Treat it as a rough guide only: simulation research found weak support for the exact number 10, and total sample size and separation (a predictor that perfectly splits yes from no) matter too. *If it fails:* Use fewer predictors or penalized (Firth) logistic regression.
- **No multicollinearity.** The predictors aren't near-copies of each other. *If it fails:* Drop or combine overlapping predictors.
- **No overly influential students.** No single student changes the results much. *If it fails:* Check for data errors; report results with and without the student.

</details>

<details class="deeper">
<summary>Chi-square and proportion tests (Chapters 11 and 20)</summary>

- **Independence.** Every student lands in exactly one cell of the table, and students don't influence each other. *If it fails:* Use a multilevel logistic model (Chapters 23 and 27).
- **Big enough expected counts.** If nothing were going on, how many students would each cell be **expected** to hold? The classic guide (Cochran's rule): **no more than 20% of cells below 5, and none below 1**. Many textbooks simplify this to "every cell at least 5," which is stricter than needed. *If it fails:* Use **Fisher's exact test**, `fisher.test(tab)`, which works with any counts, or combine small categories when that makes sense.
- **Separate groups, not the same people twice.** The groups being compared are different students. *If it fails:* For before/after yes-no data, use **McNemar's test**, `mcnemar.test()`.

</details>

<details class="deeper">
<summary>ANCOVA (Chapter 14)</summary>

- **The covariate was measured before the program.** The "before" score can't have been changed by the program. *If it fails:* Don't use that variable as a covariate.
- **Linear link between covariate and outcome.** Before and after scores relate in a straight line. *If it fails:* Add a curve term for the covariate.
- **Homogeneity of regression slopes.** The before→after line has the **same slope** in both groups. *If it fails:* Report the interaction model and describe the effect at several "before" values.
- **Equal spread of residuals (homoscedasticity).** The residuals have similar spread across groups and predicted values. *If it fails:* Use HC3 robust standard errors: `lmtest::coeftest(m2, vcov = sandwich::vcovHC(m2, type = "HC3"))`.
- **Independence.** No student's answer affects another's. One row per student, and no hidden groups of people who are alike. *If it fails:* Use a **multilevel model** that knows students are grouped in schools (Chapter 27). It gives honest, wider uncertainty.
- **Roughly normal residuals.** The residuals pile up in a rough bell shape. *If it fails:* Use a bootstrap.

</details>

<details class="deeper">
<summary>Bootstrap and permutation (Chapter 26)</summary>

- **Independence (still needed!).** Each row is an independent draw. Resampling does **not** remove this assumption. *If it fails:* Resample **whole schools** (a cluster bootstrap), or use a multilevel model (Chapter 27).
- **The sample represents the population.** Your sample looks like the population, so resampling it mimics drawing new samples. *If it fails:* Collect more or better data; small samples (under about 20) make bootstraps unreliable.
- **Exchangeability (permutation tests).** If the program did nothing, the condition labels could be swapped between students without changing anything. *If it fails:* Permute at the level where the treatment was assigned (schools).
- **Not needed.** Bootstraps and permutation tests don't assume bell-shaped data. *If it fails:* nothing to check.

</details>

<details class="deeper">
<summary>Multilevel models (Chapter 27)</summary>

- **Independence between schools.** Students within a school can be alike (that's what the model handles), but **schools** must be independent of each other. *If it fails:* Add another level (for example, districts).
- **Roughly normal residuals at both levels.** Students' residuals **and** the schools' random effects (each school's bump up or down) are roughly bell-shaped. *If it fails:* Use robust standard errors or a bootstrap at the school level.
- **Equal spread of residuals (homoscedasticity).** Students' residuals have similar spread in every school. *If it fails:* Model the spread by school (`nlme::lme` with `weights =`).
- **Enough schools.** There are enough groups (schools) for the model to learn how much schools differ. *If it fails:* With very few schools (under about 10), consider a fixed-effects model or a Bayesian multilevel model.

</details>

<details class="deeper">
<summary>Imputation, CFA and SEM (Chapter 28)</summary>

- **Missing at random (MAR).** Whether an answer is missing can depend on things you **measured**, but not on the missing value itself. *If it fails:* Do a sensitivity analysis: see how results change if the missing values were systematically higher or lower.
- **A good imputation model.** The imputation model includes the analysis variables and the variables that predict missingness. *If it fails:* Add the missing predictors to the imputation model.
- **Enough imputations.** Enough completed datasets that the results don't change when you rerun. *If it fails:* Increase `m` in `mice()`.
- **The model fits the data.** One hidden "stigma" factor explains why the four items go together. *If it fails:* Try a two-factor model, or drop items that don't fit.
- **Items treated as continuous.** The default estimator treats the 1–5 answers as continuous numbers. *If it fails:* Report the ordered-category model (`ordered = TRUE`).
- **Enough students and independence.** A rough guide is at least 200 people; each person answers independently. *If it fails:* Collect more data; use a multilevel CFA for clustering.
- **The right order of causes.** The program comes before stigma, and stigma before willingness, in time. *If it fails:* Measure the mediator before the outcome in future studies.
- **No hidden common cause of mediator and outcome.** Nothing unmeasured drives both stigma and willingness. *If it fails:* Add measured confounders; run a sensitivity analysis.
- **The model fits, and missing data are MAR.** The model matches the data, and FIML (full information maximum likelihood, which uses all available answers) assumes data are missing at random. *If it fails:* Revise the model based on theory, not just fit.

</details>

<details class="deeper">
<summary>Bayesian analysis (Chapter 29)</summary>

- **The likelihood fits the data.** The model for the data matches how the data were produced. Here: each student either sought help or not, with some chance (a binomial model). *If it fails:* Choose a model that matches the data (for example, a normal model for scores).
- **Independence.** No student's answer affects another's. One row per student, and no hidden groups of people who are alike. *If it fails:* Use a **multilevel model** that knows students are grouped in schools (Chapter 27). It gives honest, wider uncertainty.
- **A sensible prior, checked for sensitivity.** The prior (your belief before the data) is reasonable, and the conclusion doesn't hinge on it. *If it fails:* Report results under several priors and explain the differences.

</details>

::::
