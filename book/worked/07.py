W = {
"Cleaning has an order": r"""
**Problem.** Put these cleaning jobs in a sensible order: (a) compute scale scores; (b) remove test rows; (c) convert "NA"/"-99" to missing; (d) remove names and emails.

1. First decide **who** belongs in the data: (b) drop test rows.
2. Then protect privacy early, before sharing anything: (d).
3. Then fix values: (c) missing codes, so −99 doesn't get averaged.
4. Last, build new variables from clean pieces: (a).

**Answer:** b → d → c → a. If you computed scores before fixing −99 codes, every affected score would be wrong.
""",
"Step 1": r"""
**Problem.** You import a file and `str()` shows `age: chr "12" "13" "thirteen" "12"`. What does that tell you?

1. Age should be numeric, but R read it as **text** (`chr`).
2. One entry, "thirteen", is a word, so R couldn't treat the column as numbers.
3. Plan: fix the word, then convert with `as.numeric()`.

```{r}
age <- c("12", "13", "thirteen", "12")
age[age == "thirteen"] <- "13"
as.numeric(age)
```

**Answer:** Looking first (with `str()`, `head()`, `summary()`) finds problems like this before they silently break an analysis.
""",
"Test runs and consent": r"""
**Problem.** A raw file has 6 rows. Keep only real students who consented.

```{r}
raw_ex <- data.frame(id = c("TEST1", "S01", "S02", "S03", "test2", "S04"),
                  consent = c("Yes", "Yes", "No", "Yes", "Yes", "Yes"))
keep <- !grepl("test", raw_ex$id, ignore.case = TRUE) & raw_ex$consent == "Yes"
raw_ex[keep, ]
```

1. Drop IDs containing "test" (in any capitalization): 2 rows.
2. Drop S02, who didn't consent: 1 row.

**Answer:** 3 rows remain: S01, S03, S04. Record how many you dropped and why.
""",
"Making IDs match": r"""
**Problem.** IDs appear as "s1", "S01" and " S3 ". Make them all look like "S01".

```{r}
ids <- c("s1", "S01", " S3 ")
num <- as.integer(gsub("[^0-9]", "", ids))   # keep only the digits
sprintf("S%02d", num)
```

1. Strip everything except digits: 1, 1, 3.
2. Rebuild with a capital S and two digits.

**Answer:** "S01", "S01", "S03". Note that "s1" and "S01" turn out to be the **same** student, so check for duplicates next.
""",
"Duplicates need a rule": r"""
**Problem.** Student S01 submitted twice. Keep the more complete submission.

```{r}
resp <- data.frame(id = c("S01", "S01", "S02"), q1 = c(3, 4, 2), q2 = c(NA, 5, 1))
resp$n_answered <- rowSums(!is.na(resp[, c("q1", "q2")]))
resp <- resp[order(resp$id, -resp$n_answered), ]
resp[!duplicated(resp$id), ]
```

1. Count answered items: S01's rows have 1 and 2.
2. Sort so the most complete row comes first, then keep the first per ID.

**Answer:** S01's second row (q1 = 4, q2 = 5) is kept. Decide the rule **before** looking at the answers, and write it down.
""",
"Step 3": r"""
**Problem.** Your file has columns `name`, `email`, `school`, `stigma`. You need to share it with a collaborator. What do you do?

1. Replace names with study IDs (keep the name–ID key in a separate, locked file).
2. Delete `email`.
3. Check rare combinations: if only one student at a school is in grade 8 and nonbinary, that row could identify them; consider grouping categories.

**Answer:** Share `id`, `school`, `stigma`. Identifiers are removed early and stored separately.
""",
"Step 4": r"""
**Problem.** A gender column contains "Girl", "girl ", "F" and "female". Make it consistent.

```{r}
g <- c("Girl", "girl ", "F", "female", "Boy", "m")
g <- tolower(trimws(g))
g[g %in% c("f", "female")] <- "girl"
g[g %in% c("m", "male")] <- "boy"
table(g)
```

**Answer:** Two clean levels: boy 2, girl 4. Lowercase and trim spaces first; then map synonyms.
""",
"Step 5": r"""
**Problem.** Sleep was typed as "7.5", "8", "7,5". Convert to numbers.

```{r}
s <- c("7.5", "8", "7,5")
as.numeric(s)                       # "7,5" fails
as.numeric(gsub(",", ".", s))       # replace comma decimals first
```

**Answer:** 7.5, 8, 7.5. Always check how many `NA`s a conversion creates; each new NA is a value that didn't convert.
""",
"Missing-value codes": r"""
**Problem.** Family support uses −99 for "skipped". Five values: 4, −99, 3, 5, −99. What's the mean before and after fixing?

1. Wrong mean: $(4 - 99 + 3 + 5 - 99)/5 = -186/5 = -37.2$, which is impossible on a 1–5 scale.
2. Recode −99 as `NA`, then average the rest: $(4 + 3 + 5)/3 = 4$.

```{r}
fs <- c(4, -99, 3, 5, -99)
fs[fs == -99] <- NA
mean(fs, na.rm = TRUE)
```

**Answer:** 4, not −37.2. One unfixed code can wreck every statistic.
""",
"Range checks": r"""
**Problem.** A 1–5 rating column contains 3, 4, 44, 2, 0. Which values are impossible, and what do you do?

```{r}
r <- c(3, 4, 44, 2, 0)
which(r < 1 | r > 5)
```

1. Positions 3 (44) and 5 (0) are outside 1–5.
2. 44 is probably a double-typed 4, but you can't be sure; set both to `NA` unless the original paper form shows the right value.

**Answer:** Flag 44 and 0, set them to missing (or correct from the source), and log the change.
""",
"Reverse-coding": r"""
**Problem.** On a 1–5 stigma scale, item 3 is worded positively ("I'd respect a friend who sees a counselor"), so high means **low** stigma. Reverse it.

1. Formula: new $= (\text{max} + \text{min}) - \text{old} = 6 - \text{old}$.
2. So 1 ↔ 5, 2 ↔ 4, 3 stays 3.

```{r}
item3 <- c(5, 4, 1, 3)
6 - item3
```

**Answer:** 1, 2, 5, 3. Now high means more stigma, like the other items.
""",
"Scale scores with a missing-item rule": r"""
**Problem.** Rule: average the 4 stigma items if at least 3 are answered. Score two students: A = (2, 3, NA, 3) and B = (4, NA, NA, 5).

```{r}
stig_items <- rbind(A = c(2, 3, NA, 3), B = c(4, NA, NA, 5))
n_ans <- rowSums(!is.na(stig_items))
score <- ifelse(n_ans >= 3, rowMeans(stig_items, na.rm = TRUE), NA)
cbind(n_ans, score)
```

1. A answered 3 → score $= (2 + 3 + 3)/3 = 2.67$.
2. B answered only 2 → score is `NA`.

**Answer:** A = 2.67, B = missing.
""",
"Flagging careless responses": r"""
**Problem.** Flag students who (a) failed an attention check ("choose 2" but chose something else) or (b) finished a 10-minute survey in under 3 minutes.

```{r}
resp <- data.frame(id = 1:4, check = c(2, 2, 5, 2), minutes = c(11, 2.5, 9, 8))
resp$flag <- resp$check != 2 | resp$minutes < 3
resp
```

**Answer:** Student 2 (too fast) and student 3 (failed the check) are flagged. Report results with and without them.
""",
"Step 8": r"""
**Problem.** You cleaned 618 raw rows down to 600. Write the two checks you'd run before saving.

1. Counts add up: rows removed for each reason should sum to $618 - 600 = 18$ (e.g., 6 test rows + 4 non-consent + 8 duplicates).
2. No impossible values remain: `summary()` shows every rating within 1–5 and no −99s.

```{r, eval=FALSE}
stopifnot(nrow(clean) == 600, all(clean$stig1 %in% c(1:5, NA)))
write.csv(clean, "data/school_survey_clean.csv", row.names = FALSE)
```

**Answer:** Automatic checks (`stopifnot`) make your script stop loudly if something is wrong.
""",
"Flagging outliers with z-scores": r"""
**Problem.** Reaction times (ms): 400, 420, 450, 460, 470, 2000. Does the z-score rule ($|z| > 3$) flag the 2000?

1. Mean: $4200/6 = 700$. SD: about 637.
2. $z$ for 2000: $(2000 - 700)/637 = 2.04$.
3. 2.04 < 3, so it is **not** flagged, even though it's obviously odd.

```{r}
rt_ex <- c(400, 420, 450, 460, 470, 2000)
round((rt_ex - mean(rt_ex)) / sd(rt_ex), 2)
```

**Answer:** Not flagged. The outlier inflates the SD it's being measured with, which is why z-scores miss outliers in small samples.
""",
"Tukey's fences": r"""
**Problem.** Use Tukey's fences on the same reaction times: 400, 420, 450, 460, 470, 2000.

```{r}
rt_ex <- c(400, 420, 450, 460, 470, 2000)
qs <- quantile(rt_ex, c(0.25, 0.75)); qs
c(lower = qs[[1]] - 1.5 * IQR(rt_ex), upper = qs[[2]] + 1.5 * IQR(rt_ex))
```

1. Q1 = 427.5, Q3 = 467.5, so IQR = 40.
2. Fences: $427.5 - 60 = 367.5$ and $467.5 + 60 = 527.5$.
3. 2000 > 527.5 → **flagged**.

**Answer:** Tukey's fences catch it, because quartiles aren't pulled by the outlier.
""",
"What to do with flagged values": r"""
**Problem.** One student reports 20 counselor visits in a term. The next highest is 17. Delete it?

1. Is it **impossible**? No: a student in crisis could visit weekly.
2. Is it a **typo**? Check the source; if the paper says 2, correct it.
3. If it's real, keep it and use methods that resist outliers (median, rank tests), or report results with and without it.

**Answer:** Don't delete a value just because it's extreme. Fix errors, keep real values, and be transparent.
""",
"Missing data: why it matters": r"""
**Problem.** Ten students' willingness scores: 6, 5, 6, 7, 5 (answered) and five who skipped. Suppose the skippers would have scored 3, 3, 4, 2, 3. Compare the mean of the answered scores with the true mean.

1. Answered mean: $(6 + 5 + 6 + 7 + 5)/5 = 29/5 = 5.8$.
2. True mean of all ten: $(29 + 15)/10 = 44/10 = 4.4$.

**Answer:** Ignoring the skippers overstates willingness by 1.4 points. Missing data is only harmless when the missing people are like everyone else.
""",
"Look at what's missing": r"""
**Problem.** Count missing values per column and check whether skipping relates to family support.

```{r}
svy <- read.csv("school_survey.csv")
colSums(is.na(svy[, c("stigma_post", "help_intent", "family_support")]))
tapply(svy$family_support, is.na(svy$help_intent), mean)
```

**Answer:** Students who skipped `help_intent` (the `TRUE` group) have lower average family support, so missingness isn't random (Chapter 21 shows what to do about it).
""",
"Listwise deletion adds up": r"""
**Problem.** 100 students; 5% are missing on each of 6 variables, independently. If you keep only complete rows, how many students remain?

1. Chance a student has **all 6**: $0.95^6 = 0.735$.
2. Expected complete students: $0.735 \times 100 \approx 74$.

```{r}
0.95^6 * 100
```

**Answer:** About 74. Small amounts of missingness per variable can remove a quarter of your sample.
""",
}
