
Real data arrive messy. Students type their ID three different ways, someone writes "8 hrs" instead of 8, a missing answer is coded −99, and one student says they slept 71 hours. Researchers say **80% of data analysis is cleaning**. This chapter cleans a real messy file step by step, then screens it for unusual and missing values, in nine illustrated pages. Run each chunk in order: every step builds on the last.

::: {.qnote}
**The whole chapter in one breath:** clean **in order**, in a **script**, never by hand: import and look → keep the right people → protect privacy → make text consistent → fix types → fix missing codes and impossible values → build variables → check and save.
:::

::: {.qprev}
Chapter 0.3 loaded whole data files. Real files are messy, so here's how to clean one, in the right order.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| t-test | a test that compares means (one group vs a number, or two groups). It gives a *t* value and a p-value. |
| *z* (z-score) | how many standard deviations (or standard errors) a value is from the mean or benchmark. |
:::


::: {.qproblem}
Turn the messy raw survey file into a clean file that can answer **"does CRMHL lower stigma?"** Every page fixes the next problem in the same file.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** The survey came back from the online form messy: extra header rows, typos and impossible values. How do we clean it into data we can trust?

**The variables:** The same survey, but straight from the online form: column names like `Sleep` and `HelpIntent`, two extra header rows, and some typos you'll find and fix.

**The raw data** (first 8 rows of the raw file; `NA` means the student skipped that question):



|Student ID |Condition |Grade |Sleep |HelpIntent |
|:----------|:---------|:-----|:-----|:----------|
|ID073      |CRMHL     |6     |9.3   |-99        |
|ID310      |CRMHL     |7     |7.4   |5          |
|ID410      |CRMHL     |6     |8.4   |7          |
|ID462      |control   |6     |7.1   |6          |
|ID276      |CRMHL     |8     |7.6   |5          |
|ID020      |control   |7     |6.9   |3          |
|ID486      |control   |8     |6.6   |4          |
|ID051      |control   |7     |9.1   |5          |


:::

## Page 1: Cleaning has an order

:::: {.qpage}
::: {.qstep}
Cleaning is like **laundry**: sort before you wash, wash before you dry, dry before you fold. Fold first and you're folding wet clothes.

<svg class="qfig" viewBox="0 0 360 150" role="img" aria-label="Eight cleaning steps in order">
<g font-family="Comic Neue, Comic Relief, sans-serif" font-size="12" text-anchor="middle">
<defs><marker id="a07" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#e07b00"/></marker></defs>
<g fill="#e9f3f9" stroke="#2f86b8" stroke-width="2">
<rect x="5" y="10" width="80" height="44" rx="10"/><rect x="95" y="10" width="80" height="44" rx="10"/><rect x="185" y="10" width="80" height="44" rx="10"/><rect x="275" y="10" width="80" height="44" rx="10"/>
<rect x="275" y="92" width="80" height="44" rx="10"/><rect x="185" y="92" width="80" height="44" rx="10"/><rect x="95" y="92" width="80" height="44" rx="10"/><rect x="5" y="92" width="80" height="44" rx="10"/></g>
<text x="45" y="30" font-weight="700">1 Import</text><text x="45" y="45">&amp; look</text>
<text x="135" y="30" font-weight="700">2 Keep the</text><text x="135" y="45">right people</text>
<text x="225" y="30" font-weight="700">3 Protect</text><text x="225" y="45">privacy</text>
<text x="315" y="30" font-weight="700">4 Consistent</text><text x="315" y="45">text</text>
<text x="315" y="112" font-weight="700">5 Fix</text><text x="315" y="127">types</text>
<text x="225" y="112" font-weight="700">6 Missing &amp;</text><text x="225" y="127">impossible</text>
<text x="135" y="112" font-weight="700">7 Build</text><text x="135" y="127">variables</text>
<text x="45" y="112" font-weight="700">8 Check</text><text x="45" y="127">&amp; save</text>
<path d="M85 32 L93 32 M175 32 L183 32 M265 32 L273 32" stroke="#e07b00" stroke-width="2.2" marker-end="url(#a07)"/>
<path d="M315 54 L315 89" stroke="#e07b00" stroke-width="2.2" marker-end="url(#a07)"/>
<path d="M275 114 L267 114 M185 114 L177 114 M95 114 L87 114" stroke="#e07b00" stroke-width="2.2" marker-end="url(#a07)"/>
</g></svg>
:::

::: {.qstep}
You can't find duplicate students until their IDs are written the same way, and you can't turn "8 hrs" into a number until you strip the text.
:::

::: {.qnote}
**Never edit the raw file by hand.** Keep it untouched; do every change in a script that starts from the raw file, so the whole process can be rerun, checked and corrected.
:::



::: {.qback}
We'll clean in order, all in one script, starting from the untouched raw file.
:::

::: {.qnext}
You know the order. Next: the tools you'll use to clean.
:::
::::

<details class="check"><summary>Order these: compute scale scores; remove test rows; convert −99 to missing; remove names.</summary><div>Remove test rows → remove names → convert −99 to missing → compute scale scores.</div></details>

## Page 2: The toolkit

:::: {.qpage}
::: {.qstep}
A **package** is an add-on: install once with `install.packages("dplyr")`, switch on each session with `library(dplyr)`. This chapter uses base R plus **dplyr** for `mutate()` and `case_when()`.
:::

::: {.qstep}
**Text patterns** (regular expressions) let you find and replace by shape, not exact text:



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



`[^0-9]` means "anything that's **not** a digit." `gsub()` replaces; `grepl()` answers TRUE/FALSE.
:::

::: {.qnote}
**Symbols you'll see:** `<-` store, `$` a column, `[ ]` pick, `==` is equal, `!=` not equal, `&` and, `|` or, `!` not, `%in%` is one of.
:::



::: {.qback}
We'll need text tools: IDs like "ID-007" and sleep like "8 hrs" are coming.
:::

::: {.qnext}
Toolkit ready. Next: steps 1 and 2, import and keep the right people.
:::
::::

<details class="check"><summary>What does gsub("[^0-9]", "", "S-12b") return?</summary><div>"12": every non-digit is deleted.</div></details>

## Page 3: Steps 1–2: import, look, keep the right people

:::: {.qpage}
::: {.qstep}
Read everything as text first, so nothing gets silently changed, and look:



```{.r}
raw <- read.csv("school_survey_raw.csv", colClasses = "character")
dim(raw)
```



```{.output}
[1] 620  29
```



```{.r}
raw <- raw[-(1:2), ]                                        # two junk header rows
names(raw) <- gsub("[^a-z0-9]+", "_", tolower(names(raw)))   # tidy column names
```


:::

::: {.qstep}
Drop **test runs** and anyone who **didn't consent**:



```{.r}
table(raw$status)
```



```{.output}

    IP Address Survey Preview 
           615              3 
```



```{.r}
d <- raw[raw$status != "Survey Preview" & raw$consent == "Yes", ]
nrow(d)
```



```{.output}
[1] 610
```


:::

::: {.qstep}
Make **IDs match** ("s7", "ID-007", "007" are the same student), then resolve **duplicates** with a rule (keep the finished, most recent one):



```{.r}
d$student_id <- sprintf("ID%03d", as.integer(gsub("[^0-9]", "", d$student_id)))
sum(duplicated(d$student_id))
```



```{.output}
[1] 10
```



```{.r}
d <- d[order(d$student_id, -(d$finished == "True"), -as.numeric(as.POSIXct(d$startdate))), ]
d <- d[!duplicated(d$student_id), ]
nrow(d)
```



```{.output}
[1] 600
```


:::



::: {.qback}
The raw file had test runs, non-consenting students and duplicate IDs. Now only real, consenting students remain, once each.
:::

::: {.qnext}
The right people are in. Next: protect their privacy and tidy their text.
:::
::::

<details class="check"><summary>Why make IDs consistent before checking for duplicates?</summary><div>"S7" and "ID-007" look different to R even if they're the same student; duplicates only show up once IDs match.</div></details>

## Page 4: Steps 3–4: privacy and consistent text

:::: {.qpage}
::: {.qstep}
**Protect privacy early**: drop names and other identifiers, and scrub them from free-text comments:



```{.r}
d$first_name <- NULL
d$responseid <- NULL
d$comments <- gsub("(Mr|Ms|Mrs|Dr)\\. [A-Z][a-z]+", "[name]", d$comments)
```


:::

::: {.qstep}
**Make text consistent**: "Girl", "girl ", "F" and "female" become one label. Trim spaces, lowercase, then map:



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


:::

::: {.qnote}
**`case_when()`** reads like a list of if-then rules, checked top to bottom. `TRUE ~ NA` catches anything left over.
:::



::: {.qback}
Names are gone, and "girl", "F" and "female" are now one label.
:::

::: {.qnext}
Text is consistent. Next: turn text that should be numbers into numbers.
:::
::::

<details class="check"><summary>Why use trimws() before comparing text?</summary><div>"girl " (with a space) and "girl" look different to R; trimws() removes the extra spaces.</div></details>

## Page 5: Step 5: fix types

:::: {.qpage}
::: {.qstep}
"8 hrs" is text, so R can't average it. Strip everything except digits and the decimal point:



```{.r}
d$sleep <- as.numeric(gsub("[^0-9.]", "", d$sleep))
d$soughthelp <- ifelse(d$soughthelp == "Yes", 1, ifelse(d$soughthelp == "No", 0, NA))
d$first_gen <- ifelse(d$first_gen == "Yes", TRUE, ifelse(d$first_gen == "No", FALSE, NA))
```


:::

::: {.qstep}
Turn all the number columns from text into numbers at once:



```{.r}
num_cols <- c("duration_seconds", "grade", "famsupport", "stigma_pre", "mhl_pre", "q12_1", "q12_2", "q12_3", "q12_4",
              "q13_attn", "mhl_post", "helpintent", "soughthelp", "counselor_visits")
d[num_cols] <- lapply(d[num_cols], as.numeric)
str(d[, c("grade", "sleep", "q12_1")])
```



```{.output}
'data.frame':	600 obs. of  3 variables:
 $ grade: num  6 8 8 7 6 6 8 7 8 6 ...
 $ sleep: num  6.4 8.5 10 8.9 9.2 10.1 7.5 6.6 9.2 6.2 ...
 $ q12_1: num  3 4 -99 3 2 -99 2 3 3 -99 ...
```



`lapply()` applies `as.numeric` to every column in the list.
:::



::: {.qback}
Sleep is now a number we can average.
:::

::: {.qnext}
Numbers are numbers. Next: catch the codes and values that can't be real.
:::
::::

<details class="check"><summary>as.numeric("7,5") gives NA. How do you fix it?</summary><div>Replace the comma first: as.numeric(gsub(",", ".", "7,5")) gives 7.5.</div></details>

::: {.qtip}
**Tip:** Never overwrite your raw data file. Save cleaned data under a new name, like `survey_clean.csv`. Future-you will be grateful.
:::

## Page 6: Step 6: missing codes and impossible values

:::: {.qpage}
::: {.qstep}
Surveys often code "no answer" as **−99**. Average it in and the results are nonsense. Turn every −99 into `NA`:



```{.r}
d[num_cols] <- lapply(d[num_cols], function(x) ifelse(x == -99, NA, x))
```


:::

::: {.qstep}
**Range checks**: is every value possible? Look at the smallest and largest:



```{.r}
sapply(d[, c("sleep", "famsupport", "q12_2")], function(x) range(x, na.rm = TRUE))
```



```{.output}
     sleep famsupport q12_2
[1,]   0.8          0     0
[2,]  71.0         55     7
```



71 hours of sleep? A 44 on a 1–5 scale? Set impossible values to `NA` (and flag them):



```{.r}
d$sleep[d$sleep < 3 | d$sleep > 14] <- NA
d$famsupport[d$famsupport < 1 | d$famsupport > 5] <- NA
d$q12_2[d$q12_2 < 1 | d$q12_2 > 5] <- NA
```


:::



::: {.qback}
−99 codes are now NA, and the student who "slept 71 hours" no longer distorts the averages.
:::

::: {.qnext}
Values are clean. Next: build the scores you'll actually analyze.
:::
::::

<details class="check"><summary>A stigma item (1–5) has a value of 44. What's probably going on, and what do you do?</summary><div>A typo (likely 4). You can't be sure, so set it to NA and note it; don't guess.</div></details>

## Page 7: Step 7: build the variables you need

:::: {.qpage}
::: {.qstep}
**Reverse-code** items worded the opposite way, so high always means more stigma. On a 1–5 scale: new = 6 − old (1↔5, 2↔4):



```{.r}
d$q12_3r <- 6 - d$q12_3
```


:::


::: {.qstep}
**Scale scores** with a missing-item rule: average the four items if the student answered at least 3:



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


:::


::: {.qstep}
**Flag careless responses**: failed an attention check ("choose 4 for this question") or finished impossibly fast:



```{.r}
d$flag_attention <- d$q13_attn != 4 & !is.na(d$q13_attn)
d$flag_speed <- d$duration_seconds < median(d$duration_seconds, na.rm = TRUE) / 3
c(failed_attention = sum(d$flag_attention), speeders = sum(d$flag_speed, na.rm = TRUE))
```



```{.output}
failed_attention         speeders 
              14               18 
```


:::



::: {.qback}
The stigma score now exists: reverse-coded item 3, averaged over at least 3 answered items. Careless responders are flagged.
:::

::: {.qnext}
Variables are built. Next: check everything and save a clean file.
:::
::::

<details class="check"><summary>A reversed item on a 1–5 scale has the answer 2. What's the reverse-coded value?</summary><div>6 − 2 = 4.</div></details>

## Page 8: Step 8: check and save

:::: {.qpage}
::: {.qstep}
Write your rules down as **checks** that stop the script if anything is wrong, like a smoke detector for your data:



```{.r}
stopifnot(
  !any(duplicated(d$student_id)),
  all(d$grade %in% 6:8),
  all(d$sleep >= 3 & d$sleep <= 14, na.rm = TRUE),
  all(d$stigma_post >= 1 & d$stigma_post <= 5, na.rm = TRUE)
)
```



Silence means every rule held.
:::

::: {.qstep}
Save to a **new** file (never over the raw one), and keep a short log of what you changed and why:



```{.r}
write.csv(d, "output/survey_clean.csv", row.names = FALSE)
```


:::



::: {.qback}
Every rule passed `stopifnot()`, and the clean file is saved next to (not over) the raw one.
:::

::: {.qnext}
Next: screen the clean data for outliers and missing values.
:::
::::

<details class="check"><summary>What does stopifnot() do when a rule is broken?</summary><div>It stops the script with an error, so you can't accidentally analyze bad data.</div></details>

## Page 9: Screen for outliers and missing data

::: {.qwords}
**New words on this page**

- **Outlier:** A value far away from most of the others.
- **z-score:** How many standard deviations a value is above (+) or below (−) the mean.
- **Interquartile range (IQR):** The width of the middle half of the data: the 75th percentile minus the 25th.
:::

:::: {.qpage}
::: {.qstep}
**z-scores** flag values far from the mean (beyond about ±3). **Tukey's fences** flag values beyond 1.5 × IQR past the box: the dots on a box plot.



![Screening reaction times for outliers.](figures/ch00d-o07_p9-1.png)


:::


::: {.qstep}
**Flagged isn't wrong.** A value can be unusual and real. Check it: is it a typo, impossible, or a real person? Fix errors; keep real values (or run the analysis with and without them and report both).
:::

::: {.qstep}
**Missing data:** count it per variable, and check **who** is missing. If students who skipped the post-test had higher stigma before, dropping them biases the results. Dropping incomplete rows adds up fast: 95% complete on each of 6 variables leaves only 74% complete on all six. Chapter 29 shows better options.
:::



::: {.qsolved}
**Problem solved:** the clean file has one row per real student, consistent text, real numbers, honest missing values and a stigma score. Screening shows a few unusual values worth checking but no impossible ones, so the data are ready to compare stigma between CRMHL and control schools.
:::

::::

<details class="check"><summary>A student's reaction time is flagged as an outlier but it's real. Should you delete it?</summary><div>Not automatically. Keep real values; if they matter, report results with and without them.</div></details>

## Cheat sheet: cleaning commands

| Command | What it does |
|---|---|
| `read.csv()`, `head()`, `str()`, `summary()` | Open a file; take a first look |
| `table(x, useNA = "ifany")` | Count each value, including NAs |
| `d[rule, ]` | Keep the rows where the rule is TRUE |
| `trimws()`, `tolower()`, `gsub()`, `grepl()` | Tidy, replace and search text |
| `as.numeric()`, `ifelse()`, `case_when()` | Fix types; if-then rules |
| `duplicated()`, `is.na()` | Find repeats and missing values |
| `rowSums()`, `rowMeans()` | Add or average across each row |
| `stopifnot()`, `write.csv()` | Check rules; save a new file |

## Page 10: Practice problems



**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. The first step of cleaning is to \_\_\_\_\_ the data and \_\_\_\_\_ at it before changing anything.</summary><div>import; look</div></details>

<details class="check"><summary>b. Codes like 999 or −99 that stand for "missing" must be changed to \_\_\_\_\_ before analysis.</summary><div>`NA`</div></details>

<details class="check"><summary>c. A sleep value of 30 hours is an \_\_\_\_\_ value and should be checked and fixed or set to missing.</summary><div>impossible</div></details>

<details class="check"><summary>d. "Girl", "girl " and "GIRL" should be made \_\_\_\_\_.</summary><div>consistent (the same text, e.g. all "girl")</div></details>

<details class="check"><summary>e. Never overwrite the \_\_\_\_\_ data file; save the cleaned data as a new file.</summary><div>raw (original)</div></details>

<details class="check"><summary>f. Keep every cleaning step in a \_\_\_\_\_ so someone else can repeat it.</summary><div>script</div></details>

**2. Spot the problems.** The raw file has 620 rows. Run `summary(raw)` and `str(raw)`. List three kinds of problems you'd look for.

<details class="check"><summary>Answer</summary><div>Look for: numbers stored as text (a column shown as `chr` that should be numeric), missing-value codes (like 999 or −99) that inflate the means, impossible values (outside the scale's range), inconsistent spellings in categories (`table()` each text column), duplicated IDs (`sum(duplicated(raw$Student.ID))`), extra header rows from the survey software (the first two rows here are labels, not students), and blank rows. Each should be fixed in the script, in the order of the cleaning steps.</div></details>

**3. Recode.** Write code that turns any `sleep_hrs` value above 14 or below 3 into `NA`.

<details class="check"><summary>Answer</summary><div>`dat$sleep_hrs[dat$sleep_hrs > 14 | dat$sleep_hrs < 3] <- NA`. The square brackets pick the impossible values; `|` means "or".</div></details>

::: {.qwrong}
**What could go wrong?** **Throwing out everyone with a blank.** Deleting every row with any missing answer can quietly wipe out a big chunk of your students, and the ones left may not be typical. Count how many you'd lose, and who they are, first.
:::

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

::: {.qnext}
**Next chapter:** Chapter 1 shows how to meet the basic ideas of statistics: variables, samples and study designs.

[Go to Chapter 1 →](01-basic-concepts.html)
:::
