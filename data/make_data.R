# Simulates the course case study: a cluster-randomized trial of a
# culturally relevant mental health literacy (CRMHL) curriculum.
# All data are simulated for teaching. Rerun this script to rebuild both CSV files.
set.seed(408)
n_schools <- 20; per_school <- 30; n <- n_schools * per_school
clamp <- function(x, lo, hi) pmin(pmax(x, lo), hi)

school_id <- rep(sprintf("S%02d", 1:n_schools), each = per_school)
cond_by_school <- sample(rep(c("CRMHL", "control"), each = n_schools / 2))
names(cond_by_school) <- sprintf("S%02d", 1:n_schools)
condition <- unname(cond_by_school[school_id])
trt <- as.integer(condition == "CRMHL")
u_school <- rnorm(n_schools, 0, 0.25)[as.integer(factor(school_id))]

grade <- sample(6:8, n, replace = TRUE)
gender <- sample(c("girl", "boy", "nonbinary"), n, replace = TRUE, prob = c(.48, .48, .04))
home_language <- sample(c("English", "Spanish", "Tagalog", "Vietnamese", "Other"), n,
                        replace = TRUE, prob = c(.35, .35, .12, .10, .08))
first_gen <- runif(n) < 0.55
family_support <- round(clamp(rnorm(n, 3.6, 0.8), 1, 5), 1)

latent_pre <- 2.9 + u_school - 0.25 * (family_support - 3.6) + rnorm(n, 0, 0.6)
items <- function(latent) sapply(1:4, function(j) round(clamp(latent + rnorm(n, 0, 0.55), 1, 5)))
stigma_pre <- rowMeans(items(latent_pre))
latent_post <- 1.1 + 0.6 * latent_pre - 0.35 * trt + rnorm(n, 0, 0.45)
post_items <- items(latent_post)
colnames(post_items) <- paste0("stig", 1:4)
stigma_post <- rowMeans(post_items)

mhl_pre  <- round(clamp(rnorm(n, 10, 3), 0, 20))
mhl_post <- round(clamp(mhl_pre + 0.5 + 2.2 * trt + rnorm(n, 0, 2), 0, 20))
help_intent <- round(clamp(4.6 - 0.8 * (stigma_post - 2.8) + 0.15 * (mhl_post - 11) + rnorm(n, 0, 1), 1, 7))
sought_help <- as.integer(runif(n) < plogis(-1.2 - 0.7 * (stigma_post - 2.8) + 0.25 * (help_intent - 4.5) + 0.3 * trt))
sleep_hrs <- round(clamp(rnorm(n, 8.3 - 0.35 * (grade - 6), 1.1), 3, 12), 1)
counselor_visits <- rnbinom(n, size = 0.5, mu = exp(0.05 + 0.6 * sought_help - 0.25 * (family_support - 3.6)))

dat <- data.frame(student_id = sprintf("ID%03d", 1:n), school_id, condition, grade, gender,
                  home_language, first_gen, family_support, stigma_pre, mhl_pre,
                  post_items, stigma_post, mhl_post, help_intent, sought_help,
                  sleep_hrs, counselor_visits)

# Missing data: dropouts miss all post measures; lower family support skips help items more
drop <- runif(n) < 0.05
dat[drop, c(paste0("stig", 1:4), "stigma_post", "mhl_post", "help_intent", "sought_help")] <- NA
skip <- runif(n) < plogis(-3.2 - 0.9 * (family_support - 3.6))
dat$help_intent[skip] <- NA

write.csv(dat, "school_survey.csv", row.names = FALSE, na = "")

# A messy "raw export" version for data-cleaning practice
raw <- dat
raw[is.na(raw)] <- -99
mess <- sample(n, 40); raw$home_language[mess] <- toupper(raw$home_language[mess])
pad <- sample(n, 25); raw$home_language[pad] <- paste0(" ", raw$home_language[pad], " ")
raw$sleep_hrs <- as.character(raw$sleep_hrs)
hrs <- sample(n, 12); raw$sleep_hrs[hrs] <- paste(raw$sleep_hrs[hrs], "hrs")
raw$sleep_hrs[sample(n, 3)] <- c("25", "0.8", "71")
raw <- rbind(raw, raw[sample(n, 6), ])
write.csv(raw, "school_survey_raw.csv", row.names = FALSE)
