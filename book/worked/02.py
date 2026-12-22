W = {
"From an idea to a number": r"""
**Problem.** You want to measure "school belonging". Turn it into a number for each student.

1. Name the construct: school belonging, how much a student feels part of their school.
2. Pick observable indicators, for example three statements rated 1 (strongly disagree) to 5 (strongly agree): "I feel close to people at this school," "I feel like I belong here," "Teachers here care about me."
3. Decide the score: the average of the three ratings.
4. Try it on one student who answers 4, 5 and 3: score $= (4 + 5 + 3)/3 = 12/3 = 4.0$.

**Answer:** Belonging is **operationalized** as the average of three 1–5 ratings; this student scores 4.0.
""",
"Types of variables": r"""
**Problem.** Classify each variable as nominal, ordinal, interval or ratio: (a) home language; (b) class rank (1st, 2nd, 3rd…); (c) temperature in °F; (d) number of absences.

1. (a) Home language: categories with no order → **nominal**.
2. (b) Class rank: ordered, but the gap between 1st and 2nd may differ from 2nd to 3rd → **ordinal**.
3. (c) °F: equal gaps, but 0°F isn't "no temperature," so 80° isn't "twice as hot" as 40° → **interval**.
4. (d) Absences: equal gaps and a true zero, so 10 absences really is twice 5 → **ratio**.

**Answer:** nominal, ordinal, interval, ratio.
""",
"Continuous and discrete": r"""
**Problem.** Which are continuous and which are discrete: (a) hours of sleep; (b) number of siblings; (c) reaction time in a game; (d) number of texts sent today?

1. Ask: "Can a value fall **between** two others?"
2. (a) Sleep can be 7.25 hours → **continuous**. (b) You can't have 2.5 siblings → **discrete**.
3. (c) Reaction time can be 0.312 seconds → **continuous**. (d) Texts are counted in whole numbers → **discrete**.

**Answer:** Continuous: (a), (c). Discrete: (b), (d).
""",
"What about rating scales?": r"""
**Problem.** Two students rate stress on 1–5. Ana answers 2 and Ben answers 4. Is it fair to say Ben is "twice as stressed"? Can you average ratings?

1. A 1–5 rating is technically **ordinal**: 4 is more than 2, but the gaps aren't guaranteed equal.
2. "Twice as stressed" needs a true zero (ratio scale), which a 1–5 rating doesn't have. So **no**.
3. Averaging several items or many students is common and usually works fine in practice, as long as you remember the scale's limits.

**Answer:** Ben reports **more** stress, not "twice as much." Averaging is acceptable with care.
""",
"Reliability: is the measure consistent?": r"""
**Problem.** Five students take the same stress survey twice, a week apart:

| Student | Week 1 | Week 2 |
|---|---|---|
| A | 2 | 2 |
| B | 4 | 4 |
| C | 3 | 3 |
| D | 5 | 4 |
| E | 1 | 2 |

Is the survey reliable?

1. Compute each change: 0, 0, 0, −1, +1.
2. Most students got the same score; two moved by only 1 point.
3. Students keep the same order (E and A lowest, D and B highest), which is what **test–retest reliability** looks for.

**Answer:** Fairly reliable. In R, `cor(c(2,4,3,5,1), c(2,4,3,4,2))` gives about 0.93, a high test–retest correlation.
""",
"The role of variables: predictors and outcomes": r"""
**Problem.** "Do students who eat breakfast score higher on morning quizzes?" Name the predictor and the outcome. Then flip the question so their roles swap.

1. What might be doing the influencing? Eating breakfast → **predictor** (independent variable).
2. What is being affected? Quiz score → **outcome** (dependent variable).
3. Flipped: "Do students who score higher on quizzes start eating breakfast more?" Now quiz score is the predictor and breakfast the outcome.

**Answer:** Predictor = breakfast, outcome = quiz score. The roles come from your question, not from the variables themselves.
""",
"Experiments": r"""
**Problem.** You have 40 students and want to test whether listening to music while studying helps. Design an experiment.

1. **Manipulate** the cause: music or silence.
2. **Randomly assign**: put the 40 names in a hat (or use `sample()` in R) and draw 20 for music, 20 for silence.
3. Keep everything else the same: same material, same time, same quiz.
4. **Measure** the outcome: quiz score.
5. Compare averages, e.g., music 78, silence 74: a 4-point difference.

**Answer:** Because chance decided who got music, a difference (beyond chance) can be credited to the music itself.
""",
"Non-experimental research": r"""
**Problem.** A survey finds that students who play a sport have higher GPAs (3.4 vs 3.1). A principal says, "Sports raise grades; let's require them." What's wrong?

1. Nobody was assigned to play a sport; students chose. This is **non-experimental** (correlational).
2. Other explanations: schools often require a minimum GPA to play (reverse direction), or family support helps with both (confounding).
3. The 0.3-point difference is real in the data but may not be caused by sports.

**Answer:** The study shows an **association**, not cause. You'd need an experiment, or careful adjustment for confounders, before requiring sports.
""",
"Validity: are we measuring and concluding the right things?": r"""
**Problem.** A school measures "mental health knowledge" with one question: "Do you know where the counselor's office is?" 90% say yes. Which kind of validity is weak?

1. **Construct validity**: does the measure capture the idea? Knowing a room's location is only a tiny part of mental health knowledge. Weak.
2. **Internal validity** isn't the issue here: nothing causal is being claimed.
3. **External validity**: would results generalize? Unknown, but secondary.

**Answer:** Construct validity is weak. A better measure would ask about recognizing symptoms, where to get help, and how treatments work.
""",
"Threats to your conclusions": r"""
**Problem.** Name the main threat in each: (a) students who knew they were in the "new program" group worked harder; (b) half the comparison group moved away before the post-test; (c) a school-wide anti-bullying campaign started the same month as your program.

1. (a) Behaving differently because you know you're being studied → **reactivity** (Hawthorne effect).
2. (b) Losing participants unevenly → **attrition**.
3. (c) Something else happening at the same time → **history**.

**Answer:** reactivity, attrition, history.
""",
"Regression to the mean, up close": r"""
**Problem.** On a test where scores are a mix of skill plus luck, students average 70. A tutoring program enrolls only students who scored 50 or below; their average was 45. With **no** tutoring at all, roughly where would you expect their next average? Assume about half of each student's distance from 70 is luck.

1. Distance from the mean: $70 - 45 = 25$ points.
2. About half is luck, which won't repeat: $25 \times 0.5 = 12.5$ points.
3. Expected next score: $45 + 12.5 = 57.5$.

**Answer:** About 57–58, a 12.5-point "improvement" with no help at all. A program for low scorers needs a comparison group to prove it did anything.
""",
"Who are you trying to learn about?": r"""
**Problem.** A district wants to know how many of its 12,000 middle schoolers feel safe at school. It surveys 400 students. Identify the population, the sample, the parameter and the statistic. 300 of the 400 say they feel safe.

1. **Population**: all 12,000 middle schoolers in the district.
2. **Sample**: the 400 surveyed.
3. **Parameter** (unknown): the true share of all 12,000 who feel safe.
4. **Statistic**: $300/400 = 0.75$, i.e. 75%.

**Answer:** We estimate the parameter with the statistic: about 75% of district middle schoolers feel safe.
""",
"How to draw a sample": r"""
**Problem.** A school has 600 students: 300 in grade 6, 200 in grade 7, 100 in grade 8. You can survey 60. How many from each grade with a **stratified** sample that matches the school?

1. Sampling fraction: $60 / 600 = 0.10$ (10%).
2. Grade 6: $0.10 \times 300 = 30$.
3. Grade 7: $0.10 \times 200 = 20$.
4. Grade 8: $0.10 \times 100 = 10$.
5. Check: $30 + 20 + 10 = 60$. Then randomly pick that many within each grade.

**Answer:** 30, 20 and 10 students.
""",
"Bias versus random error": r"""
**Problem.** True average sleep is 8 hours. Survey 1 (three samples) gives 6.9, 7.0, 7.1. Survey 2 gives 7.2, 8.6, 8.2. Which has bias, which has random error?

1. Survey 1 average: $(6.9 + 7.0 + 7.1)/3 = 7.0$, consistently **1 hour too low**, but tightly grouped. → **Bias**, little random error.
2. Survey 2 average: $(7.2 + 8.6 + 8.2)/3 = 8.0$, right on target on average, but scattered. → Little bias, more **random error**.
3. More data shrinks random error; it does **not** fix bias.

**Answer:** Survey 1 is biased (maybe it asked on exam week). Survey 2 is unbiased but noisy; a bigger sample would steady it.
""",
"Random sampling versus random assignment": r"""
**Problem.** For each study, say whether it used random sampling, random assignment, both, or neither, and what you can conclude: (a) 200 randomly chosen district students are randomly split into "mindfulness" and "no mindfulness"; (b) volunteers from one school are randomly split; (c) 200 randomly chosen students are surveyed about sleep and grades.

1. (a) **Both** → cause-and-effect conclusions that generalize to the district.
2. (b) Random **assignment** only → causal conclusions, but only for volunteers like these.
3. (c) Random **sampling** only → describes the district, but sleep–grade links are only associations.

**Answer:** Sampling buys generalization; assignment buys causation.
""",
"Your data in R": r"""
**Problem.** A data frame has a column `grade` stored as `"6"`, `"7"`, `"8"` (text). You run `mean(survey$grade)` and get a warning and `NA`. Fix it.

1. Check the type: `class(survey$grade)` says `"character"`.
2. Text can't be averaged, so convert: `survey$grade <- as.numeric(survey$grade)`.
3. Re-run `mean(survey$grade)`; now it works.

**Answer:** Always check column types first; convert text that should be numbers with `as.numeric()` (and categories with `factor()`).
""",
}
