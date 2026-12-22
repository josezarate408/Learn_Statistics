W = {
"The garden of forking paths": r"""
**Problem.** A researcher can choose: 2 outcomes × 2 outlier rules × 2 covariate sets × 2 subgroups (all / girls only). How many different analyses is that? If each has a 5% false-positive rate and they were independent, what's the chance at least one is "significant" by luck?

1. Number of paths: $2 \times 2 \times 2 \times 2 = 16$.
2. $1 - 0.95^{16} = 1 - 0.44 = 0.56$.

**Answer:** 16 analyses, and better than even odds of a fluke. (Real paths overlap, so the true rate is lower, but still well above 5%.)
""",
"Going fishing": r"""
**Problem.** You test a coin-flip "treatment" on 20 outcomes at $\alpha = .05$. How many false positives do you expect? What's the chance of none?

1. Expected: $20 \times 0.05 = 1$.
2. Chance of none: $0.95^{20} = 0.36$.

**Answer:** About 1 expected, and a 64% chance of at least one.
""",
"The familywise error rate": r"""
**Problem.** How many independent tests at $\alpha = .05$ does it take before the chance of at least one false positive passes 50%?

1. Solve $1 - 0.95^m > 0.5$, i.e., $0.95^m < 0.5$.
2. $m > \ln(0.5)/\ln(0.95) = 0.693/0.0513 = 13.5$.

```{r}
1 - 0.95^c(13, 14)
```

**Answer:** 14 tests.
""",
"Correcting for multiple comparisons": r"""
**Problem.** Five tests give p = 0.003, 0.012, 0.020, 0.040, 0.300. Which survive (a) Bonferroni, (b) Holm, (c) Benjamini–Hochberg, at .05?

1. (a) Bonferroni: compare each to $0.05/5 = 0.01$. Only **0.003** survives.
2. (b) Holm: sort and compare to $0.05/5, 0.05/4, 0.05/3, \dots$: 0.003 < 0.010 ✓; 0.012 < 0.0125 ✓; 0.020 > 0.0167 ✗, so stop. **Two** survive.
3. (c) BH: compare the $i$-th smallest to $0.05 \times i/5$: 0.003 < 0.01 ✓, 0.012 < 0.02 ✓, 0.020 < 0.03 ✓, 0.040 < 0.04 ✗ (not strictly less), 0.300 ✗. **Three** survive.

```{r}
p5 <- c(0.003, 0.012, 0.020, 0.040, 0.300)
rbind(bonferroni = p.adjust(p5, "bonferroni"), holm = p.adjust(p5, "holm"), BH = p.adjust(p5, "BH"))
```

**Answer:** Bonferroni 1, Holm 2, BH 3. Adjusted p-values below .05 mark the survivors.
""",
"Optional stopping": r"""
**Problem.** A researcher plans 100 students but checks after every 20 and stops at p < .05. With no real effect, why is the false-positive rate above 5%?

1. There are 5 looks (20, 40, 60, 80, 100), each a chance to cross .05.
2. A fluke at any look ends the study as a "success"; later data that would have washed it out never arrive.
3. Simulations (this chapter found about 23% with 19 looks) show the rate grows with the number of looks.

**Answer:** Several looks are several tests. Plan interim looks in advance with stricter thresholds (e.g., p < .016 at each of 3 looks).
""",
"How to stay honest": r"""
**Problem.** Write a three-line pre-registration for the CRMHL willingness analysis.

1. **Hypothesis**: CRMHL students will report higher willingness to seek help than control students.
2. **Primary analysis**: a multilevel model of willingness on condition with a random intercept for school; α = .05, two-tailed.
3. **Exclusions**: students failing the attention check; no other exclusions. Missing data handled with multiple imputation.

**Answer:** Time-stamp it before looking at outcome data; anything else you try later is labeled "exploratory."
""",
"Statistics in the real world: communicating results": r"""
**Problem.** A news story says "Students in the program were 40% more likely to seek help." Program: 35% sought help; control: 25%. Is the story accurate? What's a fuller statement?

1. Relative increase: $(0.35 - 0.25)/0.25 = 0.40$ → 40%. Accurate.
2. Absolute increase: $0.35 - 0.25 = 0.10$ → 10 percentage points.

**Answer:** Fuller: "35% vs 25%, a 10-percentage-point increase (40% in relative terms)."
""",
"Absolute versus relative effects": r"""
**Problem.** A program cuts chronic absence from 8% to 6%. Compute the relative reduction, absolute reduction and NNT.

1. Relative: $(0.08 - 0.06)/0.08 = 0.25$ → 25%.
2. Absolute: $0.08 - 0.06 = 0.02$ → 2 percentage points.
3. NNT: $1/0.02 = 50$.

**Answer:** "25% fewer absences" sounds big; "50 students served to prevent one chronic absence" is the cost-relevant number.
""",
"Honest graphs": r"""
**Problem.** Bars of 62% and 65% are drawn with the axis starting at 60%. How many times taller does the second bar look?

1. Visible heights: $62 - 60 = 2$ and $65 - 60 = 5$.
2. Visual ratio: $5/2 = 2.5$.
3. Real ratio: $65/62 = 1.05$.

**Answer:** It looks 2.5 times bigger but is only 5% bigger. Start bars at 0, or switch to dots with CIs if the zero baseline hides the detail.
""",
"Statistical versus practical significance": r"""
**Problem.** With 20,000 students per group, willingness averages 4.50 vs 4.53 (SD 1.3). Is it significant? Does it matter?

1. SE of difference: $1.3 \times \sqrt{2/20000} = 1.3 \times 0.01 = 0.013$.
2. $t = 0.03/0.013 = 2.3$, p ≈ .02 → "significant."
3. $d = 0.03/1.3 = 0.02$ → tiny.

**Answer:** Statistically significant, practically meaningless: 0.03 points on a 1–7 scale.
""",
"Writing the sentence": r"""
**Problem.** Rewrite "The intervention was significant (p = .004)" using: program mean 3.9, control 3.4 on a 1–5 belonging scale, difference 0.5, 95% CI 0.17 to 0.83, d = 0.45.

**Answer:** "Students in the intervention reported a stronger sense of belonging (M = 3.9) than control students (M = 3.4), a difference of 0.5 points on a 1–5 scale, 95% CI [0.17, 0.83], d = 0.45, p = .004." Direction, size, uncertainty, test.
""",
}
