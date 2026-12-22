W = {
"A school mystery": r"""
**Problem.** School A has 4 students; School B has 100. Every student in both schools is equally likely to score anywhere from 60 to 100. One day, one student in each school scores a perfect 100 instead of their usual 80, and everyone else scores 80. How much does each school's average move?

1. School A's average: three students at 80 and one at 100, so $(80 + 80 + 80 + 100) / 4 = 340 / 4 = 85$.
2. School B's average: 99 students at 80 and one at 100, so $(99 \times 80 + 100) / 100 = 8020 / 100 = 80.2$.
3. Compare: one lucky student moved School A by 5 points but School B by only 0.2 points.

**Answer:** Small groups' averages jump around far more, so small schools land at **both** the top and the bottom of rankings by chance alone. Before you explain a ranking, check whether the extremes are just the small groups.
""",
"Belief can blind us": r"""
**Problem.** Before seeing any results, a teacher writes: "The new reading program works if students in it gain at least 5 more points than a comparison class." Results: program class gained 3 points more. The teacher now says, "Well, 3 points is still a good sign." What went wrong, and what should the conclusion be?

1. The rule was set **in advance**: at least 5 points.
2. The result was 3 points, which is below 5.
3. Moving the goalpost after seeing the data is confirmation bias in action.

**Answer:** By the teacher's own rule, the program did **not** meet the bar. The honest conclusion is "smaller effect than we hoped; we'd need more evidence," not "it worked."
""",
"The cautionary tale of Simpson's paradox": r"""
**Problem.** Two tutors report pass rates.

| | Tutor Kim | Tutor Lee |
|---|---|---|
| Easy class | 9 of 10 pass | 80 of 100 pass |
| Hard class | 30 of 100 pass | 2 of 10 pass |

Who has the better pass rate in each class, and overall?

1. Easy class: Kim $9/10 = 90\%$; Lee $80/100 = 80\%$. **Kim** is better.
2. Hard class: Kim $30/100 = 30\%$; Lee $2/10 = 20\%$. **Kim** is better.
3. Overall: Kim $(9 + 30)/(10 + 100) = 39/110 = 35\%$; Lee $(80 + 2)/(100 + 10) = 82/110 = 75\%$. **Lee** looks better!
4. Why? Kim mostly teaches the hard class, Lee mostly the easy one. Class difficulty is hiding inside the overall numbers.

**Answer:** Kim wins in **both** classes, but loses overall. That's Simpson's paradox: always ask whether a lurking group variable is mixing the comparison.
""",
"Statistics in everyday life": r"""
**Problem.** A weather app says there's a 30% chance of rain. Over 20 days with that forecast, about how many rainy days should you expect? If it rained on 15 of those 20 days, what would you conclude?

1. Expected rainy days $= 0.30 \times 20 = 6$.
2. Observed: 15, more than double what the forecast implies.
3. One day of rain never "proves" a forecast wrong, but 15 out of 20 is a pattern.

**Answer:** Expect about 6. Seeing 15 suggests the app's "30%" is too low for your area. Judging a forecast by many days, not one, is statistical thinking.
""",
"What statistics actually does": r"""
**Problem.** A school surveys 50 of its 800 students and finds that 20 say they'd talk to a counselor. Label the two jobs of statistics in this situation.

1. **Describing** the sample: $20 / 50 = 0.40$, so 40% of surveyed students said yes.
2. **Inferring** about everyone: our best guess for all 800 students is also about 40%, or $0.40 \times 800 = 320$ students.
3. The inference comes with uncertainty, because a different 50 students would give a slightly different answer (Chapter 9 shows how to measure that).

**Answer:** Description: 40% of the 50. Inference: roughly 320 of the 800, give or take.
""",
"The four stages of a study": r"""
**Problem.** Put these steps of a sleep study in order and name each stage: (a) compute the average sleep in each group; (b) ask "Do phone curfews increase sleep?"; (c) record sleep for 60 students for two weeks; (d) conclude curfews add about 30 minutes, with some uncertainty.

1. Start with the question: **(b)**.
2. Then collect data: **(c)**.
3. Then analyse it: **(a)**.
4. Then interpret and communicate: **(d)**.

**Answer:** b → c → a → d: question, data, analysis, conclusion.
""",
"Small studies that \"work\" exaggerate": r"""
**Problem.** The true effect of a study-skills workshop is +2 points. Five small studies estimate: +9, −3, +6, +1, +8. Only studies with an estimate of at least +5 get published. What does a reader of the journal believe?

1. All five studies: average $(9 - 3 + 6 + 1 + 8)/5 = 21/5 = 4.2$ (noisy, but closer to the truth).
2. Published studies only: +9, +6, +8, average $(9 + 6 + 8)/3 = 23/3 \approx 7.7$.
3. Compare with the true effect of 2: the published average is almost **four times** too big.

**Answer:** Readers see an effect of about 7.7 points instead of 2. Filtering on "impressive" results makes small studies exaggerate.
""",
"Incentives shape results": r"""
**Problem.** A company tests its tutoring app on 5 outcomes: math, reading, science, attendance and homework completion. Only reading improves (p < .05), and the press release says "App boosts reading!" What question should you ask?

1. How many outcomes were tested? 5.
2. With 5 tests and no real effect, the chance at least one looks "significant" is about $1 - 0.95^5 = 1 - 0.77 = 0.23$, roughly 1 in 4.
3. The company had a reason to highlight the one success.

**Answer:** Ask "what else did you measure?" A single win out of five is quite likely by chance alone (Chapter 18 covers this in depth).
""",
"Odds: another way to talk about chance": r"""
**Problem.** (a) The probability a student turns in homework late is 0.20. What are the odds? (b) The odds a team wins are 3 to 2. What's the probability?

1. (a) Odds $= P / (1 - P) = 0.20 / 0.80 = 0.25$, or "1 to 4": for every 1 late assignment, 4 are on time.
2. (b) "3 to 2" means odds $= 3/2 = 1.5$.
3. Probability $= \text{odds} / (1 + \text{odds}) = 1.5 / 2.5 = 0.60$.

**Answer:** (a) 0.25 (1 to 4). (b) 0.60, a 60% chance.

```{r}
p <- 0.20; p / (1 - p)
odds <- 3 / 2; odds / (1 + odds)
```
""",
"Statistics and machine learning": r"""
**Problem.** A model predicts which students will need extra help. It's right 90% of the time for the 800 students like those it was trained on, but only 60% of the time for 200 newcomer students. What's its overall accuracy, and why might that number mislead?

1. Correct for the main group: $0.90 \times 800 = 720$.
2. Correct for newcomers: $0.60 \times 200 = 120$.
3. Overall: $(720 + 120) / 1000 = 840 / 1000 = 84\%$.

**Answer:** 84% overall sounds good, but it hides that the model is much worse for newcomers. Always check performance group by group.
""",
"There's more to research than statistics": r"""
**Problem.** A school wants to know whether students like the new lunch menu. It surveys students in the lunch line on pizza day, and 95% say they love it. What's wrong, and how would you fix the design?

1. Who was asked: only students in line on pizza day, likely the happiest customers.
2. Who was missed: students who skip lunch, bring food, or dislike the menu.
3. No amount of statistics fixes who was sampled.

**Answer:** The sample is biased. A better design surveys a random sample of all students (on different days) about the whole menu, as Chapter 2 explains.
""",
}
