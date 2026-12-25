R = {
1: """District records say about **25%** of students seek help from a counselor each year. In our sample, **179 of 564** did: **31.7%**.

- **The question:** is 31.7% a real increase over 25%, or just luck?""",
2: """Think of a basketball player who usually makes **25%** of their three-pointers and this season is hitting **31.7%**. Hot streak or real improvement? Same logic as Chapter 10: signal ÷ noise.

- **What R gives you:** the gap is 6.7 points and the noise (standard error) is 1.8 points, so z ≈ **3.7** and the p-value is below .001.
- **What this means:** the gap is almost 4 times bigger than luck usually makes, so a jump this big would almost never happen by chance.""",
3: ("**Why it helps to look:** the error bar (the 95% confidence interval) sits entirely above 25%. That's what a significant result looks like.", None),
5: """`prop.test()` checks whether that 14-point gap is bigger than luck: z ≈ 3.7, p-value below .001.

- **What this means:** about 14 more students in every 100 sought help in CRMHL schools, and luck almost never makes a gap that big.
- **Why the picture helps:** the two error bars barely overlap.""",
7: """For each color, square the miss and divide by what you expected. Then add them up: χ² = (25−20)²/20 + (20−20)²/20 + (15−20)²/20 = 1.25 + 0 + 1.25 = **2.5**

- **Why square?** So every miss counts as positive.
- **Why divide by "expected"?** A miss of 5 is a big deal when you expected 20, and tiny when you expected 2,000.""",
8: """Now read the result:

- **What this means:** a **small** χ² says the bag matches the promise; a **big** χ² says it doesn't.
- **The problem:** is 2.5 big or small? The **p-value** answers that: it's how often luck gives a χ² this big. Here p = .29, so this bag could easily be a fair one.""",
10: """Add up (saw − expected)² ÷ expected across the five languages: χ²(`r gof$parameter`) = `r f(gof$statistic)`, p-value `r if (gof$p.value < .001) "< .001" else paste("=", f(gof$p.value, 3))`.

- **What this means:** `r if (gof$p.value < .05) "our sample's mix of languages differs from the district's by more than luck would explain" else "our sample's mix of languages is close enough to the district's"`.
- **The df (degrees of freedom)** is the number of categories minus 1: once you know four of the five counts, the fifth is fixed.""",
11: """- **Why the picture helps:** the test only says **whether** the sample differs from the district. The bars show **where**.""",
13: ("If the two were **unrelated**, both groups would seek help at the same overall rate (`r pc(mean(survey$sought_help, na.rm = TRUE), 1)`). Multiply that rate by each group's size to get the **expected** count in each cell:", None),
14: """CRMHL students sought help **more** than expected; control students **less**. Add up the four misses: χ²(1) = `r f(chi$statistic)`, p-value below .001.

- **What this means:** condition and help-seeking **are related**: knowing a student's school type tells you something about whether they sought help.
- **The problem:** χ² says *that* they're related, not *where* or *how strongly*. The next two pages answer those.""",
15: """χ² says the table differs from "unrelated," but not **where**. The **standardized residuals** tell you: each cell's miss, measured in standard errors.""",
16: """- **What this means:** beyond **±2** is a cell that stands out. Positive = more students than expected; negative = fewer.
- **Here:** CRMHL students who sought help are well above expected, and control students who sought help are well below.""",
17: """**The problem with χ²:** it grows with sample size. Double the students with the same percentages and χ² doubles. It's like crowd noise: a bigger stadium is louder even if each person cheers the same.""",
18: """**Cramér's V** fixes that by adjusting for the crowd. It runs from **0** (no relationship) to **1** (perfect). Ours is **V = `r f(V)`**.

- **What this means:** a real but **small** relationship.
- **Why it helps:** unlike χ², you can compare it across studies of different sizes.""",
19: """- **Why percentages help most:** always pair V with the numbers people understand: `r pc(pr["CRMHL"])` versus `r pc(pr["control"])` sought help.""",
}
