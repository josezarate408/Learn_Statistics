R = {
2: """A **probability** is the share of times something happens **in the long run**, from 0 (never) to 1 (always).

- **What this means:** a coin's chance of heads is 0.5 because, over thousands of flips, about half come up heads.
- **Watch out:** small samples bounce around; big ones settle down. That's the **law of large numbers**.""",
3: """From data, a probability is just a proportion. `r round(100 * mean(survey$sought_help, na.rm = TRUE))`% of our students sought help.

- **What this means:** if you picked a student at random, the chance they sought help is about `r f(mean(survey$sought_help, na.rm = TRUE))`.""",
6: ("**P(A | B)** means \"the probability of A **given that** B is true.\" **What this means:** zoom in on just the B group and ask how often A happens there.", """Given a student was in a CRMHL school, P(sought help) = `r f(prop.table(tab, 1)["CRMHL", "1"])`. Given control: `r f(prop.table(tab, 1)["control", "1"])`.

- **Why it helps:** comparing the two is how we compare groups."""),
7: """**Watch out: the order matters.** P(speaks Spanish | lives in Mexico) is high. P(lives in Mexico | speaks Spanish) is much lower: plenty of Spanish speakers live elsewhere.

- **Why it matters:** mixing these up is one of the most common mistakes in reading statistics.""",
9: """45 + 95 = 140 students screen positive, but only **45** of them have depression: 45 ÷ 140 = **32%**.

- **What this means:** most positive screens are false alarms.
- **Why:** depression is rare (5%), so the 10% of mistakes among the many students without it outnumber the true cases.""",
10: ("If each student has a 32% chance of seeking help, how many out of 10 will? The **binomial distribution** gives the chance of every possible count:", "- **What this means:** each bar is the chance of exactly that many students out of 10.\n- **In R:** `dbinom(3, size = 10, prob = 0.32)` for exactly 3; `1 - pbinom(5, 10, 0.32)` for 6 or more."),
11: """The **Poisson distribution** counts events in a stretch of time with no fixed maximum, like walk-ins to the counselor's office per hour.

- **In R:** `dpois(0:4, lambda = 1.5)` when the average is 1.5 per hour.""",
13: """**The 68–95–99.7 rule:** about 68% of values fall within 1 SD of the mean, 95% within 2 SDs, and 99.7% within 3 SDs.

- **Why it helps:** for sleep, that means about 95% of students sleep between `r f(7.91 - 2 * 1.19, 1)` and `r f(7.91 + 2 * 1.19, 1)` hours.""",
14: ("Check whether data are bell-shaped with a **Q-Q plot**.", "- **What this means:** points along the line = roughly normal; a curve = skewed."),
15: """Any normal curve can be turned into the **standard normal** (mean 0, SD 1) with **z-scores**: z = (value − mean) ÷ SD. Then `pnorm(z)` gives the share of values below it.

- **What this means:** z = 1.5 is 1.5 SDs above the mean, with `r pc(pnorm(1.5))` of values below it.
- **Why it helps:** one table (or one R function) works for every normal curve.""",
17: """- **t distribution:** like the normal but with heavier tails; used when the SD is estimated from the sample (Chapters 9, 12).
- **χ² (chi-square):** skewed right; for categorical data (Chapter 11).
- **F distribution:** a ratio of two variances; for ANOVA and regression (Chapters 13–14).
- **Beta:** uncertainty about a proportion (Chapter 22).
- Also **uniform** (every value equally likely) and **exponential** (waiting times).""",
}
