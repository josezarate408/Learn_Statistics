

In Chapter 3 you typed commands one at a time. Real work needs more: a way to save your steps, load data from files, and handle a whole table of variables at once. This chapter covers the everyday tools you'll use in every analysis for the rest of the book.

## Scripts: write it down

Typing in the console is fine for quick experiments, but the console forgets. A **script** is a plain text file (ending in `.R`) that holds your commands in order. In RStudio, choose File → New File → R Script.

::: {.box .analogy}
The console is like talking out loud: once you've said it, it's gone. A script is like writing a recipe down: anyone, including future you, can follow the same steps and get the same dish.

**Remember:** if it matters, write it in the script.
:::

To run a line from a script, put your cursor on it and press **Ctrl + Enter** (Cmd + Enter on a Mac). To run the whole script, press **Ctrl + Shift + Enter**, or click "Source."

Here's a tiny but complete script. Notice the comments explaining each step:



```{.r}
# Quiz scores for one class: how did they do?
quiz <- c(18, 15, 20, 12, 17, 19, 14)

# 1. Summarize
mean(quiz)
```



```{.output}
[1] 16.42857
```



```{.r}
range(quiz)
```



```{.output}
[1] 12 20
```



```{.r}
# 2. Who scored 17 or more?
sum(quiz >= 17)
```



```{.output}
[1] 4
```



::: {.box .code}
Here's what each part does:

- Lines starting with `#` are comments: notes for humans that R skips.
- `quiz <- c(...)` stores seven scores.
- `mean()` averages them and `range()` gives the lowest and highest.
- `sum(quiz >= 17)` counts how many scores are 17 or more (each TRUE counts as 1).
:::


::: {.box .plain}
A script is a recipe. Anyone who has it, including you six months from now, can rerun your whole analysis and get exactly the same answers. That's called **reproducibility**, and it's one of the main reasons to use R instead of clicking through menus.
:::

::: {.box .remember}
The test of a good script: **close RStudio, reopen it, and run the script from top to bottom.** If it works, you're done. If it breaks, something you did by hand (typing in the console, clicking a menu) never made it into the script.
:::

::: {.box .worked}
**Problem.** Write a short script that stores three students' sleep hours, computes the average and prints a sentence. Why a script instead of the Console?



```{.r}
# sleep_check.R: average sleep for three students
sleep3 <- c(6.5, 8, 7)
avg <- mean(sleep3)
cat("Average sleep:", round(avg, 1), "hours\n")
```



```{.output}
Average sleep: 7.2 hours
```



**The code:**

- `sleep3 <- c(...)` stores three sleep times and `avg <- mean(sleep3)` stores their average.
- `cat()` prints a sentence by gluing pieces together: the text, the rounded average, then "hours". `\n` starts a new line at the end.


1. Lines starting with `#` are **comments**: notes for humans that R ignores.
2. Saving the script means you (or anyone) can re-run every step tomorrow and get the same answer.

**Answer:** Average sleep is 7.2 hours. A script is a recipe; the Console is scrap paper.
:::

## Projects and file paths

When you load a file, R needs to know where it is. R looks in its **working directory**, a folder it treats as "here":

::: {.box .analogy}
The working directory is the room R is standing in. A file path is directions from that room: "go into the `data` drawer and take out `survey.csv`." Directions from your own house ("C:/Users/JZ/…") don't work for anyone else, but directions from inside the project room work on any computer.

**Remember:** give directions from the project room, not from your house.
:::



```{.r}
getwd()    # which folder is R looking in?
```



::: {.box .code}
`getwd()` ("get working directory") prints the folder R is currently looking in for files.
:::


The easiest way to keep this straight is an **RStudio Project**: File → New Project. A project is a folder that holds everything for one piece of work, and whenever you open it, RStudio sets the working directory to that folder automatically. A tidy layout looks like this:

```
my-sleep-study/
├── my-sleep-study.Rproj
├── data/
│   └── school_survey.csv     # raw data: never edit by hand
├── scripts/
│   └── 01-clean.R
└── output/
    └── figures, tables, cleaned data
```

Then your code can use **relative paths**, written from the project folder, which work on anyone's computer:



```{.r}
survey <- read.csv("data/school_survey.csv")   # good: works anywhere
survey <- read.csv("C:/Users/JZ/Desktop/stuff/school_survey.csv")   # fragile: only on one computer
```



::: {.box .code}
Here's what each part does:

- Line 1 gives the path from the project folder: "go into `data`, open `school_survey.csv`." It works on any computer that has the project.
- Line 2 spells out one person's whole computer path, so it breaks on everyone else's computer.
:::


::: {.box .mistake}
Avoid `setwd()` with a long path at the top of your script. It breaks the moment someone else (or a new laptop) runs your code. Use a Project and relative paths instead.
:::

::: {.box .worked}
**Problem.** Your project folder is `stats_project/`, with the data in `stats_project/data/survey.csv`. Your script runs from `stats_project/`. Write the path to read the file, and explain why `C:/Users/JZ/Desktop/survey.csv` is a bad idea.

1. Use a **relative** path, starting from the project folder: `read.csv("data/survey.csv")`.
2. An **absolute** path like `C:/Users/JZ/...` only exists on one computer; it breaks for a classmate, or for you on a new laptop.

**Answer:** `read.csv("data/survey.csv")`. Keep everything inside one RStudio Project and use relative paths.
:::

## Loading data

The most common data file is a **CSV** ("comma-separated values"): a plain text table where commas separate the columns. Every spreadsheet program can save one. Load it with `read.csv()`:

::: {.box .analogy}
A CSV is like a recipe written on plain paper with commas between ingredients: any kitchen (Excel, R, Google Sheets) can read it. `read.csv()` reads that paper and lays it out as a table in R.

**Remember:** CSV = a plain-text table any program can read.
:::



```{.r}
survey <- read.csv("school_survey.csv")
```



::: {.box .code}
`read.csv()` opens the CSV file and turns it into a data frame (a table) in R. `survey <-` stores that table under the name `survey`.
:::


Other file types need a package:

| File type | Package | Function |
|---|---|---|
| `.csv` | (built in) | `read.csv()` |
| `.xlsx` (Excel) | `readxl` | `read_excel()` |
| `.sav` (SPSS) | `haven` | `read_sav()` |
| `.dta` (Stata) | `haven` | `read_dta()` |

::: {.box .worked}
**Problem.** Load the survey and report how many students and variables it has, and the first student's grade.



```{.r}
svy <- read.csv("school_survey.csv")
dim(svy)
```



```{.output}
[1] 600  20
```



```{.r}
svy$grade[1]
```



```{.output}
[1] 6
```



**The code:**

`dim()` gives rows and columns; `svy$grade[1]` is the first value of the `grade` column.


1. `dim()` gives rows (students) then columns (variables).
2. `survey$grade[1]` takes the `grade` column, then its first value.

**Answer:** 600 students and 20 variables; the first student is in grade 6.
:::

### Look before you analyze

Right after loading, look at what you got. These four functions catch most problems in seconds:

::: {.box .analogy}
It's like checking a grocery delivery before you start cooking. Is everything there (rows)? Did they send the right items (columns)? Is anything squashed or mislabeled (types, strange values)? Thirty seconds of checking saves a ruined dinner.

**Remember:** `dim()`, `head()`, `str()`, `summary()`: unpack the groceries before you cook.
:::



```{.r}
dim(survey)      # rows and columns
```



```{.output}
[1] 600  20
```



```{.r}
head(survey, 3)  # first 3 rows
```



```{.output}
  student_id school_id condition grade gender
1      ID001       S01   control     6   girl
2      ID002       S01   control     8   girl
3      ID003       S01   control     8    boy
  home_language first_gen family_support stigma_pre
1       Spanish      TRUE            4.3       3.00
2       English     FALSE            2.4       4.25
3       English     FALSE            4.3       2.25
  mhl_pre stig1 stig2 stig3 stig4 stigma_post mhl_post
1       8     3     2     3     3        2.75        7
2      11     4     5     4     3        4.00        9
3       7    NA    NA    NA    NA          NA       NA
  help_intent sought_help sleep_hrs counselor_visits
1           4           0       6.4                0
2           5           1       8.5                0
3          NA          NA      10.0                7
```



::: {.box .code}
Here's what each part does:

- `dim()` gives the number of rows and columns.
- `head(survey, 3)` shows the first 3 rows.
:::




```{.r}
str(survey[, 1:8])   # each column's type (first 8 columns)
```



```{.output}
'data.frame':	600 obs. of  8 variables:
 $ student_id    : chr  "ID001" "ID002" "ID003" "ID004" ...
 $ school_id     : chr  "S01" "S01" "S01" "S01" ...
 $ condition     : chr  "control" "control" "control" "control" ...
 $ grade         : int  6 8 8 7 6 6 8 7 8 6 ...
 $ gender        : chr  "girl" "girl" "boy" "girl" ...
 $ home_language : chr  "Spanish" "English" "English" "Tagalog" ...
 $ first_gen     : logi  TRUE FALSE FALSE TRUE FALSE FALSE ...
 $ family_support: num  4.3 2.4 4.3 2.9 4.5 4 4.2 4.5 2.4 3.8 ...
```



::: {.box .code}
`survey[, 1:8]` keeps all rows and the first 8 columns; `str()` lists each column's type (`int`, `num`, `chr`…) and first few values.
:::




```{.r}
summary(survey$sleep_hrs)
```



```{.output}
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
  4.500   7.100   7.900   7.914   8.800  12.000 
```



::: {.box .code}
`summary()` gives the minimum, first quartile, median, mean, third quartile and maximum, plus a count of `NA`s if there are any.
:::


Check that the number of rows matches what you expected, that numbers are stored as numbers (`num` or `int`, not `chr`), and that minimums and maximums are possible.

::: {.box .worked}
**Problem.** Before analyzing `sleep_hrs`, check its type, range and any missing values. Is anything suspicious?



```{.r}
svy <- read.csv("school_survey.csv")
class(svy$sleep_hrs)
```



```{.output}
[1] "numeric"
```



```{.r}
range(svy$sleep_hrs)
```



```{.output}
[1]  4.5 12.0
```



```{.r}
sum(is.na(svy$sleep_hrs))
```



```{.output}
[1] 0
```



**The code:**

`class()` names the type (numeric, character…), `range()` gives the min and max, and `sum(is.na(...))` counts the missing values.


1. It's numeric, good.
2. The range runs from 4.5 to 12 hours: plausible for students (no 0s or 99s, which would signal data-entry codes).
3. No missing values.

**Answer:** The column looks clean and ready to use.
:::

## Data frames

The survey is stored as a **data frame**: a table where each column is a vector (Chapter 3) and every column has the same length. Each row is one student (a **case**); each column is one **variable**.

::: {.box .analogy}
A data frame is a spreadsheet, or a class roster: each **row** is one student, and each **column** is one fact about every student (name, grade, sleep). Every column is a vector, and they all have the same length because every student has a row.

**Remember:** rows are people, columns are variables.
:::



![A data frame is a table. Rows are cases (students); columns are variables. survey$sleep_hrs pulls out one column; survey[2, ] pulls out one row.](figures/ch04-dfpic-1.png)



::: {.box .worked}
**Problem.** Build a data frame for three students with name, grade and sleep, then add a column saying whether each slept at least 8 hours.



```{.r}
kids <- data.frame(name = c("Ana", "Ben", "Cy"), grade = c(6, 7, 7), sleep = c(8.5, 6.5, 8))
kids$enough <- kids$sleep >= 8
kids
```



```{.output}
  name grade sleep enough
1  Ana     6   8.5   TRUE
2  Ben     7   6.5  FALSE
3   Cy     7   8.0   TRUE
```



**The code:**

`kids$sleep >= 8` gives TRUE/FALSE for each child; storing it in `kids$enough` adds it as a new column.


**Answer:** Ana and Cy slept at least 8 hours; Ben didn't. Each column is a vector, and all columns have the same length.
:::

### Getting at columns and rows

Pull out one column with `$`:

::: {.box .analogy}
Think of a seating chart. `survey$sleep_hrs` asks for the whole "sleep" column. `survey[2, ]` asks for everything about the student in seat 2. `survey[rows, columns]` is "row first, then column," like saying "row 2, seat 4" in a theater.

**Remember:** `[row, column]`, always in that order; a blank side means "all."
:::



```{.r}
head(survey$sleep_hrs)
```



```{.output}
[1]  6.4  8.5 10.0  8.9  9.2 10.1
```



```{.r}
mean(survey$sleep_hrs)
```



```{.output}
[1] 7.913833
```



::: {.box .code}
`survey$sleep_hrs` pulls out one column as a vector. `head()` shows its first 6 values and `mean()` averages the whole column.
:::


Square brackets work too, with two parts: `[rows, columns]`. Leave a part empty to mean "all":



```{.r}
survey[2, ]                                    # row 2, all columns
```



```{.output}
  student_id school_id condition grade gender
2      ID002       S01   control     8   girl
  home_language first_gen family_support stigma_pre
2       English     FALSE            2.4       4.25
  mhl_pre stig1 stig2 stig3 stig4 stigma_post mhl_post
2      11     4     5     4     3           4        9
  help_intent sought_help sleep_hrs counselor_visits
2           5           1       8.5                0
```



```{.r}
survey[1:3, c("student_id", "sleep_hrs")]      # rows 1-3, two columns
```



```{.output}
  student_id sleep_hrs
1      ID001       6.4
2      ID002       8.5
3      ID003      10.0
```



::: {.box .code}
Here's what each part does:

- `survey[2, ]`: row 2, all columns (nothing after the comma).
- `survey[1:3, c("student_id", "sleep_hrs")]`: rows 1 to 3, only those two columns.
:::


You can choose rows with a TRUE/FALSE rule, just like with vectors:



```{.r}
eighth <- survey[survey$grade == 8, ]
nrow(eighth)
```



```{.output}
[1] 218
```



::: {.box .code}
Here's what each part does:

- `survey$grade == 8` is TRUE for each 8th grader.
- Putting it before the comma keeps only those rows; nothing after the comma keeps all columns.
- `nrow(eighth)` counts how many 8th graders there are.
:::


::: {.box .worked}
**Problem.** Using the `kids` data frame, get (a) the sleep column, (b) row 2, (c) the names of grade-7 students.



```{.r}
kids <- data.frame(name = c("Ana", "Ben", "Cy"), grade = c(6, 7, 7), sleep = c(8.5, 6.5, 8))
kids$sleep
```



```{.output}
[1] 8.5 6.5 8.0
```



```{.r}
kids[2, ]
```



```{.output}
  name grade sleep
2  Ben     7   6.5
```



```{.r}
kids$name[kids$grade == 7]
```



```{.output}
[1] "Ben" "Cy" 
```



**The code:**

The last line picks from the `name` column only where `grade == 7` is TRUE.


**Answer:** (a) 8.5, 6.5, 8; (b) Ben's row; (c) Ben and Cy. Inside `[rows, columns]`, leaving one side blank means "all."
:::

### Making and changing data frames

Make a small data frame yourself with `data.frame()`, and add a column with `$`:



```{.r}
pets <- data.frame(name = c("Luna", "Max", "Coco"), age = c(3, 7, 1), species = c("cat", "dog", "dog"))
pets$age_months <- pets$age * 12
pets
```



```{.output}
  name age species age_months
1 Luna   3     cat         36
2  Max   7     dog         84
3 Coco   1     dog         12
```



::: {.box .code}
Here's what each part does:

- `data.frame()` builds a table: each `name = c(...)` becomes a column.
- `pets$age_months <- pets$age * 12` creates a new column by multiplying each pet's age by 12.
- Typing `pets` prints the table.
:::


::: {.box .worked}
**Problem.** Sleep was recorded in hours. Add a column in minutes, then fix a typo: Cy's sleep should be 7.5, not 8.



```{.r}
kids <- data.frame(name = c("Ana", "Ben", "Cy"), sleep = c(8.5, 6.5, 8))
kids$sleep_min <- kids$sleep * 60
kids$sleep[kids$name == "Cy"] <- 7.5
kids$sleep_min <- kids$sleep * 60   # recompute after the fix
kids
```



```{.output}
  name sleep sleep_min
1  Ana   8.5       510
2  Ben   6.5       390
3   Cy   7.5       450
```



**The code:**

`kids$sleep[kids$name == "Cy"] <- 7.5` finds Cy's row and overwrites just that sleep value. The minutes column must then be recomputed, because it was calculated from the old value.


**Answer:** Cy now has 7.5 hours (450 minutes). Note that derived columns must be recomputed after you fix their source.
:::

## Factors: R's categories

A **factor** is how R stores a categorical variable. It knows the list of possible categories, called **levels**, and their order. Factors matter because R treats them correctly in tables, graphs and models.

::: {.box .analogy}
A factor is like the size options on a clothing tag. There's a fixed set of choices (S, M, L) in a set order, rather than any text someone might type. Telling R the options and their order lets it count, sort and graph them correctly.

**Remember:** a factor is a fixed menu of categories, in an order you choose.
:::



```{.r}
survey$condition <- factor(survey$condition, levels = c("control", "CRMHL"))
levels(survey$condition)
```



```{.output}
[1] "control" "CRMHL"  
```



```{.r}
table(survey$condition)
```



```{.output}

control   CRMHL 
    300     300 
```



::: {.box .code}
Here's what each part does:

- `factor(..., levels = c("control", "CRMHL"))` turns the text column into categories, with `control` first.
- `levels()` lists the categories in order; `table()` counts each one.
:::


The **first level** is the "reference" group that later models compare against, which is why we put `control` first. Ordered categories can be marked as ordered:



```{.r}
feel <- factor(c("low", "high", "medium", "low"), levels = c("low", "medium", "high"), ordered = TRUE)
feel
```



```{.output}
[1] low    high   medium low   
Levels: low < medium < high
```



```{.r}
feel > "low"
```



```{.output}
[1] FALSE  TRUE  TRUE FALSE
```



::: {.box .code}
Here's what each part does:

- `ordered = TRUE` tells R the categories have an order: low < medium < high.
- That makes comparisons possible: `feel > "low"` is TRUE for medium and high.
:::


::: {.box .worked}
**Problem.** Mood was recorded as "low", "ok", "high". Make R treat it as an ordered category and count each level.



```{.r}
mood <- c("ok", "high", "low", "ok", "high", "ok")
table(mood)                                     # alphabetical: high, low, ok
```



```{.output}
mood
high  low   ok 
   2    1    3 
```



```{.r}
mood <- factor(mood, levels = c("low", "ok", "high"))
table(mood)
```



```{.output}
mood
 low   ok high 
   1    3    2 
```



**The code:**

Without levels, `table()` sorts alphabetically. `factor(mood, levels = ...)` sets the order you want, so the second `table()` prints low, ok, high.


**Answer:** low 1, ok 3, high 2. Setting `levels` puts categories in a sensible order for tables and graphs.
:::

## Lists

A **list** is a container that can hold anything: numbers, text, data frames, even other lists. You'll mostly meet lists as the results of statistical functions. For example, a t-test (Chapter 12) returns a list, and you pull pieces out with `$`:

::: {.box .analogy}
A list is a backpack. It can hold a notebook, a lunch box and a phone: very different things in one bag. A t-test result is a backpack, and `$` reaches in for one item: `result$p.value`.

**Remember:** a list holds different kinds of things; `$` takes one out.
:::



```{.r}
result <- t.test(survey$sleep_hrs, mu = 8)
names(result)
```



```{.output}
 [1] "statistic"   "parameter"   "p.value"    
 [4] "conf.int"    "estimate"    "null.value" 
 [7] "stderr"      "alternative" "method"     
[10] "data.name"  
```



```{.r}
result$p.value
```



```{.output}
[1] 0.07546377
```



::: {.box .code}
Here's what each part does:

- `t.test()` runs a test (you'll learn it in Chapter 12); its result is a **list** saved as `result`.
- `names(result)` lists the pieces stored inside.
- `result$p.value` pulls out one piece with `$`, just like a column.
:::


::: {.box .worked}
**Problem.** Store a student's name, their quiz scores and whether they passed in one object, then pull out the second quiz score.



```{.r}
ana <- list(name = "Ana", quizzes = c(8, 9, 7), passed = TRUE)
ana$quizzes[2]
```



```{.output}
[1] 9
```



```{.r}
length(ana)
```



```{.output}
[1] 3
```



**The code:**

`list()` holds items of different kinds. `ana$quizzes[2]` gets the quizzes item, then its 2nd value; `length(ana)` counts the items (3).


**Answer:** 9. A list can hold pieces of different types and lengths; a data frame is a list whose pieces all have the same length.
:::

## Data wrangling with dplyr

The `dplyr` package gives you a small set of verbs that cover most everyday data work. Each verb does one job, and the **pipe** `|>` passes the result of one step to the next. Read `|>` as "**and then**."



```{.r}
library(dplyr)

survey |>
  filter(grade == 8) |>                       # keep 8th graders
  select(student_id, condition, sleep_hrs) |> # keep 3 columns
  arrange(desc(sleep_hrs)) |>                 # sort, most sleep first
  head(4)
```



```{.output}
  student_id condition sleep_hrs
1      ID208     CRMHL      10.9
2      ID517   control      10.4
3      ID003   control      10.0
4      ID478   control       9.8
```



::: {.box .code}
Read `|>` as "and then." Each line passes its result to the next:

1. Start with `survey`,
2. `filter(grade == 8)`: keep rows where grade is 8,
3. `select(...)`: keep these three columns,
4. `arrange(desc(sleep_hrs))`: sort by sleep, highest first (`desc` = descending),
5. `head(4)`: show the first 4 rows.

Inside dplyr verbs you write column names on their own, without `survey$`.
:::


| Verb | What it does | Example |
|---|---|---|
| `filter()` | Keep **rows** that meet a condition | `filter(grade == 8)` |
| `select()` | Keep **columns** | `select(student_id, sleep_hrs)` |
| `mutate()` | Add or change a column | `mutate(sleep_min = sleep_hrs * 60)` |
| `arrange()` | Sort rows | `arrange(desc(sleep_hrs))` |
| `summarise()` | Collapse to summary numbers | `summarise(m = mean(sleep_hrs))` |
| `group_by()` | Do the next step separately per group | `group_by(condition)` |
| `count()` | Count rows per group | `count(home_language)` |

The most useful combination is `group_by()` followed by `summarise()`: one line of results per group.



```{.r}
survey |>
  group_by(condition) |>
  summarise(students = n(),
            mean_stigma = mean(stigma_post, na.rm = TRUE),
            sought_help = mean(sought_help, na.rm = TRUE))
```



```{.output}
# A tibble: 2 × 4
  condition students mean_stigma sought_help
  <fct>        <int>       <dbl>       <dbl>
1 control        300        2.86       0.246
2 CRMHL          300        2.44       0.389
```



::: {.box .code}
Here's what each part does:

- `group_by(condition)` splits the students into the control and CRMHL groups.
- `summarise()` makes one row per group. Each `name = calculation` becomes a column:
    - `n()` counts the students in the group,
    - `mean(stigma_post, na.rm = TRUE)` averages stigma, skipping blanks,
    - `mean(sought_help, ...)` gives the proportion who sought help (1 = yes, 0 = no).
:::




```{.r}
survey |>
  mutate(sleep_group = ifelse(sleep_hrs >= 8, "8+ hours", "under 8")) |>
  count(grade, sleep_group)
```



```{.output}
  grade sleep_group   n
1     6    8+ hours 110
2     6     under 8  67
3     7    8+ hours  99
4     7     under 8 106
5     8    8+ hours  79
6     8     under 8 139
```



::: {.box .code}
Here's what each part does:

- `mutate()` adds a new column. `ifelse(sleep_hrs >= 8, "8+ hours", "under 8")` labels each student by whether they slept 8 hours or more.
- `count(grade, sleep_group)` counts students in each grade × sleep-group combination.
:::


::: {.box .analogy}
A pipe is a kitchen assembly line. The data goes in at the top; each station (filter, select, mutate...) does one job and passes the result down the line. Reading the code top to bottom tells the whole story of what happened to the data.
:::

::: {.box .worked}
**Problem.** Using the survey, find the average sleep for each grade, only for students in CRMHL schools, sorted from most to least sleep.



```{.r}
library(dplyr)
svy <- read.csv("school_survey.csv")
svy |>
  filter(condition == "CRMHL") |>
  group_by(grade) |>
  summarise(kids_sch = n(), avg_sleep = round(mean(sleep_hrs), 2)) |>
  arrange(desc(avg_sleep))
```



```{.output}
# A tibble: 3 × 3
  grade kids_sch avg_sleep
  <int>    <int>     <dbl>
1     6       84      8.23
2     7       97      8.05
3     8      119      7.51
```



**The code:**

Filter to CRMHL schools, group by grade, then make one row per grade with the count (`n()`) and the average sleep rounded to 2 decimals, and finally sort from most to least sleep.


1. `filter()` keeps rows; `group_by()` + `summarise()` computes per group; `arrange()` sorts.
2. Read `|>` as "and then."

**Answer:** The table shows each grade's count and average sleep, highest first.
:::

## Long and wide data

The same information can be laid out two ways. **Wide** data has one row per student, with repeated measurements in separate columns (`stigma_pre`, `stigma_post`). **Long** data has one row per measurement, with a column saying which time it was. Many graphs and models want long data.

::: {.box .analogy}
Think of a teacher's gradebook. **Wide** is one row per student, with quiz 1, quiz 2 and quiz 3 in separate columns. **Long** is the same grades written as a list of entries: "Ana, quiz 1, 8"; "Ana, quiz 2, 9"; and so on. Same information, different layout.

**Remember:** wide = one row per person; long = one row per measurement.
:::



```{.r}
library(tidyr)
wide <- survey |> select(student_id, stigma_pre, stigma_post) |> head(3)
wide
```



```{.output}
  student_id stigma_pre stigma_post
1      ID001       3.00        2.75
2      ID002       4.25        4.00
3      ID003       2.25          NA
```



```{.r}
long <- wide |> pivot_longer(c(stigma_pre, stigma_post), names_to = "time", values_to = "stigma")
long
```



```{.output}
# A tibble: 6 × 3
  student_id time        stigma
  <chr>      <chr>        <dbl>
1 ID001      stigma_pre    3   
2 ID001      stigma_post   2.75
3 ID002      stigma_pre    4.25
4 ID002      stigma_post   4   
5 ID003      stigma_pre    2.25
6 ID003      stigma_post  NA   
```



::: {.box .code}
Here's what each part does:

- `library(tidyr)` switches on the tidyr package, which reshapes data.
- The `wide` line keeps three columns and the first 3 students.
- `pivot_longer(c(stigma_pre, stigma_post), ...)` stacks the two score columns into one: `names_to = "time"` makes a column saying which measurement it was, and `values_to = "stigma"` makes a column for the score. Each student now has two rows.
:::


`pivot_wider()` goes the other way.

::: {.box .worked}
**Problem.** Two students have pre and post scores in wide format. Convert to long, then compute each student's change.



```{.r}
library(tidyr)
w <- data.frame(id = c("A", "B"), pre = c(3.0, 2.5), post = c(2.5, 2.25))
long2 <- pivot_longer(w, c(pre, post), names_to = "time", values_to = "score")
long2
```



```{.output}
# A tibble: 4 × 3
  id    time  score
  <chr> <chr> <dbl>
1 A     pre    3   
2 A     post   2.5 
3 B     pre    2.5 
4 B     post   2.25
```



```{.r}
w$change <- w$post - w$pre
w
```



```{.output}
  id pre post change
1  A 3.0 2.50  -0.50
2  B 2.5 2.25  -0.25
```



**The code:**

`pivot_longer()` stacks `pre` and `post` into one `score` column with a `time` label. In the wide table, change is simply `post - pre`, done for every row at once.


**Answer:** Long has 4 rows (2 students × 2 times). Changes: A −0.5, B −0.25. Wide is handy for change scores; long is handy for graphs and models.
:::

## Joining two tables

Information often lives in separate files. The survey has one row per student; another file has one row per school. A **join** matches them up using a shared column called a **key**:

::: {.box .analogy}
It's like matching name tags to a seating chart. One table has students, the other has schools, and the **key** (`school_id`) is the name tag that tells you which school each student belongs to. If a tag is spelled differently ("S1" versus "S01"), the match fails.

**Remember:** a join matches rows on a shared key, so the key must be spelled exactly the same in both tables.
:::



```{.r}
info <- read.csv("school_info_raw.csv")
head(info, 3)
```



```{.output}
  school counselor_on_site enrollment
1     S1               yes        612
2    S02                no        488
3    s03               yes        701
```



::: {.box .code}
This opens the second file (one row per school) and shows its first 3 rows.
:::


Uh oh: this file writes school IDs as `"S1"` in some rows and `"S02"` in others, while the survey always uses two digits (`"S01"`). Keys must match exactly, so fix them first:



```{.r}
info$school_id <- sprintf("S%02d", as.integer(gsub("[^0-9]", "", info$school)))
head(info$school_id)
```



```{.output}
[1] "S01" "S02" "S03" "S04" "S05" "S06"
```



```{.r}
joined <- left_join(survey, info, by = "school_id")
nrow(survey); nrow(joined)          # same number of rows: good
```



```{.output}
[1] 600
```



```{.output}
[1] 600
```



```{.r}
sum(is.na(joined$counselor_on_site)) # no student failed to match: good
```



```{.output}
[1] 0
```



::: {.box .code}
Here's what each part does:

- The first line fixes the school IDs, inside out: `gsub("[^0-9]", "", ...)` deletes every non-digit ("S1" becomes "1"), `as.integer()` makes it a number, and `sprintf("S%02d", ...)` writes it back as "S" plus two digits ("S01").
- `left_join(survey, info, by = "school_id")` keeps every student and adds their school's information, matching on `school_id`.
- The `nrow()` line checks that joining didn't add or lose rows. A semicolon puts two commands on one line.
- The last line counts students who got no school information (it should be 0).
:::


::: {.box .mistake}
After every join, check two things: the number of rows didn't change unexpectedly, and nothing failed to match. A join on messy keys can silently drop people or duplicate them, and R won't warn you. Chapter 7 covers data cleaning in depth.
:::

::: {.box .worked}
**Problem.** Add each student's school size from a school table.



```{.r}
library(dplyr)
kids_sch <- data.frame(id = 1:4, school = c("S01", "S02", "S01", "S03"))
schools  <- data.frame(school = c("S01", "S02"), size = c(450, 300))
left_join(kids_sch, schools, by = "school")
```



```{.output}
  id school size
1  1    S01  450
2  2    S02  300
3  3    S01  450
4  4    S03   NA
```



**The code:**

Every student is kept and gets their school's size. S03 isn't in the school table, so that student gets `NA`.


1. Match rows on the **key** column `school`.
2. `left_join` keeps **every** student, even if their school is missing from the other table.

**Answer:** Students 1 and 3 get 450, student 2 gets 300, and student 4 gets `NA`, which flags that S03 is missing from the school table.
:::

## Saving your work

Save cleaned data to a **new** file. Never overwrite the raw data:

::: {.box .analogy}
Treat the raw data like the original photo on your phone: you edit a **copy**, never the original. If an edit goes wrong, you can always go back and start again.

**Remember:** never overwrite the raw file; save the cleaned version as a new file.
:::



```{.r}
write.csv(joined, "output/survey_with_schools.csv", row.names = FALSE)
saveRDS(joined, "output/survey_with_schools.rds")   # keeps factors and types exactly
```



::: {.box .code}
Here's what each part does:

- `write.csv()` saves the table as a new CSV file; `row.names = FALSE` stops R adding a column of row numbers.
- `saveRDS()` saves in R's own format, which keeps factors and column types exactly. Open it later with `readRDS()`.
:::


::: {.box .worked}
**Problem.** Save a cleaned data frame to a CSV so you can open it later or share it.



```{.r}
clean <- subset(svy, !is.na(stigma_post))
write.csv(clean, "data/survey_clean.csv", row.names = FALSE)
clean2 <- read.csv("data/survey_clean.csv")   # read it back later
```



**The code:**

`subset(svy, !is.na(stigma_post))` keeps rows where stigma_post isn't missing; `write.csv()` saves them and `read.csv()` opens the file again.


**Answer:** `write.csv(..., row.names = FALSE)` saves the table without an extra column of row numbers. Keep the raw file untouched and save cleaned data as a **new** file.
:::

### Random numbers that repeat

Some analyses use randomness: drawing a random sample, simulating data, bootstrapping. Computers make "random" numbers from a starting value called a **seed**. Set the seed and you get the same "random" numbers every time, so your results are reproducible:

::: {.box .analogy}
A seed is like the shuffle number on a deck of cards in an online game. Start from the same shuffle number and you get the same deal every time, so someone else can replay exactly your game.

**Remember:** same seed, same "random" numbers.
:::



```{.r}
set.seed(2024); sample(1:100, 3)
```



```{.output}
[1] 66 37 45
```



```{.r}
set.seed(2024); sample(1:100, 3)
```



```{.output}
[1] 66 37 45
```



::: {.box .code}
Here's what each part does:

- `sample(1:100, 3)` picks 3 random numbers from 1 to 100.
- `set.seed(2024)` sets the starting point of R's random number generator. Running both lines gives the same 3 numbers twice, which is how others can reproduce your "random" results.
:::


::: {.box .mistake}
Pick a seed once, before you look at results, and leave it. Trying different seeds until you get an answer you like is a sneaky form of cheating (Chapter 18).
:::

::: {.box .worked}
**Problem.** Randomly pick 3 of 10 students for an interview, in a way someone else can reproduce exactly.



```{.r}
set.seed(42)
sample(1:10, 3)
```



```{.output}
[1]  1  5 10
```



```{.r}
set.seed(42)
sample(1:10, 3)
```



```{.output}
[1]  1  5 10
```



**The code:**

Setting the same seed before each `sample()` gives the same 3 students both times.


**Answer:** Both draws give the same three students, because `set.seed()` fixes the starting point of R's random number generator.
:::

### Recording your setup

Packages change over time. `sessionInfo()` prints your R version and the versions of loaded packages, so others can reproduce your results exactly. Many researchers paste it at the end of their analysis.

::: {.box .worked}
**Problem.** A classmate gets different results from your script. What should you record so they can match your setup?

1. Your R version and package versions: run `sessionInfo()` and save the output.
2. Any random seeds (`set.seed(...)`).
3. The exact data file and where it came from.

**Answer:** Paste `sessionInfo()` at the end of your report. Different package versions occasionally change results or defaults.
:::

## Reports that update themselves

The final step up is a report that mixes writing and code, like this book. **Quarto** and **R Markdown** documents let you write text, then insert code chunks whose results (numbers, tables, graphs) appear in the finished report. If the data change, you re-render and every number updates. No more copying numbers into a Word document by hand and hoping you didn't make a typo. In RStudio: File → New File → Quarto Document.

::: {.box .analogy}
It's the difference between a printed photo and a live webcam. Copying numbers into Word is a photo: when the data change, it's out of date. A Quarto or R Markdown report is a webcam: re-render and every number shows the latest data.

**Remember:** let the code write the numbers into your report.
:::

::: {.box .worked}
**Problem.** In an R Markdown report, write a sentence whose number updates automatically if the data change.

1. Compute the value in a chunk, e.g. `n_students <- nrow(survey)`.
2. In the text, write: The survey has `` `r n_students` `` students.
3. When knitted, it reads "The survey has 600 students," and it updates if you add rows.

**Answer:** Inline code keeps numbers in your text in sync with your data, so you never copy numbers by hand.
:::

## Summary

- Keep your work in a **script**; run lines with Ctrl/Cmd + Enter. A good script runs top to bottom on a fresh start.
- Use an **RStudio Project** and **relative paths**; avoid `setwd()`.
- Load data with `read.csv()` (or `readxl`, `haven`), then look with `dim()`, `head()`, `str()` and `summary()`.
- A **data frame** is a table: `df$column`, `df[rows, columns]`.
- **Factors** store categories; the first level is the reference group.
- **Lists** hold anything; statistical results are lists you can pull pieces from with `$`.
- **dplyr** verbs: `filter`, `select`, `mutate`, `arrange`, `summarise`, `group_by`, `count`, chained with the pipe `|>`.
- `pivot_longer()` / `pivot_wider()` switch between long and wide; `left_join()` combines tables by a key (check rows afterward).
- Save cleaned data under a new name; use `set.seed()` for reproducible randomness and `sessionInfo()` to record versions.
