R = {
2: """You *could* run a t-test for every pair: 3 tests.

- **The problem:** every test is a lottery ticket for a false alarm. 3 tests at 0.05 give about a **14%** chance of at least one.
- **Why ANOVA helps:** it asks **one** question about all the groups at once, so the false-alarm chance stays at 5%.""",
3: """The <span class="k-no">null hypothesis</span>: every group has the same true average. The alternative: **at least one** differs.

- **Watch out:** ANOVA won't say *which* group differs; that comes on Page 6.""",
5: """Two parts:

- <span style="color:#d64545;font-weight:700">Between groups</span>: how far your **group's** average is from everyone's. **What this means:** the part the study method explains.
- <span class="k-no">Within groups</span>: how far **you** are from your own group's average. **What this means:** noise. Students differ even when they study the same way.""",
6: """Think of commute times. Part of the difference is **which neighborhood** you live in (between), and part is personal: when you leave, which route you take (within).

Square and add the distances and you get **sums of squares**. Here: between = 32, within = 6, total = 38.

- **What this means:** most of the spread (32 of 38) comes from which method students used.""",
7: """Turn each sum of squares into an average (divide by its degrees of freedom) and compare them. That's the **F-test value**:

F = between-group variance ÷ within-group variance = (32 ÷ 2) ÷ (6 ÷ 9) = 16 ÷ 0.67 = **24**""",
8: """- **What this means:** it's signal ÷ noise again. If the method didn't matter, the two would be about the same size and **F ≈ 1**. Here the groups are 24 times more spread out than the noise inside them.
- **Translate to the p-value:** below .001. Differences this big almost never happen by luck.""",
10: """The ANOVA: F(`r at$Df[1]`, `r at$Df[2]`) = `r f(at[["F value"]][1])`, p-value below .001.

- **What this means:** at least one group's average willingness differs from the others, by more than luck would explain.
- **The picture adds:** the two CRMHL groups seem to sit higher.""",
11: """**η²** (eta squared) is the share of all the spread that the groups explain: between ÷ total. Ours is **η² = `r f(eta, 3)`**.""",
12: """- **What this means:** about `r round(100 * eta)`% of why students differ in willingness comes from which group they're in; the rest is everything else about them.
- **Why it helps:** the p-value said the differences are real; η² says how much they matter. Rough guide: .01 small, .06 medium, .14 large.""",
13: ("A big F is a **smoke alarm**: there's smoke somewhere in the house. **Post hoc tests** walk room to room. **Tukey's HSD** compares every pair of groups while keeping the false-alarm rate at 5%:", None),
14: """Each row is one pair (first group minus second).

- **What this means:** <span class="k-odds">blue</span> intervals miss 0: a real difference. <span class="k-no">Grey</span> ones cross 0: can't tell.
- **Here:** three pairs are clearly different, all CRMHL vs control. Within the same condition, first-generation and continuing-generation students barely differ.""",
15: """With **two** groups, ANOVA and the t-test are the same test: **F = t²**. For stigma by condition, `r f(summary(aov(stigma_post ~ condition, data = survey))[[1]][["F value"]][1], 1)` = `r f(t.test(stigma_post ~ condition, data = survey, var.equal = TRUE)$statistic, 2)`².

- **What this means:** you'd reach the same conclusion either way.""",
16: """With more groups, ANOVA is a regression with **one dummy variable per group** (except the reference group).

- **What this means:** each coefficient is that group's average minus the reference group's average.
- **Why it helps:** one tool (regression) covers t-tests, ANOVA and more. Chapter 14 builds on this.""",
}
