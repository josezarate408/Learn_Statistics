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

Questions like these are about **probability**: numbers that describe how likely things are. Probability is the engine underneath every p-value and confidence interval in the rest of the book, because those all ask "how likely is this result if only chance were at work?" This chapter gives the "bare bones": the terms, the main rules, and the idea of a probability distribution, all with our students.

::: {.qnote}
**The whole chapter in one breath:** a probability is a number from 0 to 1. For equally likely outcomes, it's (outcomes that produce the event) ÷ (all outcomes). "Or" questions use the **addition theorem**, "and" questions the **multiplication theorem**, and a **probability distribution** lists how likely every possible value is, like the **binomial** for counting yeses.
:::
