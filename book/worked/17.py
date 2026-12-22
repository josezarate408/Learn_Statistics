W = {
"Correlation is not causation (and why)": r"""
**Problem.** Schools with more counselors have **more** students reporting anxiety. Give a non-causal explanation for each of reverse causation, confounding and selection.

1. **Reverse causation**: schools with more anxious students hire more counselors.
2. **Confounding**: bigger, more urban schools have both more counselors and more students under stress.
3. **Selection/measurement**: with more counselors, more anxious students are identified and recorded, even if anxiety is no higher.

**Answer:** Counselors almost certainly don't cause anxiety; each of these explanations fits the same correlation.
""",
"Confounding": r"""
**Problem.** Tutoring vs grades, split by whether students started behind:

| | Tutored: avg grade (n) | Not tutored: avg grade (n) |
|---|---|---|
| Started behind | 70 (40) | 65 (10) |
| On track | 88 (10) | 85 (40) |

Compare the overall averages with the within-group comparisons.

1. Overall tutored: $(70 \times 40 + 88 \times 10)/50 = (2800 + 880)/50 = 73.6$.
2. Overall not tutored: $(65 \times 10 + 85 \times 40)/50 = (650 + 3400)/50 = 81.0$.
3. Overall, tutoring looks **7.4 points worse**.
4. Within each group, tutored students do **better**: +5 (behind) and +3 (on track).

**Answer:** "Started behind" is a confounder: it makes students both more likely to be tutored and likely to have lower grades. Comparing like with like reverses the conclusion.
""",
"Manufacturing a fake effect": r"""
**Problem.** In a made-up world, motivation (0 = low, 1 = high) raises grades by 10 points and makes tutoring more likely, while tutoring itself does nothing. 80% of high-motivation students and 20% of low-motivation students get tutoring; half of all students are highly motivated. Low-motivation students average 70. What does a naive comparison show?

1. Out of 100 students: 50 high (40 tutored, 10 not), 50 low (10 tutored, 40 not).
2. Tutored average: $(40 \times 80 + 10 \times 70)/50 = (3200 + 700)/50 = 78$.
3. Not tutored: $(10 \times 80 + 40 \times 70)/50 = (800 + 2800)/50 = 72$.

**Answer:** Tutoring appears to add 6 points, all of it created by motivation.
""",
"Adjusting for a confounder": r"""
**Problem.** In the world above, compare tutored and untutored students **within** each motivation level.

1. High motivation: tutored 80, not tutored 80 → difference 0.
2. Low motivation: tutored 70, not tutored 70 → difference 0.

**Answer:** Adjusting for (stratifying on) the confounder recovers the true effect: zero. Regression does the same thing with continuous confounders.
""",
"Drawing causal diagrams": r"""
**Problem.** You want the total effect of the CRMHL program on help-seeking. Classify each variable and decide whether to adjust: (a) baseline stigma, measured before the program; (b) mental health literacy after the program, which the program raises and which raises help-seeking; (c) being referred to the counselor, which both the program and help-seeking cause.

1. (a) Pre-treatment: safe to adjust (adds precision).
2. (b) **Mediator** (program → literacy → help): don't adjust, or you'd remove part of the effect you want.
3. (c) **Collider** (program → referral ← help): never adjust or select on it.

**Answer:** Adjust for (a) only.
""",
"Collider bias in action": r"""
**Problem.** 4 types of students, 25 each: test high/essay high, test high/essay low, test low/essay high, test low/essay low. Admission requires at least one "high." Among admitted students, is test score related to essay score?

1. Admitted: HH, HL, LH (75 students). LL (25) are rejected.
2. Among the admitted, those with a low test **all** have a high essay (LH); those with a high test are split 50/50.
3. So among admitted students, a low test score "predicts" a high essay.

**Answer:** Yes, negatively, even though test and essay are unrelated overall (each combination is equally common). Selection created the link.
""",
"Randomization: the gold standard": r"""
**Problem.** 20 students, 10 highly motivated. You flip a coin for each to assign tutoring. About how many motivated students end up in each group? Why does that matter?

1. Each motivated student has a 50% chance of tutoring: expected $10 \times 0.5 = 5$ in each group.
2. Chance may give 6 vs 4 or 7 vs 3, but there's no **systematic** tilt, and the same holds for every unmeasured variable.

**Answer:** About 5 and 5. Randomization balances confounders on average, even ones you never measured.
""",
"ANCOVA: adjusting for the baseline": r"""
**Problem.** A randomized study: the program group's post-test averages 2.44 and control's 2.86 (difference −0.42, SE 0.058). Adding pre-test stigma, the difference is −0.38 with SE 0.049. Compute both 95% CI widths.

1. Unadjusted: $2 \times 1.96 \times 0.058 = 0.227$.
2. ANCOVA: $2 \times 1.96 \times 0.049 = 0.192$.

**Answer:** The ANCOVA interval is about 15% narrower: same data, more precise answer. The estimate barely moves because randomization already removed bias.
""",
"When you can't randomize": r"""
**Problem.** Difference-in-differences: School A adopts a later start time; School B doesn't. Average sleep before and after:

| | Before | After |
|---|---|---|
| School A | 6.8 | 7.5 |
| School B | 6.9 | 7.1 |

Estimate the policy's effect.

1. Change in A: $7.5 - 6.8 = 0.7$ hours.
2. Change in B (what would have happened anyway): $7.1 - 6.9 = 0.2$.
3. DiD: $0.7 - 0.2 = 0.5$ hours.

**Answer:** About 30 extra minutes of sleep, **assuming** both schools would otherwise have changed in parallel.
""",
"Biases in the data itself": r"""
**Problem.** 1,000 students get a stigma survey. 600 respond. Low-stigma students respond 80% of the time; high-stigma students only 40%. Half of all students are high-stigma. What share of **respondents** is high-stigma?

1. Low-stigma respondents: $500 \times 0.80 = 400$.
2. High-stigma respondents: $500 \times 0.40 = 200$.
3. Share high-stigma among respondents: $200/600 = 33\%$, versus 50% in reality.

**Answer:** Non-response bias makes stigma look far lower than it is.
""",
"Survivorship in a few lines": r"""
**Problem.** A program enrolls 100 students: 50 strong (average score 80) and 50 weaker (average 60). 90% of strong and 40% of weaker students graduate. What's the average score of enrollees vs graduates?

1. Enrolled: $(50 \times 80 + 50 \times 60)/100 = 70$.
2. Graduates: 45 strong + 20 weaker = 65. Average $= (45 \times 80 + 20 \times 60)/65 = (3600 + 1200)/65 = 73.8$.

**Answer:** Graduates look about 4 points stronger than the students the program actually enrolled, without the program changing anyone.
""",
}
