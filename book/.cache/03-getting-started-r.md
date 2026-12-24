

If you've never written a line of code, this chapter is for you. We'll go slowly, and every step shows exactly what R prints back. By the end you'll be able to use R as a calculator, store information, use functions, and read the error messages that every programmer (yes, every single one) sees all day long.

Why R? It's free, it's what many researchers in psychology, education and public health use, and once you've typed an analysis as code, you (or anyone else) can rerun it exactly, months later. Clicking through menus in a program leaves no record; a script is a recipe anyone can follow.

## Installing R and RStudio

You need two free programs:

1. **R** is the engine that does the calculations. Download it from the official site, CRAN (cran.r-project.org), and install it like any other program.
2. **RStudio** is a friendly window for working with R. Download the free "RStudio Desktop" from Posit's website.

::: {.box .analogy}
R is the car's **engine**; RStudio is the **dashboard**, steering wheel and cup holders. You could drive with just the engine, but you wouldn't enjoy it. Install both, then only ever open RStudio. It starts R for you.
:::

Can't install software (a school laptop, a tablet)? **Posit Cloud** runs RStudio in a web browser for free, and the "Code it yourself" challenges at the end of every chapter in this book run R right on the page.

### A tour of RStudio

When you open RStudio, you'll see four panes:

::: {.box .analogy}
Think of a kitchen. The **script** pane is your recipe card: the steps written down so you can follow them again. The **console** is the stove, where things actually get cooked. The **environment** pane is the fridge, showing what you've stored. The **files/plots** pane is the serving counter, where finished dishes appear.

**Remember:** write in the recipe (script), cook at the stove (console), check the fridge (environment).
:::



![The four RStudio panes. You write scripts top left, R runs them bottom left, your stored objects appear top right, and plots and help appear bottom right.](figures/ch03-panes-1.png)



::: {.box .worked}
**Problem.** You type `sleep <- 7.5` and then `sleep * 2`. Which RStudio pane shows each thing that happens?

1. You type the commands in the **Console** (bottom left), or in a script (top left) and run them.
2. After `sleep <- 7.5`, the **Environment** pane (top right) lists `sleep` with value 7.5.
3. `sleep * 2` prints `[1] 15` in the **Console**.
4. If you later draw a plot, it appears in the **Plots** tab (bottom right).

**Answer:** Commands and results in the Console, stored objects in Environment, pictures in Plots.
:::

## Typing commands at the console

The **console** is where you talk to R. You type a command after the `>` prompt, press Enter, and R answers. Let's start with arithmetic:

::: {.box .analogy}
The console works like texting a very literal friend. You send exactly one message (press Enter), and they reply right away. They do **exactly** what you typed: no guessing what you meant, no fixing typos.

**Remember:** type, press Enter, read the reply.
:::



```{.r}
10 + 20
```



```{.output}
[1] 30
```



::: {.box .code}
Type `10 + 20` after the `>` prompt and press Enter. R prints `[1] 30`. The `[1]` just means "this is the first value of the answer"; you can ignore it for now.
:::


The `[1]` just means "this is the first value of the answer." You can ignore it for now. Here are R's arithmetic operators:

| Operation | Symbol | Example | Result |
|---|---|---|---|
| Add | `+` | `5 + 2` | 7 |
| Subtract | `-` | `5 - 2` | 3 |
| Multiply | `*` | `5 * 2` | 10 |
| Divide | `/` | `5 / 2` | 2.5 |
| Power | `^` | `5 ^ 2` | 25 |



```{.r}
5 * 2
```



```{.output}
[1] 10
```



```{.r}
5 ^ 2
```



```{.output}
[1] 25
```



R follows the order of operations you learned in school (powers, then multiply and divide, then add and subtract). Use parentheses to be clear:



```{.r}
1 + 2 * 4
```



```{.output}
[1] 9
```



```{.r}
(1 + 2) * 4
```



```{.output}
[1] 12
```



::: {.box .code}
Here's what each part does:

- Line 1: R multiplies first (2 × 4 = 8), then adds 1, giving 9.
- Line 2: brackets go first (1 + 2 = 3), then × 4, giving 12.
:::


::: {.box .worked}
**Problem.** A student slept 6, 7.5 and 8 hours on three nights. Use R as a calculator to find the total and the average.

1. Total: add the three numbers.
2. Average: divide the total by 3. Use brackets so R adds **before** dividing.



```{.r}
6 + 7.5 + 8
```



```{.output}
[1] 21.5
```



```{.r}
(6 + 7.5 + 8) / 3
```



```{.output}
[1] 7.166667
```



**The code:**

- Line 1 adds the three values (21.5).
- Line 2 puts the sum in brackets so R adds **before** dividing by 3. Without the brackets, R would divide only the 8 by 3.


**Answer:** 21.5 hours in total, about 7.17 hours a night. Without brackets, `6 + 7.5 + 8 / 3` gives 16.17, because R divides first.
:::

### Your first error

Let's make a mistake on purpose, because you'll make lots and that's fine:

::: {.box .analogy}
An error message is like a GPS saying "route not found." It's not a judgment of you; it's telling you it can't follow the directions as written. Read the message, fix the address, and try again.

**Remember:** an error is a request to fix the directions, not a sign you're bad at this.
:::



```{.r}
10 = 20
```



```{.output .err}
Error in 10 = 20: invalid (do_set) left-hand side to assignment
```



::: {.box .code}
R reads `=` as "store this," not "is equal to," and you can't store anything inside the number 10. So it stops with an error. To *ask* whether two values are equal, use a double equals sign: `10 == 20` gives `FALSE`.
:::


R is saying "you tried to assign something to the number 10, and that makes no sense." Errors aren't R being angry with you. They're R being specific about what confused it. Read the message, fix the line, run it again.

::: {.box .fun}
Professional programmers see error messages constantly. If you go a whole day without one, you probably weren't coding.
:::

::: {.box .worked}
**Problem.** You type `10 +` and press Enter. R shows a `+` prompt instead of an answer. Then you type `10 x 2` and get an error. What happened in each case?

1. `10 +` is unfinished, so R waits for the rest: the `+` prompt means "keep going." Type `5` to finish, or press Esc to cancel.
2. `10 x 2` fails because R doesn't use `x` for multiplication. It uses `*`.



```{.r}
10 * 2
```



```{.output}
[1] 20
```



**Answer:** A `+` prompt means an unfinished command; "unexpected symbol" usually means a typo. Fix the typo and run it again.
:::

## Storing a number as a variable

Typing the same number again and again gets old. Instead, give it a name. In R you store a value with the **assignment arrow** `<-` (a "less than" sign followed by a dash):

::: {.box .analogy}
Think of a labeled jar. `sales <- 350` puts 350 into a jar and sticks the label `sales` on it. Later, whenever you write `sales`, R reaches for that jar and uses what's inside. Storing something new in the same jar replaces what was there.

**Remember:** `<-` means "put this into the jar with this label."
:::



```{.r}
sales <- 350
```



::: {.box .code}
Read `<-` as "gets": `sales` gets 350. The arrow points from the value into the name. Nothing prints, because storing a value isn't asking to see it.
:::


Nothing printed, because you only stored it. Now R remembers that `sales` means 350 (look in the Environment pane: it's there). Type the name to see it, or use it in a calculation:



```{.r}
sales
```



```{.output}
[1] 350
```



```{.r}
sales * 7
```



```{.output}
[1] 2450
```



::: {.box .code}
Here's what each part does:

- Typing a name on its own (`sales`) prints what's stored in it.
- `sales * 7` uses the stored value in a calculation: 350 × 7.
:::


::: {.box .plain}
Read `sales <- 350` as "**sales gets 350**." The arrow points from the value into the name. You'll also see `=` used for this, and it works, but `<-` is the R tradition and avoids confusion with `==` (which means "is equal to?").
:::

You can change a variable by assigning again:



```{.r}
sales <- sales + 50
sales
```



```{.output}
[1] 400
```



::: {.box .code}
R works out the right side first (350 + 50 = 400), then stores the result back in `sales`, replacing the old 350.
:::


::: {.box .worked}
**Problem.** A class has 28 students; 7 visited the counselor this month. Store both numbers and compute the percentage.



```{.r}
class_size <- 28
visited <- 7
pct <- visited / class_size * 100
pct
```



```{.output}
[1] 25
```



**The code:**

- The first two lines store the numbers under clear names.
- Line 3 divides, multiplies by 100 and stores the answer as `pct`.
- Line 4 prints it.


1. `<-` stores a value under a name.
2. `pct` reuses the stored values, so if `visited` changes to 9 you only update one line.

**Answer:** 25% of the class visited the counselor.
:::

### Naming rules

- Names can use letters, numbers, dots and underscores: `test_score`, `score2`, `mean.sleep`.
- They can't start with a number (`2nd_score` fails) or contain spaces.
- **R is case sensitive.** `Sales` and `sales` are different objects. This causes many beginner errors:

::: {.box .analogy}
R's names are like passwords: `Sales`, `sales` and `SALES` are three different things to R, even though they look the same to you.

**Remember:** R is case-sensitive; spell names exactly the same way every time.
:::



```{.r}
Sales
```



```{.output .err}
Error in eval(expr, envir, enclos): object 'Sales' not found
```



::: {.box .code}
We stored `sales` with a small s, so R has never heard of `Sales` with a capital S. "object not found" almost always means a typo or a different capital letter.
:::


- Pick names that describe what's inside: `sleep_hours` beats `x`. Future you will be grateful.

<details class="check"><summary>What does R print after running these two lines? <code>apples &lt;- 12</code> then <code>apples / 4</code></summary>

`[1] 3`. The first line stores 12 under the name `apples` and prints nothing; the second divides it by 4.

</details>

::: {.box .worked}
**Problem.** Which names work in R? (a) `test score`; (b) `2nd_quiz`; (c) `quiz_2`; (d) `Quiz2` and `quiz2`.

1. (a) Spaces aren't allowed → use `test_score`.
2. (b) Names can't start with a number → use `quiz_2nd`.
3. (c) Works: letters, numbers and underscores, starting with a letter.
4. (d) Both work, but they are **different** objects, because R is case-sensitive.

**Answer:** Only (c) and (d) work, and the two names in (d) are separate objects.
:::

## Using functions

A **function** is a ready-made command that does a job. You call it by name, followed by parentheses holding its inputs, called **arguments**. For example, `sqrt()` finds a square root:

::: {.box .analogy}
A function is like a kitchen appliance. A blender takes ingredients in (the **arguments**, inside the brackets), does one job and hands you something back. `sqrt(225)` puts 225 into the square-root machine and gets 15 back.

**Remember:** function name, brackets, ingredients inside: `machine(ingredients)`.
:::



```{.r}
sqrt(225)
```



```{.output}
[1] 15
```



```{.r}
abs(-13)      # absolute value: drop the minus sign
```



```{.output}
[1] 13
```



::: {.box .code}
Here's what each part does:

- `sqrt(225)` finds the square root: 15.
- `abs(-13)` gives the absolute value (the number without its minus sign): 13.
- The value inside the brackets is the function's **argument**: the input it works on.
:::


Anything after a `#` is a **comment**. R ignores it, so comments are notes for humans.

Some functions take several arguments. `round()` takes a number and how many decimal places to keep:



```{.r}
round(3.14159, 2)
```



```{.output}
[1] 3.14
```



Arguments have names, and you can type them out. This is clearer, especially when you come back to your code later:



```{.r}
round(x = 3.14159, digits = 2)
```



```{.output}
[1] 3.14
```



If you leave out an argument that has a **default**, R uses the default. `round()`'s default is `digits = 0`:



```{.r}
round(3.14159)
```



```{.output}
[1] 3
```



::: {.box .worked}
**Problem.** Round 7.1666 to one decimal, then find the square root of 49.



```{.r}
round(7.1666, digits = 1)
```



```{.output}
[1] 7.2
```



```{.r}
sqrt(49)
```



```{.output}
[1] 7
```



1. A function has a name followed by brackets: `round(...)`.
2. Inside go the **arguments**: the number, and `digits = 1` to say how many decimals.

**Answer:** 7.2 and 7.
:::

### Getting help

Every function has a help page. Type a question mark before its name:



```{.r}
?round
```



The help page lists the arguments, their defaults, and examples at the bottom. The examples are usually the fastest way to understand a function: copy one and run it.

::: {.box .worked}
**Problem.** You want `round()` to keep 2 decimals, but you forget the argument's name. How do you find it?

1. Type `?round` (or `help(round)`) in the Console.
2. The Help pane shows **Usage**: `round(x, digits = 0)`. The argument is called `digits`, and its default is 0.
3. Use it: `round(3.14159, digits = 2)` gives 3.14.

**Answer:** `?function_name` opens the help page; the **Usage** and **Arguments** sections tell you what you can change.
:::

### Functions inside functions

You can put one function inside another. R works from the inside out:

::: {.box .analogy}
Think of Russian nesting dolls, or a recipe that says "blend, then pour into a mold." R opens the innermost doll first: in `round(sqrt(10), 2)`, it finds the square root, then rounds that result.

**Remember:** read nested code from the inside out.
:::



```{.r}
round(sqrt(10), 2)
```



```{.output}
[1] 3.16
```



::: {.box .code}
Inside out: first `sqrt(10)` gives 3.162278…, then `round(…, 2)` rounds that to 2 decimals: 3.16.
:::


First `sqrt(10)` gives 3.162278, then `round(..., 2)` gives 3.16.

::: {.box .worked}
**Problem.** Compute the square root of 50 rounded to 2 decimals in one line, then in two steps.



```{.r}
round(sqrt(50), 2)
```



```{.output}
[1] 7.07
```



```{.r}
r <- sqrt(50)
round(r, 2)
```



```{.output}
[1] 7.07
```



1. R works from the **inside out**: `sqrt(50)` = 7.0711, then `round(…, 2)` = 7.07.
2. The two-step version is easier to read when lines get long.

**Answer:** 7.07 either way.
:::

## Letting RStudio help you

RStudio has three features that save a lot of typing and mistakes:

- **Tab completion.** Type the first few letters of a function or variable and press Tab; RStudio offers to finish it. This also prevents typos.
- **History.** Press the up arrow in the console to bring back your previous commands.
- **Auto-closing.** Type `(` and RStudio adds the matching `)`, so you don't forget it.

::: {.box .worked}
**Problem.** You've stored `sleep_hours_monday` and want to type it again without typos. How can RStudio help?

1. Type the first few letters, `sleep_h`, then press **Tab**.
2. RStudio offers a list of matching names; pick one with the arrow keys and Enter.
3. The same works for function names: type `roun` + Tab to get `round()` and see its arguments.

**Answer:** Tab completion saves typing and prevents spelling mistakes.
:::

## Storing many numbers as a vector

Real data is more than one number. A **vector** is a list of values of the same type, made with `c()` ("combine"):

::: {.box .analogy}
A vector is an egg carton: one container holding several items of the same kind, each in its own numbered slot. `c()` is how you fill the carton.

**Remember:** `c()` packs values into one carton, all the same kind.
:::



```{.r}
quiz <- c(18, 15, 20, 12, 17)
quiz
```



```{.output}
[1] 18 15 20 12 17
```



::: {.box .code}
`c()` combines the five scores into one vector and `<-` stores it as `quiz`. Typing `quiz` prints all five.
:::


Most functions work on the whole vector at once:



```{.r}
length(quiz)   # how many values
```



```{.output}
[1] 5
```



```{.r}
sum(quiz)
```



```{.output}
[1] 82
```



```{.r}
mean(quiz)
```



```{.output}
[1] 16.4
```



```{.r}
max(quiz)
```



```{.output}
[1] 20
```



::: {.box .code}
Here's what each part does:

- `length()` counts the values (5).
- `sum()` adds them, `mean()` averages them and `max()` finds the largest.
- Each function runs on the whole vector at once.
:::


::: {.box .worked}
**Problem.** Five students' quiz scores are 8, 6, 9, 7 and 10. Store them together and find how many there are, their total and their average.



```{.r}
quiz5 <- c(8, 6, 9, 7, 10)
length(quiz5)
```



```{.output}
[1] 5
```



```{.r}
sum(quiz5)
```



```{.output}
[1] 40
```



```{.r}
mean(quiz5)
```



```{.output}
[1] 8
```



**Answer:** 5 scores, total 40, average 8. `c()` "combines" values into one vector.
:::

### Getting values out with square brackets

Each value has a position: 1st, 2nd, 3rd and so on. Square brackets `[ ]` pull out values by position. This is called **indexing**.

::: {.box .analogy}
Think of numbered lockers in a hallway. `quiz[2]` says "open locker 2." `quiz[2:4]` opens lockers 2 through 4. A minus sign, `quiz[-1]`, says "open every locker **except** number 1."

**Remember:** square brackets pick by position, like locker numbers.
:::



![A vector is a row of boxes, each with a position number. quiz[2] means 'the value in box 2'.](figures/ch03-vecpos-1.png)





```{.r}
quiz[2]           # the 2nd value
```



```{.output}
[1] 15
```



```{.r}
quiz[c(1, 3)]     # the 1st and 3rd values
```



```{.output}
[1] 18 20
```



```{.r}
quiz[2:4]         # positions 2 through 4
```



```{.output}
[1] 15 20 12
```



```{.r}
quiz[-1]          # everything EXCEPT the 1st
```



```{.output}
[1] 15 20 12 17
```



::: {.box .code}
Square brackets pick values by position:

- `quiz[2]` is the 2nd value.
- `quiz[c(1, 3)]` is the 1st and 3rd.
- `quiz[2:4]` is the 2nd through 4th (`2:4` means 2, 3, 4).
- `quiz[-1]`: a minus means "all except," so this is everything but the 1st.
:::


`2:4` is a shortcut for the sequence 2, 3, 4. For other sequences, use `seq()` and `rep()`:



```{.r}
seq(0, 100, by = 25)
```



```{.output}
[1]   0  25  50  75 100
```



```{.r}
rep("absent", 3)
```



```{.output}
[1] "absent" "absent" "absent"
```



::: {.box .code}
Here's what each part does:

- `seq(0, 100, by = 25)` counts from 0 to 100 in steps of 25: 0, 25, 50, 75, 100.
- `rep("absent", 3)` repeats "absent" three times.
:::


::: {.box .worked}
**Problem.** Using `quiz <- c(8, 6, 9, 7, 10)`, get (a) the third score, (b) the first two scores, (c) everything except the second score.



```{.r}
quiz5 <- c(8, 6, 9, 7, 10)
quiz5[3]
```



```{.output}
[1] 9
```



```{.r}
quiz5[1:2]
```



```{.output}
[1] 8 6
```



```{.r}
quiz5[-2]
```



```{.output}
[1]  8  9  7 10
```



**Answer:** (a) 9; (b) 8 and 6; (c) 8, 9, 7, 10. A minus sign drops a position.
:::

### Doing math on a whole vector

Arithmetic on a vector happens to **every** value at once. Suppose the quiz was out of 20 and you want percentages:

::: {.box .analogy}
Think of a school bus. Tell the bus to turn left and every passenger turns left with it; you don't have to tell each person separately. Doing math on a vector works the same way: `quiz / 20 * 100` converts every score at once.

**Remember:** one instruction, every value.
:::



```{.r}
quiz / 20 * 100
```



```{.output}
[1]  90  75 100  60  85
```



::: {.box .code}
R divides **each** score by 20 and multiplies by 100, so you get five percentages back.
:::


No loop, no repeating yourself. This is one of R's superpowers.

::: {.box .worked}
**Problem.** The quiz was out of 10. Turn `quiz <- c(8, 6, 9, 7, 10)` into percentages, then add a 1-point bonus to everyone.



```{.r}
quiz5 <- c(8, 6, 9, 7, 10)
quiz5 / 10 * 100
```



```{.output}
[1]  80  60  90  70 100
```



```{.r}
quiz5 + 1
```



```{.output}
[1]  9  7 10  8 11
```



**Answer:** 80, 60, 90, 70, 100 percent; with the bonus, 9, 7, 10, 8, 11. R applies the math to every value at once.
:::

## Storing text

Text values are called **character** values (or "strings"). Put them in quotes:

::: {.box .analogy}
Quotes are like a name tag. `"sales"` in quotes is just the word itself, while `sales` without quotes tells R to go find the jar with that label.

**Remember:** quotes mean "this exact text"; no quotes means "look up this name."
:::



```{.r}
greeting <- "Hello"
names <- c("Ana", "Ben", "Cris")
names[3]
```



```{.output}
[1] "Cris"
```



```{.r}
nchar(names)            # number of letters in each
```



```{.output}
[1] 3 3 4
```



```{.r}
toupper(names)          # capitals
```



```{.output}
[1] "ANA"  "BEN"  "CRIS"
```



```{.r}
paste("Hi", names)      # glue text together
```



```{.output}
[1] "Hi Ana"  "Hi Ben"  "Hi Cris"
```



::: {.box .code}
Here's what each part does:

- Text goes in quotes. `names[3]` is the 3rd name.
- `nchar()` counts the letters in each name.
- `toupper()` makes them capitals.
- `paste("Hi", names)` glues "Hi" to each name with a space in between.
:::


::: {.box .mistake}
Forget the quotes and R thinks you mean a variable name: `greeting <- Hello` gives "object 'Hello' not found". Text always needs quotes; variable names never do.
:::

::: {.box .worked}
**Problem.** Store three home languages, count them, and check how many characters each name has.



```{.r}
lang <- c("English", "Spanish", "Vietnamese")
length(lang)
```



```{.output}
[1] 3
```



```{.r}
nchar(lang)
```



```{.output}
[1]  7  7 10
```



**Answer:** 3 languages, with 7, 7 and 10 characters. Text always goes inside quotes.
:::

## TRUE or FALSE

A **logical** value is either `TRUE` or `FALSE`. You get them by asking R questions with comparison operators:

::: {.box .analogy}
Think of a bouncer at a door checking IDs. For each person, the answer is simply yes or no: `TRUE` or `FALSE`. `quiz >= 17` asks the bouncer to check every score.

**Remember:** a comparison asks a yes/no question of every value.
:::

| Question | Symbol | Example | Answer |
|---|---|---|---|
| Equal to? | `==` | `2 + 2 == 4` | TRUE |
| Not equal to? | `!=` | `3 != 3` | FALSE |
| Less than? | `<` | `5 < 2` | FALSE |
| Greater than or equal? | `>=` | `5 >= 5` | TRUE |
| Both true? (and) | `&` | `TRUE & FALSE` | FALSE |
| Either true? (or) | `|` | `TRUE | FALSE` | TRUE |
| Not | `!` | `!TRUE` | FALSE |

Ask a question about a whole vector and you get an answer for each value:



```{.r}
quiz >= 17
```



```{.output}
[1]  TRUE FALSE  TRUE FALSE  TRUE
```



::: {.box .code}
R asks "is it 17 or more?" for each score and answers TRUE or FALSE for each one.
:::


Here's a trick you'll use constantly: R treats `TRUE` as 1 and `FALSE` as 0. So `sum()` counts the TRUEs and `mean()` gives the proportion:



```{.r}
sum(quiz >= 17)     # how many students scored 17 or more
```



```{.output}
[1] 3
```



```{.r}
mean(quiz >= 17)    # what proportion did
```



```{.output}
[1] 0.6
```



::: {.box .code}
Here's what each part does:

- `quiz >= 17` gives TRUE/FALSE for each score.
- `sum()` counts the TRUEs (TRUE = 1, FALSE = 0): how many scored 17 or more.
- `mean()` of TRUE/FALSE values is the proportion of TRUEs.
:::


::: {.box .worked}
**Problem.** Which quiz scores in `c(8, 6, 9, 7, 10)` are at least 8? How many?



```{.r}
quiz5 <- c(8, 6, 9, 7, 10)
quiz5 >= 8
```



```{.output}
[1]  TRUE FALSE  TRUE FALSE  TRUE
```



```{.r}
sum(quiz5 >= 8)
```



```{.output}
[1] 3
```



```{.r}
mean(quiz5 >= 8)
```



```{.output}
[1] 0.6
```



1. The comparison gives a TRUE/FALSE for each score.
2. R counts TRUE as 1 and FALSE as 0, so `sum()` counts the TRUEs and `mean()` gives the share.

**Answer:** 3 scores (60%) are at least 8.
:::

### Picking values with a rule

Put a TRUE/FALSE question inside the square brackets and R keeps only the values where the answer is TRUE:

::: {.box .analogy}
It's a coffee filter: pour all the values through, and only the ones that pass the rule come out. `quiz[quiz >= 17]` keeps the scores where the answer is `TRUE`.

**Remember:** a rule inside square brackets is a filter.
:::



```{.r}
quiz[quiz >= 17]                 # the high scores
```



```{.output}
[1] 18 20 17
```



```{.r}
names[c(TRUE, FALSE, TRUE)]      # keep the 1st and 3rd names
```



```{.output}
[1] "Ana"  "Cris"
```



::: {.box .code}
Here's what each part does:

- `quiz[quiz >= 17]`: the TRUE/FALSE question goes inside the brackets, and R keeps only the scores where the answer is TRUE.
- `names[c(TRUE, FALSE, TRUE)]` does the same with a hand-typed TRUE/FALSE list: keep, skip, keep.
:::


<details class="check"><summary>With <code>temps &lt;- c(61, 75, 82, 58, 90)</code>, what do <code>sum(temps &gt; 70)</code> and <code>temps[temps &gt; 70]</code> give?</summary>

`sum(temps > 70)` is **3** (75, 82 and 90 are above 70). `temps[temps > 70]` gives the values themselves: **75 82 90**.

</details>

::: {.box .worked}
**Problem.** Keep only the passing scores (7 or more) from `c(8, 6, 9, 7, 10)` and average them.



```{.r}
quiz5 <- c(8, 6, 9, 7, 10)
passing <- quiz5[quiz5 >= 7]
passing
```



```{.output}
[1]  8  9  7 10
```



```{.r}
mean(passing)
```



```{.output}
[1] 8.5
```



**Answer:** The passing scores are 8, 9, 7, 10, averaging 8.5. Putting a TRUE/FALSE rule in square brackets keeps only the TRUE positions.
:::

## Missing values

Real data has holes. R marks a missing value as `NA` ("not available"). Most calculations return `NA` if anything is missing, because the true answer is unknown:

::: {.box .analogy}
`NA` is an empty seat in a classroom attendance sheet. If you ask "what's the class's average height?" and one seat is empty, the honest answer is "I don't know." `na.rm = TRUE` is you saying "average the people who are here."

**Remember:** one unknown makes the answer unknown, unless you say `na.rm = TRUE`.
:::



```{.r}
hours <- c(7, 8, NA, 6)
mean(hours)
```



```{.output}
[1] NA
```



```{.r}
mean(hours, na.rm = TRUE)     # na.rm = "NA remove"
```



```{.output}
[1] 7
```



```{.r}
is.na(hours)                  # which ones are missing?
```



```{.output}
[1] FALSE FALSE  TRUE FALSE
```



```{.r}
sum(is.na(hours))             # how many are missing?
```



```{.output}
[1] 1
```



::: {.box .code}
Here's what each part does:

- `NA` marks the missing value.
- `mean(hours)` gives `NA`, because R can't average a number it doesn't know.
- `na.rm = TRUE` means "remove the NAs first," so R averages 7, 8 and 6.
- `is.na(hours)` answers TRUE where a value is missing, and `sum(is.na(hours))` counts the missing values.
:::


::: {.box .worked}
**Problem.** One student was absent: `quiz <- c(8, NA, 9, 7, 10)`. Find the average of the students who took it, and count the missing.



```{.r}
quiz5 <- c(8, NA, 9, 7, 10)
mean(quiz5)
```



```{.output}
[1] NA
```



```{.r}
mean(quiz5, na.rm = TRUE)
```



```{.output}
[1] 8.5
```



```{.r}
sum(is.na(quiz5))
```



```{.output}
[1] 1
```



**Answer:** A plain `mean()` gives `NA`, because one value is unknown. With `na.rm = TRUE` it's $(8 + 9 + 7 + 10)/4 = 8.5$, and 1 value is missing.
:::

## Errors, warnings and getting help

There are three kinds of messages, and they mean different things:

::: {.box .analogy}
Think of a car dashboard. An **error** is the engine refusing to start: nothing happened. A **warning** is the check-engine light: the car runs, but you should look under the hood. A **message** is the radio: just information.

**Remember:** error = stopped, warning = check it, message = FYI.
:::

- An **error** means R stopped. Nothing after the error ran. You must fix it.
- A **warning** means R finished but something looks suspicious. Read it; sometimes it matters.
- A **message** is just information, like a package saying hello.



```{.r}
as.numeric(c("7", "eight", "9"))
```



```{.output .warn}
Warning: NAs introduced by coercion
```



```{.output}
[1]  7 NA  9
```



::: {.box .code}
`as.numeric()` turns text into numbers. "7" and "9" convert fine, but "eight" is a word, so it becomes `NA` and R gives a **warning**. A warning means "I did it, but check this"; an error means "I stopped."
:::


That's a warning: R turned "eight" into `NA` because it couldn't read it as a number. Your code ran, but you lost a value. Warnings like this are worth taking seriously.

### Reading an error message

Read the **last line** first. Most beginner errors fall into a handful of types:

| Error message says | Usually means | Fix |
|---|---|---|
| `object 'x' not found` | A typo, wrong capitalization, or you never created `x` | Check spelling; run the line that creates it |
| `could not find function "x"` | Typo in a function name, or its package isn't loaded | Check spelling; run `library(package)` |
| `unexpected symbol` / `unexpected ')'` | A missing comma, quote or parenthesis | Count your brackets and quotes |
| `non-numeric argument to binary operator` | Doing math on text | Check the column type with `class()` |
| A `+` prompt that won't go away | R is waiting for you to close a bracket or quote | Finish the line, or press Esc |



```{.r}
mean(c(1, 2, 3)
```



```{.output .err}
Error: <text>:2:0: unexpected end of input
1: mean(c(1, 2, 3)
   ^
```



::: {.box .code}
This line is missing its last `)`, so R waits for the rest of the command and shows a `+` prompt instead of an answer. Type the `)`, or press Esc to start over.
:::




```{.r}
mena(quiz)
```



```{.output .err}
Error in mena(quiz): could not find function "mena"
```



::: {.box .code}
`mena` is a typo for `mean`. "could not find function" means R doesn't know a function by that name: check the spelling, or check that you ran `library()` for its package.
:::


::: {.box .plain}
When stuck: (1) read the last line of the error, (2) check spelling and capitalization, (3) check every bracket and quote is closed, (4) copy the error message into a search engine. Someone has almost certainly had the same problem.
:::

::: {.box .worked}
**Problem.** You run `Mean(quiz)` and get: `Error in Mean(quiz) : could not find function "Mean"`. Fix it.

1. Read the **last** part of the message: R can't find a function called `Mean`.
2. R is case-sensitive: the function is `mean`, lowercase.
3. Run `mean(quiz)`.

**Answer:** It was a capital-letter typo. "Could not find function" means a misspelled name or a package that isn't loaded.
:::

## Packages: add-ons for R

R comes with lots of functions, and thousands more live in free add-ons called **packages**. You install a package **once** per computer, then load it **every** session:



```{.r}
install.packages("psych")   # once: downloads it to your computer
library(psych)              # every session: turns it on
```



::: {.box .analogy}
Installing a package is like buying a book and putting it on your shelf. Loading it with `library()` is taking it off the shelf to read. You only buy it once, but you have to take it off the shelf each time you want to use it.
:::

Packages this book uses include `ggplot2` (graphs), `dplyr` (data wrangling), `psych` (summaries and reliability) and `lme4` (multilevel models). If you see `could not find function`, the fix is usually a `library()` line you forgot.

You can also use one function from a package without loading the whole thing, using `package::function`:



```{.r}
psych::describe(quiz)
```



```{.output}
   vars n mean   sd median trimmed  mad min max range
X1    1 5 16.4 3.05     17    16.4 2.97  12  20     8
    skew kurtosis   se
X1 -0.26    -1.72 1.36
```



::: {.box .code}
`psych::describe()` uses the `describe()` function from the psych package without switching the whole package on. It prints a row of summary numbers: n, mean, SD, median, min, max and more.
:::


::: {.box .worked}
**Problem.** You want `describe()` from the `psych` package. What do you run, and how often?

1. **Install** once per computer: `install.packages("psych")` (with quotes).
2. **Load** once per session: `library(psych)` (no quotes needed).
3. Then use it: `describe(c(8, 6, 9, 7, 10))`.
4. Or skip loading with `psych::describe(...)`.

**Answer:** Install once, load every session. Installing is buying the book; loading is taking it off the shelf.
:::

## Quitting R

When you close RStudio it may ask "Save workspace image?" Click **Don't Save**. Saving the workspace means R restores old objects the next time you open it, which can quietly mix up today's work with last week's. It's better to keep everything in a script (Chapter 4) and rerun it from a clean start. You can make "never save" the default in RStudio's settings (Tools → Global Options → General).

::: {.box .analogy}
Saving the workspace is like leaving yesterday's dirty dishes on the counter overnight: tomorrow you start cooking in a mess and might use the wrong bowl. Not saving it means starting with a clean kitchen and your recipe card (the script).

**Remember:** keep the recipe (script), not the dirty dishes (workspace).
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
