W = {
"05": [
("summarizes how two numeric variables move", """**Why a Pearson correlation here?**

- ✔ Both variables are **numbers** (stigma, willingness).
- ✔ We want **how strongly they move together**, not whether groups differ.
- ✔ The pattern is roughly a **straight line**.

**Why not something else?** If one variable were a group (CRMHL vs control), we'd compare means with a t-test. If the data were very skewed or ranked, we'd use Spearman (next page).

**Think of it like…** a dance-partner score: are two people moving in step? *r* says how in step, not who leads."""),
("Spearman's correlation** uses **ranks**", """**Why Spearman instead of Pearson?**

- ✔ The data are **skewed**, have **outliers**, or are **ranks** (1st, 2nd, 3rd).
- ✔ The pattern goes steadily up or down but **isn't a straight line**.

**Think of it like…** judging a race by finishing places instead of exact times, so one very slow runner can't distort the result."""),
],
"09": [
("Since 95% of sample means land within", """**Why a t-based confidence interval here?**

- ✔ We're estimating an **average** of a **number** (hours of sleep).
- ✔ We estimate the spread from the sample, so we use the *t* distribution, not the normal.

**Why not something else?** For a **percentage** (yes/no data) we use a proportion interval (Page 7). For a **median**, the bootstrap (Page 8)."""),
("179 of 564 students sought help", """**Why a proportion interval here?**

- ✔ The outcome is **yes or no** (sought help), so the number we estimate is a **percentage**, not an average of scores."""),
("No formula for a median's CI", """**Why the bootstrap here?**

- ✔ We want an interval for a **median**, which has no simple formula.
- ✔ The data (counselor visits) are **very skewed**, so formulas built on bell curves are shaky."""),
],
"10": [
("Statisticians worked out what that pile of luck-gaps", """**Why a t-test here?**

- ✔ The outcome (stigma) is a **number**, so we compare **averages**.
- ✔ There are exactly **two groups** (CRMHL and control).
- ✔ They're **separate students**, not the same students measured twice.

**Think of it like…** picking a kitchen tool: a measuring cup for milk, a scale for flour. Each test is the right tool for one kind of question.

| Your question | Outcome | The right tool |
|---|---|---|
| Do two groups differ on average? | a number | **t-test** (Ch 10, 12) |
| Do three or more groups differ? | a number | **ANOVA** (Ch 13) |
| Do groups differ in how often "yes" happens? | yes/no or categories | **chi-square** (Ch 11) |
| How much does one number predict another? | a number | **regression** (Ch 14) |
| How much do things predict a yes/no outcome? | yes/no | **logistic regression** (Ch 16) |
| Students grouped in schools? | any | **multilevel model** (Ch 20) |"""),
],
"11": [
("District records say about **25%**", """**Why a one-proportion test here?**

- ✔ The outcome is **yes or no** (sought help), so we're working with a **percentage**.
- ✔ We compare **one group** against a **known benchmark** (25%).

**Why not a t-test?** A t-test compares averages of scores. Yes/no answers are counts, so we test the percentage."""),
("Did more students seek help in CRMHL schools?", """**Why a two-proportion test here?**

- ✔ The outcome is **yes or no**.
- ✔ There are **two separate groups**, and we compare their **percentages**."""),
("Does our sample's mix of home languages", """**Why a goodness-of-fit test here?**

- ✔ **One** categorical variable (home language) with **several categories**.
- ✔ We compare it with a **known mix** (the district's percentages)."""),
("Is **condition** related to **seeking help**?", """**Why a chi-square test of independence here?**

- ✔ **Two categorical variables** (condition and sought help).
- ✔ We ask whether they're **related**: does knowing one tell you about the other?
- ✔ Every **expected count is at least 5** (otherwise use Fisher's exact test, Page 8)."""),
],
"12": [
("Ask one question about your design", """**Why a t-test at all?**

- ✔ The outcome is a **number** (sleep hours, knowledge score, willingness 1–7).
- ✔ We're comparing **averages**.
- ✔ There are at most **two** groups or **two** time points.

With three or more groups, use ANOVA (Ch 13); with a yes/no outcome, chi-square (Ch 11)."""),
("Experts recommend about **9 hours**", """**Why a one-sample t-test here?**

- ✔ **One group** of students.
- ✔ Compared with a **fixed number** (9 hours) that comes from outside the data."""),
("Each line is one student's knowledge", """**Why a paired t-test here?**

- ✔ The **same students** were measured **twice** (before and after).
- ✔ Their two scores are linked, so we analyze each student's **change**.

**Why not the independent t-test?** It would treat before and after as different people, wasting the pairing and adding noise."""),
("Willingness to seek help (1–7) in each condition", """**Why an independent-samples (Welch) t-test here?**

- ✔ **Two separate groups** of students (CRMHL and control).
- ✔ A **number** outcome (willingness 1–7).
- ✔ **Welch's** version doesn't assume the groups have equal spreads, so it's the safe default."""),
("Counselor visits are **very** skewed", """**Why a rank-based test (Wilcoxon) here?**

- ✔ The outcome is **very skewed** with extreme values, so averages can mislead.
- ✔ Ranks keep a few students with many visits from dominating."""),
],
"13": [
("Three study methods, four students each", """**Why ANOVA here?**

- ✔ The outcome is a **number** (quiz score; later, willingness).
- ✔ There are **three or more groups**.
- ✔ We want **one** test of "do any groups differ?" instead of many t-tests that pile up false alarms."""),
("A big F is a **smoke alarm**", """**Why Tukey's HSD here?**

- ✔ ANOVA said **something** differs, and now we compare **every pair**.
- ✔ Tukey keeps the false-alarm rate at 5% across all those comparisons."""),
],
"14": [
("students, R finds the line", """**Why regression here?**

- ✔ The predictor (stigma) is a **number**, not a group.
- ✔ We want **how much** the outcome changes for each 1-point increase, and to **predict**.

**Why not a correlation?** *r* (the correlation) says how strongly two numbers move together. Regression adds the size of the change in real units and lets you add more predictors."""),
("Add family support and condition: **multiple regression**", """**Why multiple regression here?**

- ✔ **Several** predictors at once, mixing numbers and groups.
- ✔ We want each predictor's effect **holding the others constant** (comparing like with like)."""),
],
"15": [
("A tutoring study: students get **tutoring or not**", """**Why a factorial (two-way) ANOVA here?**

- ✔ A **number** outcome.
- ✔ **Two grouping factors** at once (tutoring, starting point).
- ✔ We want to know whether one factor's effect **depends on** the other (an interaction), which two separate tests can't tell you."""),
("We measured stigma **before**, **after** and **6 months later**", """**Why a repeated-measures (mixed) ANOVA here?**

- ✔ The **same students** measured at **three or more** times.
- ✔ Plus a **between-group** factor (CRMHL vs control).
- ✔ The key question is whether the groups **change differently over time**."""),
],
"16": [
("Our outcome is **yes or no**", """**Why logistic regression here?**

- ✔ The outcome is **yes or no** (sought help).
- ✔ We want to predict it from **several predictors**, including numbers (stigma).

**Why not ordinary regression?** It could predict impossible chances below 0% or above 100%. **Why not chi-square?** Chi-square can't handle a number predictor or hold other predictors constant."""),
],
"17": [
("**ANCOVA** adds the **before** score", """**Why ANCOVA here?**

- ✔ A **number** outcome compared between **groups**.
- ✔ We also have a **before** score (covariate) that predicts the outcome.
- ✔ Including it **removes noise**, so the program effect is estimated more precisely."""),
],
"19": [
("You can't repeat your study, so", """**Why the bootstrap here?**

- ✔ We want an interval for a statistic with **no simple formula** (like a median), or
- ✔ we don't trust the formula's assumptions (skewed data)."""),
("If the program did nothing, the condition labels are meaningless", """**Why a permutation test here?**

- ✔ We test "no effect" **without** assuming a bell curve.
- ✔ The design randomly assigned conditions, so shuffling the labels mimics the study itself."""),
],
"20": [
("A multilevel model lets **each school have its own starting level**", """**Why a multilevel model here?**

- ✔ Students are **grouped inside schools**, and schoolmates are a bit alike.
- ✔ The program was assigned to **whole schools**.

**Why not ordinary regression?** It treats all 600 students as independent, so its standard errors are too small and results look more certain than they are."""),
],
"21": [
("Fill each hole with a **plausible** value", """**Why multiple imputation here?**

- ✔ Some answers are **missing**, and the reason is linked to things we **measured** (MAR).
- ✔ Dropping incomplete students or filling in the average would bias results or overstate certainty."""),
("directly; we see four answers", """**Why confirmatory factor analysis (CFA) here?**

- ✔ The thing we care about (stigma) is **hidden**; we only see answers to four items.
- ✔ We want to check that the items really measure **one** shared thing."""),
("**Structural equation modeling** joins", """**Why SEM here?**

- ✔ We want a **chain** of effects: program → stigma → willingness (mediation).
- ✔ Stigma is **latent** (measured by items), and SEM handles that and missing data in one model."""),
],
"22": [
("Draw 20,000 believable values for each group", """**Why a Bayesian analysis here?**

- ✔ We want a **direct probability**: "how likely is it that CRMHL students seek help more often?"
- ✔ We want to state how **big** the difference probably is, with a credible interval.

**Why not a p-value?** A p-value only tells us how surprising the data would be if nothing were going on, not how likely the effect is."""),
],
}
