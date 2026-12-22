

In Chapter 3 you typed commands one at a time. Real work needs more: a way to save your steps, load data from files, and handle a whole table of variables at once. This chapter covers the everyday tools you'll use in every analysis for the rest of the book.

## Scripts: write it down

Typing in the console is fine for quick experiments, but the console forgets. A **script** is a plain text file (ending in `.R`) that holds your commands in order. In RStudio, choose File → New File → R Script.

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



::: {.box .plain}
A script is a recipe. Anyone who has it, including you six months from now, can rerun your whole analysis and get exactly the same answers. That's called **reproducibility**, and it's one of the main reasons to use R instead of clicking through menus.
:::

::: {.box .remember}
The test of a good script: **close RStudio, reopen it, and run the script from top to bottom.** If it works, you're done. If it breaks, something you did by hand (typing in the console, clicking a menu) never made it into the script.
:::

## Projects and file paths

When you load a file, R needs to know where it is. R looks in its **working directory**, a folder it treats as "here":



```{.r}
getwd()    # which folder is R looking in?
```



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



::: {.box .mistake}
Avoid `setwd()` with a long path at the top of your script. It breaks the moment someone else (or a new laptop) runs your code. Use a Project and relative paths instead.
:::

## Loading data

The most common data file is a **CSV** ("comma-separated values"): a plain text table where commas separate the columns. Every spreadsheet program can save one. Load it with `read.csv()`:



```{.r}
survey <- read.csv("school_survey.csv")
```



Other file types need a package:

| File type | Package | Function |
|---|---|---|
| `.csv` | (built in) | `read.csv()` |
| `.xlsx` (Excel) | `readxl` | `read_excel()` |
| `.sav` (SPSS) | `haven` | `read_sav()` |
| `.dta` (Stata) | `haven` | `read_dta()` |

### Look before you analyze

Right after loading, look at what you got. These four functions catch most problems in seconds:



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





```{.r}
summary(survey$sleep_hrs)
```



```{.output}
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
  4.500   7.100   7.900   7.914   8.800  12.000 
```



Check that the number of rows matches what you expected, that numbers are stored as numbers (`num` or `int`, not `chr`), and that minimums and maximums are possible.

## Data frames

The survey is stored as a **data frame**: a table where each column is a vector (Chapter 3) and every column has the same length. Each row is one student (a **case**); each column is one **variable**.



![A data frame is a table. Rows are cases (students); columns are variables. survey$sleep_hrs pulls out one column; survey[2, ] pulls out one row.](figures/ch04-dfpic-1.png)



### Getting at columns and rows

Pull out one column with `$`:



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



You can choose rows with a TRUE/FALSE rule, just like with vectors:



```{.r}
eighth <- survey[survey$grade == 8, ]
nrow(eighth)
```



```{.output}
[1] 218
```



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



## Factors: R's categories

A **factor** is how R stores a categorical variable. It knows the list of possible categories, called **levels**, and their order. Factors matter because R treats them correctly in tables, graphs and models.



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



## Lists

A **list** is a container that can hold anything: numbers, text, data frames, even other lists. You'll mostly meet lists as the results of statistical functions. For example, a t-test (Chapter 12) returns a list, and you pull pieces out with `$`:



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



::: {.box .analogy}
A pipe is a kitchen assembly line. The data goes in at the top; each station (filter, select, mutate...) does one job and passes the result down the line. Reading the code top to bottom tells the whole story of what happened to the data.
:::

## Long and wide data

The same information can be laid out two ways. **Wide** data has one row per student, with repeated measurements in separate columns (`stigma_pre`, `stigma_post`). **Long** data has one row per measurement, with a column saying which time it was. Many graphs and models want long data.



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



`pivot_wider()` goes the other way.

## Joining two tables

Information often lives in separate files. The survey has one row per student; another file has one row per school. A **join** matches them up using a shared column called a **key**:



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



::: {.box .mistake}
After every join, check two things: the number of rows didn't change unexpectedly, and nothing failed to match. A join on messy keys can silently drop people or duplicate them, and R won't warn you. Chapter 7 covers data cleaning in depth.
:::

## Saving your work

Save cleaned data to a **new** file. Never overwrite the raw data:



```{.r}
write.csv(joined, "output/survey_with_schools.csv", row.names = FALSE)
saveRDS(joined, "output/survey_with_schools.rds")   # keeps factors and types exactly
```



### Random numbers that repeat

Some analyses use randomness: drawing a random sample, simulating data, bootstrapping. Computers make "random" numbers from a starting value called a **seed**. Set the seed and you get the same "random" numbers every time, so your results are reproducible:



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



::: {.box .mistake}
Pick a seed once, before you look at results, and leave it. Trying different seeds until you get an answer you like is a sneaky form of cheating (Chapter 18).
:::

### Recording your setup

Packages change over time. `sessionInfo()` prints your R version and the versions of loaded packages, so others can reproduce your results exactly. Many researchers paste it at the end of their analysis.

## Reports that update themselves

The final step up is a report that mixes writing and code, like this book. **Quarto** and **R Markdown** documents let you write text, then insert code chunks whose results (numbers, tables, graphs) appear in the finished report. If the data change, you re-render and every number updates. No more copying numbers into a Word document by hand and hoping you didn't make a typo. In RStudio: File → New File → Quarto Document.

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
