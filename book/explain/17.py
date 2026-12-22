E = [
("motivation <- rnorm(n)", [
 "This code builds a fake world where tutoring does nothing, then shows that a naive analysis says it does.",
 "",
 "- `rnorm(n)` gives each of 1,000 students a random motivation score.",
 "- `rbinom(n, 1, plogis(1.2 * motivation))` decides who gets tutoring (1) or not (0). More motivated students have a higher chance (`plogis()` turns a score into a probability).",
 "- `grades` depend on motivation plus noise, and `0 * tutoring` makes tutoring's true effect exactly zero.",
 "- `coef(lm(grades ~ tutoring))[\"tutoring\"]` fits a regression and prints only the tutoring slope.",
]),
("coef(lm(grades ~ tutoring + motivation))[\"tutoring\"]", [
 "Adding `+ motivation` compares students with the same motivation. The tutoring slope drops to about zero, the true value.",
]),
("test <- rnorm(800); essay <- rnorm(800); admitted <- (test + essay) > 1.2", [
 "- Line 1 makes two unrelated scores for 800 students; `admitted` is TRUE when their sum is above 1.2.",
 "- Line 2 correlates the scores for everyone, then only for admitted students (`[admitted]` keeps those rows).",
 "- The plot colours each student by whether they were admitted.",
]),
("coef(lm(stigma_post ~ condition, data = survey))[\"conditionCRMHL\"]", [
 "The regression slope for `conditionCRMHL` is the difference in mean stigma between CRMHL and control.",
]),
("m2 <- lm(stigma_post ~ condition + stigma_pre, data = survey)", [
 "- `m1` compares the conditions; `m2` also adjusts for each student's pre-test score (ANCOVA).",
 "- `summary(m)$coefficients[\"conditionCRMHL\", 1:2]` picks the condition row and its first two columns: the estimate and its standard error.",
 "- `rbind()` stacks the two results so you can see the adjusted SE is smaller.",
]),
("finished <- ability + rnorm(5000, 0, 10) > 75", [
 "- `ability` gives 5,000 students a true ability.",
 "- A student finishes if ability plus luck is above 75, so stronger students finish more often.",
 "- The last line compares the average ability of everyone who enrolled with that of graduates only.",
]),
]
