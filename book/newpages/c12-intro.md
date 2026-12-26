```{r c12setup, include=FALSE}
p3 <- function(x) sub("^(-?)0\\.", "\\1.", formatC(x, format = "f", digits = 3))
crs <- na.omit(survey$stigma_post[survey$condition == "CRMHL"]); cos <- na.omit(survey$stigma_post[survey$condition == "control"])
set.seed(147); a <- sample(crs, 20); b <- sample(cos, 20)
ma <- mean(a); mb <- mean(b); sa <- sd(a); sb <- sd(b)
sp2 <- (19 * sa^2 + 19 * sb^2) / 38; sdf <- sqrt(sp2 / 20 + sp2 / 20); tv <- (ma - mb) / sdf
tc01 <- qt(0.995, 38); t90 <- qt(0.95, 38); dd <- (ma - mb) / sqrt(sp2); rpb <- tv^2 / (tv^2 + 38)
pr <- na.omit(survey[survey$school_id == "S15", c("student_id", "stigma_pre", "stigma_post")])[1:12, ]
m1 <- mean(pr$stigma_pre); m2 <- mean(pr$stigma_post); s1 <- sd(pr$stigma_pre); s2 <- sd(pr$stigma_post); r12 <- cor(pr$stigma_pre, pr$stigma_post)
sD <- sqrt(s1^2 / 12 + s2^2 / 12 - 2 * r12 * (s1 / sqrt(12)) * (s2 / sqrt(12))); tD <- (m2 - m1) / sD
tcD <- qt(0.975, 11); t90D <- qt(0.95, 11); dif <- pr$stigma_post - pr$stigma_pre
sh <- survey[!is.na(survey$sought_help), ]
k1 <- sum(sh$sought_help[sh$condition == "CRMHL"]); n1 <- sum(sh$condition == "CRMHL")
k2 <- sum(sh$sought_help[sh$condition == "control"]); n2 <- sum(sh$condition == "control")
P1 <- k1 / n1; P2 <- k2 / n2; Pe <- (k1 + k2) / (n1 + n2); Qe <- 1 - Pe
sPP <- sqrt(Pe * Qe / n1 + Pe * Qe / n2); zPP <- (P1 - P2) / sPP; sCI <- sqrt(P1 * (1 - P1) / n1 + P2 * (1 - P2) / n2)
```
Most research questions compare **two** things: a program group with a control group, or the same students before and after. This chapter takes Chapter 11's logic and applies it to the **difference** between two samples. Two sample means can come from **independent** samples (different, unconnected people) or **correlated** samples (pairs of scores that belong together). There's a test for each, plus a test for the difference between two **proportions**.

::: {.qnote}
**The whole chapter in one breath:** we test H₀ that two populations have the same mean (or proportion). The test statistic is the **difference between the two samples** divided by its **standard error**. For independent samples, that's the **independent t-test**. For pairs, it's the **correlated (paired) t-test**, which is usually more powerful. Report how big the difference is with **Cohen's d** or **r²~pb~**, and give a confidence interval for the difference.
:::
