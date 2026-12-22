W = {
"Scripts: write it down": r"""
**Problem.** Write a short script that stores three students' sleep hours, computes the average and prints a sentence. Why a script instead of the Console?

```{r}
# sleep_check.R: average sleep for three students
sleep <- c(6.5, 8, 7)
avg <- mean(sleep)
cat("Average sleep:", round(avg, 1), "hours\n")
```

1. Lines starting with `#` are **comments**: notes for humans that R ignores.
2. Saving the script means you (or anyone) can re-run every step tomorrow and get the same answer.

**Answer:** Average sleep is 7.2 hours. A script is a recipe; the Console is scrap paper.
""",
"Projects and file paths": r"""
**Problem.** Your project folder is `stats_project/`, with the data in `stats_project/data/survey.csv`. Your script runs from `stats_project/`. Write the path to read the file, and explain why `C:/Users/JZ/Desktop/survey.csv` is a bad idea.

1. Use a **relative** path, starting from the project folder: `read.csv("data/survey.csv")`.
2. An **absolute** path like `C:/Users/JZ/...` only exists on one computer; it breaks for a classmate, or for you on a new laptop.

**Answer:** `read.csv("data/survey.csv")`. Keep everything inside one RStudio Project and use relative paths.
""",
"Loading data": r"""
**Problem.** Load the survey and report how many students and variables it has, and the first student's grade.

```{r}
survey <- read.csv("school_survey.csv")
dim(survey)
survey$grade[1]
```

1. `dim()` gives rows (students) then columns (variables).
2. `survey$grade[1]` takes the `grade` column, then its first value.

**Answer:** 600 students and 20 variables; the first student is in grade `r survey$grade[1]`.
""",
"Look before you analyze": r"""
**Problem.** Before analyzing `sleep_hrs`, check its type, range and any missing values. Is anything suspicious?

```{r}
survey <- read.csv("school_survey.csv")
class(survey$sleep_hrs)
range(survey$sleep_hrs)
sum(is.na(survey$sleep_hrs))
```

1. It's numeric, good.
2. The range runs from `r min(survey$sleep_hrs)` to `r max(survey$sleep_hrs)` hours: plausible for students (no 0s or 99s, which would signal data-entry codes).
3. No missing values.

**Answer:** The column looks clean and ready to use.
""",
"Data frames": r"""
**Problem.** Build a data frame for three students with name, grade and sleep, then add a column saying whether each slept at least 8 hours.

```{r}
kids <- data.frame(name = c("Ana", "Ben", "Cy"), grade = c(6, 7, 7), sleep = c(8.5, 6.5, 8))
kids$enough <- kids$sleep >= 8
kids
```

**Answer:** Ana and Cy slept at least 8 hours; Ben didn't. Each column is a vector, and all columns have the same length.
""",
"Getting at columns and rows": r"""
**Problem.** Using the `kids` data frame, get (a) the sleep column, (b) row 2, (c) the names of grade-7 students.

```{r}
kids <- data.frame(name = c("Ana", "Ben", "Cy"), grade = c(6, 7, 7), sleep = c(8.5, 6.5, 8))
kids$sleep
kids[2, ]
kids$name[kids$grade == 7]
```

**Answer:** (a) 8.5, 6.5, 8; (b) Ben's row; (c) Ben and Cy. Inside `[rows, columns]`, leaving one side blank means "all."
""",
"Making and changing data frames": r"""
**Problem.** Sleep was recorded in hours. Add a column in minutes, then fix a typo: Cy's sleep should be 7.5, not 8.

```{r}
kids <- data.frame(name = c("Ana", "Ben", "Cy"), sleep = c(8.5, 6.5, 8))
kids$sleep_min <- kids$sleep * 60
kids$sleep[kids$name == "Cy"] <- 7.5
kids$sleep_min <- kids$sleep * 60   # recompute after the fix
kids
```

**Answer:** Cy now has 7.5 hours (450 minutes). Note that derived columns must be recomputed after you fix their source.
""",
"Factors: R's categories": r"""
**Problem.** Mood was recorded as "low", "ok", "high". Make R treat it as an ordered category and count each level.

```{r}
mood <- c("ok", "high", "low", "ok", "high", "ok")
table(mood)                                     # alphabetical: high, low, ok
mood <- factor(mood, levels = c("low", "ok", "high"))
table(mood)
```

**Answer:** low 1, ok 3, high 2. Setting `levels` puts categories in a sensible order for tables and graphs.
""",
"Lists": r"""
**Problem.** Store a student's name, their quiz scores and whether they passed in one object, then pull out the second quiz score.

```{r}
student <- list(name = "Ana", quizzes = c(8, 9, 7), passed = TRUE)
student$quizzes[2]
length(student)
```

**Answer:** 9. A list can hold pieces of different types and lengths; a data frame is a list whose pieces all have the same length.
""",
"Data wrangling with dplyr": r"""
**Problem.** Using the survey, find the average sleep for each grade, only for students in CRMHL schools, sorted from most to least sleep.

```{r}
library(dplyr)
survey <- read.csv("school_survey.csv")
survey |>
  filter(condition == "CRMHL") |>
  group_by(grade) |>
  summarise(students = n(), avg_sleep = round(mean(sleep_hrs), 2)) |>
  arrange(desc(avg_sleep))
```

1. `filter()` keeps rows; `group_by()` + `summarise()` computes per group; `arrange()` sorts.
2. Read `|>` as "and then."

**Answer:** The table shows each grade's count and average sleep, highest first.
""",
"Long and wide data": r"""
**Problem.** Two students have pre and post scores in wide format. Convert to long, then compute each student's change.

```{r}
library(tidyr)
w <- data.frame(id = c("A", "B"), pre = c(3.0, 2.5), post = c(2.5, 2.25))
long <- pivot_longer(w, c(pre, post), names_to = "time", values_to = "score")
long
w$change <- w$post - w$pre
w
```

**Answer:** Long has 4 rows (2 students × 2 times). Changes: A −0.5, B −0.25. Wide is handy for change scores; long is handy for graphs and models.
""",
"Joining two tables": r"""
**Problem.** Add each student's school size from a school table.

```{r}
library(dplyr)
students <- data.frame(id = 1:4, school = c("S01", "S02", "S01", "S03"))
schools  <- data.frame(school = c("S01", "S02"), size = c(450, 300))
left_join(students, schools, by = "school")
```

1. Match rows on the **key** column `school`.
2. `left_join` keeps **every** student, even if their school is missing from the other table.

**Answer:** Students 1 and 3 get 450, student 2 gets 300, and student 4 gets `NA`, which flags that S03 is missing from the school table.
""",
"Saving your work": r"""
**Problem.** Save a cleaned data frame to a CSV so you can open it later or share it.

```{r, eval=FALSE}
clean <- subset(survey, !is.na(stigma_post))
write.csv(clean, "data/survey_clean.csv", row.names = FALSE)
clean2 <- read.csv("data/survey_clean.csv")   # read it back later
```

**Answer:** `write.csv(..., row.names = FALSE)` saves the table without an extra column of row numbers. Keep the raw file untouched and save cleaned data as a **new** file.
""",
"Random numbers that repeat": r"""
**Problem.** Randomly pick 3 of 10 students for an interview, in a way someone else can reproduce exactly.

```{r}
set.seed(42)
sample(1:10, 3)
set.seed(42)
sample(1:10, 3)
```

**Answer:** Both draws give the same three students, because `set.seed()` fixes the starting point of R's random number generator.
""",
"Recording your setup": r"""
**Problem.** A classmate gets different results from your script. What should you record so they can match your setup?

1. Your R version and package versions: run `sessionInfo()` and save the output.
2. Any random seeds (`set.seed(...)`).
3. The exact data file and where it came from.

**Answer:** Paste `sessionInfo()` at the end of your report. Different package versions occasionally change results or defaults.
""",
"Reports that update themselves": r"""
**Problem.** In an R Markdown report, write a sentence whose number updates automatically if the data change.

1. Compute the value in a chunk, e.g. `n_students <- nrow(survey)`.
2. In the text, write: The survey has `` `r "\x60r n_students\x60"` `` students.
3. When knitted, it reads "The survey has 600 students," and it updates if you add rows.

**Answer:** Inline code keeps numbers in your text in sync with your data, so you never copy numbers by hand.
""",
}
