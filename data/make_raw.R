# Builds the messy "raw export" files used in Chapter 2.6 from the clean data.
# The clean file (school_survey.csv) is the truth; this script adds the kinds of
# problems a real school survey export has, so that cleaning can be checked.
set.seed(2026)
clean <- read.csv("school_survey.csv", stringsAsFactors = FALSE)
n <- nrow(clean)

# ---- Start from the clean data, in Qualtrics-style column names ----
first_names <- c("Ana","Luis","Mai","Jose","Grace","Minh","Sofia","Daniel","Linh","Maria",
                 "Kevin","Jasmine","Carlos","Tran","Aaliyah","Ethan","Rosa","Noah","Ly","Diego")
pre_date  <- as.Date("2025-09-08") + sample(0:9, n, replace = TRUE)
post_date <- as.Date("2026-03-02") + sample(0:11, n, replace = TRUE)

raw <- data.frame(
  StartDate          = format(as.POSIXct(post_date) + sample(8:14, n, TRUE) * 3600, "%Y-%m-%d %H:%M:%S"),
  Status             = "IP Address",
  Duration_seconds   = round(rlnorm(n, log(720), 0.35)),
  Finished           = "True",
  ResponseId         = sprintf("R_%s", replicate(n, paste(sample(c(letters, LETTERS, 0:9), 12, TRUE), collapse = ""))),
  Consent            = "Yes",
  `Student ID`       = clean$student_id,
  `First Name`       = sample(first_names, n, TRUE),
  `School ID`        = clean$school_id,
  Condition          = clean$condition,
  Grade              = clean$grade,
  Gender             = clean$gender,
  `Home Language`    = clean$home_language,
  `First Gen`        = ifelse(clean$first_gen, "Yes", "No"),
  FamSupport         = clean$family_support,
  Stigma_Pre         = clean$stigma_pre,
  MHL_Pre            = clean$mhl_pre,
  Q12_1 = clean$stig1, Q12_2 = clean$stig2,
  Q12_3 = 6 - clean$stig3,                       # item 3 is worded in the opposite direction
  Q12_4 = clean$stig4,
  Q13_attn           = 4L,                        # "Please select Agree (4) for this item"
  MHL_Post           = clean$mhl_post,
  HelpIntent         = clean$help_intent,
  SoughtHelp         = ifelse(clean$sought_help == 1, "Yes", "No"),
  Sleep              = as.character(clean$sleep_hrs),
  `Counselor Visits` = clean$counselor_visits,
  PreDate            = format(pre_date, "%m/%d/%Y"),
  Comments           = "",
  check.names = FALSE, stringsAsFactors = FALSE)

# ---- Missing values: blank in some columns, -99 in others ----
for (v in c("Q12_1","Q12_2","Q12_3","Q12_4","MHL_Post","HelpIntent","SoughtHelp","Counselor Visits")) {
  raw[[v]][is.na(raw[[v]])] <- -99
}
raw$SoughtHelp[raw$SoughtHelp == "-99"] <- ""
raw$Q13_attn[is.na(clean$stigma_post)] <- -99

# ---- ID formats ----
low <- sample(n, 30); raw$`Student ID`[low] <- tolower(raw$`Student ID`[low])
nozero <- sample(setdiff(1:n, low), 20)
raw$`Student ID`[nozero] <- paste0("ID", as.integer(sub("ID", "", raw$`Student ID`[nozero])))
dash <- sample(setdiff(1:n, c(low, nozero)), 10)
raw$`Student ID`[dash] <- sub("ID", "ID-", raw$`Student ID`[dash])
s <- sample(n, 40); raw$`School ID`[s] <- tolower(raw$`School ID`[s])

# ---- Category labels ----
mess <- sample(n, 40); raw$`Home Language`[mess] <- toupper(raw$`Home Language`[mess])
pad  <- sample(n, 25); raw$`Home Language`[pad] <- paste0(" ", raw$`Home Language`[pad], " ")
g <- sample(which(raw$Gender == "girl"), 25); raw$Gender[g] <- sample(c("Girl", "F", "female"), 25, TRUE)
b <- sample(which(raw$Gender == "boy"), 20);  raw$Gender[b] <- sample(c("Boy", "M", "male"), 20, TRUE)
nb <- sample(which(raw$Gender == "nonbinary"), 4); raw$Gender[nb] <- "Non-binary"
cc <- sample(n, 15); raw$Condition[cc] <- ifelse(raw$Condition[cc] == "CRMHL", "crmhl", "Control ")

# ---- Text in numeric columns and impossible values ----
hrs <- sample(n, 12); raw$Sleep[hrs] <- paste(raw$Sleep[hrs], "hrs")
bad_sleep <- sample(setdiff(1:n, hrs), 3); raw$Sleep[bad_sleep] <- c("25", "0.8", "71")
oor <- sample(which(clean$stig2 %in% 1:5), 4); raw$Q12_2[oor] <- c(6, 0, 7, 6)   # outside 1-5
fs  <- sample(n, 2); raw$FamSupport[fs] <- c(55, 0)                                 # 5.5 typed as 55; 0 impossible

# ---- Dates: two formats, and a few post-before-pre errors ----
iso <- sample(n, 60); raw$PreDate[iso] <- format(pre_date[iso], "%Y-%m-%d")
swap <- sample(n, 3); raw$PreDate[swap] <- format(post_date[swap] + 30, "%m/%d/%Y")

# ---- Careless responders: speeders who straight-line and fail the attention check ----
care <- sample(which(!is.na(clean$stigma_post)), 18)
raw$Duration_seconds[care] <- sample(95:170, 18)
raw[care, c("Q12_1","Q12_2","Q12_4")] <- 3; raw$Q12_3[care] <- 3
raw$Q13_attn[care[1:14]] <- sample(c(1, 2, 3, 5), 14, TRUE)

# ---- Open-text comments containing names (must be redacted) ----
cm <- sample(n, 30)
raw$Comments[cm] <- sample(c("The lessons helped me talk to Ms. Lopez",
                             "I liked the videos", "Mr. Nguyen was nice",
                             "too long", "I told my mom about it", "N/A"), 30, TRUE)

# ---- Extra rows that are not part of the analytic sample ----
extra <- raw[sample(n, 5), ]; extra$`Student ID` <- sprintf("ID%03d", 601:605)
extra$Consent <- "No"; extra[, 10:ncol(extra)] <- ""                              # declined consent
preview <- raw[sample(n, 3), ]; preview$Status <- "Survey Preview"
preview$`Student ID` <- c("TEST", "test1", "TEST2")
partial <- raw[sample(n, 4), ]; partial$Finished <- "False"
partial$StartDate <- format(as.POSIXct(partial$StartDate) - 86400, "%Y-%m-%d %H:%M:%S")
partial[, c("Q12_1","Q12_2","Q12_3","Q12_4","MHL_Post","HelpIntent")] <- ""   # started, then quit
dups <- raw[sample(n, 6), ]                                                       # exact double-exports
raw <- rbind(raw, extra, preview, partial, dups)
raw <- raw[sample(nrow(raw)), ]

# ---- Qualtrics exports have two extra header rows under the column names ----
label_row  <- setNames(as.list(names(raw)), names(raw)); label_row$Q12_1 <- "Mental health problems are a sign of weakness"
label_row$Q12_3 <- "People with mental health problems deserve respect (reverse)"
import_row <- setNames(as.list(sprintf("{ImportId:QID%d}", seq_along(raw))), names(raw))
out <- rbind(as.data.frame(label_row, check.names = FALSE),
             as.data.frame(import_row, check.names = FALSE),
             raw)
write.csv(out, "school_survey_raw.csv", row.names = FALSE, na = "")

# ---- A school-level file to merge, with inconsistent school IDs ----
schools <- data.frame(
  school = c("S1","S02","s03","S-04","S05","S06","S07","S08","S09","S10",
             "S11","S12","S13","s14","S15","S16","S17","S18","S19","S20","S21"),
  counselor_on_site = c("yes","no","yes","yes","no","yes","no","yes","yes","no",
                        "yes","no","yes","no","yes","yes","no","no","yes","yes","no"),
  enrollment = c(612,488,701,530,455,820,390,675,560,498,610,720,505,433,640,590,470,515,688,543,402))
write.csv(schools, "school_info_raw.csv", row.names = FALSE)
cat("raw rows:", nrow(raw), " columns:", ncol(raw), "\n")
