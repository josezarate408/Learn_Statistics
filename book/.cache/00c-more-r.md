
Chapter 0.2 had you typing one line at a time. Real projects need more: saving your code, loading data files, working with whole tables, reshaping them and joining them together. This chapter covers the everyday R toolkit in nine illustrated pages. Keep typing along.

::: {.qnote}
**The whole chapter in one breath:** write code in a **script**, keep files in a **project**, load data with `read.csv()`, **look** at it before analyzing, work with columns using `$`, and use **dplyr** verbs (`filter`, `select`, `mutate`, `group_by`, `summarise`) chained with the pipe `|>`.
:::

::: {.qprev}
Chapter 0.2 taught single commands. Now we build real projects with whole data files.
:::

::: {.qproblem}
**In CRMHL schools, which grade sleeps the most?** Answering it takes the full toolkit: a script, a project, a data file, a data frame and dplyr.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** How do we pick out, sort and summarize just the parts of the survey we need?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `grade`: the student's grade. *Coded:* 6, 7 or 8
- `sleep_hrs`: hours of sleep on a school night. *Coded:* hours, e.g. 7.5
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition | grade| sleep_hrs| help_intent|
|:----------|:---------|-----:|---------:|-----------:|
|ID001      |control   |     6|       6.4|           4|
|ID002      |control   |     8|       8.5|           5|
|ID003      |control   |     8|      10.0|          NA|
|ID004      |control   |     7|       8.9|           4|
|ID061      |CRMHL     |     7|       8.8|           5|
|ID062      |CRMHL     |     8|       7.1|           5|
|ID063      |CRMHL     |     8|       6.5|           3|
|ID064      |CRMHL     |     8|       8.2|           7|


:::

::: {.qwords}
**New words on this page**

- **Package:** An add-on toolkit for R, installed once with install.packages() and loaded each session with library().
:::

## Page 1: Scripts: write it down

:::: {.qpage}
::: {.qstep}
The console forgets. A **script** (File → New File → R Script) is a recipe card you can save, rerun and share. Run a line with **Ctrl+Enter** (Cmd+Enter on a Mac).
:::

::: {.qstep}
Lines starting with `#` are **comments**: notes for humans that R ignores. Use them to say **why**:



```{.r}
# Quiz scores for one class: how did they do?
quiz <- c(18, 15, 20, 12, 17, 19, 14)
mean(quiz)        # 1. summarize
```



```{.output}
[1] 16.42857
```



```{.r}
sum(quiz >= 17)   # 2. how many scored 17 or more?
```



```{.output}
[1] 4
```


:::

::: {.qnote}
**Rule of thumb:** if you'd need it again, or someone would need to check it, it belongs in a script, not just the console.
:::



::: {.qback}
Start a script, `sleep_by_grade.R`, with a comment saying what it answers.
:::

::: {.qnext}
Your code is saved. Next: keep every file for a project in one tidy place.
:::
::::

<details class="check"><summary>What does R do with a line that starts with #?</summary><div>Nothing: it's a comment for humans.</div></details>

## Page 2: Projects and file paths

:::: {.qpage}
::: {.qstep}
An **RStudio Project** (File → New Project) is one folder that holds everything for a piece of work, like a labeled binder:

<svg class="qfig" viewBox="0 0 360 120" role="img" aria-label="A project folder with data, scripts and output subfolders">
<g font-family="Comic Neue, Comic Relief, sans-serif" font-size="14">
<rect x="20" y="10" width="150" height="34" rx="8" fill="#fdf1e3" stroke="#e07b00" stroke-width="2"/><text x="35" y="32" font-weight="700" fill="#e07b00">📁 crmhl-study</text>
<path d="M45 44 L45 104 M45 64 L80 64 M45 84 L80 84 M45 104 L80 104" stroke="#646464" stroke-width="1.8" fill="none"/>
<text x="88" y="69">📁 data/  (school_survey.csv)</text><text x="88" y="89">📁 scripts/  (analysis.R)</text><text x="88" y="109">📁 output/  (tables, graphs)</text>
</g></svg>
:::

::: {.qstep}
Inside a project, use **relative paths** that start from the project folder:

`read.csv("data/school_survey.csv")` works on any computer.

`read.csv("C:/Users/JZ/Desktop/stuff/school_survey.csv")` only works on one.
:::



::: {.qback}
Keep the script and `data/school_survey.csv` in one project folder, so the path works on any computer.
:::

::: {.qnext}
The files are organized. Next: load the data and look before analyzing.
:::
::::

<details class="check"><summary>Why is "data/school_survey.csv" better than a full path from your Desktop?</summary><div>It works on anyone's computer as long as they open the project; a full path only works on yours.</div></details>

## Page 3: Load data, then look

:::: {.qpage}
::: {.qstep}
Read a CSV file into a **data frame**:



```{.r}
survey <- read.csv("school_survey.csv")
dim(survey)
```



```{.output}
[1] 600  20
```



600 rows (students) and 20 columns (variables).
:::

::: {.qstep}
**Look before you analyze**, like checking groceries before cooking:



```{.r}
survey |> select(1:6) |> head(3)
```



```{.output}
  student_id school_id condition grade gender
1      ID001       S01   control     6   girl
2      ID002       S01   control     8   girl
3      ID003       S01   control     8    boy
  home_language
1       Spanish
2       English
3       English
```



```{.r}
summary(survey$sleep_hrs)
```



```{.output}
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
  4.500   7.100   7.900   7.914   8.800  12.000 
```



`head()` shows the first rows; `str()` shows each column's type; `summary()` shows the range and any NAs. Do the numbers make sense? Any impossible values?
:::



::: {.qback}
Load the survey and look: 600 students, with columns for condition, grade and sleep_hrs.
:::

::: {.qnext}
You've looked at the whole table. Next: how to get at any row or column.
:::
::::

<details class="check"><summary>Which function shows the number of rows and columns?</summary><div>dim() (or nrow() and ncol()).</div></details>

## Page 4: Getting around a data frame

:::: {.qpage}
::: {.qstep}
A data frame is a spreadsheet: one **row** per student, one **column** per variable.



![Rows and columns of a data frame, and how to pick them out.](figures/ch00c-o04_p4-1.png)


:::

::: {.qstep}

- `survey$sleep_hrs`: one **column** (a vector), with `$`.
- `survey[2, ]`: **row** 2, all columns. `[row, column]`; leave one blank to mean "all."
- `survey[survey$grade == 8, ]`: only the rows where grade is 8.



```{.r}
eighth <- survey |> filter(grade == 8)
nrow(eighth)
```



```{.output}
[1] 218
```


:::

::: {.qstep}
Add or change a column by assigning to it:



```{.r}
kids <- data.frame(name = c("Ana", "Ben", "Cy"), sleep = c(8.5, 6.5, 8))
kids$enough <- kids$sleep >= 8
kids
```



```{.output}
  name sleep enough
1  Ana   8.5   TRUE
2  Ben   6.5  FALSE
3   Cy   8.0   TRUE
```


:::



::: {.qback}
`survey[survey$condition == "CRMHL", ]` keeps only CRMHL students; `$sleep_hrs` gets their sleep.
:::

::: {.qnext}
Columns can be numbers or categories. Next: how R stores categories (factors) and mixed results (lists).
:::
::::

<details class="check"><summary>How do you get the name of the 2nd student in kids?</summary><div>kids$name[2] (or kids[2, "name"]).</div></details>

::: {.qtip}
**Tip:** Restart R often (Session → Restart R) and rerun your script from the top. If it still works from a fresh start, your analysis is truly repeatable.
:::

## Page 5: Factors and lists

:::: {.qpage}
::: {.qstep}
A **factor** is R's way of storing **categories**, with a set order of **levels**. The first level is the **reference** in models:



```{.r}
survey$condition <- factor(survey$condition, levels = c("control", "CRMHL"))
table(survey$condition)
```



```{.output}

control   CRMHL 
    300     300 
```



Without `levels =`, R sorts categories alphabetically, which is rarely the order you want ("high, low, ok").
:::

::: {.qstep}
A **list** is a backpack that holds things of different kinds. Test results come back as lists; grab one piece with `$`:



```{.r}
result <- t.test(survey$sleep_hrs, mu = 8)
result$p.value
```



```{.output}
[1] 0.07546377
```


:::



::: {.qback}
Make condition a factor with control first, so tables and models list the groups in a sensible order.
:::

::: {.qnext}
You can work with one table. Next: dplyr's assembly line for transforming it.
:::
::::

<details class="check"><summary>Why set levels = c("control", "CRMHL") instead of leaving the default?</summary><div>So control is the reference group, and tables and models list the categories in a sensible order.</div></details>

## Page 6: dplyr: an assembly line

:::: {.qpage}
::: {.qstep}
**dplyr** (part of the tidyverse, loaded with `library(tidyverse)`) gives you verbs for data, chained with the pipe `|>` ("and then"), like stations on an assembly line. Read `survey |> filter(grade == 8)` as "take the survey, **and then** keep the 8th graders." You may also see `%>%` in other books and websites: it's the older version of the same pipe.

<svg class="qfig" viewBox="0 0 360 90" role="img" aria-label="Data flowing through filter, select and arrange">
<g font-family="Comic Neue, Comic Relief, sans-serif" font-size="13" text-anchor="middle">
<defs><marker id="a04" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="#e07b00"/></marker></defs>
<rect x="4" y="25" width="64" height="40" rx="10" fill="#eef0f2" stroke="#9aa5b1" stroke-width="2"/><text x="36" y="50" font-weight="700">survey</text>
<rect x="98" y="25" width="70" height="40" rx="10" fill="#e9f3f9" stroke="#2f86b8" stroke-width="2"/><text x="133" y="50" font-weight="700" fill="#2f86b8">filter</text>
<rect x="198" y="25" width="70" height="40" rx="10" fill="#e9f3f9" stroke="#2f86b8" stroke-width="2"/><text x="233" y="50" font-weight="700" fill="#2f86b8">select</text>
<rect x="294" y="25" width="62" height="40" rx="10" fill="#e9f3f9" stroke="#2f86b8" stroke-width="2"/><text x="325" y="50" font-weight="700" fill="#2f86b8">arrange</text>
<path d="M68 45 L94 45" stroke="#e07b00" stroke-width="2.5" marker-end="url(#a04)"/><path d="M168 45 L194 45" stroke="#e07b00" stroke-width="2.5" marker-end="url(#a04)"/><path d="M268 45 L290 45" stroke="#e07b00" stroke-width="2.5" marker-end="url(#a04)"/>
<text x="81" y="20" fill="#e07b00">|&gt;</text><text x="181" y="20" fill="#e07b00">|&gt;</text><text x="279" y="20" fill="#e07b00">|&gt;</text>
<text x="133" y="82" font-size="11" fill="#646464">keep rows</text><text x="233" y="82" font-size="11" fill="#646464">keep columns</text><text x="325" y="82" font-size="11" fill="#646464">sort</text>
</g></svg>



```{.r}
survey |>
  filter(grade == 8) |>
  select(student_id, condition, sleep_hrs) |>
  arrange(desc(sleep_hrs)) |>
  head(3)
```



```{.output}
  student_id condition sleep_hrs
1      ID208     CRMHL      10.9
2      ID517   control      10.4
3      ID003   control      10.0
```


:::

::: {.qstep}
Summaries **by group** with `group_by()` + `summarise()`:



```{.r}
survey |>
  group_by(condition) |>
  summarise(students = n(), mean_stigma = mean(stigma_post, na.rm = TRUE))
```



```{.output}
# A tibble: 2 × 3
  condition students mean_stigma
  <fct>        <int>       <dbl>
1 control        300        2.86
2 CRMHL          300        2.44
```



`mutate()` adds a new column; `count()` counts rows per group.
:::




::: {.qback}
`survey |> filter(condition == "CRMHL") |> group_by(grade) |> summarise(avg = mean(sleep_hrs)) |> arrange(desc(avg))` answers the question in one pipeline.
:::

::: {.qnext}
Sometimes the table has the wrong shape, or lives in two pieces. Next: reshaping and joining.
:::
::::

<details class="check"><summary>Which dplyr verb keeps only some rows? Which keeps only some columns?</summary><div>filter() keeps rows; select() keeps columns.</div></details>

## Page 7: Long and wide, and joining tables

:::: {.qpage}
::: {.qstep}
**Wide**: one row per student, one column per time. **Long**: one row per student per time. Many tools want long:



```{.r}
wide <- survey |> select(student_id, stigma_pre, stigma_post) |> head(2)
wide |> pivot_longer(c(stigma_pre, stigma_post), names_to = "time", values_to = "stigma")
```



```{.output}
# A tibble: 4 × 3
  student_id time        stigma
  <chr>      <chr>        <dbl>
1 ID001      stigma_pre    3   
2 ID001      stigma_post   2.75
3 ID002      stigma_pre    4.25
4 ID002      stigma_post   4   
```


:::

::: {.qstep}
**Joining** matches two tables on a shared ID, like matching name tags:



```{.r}
kids_sch <- data.frame(id = 1:4, school = c("S01", "S02", "S01", "S03"))
schools <- data.frame(school = c("S01", "S02"), size = c(450, 300))
left_join(kids_sch, schools, by = "school")
```



```{.output}
  id school size
1  1    S01  450
2  2    S02  300
3  3    S01  450
4  4    S03   NA
```



`left_join()` keeps every row of the first table; S03 had no match, so its size is NA.
:::

::: {.qnote}
**After a join, always check** that the row count didn't change unexpectedly and count the NAs: unmatched IDs are a common, silent problem.
:::



::: {.qback}
To add each school's size or counselor, join the school-information table by `school_id`.
:::

::: {.qnext}
Next: save your work so you, or anyone, can repeat it.
:::
::::

<details class="check"><summary>After a left_join, the table has more rows than before. What probably happened?</summary><div>Some IDs appear more than once in the second table, so rows got duplicated.</div></details>

## Page 8: Save, repeat, report

:::: {.qpage}
::: {.qstep}
**Save** results to files: `write.csv(clean, "output/survey_clean.csv", row.names = FALSE)`, or `saveRDS()` to keep factors exactly. Never overwrite your raw data.
:::

::: {.qstep}
**Random numbers that repeat:** `set.seed()` makes "random" results the same every run, so others can reproduce them:



```{.r}
set.seed(42); sample(1:10, 3)
```



```{.output}
[1]  1  5 10
```



```{.r}
set.seed(42); sample(1:10, 3)
```



```{.output}
[1]  1  5 10
```


:::

::: {.qstep}
**Reports that update themselves:** Quarto and R Markdown mix writing with code, so numbers in your text update when the data change. A printed photo vs a live webcam.
:::



::: {.qsolved}
**Problem solved:** one dplyr pipeline (filter → group_by → summarise → arrange) lists the grades from most to least sleep. Save the script and set a seed if you simulate anything, so anyone can rerun it and get the same answer.
:::

::::

<details class="check"><summary>Why use set.seed() before a simulation?</summary><div>So anyone who reruns your code gets exactly the same "random" results.</div></details>

## Page 9: Practice problems



**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. A data frame has one row per \_\_\_\_\_ and one column per \_\_\_\_\_.</summary><div>case (here, student); variable</div></details>

<details class="check"><summary>b. `survey$grade` picks out \_\_\_\_\_.</summary><div>the grade column of the survey data frame</div></details>

<details class="check"><summary>c. `survey[2, 5]` gives \_\_\_\_\_.</summary><div>the value in row 2, column 5</div></details>

<details class="check"><summary>d. In dplyr, `filter()` keeps \_\_\_\_\_ and `select()` keeps \_\_\_\_\_.</summary><div>rows that meet a condition; columns</div></details>

<details class="check"><summary>e. The pipe `|>` means \_\_\_\_\_.</summary><div>"take this, then do the next step with it"</div></details>

<details class="check"><summary>f. Data with one row per student and separate columns for each time is \_\_\_\_\_ format; one row per student per time is \_\_\_\_\_ format.</summary><div>wide; long</div></details>

**2. Look at the data.** How many students and variables does `survey` have, and how many are in each grade?

<details class="check"><summary>Answer</summary><div>

`dim(survey)` gives 600 rows (students) and 20 columns (variables). `table(survey$grade)` gives grade 6: 177, grade 7: 205, grade 8: 218.

</div></details>

**3. dplyr.** Using dplyr, find the average sleep of 8th graders in each condition.

<details class="check"><summary>Answer</summary><div>



```{.r}
library(tidyverse)
survey |> filter(grade == 8) |> group_by(condition) |> summarise(mean_sleep = mean(sleep_hrs, na.rm = TRUE))
```



```{.output}
# A tibble: 2 × 2
  condition mean_sleep
  <fct>          <dbl>
1 control         7.53
2 CRMHL           7.51
```



</div></details>

**4. Join.** The follow-up stigma scores are in a separate file, `school_followup.csv`, with a `student_id` column. How would you add them to the survey?

<details class="check"><summary>Answer</summary><div>`fu <- read.csv("school_followup.csv")`, then `merge(survey, fu, by = "student_id")` (or `left_join(survey, fu, by = "student_id")` in dplyr). The shared ID column matches each student's rows.</div></details>

::: {.qwrong}
**What could go wrong?** **Sneaky hand edits.** Fixing a typo by clicking into a spreadsheet feels harmless, but it's invisible: nobody (including next-month you) will know it happened. Make every change in your script, where it's written down.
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

::: {.qnext}
**Next chapter:** Chapter 0.4 shows how to clean a messy data file, step by step.

[Go to Chapter 0.4 →](00d-cleaning.html)
:::
