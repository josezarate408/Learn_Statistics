## Summary

- A **probability** runs from 0 to 1, and p(not E) = 1 − p(E). Odds of "a to b against" mean p(E) = b ÷ (a + b).
- **Theoretical** probability counts equally likely outcomes; **empirical** probability uses past relative frequency; **subjective** probability is personal judgment.
- **Outcome trees** (in R, `expand.grid()`) list every outcome; `choose()` and `factorial()` count them quickly. Sampling **without replacement** changes the odds on later draws.
- **Addition theorem:** p(A or B) = p(A) + p(B) − p(A and B). If A and B can't both happen, drop the last term.
- **Multiplication theorem:** p(A and B) = p(A) × p(B | A). If A and B are **independent**, p(B | A) = p(B). Help-seeking wasn't independent of program: .39 in CRMHL schools vs .25 in control.
- A **probability distribution** lists every value with its probability. The **binomial** (`dbinom()`) counts successes in N trials; with many trials a **normal curve** approximates it, using areas.
