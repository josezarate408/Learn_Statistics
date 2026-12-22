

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

## Going fishing

Let's give students a **fake** treatment (a coin flip that does nothing) and test it against 20 different outcomes:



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



With 20 tests of a treatment that does nothing, we expect about one "significant" result by chance (20 × 0.05 = 1). We got two, and one of them is `help_intent`, a real outcome from the survey. A researcher who reported only that test could publish "coin-flip groups differ in willingness to seek help, *p* = .04": a false finding that looks completely ordinary.

### The familywise error rate

The chance of **at least one** false positive across $m$ independent tests at $\alpha = .05$ is:

$$P(\text{at least one false positive}) = 1 - (1 - 0.05)^m$$



```{.r}
m <- 1:40
ggplot(data.frame(m, p = 1 - 0.95^m), aes(m, p)) + geom_line(colour = blue, linewidth = 1.3) + geom_hline(yintercept = 0.05, linetype = 2, colour = grey) +
  scale_y_continuous(labels = scales::percent) + labs(x = "Number of tests", y = "P(≥ 1 false positive)")
```



![The chance of at least one false positive grows quickly with the number of tests. With 14 tests it passes 50%.](figures/ch18-fwer-1.png)



### Correcting for multiple comparisons

- **Bonferroni**: test each at $\alpha / m$. Simple but strict.
- **Holm**: a step-by-step version of Bonferroni that is always at least as powerful. A good default.
- **False discovery rate (Benjamini–Hochberg)**: controls the expected **share** of false positives among your discoveries, rather than the chance of any. Useful when you test many things and expect several real effects.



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



After correction, nothing survives, which is the right answer for a fake treatment.

## Optional stopping

A researcher tests after every 10 new students and stops as soon as $p < .05$. With **no real effect**, how often do they "find" one?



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



Instead of 5%, the false-positive rate is about 23%. Peeking is fine **if** you plan for it in advance (sequential designs adjust the thresholds), but not if you just stop when you like the answer.

## How to stay honest

- **Pre-registration**: write down your hypotheses, outcomes, exclusion rules and analysis plan **before** collecting (or looking at) the data, and post it with a timestamp (for example on the Open Science Framework).
- **Registered reports**: a journal reviews and accepts the plan **before** the results exist, so publication doesn't depend on $p < .05$.
- Separate **confirmatory** (planned) from **exploratory** (found along the way) analyses, and label them. Exploring is fine; presenting exploration as confirmation is not.
- Report **every** outcome and condition you measured, and how many tests you ran.
- **Effect sizes and confidence intervals** over bare p-values.
- **Power analysis** before the study (Chapter 10), so a null result is informative.
- **Share data and code** so others can check and reproduce your work.
- **Multiverse / robustness checks**: show the result under the other reasonable analysis choices too.

::: {.box .fun}
**The replication crisis.** When large teams tried to repeat well-known psychology findings, a large share didn't come out the same way, and the repeated effects were typically much smaller. Small samples, flexible analyses and publication bias (Chapter 1's file drawer) explain much of it. The practices above are the field's response.
:::

## Statistics in the real world: communicating results

Honest analysis also means honest **communication**.

### Absolute versus relative effects

A headline says a program "cuts dropout by 50%". That's a **relative** change. If dropout fell from 2% to 1%, the **absolute** change is 1 percentage point: 1 fewer dropout per 100 students. Both are true; the relative number sounds far more dramatic.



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



The **number needed to treat** (NNT) is very intuitive: how many students need the program to prevent one dropout. Here, 100.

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



### Statistical versus practical significance

With 10,000 students, a difference of 0.05 points can be "highly significant" and still too small to matter to anyone. Always ask: **is it big enough to care about**, and for **whom**? Report the effect size in meaningful units.

### Writing the sentence

A good results sentence names the direction, the size in real units, the uncertainty, and the test:

> Students in CRMHL schools reported more willingness to seek help than students in control schools (about 0.6 points higher on a 1–7 scale, 95% CI 0.4 to 0.8; *d* = 0.47).

Compare: "The program was significant (p < .001)." It tells the reader almost nothing.

## Summary

- **p-hacking**: steering analysis choices toward $p < .05$; it produces false findings even without bad intent.
- Running $m$ tests: $P(\ge 1 \text{ false positive}) = 1 - 0.95^m$. Correct with **Holm**, **Bonferroni** or **FDR**.
- **Optional stopping** inflates false positives unless planned.
- Defenses: **pre-registration**, registered reports, labelling exploratory work, reporting everything, effect sizes, power analysis, open data and code, robustness checks.
- Communicate **absolute** as well as relative effects; **NNT** = 1 / absolute risk difference.
- Honest graphs: zero baselines for bars, show uncertainty.
- **Statistical significance ≠ practical importance.** Write results with direction, size, uncertainty and test.
