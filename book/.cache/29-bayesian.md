
Everything so far has been **frequentist**: a p-value describes how surprising the data would be **if** nothing were going on. **Bayesian** statistics treats probability as **how strongly you believe something**, and updates those beliefs as data arrive. It answers the question people often wish p-values answered: "what's the chance the program works?" Here it is in six illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** start with a **prior** belief, combine it with the **data**, and get a **posterior**: a whole distribution of believable values. Then make direct statements like "there's a 99.9% chance the program helps."
:::

::: {.qprev}
Chapter 29 finished the frequentist toolkit. The final chapter shows another way: Bayesian statistics.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| p-value (*p*) | how often luck alone would give a result at least this big if nothing were going on. Small (below .05) = luck is a poor explanation. |
| CI (confidence interval) | a range of believable values for the true effect, usually 95%. |
:::












::: {.qproblem}
**How sure can we be that the CRMHL program raises help-seeking, stated as a direct probability?**
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** Instead of a p-value, how strongly should the data change our belief that the program helps?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `sought_help`: whether the student actually went for help. *Coded:* 0 = no, 1 = yes
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition | sought_help| help_intent|
|:----------|:---------|-----------:|-----------:|
|ID001      |control   |           0|           4|
|ID002      |control   |           1|           5|
|ID003      |control   |          NA|          NA|
|ID004      |control   |           0|           4|
|ID061      |CRMHL     |           0|           5|
|ID062      |CRMHL     |           0|           5|
|ID063      |CRMHL     |           0|           3|
|ID064      |CRMHL     |           1|           7|


:::

## Page 1: Updating a belief

::: {.qwords}
**New words on this page**

- **Posterior:** In Bayesian statistics, what you believe after combining the prior with the data.
:::

:::: {.qpage}
::: {.qstep}
You're new at a school and guess the cafeteria serves pizza about **one day in five** (your **prior**). Then you see pizza **three days in a row** (the **data**). You don't jump to "pizza every day," but you revise your guess upward (your **posterior**). This helps because that's exactly how Bayesian statistics works: start with a belief, then update it with data.

:::

::: {.qstep}
That's Bayes' theorem: **posterior** ∝ **likelihood** × **prior**.

- **Likelihood:** how well each possible value explains the data.
- **Prior:** what you believed before.

Your new belief combines both.

:::

::: {.qformula}
$$P(\theta \mid \text{data}) = \frac{P(\text{data} \mid \theta)\, P(\theta)}{P(\text{data})}$$

| Symbol | Means | In the example |
|---|---|---|
| $\theta$ | "theta": the thing you're unsure about | "the program works" |
| $P(\theta)$ | the prior: belief before the data | 0.50 |
| $P(\text{data} \mid \theta)$ | the likelihood: how expected the data are if $\theta$ is true | 0.60 |
| $P(\text{data})$ | how likely the data are overall (all possibilities) | 0.30 + 0.10 = 0.40 |
| $P(\theta \mid \text{data})$ | the posterior: belief after the data | 0.75 |

**In plain English:** What you believe after the data = what you believed before × how well each possibility explains the data (then rescaled so everything adds to 1).

**Does R calculate this for you?** For the simple case in this chapter it's arithmetic with `dbeta()`. For bigger models, packages like **brms** or **rstanarm** do the updating for you.
:::

::: {.qstep}
Example: you think there's a 50% chance a program works. Good results are 60% likely if it works, and 20% likely if it doesn't. You see good results:

- works: 0.5 × 0.6 = 0.30; doesn't: 0.5 × 0.2 = 0.10;
- **P(works) = 0.30 ÷ 0.40 = 75%**.

The good results raised your belief from 50% to 75%.

:::

::: {.qnote}
**With lots of data**, the data swamp your first guess: a whole term of lunches would override "one day in five."
:::



::: {.qback}
We start with a belief about the program and update it with our data.
:::

::: {.qnext}
Belief updates with data. Next: a real example.
:::
::::

<details class="check"><summary>Prior 50%; good results are 80% likely if a program works and 40% if not. After good results, what's P(works)?</summary><div>0.5 × 0.8 = 0.40; 0.5 × 0.4 = 0.20; 0.40 ÷ 0.60 = 67%.</div></details>

## Page 2: What share of students seek help?

:::: {.qpage}
::: {.qstep}
In control schools, **69 of 281** students sought help. Start with two different priors and watch the data update each one:



![Prior and posterior beliefs about the share of students who seek help.](figures/ch29-o22_p2-1.png)


:::

::: {.qstep}
With 281 students, both priors end up in nearly the same place: a tall, narrow posterior around 25%. With this much data, your starting belief hardly matters. The data did the talking.

:::

::: {.qstep}
The middle 95% of the posterior is a **95% credible interval**: [20%, 30%]. Given the data and prior, there's a **95% probability** that the true share is in this range. This helps because it means exactly what it sounds like, which a confidence interval doesn't quite.

:::

::: {.qformula}
$$\text{prior: Beta}(a, b)$$

$$\big\downarrow$$

$$\text{posterior: Beta}(a + y,\ b + n - y)$$

| Symbol | Means | Here (flat prior) |
|---|---|---|
| $a, b$ | the prior's "pretend" yeses and nos | 1 and 1 (no idea) |
| $y$ | yeses in the data | 69 |
| $n - y$ | nos in the data | 212 |
| posterior mean | $(a + y) / (a + b + n)$ | 0.247 |

**Does R calculate this for you?** Yes: `dbeta()` draws the curve and `qbeta()` gives the credible interval. The update itself is just adding counts to *a* and *b*.
:::

::: {.qread}
[mean = 0.247, lower = 0.199, upper = 0.299]{.rsays}

| R says | In plain English |
|---|---|
| mean = 0.247 | Our best estimate: about 25% of control students seek help. |
| lower, upper | There's a 95% probability the true share is between 20% and 30%. |

**In APA 7:**

> With a uniform Beta(1, 1) prior, the posterior mean proportion of control students who sought help was .25, 95% credible interval [.20, .30].
:::

::: {.qnote}
**Credible vs confidence interval:** a confidence interval is about the *method* (95% of such intervals catch the truth). A credible interval is about *this* interval. With lots of data and flat priors, the numbers are often nearly the same.
:::



::: {.qback}
Control students' help-seeking rate: about 25%, with a 95% credible interval.
:::

::: {.qnext}
One group done. Next: compare two groups directly.
:::
::::

<details class="check"><summary>What does a 95% credible interval of [20%, 30%] mean?</summary><div>Given the data and the prior, there's a 95% probability the true value is between 20% and 30%.</div></details>

## Page 3: Comparing two groups

:::: {.qpage}
::: {.qstep}
Draw 20,000 believable values for each group's help-seeking rate, and subtract. Each draw is one believable difference:



```{.output .warn}
Warning: Removed 2 rows containing missing values
(`geom_bar()`).
```



![The posterior for the difference between CRMHL and control.](figures/ch29-o22_p3-1.png)


:::

::: {.qwhy}
**Why a Bayesian analysis here?**

- ✔ We want a **direct probability**: "how likely is it that CRMHL students seek help more often?"
- ✔ We want to state how **big** the difference probably is, with a credible interval.

**Why not a p-value?** A p-value only tells us how surprising the data would be if nothing were going on, not how likely the effect is.
:::

::: {.qnote}
**Assumptions to check:** the likelihood fits the data; independence; a sensible prior, checked for sensitivity. How to check each one, and what to do if one fails: [Chapter 11, Exploring assumptions](10-assumptions.html).
:::




::: {.qstep}
Now you can say things a p-value can't:

- The probability CRMHL students seek help more often: **above 99.9%**.
- The difference is most likely about **14 percentage points**, very probably between 7 and 22.
- The chance the program raises help-seeking by **more than 10 points**: 87%.

:::

::: {.qread}
[mean_diff = 0.143;  2.5% = 0.067;  97.5% = 0.218;  prob_CRMHL_higher = 1.0000]{.rsays}

| R says | In plain English |
|---|---|
| mean_diff = 0.143 | CRMHL students seek help about 14 percentage points more often. |
| 2.5% to 97.5% | **95% CI (confidence interval):** There's a 95% probability the true difference is between 7 and 22 points. |
| prob_CRMHL_higher = 1.0000 | It's practically certain that CRMHL students seek help more. |

**In APA 7:**

> Using uniform priors, the posterior mean difference in help-seeking (CRMHL − control) was 14 percentage points, 95% credible interval [7, 22], and the posterior probability that CRMHL students sought help more often was greater than .999.
:::

<!--THREE-->
::: {.qthree}
**📖 One finding, three steps:** how likely is it that the program helps?

[Step 1 · What R gives you first: 20,000 believable differences]{.qthree-s}

R drew 20,000 values for each group's chance of seeking help and subtracted them. Together they show every believable size of the program effect, and how believable each one is (the posterior). The problem is that 20,000 numbers is too many to report.

[Step 2 · Translate to a 95% credible interval]{.qthree-s}

The middle 95%: **7% to 22%** more students seeking help. Given the data, there's a 95% probability the true difference is in this range. This helps because unlike a confidence interval, it means exactly what it sounds like.

[Step 3 · Translate to one probability]{.qthree-s}

The share of draws above 0: **more than 99.9%**. There's more than a 99.9% probability that CRMHL students are more likely to seek help than control students. This helps because it answers the question people actually ask: "how likely is it that the program works?"

:::
<!--/THREE-->





::: {.qback}
The probability that CRMHL students seek help more often is above 99.9%.
:::

::: {.qnext}
Results depend a little on the prior. Next: how to choose one.
:::
::::

<details class="check"><summary>18,000 of 20,000 posterior draws of a difference are above 0. What's the probability the difference is positive?</summary><div>18,000 ÷ 20,000 = 90%.</div></details>

## Page 4: Choosing a prior

:::: {.qpage}
::: {.qstep}
A prior is like a bookmaker's **starting odds** before a game. Options:

- **Flat / weakly informative**: "no idea," just rule out absurd values.
- **Informative**: built from earlier studies. Powerful with small samples, but you must justify it.
- **Skeptical**: centred on "no effect," so the data must work harder to convince you.

:::

::: {.qstep}
**Priors matter most when data are scarce.** Say last year's big survey suggests about 20% (worth 100 students), and your new data are 3 of 10. With only 10 students, the strong prior wins. With 1,000, the data would take over and both would agree. This matters because always check how much your prior is steering the answer.



![How the choice of prior affects the posterior.](figures/ch29-o22_p4-1.png)



:::

::: {.qnote}
**Always** report your prior, justify it, and check whether other reasonable priors change the answer (a **sensitivity analysis**).
:::



::: {.qback}
With hundreds of students, any reasonable prior gives the same answer.
:::

::: {.qnext}
Next: comparing two whole hypotheses with a Bayes factor.
:::
::::

<details class="check"><summary>When does the choice of prior matter most?</summary><div>When the data are scarce. With lots of data, reasonable priors lead to nearly the same posterior.</div></details>

::: {.qtip}
**Tip:** Try your Bayesian analysis with two or three different reasonable priors. If the answer barely changes, your data are doing the talking.
:::

## Page 5: Bayes factors

::: {.qwords}
**New words on this page**

- **Bayes factor:** How many times more likely the data are under one hypothesis than another.
:::

:::: {.qpage}
::: {.qstep}
A **Bayes factor** scores two hypotheses like two weather forecasters: which one predicted the data better? BF = 10 means the data were 10 times more likely under one hypothesis than the other. This helps because unlike a p-value, it can also show evidence **for** "no effect."

:::

::: {.qformula}
$$BF_{10} = \frac{P(\text{data} \mid H_1)}{P(\text{data} \mid H_0)} \approx e^{(BIC_0 - BIC_1)/2}$$

| Symbol | Means | Read it |
|---|---|---|
| $BF_{10}$ | Bayes factor for $H_1$ (an effect) over $H_0$ (no effect) | above 1 favours an effect |
| $P(\text{data} \mid H)$ | how well each hypothesis predicted the data | |
| $BIC_0, BIC_1$ | a fit score for each model (lower is better); gives a quick approximation | from `BIC()` in R |

**Does R calculate this for you?** Yes: the **BayesFactor** package (`ttestBF()`, `anovaBF()`) calculates Bayes factors directly. The BIC shortcut uses `BIC()` on two models.
:::

::: {.qread}
[program_on_stigma = 3.5e+09;  sleep_on_stigma = 0.06]{.rsays}

| R says | In plain English |
|---|---|
| program_on_stigma | The data were far more likely if the program affects stigma than if it doesn't. |
| sleep_on_stigma = 0.06 | Below 1: the data were about 17 times more likely under **no** relationship. |

**In APA 7:**

> A BIC-approximated Bayes factor showed very strong evidence that condition was related to stigma, *BF*~10~ > 100, and moderate-to-strong evidence that sleep was not, *BF*~10~ = 0.06 (*BF*~01~ = 17.2).
:::

::: {.qstep}
| Question | Bayes factor | Reads as |
|---|---|---|
| Does the program affect stigma? | more than 1,000 | Overwhelming evidence **for** an effect |
| Does sleep relate to stigma? | 0.06 | The data favour **no** relationship (about 17 to 1) |

A Bayes factor below 1 means the data favour the null.
:::

::: {.qnote}
**Unlike a p-value, a Bayes factor can support the null.** Rough labels: 1–3 anecdotal, 3–10 moderate, 10–30 strong, above 30 very strong (and the reverse below 1).
:::



::: {.qback}
The Bayes factor overwhelmingly favours a program effect on stigma.
:::

::: {.qnext}
Next: Bayesian models in practice, and which approach to use.
:::
::::

<details class="check"><summary>A Bayes factor (effect vs no effect) is 0.2. What does it mean?</summary><div>The data were 5 times more likely under "no effect" (1 ÷ 0.2): moderate evidence for the null.</div></details>

## Page 6: In practice, and which to use

:::: {.qpage}
::: {.qstep}
For real models there's no neat formula, so software uses **MCMC**: a random walk that produces thousands of draws from the posterior, like mapping a dark room by walking around with a flashlight and noting where you spend the most time. You get a big pile of believable values, just like the 20,000 draws on Page 3.

The **brms** package fits Bayesian versions of everything in this book with formulas you already know:

`brm(help_intent ~ condition + (1 | school_id), data = survey)`

Check that the chains **converged**: every R-hat close to 1.00.
:::

::: {.qstep}
| | Frequentist | Bayesian |
|---|---|---|
| Probability means | Long-run frequency | Degree of belief |
| Main outputs | p-values, confidence intervals | Posteriors, credible intervals, Bayes factors |
| Asks | How surprising if nothing's going on? | Given the data, how likely is each value? |
:::

::: {.qnote}
**Both are legitimate**, like two maps of the same city. With lots of data and weak priors, they usually tell the same story.
:::



::: {.qsolved}
**Problem solved:** given our data, it's practically certain (above 99.9%) that CRMHL students seek help more often, most likely by about 14 percentage points. That's the same conclusion the frequentist tests reached, stated as a probability.
:::

::: {.qnext}
That's the end of the book. You started with why small schools fool us and finished with two complete toolkits for learning from data. Go back to any page whenever you need it.
:::
::::

<details class="check"><summary>A Bayesian model shows R-hat = 1.15 for one parameter. What should you do?</summary><div>Don't trust it yet: the chains haven't converged. Run more iterations, use a better prior, or simplify the model.</div></details>

## Do it in R



```{.r}
p_ctl <- rbeta(20000, 1 + sum(ctl), 1 + length(ctl) - sum(ctl))
p_trt <- rbeta(20000, 1 + sum(trt), 1 + length(trt) - sum(trt))
delta <- p_trt - p_ctl
c(mean_diff = mean(delta), quantile(delta, c(0.025, 0.975)), prob_higher = mean(delta > 0))
```



```{.output}
  mean_diff        2.5%       97.5% prob_higher 
  0.1415707   0.0671519   0.2165796   0.9999000 
```



::: {.box .code}
Here's what each part does:

- With a flat prior, the posterior for a share is Beta(1 + yeses, 1 + nos). `rbeta(20000, ...)` draws 20,000 believable values from it.
- `delta` is the difference for each pair of draws: 20,000 believable differences.
- `mean(delta)` is the typical difference; `quantile(..., c(0.025, 0.975))` is the 95% credible interval; `mean(delta > 0)` is the probability CRMHL is higher.

:::

## Reading the output and writing it in APA 7





A Bayesian write-up answers different questions from a frequentist one, so it reports different numbers. The JARS-Quant standards include a separate module for Bayesian analyses (Appelbaum et al., 2018). At a minimum, describe the **priors** and why you chose them, say what software computed the posterior, and summarize the posterior with a central value and an interval.

| What your code produced | What it means | In APA |
|---|---|---|
| `a_post / (a_post + b_post)` | Posterior mean | Posterior mean = .25 |
| `qbeta(c(0.025, 0.975), …)` | 2.5th and 97.5th percentiles of the posterior | 95% credible interval [LL, UL] |
| `mean(delta > 0)` | Posterior probability that CRMHL is higher | A direct probability statement |
| `bf()` | Bayes factor comparing two models | *BF*~10~ = value |

Spell out "credible interval" the first time (some authors then use "CrI"), so readers don't mistake it for a confidence interval.

::: {.box .apa}
Using a flat Beta(1, 1) prior, the posterior mean share of control students who sought help was .25, 95% credible interval [.20, .30]. The posterior difference in help-seeking between CRMHL and control students averaged .14, 95% credible interval [.07, .22], and the posterior probability that CRMHL students sought help more often was > .999.
:::

::: {.box .mistake}
Don't write *p* for a posterior probability. *p* means a frequentist *p* value; a posterior probability should be described in words, as above.
:::

### What the numbers mean in plain words

::: {.box .meaning}
Here's each number from the Bayesian analysis, decoded:

| Number | Plain-English meaning |
|---|---|
| Posterior mean = .25 | Our best single guess is that about 25% of control-school students seek help. |
| 95% credible interval [.20, .30] | Given the data and the flat prior, there's a 95% probability the true share is between 20% and 30%. Unlike a confidence interval, you **can** say it this way. |
| Difference = .14 | CRMHL schools' help-seeking rate is about 14 **percentage points** higher. |
| P(CRMHL higher) > .999 | It's practically certain, given the data and prior, that CRMHL students seek help more often. |
:::

::: {.box .analogy}
A confidence interval is like a fishing net judged by how often that **kind** of net catches fish. A credible interval is like a weather forecast: "95% chance the temperature will be in this range." Only the forecast lets you talk about **this** range directly.

**Remember:** a credible interval is a direct probability statement; a confidence interval describes the method.
:::

::: {.box .readmore}
[van de Schoot et al. (2014)](https://doi.org/10.1111/cdev.12169) is a gentle introduction to Bayesian analysis without formulas, written for developmental researchers. It explains priors, how to interpret the results, and gives guidelines for reporting a Bayesian analysis.

**Use it to read:** the posterior summaries, credible intervals and priors in this chapter.
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist, 73*(1), 3–25. https://doi.org/10.1037/amp0000191

van de Schoot, R., Kaplan, D., Denissen, J., Asendorpf, J. B., Neyer, F. J., & van Aken, M. A. G. (2014). A gentle introduction to Bayesian analysis: Applications to developmental research. *Child Development, 85*(3), 842–860. https://doi.org/10.1111/cdev.12169

## Page 7: A worked example by hand: updating a belief with data



:::: {.qpage}
::: {.qstep}
**What share of CRMHL students seek help?** Before seeing data, suppose we hold a weak belief: probably somewhere in the middle, but we're not sure. A **Beta(2, 2)** prior says exactly that. Think of it as "2 imaginary students who sought help and 2 who didn't."

**The data:** 110 of 283 CRMHL students sought help.

**Updating is just adding** (for this kind of prior):

- Posterior "yes" count: a = 2 + 110 = **112**
- Posterior "no" count: b = 2 + 173 = **175**

So the **posterior** is Beta(112, 175).

**Posterior mean** = a ÷ (a + b) = 112 ÷ 287 = **0.390**. Compare with the sample proportion 110 ÷ 283 = 0.389: the 4 imaginary students barely matter next to 283 real ones.

**95% credible interval:** the middle 95% of the posterior:



```{.r}
d <- survey |> filter(condition == "CRMHL", !is.na(sought_help))
a1 <- 2 + sum(d$sought_help); b1 <- 2 + sum(d$sought_help == 0)   # posterior Beta(a1, b1)
qbeta(c(.025, .975), a1, b1)        # 2.5th and 97.5th percentiles
```



```{.output}
[1] 0.3346760 0.4472609
```



We can say: given the data and the prior, there's a 95% probability the true share is between 0.335 and 0.447. That direct probability statement is what a credible interval allows and a confidence interval doesn't.

**Probability of a claim:** the chance that more than a third seek help is `1 - pbeta(1/3, 112, 175)` = **0.978**.
:::

::: {.qnote}
**Analogy:** a weather forecaster starts with the season's usual chance of rain (the prior), then looks out the window (the data). With a clear view, the window wins.
:::
::::

## Page 8: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. In Bayesian statistics, the belief before seeing the data is the \_\_\_\_\_; the belief after is the \_\_\_\_\_.</summary><div>prior; posterior</div></details>

<details class="check"><summary>b. A 95% \_\_\_\_\_ interval has a 95% probability of containing the true value, given the data and prior.</summary><div>credible</div></details>

<details class="check"><summary>c. A Bayes factor of 10 means the data are \_\_\_\_\_ times more likely under one hypothesis than the other.</summary><div>10</div></details>

<details class="check"><summary>d. With a lot of data, the prior matters \_\_\_\_\_.</summary><div>very little</div></details>

**2. Control students.** Use a Beta(2, 2) prior and the control students' help-seeking data to find the posterior, its mean and a 95% credible interval.

<details class="check"><summary>Answer</summary><div>



69 of 281 sought help, so the posterior is Beta(2 + 69, 2 + 212) = Beta(71, 214). Mean = 0.249; 95% credible interval `qbeta(c(.025, .975), 71, 214)` = 0.201 to 0.301.

</div></details>

**3. A strong prior.** A skeptic believes only about 10% of students seek help and is very sure: Beta(10, 90). Update it with the CRMHL data. How much does the strong prior pull the answer?

<details class="check"><summary>Answer</summary><div>



Posterior Beta(10 + 110, 90 + 173), mean = 0.313, vs 0.389 in the data alone. The prior acts like 100 imaginary students, so it pulls the estimate down noticeably, but 283 real students still dominate. With priors this strong, report the prior and check how much it matters.

</div></details>

::: {.qwrong}
**What could go wrong?** **Picking the prior after peeking.** Choosing a prior because it gives the answer you like defeats the purpose. Pick it in advance, and show the answer holds with other sensible priors.
:::

## Summary

- **Bayesian** inference treats probability as belief and updates it with data: **posterior ∝ likelihood × prior**.
- For proportions, a **Beta(a, b)** prior plus $y$ successes in $n$ gives a **Beta(a + y, b + n − y)** posterior.
- A **95% credible interval** contains the parameter with 95% probability, given data and prior.
- Simulating from posteriors lets you answer direct questions: P(effect > 0), P(effect > a meaningful size).
- **Priors** should be stated, justified and checked with a sensitivity analysis; they matter most with little data.
- **Bayes factors** compare how well hypotheses predicted the data and can support the null.
- Complex models use **MCMC** (brms, rstanarm); check convergence with $\hat{R}$.
