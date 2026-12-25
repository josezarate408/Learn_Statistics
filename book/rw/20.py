R = {
2: """Every school is entirely one condition.

- **What this means:** for the program, we really have **20** randomized units, not 600.
- **Why it matters:** treating 600 students as independent would make us far too confident.""",
4: """The **intraclass correlation** (ICC) is the share of all the spread that lies **between** schools. Ours: **ICC = `r f(icc, 3)`**.

- **What this means:** about `r round(100 * icc)`% of the differences in stigma come from which school a student attends.
- **Why it matters:** even a small ICC adds up when each school has 30 students (next page).""",
5: """30 schoolmates partly **echo** each other. The **design effect** measures how much that costs: DEFF = 1 + (students per school − 1) × ICC = 1 + 29 × `r f(icc, 3)` = **`r f(deff)`**

- **What this means:** clustering makes the uncertainty about `r f(deff, 1)` times bigger (in variance) than it would be with independent students.""",
6: """Divide your sample by it to get the **effective sample size**.

- **What this means:** 600 clustered students carry about as much information as **`r round(600 / deff)`** independent ones.
- **Why it helps:** it shows, in students, what ignoring schools would hide.""",
7: ("A multilevel model lets **each school have its own starting level** (a **random intercept**), then estimates the program effect across schools.", "- **What this means:** each blue line is a school: same slope, different starting height.\n- **Why it helps:** the model knows which students share a school."),
10: """The estimate barely changes (`r f(co[1])` vs `r f(cm[1])`), but the **standard error grows** from `r f(co[2])` to `r f(cm[2])`.

- **What this means:** the program effect is the same size; we're just more honest about how sure we are.
- **The problem it fixes:** the ordinary analysis was **overconfident**.""",
11: """And the real comparison is 20 schools, so the test has about 18 degrees of freedom: t(18) = `r f(t_val)`, p-value below .001.

- **What this means:** still clearly significant, now honestly so.""",
13: """Open circles: each school's raw average. Filled circles: the model's estimate, pulled toward its condition's average (dashed).

- **What this means:** the most extreme schools move the most, because their averages are the least trustworthy.
- **Why it helps:** this **partial pooling** gives better estimates for every school, especially small or unusual ones.""",
14: """Schools can differ not only in starting level but also in **how strongly** a predictor matters. That's a **random slope**. In R: `(1 + predictor | school_id)`.

- **What this means:** the program (or stigma) could matter more in some schools than others, and the model can measure that.""",
}
