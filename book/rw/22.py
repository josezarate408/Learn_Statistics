R = {
1: """You're new at a school and guess the cafeteria serves pizza about **one day in five** (your **prior**). Then you see pizza **three days in a row** (the **data**).

- **What this means:** you don't jump to "pizza every day," but you revise your guess upward (your **posterior**).
- **Why it helps:** that's exactly how Bayesian statistics works: start with a belief, then update it with data.""",
2: """That's Bayes' theorem: **posterior** ∝ **likelihood** × **prior**.

- **Likelihood:** how well each possible value explains the data.
- **Prior:** what you believed before.
- **What this means:** your new belief combines both.""",
3: """Example: you think there's a 50% chance a program works. Good results are 60% likely if it works, and 20% likely if it doesn't. You see good results:

- works: 0.5 × 0.6 = 0.30; doesn't: 0.5 × 0.2 = 0.10;
- **P(works) = 0.30 ÷ 0.40 = 75%**.
- **What this means:** the good results raised your belief from 50% to 75%.""",
5: """With `r n` students, both priors end up in nearly the same place: a tall, narrow posterior around `r pc(a_post / (a_post + b_post))`.

- **What this means:** with this much data, your starting belief hardly matters. The data did the talking.""",
6: """The middle 95% of the posterior is a **95% credible interval**: [`r pc(qbeta(0.025, a_post, b_post))`, `r pc(qbeta(0.975, a_post, b_post))`].

- **What this means:** given the data and prior, there's a **95% probability** that the true share is in this range.
- **Why it helps:** it means exactly what it sounds like, which a confidence interval doesn't quite.""",
10: """**Priors matter most when data are scarce.** Say last year's big survey suggests about 20% (worth 100 students), and your new data are 3 of 10.

- **What this means:** with only 10 students, the strong prior wins. With 1,000, the data would take over and both would agree.
- **Why it matters:** always check how much your prior is steering the answer.""",
11: """A **Bayes factor** scores two hypotheses like two weather forecasters: which one predicted the data better?

- **What this means:** BF = 10 means the data were 10 times more likely under one hypothesis than the other.
- **Why it helps:** unlike a p-value, it can also show evidence **for** "no effect." """,
13: ("For real models there's no neat formula, so software uses **MCMC**: a random walk that produces thousands of draws from the posterior, like mapping a dark room by walking around with a flashlight and noting where you spend the most time.\n\n- **What this means:** you get a big pile of believable values, just like the 20,000 draws on Page 3.\n\nThe **brms** package fits Bayesian versions of everything in this book with formulas you already know:\n\n`brm(help_intent ~ condition + (1 | school_id), data = survey)`\n\nCheck that the chains **converged**: every R-hat close to 1.00.", None),
}
