```{r c7setup, include=FALSE}
kd <- na.omit(survey[, c("student_id", "mhl_post", "help_intent", "mhl_pre", "stigma_post")])
r12 <- cor(kd$mhl_post, kd$help_intent); r13 <- cor(kd$mhl_post, kd$mhl_pre); r23 <- cor(kd$help_intent, kd$mhl_pre)
rx <- resid(lm(mhl_post ~ mhl_pre, data = kd)); ry <- resid(lm(help_intent ~ mhl_pre, data = kd))
p123 <- cor(rx, ry)
pfor <- function(a, b, c) (a - b * c) / sqrt((1 - b^2) * (1 - c^2))
```
Students who **know more** about mental health at the end of the year are more willing to seek help (r = `r f(r12)`). It's tempting to credit the CRMHL lessons: learn more, feel readier to ask for help. But there's a catch. Students who knew more at the **start** of the year also know more at the end, and they were already more willing to seek help. How much of the link between knowledge and willingness is just "students who always knew more"?

**Partial correlation** answers questions like this: what's the correlation between two variables **after removing** the influence of a third?

::: {.qnote}
**The whole chapter in one breath:** a **partial correlation** is the Pearson correlation between X and Y after a third variable (Z) has been removed from **both** of them, using regression. Written r~12.3~. A **part** (semi-partial) correlation removes Z from **only one** of them. Both are tools for asking "is there still a link once we account for something else?"
:::
