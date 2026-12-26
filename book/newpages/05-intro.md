```{r c5setup, include=FALSE}
cd <- na.omit(survey[, c("stigma_post", "help_intent", "mhl_post", "condition", "family_support")])
ten <- survey[survey$student_id %in% c("ID042", "ID118", "ID152", "ID185", "ID205", "ID288", "ID366", "ID441", "ID442", "ID506"), c("student_id", "stigma_post", "help_intent")]
ten$zx <- (ten$stigma_post - mean(ten$stigma_post)) / sd(ten$stigma_post)
ten$zy <- (ten$help_intent - mean(ten$help_intent)) / sd(ten$help_intent)
ten$prod <- ten$zx * ten$zy
r10 <- sum(ten$prod) / (nrow(ten) - 1)
rall <- cor(cd$stigma_post, cd$help_intent)
```
Stigma is the belief that having a mental health problem is shameful. If stigma keeps students from asking for help, then a program that lowers stigma should make students more willing to seek help. So here is our question: **do students who feel more stigma say they're less willing to seek help?**

Two numbers measured on the same students, and a question about whether they move together: that's a question about **correlation**. This chapter builds the main tool for this, **Pearson's r**, starting from a table of just 10 students. Then it shows how to read r, when r can mislead you, and how to look at many variables at once.

::: {.qnote}
**The whole chapter in one breath:** a **scatterplot** shows whether two number variables move together. **Pearson's r** puts that on a scale from −1 to +1: the sign gives the direction, the size gives the strength. **r²** says how much of one variable the other predicts. And a correlation never proves cause.
:::

::: {.qtip}
**Remember:** You'll meet **p-values** in this chapter and the next, before we've properly explained them. For now, read a p-value as *how easily luck alone could produce a result like this*. Small (below .05) means luck is a poor explanation. Chapter 9 shows exactly where the number comes from.
:::
