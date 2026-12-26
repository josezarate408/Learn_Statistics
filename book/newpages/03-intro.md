```{r c3setup, include=FALSE}
source("../book/src/_illus.R")
library(patchwork, warn.conflicts = FALSE)
survey <- read.csv("school_survey.csv")
cls <- head(survey[!is.na(survey$mhl_pre) & !is.na(survey$mhl_post), c("student_id", "mhl_pre", "mhl_post")], 15)
m1 <- mean(cls$mhl_pre); s1 <- sd(cls$mhl_pre); m2 <- mean(cls$mhl_post); s2 <- sd(cls$mhl_post)
cls$z1 <- (cls$mhl_pre - m1) / s1; cls$z2 <- (cls$mhl_post - m2) / s2
z1n <- (11 - m1) / s1; z2n <- (12 - m2) / s2
allpre <- survey$mhl_pre[!is.na(survey$mhl_pre)]
prk <- function(v) mean(allpre <= v)
sl <- survey$sleep_hrs; msl <- mean(sl); ssl <- sd(sl)
mst <- mean(survey$stigma_post, na.rm = TRUE); sst <- sd(survey$stigma_post, na.rm = TRUE)
mkn <- mean(survey$mhl_post, na.rm = TRUE); skn <- sd(survey$mhl_post, na.rm = TRUE)
zst <- (3.5 - mst) / sst; zkn <- (12 - mkn) / skn
```
Noah, an 8th grader at school S01, scored **11** on the mental health knowledge quiz at the start of the year. Is that good? The quiz has 20 questions, so 11 is 55%. That sounds like a failing grade, but maybe the quiz was hard and 11 beat most of the class. Or maybe everyone else scored 18. On its own, the number **11** tells us almost nothing.

This chapter solves that problem. A score only means something once you know **where it stands among everyone else's**, and statisticians have built special scores, called **standard scores**, that say exactly that. We'll meet two of them (percentile ranks and z-scores), see why z-scores win, and then meet the bell-shaped **normal curve**, which turns a z-score into "better than 82% of students."

::: {.qnote}
**The whole chapter in one breath:** a raw score means little on its own. A **z-score** says how many standard deviations a score sits above (+) or below (−) the average, so it shows relative standing and lets you compare scores from different tests. For bell-shaped data, the **normal curve** turns a z-score into a percentage.
:::
