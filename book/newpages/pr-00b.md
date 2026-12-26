## Page: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. In R, `<-` is used to \_\_\_\_\_.</summary><div>store (assign) a value in a variable, e.g. `x <- 5`</div></details>

<details class="check"><summary>b. `c(3, 5, 8)` makes a \_\_\_\_\_.</summary><div>vector (a list of values of the same type)</div></details>

<details class="check"><summary>c. R's code for a missing value is \_\_\_\_\_.</summary><div>`NA`</div></details>

<details class="check"><summary>d. To ignore missing values in `mean()`, add \_\_\_\_\_.</summary><div>`na.rm = TRUE`</div></details>

<details class="check"><summary>e. A package is installed once with \_\_\_\_\_ and loaded every session with \_\_\_\_\_.</summary><div>`install.packages("name")`; `library(name)`</div></details>

<details class="check"><summary>f. An error stops the code; a \_\_\_\_\_ runs the code but tells you something may be off.</summary><div>warning</div></details>

**2. A calculator.** Five students slept 7.5, 8, 6.5, 9 and 7 hours. Store them in a vector called `sleep`, then find their mean, the largest value, and how many slept at least 8 hours.

<details class="check"><summary>Answer</summary><div>

```{r pr00b2}
sleep <- c(7.5, 8, 6.5, 9, 7)
mean(sleep)          # the average
max(sleep)           # the largest value
sum(sleep >= 8)      # TRUE counts as 1, so this counts the students with 8 or more hours
```

</div></details>

**3. Missing values.** What does `mean(c(4, 6, NA))` return, and how do you fix it?

<details class="check"><summary>Answer</summary><div>It returns `NA`, because R won't guess the missing value. `mean(c(4, 6, NA), na.rm = TRUE)` gives 5.</div></details>

**4. Text and logic.** What do `"6" + 1` and `as.numeric("6") + 1` give?

<details class="check"><summary>Answer</summary><div>The first gives an error ("non-numeric argument"), because `"6"` in quotes is text. The second converts the text to a number first, giving 7.</div></details>
