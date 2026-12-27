
Time to meet **R**, the free program we'll use for every analysis in this book. If you've never written code, that's fine: this chapter assumes nothing. R is just a very patient calculator that does exactly what you type. Here it is in eight illustrated pages. **Type every example yourself**: that's how it sticks.

::: {.qnote}
**The whole chapter in one breath:** you type a command, R answers. Store results in **variables** with `<-`, do things with **functions** like `mean()`, keep many numbers in a **vector** with `c()`, pick values with **square brackets** `[ ]`, and handle missing values with `na.rm = TRUE`.
:::

::: {.qprev}
Chapter 0.1 showed why statistics matters. Now we learn R, the program that will analyze all of it.
:::

::: {.qproblem}
Five students reported their sleep last night: 7, 8, 6, 9 and one who skipped the question. **What's their average, and how many slept at least 8 hours?** We'll answer it in R, one tool at a time.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**This chapter's question:** How do we get the survey into R and take a first look at it?

**The variables we'll use:**

- `school_id`: which school the student attends (20 schools, 30 students each). *Coded:* S01 to S20
- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `grade`: the student's grade. *Coded:* 6, 7 or 8
- `gender`: the student's gender. *Coded:* girl, boy, nonbinary

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |school_id |condition | grade|gender |
|:----------|:---------|:---------|-----:|:------|
|ID001      |S01       |control   |     6|girl   |
|ID002      |S01       |control   |     8|girl   |
|ID003      |S01       |control   |     8|boy    |
|ID004      |S01       |control   |     7|girl   |
|ID061      |S03       |CRMHL     |     7|boy    |
|ID062      |S03       |CRMHL     |     8|girl   |
|ID063      |S03       |CRMHL     |     8|girl   |
|ID064      |S03       |CRMHL     |     8|boy    |


:::

## Page 1: Your workspace

:::: {.qpage}
::: {.qstep}
Install **R** (the engine) and **RStudio** (the dashboard) from posit.co. Open RStudio and you'll see four panes:

<svg class="qfig" viewBox="0 0 360 220" role="img" aria-label="The four panes of RStudio">
<g font-family="Comic Neue, Comic Relief, sans-serif" font-size="13" text-anchor="middle">
<rect x="5" y="5" width="172" height="102" rx="10" fill="#e9f3f9" stroke="#2f86b8" stroke-width="2"/><text x="91" y="45" font-weight="700" fill="#2f86b8">Script editor</text><text x="91" y="64">write and save</text><text x="91" y="80">your code</text>
<rect x="183" y="5" width="172" height="102" rx="10" fill="#e8f6ee" stroke="#1f9d55" stroke-width="2"/><text x="269" y="45" font-weight="700" fill="#1f9d55">Environment</text><text x="269" y="64">everything</text><text x="269" y="80">you've stored</text>
<rect x="5" y="113" width="172" height="102" rx="10" fill="#fdf1e3" stroke="#e07b00" stroke-width="2"/><text x="91" y="153" font-weight="700" fill="#e07b00">Console</text><text x="91" y="172">R runs code here</text><text x="91" y="188">and prints answers</text>
<rect x="183" y="113" width="172" height="102" rx="10" fill="#f3ecfb" stroke="#8a4fd3" stroke-width="2"/><text x="269" y="153" font-weight="700" fill="#8a4fd3">Files · Plots · Help</text><text x="269" y="172">your folders,</text><text x="269" y="188">graphs and help pages</text>
</g></svg>
:::

::: {.qstep}
Think of a kitchen: the **script** is your recipe card, the **console** is the stove where cooking happens, the **environment** is your counter of ingredients, and the last pane is the cookbook shelf.
:::



::: {.qback}
We'll type our answer in the console and save the steps in a script.
:::

::: {.qnext}
You know your way around RStudio. Next: type your first commands.
:::
::::

<details class="check"><summary>Where does R actually run your code and print the answer?</summary><div>The console.</div></details>

## Page 2: R as a calculator

:::: {.qpage}
::: {.qstep}
Type at the console (after the `>`) and press Enter:



```{.r}
10 + 20
```



```{.output}
[1] 30
```



```{.r}
5 ^ 2
```



```{.output}
[1] 25
```



```{.r}
(6 + 7.5 + 8) / 3
```



```{.output}
[1] 7.166667
```



The `[1]` just means "here's the first value of the answer."
:::

::: {.qstep}
R follows the usual math order: powers, then × and ÷, then + and −. Use **parentheses** when in doubt: `1 + 2 * 4` is 9, but `(1 + 2) * 4` is 12.
:::

::: {.qstep}
Your first error is coming, and that's normal:



```{.r}
10 = 20
```



```{.output .err}
Error in 10 = 20: invalid (do_set) left-hand side to assignment
```



R couldn't make sense of it. Errors are R saying "I don't understand," not "you broke something." Fix the typo and run it again.
:::



::: {.qback}
R as a calculator: (7 + 8 + 6 + 9) / 4 = 7.5. It works, but we'd have to retype everything to change one number.
:::

::: {.qnext}
R can calculate, but it forgets the answer. Next: store results so you can reuse them.
:::
::::

<details class="check"><summary>What does R give for 2 + 3 * 4?</summary><div>14: multiplication comes first.</div></details>

## Page 3: Storing values in variables

:::: {.qpage}
::: {.qstep}
A **variable** is a **labeled box**. `<-` puts a value inside (read it as "gets"):



```{.r}
class_size <- 28
visited <- 7
pct <- visited / class_size * 100
pct
```



```{.output}
[1] 25
```



Nothing prints when you store; type the name to see what's inside.
:::


::: {.qstep}
<svg class="qfig" viewBox="0 0 360 100" role="img" aria-label="Labeled boxes holding values">
<g font-family="Comic Neue, Comic Relief, sans-serif" font-size="14" text-anchor="middle">
<rect x="15" y="30" width="95" height="55" rx="8" fill="#fff" stroke="#323232" stroke-width="2"/><text x="62" y="64" font-size="18" font-weight="700">28</text><rect x="22" y="14" width="81" height="24" rx="6" fill="#fdf1e3" stroke="#e07b00"/><text x="62" y="31" fill="#e07b00">class_size</text>
<rect x="132" y="30" width="95" height="55" rx="8" fill="#fff" stroke="#323232" stroke-width="2"/><text x="179" y="64" font-size="18" font-weight="700">7</text><rect x="139" y="14" width="81" height="24" rx="6" fill="#fdf1e3" stroke="#e07b00"/><text x="179" y="31" fill="#e07b00">visited</text>
<rect x="249" y="30" width="95" height="55" rx="8" fill="#fff" stroke="#323232" stroke-width="2"/><text x="296" y="64" font-size="18" font-weight="700">25</text><rect x="256" y="14" width="81" height="24" rx="6" fill="#fdf1e3" stroke="#e07b00"/><text x="296" y="31" fill="#e07b00">pct</text>
</g></svg>

Store a new value under the same name and the old one is replaced: `sales <- sales + 50` adds 50 to what was in `sales`.
:::

::: {.qnote}
**Naming rules:** start with a letter, use letters, numbers, `_` or `.`, no spaces. R is **case-sensitive**: `Sales` and `sales` are different boxes. Pick names that say what's inside, like `class_size`.
:::



::: {.qback}
Store the numbers so we can reuse them: `sleep_ana <- 7`, and so on. Better still, put them all in one place (next page).
:::

::: {.qnext}
Variables hold values. Next: functions do things with them.
:::
::::

<details class="check"><summary>You run x <- 5, then x <- x * 2. What's in x?</summary><div>10.</div></details>

## Page 4: Functions do the work

:::: {.qpage}
::: {.qstep}
A **function** is a machine: put things in (the **arguments**, inside parentheses), get a result out.



```{.r}
sqrt(225)
```



```{.output}
[1] 15
```



```{.r}
round(3.14159, digits = 2)
```



```{.output}
[1] 3.14
```


:::

::: {.qstep}
Arguments can be named (`digits = 2`) or given in order. Leave one out and the function uses its default: `round(3.14159)` gives 3.
:::

::: {.qstep}
Functions can go **inside** functions; R works from the inside out:



```{.r}
round(sqrt(10), 2)
```



```{.output}
[1] 3.16
```



Stuck? Type `?round` to open its help page, and scroll to the **Examples** at the bottom.
:::



::: {.qback}
`mean()` will compute the average for us, as soon as the numbers are together.
:::

::: {.qnext}
Functions work on one value or many. Next: keep many numbers together in a vector.
:::
::::

<details class="check"><summary>What does round(sqrt(49), 1) give?</summary><div>7: sqrt(49) is 7, rounded to 1 decimal is still 7.</div></details>

::: {.qtip}
**Tip:** Stuck? Type `?mean` (or `?` plus any function name) in the console. R opens the help page for that function. The examples at the bottom are the most useful part.
:::

## Page 5: Many numbers in a vector

:::: {.qpage}
::: {.qstep}
A **vector** is an egg carton: one name, many values in order. Make one with `c()` ("combine"):



```{.r}
quiz <- c(18, 15, 20, 12, 17)
mean(quiz)
```



```{.output}
[1] 16.4
```



```{.r}
length(quiz)
```



```{.output}
[1] 5
```


:::


::: {.qstep}
Get values out with **square brackets** and their **position**:



![A vector: many numbers kept together in one object.](figures/ch00b-o03_p5-1.png)





```{.r}
quiz[2]
```



```{.output}
[1] 15
```



```{.r}
quiz[2:4]
```



```{.output}
[1] 15 20 12
```



```{.r}
quiz[-1]
```



```{.output}
[1] 15 20 12 17
```



`2:4` means "2 through 4"; a minus sign means "everything **except**."
:::

::: {.qstep}
Math on a vector happens to **every value at once**: `quiz / 20 * 100` turns all five scores into percentages in one go.
:::



::: {.qback}
`sleep <- c(7, 8, 6, 9, NA)` puts all five in one vector. `sleep[4]` is the fourth student's 9 hours.
:::

::: {.qnext}
Vectors hold numbers. Next: text, and the TRUE/FALSE answers that let you pick values.
:::
::::

<details class="check"><summary>quiz5 &lt;- c(8, 6, 9, 7, 10). What's quiz5[c(1, 5)]?</summary><div>8 and 10: the 1st and 5th values.</div></details>

## Page 6: Text and TRUE/FALSE

::: {.qwords}
**New words on this page**

- **Proportion:** A share out of 1: 0.25 means 25%.
:::

:::: {.qpage}
::: {.qstep}
**Text** goes inside quotes:



```{.r}
names <- c("Ana", "Ben", "Cris")
paste("Hi", names)
```



```{.output}
[1] "Hi Ana"  "Hi Ben"  "Hi Cris"
```


:::

::: {.qstep}
A **comparison** gives TRUE or FALSE for each value:



```{.r}
quiz >= 17
```



```{.output}
[1]  TRUE FALSE  TRUE FALSE  TRUE
```



```{.r}
sum(quiz >= 17)
```



```{.output}
[1] 3
```



```{.r}
mean(quiz >= 17)
```



```{.output}
[1] 0.6
```



R counts TRUE as 1 and FALSE as 0, so `sum()` counts how many and `mean()` gives the **proportion**. This trick shows up all through the book.
:::


::: {.qstep}
Put a rule inside the brackets to **keep only** the values that pass:



```{.r}
quiz[quiz >= 17]
```



```{.output}
[1] 18 20 17
```



Read it as "quiz, where quiz is at least 17."
:::

::: {.qnote}
**Comparisons:** `==` equal (two signs!), `!=` not equal, `<`, `>`, `<=`, `>=`.
:::



::: {.qback}
`sleep >= 8` marks who slept enough: FALSE TRUE FALSE TRUE NA. `sum(sleep >= 8, na.rm = TRUE)` counts them: 2.
:::

::: {.qnext}
Real data have holes. Next: how R handles missing values.
:::
::::

<details class="check"><summary>What does mean(c(8, 6, 9, 7, 10) >= 8) give?</summary><div>0.6: three of the five values (8, 9, 10) are at least 8.</div></details>

## Page 7: Missing values

:::: {.qpage}
::: {.qstep}
A missing answer is stored as **NA**. Any math with an unknown gives an unknown:



```{.r}
hours <- c(7, 8, NA, 6)
mean(hours)
```



```{.output}
[1] NA
```



```{.r}
mean(hours, na.rm = TRUE)
```



```{.output}
[1] 7
```


:::

::: {.qstep}
`na.rm = TRUE` means "remove the NAs first." To find them: `is.na(hours)` marks each one, and `sum(is.na(hours))` counts them.
:::

::: {.qnote}
**Always count your NAs** before analyzing. Quietly dropping them can change who's in your data (Chapter 29).
:::



::: {.qback}
`mean(sleep)` gives NA because one student skipped. `mean(sleep, na.rm = TRUE)` gives 7.5.
:::

::: {.qnext}
Next: what to do when R complains, and how to add new tools.
:::
::::

<details class="check"><summary>mean(c(4, NA, 6)) gives NA. How do you get 5?</summary><div>mean(c(4, NA, 6), na.rm = TRUE).</div></details>

## Page 8: Errors, warnings and packages

:::: {.qpage}
::: {.qstep}
An **error** stops R. Read the **last line**, then check the usual suspects: a typo in a name, a missing bracket or quote, or the wrong type of data.



```{.r}
mena(quiz)
```



```{.output .err}
Error in mena(quiz): could not find function "mena"
```



"could not find function" = a typo (it's `mean`).
:::

::: {.qstep}
A **warning** means R did something but wants you to check:



```{.r}
as.numeric(c("7", "eight", "9"))
```



```{.output .warn}
Warning: NAs introduced by coercion
```



```{.output}
[1]  7 NA  9
```



"eight" couldn't become a number, so it's NA.
:::

::: {.qstep}
**Packages** are add-ons, like apps for your phone. **Install** once, **load** each session:

`install.packages("tidyverse")` (once) → `library(tidyverse)` (every time you start R).

The **tidyverse** is a bundle of beginner-friendly packages that work together: **dplyr** (filter, select, summarise), **tidyr** (reshape), **readr** (read files) and **ggplot2** (graphs). This book loads it at the start of every chapter, and most of its code is written in tidyverse style.
:::

::: {.qnote}
**When you're stuck:** copy the error message into a search engine. Someone has almost always hit it before.
:::



::: {.qsolved}
**Problem solved:** `sleep <- c(7, 8, 6, 9, NA)`, then `mean(sleep, na.rm = TRUE)` = 7.5 hours, and `sum(sleep >= 8, na.rm = TRUE)` = 2 students slept at least 8 hours. If you mistype `mena(sleep)`, R's error tells you exactly what to fix.
:::

::::

<details class="check"><summary>R says "could not find function 'Mean'". What's wrong?</summary><div>R is case-sensitive: the function is mean, lowercase.</div></details>

## Page 9: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. In R, `<-` is used to \_\_\_\_\_.</summary><div>store (assign) a value in a variable, e.g. `x <- 5`</div></details>

<details class="check"><summary>b. `c(3, 5, 8)` makes a \_\_\_\_\_.</summary><div>vector (a list of values of the same type)</div></details>

<details class="check"><summary>c. R's code for a missing value is \_\_\_\_\_.</summary><div>`NA`</div></details>

<details class="check"><summary>d. To ignore missing values in `mean()`, add \_\_\_\_\_.</summary><div>`na.rm = TRUE`</div></details>

<details class="check"><summary>e. A package is installed once with \_\_\_\_\_ and loaded every session with \_\_\_\_\_.</summary><div>`install.packages("name")`; `library(name)`</div></details>

<details class="check"><summary>f. An error stops the code; a \_\_\_\_\_ runs the code but tells you something may be off.</summary><div>warning</div></details>

**2. A calculator.** Five students slept 7.5, 8, 6.5, 9 and 7 hours. Store them in a vector called `sleep`, then find their mean, the largest value, and how many slept at least 8 hours.

<details class="check"><summary>Answer</summary><div>



```{.r}
sleep <- c(7.5, 8, 6.5, 9, 7)
mean(sleep)          # the average
```



```{.output}
[1] 7.6
```



```{.r}
max(sleep)           # the largest value
```



```{.output}
[1] 9
```



```{.r}
sum(sleep >= 8)      # TRUE counts as 1, so this counts the students with 8 or more hours
```



```{.output}
[1] 2
```



</div></details>

**3. Missing values.** What does `mean(c(4, 6, NA))` return, and how do you fix it?

<details class="check"><summary>Answer</summary><div>It returns `NA`, because R won't guess the missing value. `mean(c(4, 6, NA), na.rm = TRUE)` gives 5.</div></details>

**4. Text and logic.** What do `"6" + 1` and `as.numeric("6") + 1` give?

<details class="check"><summary>Answer</summary><div>The first gives an error ("non-numeric argument"), because `"6"` in quotes is text. The second converts the text to a number first, giving 7.</div></details>

::: {.qwrong}
**What could go wrong?** **The mysterious `NA`.** You run `mean(x)` and R hands you `NA` instead of a number. R isn't broken; it's waving a flag because one value is missing. Add `na.rm = TRUE` once you've decided that's okay.
:::

## Summary

- **R** does the calculations; **RStudio** is the window you work in. Posit Cloud runs RStudio in a browser.
- Type commands at the console; R follows the usual order of operations.
- Store values with `<-`: `x <- 5`. Names are **case sensitive**.
- **Functions** take **arguments** in parentheses; arguments have names and sometimes defaults. `?function` opens help.
- A **vector** holds many values of one type: `c(18, 15, 20)`. Square brackets pick values: `x[2]`, `x[x > 10]`.
- Values can be **numeric**, **character** (in quotes) or **logical** (`TRUE`/`FALSE`). `sum()` of a logical counts the TRUEs.
- `NA` is a missing value; use `na.rm = TRUE` and `is.na()`.
- **Errors** stop R, **warnings** flag problems, **messages** inform. Read the last line first.
- Install a **package** once with `install.packages()`, load it each session with `library()`.

::: {.qnext}
**Next chapter:** Chapter 0.3 shows how to move from single commands to whole data files and projects.

[Go to Chapter 0.3 →](00c-more-r.html)
:::
