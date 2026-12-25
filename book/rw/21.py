R = {
2: """Only **`r pc(mean(complete.cases(survey)))`** of students have every answer.

- **The problem:** dropping everyone with any gap ("complete-case analysis") would throw away `r round(100 * (1 - mean(complete.cases(survey))))`% of the sample, and maybe not a random `r round(100 * (1 - mean(complete.cases(survey))))`%.""",
6: """Students who skipped had **less family support**.

- **What this means:** the gaps aren't pure chance, but they're linked to something we **measured**. That points toward **MAR**.
- **Why it helps:** MAR is fixable, as long as we use family support when filling the gaps.""",
8: """The class looks full, but everyone looks more alike: the SD drops from `r f(sd(x, na.rm = TRUE), 3)` to `r f(sd(x_mean), 3)`.

- **The problem:** correlations weaken, and results look **more certain than they are**.""",
10: """The spread **between** the 20 answers captures our uncertainty about the missing values.

- **What this means:** standard errors stay honest. Here the program effect on willingness is `r f(summary(pooled)$estimate[2])` (standard error `r f(summary(pooled)$std.error[2])`) after imputation.
- **Why it helps:** we keep every student and still get honest uncertainty.""",
12: """**Cronbach's alpha** sums up how much the items agree. Ours is **α = `r f(a$total$raw_alpha)`**.

- **What this means:** the four items mostly agree, so their average is a trustworthy stigma score (about .70 or above is usually acceptable).
- **Watch out:** above .90 can mean the items are near-copies of each other.""",
16: """**Fit indices** say whether one factor explains how the items go together. Ours: CFI = `r f(fm["cfi"], 3)` (good above .95), SRMR = `r f(fm["srmr"], 3)` (good below .08), RMSEA = `r f(fm["rmsea"], 3)`.

- **What this means:** the one-factor model fits very well: one hidden "stigma" explains all four answers.
- **Watch out:** with only 4 items, RMSEA is unreliable, so lean on CFI and SRMR (see the assumptions card).""",
18: """Follow the dominoes. **a** is negative: the program **lowers** stigma. **b** is negative: more stigma means less willingness, so **less** stigma means **more** willingness.

Two "downs" make an "up": **indirect effect** = a × b = `r f(ps["a", "est"])` × `r f(ps["b", "est"])` = **`r f(ps["indirect", "est"])`**, 95% confidence interval [`r f(ps["indirect", "ci.lower"])`, `r f(ps["indirect", "ci.upper"])`].

- **What this means:** part of the program's effect on willingness travels through lowering stigma.""",
}
