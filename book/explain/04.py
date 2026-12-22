E = [
("quiz <- c(18, 15, 20, 12, 17, 19, 14)", [
 "- Lines starting with `#` are comments: notes for humans that R skips.",
 "- `quiz <- c(...)` stores seven scores.",
 "- `mean()` averages them and `range()` gives the lowest and highest.",
 "- `sum(quiz >= 17)` counts how many scores are 17 or more (each TRUE counts as 1).",
]),
("cat(\"Average sleep:\"", [
 "- `sleep3 <- c(...)` stores three sleep times and `avg <- mean(sleep3)` stores their average.",
 "- `cat()` prints a sentence by gluing pieces together: the text, the rounded average, then \"hours\". `\\n` starts a new line at the end.",
]),
("getwd()", [
 "`getwd()` (\"get working directory\") prints the folder R is currently looking in for files.",
]),
("survey <- read.csv(\"data/school_survey.csv\")   # good", [
 "- Line 1 gives the path from the project folder: \"go into `data`, open `school_survey.csv`.\" It works on any computer that has the project.",
 "- Line 2 spells out one person's whole computer path, so it breaks on everyone else's computer.",
]),
("=survey <- read.csv(\"school_survey.csv\")", [
 "`read.csv()` opens the CSV file and turns it into a data frame (a table) in R. `survey <-` stores that table under the name `survey`.",
]),
("dim(survey)      # rows and columns", [
 "- `dim()` gives the number of rows and columns.",
 "- `head(survey, 3)` shows the first 3 rows.",
]),
("str(survey[, 1:8])", [
 "`survey[, 1:8]` keeps all rows and the first 8 columns; `str()` lists each column's type (`int`, `num`, `chr`…) and first few values.",
]),
("summary(survey$sleep_hrs)", [
 "`summary()` gives the minimum, first quartile, median, mean, third quartile and maximum, plus a count of `NA`s if there are any.",
]),
("head(survey$sleep_hrs)", [
 "`survey$sleep_hrs` pulls out one column as a vector. `head()` shows its first 6 values and `mean()` averages the whole column.",
]),
("# row 2, all columns", [
 "- `survey[2, ]`: row 2, all columns (nothing after the comma).",
 "- `survey[1:3, c(\"student_id\", \"sleep_hrs\")]`: rows 1 to 3, only those two columns.",
]),
("eighth <- survey[survey$grade == 8, ]", [
 "- `survey$grade == 8` is TRUE for each 8th grader.",
 "- Putting it before the comma keeps only those rows; nothing after the comma keeps all columns.",
 "- `nrow(eighth)` counts how many 8th graders there are.",
]),
("pets$age_months <- pets$age * 12", [
 "- `data.frame()` builds a table: each `name = c(...)` becomes a column.",
 "- `pets$age_months <- pets$age * 12` creates a new column by multiplying each pet's age by 12.",
 "- Typing `pets` prints the table.",
]),
("survey$condition <- factor(survey$condition, levels", [
 "- `factor(..., levels = c(\"control\", \"CRMHL\"))` turns the text column into categories, with `control` first.",
 "- `levels()` lists the categories in order; `table()` counts each one.",
]),
("feel <- factor(c(\"low\"", [
 "- `ordered = TRUE` tells R the categories have an order: low < medium < high.",
 "- That makes comparisons possible: `feel > \"low\"` is TRUE for medium and high.",
]),
("result <- t.test(survey$sleep_hrs, mu = 8)", [
 "- `t.test()` runs a test (you'll learn it in Chapter 12); its result is a **list** saved as `result`.",
 "- `names(result)` lists the pieces stored inside.",
 "- `result$p.value` pulls out one piece with `$`, just like a column.",
]),
("filter(grade == 8) |>", [
 "Read `|>` as \"and then.\" Each line passes its result to the next:",
 "",
 "1. Start with `survey`,",
 "2. `filter(grade == 8)`: keep rows where grade is 8,",
 "3. `select(...)`: keep these three columns,",
 "4. `arrange(desc(sleep_hrs))`: sort by sleep, highest first (`desc` = descending),",
 "5. `head(4)`: show the first 4 rows.",
 "",
 "Inside dplyr verbs you write column names on their own, without `survey$`.",
]),
("mean_stigma = mean(stigma_post, na.rm = TRUE),", [
 "- `group_by(condition)` splits the students into the control and CRMHL groups.",
 "- `summarise()` makes one row per group. Each `name = calculation` becomes a column:",
 "    - `n()` counts the students in the group,",
 "    - `mean(stigma_post, na.rm = TRUE)` averages stigma, skipping blanks,",
 "    - `mean(sought_help, ...)` gives the proportion who sought help (1 = yes, 0 = no).",
]),
("mutate(sleep_group = ifelse(sleep_hrs >= 8", [
 "- `mutate()` adds a new column. `ifelse(sleep_hrs >= 8, \"8+ hours\", \"under 8\")` labels each student by whether they slept 8 hours or more.",
 "- `count(grade, sleep_group)` counts students in each grade × sleep-group combination.",
]),
("long <- wide |> pivot_longer(", [
 "- `library(tidyr)` switches on the tidyr package, which reshapes data.",
 "- The `wide` line keeps three columns and the first 3 students.",
 "- `pivot_longer(c(stigma_pre, stigma_post), ...)` stacks the two score columns into one: `names_to = \"time\"` makes a column saying which measurement it was, and `values_to = \"stigma\"` makes a column for the score. Each student now has two rows.",
]),
("info <- read.csv(\"school_info_raw.csv\")", [
 "This opens the second file (one row per school) and shows its first 3 rows.",
]),
("joined <- left_join(survey, info, by = \"school_id\")", [
 "- The first line fixes the school IDs, inside out: `gsub(\"[^0-9]\", \"\", ...)` deletes every non-digit (\"S1\" becomes \"1\"), `as.integer()` makes it a number, and `sprintf(\"S%02d\", ...)` writes it back as \"S\" plus two digits (\"S01\").",
 "- `left_join(survey, info, by = \"school_id\")` keeps every student and adds their school's information, matching on `school_id`.",
 "- The `nrow()` line checks that joining didn't add or lose rows. A semicolon puts two commands on one line.",
 "- The last line counts students who got no school information (it should be 0).",
]),
("write.csv(joined, \"output/survey_with_schools.csv\"", [
 "- `write.csv()` saves the table as a new CSV file; `row.names = FALSE` stops R adding a column of row numbers.",
 "- `saveRDS()` saves in R's own format, which keeps factors and column types exactly. Open it later with `readRDS()`.",
]),
("set.seed(2024); sample(1:100, 3)", [
 "- `sample(1:100, 3)` picks 3 random numbers from 1 to 100.",
 "- `set.seed(2024)` sets the starting point of R's random number generator. Running both lines gives the same 3 numbers twice, which is how others can reproduce your \"random\" results.",
]),
# worked examples
("svy$grade[1]", [
 "`dim()` gives rows and columns; `svy$grade[1]` is the first value of the `grade` column.",
]),
("class(svy$sleep_hrs)", [
 "`class()` names the type (numeric, character…), `range()` gives the min and max, and `sum(is.na(...))` counts the missing values.",
]),
("kids$enough <- kids$sleep >= 8", [
 "`kids$sleep >= 8` gives TRUE/FALSE for each child; storing it in `kids$enough` adds it as a new column.",
]),
("kids$name[kids$grade == 7]", [
 "The last line picks from the `name` column only where `grade == 7` is TRUE.",
]),
("kids$sleep[kids$name == \"Cy\"] <- 7.5", [
 "`kids$sleep[kids$name == \"Cy\"] <- 7.5` finds Cy's row and overwrites just that sleep value. The minutes column must then be recomputed, because it was calculated from the old value.",
]),
("table(mood)                                     # alphabetical", [
 "Without levels, `table()` sorts alphabetically. `factor(mood, levels = ...)` sets the order you want, so the second `table()` prints low, ok, high.",
]),
("ana <- list(name = \"Ana\"", [
 "`list()` holds items of different kinds. `ana$quizzes[2]` gets the quizzes item, then its 2nd value; `length(ana)` counts the items (3).",
]),
("summarise(kids_sch = n(), avg_sleep", [
 "Filter to CRMHL schools, group by grade, then make one row per grade with the count (`n()`) and the average sleep rounded to 2 decimals, and finally sort from most to least sleep.",
]),
("long2 <- pivot_longer(w, c(pre, post)", [
 "`pivot_longer()` stacks `pre` and `post` into one `score` column with a `time` label. In the wide table, change is simply `post - pre`, done for every row at once.",
]),
("left_join(kids_sch, schools, by = \"school\")", [
 "Every student is kept and gets their school's size. S03 isn't in the school table, so that student gets `NA`.",
]),
("clean <- subset(svy, !is.na(stigma_post))", [
 "`subset(svy, !is.na(stigma_post))` keeps rows where stigma_post isn't missing; `write.csv()` saves them and `read.csv()` opens the file again.",
]),
("=sample(1:10, 3)", [
 "Setting the same seed before each `sample()` gives the same 3 students both times.",
]),
]
