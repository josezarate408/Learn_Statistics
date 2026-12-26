```{r c8setup, include=FALSE}
ph <- survey[!is.na(survey$sought_help), ]
nh <- nrow(ph); ys <- sum(ph$sought_help == 1); pS <- ys / nh
nG <- sum(ph$gender == "girl"); nGS <- sum(ph$gender == "girl" & ph$sought_help == 1)
nC <- sum(ph$condition == "CRMHL"); nCS <- sum(ph$condition == "CRMHL" & ph$sought_help == 1)
nK <- sum(ph$condition == "control"); nKS <- sum(ph$condition == "control" & ph$sought_help == 1)
tab <- table(survey$condition, survey$sought_help)
p3 <- function(x) sub("^0", "", formatC(x, format = "f", digits = 3))
```
A counselor at one of our CRMHL schools picks a student at random to check in with. How likely is it that the student has already sought help this year? If she picks two students, how likely is it that **both** have? If she picks four, how many should she expect?

Questions like these are about **probability**: numbers that describe how likely something is. Probability is the engine behind every p-value and confidence interval in the rest of the book, because those all ask, "How likely is this result if only chance were at work?" This chapter covers just the basics: the terms, the main rules, and the idea of a probability distribution, all using our students.

::: {.qnote}
**The whole chapter in one breath:** a probability is a number from 0 to 1. When every outcome is equally likely, it's (the number of outcomes you're interested in) ÷ (the number of possible outcomes). Questions with "or" use the **addition theorem**; questions with "and" use the **multiplication theorem**. A **probability distribution** lists how likely each possible value is. The **binomial** is one of these: it counts how many "yes" answers to expect.
:::
