A = [
("Predicted probabilities@@For an otherwise-typical student, the program raises", r"""
```{r st16, include=FALSE}
pr16s <- predict(fit, new, type = "response")
or16s <- exp(coef(fit))
nd16 <- data.frame(condition = "control", stigma_pre = c(3, 4), family_support = 3.5)
pp16s <- predict(fit, nd16, type = "response")
```

**Meet Maria and Jay.** They have the same baseline stigma (3) and the same family support (3.5). Maria is in a CRMHL school, Jay in a control school. The model gives Maria about a `r round(100 * pr16s[2])`% chance of seeking help and Jay about a `r round(100 * pr16s[1])`% chance.

**Where the odds ratio comes in:** the condition odds ratio is `r f(or16s["conditionCRMHL"])`, so Maria's **odds** are about `r f(or16s["conditionCRMHL"])` times Jay's. That's why her chance is higher. The odds ratio is above 1, so CRMHL goes **with more** help-seeking.

**Now give Jay a friend, Sam,** who is also in a control school but has a baseline stigma of 4 instead of 3. Sam's chance drops from about `r round(100 * pp16s[1])`% to about `r round(100 * pp16s[2])`%. The stigma odds ratio is `r f(or16s["stigma_pre"])`, **below** 1, so more stigma goes with **less** help-seeking: higher stigma, lower chance, for the same reason as in Chapter 14.

**Picture it:** odds ratios are multipliers. Above 1 turns the dial up, below 1 turns it down, exactly 1 leaves it alone.

**In plain words:** being in a CRMHL school raised a typical student's chance of seeking help from about `r round(100 * pr16s[1])`% to about `r round(100 * pr16s[2])`%, and students with more stigma were less likely to seek help.
"""),
]
