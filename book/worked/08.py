W = {
"What is a probability?": r"""
**Problem.** A spinner has 8 equal slices: 3 red, 4 blue, 1 green. What's the probability of (a) red, (b) not blue, (c) purple?

1. (a) Red slices ÷ all slices: $3/8 = 0.375$.
2. (b) Not blue = $1 - P(\text{blue}) = 1 - 4/8 = 0.5$.
3. (c) No purple slices: $0/8 = 0$.

**Answer:** 0.375, 0.5 and 0. Every probability sits between 0 (impossible) and 1 (certain).
""",
"Seeing the long run": r"""
**Problem.** Flip a fair coin 10 times and then 10,000 times in R. How close is the share of heads to 0.5 each time?

```{r}
set.seed(8)
mean(sample(c(0, 1), 10, replace = TRUE))
mean(sample(c(0, 1), 10000, replace = TRUE))
```

**Answer:** With 10 flips the share can easily be 0.3 or 0.7; with 10,000 it lands very close to 0.5. Probability describes the **long run**, not any short streak.
""",
"Probabilities from data": r"""
**Problem.** In the survey, 179 of the 564 students who answered sought help. Estimate the probability that a randomly chosen student sought help, and the expected number in a class of 30.

1. $P(\text{sought help}) \approx 179/564 = 0.317$.
2. Expected in a class of 30: $0.317 \times 30 = 9.5$, so about 9 or 10 students.

**Answer:** About 0.32, or roughly 9–10 students per class of 30.
""",
"The basic rules": r"""
**Problem.** In a school, $P(\text{sport}) = 0.40$, $P(\text{band}) = 0.25$ and $P(\text{both}) = 0.10$. Find (a) $P(\text{no sport})$, (b) $P(\text{sport or band})$, (c) whether sport and band are independent.

1. (a) Complement: $1 - 0.40 = 0.60$.
2. (b) Addition rule: $0.40 + 0.25 - 0.10 = 0.55$. (Subtract "both" so those students aren't counted twice.)
3. (c) If independent, $P(\text{both}) = 0.40 \times 0.25 = 0.10$. It is 0.10 → independent.

**Answer:** 0.60; 0.55; yes, independent.
""",
"Conditional probability": r"""
**Problem.** 200 students: 80 girls (30 sought help) and 120 boys (30 sought help). Find $P(\text{help})$, $P(\text{help} \mid \text{girl})$ and $P(\text{help} \mid \text{boy})$.

| | Sought help | Didn't | Total |
|---|---|---|---|
| Girls | 30 | 50 | 80 |
| Boys | 30 | 90 | 120 |
| Total | 60 | 140 | 200 |

1. $P(\text{help}) = 60/200 = 0.30$.
2. Given girl, look only at the girls' row: $30/80 = 0.375$.
3. Given boy: $30/120 = 0.25$.

**Answer:** 0.30 overall, 0.375 for girls, 0.25 for boys. "Given" means "shrink the table to that row."
""",
"The order matters": r"""
**Problem.** Same table. Find $P(\text{girl} \mid \text{help})$ and compare with $P(\text{help} \mid \text{girl})$.

1. Given help, look only at the "Sought help" column: 60 students, 30 of them girls.
2. $P(\text{girl} \mid \text{help}) = 30/60 = 0.50$.
3. $P(\text{help} \mid \text{girl}) = 0.375$ (from before).

**Answer:** 0.50 vs 0.375. Swapping the order changes the question, and the answer.
""",
"Bayes' theorem and screening tests": r"""
**Problem.** A depression screener catches 90% of students who have depression (sensitivity) and correctly clears 95% of those who don't (specificity). 10% of students have depression. If a student screens positive, what's the chance they actually have it?

Imagine 1,000 students:

1. With depression: $0.10 \times 1000 = 100$. Screen positive: $0.90 \times 100 = 90$.
2. Without: 900. False positives: $0.05 \times 900 = 45$.
3. All positives: $90 + 45 = 135$.
4. $P(\text{depression} \mid +) = 90/135 = 0.67$.

**Answer:** 67%: one in three positives is a false alarm. A positive screen means "follow up," not "diagnosis."
""",
"Probability distributions": r"""
**Problem.** Roll a fair die. List the probability distribution of the result and check it sums to 1.

1. Possible outcomes: 1, 2, 3, 4, 5, 6.
2. Each has probability $1/6 \approx 0.167$.
3. Sum: $6 \times 1/6 = 1$.

**Answer:** A probability distribution lists every possible outcome with its probability, and the probabilities always add to 1.
""",
"The binomial distribution": r"""
**Problem.** Each student independently has a 30% chance of seeking help. In a group of 5, what's the probability that exactly 3 seek help? At least 2?

1. Exactly 3: $\binom{5}{3} (0.3)^3 (0.7)^2 = 10 \times 0.027 \times 0.49 = 0.132$.
2. At least 2 = $1 - P(0) - P(1)$. $P(0) = 0.7^5 = 0.168$; $P(1) = 5 \times 0.3 \times 0.7^4 = 0.360$. So $1 - 0.168 - 0.360 = 0.472$.

```{r}
dbinom(3, size = 5, prob = 0.3)
1 - pbinom(1, size = 5, prob = 0.3)
```

**Answer:** 0.132 for exactly 3; 0.472 for at least 2.
""",
"The Poisson distribution": r"""
**Problem.** A counselor gets on average 2 drop-in visits per hour. What's the chance of (a) no visits in an hour, (b) exactly 2, (c) more than 2?

1. Poisson formula: $P(k) = \dfrac{\lambda^k e^{-\lambda}}{k!}$ with $\lambda = 2$.
2. (a) $P(0) = e^{-2} = 0.135$.
3. (b) $P(2) = \dfrac{4 e^{-2}}{2} = 0.271$.
4. (c) $1 - P(0) - P(1) - P(2) = 1 - 0.135 - 0.271 - 0.271 = 0.323$.

```{r}
dpois(c(0, 2), lambda = 2)
1 - ppois(2, lambda = 2)
```

**Answer:** 0.135, 0.271 and 0.323.
""",
"The normal distribution": r"""
**Problem.** Students' sleep is roughly normal with mean 7.5 hours and SD 1 hour. Sketch it: where is the peak, and where do most students fall?

1. The peak (and the mean and median) is at 7.5.
2. One SD either side: 6.5 to 8.5.
3. Two SDs: 5.5 to 9.5, which covers nearly everyone.

**Answer:** A symmetric bell centered at 7.5 hours, with most students between about 5.5 and 9.5 hours.
""",
"Probabilities are areas": r"""
**Problem.** With sleep ~ Normal(mean 7.5, SD 1), what's the probability that a student sleeps between 6 and 9 hours?

1. The probability is the **area** under the curve between 6 and 9.
2. Area below 9 minus area below 6:

```{r}
pnorm(9, mean = 7.5, sd = 1) - pnorm(6, mean = 7.5, sd = 1)
```

**Answer:** 0.866, so about 87% of students sleep between 6 and 9 hours.
""",
"The 68–95–99.7 rule": r"""
**Problem.** Using the 68–95–99.7 rule with sleep mean 7.5, SD 1, estimate the percentage who sleep (a) between 6.5 and 8.5, (b) more than 8.5, (c) less than 5.5.

1. (a) Within 1 SD: **68%**.
2. (b) Outside 1 SD is 32%, split evenly between the two tails: $32/2 =$ **16%** above 8.5.
3. (c) Outside 2 SD is 5%; half below: **2.5%** below 5.5.

**Answer:** 68%, 16% and 2.5%.
""",
"Chebyshev's guarantee for any shape": r"""
**Problem.** Counselor visits are very skewed, with mean 1.4 and SD 2.4. What's the minimum percentage of students within 2 SDs of the mean?

1. Chebyshev: at least $1 - 1/k^2$ of values lie within $k$ SDs, for **any** shape.
2. $k = 2$: $1 - 1/4 = 0.75$.
3. Range: $1.4 \pm 2 \times 2.4$ = −3.4 to 6.2 visits.

**Answer:** At least 75% of students have between 0 and 6.2 visits. (For normal data it would be 95%; Chebyshev's guarantee is weaker but always holds.)
""",
"Checking whether data look normal": r"""
**Problem.** Eight students' sleep: 5.5, 6, 6.5, 7, 7.5, 8, 8, 9. Do they look normal?

```{r wk-qq8, fig.height=3, fig.width=4}
sl8 <- c(5.5, 6, 6.5, 7, 7.5, 8, 8, 9)
qqnorm(sl8); qqline(sl8)
shapiro.test(sl8)$p.value
```

1. In the Q-Q plot the points hug the line.
2. The Shapiro–Wilk p-value is 0.95, so there's no evidence of non-normality (though with 8 values, the test has little power).

**Answer:** Roughly normal. Trust the plot more than the test, especially for small or very large samples.
""",
"The standard normal and z-scores": r"""
**Problem.** Sleep ~ Normal(7.5, 1). (a) What percentage sleep less than 9 hours? (b) How much sleep puts a student in the top 10%?

1. (a) $z = (9 - 7.5)/1 = 1.5$. Area below $z = 1.5$ is 0.933.
2. (b) The $z$ with 90% below it is 1.28. Convert back: $7.5 + 1.28 \times 1 = 8.78$.

```{r}
pnorm(1.5)
qnorm(0.90, mean = 7.5, sd = 1)
```

**Answer:** 93.3% sleep less than 9 hours; at least 8.78 hours puts you in the top 10%.
""",
"Other distributions you'll meet": r"""
**Problem.** Match each test statistic to its distribution: (a) comparing two means with a small sample; (b) testing whether help-seeking differs across 3 grades (counts in a table); (c) comparing means across 4 groups at once.

1. (a) **t** distribution (Chapter 12).
2. (b) **chi-square** ($\chi^2$) distribution (Chapter 11).
3. (c) **F** distribution (Chapter 13).

**Answer:** t, χ², F. All three come from the normal distribution, and R gives their probabilities with `pt()`, `pchisq()` and `pf()`.
""",
}
