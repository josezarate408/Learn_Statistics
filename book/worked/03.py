W = {
"A tour of RStudio": r"""
**Problem.** You type `sleep <- 7.5` and then `sleep * 2`. Which RStudio pane shows each thing that happens?

1. You type the commands in the **Console** (bottom left), or in a script (top left) and run them.
2. After `sleep <- 7.5`, the **Environment** pane (top right) lists `sleep` with value 7.5.
3. `sleep * 2` prints `[1] 15` in the **Console**.
4. If you later draw a plot, it appears in the **Plots** tab (bottom right).

**Answer:** Commands and results in the Console, stored objects in Environment, pictures in Plots.
""",
"Typing commands at the console": r"""
**Problem.** A student slept 6, 7.5 and 8 hours on three nights. Use R as a calculator to find the total and the average.

1. Total: add the three numbers.
2. Average: divide the total by 3. Use brackets so R adds **before** dividing.

```{r}
6 + 7.5 + 8
(6 + 7.5 + 8) / 3
```

**Answer:** 21.5 hours in total, about 7.17 hours a night. Without brackets, `6 + 7.5 + 8 / 3` gives 16.17, because R divides first.
""",
"Your first error": r"""
**Problem.** You type `10 +` and press Enter. R shows a `+` prompt instead of an answer. Then you type `10 x 2` and get an error. What happened in each case?

1. `10 +` is unfinished, so R waits for the rest: the `+` prompt means "keep going." Type `5` to finish, or press Esc to cancel.
2. `10 x 2` fails because R doesn't use `x` for multiplication. It uses `*`.

```{r}
10 * 2
```

**Answer:** A `+` prompt means an unfinished command; "unexpected symbol" usually means a typo. Fix the typo and run it again.
""",
"Storing a number as a variable": r"""
**Problem.** A class has 28 students; 7 visited the counselor this month. Store both numbers and compute the percentage.

```{r}
class_size <- 28
visited <- 7
pct <- visited / class_size * 100
pct
```

1. `<-` stores a value under a name.
2. `pct` reuses the stored values, so if `visited` changes to 9 you only update one line.

**Answer:** 25% of the class visited the counselor.
""",
"Naming rules": r"""
**Problem.** Which names work in R? (a) `test score`; (b) `2nd_quiz`; (c) `quiz_2`; (d) `Quiz2` and `quiz2`.

1. (a) Spaces aren't allowed → use `test_score`.
2. (b) Names can't start with a number → use `quiz_2nd`.
3. (c) Works: letters, numbers and underscores, starting with a letter.
4. (d) Both work, but they are **different** objects, because R is case-sensitive.

**Answer:** Only (c) and (d) work, and the two names in (d) are separate objects.
""",
"Using functions": r"""
**Problem.** Round 7.1666 to one decimal, then find the square root of 49.

```{r}
round(7.1666, digits = 1)
sqrt(49)
```

1. A function has a name followed by brackets: `round(...)`.
2. Inside go the **arguments**: the number, and `digits = 1` to say how many decimals.

**Answer:** 7.2 and 7.
""",
"Getting help": r"""
**Problem.** You want `round()` to keep 2 decimals, but you forget the argument's name. How do you find it?

1. Type `?round` (or `help(round)`) in the Console.
2. The Help pane shows **Usage**: `round(x, digits = 0)`. The argument is called `digits`, and its default is 0.
3. Use it: `round(3.14159, digits = 2)` gives 3.14.

**Answer:** `?function_name` opens the help page; the **Usage** and **Arguments** sections tell you what you can change.
""",
"Functions inside functions": r"""
**Problem.** Compute the square root of 50 rounded to 2 decimals in one line, then in two steps.

```{r}
round(sqrt(50), 2)
r <- sqrt(50)
round(r, 2)
```

1. R works from the **inside out**: `sqrt(50)` = 7.0711, then `round(…, 2)` = 7.07.
2. The two-step version is easier to read when lines get long.

**Answer:** 7.07 either way.
""",
"Letting RStudio help you": r"""
**Problem.** You've stored `sleep_hours_monday` and want to type it again without typos. How can RStudio help?

1. Type the first few letters, `sleep_h`, then press **Tab**.
2. RStudio offers a list of matching names; pick one with the arrow keys and Enter.
3. The same works for function names: type `roun` + Tab to get `round()` and see its arguments.

**Answer:** Tab completion saves typing and prevents spelling mistakes.
""",
"Storing many numbers as a vector": r"""
**Problem.** Five students' quiz scores are 8, 6, 9, 7 and 10. Store them together and find how many there are, their total and their average.

```{r}
quiz5 <- c(8, 6, 9, 7, 10)
length(quiz5)
sum(quiz5)
mean(quiz5)
```

**Answer:** 5 scores, total 40, average 8. `c()` "combines" values into one vector.
""",
"Getting values out with square brackets": r"""
**Problem.** Using `quiz <- c(8, 6, 9, 7, 10)`, get (a) the third score, (b) the first two scores, (c) everything except the second score.

```{r}
quiz5 <- c(8, 6, 9, 7, 10)
quiz5[3]
quiz5[1:2]
quiz5[-2]
```

**Answer:** (a) 9; (b) 8 and 6; (c) 8, 9, 7, 10. A minus sign drops a position.
""",
"Doing math on a whole vector": r"""
**Problem.** The quiz was out of 10. Turn `quiz <- c(8, 6, 9, 7, 10)` into percentages, then add a 1-point bonus to everyone.

```{r}
quiz5 <- c(8, 6, 9, 7, 10)
quiz5 / 10 * 100
quiz5 + 1
```

**Answer:** 80, 60, 90, 70, 100 percent; with the bonus, 9, 7, 10, 8, 11. R applies the math to every value at once.
""",
"Storing text": r"""
**Problem.** Store three home languages, count them, and check how many characters each name has.

```{r}
lang <- c("English", "Spanish", "Vietnamese")
length(lang)
nchar(lang)
```

**Answer:** 3 languages, with 7, 7 and 10 characters. Text always goes inside quotes.
""",
"TRUE or FALSE": r"""
**Problem.** Which quiz scores in `c(8, 6, 9, 7, 10)` are at least 8? How many?

```{r}
quiz5 <- c(8, 6, 9, 7, 10)
quiz5 >= 8
sum(quiz5 >= 8)
mean(quiz5 >= 8)
```

1. The comparison gives a TRUE/FALSE for each score.
2. R counts TRUE as 1 and FALSE as 0, so `sum()` counts the TRUEs and `mean()` gives the share.

**Answer:** 3 scores (60%) are at least 8.
""",
"Picking values with a rule": r"""
**Problem.** Keep only the passing scores (7 or more) from `c(8, 6, 9, 7, 10)` and average them.

```{r}
quiz5 <- c(8, 6, 9, 7, 10)
passing <- quiz5[quiz5 >= 7]
passing
mean(passing)
```

**Answer:** The passing scores are 8, 9, 7, 10, averaging 8.5. Putting a TRUE/FALSE rule in square brackets keeps only the TRUE positions.
""",
"Missing values": r"""
**Problem.** One student was absent: `quiz <- c(8, NA, 9, 7, 10)`. Find the average of the students who took it, and count the missing.

```{r}
quiz5 <- c(8, NA, 9, 7, 10)
mean(quiz5)
mean(quiz5, na.rm = TRUE)
sum(is.na(quiz5))
```

**Answer:** A plain `mean()` gives `NA`, because one value is unknown. With `na.rm = TRUE` it's $(8 + 9 + 7 + 10)/4 = 8.5$, and 1 value is missing.
""",
"Reading an error message": r"""
**Problem.** You run `Mean(quiz)` and get: `Error in Mean(quiz) : could not find function "Mean"`. Fix it.

1. Read the **last** part of the message: R can't find a function called `Mean`.
2. R is case-sensitive: the function is `mean`, lowercase.
3. Run `mean(quiz)`.

**Answer:** It was a capital-letter typo. "Could not find function" means a misspelled name or a package that isn't loaded.
""",
"Packages: add-ons for R": r"""
**Problem.** You want `describe()` from the `psych` package. What do you run, and how often?

1. **Install** once per computer: `install.packages("psych")` (with quotes).
2. **Load** once per session: `library(psych)` (no quotes needed).
3. Then use it: `describe(c(8, 6, 9, 7, 10))`.
4. Or skip loading with `psych::describe(...)`.

**Answer:** Install once, load every session. Installing is buying the book; loading is taking it off the shelf.
""",
}
