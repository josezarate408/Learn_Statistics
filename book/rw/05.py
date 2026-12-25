R = {
1: """Five quiz scores: 4, 6, 7, 7, 9. Add them up and divide by how many: (4 + 6 + 7 + 7 + 9) ÷ 5 = **6.6**. That's the **mean**.

- **What this means:** if every student had scored the same, they'd each have 6.6.
- **Why it helps:** one number stands in for the whole group.""",
4: """Line the scores up and take the **middle** one: 4, 6, **7**, 7, 9. The **median** is 7. (With an even count, average the two middle ones.)

- **What this means:** half the students scored 7 or less, and half scored 7 or more.
- **Why it helps:** a few extreme scores can't pull it around.""",
5: ("Counselor visits show why that matters: most students had 0 or 1 visits, but a few had 15 or more.", None),
6: """- **What this means:** the few students with many visits drag the mean up, but the median stays with the typical student. Think of average income in a room when a billionaire walks in: the mean jumps, the median barely moves.
- **The rule:** skewed data or outliers → report the **median**. Roughly symmetric data → the mean is fine (the two will be close).""",
7: """Two classes can have the same mean but be spread out very differently. The simplest measure of spread is the **range**: biggest minus smallest.

- **The problem:** one unusual student can wreck it.""",
8: ("The **interquartile range (IQR)** fixes that by looking only at the **middle half** of students. A **box plot** draws it as the box:", None),
9: """- **What this means:** the box runs from the 25th to the 75th percentile, so half of all students sit inside it. The line in the box is the median; the whiskers reach the rest, and dots beyond them are possible outliers.
- **Why it helps:** one extreme student can't stretch the box. In R: `IQR(survey$sleep_hrs)`.""",
11: """Square each distance (so negatives don't cancel out) and average them, dividing by *n* − 1. That's the **variance**: `r f(var(quiz))`.

- **The problem:** it's in *squared* points, a unit nobody can picture.

So take the square root to get back to points. That's the **standard deviation**, SD = **`r f(sd(quiz))`** points.

- **What this means:** a typical score is about `r f(sd(quiz), 1)` points away from the mean.
- **Why it helps:** it's in the same units as the scores.""",
12: """In R: `sd(survey$sleep_hrs)` = **`r f(sd(sl))`** hours.

- **What this means:** a typical student sleeps about `r f(sd(sl), 1)` hours more or less than the average.
- **Why it helps:** for roughly bell-shaped data, about **two-thirds** of students fall within 1 SD of the mean and **95%** within 2 SDs. Two numbers (mean and SD) let you picture the whole group.""",
13: """**Skew** tells you which side has the long **tail**.

- **What this means:** counselor visits are **right-skewed**: most students are near 0, with a long tail of a few students with many visits. Scores on an easy quiz are often **left-skewed**: most near the top, with a tail of low scores.
- **Why it matters:** skew is your signal to report the median instead of the mean.""",
14: """**Kurtosis** describes how heavy the tails are compared with a bell curve.

- **What this means:** high kurtosis = more extreme values than a bell curve would have.
- **Why it helps:** it warns you that outliers may be common. Both skew and kurtosis come from `psych::describe()`.""",
16: """Read each row from left to right:

- **n:** how many students answered. Check it first: stigma has fewer than 600 because some students skipped it.
- **mean** and **median:** the middle.
- **sd**, **min**, **max:** the spread.
- **skew:** the shape.
- **Why it helps:** one table summarizes every variable at once.""",
17: """Is 9 hours of sleep a lot? A **z-score** answers by counting SDs from the mean: z = (value − mean) ÷ SD = (9 − `r f(mean(sl))`) ÷ `r f(sd(sl))` = **`r f((9 - mean(sl)) / sd(sl))`**.

- **What this means:** 9 hours is about `r f((9 - mean(sl)) / sd(sl), 1)` SDs above the average, more than most students get.
- **The problem it solves:** \"9 hours\" alone doesn't tell you whether that's typical.""",
18: """- **Why it helps:** z-scores put different scales on one ruler. A student who's z = +1 in math and z = −0.5 in reading is relatively stronger in math, even if the two tests had different point totals. In R: `scale(x)`.""",
19: ("The **correlation**, written r, summarizes how two number variables move together, on a scale from −1 to +1:", None),
20: """Stigma and willingness to seek help: r = **`r f(cor(survey$stigma_post, survey$help_intent, use = "complete.obs"))`**.

- **What the sign means:** minus = as one goes up, the other goes down. Students with more stigma tend to be less willing.
- **What the size means:** near 0 = no link; near ±1 = the dots form a tight line. `r f(cor(survey$stigma_post, survey$help_intent, use = "complete.obs"))` is a moderate link.
- **Watch out:** a correlation shows that two things move together, not that one causes the other.""",
21: """**Spearman's correlation** uses **ranks** (1st, 2nd, 3rd…) instead of the raw values: `cor(x, y, method = "spearman")`.

- **What this means:** it only cares about order, not exact distances.
- **Why it helps:** it's sturdier with skewed data or outliers, and it catches any steady up-or-down pattern, not just straight lines.""",
22: """**Missing values** (NA in R) break most summaries: a single NA makes `mean()` return NA. Tell R what to do:

- `mean(x, na.rm = TRUE)` skips the NAs.
- `cor(x, y, use = "complete.obs")` uses only students who answered both.
- **Watch out:** always report how many students were left out.""",
}
