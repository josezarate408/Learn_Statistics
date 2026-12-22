

Here's something statistics classes rarely admit: real data arrive messy. Students type their ID three different ways, someone writes "8 hrs" instead of 8, a missing answer is coded as −99, and one student says they sleep 71 hours a night. None of these problems announces itself. R will happily average −99 along with everyone else's answers and hand you a wrong result with no warning.

Researchers often say that **80% of data analysis is cleaning**. This chapter walks you through cleaning a real messy file, step by step, and then shows you how to screen the cleaned data for unusual values and missing answers.

## Cleaning has an order

You can't fix everything at once, because some steps depend on others. You can't find duplicate students until their IDs are written the same way, and you can't turn "8 hrs" into a number until you've stripped the text. Here's a reliable order:

1. **Import and look**: read the file, remove junk rows, tidy the column names.
2. **Keep the right people**: drop test runs and people who didn't consent; resolve duplicates.
3. **Protect privacy**: remove names and other identifying details.
4. **Make text consistent**: "girl", "F" and "female" become one label.
5. **Fix types**: turn text like "8 hrs" into numbers.
6. **Handle missing and impossible values**: −99 becomes `NA`; 71 hours of sleep becomes `NA`.
7. **Build the variables you need**: reverse-code items, compute scale scores, flag careless responses.
8. **Check and save**: confirm the rules hold, save a new file, write down what you did.

::: {.box .remember}
**Never edit the raw data file by hand.** Keep it untouched in its own folder. Do every change in a script that starts from the raw file, so the whole process can be rerun, checked and corrected.
:::

::: {.box .worked}
**Problem.** Put these cleaning jobs in a sensible order: (a) compute scale scores; (b) remove test rows; (c) convert "NA"/"-99" to missing; (d) remove names and emails.

1. First decide **who** belongs in the data: (b) drop test rows.
2. Then protect privacy early, before sharing anything: (d).
3. Then fix values: (c) missing codes, so −99 doesn't get averaged.
4. Last, build new variables from clean pieces: (a).

**Answer:** b → d → c → a. If you computed scores before fixing −99 codes, every affected score would be wrong.
:::

## Step 1: Import and look

Our raw file is an export from an online survey platform, the kind of file Qualtrics produces. Those platforms add two extra rows under the column names (the full question text and some internal IDs). If you read the file normally, R sees text in every column and stores all the numbers as text. So we read everything as text first and convert later, on purpose:



```{.r}
raw <- read.csv("school_survey_raw.csv", colClasses = "character")
dim(raw)
```



```{.output}
[1] 620  29
```



```{.r}
raw[1:2, c("Grade", "Q12_1", "Sleep")]
```



```{.output}
             Grade
1            Grade
2 {ImportId:QID11}
                                          Q12_1
1 Mental health problems are a sign of weakness
2                              {ImportId:QID18}
             Sleep
1            Sleep
2 {ImportId:QID26}
```



Rows 1 and 2 are the export junk. Drop them, then tidy the column names so they're all lower case with underscores (easy to type, no spaces):



```{.r}
raw <- raw[-(1:2), ]
names(raw) <- gsub("[^a-z0-9]+", "_", tolower(names(raw)))
names(raw)
```



```{.output}
 [1] "startdate"        "status"          
 [3] "duration_seconds" "finished"        
 [5] "responseid"       "consent"         
 [7] "student_id"       "first_name"      
 [9] "school_id"        "condition"       
[11] "grade"            "gender"          
[13] "home_language"    "first_gen"       
[15] "famsupport"       "stigma_pre"      
[17] "mhl_pre"          "q12_1"           
[19] "q12_2"            "q12_3"           
[21] "q12_4"            "q13_attn"        
[23] "mhl_post"         "helpintent"      
[25] "soughthelp"       "sleep"           
[27] "counselor_visits" "predate"         
[29] "comments"        
```



```{.r}
nrow(raw)
```



```{.output}
[1] 618
```



618 rows, but the study enrolled 600 students. That's the first clue that something needs explaining. Let's find out what.

::: {.box .worked}
**Problem.** You import a file and `str()` shows `age: chr "12" "13" "thirteen" "12"`. What does that tell you?

1. Age should be numeric, but R read it as **text** (`chr`).
2. One entry, "thirteen", is a word, so R couldn't treat the column as numbers.
3. Plan: fix the word, then convert with `as.numeric()`.



```{.r}
age <- c("12", "13", "thirteen", "12")
age[age == "thirteen"] <- "13"
as.numeric(age)
```



```{.output}
[1] 12 13 13 12
```



**Answer:** Looking first (with `str()`, `head()`, `summary()`) finds problems like this before they silently break an analysis.
:::

## Step 2: Keep the right people

### Test runs and consent

Survey platforms record "previews" when researchers test the survey, and some students decline consent. Neither belongs in the data:



```{.r}
table(raw$status)
```



```{.output}

    IP Address Survey Preview 
           615              3 
```



```{.r}
table(raw$consent)
```



```{.output}

 No Yes 
  5 613 
```



```{.r}
d <- raw[raw$status != "Survey Preview" & raw$consent == "Yes", ]
nrow(d)
```



```{.output}
[1] 610
```



::: {.box .worked}
**Problem.** A raw file has 6 rows. Keep only real students who consented.



```{.r}
raw_ex <- data.frame(id = c("TEST1", "S01", "S02", "S03", "test2", "S04"),
                  consent = c("Yes", "Yes", "No", "Yes", "Yes", "Yes"))
keep <- !grepl("test", raw_ex$id, ignore.case = TRUE) & raw_ex$consent == "Yes"
raw_ex[keep, ]
```



```{.output}
   id consent
2 S01     Yes
4 S03     Yes
6 S04     Yes
```



1. Drop IDs containing "test" (in any capitalization): 2 rows.
2. Drop S02, who didn't consent: 1 row.

**Answer:** 3 rows remain: S01, S03, S04. Record how many you dropped and why.
:::

### Making IDs match

Student IDs were typed by hand, so the same student might appear as `ID007`, `id007` or `ID7`. R sees those as three different people. Pull out just the digits and rebuild every ID in one format:



```{.r}
head(unique(d$student_id), 12)
```



```{.output}
 [1] "ID073" "ID310" "ID410" "ID462" "ID276" "ID020"
 [7] "ID486" "ID051" "id531" "ID557" "ID045" "ID145"
```



```{.r}
d$student_id <- sprintf("ID%03d", as.integer(gsub("[^0-9]", "", d$student_id)))
head(unique(d$student_id), 12)
```



```{.output}
 [1] "ID073" "ID310" "ID410" "ID462" "ID276" "ID020"
 [7] "ID486" "ID051" "ID531" "ID557" "ID045" "ID145"
```



`gsub("[^0-9]", "", x)` deletes everything that isn't a digit. `sprintf("ID%03d", ...)` writes the number back with three digits and "ID" in front. Now we can count duplicates:



```{.r}
sum(duplicated(d$student_id))
```



```{.output}
[1] 10
```



::: {.box .worked}
**Problem.** IDs appear as "s1", "S01" and " S3 ". Make them all look like "S01".



```{.r}
ids <- c("s1", "S01", " S3 ")
num <- as.integer(gsub("[^0-9]", "", ids))   # keep only the digits
sprintf("S%02d", num)
```



```{.output}
[1] "S01" "S01" "S03"
```



1. Strip everything except digits: 1, 1, 3.
2. Rebuild with a capital S and two digits.

**Answer:** "S01", "S01", "S03". Note that "s1" and "S01" turn out to be the **same** student, so check for duplicates next.
:::

### Duplicates need a rule

Some students started the survey, stopped, and started again. Never let R pick which copy to keep at random. Decide a rule and write it down. Ours: **keep the finished submission; if there are several, keep the latest.**



```{.r}
d <- d[order(d$student_id, -(d$finished == "True"), -as.numeric(as.POSIXct(d$startdate))), ]
d <- d[!duplicated(d$student_id), ]
nrow(d)
```



```{.output}
[1] 600
```



Sorting puts each student's best copy first (finished before unfinished, newest before oldest), and `!duplicated()` keeps only that first copy.

::: {.box .worked}
**Problem.** Student S01 submitted twice. Keep the more complete submission.



```{.r}
resp <- data.frame(id = c("S01", "S01", "S02"), q1 = c(3, 4, 2), q2 = c(NA, 5, 1))
resp$n_answered <- rowSums(!is.na(resp[, c("q1", "q2")]))
resp <- resp[order(resp$id, -resp$n_answered), ]
resp[!duplicated(resp$id), ]
```



```{.output}
   id q1 q2 n_answered
2 S01  4  5          2
3 S02  2  1          2
```



1. Count answered items: S01's rows have 1 and 2.
2. Sort so the most complete row comes first, then keep the first per ID.

**Answer:** S01's second row (q1 = 4, q2 = 5) is kept. Decide the rule **before** looking at the answers, and write it down.
:::

## Step 3: Protect privacy

Analysis files shouldn't contain names or anything else that identifies a person. Drop the direct identifiers:



```{.r}
d$first_name <- NULL
d$responseid <- NULL
```



Watch for names hiding in open-text answers too. A student writing "Mr. Nguyen was nice" has just identified a teacher. A simple pattern catches titled names:



```{.r}
head(d$comments[d$comments != ""], 4)
```



```{.output}
[1] "too long"                               
[2] "too long"                               
[3] "N/A"                                    
[4] "The lessons helped me talk to Ms. Lopez"
```



```{.r}
d$comments <- gsub("(Mr|Ms|Mrs|Dr)\\. [A-Z][a-z]+", "[name]", d$comments)
head(d$comments[d$comments != ""], 4)
```



```{.output}
[1] "too long"                            
[2] "too long"                            
[3] "N/A"                                 
[4] "The lessons helped me talk to [name]"
```



Patterns never catch everything, so read open-text answers yourself before sharing data with anyone.

::: {.box .worked}
**Problem.** Your file has columns `name`, `email`, `school`, `stigma`. You need to share it with a collaborator. What do you do?

1. Replace names with study IDs (keep the name–ID key in a separate, locked file).
2. Delete `email`.
3. Check rare combinations: if only one student at a school is in grade 8 and nonbinary, that row could identify them; consider grouping categories.

**Answer:** Share `id`, `school`, `stigma`. Identifiers are removed early and stored separately.
:::

## Step 4: Make text consistent

Free-typed categories come in every flavor:



```{.r}
table(d$gender)
```



```{.output}

       Boy          F       Girl          M Non-binary 
         9         11          4          6          4 
       boy     female       girl       male  nonbinary 
       256         10        277          5         18 
```



```{.r}
table(d$home_language)
```



```{.output}

    ENGLISH      English        Other      Spanish  
           1            7            3            7 
    Tagalog   VIETNAMESE   Vietnamese       ENGLISH 
           4            1            2           12 
     English        OTHER        Other      SPANISH 
         190            4           57           10 
     Spanish      TAGALOG      Tagalog   VIETNAMESE 
         178            6           56            6 
  Vietnamese 
          56 
```



Two tools fix most of this. `trimws()` removes spaces at the start and end, and `tolower()` makes everything lower case. Then `ifelse()` or `dplyr::case_when()` maps every spelling to one label:



```{.r}
library(dplyr)
d <- d |>
  mutate(gender = tolower(trimws(gender)),
         gender = case_when(gender %in% c("girl", "f", "female") ~ "girl",
                            gender %in% c("boy", "m", "male") ~ "boy",
                            gender %in% c("nonbinary", "non-binary") ~ "nonbinary",
                            TRUE ~ NA_character_),
         home_language = tools::toTitleCase(tolower(trimws(home_language))),
         home_language = ifelse(home_language == "", NA, home_language),
         condition = ifelse(tolower(trimws(condition)) == "crmhl", "CRMHL", tolower(trimws(condition))),
         condition = ifelse(condition == "", NA, condition))
table(d$gender, useNA = "ifany")
```



```{.output}

      boy      girl nonbinary 
      276       302        22 
```



```{.r}
table(d$home_language, useNA = "ifany")
```



```{.output}

   English      Other    Spanish    Tagalog Vietnamese 
       210         64        195         66         65 
```



```{.r}
table(d$condition, useNA = "ifany")
```



```{.output}

  CRMHL control 
    300     300 
```



`useNA = "ifany"` makes `table()` show missing values too, so nothing disappears silently. After recoding, always **count again** and check that every category is one you expected.

::: {.box .worked}
**Problem.** A gender column contains "Girl", "girl ", "F" and "female". Make it consistent.



```{.r}
g <- c("Girl", "girl ", "F", "female", "Boy", "m")
g <- tolower(trimws(g))
g[g %in% c("f", "female")] <- "girl"
g[g %in% c("m", "male")] <- "boy"
table(g)
```



```{.output}
g
 boy girl 
   2    4 
```



**Answer:** Two clean levels: boy 2, girl 4. Lowercase and trim spaces first; then map synonyms.
:::

## Step 5: Fix types

Now turn text into numbers. Most columns are easy, but sleep has entries like "8.7 hrs". Strip everything that isn't a digit or a decimal point, then convert:



```{.r}
d$sleep[grepl("hrs", d$sleep)][1:4]
```



```{.output}
[1] "10.3 hrs" "10.2 hrs" "7.5 hrs"  "10.1 hrs"
```



```{.r}
d$sleep <- as.numeric(gsub("[^0-9.]", "", d$sleep))
```



Yes/No answers need a decision too. "Sought help" was recorded as words; turn it into 1 (yes) and 0 (no), so its mean becomes the proportion who sought help. "First generation" becomes TRUE/FALSE:



```{.r}
table(d$soughthelp, useNA = "ifany")
```



```{.output}

     No Yes 
 36 385 179 
```



```{.r}
d$soughthelp <- ifelse(d$soughthelp == "Yes", 1, ifelse(d$soughthelp == "No", 0, NA))
d$first_gen <- ifelse(d$first_gen == "Yes", TRUE, ifelse(d$first_gen == "No", FALSE, NA))
```



The other numeric columns convert directly:



```{.r}
num_cols <- c("duration_seconds", "grade", "famsupport", "stigma_pre", "mhl_pre", "q12_1", "q12_2", "q12_3", "q12_4",
              "q13_attn", "mhl_post", "helpintent", "soughthelp", "counselor_visits")
d[num_cols] <- lapply(d[num_cols], as.numeric)
str(d[, c("grade", "sleep", "q12_1", "counselor_visits")])
```



```{.output}
'data.frame':	600 obs. of  4 variables:
 $ grade           : num  6 8 8 7 6 6 8 7 8 6 ...
 $ sleep           : num  6.4 8.5 10 8.9 9.2 10.1 7.5 6.6 9.2 6.2 ...
 $ q12_1           : num  3 4 -99 3 2 -99 2 3 3 -99 ...
 $ counselor_visits: num  0 0 7 0 5 6 0 0 0 1 ...
```



::: {.box .mistake}
If `as.numeric()` gives the warning "NAs introduced by coercion," some text couldn't be read as a number and became `NA`. Find those values (`x[is.na(as.numeric(x)) & x != ""]`) and decide what to do **before** you move on. Don't let the warning scroll past.
:::

::: {.box .worked}
**Problem.** Sleep was typed as "7.5", "8", "7,5". Convert to numbers.



```{.r}
s <- c("7.5", "8", "7,5")
as.numeric(s)                       # "7,5" fails
```



```{.output .warn}
Warning: NAs introduced by coercion
```



```{.output}
[1] 7.5 8.0  NA
```



```{.r}
as.numeric(gsub(",", ".", s))       # replace comma decimals first
```



```{.output}
[1] 7.5 8.0 7.5
```



**Answer:** 7.5, 8, 7.5. Always check how many `NA`s a conversion creates; each new NA is a value that didn't convert.
:::

## Step 6: Missing codes and impossible values

### Missing-value codes

Survey programs often record "skipped" as a code like −99. To R, −99 is a perfectly good number, and it will drag every average down. Turn the codes into real missing values:



```{.r}
sum(d$q12_1 == -99, na.rm = TRUE)
```



```{.output}
[1] 36
```



```{.r}
d[num_cols] <- lapply(d[num_cols], function(x) ifelse(x == -99, NA, x))
sum(d$q12_1 == -99, na.rm = TRUE)
```



```{.output}
[1] 0
```



::: {.box .worked}
**Problem.** Family support uses −99 for "skipped". Five values: 4, −99, 3, 5, −99. What's the mean before and after fixing?

1. Wrong mean: $(4 - 99 + 3 + 5 - 99)/5 = -186/5 = -37.2$, which is impossible on a 1–5 scale.
2. Recode −99 as `NA`, then average the rest: $(4 + 3 + 5)/3 = 4$.



```{.r}
fs <- c(4, -99, 3, 5, -99)
fs[fs == -99] <- NA
mean(fs, na.rm = TRUE)
```



```{.output}
[1] 4
```



**Answer:** 4, not −37.2. One unfixed code can wreck every statistic.
:::

### Range checks

A **range check** compares each variable's smallest and largest values with what's possible. This one step catches most data errors:



```{.r}
sapply(d[, c("sleep", "famsupport", "q12_1", "q12_2", "q12_3", "q12_4", "helpintent", "mhl_post")],
       function(x) range(x, na.rm = TRUE))
```



```{.output}
     sleep famsupport q12_1 q12_2 q12_3 q12_4 helpintent
[1,]   0.8          0     1     0     1     1          1
[2,]  71.0         55     5     7     5     5          7
     mhl_post
[1,]        0
[2,]       20
```



Sleep of 0.8 and 71 hours, family support of 0 and 55 on a 1-to-5 scale, a stigma item answered 0, 6 or 7 on a 1-to-5 scale: all impossible. They're typos or coding errors. If you can recover the true value (from paper forms, say), fix it; otherwise set it to `NA` and **record that you did**:



```{.r}
d$flag_impossible <- with(d, (sleep < 3 | sleep > 14) %in% TRUE | (famsupport < 1 | famsupport > 5) %in% TRUE |
                            (q12_2 < 1 | q12_2 > 5) %in% TRUE)
sum(d$flag_impossible)
```



```{.output}
[1] 9
```



```{.r}
d$sleep[d$sleep < 3 | d$sleep > 14] <- NA
d$famsupport[d$famsupport < 1 | d$famsupport > 5] <- NA
d$q12_2[d$q12_2 < 1 | d$q12_2 > 5] <- NA
```



::: {.box .worked}
**Problem.** A 1–5 rating column contains 3, 4, 44, 2, 0. Which values are impossible, and what do you do?



```{.r}
r <- c(3, 4, 44, 2, 0)
which(r < 1 | r > 5)
```



```{.output}
[1] 3 5
```



1. Positions 3 (44) and 5 (0) are outside 1–5.
2. 44 is probably a double-typed 4, but you can't be sure; set both to `NA` unless the original paper form shows the right value.

**Answer:** Flag 44 and 0, set them to missing (or correct from the source), and log the change.
:::

## Step 7: Build the variables you need

### Reverse-coding

Most stigma items are worded so that **higher = more stigma** ("Mental health problems are a sign of weakness"). Item 3 is worded the opposite way ("People with mental health problems deserve respect"), so a 5 there means *low* stigma. Before averaging, flip it so it points the same way as the others. On a scale from 1 to 5:

$$x_{\text{reversed}} = (\text{max} + \text{min}) - x = 6 - x$$

So 1 becomes 5, 2 becomes 4, 3 stays 3, and so on.



```{.r}
d$q12_3r <- 6 - d$q12_3
table(original = d$q12_3, reversed = d$q12_3r)
```



```{.output}
        reversed
original   1   2   3   4   5
       1   0   0   0   0  12
       2   0   0   0  74   0
       3   0   0 238   0   0
       4   0 185   0   0   0
       5  55   0   0   0   0
```



::: {.box .worked}
**Problem.** On a 1–5 stigma scale, item 3 is worded positively ("I'd respect a friend who sees a counselor"), so high means **low** stigma. Reverse it.

1. Formula: new $= (\text{max} + \text{min}) - \text{old} = 6 - \text{old}$.
2. So 1 ↔ 5, 2 ↔ 4, 3 stays 3.



```{.r}
item3 <- c(5, 4, 1, 3)
6 - item3
```



```{.output}
[1] 1 2 5 3
```



**Answer:** 1, 2, 5, 3. Now high means more stigma, like the other items.
:::

### Scale scores with a missing-item rule

The stigma score is the average of the four items. What if a student skipped one? A common rule: **average the answered items, but only if at least 75% were answered** (here, at least 3 of 4). Decide the rule before you look at results.



```{.r}
items <- d[, c("q12_1", "q12_2", "q12_3r", "q12_4")]
answered <- rowSums(!is.na(items))
d$stigma_post <- ifelse(answered >= 3, rowMeans(items, na.rm = TRUE), NA)
summary(d$stigma_post)
```



```{.output}
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max.    NA's 
  1.000   2.250   2.750   2.664   3.250   5.000      36 
```



::: {.box .worked}
**Problem.** Rule: average the 4 stigma items if at least 3 are answered. Score two students: A = (2, 3, NA, 3) and B = (4, NA, NA, 5).



```{.r}
stig_items <- rbind(A = c(2, 3, NA, 3), B = c(4, NA, NA, 5))
n_ans <- rowSums(!is.na(stig_items))
score <- ifelse(n_ans >= 3, rowMeans(stig_items, na.rm = TRUE), NA)
cbind(n_ans, score)
```



```{.output}
  n_ans    score
A     3 2.666667
B     2       NA
```



1. A answered 3 → score $= (2 + 3 + 3)/3 = 2.67$.
2. B answered only 2 → score is `NA`.

**Answer:** A = 2.67, B = missing.
:::

### Flagging careless responses

Some students click through without reading. Two simple flags:

- An **attention check**: a question like "Choose 'Agree' for this item" (here `q13_attn`, where the right answer is 4).
- **Speeding**: finishing much faster than everyone else, for example in less than a third of the median time.



```{.r}
d$flag_attention <- d$q13_attn != 4 & !is.na(d$q13_attn)
d$flag_speed <- d$duration_seconds < median(d$duration_seconds, na.rm = TRUE) / 3
c(failed_attention = sum(d$flag_attention), speeders = sum(d$flag_speed, na.rm = TRUE))
```



```{.output}
failed_attention         speeders 
              14               18 
```



**Flag, don't automatically delete.** Decide your rule in advance, then report your main results with and without the flagged students. If the conclusions hold either way, the careless responders aren't driving them.

::: {.box .worked}
**Problem.** Flag students who (a) failed an attention check ("choose 2" but chose something else) or (b) finished a 10-minute survey in under 3 minutes.



```{.r}
resp <- data.frame(id = 1:4, check = c(2, 2, 5, 2), minutes = c(11, 2.5, 9, 8))
resp$flag <- resp$check != 2 | resp$minutes < 3
resp
```



```{.output}
  id check minutes  flag
1  1     2    11.0 FALSE
2  2     2     2.5  TRUE
3  3     5     9.0  TRUE
4  4     2     8.0 FALSE
```



**Answer:** Student 2 (too fast) and student 3 (failed the check) are flagged. Report results with and without them.
:::

## Step 8: Check and save

Write your rules as checks that stop the script if they're broken. `stopifnot()` does nothing when everything is fine and throws an error when something isn't:



```{.r}
stopifnot(
  !any(duplicated(d$student_id)),
  all(d$grade %in% 6:8),
  all(d$sleep >= 3 & d$sleep <= 14, na.rm = TRUE),
  all(d$stigma_post >= 1 & d$stigma_post <= 5, na.rm = TRUE)
)
nrow(d)
```



```{.output}
[1] 600
```



Then save the cleaned data under a **new** name, and keep two short documents alongside it:

- A **codebook** (data dictionary): every variable's name, meaning, type, allowed values and missing codes.
- A **cleaning log**: every change you made and why ("Removed 3 survey previews and 5 non-consenting students; kept the finished, latest copy of 10 duplicate IDs; set 3 impossible sleep values to NA").



```{.r}
write.csv(d, "output/survey_clean.csv", row.names = FALSE)
```



::: {.box .worked}
**Problem.** You cleaned 618 raw rows down to 600. Write the two checks you'd run before saving.

1. Counts add up: rows removed for each reason should sum to $618 - 600 = 18$ (e.g., 6 test rows + 4 non-consent + 8 duplicates).
2. No impossible values remain: `summary()` shows every rating within 1–5 and no −99s.



```{.r}
stopifnot(nrow(clean) == 600, all(clean$stig1 %in% c(1:5, NA)))
write.csv(clean, "data/school_survey_clean.csv", row.names = FALSE)
```



**Answer:** Automatic checks (`stopifnot`) make your script stop loudly if something is wrong.
:::

## Screening the clean data

Clean data can still contain surprises. Three kinds of unusual values are often lumped together as "outliers," but they need different treatment:

| Kind | Example | What to do |
|---|---|---|
| **Error** | Sleep of 71 hours; a 7 on a 1–5 scale | Fix if you can; otherwise set to `NA` |
| **Real but extreme** | A student who visited the counselor 20 times | **Keep it.** It's real information. Use methods that aren't thrown off by extremes. |
| **From a different population** | A teacher's response in a student survey; someone who misunderstood the instructions | Exclude, with a written reason that would apply no matter what the result |

Statistics can **flag** unusual values. Only you, with knowledge of how the data were collected, can decide which kind they are.

### Flagging outliers with z-scores

One rule flags any value more than 3 standard deviations from the mean ($|z| > 3$). It has a sneaky weakness: outliers inflate the standard deviation, which shrinks their own z-scores, so extreme values can hide themselves.



```{.r}
rt <- c(410, 455, 470, 480, 495, 505, 520, 530, 560, 880, 1650)   # reaction times (ms)
z <- (rt - mean(rt)) / sd(rt)
round(z, 1)
```



```{.output}
 [1] -0.6 -0.5 -0.5 -0.4 -0.4 -0.4 -0.3 -0.3 -0.2  0.7
[11]  2.8
```



The 1650 ms value only gets $z \approx 2.8$, and 880 ms gets about 0.7. Neither passes the $|z| > 3$ rule, even though both are clearly odd.

::: {.box .worked}
**Problem.** Reaction times (ms): 400, 420, 450, 460, 470, 2000. Does the z-score rule ($|z| > 3$) flag the 2000?

1. Mean: $4200/6 = 700$. SD: about 637.
2. $z$ for 2000: $(2000 - 700)/637 = 2.04$.
3. 2.04 < 3, so it is **not** flagged, even though it's obviously odd.



```{.r}
rt_ex <- c(400, 420, 450, 460, 470, 2000)
round((rt_ex - mean(rt_ex)) / sd(rt_ex), 2)
```



```{.output}
[1] -0.47 -0.44 -0.39 -0.38 -0.36  2.04
```



**Answer:** Not flagged. The outlier inflates the SD it's being measured with, which is why z-scores miss outliers in small samples.
:::

### Tukey's fences

A sturdier rule uses quartiles, which extreme values barely move. Flag anything more than 1.5 IQRs beyond the box:

$$\text{lower fence} = Q_1 - 1.5 \times \text{IQR} \qquad \text{upper fence} = Q_3 + 1.5 \times \text{IQR}$$



```{.r}
q <- quantile(rt, c(0.25, 0.75))
fences <- c(q[1] - 1.5 * IQR(rt), q[2] + 1.5 * IQR(rt))
fences
```



```{.output}
25% 75% 
370 650 
```



```{.r}
rt[rt < fences[1] | rt > fences[2]]
```



```{.output}
[1]  880 1650
```



Both odd values are caught. These are the same fences a box plot uses to decide which points to draw separately.



![A box plot of the reaction times. Points beyond the whiskers fall outside Tukey's fences.](figures/ch07-tukey-1.png)



::: {.box .mistake}
In skewed data, Tukey's fences flag lots of perfectly real values. In the survey, most students made 0 counselor visits, so the upper fence is low and dozens of real students get flagged. A flag means "look at this," not "delete this."
:::

::: {.box .worked}
**Problem.** Use Tukey's fences on the same reaction times: 400, 420, 450, 460, 470, 2000.



```{.r}
rt_ex <- c(400, 420, 450, 460, 470, 2000)
qs <- quantile(rt_ex, c(0.25, 0.75)); qs
```



```{.output}
  25%   75% 
427.5 467.5 
```



```{.r}
c(lower = qs[[1]] - 1.5 * IQR(rt_ex), upper = qs[[2]] + 1.5 * IQR(rt_ex))
```



```{.output}
lower upper 
367.5 527.5 
```



1. Q1 = 427.5, Q3 = 467.5, so IQR = 40.
2. Fences: $427.5 - 60 = 367.5$ and $467.5 + 60 = 527.5$.
3. 2000 > 527.5 → **flagged**.

**Answer:** Tukey's fences catch it, because quartiles aren't pulled by the outlier.
:::

### What to do with flagged values

Investigate first (check the original records). Then choose and **document** one of: correct the error, set it to missing, keep it and use methods that resist extremes (medians, rank-based tests), or **winsorize** (replace the extreme with the fence value). The most convincing approach is a **sensitivity analysis**: run your analysis with and without the flagged values and report both.

::: {.box .mistake}
Never decide which outliers to remove **after** seeing which choice gives the result you wanted. That's one of the most common forms of p-hacking (Chapter 18). Write your outlier rules before you analyze the outcomes.
:::

::: {.box .worked}
**Problem.** One student reports 20 counselor visits in a term. The next highest is 17. Delete it?

1. Is it **impossible**? No: a student in crisis could visit weekly.
2. Is it a **typo**? Check the source; if the paper says 2, correct it.
3. If it's real, keep it and use methods that resist outliers (median, rank tests), or report results with and without it.

**Answer:** Don't delete a value just because it's extreme. Fix errors, keep real values, and be transparent.
:::

## Missing data: why it matters

Students are absent on survey day, skip questions, or change schools. Missing data cause two problems: you lose information (smaller samples, less precision), and, worse, if the people with missing answers differ from everyone else, your results become **biased**.

Statisticians describe **why** data are missing in three ways:

- **MCAR (missing completely at random):** missingness has nothing to do with anything. A random computer glitch deletes some answers. Analyzing only complete cases is fine, just less precise.
- **MAR (missing at random):** missingness depends only on things you measured. Younger students skip more questions, and you know each student's grade. Methods like multiple imputation (Chapter 21) can fix this.
- **MNAR (missing not at random):** missingness depends on the missing value itself. Students with the highest stigma skip the stigma questions *because of* their stigma. No method fully fixes this; researchers run sensitivity analyses.

::: {.box .plain}
MCAR: missing for no reason. MAR: missing for a reason you can see in your data. MNAR: missing for a reason hidden in the missing answers themselves.
:::

::: {.box .worked}
**Problem.** Ten students' willingness scores: 6, 5, 6, 7, 5 (answered) and five who skipped. Suppose the skippers would have scored 3, 3, 4, 2, 3. Compare the mean of the answered scores with the true mean.

1. Answered mean: $(6 + 5 + 6 + 7 + 5)/5 = 29/5 = 5.8$.
2. True mean of all ten: $(29 + 15)/10 = 44/10 = 4.4$.

**Answer:** Ignoring the skippers overstates willingness by 1.4 points. Missing data is only harmless when the missing people are like everyone else.
:::

### Look at what's missing



```{.r}
clean <- read.csv("school_survey.csv")
colSums(is.na(clean))[colSums(is.na(clean)) > 0]
```



```{.output}
      stig1       stig2       stig3       stig4 
         36          36          36          36 
stigma_post    mhl_post help_intent sought_help 
         36          36          65          36 
```



Then check whether students with missing answers differ from the others on things you *do* know. If they do, the data aren't MCAR, and dropping them could bias your results:



```{.r}
clean$missing_post <- is.na(clean$stigma_post)
aggregate(stigma_pre ~ missing_post, data = clean, FUN = mean)
```



```{.output}
  missing_post stigma_pre
1        FALSE   2.878989
2         TRUE   2.965278
```



::: {.box .worked}
**Problem.** Count missing values per column and check whether skipping relates to family support.



```{.r}
svy <- read.csv("school_survey.csv")
colSums(is.na(svy[, c("stigma_post", "help_intent", "family_support")]))
```



```{.output}
   stigma_post    help_intent family_support 
            36             65              0 
```



```{.r}
tapply(svy$family_support, is.na(svy$help_intent), mean)
```



```{.output}
   FALSE     TRUE 
3.558879 3.307692 
```



**Answer:** Students who skipped `help_intent` (the `TRUE` group) have lower average family support, so missingness isn't random (Chapter 21 shows what to do about it).
:::

### Listwise deletion adds up

Most R functions quietly drop any row with a missing value in any variable used, called **listwise deletion** or complete-case analysis. Each variable might only be missing a few percent, but the losses add up:



```{.r}
sum(complete.cases(clean[, c("stigma_post", "help_intent")]))
```



```{.output}
[1] 535
```



Always report how many cases each analysis actually used, and why the others were excluded. In an intervention study, missing outcomes are called **attrition**; compare how many dropped out in each group, because a program that pushes some students away can look better than it is.

::: {.box .worked}
**Problem.** 100 students; 5% are missing on each of 6 variables, independently. If you keep only complete rows, how many students remain?

1. Chance a student has **all 6**: $0.95^6 = 0.735$.
2. Expected complete students: $0.735 \times 100 \approx 74$.



```{.r}
0.95^6 * 100
```



```{.output}
[1] 73.50919
```



**Answer:** About 74. Small amounts of missingness per variable can remove a quarter of your sample.
:::

## Summary

- Clean in order: import and look → keep the right people → protect privacy → consistent text → fix types → missing and impossible values → build variables → check and save.
- Never edit raw data by hand. Script every step, and keep a codebook and cleaning log.
- Standardize IDs before finding duplicates; resolve duplicates with a written rule.
- Turn missing-value codes (−99) into `NA`; range-check every variable.
- Reverse-code items with $(\text{max} + \text{min}) - x$; score scales with a pre-set missing-item rule.
- Flag careless responders (attention checks, speeding) and report results with and without them.
- Errors, real extremes and values from another population need different treatment. The $|z| > 3$ rule can miss outliers; **Tukey's fences** are sturdier.
- Missing data can be **MCAR**, **MAR** or **MNAR**. Check whether people with missing data differ, and report how many cases each analysis used.
