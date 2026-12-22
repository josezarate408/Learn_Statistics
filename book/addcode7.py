"""Add beginner code explanations, a toolkit section and a cheat sheet to Chapter 7."""
import re, sys, pathlib

p = pathlib.Path(__file__).parent / "src" / "07-cleaning.Rmd"
s = p.read_text()
if ".box .code" in s:
    sys.exit("already added")

def box(lines):
    return "\n::: {.box .code}\n" + "\n".join(lines).strip() + "\n:::\n"

# ---------------------------------------------------------------- toolkit section
TOOLKIT = r'''
## Your toolkit: packages and how to read the code

New to coding? Read this section first. It explains the tools the rest of the chapter uses, and after every piece of code you'll find a **"The code, line by line"** box that explains it in plain words.

### What is a package?

R comes with hundreds of commands built in. People call these **base R**. A **package** is an add-on: a bundle of extra commands that someone wrote and shared for free. Using a package takes two steps:

```{r, eval=FALSE}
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

```{r}
gsub("[^0-9]", "", "ID-007")      # delete every non-digit
grepl("hrs", c("8 hrs", "7.5"))   # does each entry contain "hrs"?
```
'''

anchor = "## Step 1: Import and look"
s = s.replace(anchor, TOOLKIT.strip() + "\n\n" + anchor, 1)

# ---------------------------------------------------------------- per-chunk boxes
EXPL = [
("raw <- read.csv(\"school_survey_raw.csv\"", [
 "This code opens the file and takes a first look.",
 "",
 "- `read.csv(\"school_survey_raw.csv\", ...)` opens a CSV file. A CSV is a spreadsheet saved as plain text, with commas between the cells.",
 "- `colClasses = \"character\"` says \"treat every column as text for now.\" We'll convert to numbers ourselves, later.",
 "- `raw <-` stores the result under the name `raw`.",
 "- `dim(raw)` gives the size: number of rows, then number of columns.",
 "- `raw[1:2, c(\"Grade\", \"Q12_1\", \"Sleep\")]` shows rows 1 to 2 (`1:2` means \"1 through 2\") and only those three columns.",
]),
("raw <- raw[-(1:2), ]", [
 "This code drops the two junk rows and tidies the column names.",
 "",
 "- `raw[-(1:2), ]`: the minus sign means \"everything **except**.\" So: all rows except 1 and 2, and all columns (nothing after the comma). Saving it back into `raw` replaces the old version.",
 "- `names(raw)` is the list of column names.",
 "- `tolower()` makes them lower case: \"Q12_1\" becomes \"q12_1\".",
 "- `gsub(\"[^a-z0-9]+\", \"_\", ...)` finds every run of characters that aren't letters or digits (spaces, dots, dashes) and replaces it with one underscore: \"Home Language\" becomes \"home_language\".",
 "- `nrow(raw)` counts the rows.",
 "- Shortcut: `janitor::clean_names(raw)` does the renaming in one step.",
]),
("d <- raw[raw$status != \"Survey Preview\"", [
 "This code counts first, then keeps only the right rows.",
 "",
 "- `table(raw$status)` counts how many rows have each value of `status`. Always count **before** you filter, so you know what you're removing.",
 "- Inside `raw[ , ]`, the part before the comma is a rule checked on every row: `status != \"Survey Preview\"` (it's not a test run) `&` (and) `consent == \"Yes\"`. Rows where both are TRUE are kept.",
 "- Nothing after the comma means \"keep all columns.\"",
 "- The result is saved as `d`, our working copy. `raw` stays untouched in case we need it.",
]),
("d$student_id <- sprintf(", [
 "Read the long line from the inside out:",
 "",
 "1. `gsub(\"[^0-9]\", \"\", d$student_id)` deletes every non-digit: \"id007\" becomes \"007\" and \"ID7\" becomes \"7\".",
 "2. `as.integer()` turns the text \"007\" into the number 7.",
 "3. `sprintf(\"ID%03d\", ...)` writes the number into a template. `%03d` means \"a whole number, at least 3 digits, padded with zeros,\" so 7 becomes \"ID007\".",
 "",
 "`unique()` lists each different value once, and `head(..., 12)` shows only the first 12.",
]),
("sum(duplicated(d$student_id))", [
 "This line counts repeated IDs.",
 "",
 "- `duplicated()` gives TRUE for every ID that already appeared higher up in the column, and FALSE for first appearances.",
 "- `sum()` adds them up. R counts TRUE as 1 and FALSE as 0, so the sum is the number of extra copies.",
]),
("d <- d[order(d$student_id", [
 "This code sorts each student's copies so the best one comes first, then keeps one copy per student.",
 "",
 "- `order(...)` works out a sorting order, and `d[order(...), ]` rearranges the rows in that order.",
 "- The sort keys, in priority order:",
 "    - `d$student_id`: puts each student's copies next to each other.",
 "    - `-(d$finished == \"True\")`: the comparison is TRUE (1) for finished surveys. The minus sign flips it to −1, so finished copies sort **before** unfinished ones (0).",
 "    - `-as.numeric(as.POSIXct(d$startdate))`: `as.POSIXct()` turns the date text into a real date-time, `as.numeric()` turns that into a number of seconds, and the minus puts the newest first.",
 "- `!duplicated(d$student_id)`: `duplicated()` is TRUE for later copies, and `!` (not) flips it, so it's TRUE only for each student's first, best copy. Those rows are kept.",
 "- Shortcut: after sorting, `dplyr::distinct(d, student_id, .keep_all = TRUE)` does the same as the last step.",
]),
("d$responseid <- NULL", [
 "Storing `NULL` (\"nothing\") in a column deletes that column.",
]),
("d$comments <- gsub(\"(Mr|Ms|Mrs|Dr)", [
 "This code finds teachers' names in comments and hides them.",
 "",
 "- `d$comments != \"\"` is TRUE for comments that aren't empty, so `d$comments[...]` picks only real comments, and `head(..., 4)` shows four of them.",
 "- The pattern `(Mr|Ms|Mrs|Dr)\\\\. [A-Z][a-z]+` reads: a title, then a real period, a space, one capital letter, then one or more lower-case letters. It matches \"Mr. Nguyen\".",
 "- `gsub()` replaces every match with \"[name]\".",
]),
("library(dplyr)\nd <- d |>", [
 "This is the longest piece of code in the chapter, so take it one line at a time.",
 "",
 "- `library(dplyr)` switches on the dplyr package (install it once first with `install.packages(\"dplyr\")`).",
 "- `d |> mutate(...)` reads \"take `d`, **and then** change some columns.\" Inside `mutate()`, each line has the form `column = new value`, separated by commas. Inside `mutate()` you can write `gender` instead of `d$gender`.",
 "- `gender = tolower(trimws(gender))`: `trimws()` removes spaces at the start and end, then `tolower()` makes it lower case. \" Girl \" becomes \"girl\".",
 "- `case_when()` is a list of if-then rules written as `condition ~ result`. R checks them from top to bottom, and the first rule that's true wins.",
 "    - `gender %in% c(\"girl\", \"f\", \"female\") ~ \"girl\"` means \"if gender is one of these three, write girl.\" `%in%` means \"is one of.\"",
 "    - `TRUE ~ NA_character_` is the \"everything else\" rule: anything not matched above becomes missing. (`NA_character_` is a missing value of the text type; `case_when()` needs every result to be the same type.)",
 "- `tools::toTitleCase(tolower(trimws(home_language)))` trims, lower-cases, then capitalizes each word, so \"SPANISH \" becomes \"Spanish\".",
 "- `ifelse(test, yes, no)` checks each value: if the test is true it uses `yes`, otherwise `no`. Here, empty text `\"\"` becomes `NA`.",
 "- The `condition` line writes \"CRMHL\" if the cleaned text is \"crmhl\", and otherwise keeps the lower-case text.",
 "- `d <-` at the very start saves all the changes back into `d`.",
 "- The three `table(..., useNA = \"ifany\")` lines count each category again, including missing values, so you can check the result.",
]),
("d$sleep <- as.numeric(gsub(\"[^0-9.]\"", [
 "This code turns sleep text into numbers.",
 "",
 "- `grepl(\"hrs\", d$sleep)` is TRUE for entries containing \"hrs\". `d$sleep[...]` picks those entries and `[1:4]` shows the first four.",
 "- `gsub(\"[^0-9.]\", \"\", d$sleep)` deletes everything except digits and periods: \"8.7 hrs\" becomes \"8.7\". (Inside square brackets, `.` is just a period.)",
 "- `as.numeric()` turns the text \"8.7\" into the number 8.7.",
]),
("d$soughthelp <- ifelse(d$soughthelp == \"Yes\"", [
 "This code uses one `ifelse()` inside another to handle three possible answers.",
 "",
 "- Read it as: if the answer is \"Yes\", give 1; **otherwise**, if it's \"No\", give 0; otherwise (blank or anything unexpected), give `NA`.",
 "- The `first_gen` line works the same way, but gives TRUE/FALSE instead of 1/0.",
]),
("d[num_cols] <- lapply(d[num_cols], as.numeric)", [
 "This code converts 14 columns to numbers at once.",
 "",
 "- `num_cols` is a list of column names, made with `c()`.",
 "- `d[num_cols]` is the data with only those columns.",
 "- `lapply(columns, as.numeric)` applies `as.numeric()` to each column in turn. Saving the result back into `d[num_cols]` replaces those columns. It saves you writing `as.numeric()` 14 times.",
 "- `str()` shows each column's **str**ucture: its type (`num` = number, `chr` = text) and its first few values.",
]),
("d[num_cols] <- lapply(d[num_cols], function(x) ifelse(x == -99", [
 "This code replaces the −99 code with real missing values.",
 "",
 "- `sum(d$q12_1 == -99, na.rm = TRUE)` counts the −99s. `na.rm = TRUE` means \"ignore missing values\"; without it, any `NA` would make the answer `NA`.",
 "- `function(x) ifelse(x == -99, NA, x)` is a tiny homemade function. Given a column `x`, it puts `NA` where the value is −99 and keeps every other value.",
 "- `lapply()` runs that function on every numeric column. Counting again gives 0, which confirms it worked.",
 "- Shortcut: `dplyr::na_if(x, -99)`.",
]),
("sapply(d[, c(\"sleep\", \"famsupport\"", [
 "This code shows the lowest and highest value of each column.",
 "",
 "- `range(x, na.rm = TRUE)` gives the smallest and largest value, ignoring missing ones.",
 "- `sapply()` is like `lapply()`, but it arranges the results as a neat table: one column per variable, with the minimum in row 1 and the maximum in row 2.",
]),
("d$flag_impossible <- with(d,", [
 "This code marks the impossible values, then deletes them.",
 "",
 "- `with(d, ...)` lets you write `sleep` instead of `d$sleep` inside the brackets.",
 "- `sleep < 3 | sleep > 14` is TRUE when sleep is too low **or** (`|`) too high.",
 "- `%in% TRUE` handles missing values. If sleep is `NA`, the comparison gives `NA`, and `NA %in% TRUE` is FALSE, so a blank answer isn't counted as impossible.",
 "- `sum(d$flag_impossible)` counts the flagged students.",
 "- `d$sleep[d$sleep < 3 | d$sleep > 14] <- NA` picks only the impossible sleep values and overwrites them with `NA`. The next two lines do the same for the other columns.",
]),
("d$q12_3r <- 6 - d$q12_3", [
 "This code flips item 3 and checks the result.",
 "",
 "- `6 - d$q12_3` subtracts every answer from 6. R does the sum for the whole column at once.",
 "- The answer goes in a **new** column, `q12_3r` (r for reversed), so the original stays available for checking.",
 "- `table(original = ..., reversed = ...)` makes a two-way table, so you can see that every 1 became a 5, every 2 became a 4, and so on.",
]),
("d$stigma_post <- ifelse(answered >= 3", [
 "This code scores each student, using the \"at least 3 of 4\" rule.",
 "",
 "- `items <- d[, c(...)]` keeps just the four stigma columns.",
 "- `is.na(items)` is TRUE where an answer is missing; `!` flips it to TRUE where it was answered.",
 "- `rowSums()` adds across each row, counting TRUEs as 1, which gives how many items each student answered.",
 "- `rowMeans(items, na.rm = TRUE)` gives each student's average of the items they answered.",
 "- `ifelse(answered >= 3, average, NA)` keeps the average only if at least 3 items were answered.",
 "- `summary()` shows the minimum, quartiles, mean, maximum and number of `NA`s.",
]),
("d$flag_speed <- d$duration_seconds <", [
 "This code makes two TRUE/FALSE flag columns.",
 "",
 "- `d$q13_attn != 4 & !is.na(d$q13_attn)`: the student gave an answer other than 4 **and** actually answered (a blank isn't a fail).",
 "- `median(d$duration_seconds, na.rm = TRUE) / 3` is a third of the typical time; anyone faster (`<`) is flagged.",
 "- `c(failed_attention = ..., speeders = ...)` makes a small labeled list so both counts print together.",
]),
("stopifnot(\n  !any(duplicated", [
 "Each line inside `stopifnot()` is a statement that should be TRUE.",
 "",
 "- `!any(duplicated(d$student_id))`: `any()` is TRUE if at least one ID is duplicated, so `!any(...)` means \"no duplicates.\"",
 "- `all(d$grade %in% 6:8)`: `all()` is TRUE only if every value passes, so this means \"every grade is 6, 7 or 8.\"",
 "- `na.rm = TRUE` inside `all()` skips missing values.",
 "- If any statement is FALSE, R stops and prints which one failed. If all are TRUE, nothing happens and the script continues.",
]),
("write.csv(d, \"output/survey_clean.csv\"", [
 "- `write.csv(d, \"output/survey_clean.csv\")` saves `d` as a new CSV file in a folder called `output`. The raw file is never overwritten.",
 "- `row.names = FALSE` stops R from adding an extra first column of row numbers.",
 "- `eval=FALSE` just means the book shows this code without running it, because the website can't save files. Run it in your own R.",
]),
("z <- (rt - mean(rt)) / sd(rt)", [
 "- `rt <- c(...)` stores 11 reaction times.",
 "- `(rt - mean(rt)) / sd(rt)` is the z-score formula. R applies it to all 11 values at once.",
 "- `round(z, 1)` rounds to 1 decimal place so it's easier to read.",
]),
("fences <- c(q[1] - 1.5 * IQR(rt)", [
 "- `quantile(rt, c(0.25, 0.75))` gives Q1 and Q3, the values 25% and 75% of the way up the sorted data.",
 "- `IQR(rt)` is Q3 − Q1. `q[1]` is Q1 and `q[2]` is Q3.",
 "- `fences` stores the lower and upper fence.",
 "- `rt[rt < fences[1] | rt > fences[2]]` shows only the values below the lower fence or above the upper fence.",
]),
("colSums(is.na(clean))[colSums", [
 "- `read.csv(\"school_survey.csv\")` opens the already-cleaned version of the survey.",
 "- `is.na(clean)` makes a TRUE/FALSE copy of the whole table: TRUE wherever a value is missing.",
 "- `colSums()` adds each column, which counts its missing values.",
 "- `[... > 0]` shows only the columns with at least one missing value.",
]),
("aggregate(stigma_pre ~ missing_post", [
 "- `clean$missing_post <- is.na(clean$stigma_post)` makes a new column: TRUE if the student's post-test stigma score is missing.",
 "- `aggregate(stigma_pre ~ missing_post, data = clean, FUN = mean)` gives the average pre-test stigma for each group. Read `~` as \"split by\": average `stigma_pre`, split by `missing_post`.",
]),
("sum(complete.cases(clean[", [
 "`complete.cases()` is TRUE for each row with no missing values in the chosen columns, and `sum()` counts those rows.",
]),
]

lines = s.split("\n")
for key, body in EXPL:
    first = key.split("\n")[0]
    idx = [i for i, l in enumerate(lines) if l.startswith(first) or l.strip().startswith(first)]
    # match multi-line keys
    idx = [i for i in idx if "\n".join(lines[i:i + key.count("\n") + 1]).find(key.split("\n")[-1]) >= 0]
    if len(idx) != 1:
        sys.exit(f"anchor {key!r}: {len(idx)} matches")
    j = idx[0]
    while lines[j].strip() != "```":
        j += 1
    lines.insert(j + 1, box(body))
s = "\n".join(lines)

# the old one-sentence ID explanation is now covered by the box
s = s.replace('`gsub("[^0-9]", "", x)` deletes everything that isn\'t a digit. `sprintf("ID%03d", ...)` writes the number back with three digits and "ID" in front. Now we can count duplicates:',
              "Now we can count duplicates:")
s = s.replace("Sorting puts each student's best copy first (finished before unfinished, newest before oldest), and `!duplicated()` keeps only that first copy.\n\n", "")

# ---------------------------------------------------------------- cheat sheet + summary bullet
CHEAT = r'''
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

'''
s = s.replace("## Summary\n", CHEAT.lstrip() + "## Summary\n", 1)
s = s.replace("- Clean in order:", "- Base R does most cleaning; packages such as **dplyr**, **janitor** and **stringr** offer shortcuts. Install a package once with `install.packages()`, switch it on each session with `library()`.\n- Clean in order:", 1)

p.write_text(s)
print("ok", s.count(".box .code"), "code boxes")
