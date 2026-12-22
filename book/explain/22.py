E = [
("ctl <- na.omit(survey$sought_help[survey$condition == \"control\"])", [
 "`ctl` keeps control students' 1/0 answers (blanks removed). `sum()` counts the yeses and `length()` the students.",
]),
("g <- rbind(data.frame(th, dens = dbeta(th, 1, 1)", [
 "- `th` lists possible values of the true share, from 0 to 1.",
 "- `dbeta(th, a, b)` gives the height of a Beta curve. Beta(1, 1) is flat, Beta(8, 12) is the informative prior, and adding the real yeses (`y`) and nos (`n - y`) gives each posterior.",
 "- `rbind()` stacks the four curves into one table, and the plot draws them with different colours and line types.",
 "- `coord_cartesian(xlim = c(0, 0.7))` zooms in on 0 to 0.7.",
]),
("a_post <- 1 + y; b_post <- 1 + n - y", [
 "- The posterior is Beta(1 + yeses, 1 + nos).",
 "- Its mean is a ÷ (a + b), and `qbeta(0.025, ...)` and `qbeta(0.975, ...)` give the 95% credible interval.",
]),
("p_ctl <- rbeta(20000, 1 + sum(ctl)", [
 "- `rbeta()` draws 20,000 random values from each group's posterior.",
 "- `delta` is the difference for each pair of draws.",
 "- The last line gives the average difference, a 95% credible interval and the probability CRMHL is higher (the share of draws where `delta > 0`).",
]),
("ggplot(data.frame(delta), aes(delta)) + geom_histogram(bins = 60", [
 "A histogram of the 20,000 differences, with an orange line at zero.",
]),
("=mean(delta > 0.10)", [
 "The share of draws where the difference is more than 10 percentage points.",
]),
("bf <- function(m0, m1) exp((BIC(m0) - BIC(m1)) / 2)", [
 "- `d` keeps complete rows.",
 "- `bf()` is a homemade function for the BIC approximation to the Bayes factor. `BIC()` scores each model, and `exp()` turns the difference into a ratio.",
 "- `lm(stigma_post ~ 1, d)` is the \"no effect\" model (an intercept only). Each Bayes factor compares it with a model that adds one predictor.",
]),
# worked
("qbeta(c(0.025, 0.975), 4, 8)", ["`qbeta()` gives the 2.5th and 97.5th percentiles of each Beta distribution."]),
("pa <- rbeta(20000, 1 + 6, 1 + 4); pb <- rbeta(20000, 1 + 3, 1 + 7)", ["Draw from each class's posterior, then find the share of draws where A > B and a 95% interval for the difference."]),
]
