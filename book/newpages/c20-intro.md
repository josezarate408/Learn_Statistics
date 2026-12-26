```{r c20setup, include=FALSE}
p3 <- function(x) sub("^(-?)0\\.", "\\1.", formatC(x, format = "f", digits = 3))
set.seed(21); h16 <- sample(survey$home_language, 16); k16 <- sum(h16 != "English")
chi16 <- (k16 - 8)^2 / 4
bench <- c(English = .45, Other = .10, Spanish = .25, Tagalog = .10, Vietnamese = .10)
set.seed(150); h150 <- sample(survey$home_language, 150)
fo <- table(factor(h150, levels = names(bench))); fe <- 150 * bench; cg <- (fo - fe)^2 / fe; X2 <- sum(cg)
ct <- survey[!is.na(survey$help_intent), ]
ct$willing <- cut(ct$help_intent, c(0, 3, 4, 5, 7), labels = c("1-3", "4", "5", "6-7"))
tab <- table(ct$condition, ct$willing); cs <- chisq.test(tab); ex <- cs$expected
V <- sqrt(cs$statistic / (sum(tab) * min(dim(tab) - 1)))
```
Every test since Chapter 9 has been about **numerical** variables: means, correlations, variances. But many variables are **categorical**: home language, whether a student sought help, a willingness rating grouped into bands. For these, the data are **frequencies**: how many cases fall into each category. The **chi-square (χ²) statistic** tests hypotheses about frequencies.

::: {.qnote}
**The whole chapter in one breath:** χ² compares the frequencies you **observed** (f~O~) with the frequencies you'd **expect** (f~E~) if H₀ were true: χ² = Σ(f~O~ − f~E~)² ÷ f~E~. The **goodness-of-fit** test asks whether one variable's frequencies match a stated pattern; the **contingency table** test asks whether two categorical variables are related. **Cramér's V** measures the strength of a relationship.
:::
