W = {
"Testing one proportion": r"""
**Problem.** Nationally, 25% of students seek help. In your sample of 100, 36 did. Is your school different?

1. $H_0$: $p = 0.25$. Sample: $\hat{p} = 0.36$.
2. SE under $H_0$: $\sqrt{0.25 \times 0.75 / 100} = \sqrt{0.001875} = 0.0433$.
3. $z = (0.36 - 0.25)/0.0433 = 2.54$.
4. Two-tailed p for $z = 2.54$: about 0.011.

```{r}
prop.test(36, 100, p = 0.25, correct = FALSE)$p.value
```

**Answer:** p = 0.011: your school's 36% is significantly higher than 25%.
""",
"Comparing two proportions": r"""
**Problem.** 45 of 100 CRMHL students and 30 of 100 control students sought help. Is the difference significant?

1. Proportions: 0.45 and 0.30; difference 0.15.
2. Pooled proportion: $(45 + 30)/200 = 0.375$.
3. SE: $\sqrt{0.375 \times 0.625 \times (1/100 + 1/100)} = \sqrt{0.0046875} = 0.0685$.
4. $z = 0.15/0.0685 = 2.19$, two-tailed p ≈ 0.028.

```{r}
prop.test(c(45, 30), c(100, 100), correct = FALSE)$p.value
```

**Answer:** p = 0.028. CRMHL students sought help 15 percentage points more often.
""",
"The chi-square idea: observed versus expected": r"""
**Problem.** You expect 20 students in each of 3 clubs, but observe 25, 20 and 15. Compute $\chi^2$.

1. Formula: $\chi^2 = \sum \dfrac{(O - E)^2}{E}$.
2. Club 1: $(25 - 20)^2/20 = 25/20 = 1.25$.
3. Club 2: $(20 - 20)^2/20 = 0$.
4. Club 3: $(15 - 20)^2/20 = 1.25$.
5. Total: $1.25 + 0 + 1.25 = 2.5$.

**Answer:** $\chi^2 = 2.5$. Bigger values mean observed counts are further from what we expected.
""",
"Goodness of fit: does the sample match?": r"""
**Problem.** A district is 50% grade 6, 30% grade 7, 20% grade 8. Your sample of 60 has 30, 20 and 10. Does it match?

1. Expected: $0.5 \times 60 = 30$, $0.3 \times 60 = 18$, $0.2 \times 60 = 12$.
2. $\chi^2 = 0^2/30 + 2^2/18 + (-2)^2/12 = 0 + 0.222 + 0.333 = 0.556$.
3. df = categories − 1 = 2. p ≈ 0.76.

```{r}
chisq.test(c(30, 20, 10), p = c(0.5, 0.3, 0.2))
```

**Answer:** p = 0.76: the sample matches the district's grade mix well.
""",
"Test of independence: are two variables related?": r"""
**Problem.** Is condition related to seeking help?

| | Sought help | Didn't | Total |
|---|---|---|---|
| CRMHL | 30 | 10 | 40 |
| Control | 20 | 40 | 60 |
| Total | 50 | 50 | 100 |

1. Expected count = row total × column total ÷ grand total. CRMHL–yes: $40 \times 50/100 = 20$; CRMHL–no: 20; control–yes: $60 \times 50/100 = 30$; control–no: 30.
2. $\chi^2 = \dfrac{(30-20)^2}{20} + \dfrac{(10-20)^2}{20} + \dfrac{(20-30)^2}{30} + \dfrac{(40-30)^2}{30} = 5 + 5 + 3.33 + 3.33 = 16.67$.
3. df $= (2 - 1)(2 - 1) = 1$. p < .001.

```{r}
tab11 <- matrix(c(30, 20, 10, 40), nrow = 2, dimnames = list(c("CRMHL", "control"), c("yes", "no")))
chisq.test(tab11, correct = FALSE)
```

**Answer:** $\chi^2(1) = 16.67$, p < .001: help-seeking depends on condition.
""",
"Which cells matter?": r"""
**Problem.** For the table above, which cells drive the result?

```{r}
tab11 <- matrix(c(30, 20, 10, 40), nrow = 2, dimnames = list(c("CRMHL", "control"), c("yes", "no")))
round(chisq.test(tab11, correct = FALSE)$stdres, 2)
```

1. Standardized residuals beyond about ±2 mark cells that differ a lot from expected.
2. CRMHL–yes is +4.08 (far more than expected); control–yes is −4.08 (far fewer).

**Answer:** CRMHL students sought help much more than expected, control students much less.
""",
"How strong is the relationship?": r"""
**Problem.** Compute Cramér's V for $\chi^2 = 16.67$, $N = 100$, in a 2 × 2 table.

1. $V = \sqrt{\dfrac{\chi^2}{N \times (k - 1)}}$, where $k$ is the smaller of rows or columns (here 2).
2. $V = \sqrt{16.67 / (100 \times 1)} = \sqrt{0.1667} = 0.41$.

**Answer:** V = 0.41, a fairly strong association (about 0.1 small, 0.3 medium, 0.5 large for 2 × 2 tables).
""",
"Assumptions and alternatives": r"""
**Problem.** A small pilot: CRMHL 4 of 5 sought help, control 1 of 5. Can you use chi-square?

1. Expected counts: each cell is $5 \times 5/10 = 2.5$, all below 5.
2. Chi-square's approximation breaks down, so use **Fisher's exact test**.

```{r}
fisher.test(matrix(c(4, 1, 1, 4), nrow = 2))$p.value
```

**Answer:** p = 0.21. Despite 80% vs 20%, five students per group is too few to be confident.
""",
}
