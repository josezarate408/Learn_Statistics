# Topic outlines from JZ (cover every topic, in own words; ignore the source's numbers)

## Ch4 Graphs — DONE (first pass)
ggplot2 intro; anatomy of a plot; geoms; aesthetics; anatomy of ggplot(); stats and geoms; avoiding overplotting; saving graphs; quick tutorial; scatterplots (simple, adding a line, grouped); histograms (spotting problems); boxplots; density plots; graphing means (bar charts + error bars; line graphs); themes and options.

## Ch10 Exploring assumptions (new chapter, after Ch9) — IN PROGRESS
What are assumptions; assumptions of parametric data; packages; normality (visual; numbers; groups); Shapiro–Wilk (in R; reporting); homogeneity of variance (Levene; reporting; Hartley's Fmax); correcting problems (outliers; non-normality and unequal variances; transforming in R; when it all goes wrong); summary. Remove assumption cards from other chapters; leave one-line pointers.

## Ch5 Pearson correlation
Looking at relationships; measuring relationships: covariance, standardization and r, significance of r, confidence intervals for r, causality warning; data entry for correlation; bivariate correlation: packages, general procedure in R, Pearson, Spearman, Kendall's tau, bootstrapping correlations, biserial and point-biserial; (partial, semi-partial -> Ch7); comparing correlations (independent rs; dependent rs); effect size; how to report.

## Ch7 Partial correlation
Theory behind part and partial correlation; partial correlation in R; semi-partial (part) correlations.

## Ch6 Linear regression
Intro: straight lines; least squares; goodness of fit (sums of squares, R, R²); assessing individual predictors; packages; general procedure in R; interpreting simple regression (overall fit; parameters; using the model); multiple regression basics (example; SS, R, R²; parsimony-adjusted fit: adjusted R², AIC; methods: hierarchical, forced entry, stepwise); accuracy: diagnostics (outliers, influential cases) and generalization (cross-validation, sample size); things to think about before; running the basic model; interpreting; comparing models; testing accuracy: outliers and influence, independence (Durbin–Watson), multicollinearity (VIF), residual assumptions, violations; robust regression with bootstrapping; reporting multiple regression; categorical predictors: dummy coding, regression with dummy variables.

## Ch18 Logistic regression
Background; principles; log-likelihood; deviance; R and R² (Hosmer–Lemeshow, Cox–Snell, Nagelkerke); information criteria (AIC, BIC); z-statistic; odds ratio; methods; assumptions; incomplete information; complete separation; packages; worked example (prepare data; main analysis; model 1 one predictor; model 2 two predictors; casewise diagnostics; effect size); reporting; testing multicollinearity; linearity of the logit; multinomial logistic regression (running; interpreting).

## Ch12 Two-sample (comparing two means)
Packages; looking at differences: error bars for repeated measures (sampling distributions and SE; grand mean; adjustment factor; adjusted values); the t-test: rationale; t-test as a general linear model; assumptions (pointer); independent t-test: equation explained, doing it in R; dependent t-test: problem with error bars for repeated measures, equation explained, in R; between groups or repeated measures?

## Ch13 One-way ANOVA
Theory: inflated error rates; interpreting F; ANOVA as regression; logic of the F-ratio; total SS; model SS; residual SS; mean squares; the F-ratio; assumptions: homogeneity of variance, is ANOVA robust? (pointer + brief); planned contrasts: choosing contrasts, defining contrasts with weights, non-orthogonal comparisons, standard contrasts, polynomial contrasts (trend analysis); post hoc procedures: Type I and II error rates, violations of assumptions, summary of post hoc procedures; one-way ANOVA in R: packages, general procedure, entering data, exploring the data, main analysis, planned contrasts in R, post hoc tests in R; effect size; reporting.

## NEW chapter: ANCOVA (place right after One-way ANOVA; final numbering decided once all outlines are in)
What is ANCOVA; assumptions and issues: independence of covariate and treatment effect, homogeneity of regression slopes; ANCOVA in R: packages, general procedure, entering data, exploring the data, are predictor and covariate independent?, fitting the model, interpreting the main model, planned contrasts, interpreting the covariate, post hoc tests, plots, final remarks, testing homogeneity of regression slopes; robust ANCOVA; effect size; reporting. (Move the ANCOVA material out of Bias & causation.)

## Two-way ANOVA chapter (from the "Factorial ANOVA (GLM 3)" outline; the separate Factorial ANOVA chapter extends to three factors)
Theory (independent design): factorial designs; factorial ANOVA as regression: example with two IVs, extending the regression model; behind the scenes: total SS, model SS (split into A, B, A×B), residual SS, F-ratios; in R: packages, general procedure, entering data, exploring the data, choosing contrasts, fitting the model, interpreting, interpreting contrasts, simple effects analysis, post hoc analysis, overall conclusions, plots; interpreting interaction graphs; robust factorial ANOVA; effect sizes; reporting two-way ANOVA.

## Repeated-measures ANOVA chapter (GLM 4)
Intro to repeated-measures designs; sphericity: what it is, how it's measured, assessing severity (epsilon), effect of violating, what to do (GG/HF corrections, MANOVA, multilevel); theory of one-way RM ANOVA: total SS, within-participant SS, model SS, residual SS, mean squares, F-ratio, between-participant SS; one-way RM in R: packages, general procedure, entering data (long vs wide), exploring, choosing contrasts, two ways to analyse (ANOVA with sphericity correction vs multilevel model), robust one-way RM ANOVA; effect sizes for RM; reporting one-way RM; factorial RM designs: entering data, exploring, setting contrasts, factorial RM ANOVA, factorial RM as a GLM, robust factorial RM; effect sizes; reporting factorial RM. (Also keep Friedman test and the mixed design.)

## NEW chapter: Mixed designs (GLM 5) — after Repeated measures
Mixed designs; a worked example with a between factor and two within factors (our data: condition × time, plus a second within or between factor); entering and exploring data: packages, general procedure, entering data (long format), exploring; mixed ANOVA; mixed designs as a GLM: setting contrasts, building the model, each main effect, each two-way interaction, the three-way interaction, conclusions; effect sizes; reporting mixed ANOVA; robust analysis for mixed designs.

## NEW chapter: Non-parametric tests
When to use them; packages; Wilcoxon rank-sum (theory; data and provisional analysis; running in R; output; effect size; writing results); Wilcoxon signed-rank (theory; in R; output; effect size; writing); Kruskal–Wallis (theory; data; in R; output; post hoc tests; Jonckheere–Terpstra trend test; effect size; writing); Friedman's ANOVA (theory; data; in R; output; post hoc tests; effect size; writing). (Move rank-test pages here from the t-test chapters; Friedman moves here from Repeated measures.)

## NEW chapter: MANOVA
When to use MANOVA; similarities to and differences from ANOVA; words of warning; the example (our data: condition on stigma, knowledge and willingness together); theory: intro to matrices, important matrices (SSCP: hypothesis H, error E, total T), worked example by hand, principle of the test statistic (eigenvalues); practical issues: assumptions and how to check (multivariate normality, homogeneity of covariance matrices / Box's M), choosing a test statistic (Pillai, Wilks, Hotelling, Roy), follow-up analysis; MANOVA in R: packages, general procedure, entering data, exploring, setting contrasts, the model, follow-up univariate tests, contrasts; robust MANOVA; reporting; follow-up with discriminant analysis; reporting discriminant analysis; final interpretation; univariate ANOVA or discriminant analysis?

## NEW chapter: Exploratory factor analysis and reliability
When to use factor analysis; factors: graphical and mathematical representation, factor scores, choosing a method, communality, factor analysis vs PCA, theory behind PCA, extraction (eigenvalues, scree plot), rotation; research example: sample size, correlations between variables (KMO, Bartlett), distribution of data; running in R: packages, initial preparation, extraction, rotation, factor scores, summary; reporting factor analysis; reliability: measures, interpreting Cronbach's alpha (cautions; also omega), reliability in R, interpreting output, reporting. (Our survey has only 4 stigma items; use a larger item set, e.g. psych's built-in bfi personality items, or a simulated school-climate scale. Move alpha/CFA material from Missing data & measurement as needed.)

## Multilevel linear models chapter (expand existing)
Hierarchical data; intraclass correlation; benefits; theory: example, fixed vs random coefficients; the multilevel model: assessing fit and comparing models (−2LL, AIC, BIC, likelihood-ratio tests), types of covariance structures; practical issues: assumptions, sample size and power, centring variables (grand-mean vs group-mean); in R: packages, entering data, picturing, ignoring structure (ANOVA; ANCOVA), assessing the need for a multilevel model, adding fixed effects, random slopes, interaction term; growth models: growth curves (polynomials), example (stigma before/after/follow-up), restructuring data (wide to long), basic model, time as fixed effect, random slopes, covariance structure, comparing models, higher-order polynomials, further analysis; how to report.
