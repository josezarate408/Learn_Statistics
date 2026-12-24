

Here's something statistics classes rarely admit: real data arrive messy. Students type their ID three different ways, someone writes "8 hrs" instead of 8, a missing answer is coded as −99, and one student says they sleep 71 hours a night. None of these problems announces itself. R will happily average −99 along with everyone else's answers and hand you a wrong result with no warning.

Researchers often say that **80% of data analysis is cleaning**. This chapter walks you through cleaning a real messy file, step by step, and then shows you how to screen the cleaned data for unusual values and missing answers.

## Cleaning has an order

You can't fix everything at once, because some steps depend on others. You can't find duplicate students until their IDs are written the same way, and you can't turn "8 hrs" into a number until you've stripped the text. Here's a reliable order:

::: {.box .analogy}
Cleaning data is like doing laundry. You sort before you wash, wash before you dry, and dry before you fold. Fold first and you'll fold wet clothes. In the same way, you can't find duplicate students until their IDs are written the same way.

**Remember:** clean in order: import, keep the right people, protect privacy, fix text, fix types, fix missing and impossible values, build variables, check and save.
:::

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

## Your toolkit: packages and how to read the code

New to coding? Read this section first. It explains the tools the rest of the chapter uses, and after every piece of code you'll find a **"The code, line by line"** box that explains it in plain words.

### What is a package?

R comes with hundreds of commands built in. People call these **base R**. A **package** is an add-on: a bundle of extra commands that someone wrote and shared for free. Using a package takes two steps:



```{.r}
install.packages("dplyr")   # step 1: download it (once per computer)
library(dplyr)              # step 2: switch it on (every time you open R)
```



::: {.box .analogy}
Installing a package is like downloading an app to your phone: you do it once. `library()` is like opening the app: you do it every session. If R says `could not find function "case_when"`, you almost always forgot the `library()` line.
:::

You can also borrow one command from a package without switching the whole package on, by writing `package::command()`. For example, `tools::toTitleCase("spanish")` uses the `toTitleCase()` command from the `tools` package.

### The packages this chapter uses

Most of this chapter uses base R on purpose, so you can see every step. Only two add-ons appear:

| Package | Need to install? | What it's for | What we use from it |
|---|---|---|---|
| **base R** | No, always on | Reading files, editing text, picking rows, counting | `read.csv()`, `gsub()`, `ifelse()`, `table()`, `duplicated()`, `rowMeans()`, `stopifnot()`, `write.csv()` |
| **dplyr** | Yes, once | Changing several columns in one readable step | `mutate()` and `case_when()` in Step 4 |
| **tools** | No, comes with R | Small helpers | `toTitleCase()` capitalizes words |
| **ggplot2** | Yes, once | Graphs | the box plot near the end |

### Packages you'll meet elsewhere

Other tutorials often use these cleaning packages. They do the same jobs as the base R code in this chapter, just in fewer keystrokes. Learn the long way first, then use the shortcuts once you understand what they do.

| Package | Purpose | Shortcut | Same as this chapter's |
|---|---|---|---|
| **janitor** | Tidy names, find duplicates | `clean_names(raw)` | `names(raw) <- gsub(..., tolower(names(raw)))` |
| **stringr** | Work with text | `str_remove_all(x, "[^0-9]")` | `gsub("[^0-9]", "", x)` |
| **dplyr** | Change and filter data | `na_if(x, -99)` | `ifelse(x == -99, NA, x)` |
| **dplyr** | Keep one copy per ID | `distinct(d, student_id, .keep_all = TRUE)` | `d[!duplicated(d$student_id), ]` |
| **readr** | Read files faster | `read_csv("file.csv")` | `read.csv("file.csv")` |
| **naniar** | Summarize and plot missing data | `miss_var_summary(d)` | `colSums(is.na(d))` |

### Reading R code: the symbols you'll see

| Symbol | Say it as | Example |
|---|---|---|
| `<-` | "store this under the name…" | `x <- 5` saves 5 as `x` |
| `#` | a comment: R ignores the rest of the line | `# notes to yourself` |
| `c()` | "combine": make a list of values (a *vector*) | `c(3, 4, 5)` |
| `d$sleep` | "the `sleep` column of the data `d`" | `mean(d$sleep)` |
| `d[rows, columns]` | "pick these rows and these columns"; a blank side means "all" | `d[1:2, ]` is the first two rows |
| `==` `!=` | "is equal to", "is not equal to" | `consent == "Yes"` |
| `&` `\|` `!` | "and", "or", "not" | `age > 12 & age < 15` |
| `NA` | a missing value | `c(4, NA, 3)` |
| `\|>` | the pipe: "and then", which passes the result to the next command | `d \|> mutate(...)` |
| `na.rm = TRUE` | "ignore missing values" | `mean(x, na.rm = TRUE)` |

::: {.box .remember}
**Read nested code from the inside out.** In `as.integer(gsub("[^0-9]", "", id))`, R first runs `gsub()`, then hands its result to `as.integer()`.
:::

### Text patterns (regular expressions)

Cleaning text uses **patterns**, little codes that describe what to look for. `gsub(pattern, replacement, text)` finds every match of the pattern and replaces it; `grepl(pattern, text)` just answers TRUE or FALSE for "is it there?". The patterns in this chapter use these pieces:

| Pattern | Means | Example match |
|---|---|---|
| `[0-9]` | any one digit | the 7 in "ID7" |
| `[a-z]`, `[A-Z]` | any lower-case / capital letter | "g", "G" |
| `[^0-9]` | any character that is **not** a digit (`^` inside brackets means "not") | the "ID" in "ID7" |
| `+` | one or more of the thing before it | `[0-9]+` matches "007" |
| `\\.` | a real period (a plain `.` means "any character") | the "." in "Mr." |
| `(Mr\|Ms)` | either "Mr" or "Ms" | "Ms" |



```{.r}
gsub("[^0-9]", "", "ID-007")      # delete every non-digit
```



```{.output}
[1] "007"
```



```{.r}
grepl("hrs", c("8 hrs", "7.5"))   # does each entry contain "hrs"?
```



```{.output}
[1]  TRUE FALSE
```



## Step 1: Import and look

Our raw file is an export from an online survey platform, the kind of file Qualtrics produces. Those platforms add two extra rows under the column names (the full question text and some internal IDs). If you read the file normally, R sees text in every column and stores all the numbers as text. So we read everything as text first and convert later, on purpose:

::: {.box .analogy}
Reading everything as text first is like unpacking a moving box onto the floor before putting things away. You see exactly what arrived, including the packing slips (the extra header rows), before deciding where each thing goes.

**Remember:** read it as text, look at it, then convert.
:::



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



::: {.box .code}
This code opens the file and takes a first look.

- `read.csv("school_survey_raw.csv", ...)` opens a CSV file. A CSV is a spreadsheet saved as plain text, with commas between the cells.
- `colClasses = "character"` says "treat every column as text for now." We'll convert to numbers ourselves, later.
- `raw <-` stores the result under the name `raw`.
- `dim(raw)` gives the size: number of rows, then number of columns.
- `raw[1:2, c("Grade", "Q12_1", "Sleep")]` shows rows 1 to 2 (`1:2` means "1 through 2") and only those three columns.
:::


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



::: {.box .code}
This code drops the two junk rows and tidies the column names.

- `raw[-(1:2), ]`: the minus sign means "everything **except**." So: all rows except 1 and 2, and all columns (nothing after the comma). Saving it back into `raw` replaces the old version.
- `names(raw)` is the list of column names.
- `tolower()` makes them lower case: "Q12_1" becomes "q12_1".
- `gsub("[^a-z0-9]+", "_", ...)` finds every run of characters that aren't letters or digits (spaces, dots, dashes) and replaces it with one underscore: "Home Language" becomes "home_language".
- `nrow(raw)` counts the rows.
- Shortcut: `janitor::clean_names(raw)` does the renaming in one step.
:::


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



**The code:**

`age == "thirteen"` finds the word; `age[...] <- "13"` overwrites just that entry. Then `as.numeric()` can convert all four values.


**Answer:** Looking first (with `str()`, `head()`, `summary()`) finds problems like this before they silently break an analysis.
:::

## Step 2: Keep the right people

### Test runs and consent

Survey platforms record "previews" when researchers test the survey, and some students decline consent. Neither belongs in the data:

::: {.box .analogy}
Preview responses are like rehearsal photos on a wedding photographer's camera: useful for testing the lights, but they don't belong in the wedding album. Students who said no to consent asked not to be in the album at all.

**Remember:** remove test runs and non-consenters before anything else.
:::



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



::: {.box .code}
This code counts first, then keeps only the right rows.

- `table(raw$status)` counts how many rows have each value of `status`. Always count **before** you filter, so you know what you're removing.
- Inside `raw[ , ]`, the part before the comma is a rule checked on every row: `status != "Survey Preview"` (it's not a test run) `&` (and) `consent == "Yes"`. Rows where both are TRUE are kept.
- Nothing after the comma means "keep all columns."
- The result is saved as `d`, our working copy. `raw` stays untouched in case we need it.
:::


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



**The code:**

- `grepl("test", raw_ex$id, ignore.case = TRUE)` is TRUE when the ID contains "test" in any capitalization; `!` flips it to "doesn't contain test."
- `& raw_ex$consent == "Yes"` adds the second condition. `raw_ex[keep, ]` keeps the rows where both are TRUE.


1. Drop IDs containing "test" (in any capitalization): 2 rows.
2. Drop S02, who didn't consent: 1 row.

**Answer:** 3 rows remain: S01, S03, S04. Record how many you dropped and why.
:::

### Making IDs match

Student IDs were typed by hand, so the same student might appear as `ID007`, `id007` or `ID7`. R sees those as three different people. Pull out just the digits and rebuild every ID in one format:

::: {.box .analogy}
"ID007," "id007" and "ID7" are like one person writing their name as "Jo," "JO" and "Josephine" on three sign-in sheets. A human knows it's the same person; a computer sees three strangers. Rewriting every ID in one format is giving everyone the same name tag.

**Remember:** standardize IDs before you look for duplicates.
:::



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



::: {.box .code}
Read the long line from the inside out:

1. `gsub("[^0-9]", "", d$student_id)` deletes every non-digit: "id007" becomes "007" and "ID7" becomes "7".
2. `as.integer()` turns the text "007" into the number 7.
3. `sprintf("ID%03d", ...)` writes the number into a template. `%03d` means "a whole number, at least 3 digits, padded with zeros," so 7 becomes "ID007".

`unique()` lists each different value once, and `head(..., 12)` shows only the first 12.
:::


Now we can count duplicates:



```{.r}
sum(duplicated(d$student_id))
```



```{.output}
[1] 10
```



::: {.box .code}
This line counts repeated IDs.

- `duplicated()` gives TRUE for every ID that already appeared higher up in the column, and FALSE for first appearances.
- `sum()` adds them up. R counts TRUE as 1 and FALSE as 0, so the sum is the number of extra copies.
:::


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



**The code:**

Inside out: `gsub()` deletes non-digits, `as.integer()` makes numbers, and `sprintf("S%02d", num)` writes them as S plus two digits.


1. Strip everything except digits: 1, 1, 3.
2. Rebuild with a capital S and two digits.

**Answer:** "S01", "S01", "S03". Note that "s1" and "S01" turn out to be the **same** student, so check for duplicates next.
:::

### Duplicates need a rule

Some students started the survey, stopped, and started again. Never let R pick which copy to keep at random. Decide a rule and write it down. Ours: **keep the finished submission; if there are several, keep the latest.**

::: {.box .analogy}
Think of a student who hands in an essay twice. The teacher needs a rule ("grade the final version") written down **before** reading either one, or the choice could be swayed by which version scores better.

**Remember:** decide the duplicate rule first, write it down, then apply it.
:::



```{.r}
d <- d[order(d$student_id, -(d$finished == "True"), -as.numeric(as.POSIXct(d$startdate))), ]
d <- d[!duplicated(d$student_id), ]
nrow(d)
```



```{.output}
[1] 600
```



::: {.box .code}
This code sorts each student's copies so the best one comes first, then keeps one copy per student.

- `order(...)` works out a sorting order, and `d[order(...), ]` rearranges the rows in that order.
- The sort keys, in priority order:
    - `d$student_id`: puts each student's copies next to each other.
    - `-(d$finished == "True")`: the comparison is TRUE (1) for finished surveys. The minus sign flips it to −1, so finished copies sort **before** unfinished ones (0).
    - `-as.numeric(as.POSIXct(d$startdate))`: `as.POSIXct()` turns the date text into a real date-time, `as.numeric()` turns that into a number of seconds, and the minus puts the newest first.
- `!duplicated(d$student_id)`: `duplicated()` is TRUE for later copies, and `!` (not) flips it, so it's TRUE only for each student's first, best copy. Those rows are kept.
- Shortcut: after sorting, `dplyr::distinct(d, student_id, .keep_all = TRUE)` does the same as the last step.
:::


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



**The code:**

- `rowSums(!is.na(...))` counts answered items in each row.
- `order(resp$id, -resp$n_answered)` sorts by ID, then most complete first (the minus flips the order).
- `!duplicated(resp$id)` keeps the first row for each ID.


1. Count answered items: S01's rows have 1 and 2.
2. Sort so the most complete row comes first, then keep the first per ID.

**Answer:** S01's second row (q1 = 4, q2 = 5) is kept. Decide the rule **before** looking at the answers, and write it down.
:::

## Step 3: Protect privacy

Analysis files shouldn't contain names or anything else that identifies a person. Drop the direct identifiers:

::: {.box .analogy}
It's like blacking out names on a document before passing it around the office. The information you need for the analysis stays; anything that could point to a real person goes.

**Remember:** the analysis file should never be able to identify anyone.
:::



```{.r}
d$first_name <- NULL
d$responseid <- NULL
```



::: {.box .code}
Storing `NULL` ("nothing") in a column deletes that column.
:::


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



::: {.box .code}
This code finds teachers' names in comments and hides them.

- `d$comments != ""` is TRUE for comments that aren't empty, so `d$comments[...]` picks only real comments, and `head(..., 4)` shows four of them.
- The pattern `(Mr|Ms|Mrs|Dr)\\. [A-Z][a-z]+` reads: a title, then a real period, a space, one capital letter, then one or more lower-case letters. It matches "Mr. Nguyen".
- `gsub()` replaces every match with "[name]".
:::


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

::: {.box .analogy}
Free-typed answers are like a stack of mail addressed to "St.," "Street" and "street" for the same road. The post office has to recognize they're all one place. Recoding to one spelling is that sorting step.

**Remember:** one category, one spelling.
:::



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



::: {.box .code}
`table()` counts each spelling exactly as typed, so you can see every version that needs fixing.
:::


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



::: {.box .code}
This is the longest piece of code in the chapter, so take it one line at a time.

- `library(dplyr)` switches on the dplyr package (install it once first with `install.packages("dplyr")`).
- `d |> mutate(...)` reads "take `d`, **and then** change some columns." Inside `mutate()`, each line has the form `column = new value`, separated by commas. Inside `mutate()` you can write `gender` instead of `d$gender`.
- `gender = tolower(trimws(gender))`: `trimws()` removes spaces at the start and end, then `tolower()` makes it lower case. " Girl " becomes "girl".
- `case_when()` is a list of if-then rules written as `condition ~ result`. R checks them from top to bottom, and the first rule that's true wins.
    - `gender %in% c("girl", "f", "female") ~ "girl"` means "if gender is one of these three, write girl." `%in%` means "is one of."
    - `TRUE ~ NA_character_` is the "everything else" rule: anything not matched above becomes missing. (`NA_character_` is a missing value of the text type; `case_when()` needs every result to be the same type.)
- `tools::toTitleCase(tolower(trimws(home_language)))` trims, lower-cases, then capitalizes each word, so "SPANISH " becomes "Spanish".
- `ifelse(test, yes, no)` checks each value: if the test is true it uses `yes`, otherwise `no`. Here, empty text `""` becomes `NA`.
- The `condition` line writes "CRMHL" if the cleaned text is "crmhl", and otherwise keeps the lower-case text.
- `d <-` at the very start saves all the changes back into `d`.
- The three `table(..., useNA = "ifany")` lines count each category again, including missing values, so you can check the result.
:::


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



**The code:**

`tolower(trimws(g))` tidies spaces and capitals; `g[g %in% c(...)] <- "girl"` overwrites every value that's one of those spellings.


**Answer:** Two clean levels: boy 2, girl 4. Lowercase and trim spaces first; then map synonyms.
:::

## Step 5: Fix types

Now turn text into numbers. Most columns are easy, but sleep has entries like "8.7 hrs". Strip everything that isn't a digit or a decimal point, then convert:

::: {.box .analogy}
"8.7 hrs" is like a price tag still stuck to a can: you can't add up prices while the tags have dollar signs and words on them. Peel off the letters and what's left is a number R can do math with.

**Remember:** strip the words, then convert to numbers.
:::



```{.r}
d$sleep[grepl("hrs", d$sleep)][1:4]
```



```{.output}
[1] "10.3 hrs" "10.2 hrs" "7.5 hrs"  "10.1 hrs"
```



```{.r}
d$sleep <- as.numeric(gsub("[^0-9.]", "", d$sleep))
```



::: {.box .code}
This code turns sleep text into numbers.

- `grepl("hrs", d$sleep)` is TRUE for entries containing "hrs". `d$sleep[...]` picks those entries and `[1:4]` shows the first four.
- `gsub("[^0-9.]", "", d$sleep)` deletes everything except digits and periods: "8.7 hrs" becomes "8.7". (Inside square brackets, `.` is just a period.)
- `as.numeric()` turns the text "8.7" into the number 8.7.
:::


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



::: {.box .code}
This code uses one `ifelse()` inside another to handle three possible answers.

- Read it as: if the answer is "Yes", give 1; **otherwise**, if it's "No", give 0; otherwise (blank or anything unexpected), give `NA`.
- The `first_gen` line works the same way, but gives TRUE/FALSE instead of 1/0.
:::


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



::: {.box .code}
This code converts 14 columns to numbers at once.

- `num_cols` is a list of column names, made with `c()`.
- `d[num_cols]` is the data with only those columns.
- `lapply(columns, as.numeric)` applies `as.numeric()` to each column in turn. Saving the result back into `d[num_cols]` replaces those columns. It saves you writing `as.numeric()` 14 times.
- `str()` shows each column's **str**ucture: its type (`num` = number, `chr` = text) and its first few values.
:::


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



**The code:**

`gsub(",", ".", s)` replaces each comma with a period, so "7,5" becomes "7.5" and converts properly.


**Answer:** 7.5, 8, 7.5. Always check how many `NA`s a conversion creates; each new NA is a value that didn't convert.
:::

## Step 6: Missing codes and impossible values

### Missing-value codes

Survey programs often record "skipped" as a code like −99. To R, −99 is a perfectly good number, and it will drag every average down. Turn the codes into real missing values:

::: {.box .analogy}
−99 is like writing "0" on a test for a student who was absent. Averaged in, it makes the class look worse than it is. The honest record is "absent" (`NA`), not a fake score.

**Remember:** turn missing codes into `NA` before you calculate anything.
:::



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



::: {.box .code}
This code replaces the −99 code with real missing values.

- `sum(d$q12_1 == -99, na.rm = TRUE)` counts the −99s. `na.rm = TRUE` means "ignore missing values"; without it, any `NA` would make the answer `NA`.
- `function(x) ifelse(x == -99, NA, x)` is a tiny homemade function. Given a column `x`, it puts `NA` where the value is −99 and keeps every other value.
- `lapply()` runs that function on every numeric column. Counting again gives 0, which confirms it worked.
- Shortcut: `dplyr::na_if(x, -99)`.
:::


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



**The code:**

`fs[fs == -99] <- NA` overwrites every −99 with `NA`; `na.rm = TRUE` then averages the real values.


**Answer:** 4, not −37.2. One unfixed code can wreck every statistic.
:::

### Range checks

A **range check** compares each variable's smallest and largest values with what's possible. This one step catches most data errors:

::: {.box .analogy}
It's the "does this make sense?" check a pharmacist does: a dose ten times larger than normal gets a phone call, even if the handwriting is perfect. A student reporting 25 hours of sleep gets the same treatment.

**Remember:** compare every min and max with what's possible.
:::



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



::: {.box .code}
This code shows the lowest and highest value of each column.

- `range(x, na.rm = TRUE)` gives the smallest and largest value, ignoring missing ones.
- `sapply()` is like `lapply()`, but it arranges the results as a neat table: one column per variable, with the minimum in row 1 and the maximum in row 2.
:::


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



::: {.box .code}
This code marks the impossible values, then deletes them.

- `with(d, ...)` lets you write `sleep` instead of `d$sleep` inside the brackets.
- `sleep < 3 | sleep > 14` is TRUE when sleep is too low **or** (`|`) too high.
- `%in% TRUE` handles missing values. If sleep is `NA`, the comparison gives `NA`, and `NA %in% TRUE` is FALSE, so a blank answer isn't counted as impossible.
- `sum(d$flag_impossible)` counts the flagged students.
- `d$sleep[d$sleep < 3 | d$sleep > 14] <- NA` picks only the impossible sleep values and overwrites them with `NA`. The next two lines do the same for the other columns.
:::


::: {.box .worked}
**Problem.** A 1–5 rating column contains 3, 4, 44, 2, 0. Which values are impossible, and what do you do?



```{.r}
r <- c(3, 4, 44, 2, 0)
which(r < 1 | r > 5)
```



```{.output}
[1] 3 5
```



**The code:**

The test `(r < 1 | r > 5)` is TRUE for values outside 1–5, and `which()` gives their positions.


1. Positions 3 (44) and 5 (0) are outside 1–5.
2. 44 is probably a double-typed 4, but you can't be sure; set both to `NA` unless the original paper form shows the right value.

**Answer:** Flag 44 and 0, set them to missing (or correct from the source), and log the change.
:::

## Step 7: Build the variables you need

### Reverse-coding

Most stigma items are worded so that **higher = more stigma** ("Mental health problems are a sign of weakness"). Item 3 is worded the opposite way ("People with mental health problems deserve respect"), so a 5 there means *low* stigma. Before averaging, flip it so it points the same way as the others. On a scale from 1 to 5:

::: {.box .analogy}
Imagine a survey where most questions ask "How hot is it?" and one asks "How cold is it?" A 5 on the cold question means the **opposite** of a 5 on the others. Flipping it (6 − score) makes all the questions point the same way before you add them up.

**Remember:** flip the odd-one-out items so high always means the same thing.
:::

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



::: {.box .code}
This code flips item 3 and checks the result.

- `6 - d$q12_3` subtracts every answer from 6. R does the sum for the whole column at once.
- The answer goes in a **new** column, `q12_3r` (r for reversed), so the original stays available for checking.
- `table(original = ..., reversed = ...)` makes a two-way table, so you can see that every 1 became a 5, every 2 became a 4, and so on.
:::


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



**The code:**

`6 - item3` flips every value at once.


**Answer:** 1, 2, 5, 3. Now high means more stigma, like the other items.
:::

### Scale scores with a missing-item rule

The stigma score is the average of the four items. What if a student skipped one? A common rule: **average the answered items, but only if at least 75% were answered** (here, at least 3 of 4). Decide the rule before you look at results.

::: {.box .analogy}
Think of grading a student who missed one of four quizzes. Averaging the three they took is fair. Averaging one quiz would be a guess. The "at least 3 of 4" rule draws that line in advance.

**Remember:** average the answered items, but only if enough were answered.
:::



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



::: {.box .code}
This code scores each student, using the "at least 3 of 4" rule.

- `items <- d[, c(...)]` keeps just the four stigma columns.
- `is.na(items)` is TRUE where an answer is missing; `!` flips it to TRUE where it was answered.
- `rowSums()` adds across each row, counting TRUEs as 1, which gives how many items each student answered.
- `rowMeans(items, na.rm = TRUE)` gives each student's average of the items they answered.
- `ifelse(answered >= 3, average, NA)` keeps the average only if at least 3 items were answered.
- `summary()` shows the minimum, quartiles, mean, maximum and number of `NA`s.
:::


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



**The code:**

- `rbind()` stacks the two students as rows A and B.
- `rowSums(!is.na(...))` counts answered items; `rowMeans(..., na.rm = TRUE)` averages them; `ifelse(n_ans >= 3, ...)` keeps the average only with 3+ answers.
- `cbind()` prints the count and score side by side.


1. A answered 3 → score $= (2 + 3 + 3)/3 = 2.67$.
2. B answered only 2 → score is `NA`.

**Answer:** A = 2.67, B = missing.
:::

### Flagging careless responses

Some students click through without reading. Two simple flags:

::: {.box .analogy}
An attention check is like a "please press the red button" sign on a factory line: if someone presses green, they weren't reading. A survey finished in a third of the typical time is like reading a novel in ten minutes.

**Remember:** flag careless responders, then decide and report what you did.
:::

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



::: {.box .code}
This code makes two TRUE/FALSE flag columns.

- `d$q13_attn != 4 & !is.na(d$q13_attn)`: the student gave an answer other than 4 **and** actually answered (a blank isn't a fail).
- `median(d$duration_seconds, na.rm = TRUE) / 3` is a third of the typical time; anyone faster (`<`) is flagged.
- `c(failed_attention = ..., speeders = ...)` makes a small labeled list so both counts print together.
:::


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



**The code:**

`resp$check != 2 | resp$minutes < 3` is TRUE if the student failed the check **or** (`|`) was too fast.


**Answer:** Student 2 (too fast) and student 3 (failed the check) are flagged. Report results with and without them.
:::

## Step 8: Check and save

Write your rules as checks that stop the script if they're broken. `stopifnot()` does nothing when everything is fine and throws an error when something isn't:

::: {.box .analogy}
`stopifnot()` is a smoke detector for your script. It stays silent while everything is fine and goes off the moment a rule is broken, so problems can't slip through quietly.

**Remember:** write your rules as checks that stop the script.
:::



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



::: {.box .code}
Each line inside `stopifnot()` is a statement that should be TRUE.

- `!any(duplicated(d$student_id))`: `any()` is TRUE if at least one ID is duplicated, so `!any(...)` means "no duplicates."
- `all(d$grade %in% 6:8)`: `all()` is TRUE only if every value passes, so this means "every grade is 6, 7 or 8."
- `na.rm = TRUE` inside `all()` skips missing values.
- If any statement is FALSE, R stops and prints which one failed. If all are TRUE, nothing happens and the script continues.
:::


Then save the cleaned data under a **new** name, and keep two short documents alongside it:

- A **codebook** (data dictionary): every variable's name, meaning, type, allowed values and missing codes.
- A **cleaning log**: every change you made and why ("Removed 3 survey previews and 5 non-consenting students; kept the finished, latest copy of 10 duplicate IDs; set 3 impossible sleep values to NA").



```{.r}
write.csv(d, "output/survey_clean.csv", row.names = FALSE)
```



::: {.box .code}
This code saves the finished data.

- `write.csv(d, "output/survey_clean.csv")` saves `d` as a new CSV file in a folder called `output`. The raw file is never overwritten.
- `row.names = FALSE` stops R from adding an extra first column of row numbers.
- `eval=FALSE` just means the book shows this code without running it, because the website can't save files. Run it in your own R.
:::


::: {.box .worked}
**Problem.** You cleaned 618 raw rows down to 600. Write the two checks you'd run before saving.

1. Counts add up: rows removed for each reason should sum to $618 - 600 = 18$ (e.g., 6 test rows + 4 non-consent + 8 duplicates).
2. No impossible values remain: `summary()` shows every rating within 1–5 and no −99s.



```{.r}
stopifnot(nrow(clean) == 600, all(clean$stig1 %in% c(1:5, NA)))
write.csv(clean, "data/school_survey_clean.csv", row.names = FALSE)
```



**The code:**

`stopifnot()` halts the script if either statement is false; `%in% c(1:5, NA)` allows only 1–5 or blank. Then `write.csv()` saves the file.


**Answer:** Automatic checks (`stopifnot`) make your script stop loudly if something is wrong.
:::

## Screening the clean data

Clean data can still contain surprises. Three kinds of unusual values are often lumped together as "outliers," but they need different treatment:

::: {.box .analogy}
Three different visitors can set off the same motion sensor: a burglar (a data error), the cat (a real but unusual value) and a neighbor who wandered into the wrong yard (someone outside your population). They need very different responses.

**Remember:** find out **why** a value is unusual before deciding what to do.
:::

| Kind | Example | What to do |
|---|---|---|
| **Error** | Sleep of 71 hours; a 7 on a 1–5 scale | Fix if you can; otherwise set to `NA` |
| **Real but extreme** | A student who visited the counselor 20 times | **Keep it.** It's real information. Use methods that aren't thrown off by extremes. |
| **From a different population** | A teacher's response in a student survey; someone who misunderstood the instructions | Exclude, with a written reason that would apply no matter what the result |

Statistics can **flag** unusual values. Only you, with knowledge of how the data were collected, can decide which kind they are.

### Flagging outliers with z-scores

One rule flags any value more than 3 standard deviations from the mean ($|z| > 3$). It has a sneaky weakness: outliers inflate the standard deviation, which shrinks their own z-scores, so extreme values can hide themselves.

::: {.box .analogy}
It's like judging how loud someone is by comparing them with the room's average noise, when that person is the one making the room noisy. The loud voice raises the average and the spread, so it doesn't look as loud as it is.

**Remember:** extreme values inflate the SD and can hide from the z-score rule.
:::



```{.r}
rt <- c(410, 455, 470, 480, 495, 505, 520, 530, 560, 880, 1650)   # reaction times (ms)
z <- (rt - mean(rt)) / sd(rt)
round(z, 1)
```



```{.output}
 [1] -0.6 -0.5 -0.5 -0.4 -0.4 -0.4 -0.3 -0.3 -0.2  0.7
[11]  2.8
```



::: {.box .code}
This code computes a z-score for every value.

- `rt <- c(...)` stores 11 reaction times.
- `(rt - mean(rt)) / sd(rt)` is the z-score formula. R applies it to all 11 values at once.
- `round(z, 1)` rounds to 1 decimal place so it's easier to read.
:::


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



**The code:**

The z-score formula applied to all six times at once, rounded to 2 decimals.


**Answer:** Not flagged. The outlier inflates the SD it's being measured with, which is why z-scores miss outliers in small samples.
:::

### Tukey's fences

A sturdier rule uses quartiles, which extreme values barely move. Flag anything more than 1.5 IQRs beyond the box:

::: {.box .analogy}
Fences are built from the quartiles, the middle of the crowd, which a few extreme values barely move. It's like marking a playground boundary from where most kids actually play, not from where one kid wandered off.

**Remember:** flag anything more than 1.5 IQRs beyond the box.
:::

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



::: {.box .code}
This code works out Tukey's fences and shows the values outside them.

- `quantile(rt, c(0.25, 0.75))` gives Q1 and Q3, the values 25% and 75% of the way up the sorted data.
- `IQR(rt)` is Q3 − Q1. `q[1]` is Q1 and `q[2]` is Q3.
- `fences` stores the lower and upper fence.
- `rt[rt < fences[1] | rt > fences[2]]` shows only the values below the lower fence or above the upper fence.
:::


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



**The code:**

- `qs` stores Q1 and Q3 (typing `qs` after the semicolon prints them).
- `qs[[1]]` is Q1 and `qs[[2]]` is Q3; double brackets give the plain number without its label.
- `c(lower = ..., upper = ...)` prints both fences with labels.


1. Q1 = 427.5, Q3 = 467.5, so IQR = 40.
2. Fences: $427.5 - 60 = 367.5$ and $467.5 + 60 = 527.5$.
3. 2000 > 527.5 → **flagged**.

**Answer:** Tukey's fences catch it, because quartiles aren't pulled by the outlier.
:::

### What to do with flagged values

Investigate first (check the original records). Then choose and **document** one of: correct the error, set it to missing, keep it and use methods that resist extremes (medians, rank-based tests), or **winsorize** (replace the extreme with the fence value). The most convincing approach is a **sensitivity analysis**: run your analysis with and without the flagged values and report both.

::: {.box .analogy}
A sensitivity analysis is like checking a recipe with and without the questionable ingredient. If the cake turns out the same either way, the ingredient didn't matter. If it changes, you tell people.

**Remember:** run it both ways and report whether the conclusion changes.
:::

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

::: {.box .analogy}
Imagine judging a restaurant only by the customers who answered a survey. If the unhappy ones walked out without answering, the restaurant looks better than it is. Missing data are dangerous when the missing people differ from the rest.

**Remember:** the worry isn't how much is missing, but **who** is missing.
:::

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



::: {.box .code}
This code counts the missing values in each column.

- `read.csv("school_survey.csv")` opens the already-cleaned version of the survey.
- `is.na(clean)` makes a TRUE/FALSE copy of the whole table: TRUE wherever a value is missing.
- `colSums()` adds each column, which counts its missing values.
- `[... > 0]` shows only the columns with at least one missing value.
:::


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



::: {.box .code}
This code compares students with and without a missing score.

- `clean$missing_post <- is.na(clean$stigma_post)` makes a new column: TRUE if the student's post-test stigma score is missing.
- `aggregate(stigma_pre ~ missing_post, data = clean, FUN = mean)` gives the average pre-test stigma for each group. Read `~` as "split by": average `stigma_pre`, split by `missing_post`.
:::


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



**The code:**

- `colSums(is.na(...))` counts missing values in each of three columns.
- `tapply(x, group, mean)` averages `x` within each group. Here the groups are FALSE (answered `help_intent`) and TRUE (skipped it).


**Answer:** Students who skipped `help_intent` (the `TRUE` group) have lower average family support, so missingness isn't random (Chapter 21 shows what to do about it).
:::

### Listwise deletion adds up

Most R functions quietly drop any row with a missing value in any variable used, called **listwise deletion** or complete-case analysis. Each variable might only be missing a few percent, but the losses add up:

::: {.box .analogy}
It's like planning a group trip where anyone missing even one form is left behind. Each form is only missing for a few people, but different people miss different forms, so the bus leaves half empty.

**Remember:** small amounts of missingness per variable can add up to a big loss of rows.
:::



```{.r}
sum(complete.cases(clean[, c("stigma_post", "help_intent")]))
```



```{.output}
[1] 535
```



::: {.box .code}
`complete.cases()` is TRUE for each row with no missing values in the chosen columns, and `sum()` counts those rows.
:::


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



**The code:**

`^` means "to the power of": 0.95 multiplied by itself 6 times, then × 100 students.


**Answer:** About 74. Small amounts of missingness per variable can remove a quarter of your sample.
:::

## Cheat sheet: cleaning commands

| Command | What it does | Example |
|---|---|---|
| `read.csv()` | Open a CSV file | `read.csv("file.csv")` |
| `head()`, `str()`, `summary()` | Take a first look | `str(d)` |
| `table()` | Count each value | `table(d$gender, useNA = "ifany")` |
| `d[rule, ]` | Keep the rows where the rule is TRUE | `d[d$consent == "Yes", ]` |
| `trimws()`, `tolower()` | Remove outer spaces; make lower case | `tolower(trimws(" Girl "))` |
| `gsub()` | Find and replace text | `gsub(",", ".", "7,5")` |
| `grepl()` | Does the text contain this? | `grepl("test", id)` |
| `as.numeric()` | Turn text into numbers | `as.numeric("8.7")` |
| `ifelse()` | If-then for every value | `ifelse(x == -99, NA, x)` |
| `case_when()` (dplyr) | Several if-then rules | `case_when(g == "f" ~ "girl", TRUE ~ NA)` |
| `duplicated()` | Is this a repeat of an earlier value? | `sum(duplicated(d$id))` |
| `is.na()` | Is this value missing? | `colSums(is.na(d))` |
| `rowSums()`, `rowMeans()` | Add or average across each row | `rowMeans(items, na.rm = TRUE)` |
| `range()` | Smallest and largest value | `range(d$sleep, na.rm = TRUE)` |
| `stopifnot()` | Stop if a rule is broken | `stopifnot(all(d$grade %in% 6:8))` |
| `write.csv()` | Save to a new file | `write.csv(d, "clean.csv", row.names = FALSE)` |

## Summary

- Base R does most cleaning; packages such as **dplyr**, **janitor** and **stringr** offer shortcuts. Install a package once with `install.packages()`, switch it on each session with `library()`.
- Clean in order: import and look → keep the right people → protect privacy → consistent text → fix types → missing and impossible values → build variables → check and save.
- Never edit raw data by hand. Script every step, and keep a codebook and cleaning log.
- Standardize IDs before finding duplicates; resolve duplicates with a written rule.
- Turn missing-value codes (−99) into `NA`; range-check every variable.
- Reverse-code items with $(\text{max} + \text{min}) - x$; score scales with a pre-set missing-item rule.
- Flag careless responders (attention checks, speeding) and report results with and without them.
- Errors, real extremes and values from another population need different treatment. The $|z| > 3$ rule can miss outliers; **Tukey's fences** are sturdier.
- Missing data can be **MCAR**, **MAR** or **MNAR**. Check whether people with missing data differ, and report how many cases each analysis used.
