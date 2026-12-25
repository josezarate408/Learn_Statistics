R = {
1: ("You can't repeat your study, so **pretend your sample is the population** and draw new samples from it, **with replacement**: the same student can be picked twice, and others not at all. <span class=\"k-yes\">Orange</span> = picked more than once.", None),
2: """Compute your statistic (a mean, a median…) on each resample, and do it **thousands** of times.

- **What this means:** the spread of those results shows how much your estimate would wobble if you could repeat the study.
- **Why it helps:** you get the uncertainty from your own data, without a formula.""",
4: """Cut off the lowest and highest 2.5%. What's left is the **95% percentile confidence interval**: [`r f(qm[1], 1)`, `r f(qm[2], 1)`] hours, around the median of `r f(median(sleep), 1)`.

- **What this means:** the true median sleep is very likely in that range.
- **Why the shape is lumpy:** sleep was recorded to one decimal, so medians can only take a few values. That's honest, not a mistake.""",
6: """The 95% bootstrap confidence interval is [`r f(qd[1])`, `r f(qd[2])`].

- **What this means:** CRMHL students' stigma is very likely between `r f(abs(qd[2]))` and `r f(abs(qd[1]))` points lower, and the range is nowhere near 0.
- **Why it helps:** it's almost identical to the t-test's interval. When a formula's assumptions hold, both agree; when they don't, the bootstrap still works.""",
7: """If the program did nothing, the condition labels would be meaningless. So **shuffle them**, recompute the difference, and repeat 5,000 times.

- **What this means:** the shuffled differences show what "no effect" looks like. (You saw this in Chapter 10.)""",
9: """CRMHL students averaged `r f(obs)` more visits, but `r round(100 * mean(abs(perm) >= abs(obs)))`% of shuffles gave a gap at least that big: p-value = `r f(mean(abs(perm) >= abs(obs)))`.

- **What this means:** a gap that common under pure luck isn't convincing evidence that the program changed counselor visits.""",
10: """How well will a model predict **new** students?

- **The problem:** judging it on the students it learned from is like studying with the answer key: you'll think you're ready when you aren't.""",
11: """**The fix: 5-fold cross-validation.** Split the data into 5 parts. Fit the model on 4 parts and test it on the 5th. Rotate until every part has been the test once.

- **Why it helps:** every prediction is made on students the model hadn't seen.""",
12: """The prediction error on students the model **hadn't seen** was `r f(mean(cv_rmse), 3)` points, slightly worse than the `r f(sigma(lm(help_intent ~ stigma_post + family_support + condition, data = d)), 3)` it scores on its own training data.

- **What this means:** expect predictions for new students to miss by about `r f(mean(cv_rmse), 1)` points on the 1–7 scale.
- **Why it helps:** that honest number is what you'd actually get with new students.""",
13: """**Garbage in, garbage out.** The bootstrap only resamples what you have.

- **What this means:** it can't fix a biased sample.""",
14: """**Tiny samples and extremes.** With 5 students, or for the maximum of a sample, bootstrap intervals can be badly off.""",
15: """**Respect the design.** When whole **schools** were sampled or randomized, resample (or shuffle) whole schools, not individual students.

- **Why it matters:** otherwise the interval is too narrow, just like an ordinary test that ignores schools.""",
}
