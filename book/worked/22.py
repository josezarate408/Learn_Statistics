W = {
"Bayes' theorem, again": r"""
**Problem.** Before a study, you think there's a 50% chance a program works. If it works, there's a 60% chance of seeing results this good; if it doesn't, 20%. You see the good results. What's your updated belief?

1. Prior × likelihood: works $0.5 \times 0.6 = 0.30$; doesn't $0.5 \times 0.2 = 0.10$.
2. Total $= 0.30 + 0.10 = 0.40$.
3. Posterior $P(\text{works} \mid \text{data}) = 0.30/0.40 = 0.75$.

**Answer:** Your belief rises from 50% to 75%.
""",
"A first example: what share seek help?": r"""
**Problem.** Start with a flat Beta(1, 1) prior. In a class, 3 of 10 students sought help. What's the posterior? Its mean?

1. Posterior $= \text{Beta}(1 + 3,\; 1 + 10 - 3) = \text{Beta}(4, 8)$.
2. Mean $= a/(a + b) = 4/12 = 0.33$.

**Answer:** Beta(4, 8), centered at 0.33.
""",
"Summarizing the posterior": r"""
**Problem.** Find the 95% credible interval for Beta(4, 8). Then compare with 30 of 100 students, i.e. Beta(31, 71).

```{r}
qbeta(c(0.025, 0.975), 4, 8)
qbeta(c(0.025, 0.975), 31, 71)
```

**Answer:** 0.11 to 0.61 with 10 students; 0.22 to 0.40 with 100. Same 30% rate, but much more certainty with more data.
""",
"Comparing two groups": r"""
**Problem.** Class A: 6 of 10 sought help; class B: 3 of 10. With flat priors, estimate the probability that A's true rate is higher.

```{r}
set.seed(22)
pa <- rbeta(20000, 1 + 6, 1 + 4); pb <- rbeta(20000, 1 + 3, 1 + 7)
mean(pa > pb)
quantile(pa - pb, c(0.025, 0.975))
```

1. Posteriors: A ~ Beta(7, 5), B ~ Beta(4, 8).
2. Draw from both and count how often A's draw is bigger.

**Answer:** About 0.90. The difference is probably positive, but its interval still includes 0: with 10 students per class, we're fairly, not very, sure.
""",
"Choosing priors": r"""
**Problem.** Last year's large survey found 20% of students seek help. Encode it as a Beta(20, 80) prior (worth 100 students) and update with 3 of 10. Compare with the flat-prior result.

1. Informative posterior: Beta(20 + 3, 80 + 7) = Beta(23, 87). Mean $= 23/110 = 0.21$.
2. Flat posterior: Beta(4, 8), mean 0.33.

**Answer:** With only 10 new students, the strong prior dominates (0.21 vs 0.33). With 1,000 new students, both would agree. Always justify your prior and show how much it matters.
""",
"Bayes factors": r"""
**Problem.** Data are 3 times as likely if the program works as if it doesn't ($BF_{10} = 3$). Starting from 50:50 prior odds, what are the posterior odds and probability?

1. Posterior odds = prior odds × BF $= 1 \times 3 = 3$.
2. Probability $= 3/(1 + 3) = 0.75$.

**Answer:** 75%, matching the Bayes' theorem example. $BF = 3$ is only "moderate" evidence; if you started skeptical (1:4 odds), you'd end at $0.25 \times 3 = 0.75$ odds, a probability of only 43%.
""",
"Bayesian models in practice": r"""
**Problem.** You fit a Bayesian regression with 4 MCMC chains. The output shows $\hat{R}$ = 1.00 for the program effect and 1.15 for a school variance. What should you do?

1. $\hat{R}$ near 1.00 means the chains agree → the program effect is trustworthy.
2. $\hat{R}$ = 1.15 means the chains disagree for the school variance → not converged.
3. Fixes: run more iterations, use a more informative prior for the variance, or simplify the model.

**Answer:** Don't report the model until every $\hat{R}$ is below about 1.01.
""",
"Which should you use?": r"""
**Problem.** A pilot with 12 students finds a promising effect, and a previous meta-analysis gives a good guess about its size. A reviewer wants to know "how likely is it that the effect is positive?" Which approach fits?

1. Small sample + real prior information → a Bayesian analysis can use the meta-analysis as the prior.
2. "How likely is the effect positive?" is a direct probability question that a posterior answers and a p-value can't.

**Answer:** Bayesian, with a prior sensitivity check (also show a weakly informative prior) so readers see how much the conclusion depends on it.
""",
}
