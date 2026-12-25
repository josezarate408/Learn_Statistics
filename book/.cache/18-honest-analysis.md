

A p-value is only meaningful if the analysis was decided **before** looking at the results. In practice, researchers make dozens of small choices along the way: which outcome, which students to exclude, which covariates, when to stop collecting. If those choices are steered, even unconsciously, toward $p < .05$, the "significant" results can be mostly noise. This chapter shows how that happens, how to guard against it, and how to communicate results honestly in the real world.

## The garden of forking paths

::: {.box .analogy}
Imagine flipping a coin and calling "heads" only after you see how it lands. You'll be right every time, but it tells you nothing. Choosing your analysis after seeing the data is a quieter version of the same thing.
:::

**p-hacking** means trying analyses until one crosses $p < .05$, then reporting that one. Common forms:

- Measuring several outcomes and reporting only the significant one.
- Trying different exclusion rules ("drop the outliers", "drop the speeders", "keep them").
- Adding or removing covariates.
- Testing subgroups (boys, girls, grade 7 only…) until one "works".
- **Optional stopping**: checking the p-value as data come in and stopping as soon as it's significant.

None of these feels like cheating in the moment. Each seems reasonable. That's what makes it dangerous.

::: {.box .worked}
**Problem.** A researcher can choose: 2 outcomes × 2 outlier rules × 2 covariate sets × 2 subgroups (all / girls only). How many different analyses is that? If each has a 5% false-positive rate and they were independent, what's the chance at least one is "significant" by luck?

1. Number of paths: $2 \times 2 \times 2 \times 2 = 16$.
2. $1 - 0.95^{16} = 1 - 0.44 = 0.56$.

**Answer:** 16 analyses, and better than even odds of a fluke. (Real paths overlap, so the true rate is lower, but still well above 5%.)
:::

## Going fishing

Let's give students a **fake** treatment (a coin flip that does nothing) and test it against 20 different outcomes:

::: {.box .analogy}
It's like throwing darts at a wall and then drawing a bullseye around wherever the dart landed. Test 20 outcomes, then report the one that "worked," and you've drawn the target after the throw.

**Remember:** decide what you'll test before you see the results.
:::



```{.r}
set.seed(18)
fake <- rbinom(nrow(survey), 1, 0.5)
outcomes <- c("stigma_post", "mhl_post", "help_intent", "sleep_hrs", "counselor_visits", "family_support")
sim_outcomes <- replicate(14, rnorm(nrow(survey)))          # 14 more made-up measures
colnames(sim_outcomes) <- paste0("made_up_", 1:14)
all_y <- cbind(survey[, outcomes], sim_outcomes)
pvals <- apply(all_y, 2, function(y) t.test(y ~ fake)$p.value)
round(sort(pvals)[1:3], 3)
```



```{.output}
  made_up_4 help_intent   made_up_8 
      0.038       0.044       0.232 
```



```{.r}
sum(pvals < 0.05)
```



```{.output}
[1] 2
```



::: {.box .code}
Here's what each part does:

- `rbinom(n, 1, 0.5)` flips a coin for each student, giving a fake treatment (1/0) that can't affect anything.
- `outcomes` names 6 real survey columns, and `replicate(14, rnorm(...))` makes 14 more made-up ones. `paste0("made_up_", 1:14)` names them made_up_1 to made_up_14.
- `cbind()` puts all 20 outcomes side by side.
- `apply(all_y, 2, function(y) ...)` runs a t-test on each column (the `2` means "by column") and keeps each p-value.
- The last two lines show the three smallest p-values and count how many fall below 0.05, purely by chance.
:::


With 20 tests of a treatment that does nothing, we expect about one "significant" result by chance (20 × 0.05 = 1). We got two, and one of them is `help_intent`, a real outcome from the survey. A researcher who reported only that test could publish "coin-flip groups differ in willingness to seek help, *p* = .04": a false finding that looks completely ordinary.

::: {.box .worked}
**Problem.** You test a coin-flip "treatment" on 20 outcomes at $\alpha = .05$. How many false positives do you expect? What's the chance of none?

1. Expected: $20 \times 0.05 = 1$.
2. Chance of none: $0.95^{20} = 0.36$.

**Answer:** About 1 expected, and a 64% chance of at least one.
:::

### The familywise error rate

The chance of **at least one** false positive across $m$ independent tests at $\alpha = .05$ is:

::: {.box .analogy}
Each test is like a small chance of rain on one day. Over a single day you'll probably stay dry, but over a 20-day trip you'll almost certainly get wet at least once.

**Remember:** more tests, more chances for at least one false alarm.
:::

$$P(\text{at least one false positive}) = 1 - (1 - 0.05)^m$$



```{.r}
m <- 1:40
ggplot(data.frame(m, p = 1 - 0.95^m), aes(m, p)) + geom_line(colour = blue, linewidth = 1.3) + geom_hline(yintercept = 0.05, linetype = 2, colour = grey) +
  scale_y_continuous(labels = scales::percent) + labs(x = "Number of tests", y = "P(≥ 1 false positive)")
```



![The chance of at least one false positive grows quickly with the number of tests. With 14 tests it passes 50%.](figures/ch18-fwer-1.png)



::: {.box .code}
`m <- 1:40` lists 1 to 40 tests, and `1 - 0.95^m` gives the chance of at least one false positive for each. `scales::percent` shows the y-axis as percentages.
:::


::: {.box .worked}
**Problem.** How many independent tests at $\alpha = .05$ does it take before the chance of at least one false positive passes 50%?

1. Solve $1 - 0.95^m > 0.5$, i.e., $0.95^m < 0.5$.
2. $m > \ln(0.5)/\ln(0.95) = 0.693/0.0513 = 13.5$.



```{.r}
1 - 0.95^c(13, 14)
```



```{.output}
[1] 0.4866579 0.5123250
```



**The code:**

The false-positive formula for 13 and 14 tests.


**Answer:** 14 tests.
:::

### Correcting for multiple comparisons

- **Bonferroni**: test each at $\alpha / m$. Simple but strict.
- **Holm**: a step-by-step version of Bonferroni that is always at least as powerful. A good default.
- **False discovery rate (Benjamini–Hochberg)**: controls the expected **share** of false positives among your discoveries, rather than the chance of any. Useful when you test many things and expect several real effects.

::: {.box .analogy}
Correction is like raising the bar of evidence in a police lineup with many people. With one suspect, a vague match might be enough; with 20 people in the lineup, you need a much stronger match before pointing at anyone.

**Remember:** Bonferroni and Holm protect against any false alarm; Benjamini–Hochberg controls the share of false alarms among your "discoveries."
:::



```{.r}
round(sort(p.adjust(pvals, "holm"))[1:3], 3)
```



```{.output}
  made_up_4 help_intent stigma_post 
      0.753       0.833       1.000 
```



```{.r}
round(sort(p.adjust(pvals, "BH"))[1:3], 3)
```



```{.output}
help_intent   made_up_4 stigma_post 
      0.439       0.439       0.822 
```



::: {.box .code}
`p.adjust()` corrects the 20 p-values (Holm, then Benjamini–Hochberg). `sort()` puts them smallest first, and `[1:3]` shows the three smallest. None survives the correction.
:::


After correction, nothing survives, which is the right answer for a fake treatment.

::: {.box .worked}
**Problem.** Five tests give p = 0.003, 0.012, 0.020, 0.040, 0.300. Which survive (a) Bonferroni, (b) Holm, (c) Benjamini–Hochberg, at .05?

1. (a) Bonferroni: compare each to $0.05/5 = 0.01$. Only **0.003** survives.
2. (b) Holm: sort and compare to $0.05/5, 0.05/4, 0.05/3, \dots$: 0.003 < 0.010 ✓; 0.012 < 0.0125 ✓; 0.020 > 0.0167 ✗, so stop. **Two** survive.
3. (c) BH: compare the $i$-th smallest to $0.05 \times i/5$: 0.003 < 0.01 ✓, 0.012 < 0.02 ✓, 0.020 < 0.03 ✓, 0.040 < 0.04 ✗ (not strictly less), 0.300 ✗. **Three** survive.



```{.r}
p5 <- c(0.003, 0.012, 0.020, 0.040, 0.300)
rbind(bonferroni = p.adjust(p5, "bonferroni"), holm = p.adjust(p5, "holm"), BH = p.adjust(p5, "BH"))
```



```{.output}
            [,1]  [,2]       [,3] [,4] [,5]
bonferroni 0.015 0.060 0.10000000 0.20  1.0
holm       0.015 0.048 0.06000000 0.08  0.3
BH         0.015 0.030 0.03333333 0.05  0.3
```



**The code:**

`rbind()` stacks the three corrections as rows so you can compare them.


**Answer:** Bonferroni 1, Holm 2, BH 3. Adjusted p-values below .05 mark the survivors.
:::

## Optional stopping

A researcher tests after every 10 new students and stops as soon as $p < .05$. With **no real effect**, how often do they "find" one?

::: {.box .analogy}
It's like a sports fan who stops watching the moment their team takes the lead and declares victory. Check often enough and you'll catch a moment when your team is ahead, even if they lose in the end.

**Remember:** fix the sample size in advance (or use a method designed for peeking).
:::



```{.r}
set.seed(5)
peek_once <- function() {
  x <- rnorm(200); g <- rep(0:1, 100)
  for (n in seq(20, 200, by = 10)) if (t.test(x[1:n] ~ g[1:n])$p.value < 0.05) return(TRUE)
  FALSE
}
rate <- mean(replicate(1000, peek_once()))
rate
```



```{.output}
[1] 0.226
```



::: {.box .code}
Here's what each part does:

- `peek_once()` is a homemade function that simulates one study with **no** real effect: 200 random scores and two groups.
- `for (n in seq(20, 200, by = 10))` is a loop. It repeats the next part for n = 20, 30, … 200, each time testing the first n students.
- `if (... < 0.05) return(TRUE)` stops early and reports "significant" as soon as p dips below 0.05. If that never happens, the function returns `FALSE`.
- `mean(replicate(1000, peek_once()))` runs 1,000 such studies and gives the share that falsely "found" an effect.
:::


Instead of 5%, the false-positive rate is about 23%. Peeking is fine **if** you plan for it in advance (sequential designs adjust the thresholds), but not if you just stop when you like the answer.

::: {.box .worked}
**Problem.** A researcher plans 100 students but checks after every 20 and stops at p < .05. With no real effect, why is the false-positive rate above 5%?

1. There are 5 looks (20, 40, 60, 80, 100), each a chance to cross .05.
2. A fluke at any look ends the study as a "success"; later data that would have washed it out never arrive.
3. Simulations (this chapter found about 23% with 19 looks) show the rate grows with the number of looks.

**Answer:** Several looks are several tests. Plan interim looks in advance with stricter thresholds (e.g., p < .016 at each of 3 looks).
:::

## How to stay honest

- **Pre-registration**: write down your hypotheses, outcomes, exclusion rules and analysis plan **before** collecting (or looking at) the data, and post it with a timestamp (for example on the Open Science Framework).
- **Registered reports**: a journal reviews and accepts the plan **before** the results exist, so publication doesn't depend on $p < .05$.
- Separate **confirmatory** (planned) from **exploratory** (found along the way) analyses, and label them. Exploring is fine; presenting exploration as confirmation is not.
- Report **every** outcome and condition you measured, and how many tests you ran.
- **Effect sizes and confidence intervals** over bare p-values.
- **Power analysis** before the study (Chapter 10), so a null result is informative.
- **Share data and code** so others can check and reproduce your work.
- **Multiverse / robustness checks**: show the result under the other reasonable analysis choices too.

::: {.box .analogy}
Preregistration is like a sealed prediction envelope at a magic show: you write down what you'll test before the trick, so nobody can say you changed the plan after seeing the result.

**Remember:** preregister, report everything you tested, and share your code.
:::

::: {.box .fun}
**The replication crisis.** When large teams tried to repeat well-known psychology findings, a large share didn't come out the same way, and the repeated effects were typically much smaller. Small samples, flexible analyses and publication bias (Chapter 1's file drawer) explain much of it. The practices above are the field's response.
:::

::: {.box .worked}
**Problem.** Write a three-line pre-registration for the CRMHL willingness analysis.

1. **Hypothesis**: CRMHL students will report higher willingness to seek help than control students.
2. **Primary analysis**: a multilevel model of willingness on condition with a random intercept for school; α = .05, two-tailed.
3. **Exclusions**: students failing the attention check; no other exclusions. Missing data handled with multiple imputation.

**Answer:** Time-stamp it before looking at outcome data; anything else you try later is labeled "exploratory."
:::

## Statistics in the real world: communicating results

Honest analysis also means honest **communication**.

::: {.box .worked}
**Problem.** A news story says "Students in the program were 40% more likely to seek help." Program: 35% sought help; control: 25%. Is the story accurate? What's a fuller statement?

1. Relative increase: $(0.35 - 0.25)/0.25 = 0.40$ → 40%. Accurate.
2. Absolute increase: $0.35 - 0.25 = 0.10$ → 10 percentage points.

**Answer:** Fuller: "35% vs 25%, a 10-percentage-point increase (40% in relative terms)."
:::

### Absolute versus relative effects

A headline says a program "cuts dropout by 50%". That's a **relative** change. If dropout fell from 2% to 1%, the **absolute** change is 1 percentage point: 1 fewer dropout per 100 students. Both are true; the relative number sounds far more dramatic.

::: {.box .analogy}
A sale that's "50% off" sounds great, until you learn the item cost $2. Relative changes sound big; absolute changes tell you what it means in real life.

**Remember:** always give the absolute change (per 100 people) alongside the relative one.
:::



```{.r}
p_control <- 0.02; p_program <- 0.01
c(relative_reduction = (p_control - p_program) / p_control,
  absolute_reduction = p_control - p_program,
  number_needed_to_treat = 1 / (p_control - p_program))
```



```{.output}
    relative_reduction     absolute_reduction 
                 5e-01                  1e-02 
number_needed_to_treat 
                 1e+02 
```



::: {.box .code}
Store the two dropout rates, then compute the relative reduction, the absolute reduction, and the number of students you'd need to treat to prevent one dropout (1 ÷ absolute reduction).
:::


The **number needed to treat** (NNT) is very intuitive: how many students need the program to prevent one dropout. Here, 100.

::: {.box .worked}
**Problem.** A program cuts chronic absence from 8% to 6%. Compute the relative reduction, absolute reduction and NNT.

1. Relative: $(0.08 - 0.06)/0.08 = 0.25$ → 25%.
2. Absolute: $0.08 - 0.06 = 0.02$ → 2 percentage points.
3. NNT: $1/0.02 = 50$.

**Answer:** "25% fewer absences" sounds big; "50 students served to prevent one chronic absence" is the cost-relevant number.
:::

### Honest graphs

- Bar charts of amounts should start at **zero**; a truncated axis can make a tiny difference look huge.
- Show **uncertainty** (error bars, CIs) and the raw data when you can.
- Don't use dual y-axes or 3D effects that distort comparisons.



```{.r}
mm <- aggregate(help_intent ~ condition, survey, mean)
se <- aggregate(help_intent ~ condition, survey, function(x) sd(x) / sqrt(length(x)))$help_intent
p1 <- ggplot(mm, aes(condition, help_intent)) + geom_col(fill = orange, width = 0.6) + coord_cartesian(ylim = c(4.4, 5.1)) + labs(x = NULL, y = "Willingness", title = "Misleading")
p2 <- ggplot(mm, aes(condition, help_intent)) + geom_col(fill = blue, width = 0.6) + geom_errorbar(aes(ymin = help_intent - 1.96 * se, ymax = help_intent + 1.96 * se), width = 0.15) +
  coord_cartesian(ylim = c(1, 7)) + labs(x = NULL, y = "Willingness (1–7)", title = "Honest")
patchwork::wrap_plots(p1, p2)
```



![The same two means. Left: a y-axis starting at 4.4 makes the difference look enormous. Right: starting at the scale's minimum, with confidence intervals, shows an honest picture.](figures/ch18-axis-1.png)



::: {.box .code}
Here's what each part does:

- `mm` holds each condition's mean, and `se` its standard error (SD ÷ √n).
- `coord_cartesian(ylim = c(4.4, 5.1))` zooms the y-axis, which exaggerates the gap in the first plot.
- The second plot uses the full 1–7 scale and adds 95% CIs (mean ± 1.96 × SE) with `geom_errorbar()`.
- `patchwork::wrap_plots()` puts the two side by side.
:::


::: {.box .worked}
**Problem.** Bars of 62% and 65% are drawn with the axis starting at 60%. How many times taller does the second bar look?

1. Visible heights: $62 - 60 = 2$ and $65 - 60 = 5$.
2. Visual ratio: $5/2 = 2.5$.
3. Real ratio: $65/62 = 1.05$.

**Answer:** It looks 2.5 times bigger but is only 5% bigger. Start bars at 0, or switch to dots with CIs if the zero baseline hides the detail.
:::

### Statistical versus practical significance

With 10,000 students, a difference of 0.05 points can be "highly significant" and still too small to matter to anyone. Always ask: **is it big enough to care about**, and for **whom**? Report the effect size in meaningful units.

::: {.box .analogy}
A bathroom scale that's accurate to 0.01 pounds can reliably show you gained 0.05 pounds. That's real (statistically significant), but nobody should change their life over it (not practically significant).

**Remember:** "significant" means "probably not zero," not "big" or "important."
:::

::: {.box .worked}
**Problem.** With 20,000 students per group, willingness averages 4.50 vs 4.53 (SD 1.3). Is it significant? Does it matter?

1. SE of difference: $1.3 \times \sqrt{2/20000} = 1.3 \times 0.01 = 0.013$.
2. $t = 0.03/0.013 = 2.3$, p ≈ .02 → "significant."
3. $d = 0.03/1.3 = 0.02$ → tiny.

**Answer:** Statistically significant, practically meaningless: 0.03 points on a 1–7 scale.
:::

### Writing the sentence

A good results sentence names the direction, the size in real units, the uncertainty, and the test:

::: {.box .analogy}
A results sentence is like a weather report: what's happening (direction), how much (size, in real units), how sure we are (CI) and the evidence (the test). "Rain, about an inch, 80% chance" beats "the weather changed."

**Remember:** direction, size, uncertainty, test, in plain words.
:::

> Students in CRMHL schools reported more willingness to seek help than students in control schools (about 0.6 points higher on a 1–7 scale, 95% CI 0.4 to 0.8; *d* = 0.47).

Notice how "0.6 points higher on a 1–7 scale" gives readers the unit. Even better, add what that means on the answer labels: "from just above *not sure* to about *somewhat likely*."

Compare: "The program was significant (p < .001)." It tells the reader almost nothing.

::: {.box .worked}
**Problem.** Rewrite "The intervention was significant (p = .004)" using: program mean 3.9, control 3.4 on a 1–5 belonging scale, difference 0.5, 95% CI 0.17 to 0.83, d = 0.45.

**Answer:** "Students in the intervention reported a stronger sense of belonging (M = 3.9) than control students (M = 3.4), a difference of 0.5 points on a 1–5 scale, 95% CI [0.17, 0.83], d = 0.45, p = .004." Direction, size, uncertainty, test.
:::

## Summary

- **p-hacking**: steering analysis choices toward $p < .05$; it produces false findings even without bad intent.
- Running $m$ tests: $P(\ge 1 \text{ false positive}) = 1 - 0.95^m$. Correct with **Holm**, **Bonferroni** or **FDR**.
- **Optional stopping** inflates false positives unless planned.
- Defenses: **pre-registration**, registered reports, labelling exploratory work, reporting everything, effect sizes, power analysis, open data and code, robustness checks.
- Communicate **absolute** as well as relative effects; **NNT** = 1 / absolute risk difference.
- Honest graphs: zero baselines for bars, show uncertainty.
- **Statistical significance ≠ practical importance.** Write results with direction, size, uncertainty and test.
