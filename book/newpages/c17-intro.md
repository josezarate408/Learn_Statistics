```{r c17setup, include=FALSE}
p3 <- function(x) sub("^(-?)0\\.", "\\1.", formatC(x, format = "f", digits = 3))
fu <- read.csv("school_followup.csv")
w <- merge(survey, fu, by = "student_id")
w <- w[complete.cases(w[, c("stigma_pre", "stigma_post", "stigma_followup")]), ]
cr <- w[w$condition == "CRMHL", ]
set.seed(27); r5 <- cr[sample(nrow(cr), 5), c("student_id", "stigma_pre", "stigma_post", "stigma_followup")]; rownames(r5) <- NULL
Y <- as.matrix(r5[, -1]); gmr <- mean(Y); mc <- colMeans(Y); mp <- rowMeans(Y)
SSt <- sum((Y - gmr)^2); SSc <- 5 * sum((mc - gmr)^2); SSp <- 3 * sum((mp - gmr)^2); SSr <- SSt - SSc - SSp; SSwg1 <- SSt - SSc
Fone <- (SSc / 2) / (SSwg1 / 12); Frm <- (SSc / 2) / (SSr / 8)
set.seed(332)
mx <- rbind(w[w$condition == "control", ][sample(sum(w$condition == "control"), 6), ], cr[sample(nrow(cr), 6), ])[, c("student_id", "condition", "stigma_pre", "stigma_post", "stigma_followup")]
rownames(mx) <- NULL
M <- as.matrix(mx[, 3:5]); gmx <- mean(M); mcond <- tapply(rowMeans(M), mx$condition, mean); mtime <- colMeans(M)
SStx <- sum((M - gmx)^2); SScond <- 18 * sum((mcond - gmx)^2)
SSwgx <- 3 * sum((rowMeans(M) - mcond[as.character(mx$condition)])^2)
SStime <- 12 * sum((mtime - gmx)^2)
cellm <- rbind(colMeans(M[mx$condition == "control", ]), colMeans(M[mx$condition == "CRMHL", ]))
SScells <- 6 * sum((cellm - gmx)^2); SStc <- SScells - SStime - SScond; SSrx <- SStx - SStime - SScond - SStc - SSwgx
```
In every ANOVA so far, each student was in only **one** group. In a **repeated-measures ANOVA**, the same people are measured in **more than one** condition, or at more than one time. It's the ANOVA version of the paired t-test, and for the same reason it's usually more **powerful**: differences between people are pulled out of the error term.

::: {.qnote}
**The whole chapter in one breath:** when the same students are measured several times, much of the "random" variation is really stable **individual differences** (some students are always higher than others). Repeated-measures ANOVA splits that variation out as a **between-subjects** component, leaving a smaller **within-subjects** error term and a bigger F. It needs an extra assumption, **sphericity**, checked with **Mauchly's W** and fixed with the **Greenhouse-Geisser** or **Huynh-Feldt** corrections. Designs with both repeated and between-groups factors are **mixed designs**.
:::
