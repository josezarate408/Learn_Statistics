```{r c13setup, include=FALSE}
p3 <- function(x) sub("^(-?)0\\.", "\\1.", formatC(x, format = "f", digits = 3))
survey$group <- factor(paste(survey$condition, ifelse(survey$first_gen, "first-gen", "continuing-gen"), sep = ", "),
  levels = c("control, continuing-gen", "control, first-gen", "CRMHL, continuing-gen", "CRMHL, first-gen"))
survey$support <- cut(survey$family_support, quantile(survey$family_support, 0:4 / 4, na.rm = TRUE), include.lowest = TRUE,
  labels = c("Low", "Medium-low", "Medium-high", "High"))
dd <- survey[!is.na(survey$help_intent) & !is.na(survey$support), ]
set.seed(886)
small <- do.call(rbind, lapply(split(dd, dd$support), function(g) g[sample(nrow(g), 5), c("student_id", "support", "help_intent")]))
rownames(small) <- NULL
mk <- tapply(small$help_intent, small$support, mean); vk <- tapply(small$help_intent, small$support, var); gmn <- mean(small$help_intent)
swg <- sum(4 * vk) / 16; sxb <- sum((mk - gmn)^2) / 3; sbg <- 5 * sxb; Fs <- sbg / swg
SSb <- 5 * sum((mk - gmn)^2); SSw <- sum(4 * vk); SSt <- sum((small$help_intent - gmn)^2)
fitb <- aov(help_intent ~ support, data = dd); ab <- summary(fitb)[[1]]
Fb <- ab$`F value`[1]; pb <- ab$`Pr(>F)`[1]; dfb <- ab$Df; etab <- ab$`Sum Sq`[1] / sum(ab$`Sum Sq`)
omb <- (ab$`Sum Sq`[1] - dfb[1] * ab$`Mean Sq`[2]) / (sum(ab$`Sum Sq`) + ab$`Mean Sq`[2])
```
Chapter 12 compared two groups. What if there are **three or more**? The **one-way analysis of variance (ANOVA)**, invented by Sir Ronald Fisher early in the 20th century, tests whether two or more group means differ, all in one test. "One-way" means there's one independent variable (one grouping variable), with any number of **levels** (groups).

::: {.qnote}
**The whole chapter in one breath:** ANOVA's test statistic, the **F ratio**, compares two estimates of the population variance. The **within-groups estimate** reflects only random variation inside groups. The **between-groups estimate** comes from how spread out the group means are; it also grows when the population means really differ. If F is much bigger than 1, we reject H₀ that all the population means are equal. Then **post hoc** tests (like **Tukey's HSD**) find which groups differ, and **η²** or **ω²** says how big the effect is.
:::
