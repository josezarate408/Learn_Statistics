```{r c11setup, include=FALSE}
s12 <- head(survey$help_intent[survey$school_id == "S12" & !is.na(survey$help_intent)], 14)
s10 <- head(survey$help_intent[survey$school_id == "S10" & !is.na(survey$help_intent)], 8)
xb <- mean(s12); sh <- sd(s12); n12 <- length(s12); sx <- sh / sqrt(n12); tv <- (xb - 5) / sx
tc1 <- qt(0.05, n12 - 1); tc2 <- qt(0.975, n12 - 1); t90 <- qt(0.95, n12 - 1)
crm <- survey[survey$condition == "CRMHL" & !is.na(survey$sought_help), ]
set.seed(4); p60 <- sample(crm$sought_help, 60); k60 <- sum(p60); P <- k60 / 60
sdP0 <- sqrt(0.25 * 0.75 / 60); zP <- (P - 0.25) / sdP0; sP <- sqrt(P * (1 - P) / 60)
p3 <- function(x) sub("^0", "", formatC(x, format = "f", digits = 3))
```
Chapter 9 showed the logic of testing a hypothesis about a population, but it cheated a little: it treated the sample's standard deviation as if it were the population's. This chapter fixes that, using the **t distribution**, and then does the same kind of test for **proportions** (percentages of "yes" answers). It's called **single-sample inference** because each test uses one sample to learn about one population value. Chapter 12 compares two samples.

::: {.qnote}
**The whole chapter in one breath:** when we estimate the population SD from a sample, our test statistic follows a **t distribution** instead of the normal curve. The t distribution has fatter tails, especially for small samples, so results have to be a bit more extreme to count. The **one-sample t-test** compares a sample mean with a fixed number. For proportions, the **binomial test** and the **large-sample z-test** compare a sample's share of "yes" answers with a fixed share.
:::
