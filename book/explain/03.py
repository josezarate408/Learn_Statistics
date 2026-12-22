E = [
("10 + 20", [
 "Type `10 + 20` after the `>` prompt and press Enter. R prints `[1] 30`. The `[1]` just means \"this is the first value of the answer\"; you can ignore it for now.",
]),
("1 + 2 * 4", [
 "- Line 1: R multiplies first (2 × 4 = 8), then adds 1, giving 9.",
 "- Line 2: brackets go first (1 + 2 = 3), then × 4, giving 12.",
]),
("(6 + 7.5 + 8) / 3", [
 "- Line 1 adds the three values (21.5).",
 "- Line 2 puts the sum in brackets so R adds **before** dividing by 3. Without the brackets, R would divide only the 8 by 3.",
]),
("10 = 20", [
 "R reads `=` as \"store this,\" not \"is equal to,\" and you can't store anything inside the number 10. So it stops with an error. To *ask* whether two values are equal, use a double equals sign: `10 == 20` gives `FALSE`.",
]),
("sales <- 350", [
 "Read `<-` as \"gets\": `sales` gets 350. The arrow points from the value into the name. Nothing prints, because storing a value isn't asking to see it.",
]),
("sales * 7", [
 "- Typing a name on its own (`sales`) prints what's stored in it.",
 "- `sales * 7` uses the stored value in a calculation: 350 × 7.",
]),
("sales <- sales + 50", [
 "R works out the right side first (350 + 50 = 400), then stores the result back in `sales`, replacing the old 350.",
]),
("pct <- visited / class_size * 100", [
 "- The first two lines store the numbers under clear names.",
 "- Line 3 divides, multiplies by 100 and stores the answer as `pct`.",
 "- Line 4 prints it.",
]),
("=Sales", [
 "We stored `sales` with a small s, so R has never heard of `Sales` with a capital S. \"object not found\" almost always means a typo or a different capital letter.",
]),
("abs(-13)", [
 "- `sqrt(225)` finds the square root: 15.",
 "- `abs(-13)` gives the absolute value (the number without its minus sign): 13.",
 "- The value inside the brackets is the function's **argument**: the input it works on.",
]),
("round(sqrt(10), 2)", [
 "Inside out: first `sqrt(10)` gives 3.162278…, then `round(…, 2)` rounds that to 2 decimals: 3.16.",
]),
("quiz <- c(18, 15, 20, 12, 17)", [
 "`c()` combines the five scores into one vector and `<-` stores it as `quiz`. Typing `quiz` prints all five.",
]),
("length(quiz)   # how many values", [
 "- `length()` counts the values (5).",
 "- `sum()` adds them, `mean()` averages them and `max()` finds the largest.",
 "- Each function runs on the whole vector at once.",
]),
("quiz[2]           # the 2nd value", [
 "Square brackets pick values by position:",
 "",
 "- `quiz[2]` is the 2nd value.",
 "- `quiz[c(1, 3)]` is the 1st and 3rd.",
 "- `quiz[2:4]` is the 2nd through 4th (`2:4` means 2, 3, 4).",
 "- `quiz[-1]`: a minus means \"all except,\" so this is everything but the 1st.",
]),
("seq(0, 100, by = 25)", [
 "- `seq(0, 100, by = 25)` counts from 0 to 100 in steps of 25: 0, 25, 50, 75, 100.",
 "- `rep(\"absent\", 3)` repeats \"absent\" three times.",
]),
("quiz / 20 * 100", [
 "R divides **each** score by 20 and multiplies by 100, so you get five percentages back.",
]),
("paste(\"Hi\", names)", [
 "- Text goes in quotes. `names[3]` is the 3rd name.",
 "- `nchar()` counts the letters in each name.",
 "- `toupper()` makes them capitals.",
 "- `paste(\"Hi\", names)` glues \"Hi\" to each name with a space in between.",
]),
("=quiz >= 17", [
 "R asks \"is it 17 or more?\" for each score and answers TRUE or FALSE for each one.",
]),
("sum(quiz >= 17)", [
 "- `quiz >= 17` gives TRUE/FALSE for each score.",
 "- `sum()` counts the TRUEs (TRUE = 1, FALSE = 0): how many scored 17 or more.",
 "- `mean()` of TRUE/FALSE values is the proportion of TRUEs.",
]),
("quiz[quiz >= 17]", [
 "- `quiz[quiz >= 17]`: the TRUE/FALSE question goes inside the brackets, and R keeps only the scores where the answer is TRUE.",
 "- `names[c(TRUE, FALSE, TRUE)]` does the same with a hand-typed TRUE/FALSE list: keep, skip, keep.",
]),
("hours <- c(7, 8, NA, 6)", [
 "- `NA` marks the missing value.",
 "- `mean(hours)` gives `NA`, because R can't average a number it doesn't know.",
 "- `na.rm = TRUE` means \"remove the NAs first,\" so R averages 7, 8 and 6.",
 "- `is.na(hours)` answers TRUE where a value is missing, and `sum(is.na(hours))` counts the missing values.",
]),
("as.numeric(c(\"7\", \"eight\", \"9\"))", [
 "`as.numeric()` turns text into numbers. \"7\" and \"9\" convert fine, but \"eight\" is a word, so it becomes `NA` and R gives a **warning**. A warning means \"I did it, but check this\"; an error means \"I stopped.\"",
]),
("mean(c(1, 2, 3)", [
 "This line is missing its last `)`, so R waits for the rest of the command and shows a `+` prompt instead of an answer. Type the `)`, or press Esc to start over.",
]),
("mena(quiz)", [
 "`mena` is a typo for `mean`. \"could not find function\" means R doesn't know a function by that name: check the spelling, or check that you ran `library()` for its package.",
]),
("psych::describe(quiz)", [
 "`psych::describe()` uses the `describe()` function from the psych package without switching the whole package on. It prints a row of summary numbers: n, mean, SD, median, min, max and more.",
]),
]
