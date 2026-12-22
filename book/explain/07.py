E = [
("=table(d$gender)", [
 "`table()` counts each spelling exactly as typed, so you can see every version that needs fixing.",
]),
("age[age == \"thirteen\"] <- \"13\"", [
 "`age == \"thirteen\"` finds the word; `age[...] <- \"13\"` overwrites just that entry. Then `as.numeric()` can convert all four values.",
]),
("keep <- !grepl(\"test\", raw_ex$id", [
 "- `grepl(\"test\", raw_ex$id, ignore.case = TRUE)` is TRUE when the ID contains \"test\" in any capitalization; `!` flips it to \"doesn't contain test.\"",
 "- `& raw_ex$consent == \"Yes\"` adds the second condition. `raw_ex[keep, ]` keeps the rows where both are TRUE.",
]),
("ids <- c(\"s1\", \"S01\", \" S3 \")", [
 "Inside out: `gsub()` deletes non-digits, `as.integer()` makes numbers, and `sprintf(\"S%02d\", num)` writes them as S plus two digits.",
]),
("resp$n_answered <- rowSums(", [
 "- `rowSums(!is.na(...))` counts answered items in each row.",
 "- `order(resp$id, -resp$n_answered)` sorts by ID, then most complete first (the minus flips the order).",
 "- `!duplicated(resp$id)` keeps the first row for each ID.",
]),
("g[g %in% c(\"f\", \"female\")] <- \"girl\"", [
 "`tolower(trimws(g))` tidies spaces and capitals; `g[g %in% c(...)] <- \"girl\"` overwrites every value that's one of those spellings.",
]),
("as.numeric(gsub(\",\", \".\", s))", [
 "`gsub(\",\", \".\", s)` replaces each comma with a period, so \"7,5\" becomes \"7.5\" and converts properly.",
]),
("fs[fs == -99] <- NA", [
 "`fs[fs == -99] <- NA` overwrites every −99 with `NA`; `na.rm = TRUE` then averages the real values.",
]),
("which(r < 1 | r > 5)", [
 "`r < 1 | r > 5` is TRUE for values outside 1–5, and `which()` gives their positions.",
]),
("item3 <- c(5, 4, 1, 3)", [
 "`6 - item3` flips every value at once.",
]),
("stig_items <- rbind(", [
 "- `rbind()` stacks the two students as rows A and B.",
 "- `rowSums(!is.na(...))` counts answered items; `rowMeans(..., na.rm = TRUE)` averages them; `ifelse(n_ans >= 3, ...)` keeps the average only with 3+ answers.",
 "- `cbind()` prints the count and score side by side.",
]),
("resp$flag <- resp$check != 2 | resp$minutes < 3", [
 "`resp$check != 2 | resp$minutes < 3` is TRUE if the student failed the check **or** (`|`) was too fast.",
]),
("stopifnot(nrow(clean) == 600", [
 "`stopifnot()` halts the script if either statement is false; `%in% c(1:5, NA)` allows only 1–5 or blank. Then `write.csv()` saves the file.",
]),
("round((rt_ex - mean(rt_ex)) / sd(rt_ex), 2)", [
 "The z-score formula applied to all six times at once, rounded to 2 decimals.",
]),
("qs <- quantile(rt_ex, c(0.25, 0.75)); qs", [
 "- `qs` stores Q1 and Q3 (typing `qs` after the semicolon prints them).",
 "- `qs[[1]]` is Q1 and `qs[[2]]` is Q3; double brackets give the plain number without its label.",
 "- `c(lower = ..., upper = ...)` prints both fences with labels.",
]),
("tapply(svy$family_support, is.na(svy$help_intent), mean)", [
 "- `colSums(is.na(...))` counts missing values in each of three columns.",
 "- `tapply(x, group, mean)` averages `x` within each group. Here the groups are FALSE (answered `help_intent`) and TRUE (skipped it).",
]),
("0.95^6 * 100", [
 "`^` means \"to the power of\": 0.95 multiplied by itself 6 times, then × 100 students.",
]),
]
