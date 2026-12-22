W = {
"Nested data": r"""
**Problem.** A study has 8 classrooms with 25 students each, and the new curriculum was assigned to 4 whole classrooms. How many students are there, and how many units were randomized?

1. Students: $8 \times 25 = 200$.
2. Randomized units: the **8 classrooms** (4 per condition).

**Answer:** 200 students, but only 8 randomized units. For the curriculum effect, you have much less information than "200" suggests.
""",
"How similar are students in the same school?": r"""
**Problem.** A random-intercept model gives school variance 0.03 and student variance 0.45. Compute the ICC.

1. ICC $= 0.03/(0.03 + 0.45) = 0.03/0.48 = 0.0625$.

**Answer:** About 6% of the variation lies between schools. Two students from the same school are slightly more alike than two from different schools.
""",
"The design effect": r"""
**Problem.** With ICC = 0.0625 and 25 students per school, 500 students in total, compute the design effect and effective sample size.

1. DEFF $= 1 + (25 - 1) \times 0.0625 = 1 + 1.5 = 2.5$.
2. Effective n $= 500/2.5 = 200$.
3. SEs from ordinary regression are too small by $\sqrt{2.5} = 1.58$.

**Answer:** The 500 clustered students are worth about 200 independent ones.
""",
"The multilevel model": r"""
**Problem.** The model is: stigma $= 2.86 - 0.42 \times \text{CRMHL} + u_{\text{school}} + e$. School S07 is a control school with $u = +0.15$. Predict the average stigma in S07, and in a CRMHL school with $u = -0.10$.

1. S07: $2.86 + 0.15 = 3.01$.
2. CRMHL school: $2.86 - 0.42 - 0.10 = 2.34$.

**Answer:** 3.01 and 2.34. Fixed effects give the average pattern; each school's random effect shifts it up or down.
""",
"Compare with ordinary regression": r"""
**Problem.** Ordinary regression gives SE = 0.058 for the program effect (−0.42). A multilevel model gives SE = 0.092. Compute both t values, and the p-value for the multilevel one with 18 df.

1. OLS: $t = -0.42/0.058 = -7.2$.
2. Multilevel: $t = -0.42/0.092 = -4.6$.

```{r}
2 * pt(-4.6, df = 18)
```

**Answer:** p ≈ .0002 with the honest SE. Still significant, but OLS claimed far more certainty than 20 schools can give.
""",
"Shrinkage: borrowing strength": r"""
**Problem.** Overall mean stigma is 2.7; school variance $\tau^2 = 0.03$, student variance $\sigma^2 = 0.45$. School A (30 students) has raw mean 2.4; School B (5 students) has raw mean 2.2. Compute each school's shrunken estimate.

1. Weight on the school's own mean $= \tau^2/(\tau^2 + \sigma^2/n)$.
2. A: $0.03/(0.03 + 0.45/30) = 0.03/0.045 = 0.67$. Estimate $= 0.67(2.4) + 0.33(2.7) = 2.50$.
3. B: $0.03/(0.03 + 0.45/5) = 0.03/0.12 = 0.25$. Estimate $= 0.25(2.2) + 0.75(2.7) = 2.575$.

**Answer:** A → 2.50; B → 2.58. B looked lowest, but with only 5 students its estimate is pulled most of the way back to the average.
""",
"Random slopes": r"""
**Problem.** A model has an average slope of 0.50 for baseline → follow-up stigma, with a random-slope SD of 0.20 across schools. Between what values do about 95% of schools' slopes fall?

1. $0.50 \pm 2 \times 0.20$.
2. $= 0.10$ to $0.90$.

**Answer:** Roughly 0.1 to 0.9: in some schools baseline predicts follow-up weakly, in others strongly. In R: `lmer(y ~ x + (1 + x | school))`.
""",
"More uses of multilevel models": r"""
**Problem.** A student's family support is 4.0; their school's average is 3.2; the district average is 3.5. Split their score into a between-school part and a within-school part (group-mean centering).

1. Within-school: $4.0 - 3.2 = +0.8$ (above their school's average).
2. Between-school: $3.2 - 3.5 = -0.3$ (their school is below the district average).

**Answer:** +0.8 within, −0.3 between. Putting both in a model tells you whether having **more support than your classmates** matters differently from attending a **high-support school**.
""",
"Reporting": r"""
**Problem.** Write the results using ICC = .05, b = −0.42, SE = 0.09, t(18) = −4.60, p < .001.

**Answer:** "A linear mixed model with a random intercept for school (ICC = .05) showed lower post-program stigma in CRMHL schools than in control schools, *b* = −0.42, *SE* = 0.09, *t*(18) = −4.60, *p* < .001."
""",
}
