```{r c16setup, include=FALSE}
p3 <- function(x) sub("^(-?)0\\.", "\\1.", formatC(x, format = "f", digits = 3))
s3 <- survey[survey$gender != "nonbinary" & !is.na(survey$help_intent), ]
s3$background <- ifelse(s3$first_gen, "first-gen", "continuing-gen")
set.seed(425)
x3 <- do.call(rbind, lapply(split(s3, list(s3$condition, s3$background, s3$gender)), function(g) g[sample(nrow(g), 5), c("student_id", "condition", "background", "gender", "help_intent")]))
rownames(x3) <- NULL
gm3 <- mean(x3$help_intent)
mA <- tapply(x3$help_intent, x3$condition, mean); mB <- tapply(x3$help_intent, x3$background, mean); mC <- tapply(x3$help_intent, x3$gender, mean)
SSt <- sum((x3$help_intent - gm3)^2)
SSA <- 20 * sum((mA - gm3)^2); SSB <- 20 * sum((mB - gm3)^2); SSC <- 20 * sum((mC - gm3)^2)
cAB <- tapply(x3$help_intent, list(x3$condition, x3$background), mean); cAC <- tapply(x3$help_intent, list(x3$condition, x3$gender), mean); cBC <- tapply(x3$help_intent, list(x3$background, x3$gender), mean)
SSABc <- 10 * sum((cAB - gm3)^2); SSACc <- 10 * sum((cAC - gm3)^2); SSBCc <- 10 * sum((cBC - gm3)^2)
SSAB <- SSABc - SSA - SSB; SSAC <- SSACc - SSA - SSC; SSBC <- SSBCc - SSB - SSC
cABC <- tapply(x3$help_intent, list(x3$condition, x3$background, x3$gender), mean)
SSABCc <- 5 * sum((cABC - gm3)^2); SSABC <- SSABCc - SSA - SSB - SSC - SSAB - SSAC - SSBC; SSW <- SSt - SSABCc
MSW <- SSW / 32
fit3 <- aov(help_intent ~ condition * background * gender, data = x3); a3 <- summary(fit3)[[1]]
sa <- survey[survey$gender != "nonbinary" & !is.na(survey$help_intent), ]; sa$grade <- factor(sa$grade)
fitA <- lm(help_intent ~ condition * grade * gender, data = sa, contrasts = list(condition = "contr.sum", grade = "contr.sum", gender = "contr.sum"))
aA <- car::Anova(fitA, type = 3)
```
Chapter 15 crossed two independent variables. **Factorial ANOVA** is the general version, for any number of them. This chapter works through a **three-way ANOVA**: three independent variables at once. Designs with four or more are possible but are very hard to interpret, and they need a lot of participants to fill every cell.

::: {.qnote}
**The whole chapter in one breath:** a three-way ANOVA gives **seven** F tests: three **main effects** (A, B, C), three **first-order (two-way) interactions** (A × B, A × C, B × C), and one **second-order (three-way) interaction** (A × B × C). The sums of squares are found the same way as in two-way ANOVA, by comparing means with the grand mean and subtracting the parts already explained. Follow significant interactions with graphs and simple-effects tests, and report η² or ω².
:::
