A = [
("With a deck of 52 cards (13 hearts, 4 kings)", r"""
::: {.qformula}
$$P(\text{not } A) = 1 - P(A), \quad P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B), \quad P(A \text{ and } B) = P(A)\,P(B)$$

| Symbol | Means | Cards |
|---|---|---|
| $P(A)$ | probability of event A | P(heart) = 13/52 |
| $P(B)$ | probability of event B | P(king) = 4/52 |
| $P(A \text{ and } B)$ | both happen (the overlap) | king of hearts = 1/52 |
| last rule | only when A and B are **independent** | two coin flips |
:::
"""),
("means \"the probability of A **given that** B is true\"", r"""
::: {.qformula}
$$P(A \mid B) = \frac{P(A \text{ and } B)}{P(B)}$$

| Symbol | Means | Here |
|---|---|---|
| $\mid$ | "given that" | |
| $P(A \mid B)$ | chance of A among only the B cases | P(sought help ∣ CRMHL) = `r f(prop.table(tab, 1)["CRMHL", "1"])` |
| $P(A \text{ and } B)$ | share who are both | CRMHL **and** sought help |
| $P(B)$ | share who are B | CRMHL students |
:::
"""),
("45 + 95 = 140 students screen positive", r"""
::: {.qformula}
$$P(D \mid +) = \frac{P(+ \mid D)\, P(D)}{P(+ \mid D)\,P(D) + P(+ \mid \text{no } D)\,P(\text{no } D)}$$

| Symbol | Means | Here |
|---|---|---|
| $D$ | has depression | |
| $+$ | screens positive | |
| $P(D)$ | base rate: how common it is | 0.05 |
| $P(+ \mid D)$ | sensitivity: catches true cases | 0.90 |
| $P(+ \mid \text{no } D)$ | false-positive rate | 0.10 |
| $P(D \mid +)$ | chance a positive is real | 0.045 ÷ 0.14 = 0.32 |
:::
"""),
("If each student has a 32% chance of seeking help", r"""
::: {.qformula}
$$P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}$$

| Symbol | Means | Here |
|---|---|---|
| $n$ | number of tries | 10 students |
| $k$ | number of yeses you ask about | e.g., 3 |
| $p$ | chance of yes on each try | 0.32 |
| $\binom{n}{k}$ | "n choose k": how many ways to pick which *k* say yes | `choose(10, 3)` = 120 |
:::
"""),
("Any normal curve can be turned into the **standard normal**", r"""
::: {.qformula}
$$z = \frac{x - \mu}{\sigma}, \qquad P(X < x) = \texttt{pnorm(z)}$$

| Symbol | Means | Sleep |
|---|---|---|
| $x$ | a value | 6 hours |
| $\mu$ | the mean of the normal curve | 7.91 |
| $\sigma$ | its standard deviation | 1.19 |
| $z$ | SDs from the mean | −1.61 |
| `pnorm(z)` | share below *x* | `r f(pnorm(-1.61), 3)` |
:::
"""),
]
