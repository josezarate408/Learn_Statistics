# Six-month follow-up of stigma for Chapter 4.6 (simulated from the clean data)
set.seed(4606)
d <- read.csv("school_survey.csv")
crmhl <- d$condition == "CRMHL"
fu <- d$stigma_post + ifelse(crmhl, 0.10, -0.02) + rnorm(nrow(d), 0, 0.30)   # partial fade-out in CRMHL
fu <- pmin(5, pmax(1, round(fu * 4) / 4))                                      # 1-5 scale in quarter steps
fu[is.na(d$stigma_post)] <- NA
lost <- sample(which(!is.na(fu)), 44); fu[lost] <- NA                            # extra attrition by follow-up
write.csv(data.frame(student_id = d$student_id, stigma_followup = fu), "school_followup.csv",
          row.names = FALSE, na = "")
