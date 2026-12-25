set.seed(2201); n <- 600
library(MASS)
Phi <- matrix(c(1, -.35, -.25, -.35, 1, .30, -.25, .30, 1), 3)
Fs <- mvrnorm(n, rep(0,3), Phi)
L <- c(.75,.70,.65,.60, .78,.72,.66,.58, .70,.68,.62,.55)
f <- rep(1:3, each = 4)
raw <- sapply(1:12, function(j) L[j]*Fs[, f[j]] + rnorm(n, 0, sqrt(1-L[j]^2)))
toL <- function(x) as.integer(cut(x, c(-Inf, -1.3, -0.45, 0.45, 1.3, Inf)))
att <- as.data.frame(apply(raw, 2, toL))
names(att) <- c(paste0("stig", 1:4), paste0("open", 1:4), paste0("peer", 1:4))
att$open4 <- 6 - att$open4  # reverse-worded item
att <- cbind(student_id = read.csv("school_survey.csv")$student_id, att)
write.csv(att, "school_attitudes.csv", row.names = FALSE)
