R = {
2: """All three compute the same thing: the **t-test value** = difference ÷ standard error of that difference.

- **What this means:** each asks "how many times bigger than luck is this difference?"
- **The only differences:** **which** difference they test, and **how** they measure its noise.""",
4: """Signal: `r f(mean(survey$sleep_hrs, na.rm = TRUE) - 9)` hours. Noise: the standard error of the mean. R gives t(`r ts1$parameter`) = `r f(ts1$statistic, 1)`, p-value below .001.

- **What this means:** our students sleep clearly **less** than 9 hours, about `r f(9 - mean(survey$sleep_hrs, na.rm = TRUE), 1)` hours short. (The minus sign means "below 9.")
- **Watch out:** this describes students in general, not a program effect.""",
6: """Because it's the **same** students, compare each student with **themselves**: work out each one's change, then test whether the average change is 0.

- **What this means:** each student is their own comparison.
- **Why it helps:** differences between students (some just know more) drop out, so the test is more sensitive. Like weighing yourself before and after a vacation: what matters is **your** change.""",
7: """Knowledge rose by **`r f(tp$estimate, 2)` questions** on average, 95% confidence interval [`r f(tp$conf.int[1])`, `r f(tp$conf.int[2])`], t(`r tp$parameter`) = `r f(tp$statistic, 1)`, p-value below .001.

- **What this means:** students answered about `r f(tp$estimate, 1)` more questions correctly after the program, and the interval stays well above 0.""",
9: """CRMHL students are **`r f(mi[2] - mi[1])` points** more willing. Welch's t(`r f(ti$parameter)`) = `r f(abs(ti$statistic))`, p-value below .001, 95% confidence interval [`r f(-ti$conf.int[2])`, `r f(-ti$conf.int[1])`].

- **What this means:** on the 1–7 scale, CRMHL students are about half a point more willing to seek help, and luck almost never makes a gap that big.""",
10: """- **Watch out:** R printed t = `r f(ti$statistic)` with a **minus** sign. That's only because it subtracted control − CRMHL (control is listed first). Say the direction in words.""",
11: """A p-value says **whether** there's a difference. **Cohen's d** says **how big**: the difference measured in standard deviations.""",
12: """For willingness, d = **`r f(dw)`**.

- **What this means:** the groups' averages are about half a standard deviation apart, a small-to-medium difference (rough guide: 0.2 small, 0.5 medium, 0.8 large).
- **Why context helps:** in school prevention research, 0.2 to 0.3 is typical, so this is a solid effect for a program like this.""",
13: """- **Watch out:** the curves **overlap** a lot. Plenty of control students are more willing than plenty of CRMHL students. A difference in averages isn't a difference in every person.""",
15: """**Rank-based tests** replace each value with its place in line (1st, 2nd, 3rd…).

- **What this means:** only the order matters, not the exact values.
- **Why it helps:** it's like judging a race by **finishing places** instead of times. One runner who takes three hours is simply last and can't distort the result.""",
}
