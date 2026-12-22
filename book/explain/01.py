E = [
("size <- round(runif(500, 10, 600))", [
 "You don't need to type this yet (Chapter 3 starts the coding), but here's what it does.",
 "",
 "- `set.seed(1)` fixes R's random number generator, so you get the same \"random\" schools every time you run it.",
 "- `runif(500, 10, 600)` draws 500 random numbers between 10 and 600 (school sizes). `round()` makes them whole numbers.",
 "- `rnorm(n, 70, 12)` makes `n` random test scores from a bell curve with mean 70 and SD 12. `mean()` averages them.",
 "- `sapply(size, function(n) ...)` repeats that for each of the 500 school sizes, giving 500 school averages.",
 "- `data.frame(size, avg)` puts the two columns into one table called `schools`.",
 "- The `ggplot()` lines draw the graph: `aes(size, avg)` puts size on the x-axis and average on the y-axis, `geom_point()` draws a dot per school, `geom_hline()` adds a dashed line at 70, and `labs()` labels the axes. The `+` signs join the layers together.",
]),
("top10 <- schools[order(-schools$avg), ][1:10, ]", [
 "- `order(-schools$avg)` works out an order from highest to lowest average (the minus sign flips the usual low-to-high order).",
 "- `schools[order(...), ]` sorts the rows that way, and `[1:10, ]` keeps the first 10: the top 10 schools.",
 "- `mean(top10$size)` is the average size of those 10 schools; `mean(schools$size)` is the average size of all 500. Text after `#` is a note, which R ignores.",
]),
("grad <- data.frame(", [
 "- `data.frame()` builds a small table, one column per line.",
 "- `rep(c(\"Westfield\", \"Eastbrook\"), each = 2)` repeats each name twice: Westfield, Westfield, Eastbrook, Eastbrook.",
 "- `rep(c(\"Learning English\", \"Fluent in English\"), 2)` repeats the pair twice, so each school gets both groups.",
 "- `c(100, 900, 600, 400)` lists the numbers for each row in order.",
 "- `grad$rate <- ...` makes a new column: graduates ÷ students × 100, rounded to a whole percent.",
 "- Typing `grad` on its own prints the table.",
]),
("aggregate(cbind(graduated, students) ~ school", [
 "- `aggregate(... ~ school, data = grad, FUN = sum)` adds up rows **for each school**. Read `~` as \"split by.\"",
 "- `cbind(graduated, students)` means \"do it for both of these columns.\"",
 "- The result is each school's total graduates and total students, ignoring the groups. That's where the misleading overall rates come from.",
]),
("odds <- 4", [
 "- `odds <- 4` stores the number 4 under the name `odds`.",
 "- `odds / (1 + odds)` turns odds into a probability, exactly like the formula above.",
]),
("p <- 0.20; p / (1 - p)", [
 "- A semicolon `;` lets you put two commands on one line.",
 "- Line 1 stores the probability 0.20, then turns it into odds with p ÷ (1 − p).",
 "- Line 2 stores odds of 3 to 2 (3 / 2 = 1.5), then turns them into a probability with odds ÷ (1 + odds).",
]),
]
