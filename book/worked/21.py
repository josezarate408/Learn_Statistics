W = {
"Missing data: how much, and where?": r"""
**Problem.** 600 students; 36 have no post-test; 29 more skipped the help-seeking items. What percentage of students can be used in a model of help-seeking?

1. Missing help-seeking: $36 + 29 = 65$.
2. Usable: $600 - 65 = 535$, or $535/600 = 89\%$.

**Answer:** 89%. Before deciding whether that's OK, ask **who** the missing 11% are.
""",
"Three kinds of missingness": r"""
**Problem.** Classify each: (a) a server crash deleted a random 5% of surveys; (b) students with lower family support skipped more items, and you measured family support; (c) students with the most stigma skipped the stigma items.

1. (a) Unrelated to anything → **MCAR**.
2. (b) Explained by a measured variable → **MAR**.
3. (c) Depends on the missing value itself → **MNAR**.

**Answer:** MCAR, MAR, MNAR.
""",
"Who is missing?": r"""
**Problem.** Average family support is 3.56 for students who answered the help items and 3.04 for those who skipped. What does that suggest?

1. Difference: $3.56 - 3.04 = 0.52$ points, a sizable gap.
2. Family support is linked to willingness, so skippers probably differ on willingness too.

**Answer:** Data are not MCAR. Complete-case results may look a bit too rosy; include family support in the imputation model.
""",
"What not to do": r"""
**Problem.** Scores: 2, 4, 6, NA, NA. Fill the NAs with the mean and compare the SD before and after.

1. Mean of observed: $(2 + 4 + 6)/3 = 4$. SD of observed: 2.
2. After mean imputation: 2, 4, 6, 4, 4. SD $= \sqrt{(4 + 0 + 4 + 0 + 0)/4} = \sqrt{2} = 1.41$.

```{r}
sd(c(2, 4, 6)); sd(c(2, 4, 6, 4, 4))
```

**Answer:** The SD shrinks from 2 to 1.41. Mean imputation makes data look less variable, and results more certain, than they are.
""",
"Multiple imputation": r"""
**Problem.** Three imputed data sets give program effects 5.2, 4.9 and 5.4, each with SE 0.20 (so variance 0.04). Pool them with Rubin's rules.

1. Pooled estimate: $(5.2 + 4.9 + 5.4)/3 = 5.17$.
2. Within-imputation variance $W = 0.04$.
3. Between-imputation variance $B$ = variance of 5.2, 4.9, 5.4 = 0.063.
4. Total variance $T = W + (1 + 1/3)B = 0.04 + 1.333 \times 0.063 = 0.124$. SE $= \sqrt{0.124} = 0.35$.

**Answer:** Estimate 5.17, SE 0.35, larger than any single data set's 0.20, because it includes the uncertainty about the missing values.
""",
"Measurement reliability: is the measure consistent?": r"""
**Problem.** Four students answer a 3-item scale:

| Student | Item 1 | Item 2 | Item 3 | Total |
|---|---|---|---|---|
| 1 | 4 | 3 | 4 | 11 |
| 2 | 5 | 4 | 5 | 14 |
| 3 | 3 | 3 | 2 | 8 |
| 4 | 4 | 5 | 4 | 13 |

Compute Cronbach's alpha.

1. Item variances: 0.667, 0.917, 1.583. Sum = 3.167.
2. Variance of totals (11, 14, 8, 13): 7.0.
3. $\alpha = \dfrac{3}{2}\left(1 - \dfrac{3.167}{7.0}\right) = 1.5 \times 0.548 = 0.82$.

```{r}
items3 <- data.frame(i1 = c(4, 5, 3, 4), i2 = c(3, 4, 3, 5), i3 = c(4, 5, 2, 4))
psych::alpha(items3)$total$raw_alpha
```

**Answer:** α = 0.82, good internal consistency.
""",
"Validity: does it measure the right thing?": r"""
**Problem.** A new stigma scale correlates −0.44 with willingness to seek help, 0.70 with an established stigma scale, and −0.03 with sleep. Label each as validity evidence.

1. 0.70 with another stigma scale → **convergent** validity.
2. −0.44 with willingness, as theory predicts → **predictive/criterion** validity.
3. −0.03 with sleep, which theory says is unrelated → **discriminant** validity.

**Answer:** All three support construct validity.
""",
"Factor analysis and latent variables": r"""
**Problem.** Standardized loadings are 0.72, 0.72, 0.71 and 0.76. For item 4, how much of its variance does the factor explain, and how much is unique error?

1. Explained: $0.76^2 = 0.58$, or 58%.
2. Unique (error + item-specific): $1 - 0.58 = 0.42$.

**Answer:** 58% of item 4's variance comes from latent stigma, 42% from other things. Loadings above about 0.5 are usually considered solid.
""",
"Structural equation modeling (SEM)": r"""
**Problem.** Paths: program → stigma, a = −0.43; stigma → willingness, b = −0.91; direct program → willingness, c = 0.22. Compute the indirect and total effects.

1. Indirect $= a \times b = (-0.43)(-0.91) = 0.39$.
2. Total $= c + a b = 0.22 + 0.39 = 0.61$.
3. Share through stigma: $0.39/0.61 = 64\%$.

**Answer:** The program raises willingness by about 0.61 points in total, roughly two-thirds of it through lower stigma (if the model's causal assumptions hold).
""",
}
