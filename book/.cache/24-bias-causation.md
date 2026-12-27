
Every tool so far tells you whether two things are **related**. But the questions people care about are usually **causal**: does the program **reduce** stigma? This chapter covers the gap between "goes together" and "causes," and the biases that sneak into data before you run any test, in seven illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** a correlation can come from many stories besides "X causes Y." **Randomization** rules them out. Without it, draw a **causal diagram**, adjust for **confounders** (never colliders), and ask **who's missing** from your data.
:::

::: {.qprev}
Chapters 6–24 found relationships. Now the big question: when does a relationship mean one thing causes another?
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| *t* (t value) | the number a t-test produces: the difference divided by its noise (standard error). The farther from 0 (in either direction), the stronger the evidence. |
| p-value (*p*) | how often luck alone would give a result at least this big if nothing were going on. Small (below .05) = luck is a poor explanation. |
| SE (standard error) | how much an estimate would wobble from sample to sample: the 'noise' in signal ÷ noise. |
| CI (confidence interval) | a range of believable values for the true effect, usually 95%. |
| *r* (correlation) | how strongly two numbers move together, from −1 to +1. |
:::










::: {.qproblem}
**Can we say the CRMHL program *caused* lower stigma, rather than just going along with it?**
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** Can we really say the program caused the changes we see? What else could explain them?

**The variables we'll use:**

- `school_id`: which school the student attends (20 schools, 30 students each). *Coded:* S01 to S20
- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `stigma_pre`: stigma about mental health, before the program. *Coded:* 1 to 5 (higher = more stigma)
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |school_id |condition | stigma_pre| stigma_post|
|:----------|:---------|:---------|----------:|-----------:|
|ID001      |S01       |control   |       3.00|        2.75|
|ID002      |S01       |control   |       4.25|        4.00|
|ID003      |S01       |control   |       2.25|          NA|
|ID004      |S01       |control   |       2.25|        2.00|
|ID061      |S03       |CRMHL     |       2.50|        2.25|
|ID062      |S03       |CRMHL     |       2.25|        1.50|
|ID063      |S03       |CRMHL     |       1.75|        3.00|
|ID064      |S03       |CRMHL     |       2.50|        2.25|


:::

## Page 1: Five stories behind one correlation

::: {.qwords}
**New words on this page**

- **Confounder:** A third variable that causes both things you're studying, creating a link that isn't cause and effect.
:::

:::: {.qpage}
::: {.qstep}
Towns that send more firefighters to a fire have more damage. Do firefighters cause damage?

- **What's really going on:** **bigger fires** bring more firefighters **and** cause more damage.
- **The lesson:** two things moving together doesn't mean one causes the other.

:::

::: {.qstep}
When X and Y go together, any of these could be true:

1. **X causes Y.**
2. **Y causes X** (reverse causation): struggling students visit the counselor more.
3. **Something else causes both** (confounding): the big fire.
4. **Chance**: Chapter 10's tests handle this one.
5. **How the data were collected** created it (selection bias).
:::

::: {.qnote}
**Statistics can rule out chance.** The other stories need **design** and **thinking**.
:::



::: {.qback}
Lower stigma in CRMHL schools could come from the program, from different students, from chance, or from how we collected data.
:::

::: {.qnext}
Many stories fit one correlation. Next: the most common culprit, confounding.
:::
::::

<details class="check"><summary>Schools with more counselors report more student anxiety. Give a reverse-causation explanation.</summary><div>Schools with more anxious students hire more counselors.</div></details>

## Page 2: Confounding: a fake effect

:::: {.qpage}
::: {.qstep}
A made-up world where tutoring does **nothing**. But **motivated** students are more likely to sign up, and they also get better grades.

<svg class="qfig" viewBox="0 0 360 150" role="img" aria-label="Motivation causes both tutoring and grades">
<g font-family="Comic Neue, Comic Relief, sans-serif" font-size="15" text-anchor="middle">
<defs><marker id="a17" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="#323232"/></marker></defs>
<rect x="125" y="10" width="110" height="36" rx="12" fill="#fdf1e3" stroke="#e07b00" stroke-width="2.5"/><text x="180" y="33" font-weight="700" fill="#e07b00">Motivation</text>
<rect x="15" y="100" width="100" height="36" rx="12" fill="#fff" stroke="#323232" stroke-width="2"/><text x="65" y="123">Tutoring</text>
<rect x="245" y="100" width="100" height="36" rx="12" fill="#fff" stroke="#323232" stroke-width="2"/><text x="295" y="123">Grades</text>
<path d="M150 46 L90 98" stroke="#323232" stroke-width="2" marker-end="url(#a17)"/><path d="M210 46 L270 98" stroke="#323232" stroke-width="2" marker-end="url(#a17)"/>
<path d="M118 118 L242 118" stroke="#d64545" stroke-width="2" stroke-dasharray="5 5"/><text x="180" y="110" fill="#d64545" font-size="13">no real arrow!</text>
</g></svg>
:::

::: {.qstep}
Compare tutored with untutored students and tutoring **looks** like it adds points. Now compare students with the **same motivation**:



![A confounder makes tutoring look effective when it isn't.](figures/ch24-o17_p2-1.png)



The "effect" vanishes. Motivation was doing all the work.

- **The lesson:** that's **confounding**: a hidden cause makes a fake effect.

:::

::: {.qnote}
**Like a gym boasting "our members are fitter":** fit, motivated people are the ones who join. Adjusting compares members with equally active non-members. But you can only adjust for confounders you **measured**, and measured **well**.
:::



::: {.qback}
If more motivated schools had chosen CRMHL, motivation could fake an effect. Did schools choose?
:::

::: {.qnext}
Adjusting fixes confounding. Next: draw the causes first to know what to adjust for.
:::
::::

<details class="check"><summary>What makes a variable a confounder?</summary><div>It causes (or is linked to) both the treatment and the outcome, creating a link between them that isn't causal.</div></details>

## Page 3: Draw the causes first

::: {.qwords}
**New words on this page**

- **Mediator:** A variable on the path between cause and outcome (X causes M, M causes Y).
- **Collider:** A variable caused by both things you're studying; controlling for it creates a fake link.
:::

:::: {.qpage}
::: {.qstep}
Before you choose what to adjust for, draw arrows for what causes what. Three shapes matter:



![A causal diagram: draw the causes before deciding what to adjust for.](figures/ch24-o17_p3-1.png)


:::

::: {.qstep}
What to do with each shape:

- **Confounder** (causes both): **adjust** for it. **Why:** otherwise it creates a fake effect.
- **Mediator** (the path from X to Y): **don't** adjust if you want X's total effect. **Why:** you'd erase the very thing you're measuring.
- **Collider** (caused by both): **never** adjust for it. **Why:** doing so creates a fake link (next page).

:::



::: {.qback}
In our diagram, school characteristics could be confounders; knowledge is a mediator (the path the program works through).
:::

::: {.qnext}
One shape, the collider, creates fake links. Next: watch it happen.
:::
::::

<details class="check"><summary>The program raises mental health literacy, which raises help-seeking. Should you adjust for literacy to estimate the program's total effect?</summary><div>No. Literacy is a mediator; adjusting for it removes part of the program's effect.</div></details>

## Page 4: Collider bias in action

:::: {.qpage}
::: {.qstep}
Test scores and essay scores are **unrelated** for all applicants. A college admits students whose test + essay is high enough. Now look only at the **admitted** students:



![Collider bias: selecting on a combined score creates a fake negative link.](figures/ch24-o17_p4-1.png)


:::

::: {.qstep}
Among admitted students, a strong **negative** link appears. To get in with a low test score you needed a great essay, and vice versa.

- **The lesson:** selecting on "admitted" (the collider) created a link that doesn't exist among all applicants.

:::

::: {.qnote}
**Watch for it whenever your sample is selected on an outcome:** admitted, survived, referred, completed the program.
:::



::: {.qback}
If we only analyzed students who finished the program, we'd be selecting on a collider.
:::

::: {.qnext}
Adjusting has limits. Next: randomization, which beats them all.
:::
::::

<details class="check"><summary>A study of hospital patients finds two diseases are negatively related, though they aren't in the population. Why?</summary><div>Collider bias: being hospitalized is caused by either disease, and selecting on it creates a fake link.</div></details>

::: {.qtip}
**Tip:** Before claiming a cause, list every other story that could explain the same correlation. If you can't rule them out, say "associated with," not "causes."
:::

## Page 5: Randomization: the gold standard

:::: {.qpage}
::: {.qstep}
Flip a coin to decide who gets the program, and **every** confounder (motivation, family, even things you never measured) is balanced on average. This helps because any difference afterward can be credited to the program. That's why the CRMHL study **randomly** assigned schools.

:::

::: {.qstep}
With randomization, the simple difference estimates the causal effect: CRMHL lowered stigma by 0.42 points. We can say the program **caused** the drop, not just that the two go together.

:::

::: {.qstep}
**ANCOVA** adds the **before** score to the model. It doesn't fix bias (randomization already did that); it reduces **noise**.



![Randomization gets the program effect right on average.](figures/ch24-o17_p5-1.png)



This helps because a similar estimate, with a **narrower** interval.

:::

<!--THREE-->
::: {.qthree}
**📖 One finding, three steps:** the program effect, comparing like with like

[Step 1 · What R gives you first: the simple gap]{.qthree-s}

Without the before score, the `conditionCRMHL` estimate is **−0.42** (SE (standard error) 0.058). CRMHL students ended with stigma about 0.42 points lower than control students. The problem is that maybe the CRMHL schools just started lower. The simple gap can't tell.

[Step 2 · Translate to the adjusted gap (ANCOVA)]{.qthree-s}

Adding stigma before: **−0.38** (SE (standard error) 0.049). Comparing students who started at the **same** stigma level, CRMHL students ended about 0.38 points lower. This helps because it removes the head start, so the comparison is fair, and the smaller SE means a more precise estimate.

[Step 3 · Translate to plain words]{.qthree-s} The program lowered stigma by about 0.4 points on the 1–5 scale, even after accounting for where students started. This is the version you can defend to a skeptical reader. Be careful, though: adjusting only fixes differences you **measured**; randomization is what protects against the rest.

:::
<!--/THREE-->



::: {.qwhy}
**Why ANCOVA here?**

- ✔ A **number** outcome compared between **groups**.
- ✔ We also have a **before** score (covariate) that predicts the outcome.
- ✔ Including it **removes noise**, so the program effect is estimated more precisely.

:::

::: {.qnote}
**Assumptions to check:** the covariate was measured before the program; linear link between covariate and outcome; homogeneity of regression slopes; equal spread of residuals (homoscedasticity); independence; roughly normal residuals. How to check each one, and what to do if one fails: [Chapter 11, Exploring assumptions](10-assumptions.html).
:::




::: {.qformula}
$$\small \text{stigma}_{\text{after}} = b_0 + b_1\,\text{CRMHL} + b_2\,\text{stigma}_{\text{before}} + e$$

| Symbol | Means | Here |
|---|---|---|
| $b_1$ | program effect, comparing students with the same before score | −0.38 |
| $b_2$ | how much the before score predicts the after score | |
| $e$ | leftover noise, smaller once the before score is in | SE 0.058 → 0.049 |

**In plain English:** Stigma after = a starting point + the program's effect + a bit for where each student started. Including the "before" score compares students who began at the same level.

**Does R calculate this for you?** Yes: `lm(stigma_post ~ condition + stigma_pre, data = survey)` estimates the program effect while adjusting for the starting score.
:::



::: {.qback}
Schools were **randomly assigned**, which balances every confounder. Adding baseline stigma (ANCOVA) narrows the CI (confidence interval).
:::

::: {.qnext}
Randomization isn't always possible. Next: designs that mimic it.
:::
::::

<details class="check"><summary>In a randomized study, why add the pre-test to the model?</summary><div>To reduce noise and get a more precise estimate. Randomization already handled bias.</div></details>

## Page 6: When you can't randomize

:::: {.qpage}
::: {.qstep}
You can't assign students to be first-generation. Researchers look for designs that **mimic** a coin flip. One is **difference-in-differences**: School A moves to a later start time; School B doesn't.



![Comparing groups when you can't randomize.](figures/ch24-o17_p6-1.png)


:::

::: {.qstep}
A rose 0.7 hours; B rose 0.2 (what would have happened anyway). Effect ≈ 0.7 − 0.2 = **0.5 hours**. The later start time added about half an hour of sleep. Be careful, though: this assumes both schools would otherwise have changed in parallel.

:::

::: {.qformula}
$$DiD = (\bar{y}_{A,\text{after}} - \bar{y}_{A,\text{before}}) - (\bar{y}_{B,\text{after}} - \bar{y}_{B,\text{before}})$$

| Symbol | Means | Here |
|---|---|---|
| $\bar{y}_{A}$ | average in the group that got the change | 6.8 → 7.5 |
| $\bar{y}_{B}$ | average in the comparison group | 6.9 → 7.1 |
| $DiD$ | difference-in-differences: extra change in A | 0.7 − 0.2 = 0.5 hours |

**In plain English:** How much did group A change? How much did group B change? Subtract one change from the other. Whatever's left is the effect, with the everyone-changes-anyway part removed.

**Does R calculate this for you?** Yes: the interaction in `lm(stigma ~ group * time)` *is* the difference-in-differences, with its standard error and p-value.
:::

::: {.qstep}
Other designs: **matching / propensity scores** (compare look-alikes), **regression discontinuity** (just above vs just below a cutoff), **natural experiments** (a lottery). Each rests on an assumption you must state.
:::



::: {.qback}
Because we randomized, we don't need difference-in-differences here, but it's the tool if a district adopts CRMHL on its own.
:::

::: {.qnext}
Next: biases hidden in the data before any analysis.
:::
::::

<details class="check"><summary>A group's average rises 5 points; a comparison group rises 2. What's the difference-in-differences estimate?</summary><div>5 − 2 = 3 points, assuming parallel trends.</div></details>

## Page 7: Biases in the data itself

:::: {.qpage}
::: {.qstep}
In World War II, planes came back with bullet holes in some places. Should armor go there? No: the planes hit **elsewhere** never came back to be counted. That's **survivorship bias**: you only see who made it through.

- **The lesson:** always ask **who's missing**.

:::

::: {.qstep}
1,000 students get a stigma survey; half are high-stigma. Low-stigma students respond 80% of the time, high-stigma students only 40%:



![Biases built into the data before any analysis.](figures/ch24-o17_p7-1.png)



The people who answered look less stigmatized than students really are. That's **non-response bias**.

:::

::: {.qstep}
Also watch for **selection** (who got into the sample), **measurement** (a scale that works differently across cultures), **social desirability** (reporting what sounds good), **data drift** (the world changed) and **regression to the mean** (extreme scorers look "improved" next time).
:::



::: {.qsolved}
**Problem solved:** yes, with care. Random assignment of schools rules out confounding, so the stigma drop of about 0.42 points can be called a causal program effect. We still watch for non-response and social desirability in the survey answers, and we can only generalize to schools like ours.
:::

::::

<details class="check"><summary>A newsletter profiles graduates who succeeded after a program. What bias makes the program look better than it is?</summary><div>Survivorship bias: students who dropped out or struggled never appear.</div></details>

## Do it in R



```{.r}
m1 <- lm(stigma_post ~ condition, data = survey)
m2 <- lm(stigma_post ~ condition + stigma_pre, data = survey)
rbind(unadjusted = summary(m1)$coefficients["conditionCRMHL", 1:2],
      ANCOVA     = summary(m2)$coefficients["conditionCRMHL", 1:2])
```



```{.output}
             Estimate Std. Error
unadjusted -0.4221829 0.05832028
ANCOVA     -0.3771975 0.04859210
```



::: {.box .code}
Here's what each part does:

- `m1` estimates the program effect as a simple difference; `m2` adds the before score (ANCOVA).
- `summary(...)$coefficients["conditionCRMHL", 1:2]` pulls the estimate and its standard error. `rbind()` stacks them so you can compare: similar estimates, smaller SE (standard error) with the adjustment.
- To adjust for a confounder in observational data, add it the same way: `lm(outcome ~ treatment + confounder)`.

:::

## Page 8: A worked example by hand: checking for confounding



:::: {.qpage}
::: {.qstep}
A confounder is a third variable related to both the "cause" and the "outcome." One simple check: compare the groups **within** each level of the possible confounder.

**Crude comparison.** Did first-generation students seek help less often?

- Continuing-gen: .306 sought help
- First-gen: .326
- Crude difference: 0.019

**Stratified comparison.** Is condition a confounder? Split by condition:

| | Continuing-gen | First-gen | Difference |
|---|---|---|---|
| Control | .235 (n = 136) | .255 (n = 145) | 0.020 |
| CRMHL | .393 (n = 112) | .386 (n = 171) | −0.007 |

If the within-condition differences are about the same as the crude difference, condition isn't confounding this comparison. If they shrink, vanish or flip, the crude difference was (partly) due to condition: first-gen students would be unevenly spread across conditions. Here the first-gen students are not spread evenly across conditions (54% of first-gen and 45% of continuing-gen students are in CRMHL), so condition may confound the comparison.



```{.r}
survey |>
  filter(!is.na(sought_help)) |>
  group_by(condition, first_gen) |>
  summarise(share_sought_help = mean(sought_help), .groups = "drop")
```



```{.output}
# A tibble: 4 × 3
  condition first_gen share_sought_help
  <fct>     <lgl>                 <dbl>
1 control   FALSE                 0.235
2 control   TRUE                  0.255
3 CRMHL     FALSE                 0.393
4 CRMHL     TRUE                  0.386
```


:::

::: {.qnote}
**Analogy:** ice-cream sales and sunburns rise together, but only because of a confounder: sunny weather. Comparing on sunny days only (stratifying) makes the fake link disappear.
:::
::::

## Page 9: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. A variable that causes both the "cause" and the "outcome" is a \_\_\_\_\_.</summary><div>confounder</div></details>

<details class="check"><summary>b. Controlling for a variable that is caused by both the cause and the outcome creates \_\_\_\_\_ bias.</summary><div>collider</div></details>

<details class="check"><summary>c. A diagram of arrows showing what causes what is called a \_\_\_\_\_.</summary><div>DAG (directed acyclic graph)</div></details>

<details class="check"><summary>d. \_\_\_\_\_ breaks the link between confounders and the treatment.</summary><div>Random assignment</div></details>

<details class="check"><summary>e. When people choose whether to join a program, \_\_\_\_\_ bias is a threat.</summary><div>selection</div></details>

**2. Draw the causes.** Family support might affect both stigma and willingness to seek help. Sketch the DAG, and say what you'd control for to estimate the effect of stigma on willingness.

<details class="check"><summary>Answer</summary><div>Family support → stigma, family support → willingness, stigma → willingness. Family support is a confounder (a common cause), so control for it: `lm(help_intent ~ stigma_post + family_support, data = survey)`. Compare the stigma coefficient with and without family support: in this model it's −0.779, vs −0.793 without.</div></details>

**3. Collider.** Suppose only students who sought help were interviewed, and both high stigma (through distress) and high willingness raise the chance of seeking help. Why might stigma and willingness look unrelated or even positively related among the interviewed students?

<details class="check"><summary>Answer</summary><div>Seeking help is a collider (caused by both). Looking only at students who sought help selects on the collider: among them, those with high stigma must have had something else pushing them to seek help, such as high willingness. That creates a distorted relationship that doesn't exist in the full group.</div></details>

::: {.qwrong}
**What could go wrong?** **"Significant" doesn't mean "causes."** A significant correlation tells you the link probably isn't luck. It says nothing about which way the arrow points, or whether a third thing is pulling the strings.
:::

## Summary

- Correlation can come from causation, **reverse causation**, **confounding**, chance or **selection**.
- A **confounder** causes both X and Y; adjust for it, but you can only adjust for what you measured (and measured well).
- **Causal diagrams** guide adjustment: adjust for **confounders**, not **mediators** (for total effects), and never **colliders**.
- Selecting on a collider (admitted, survived, referred) creates fake correlations.
- **Randomization** removes all confounding; **ANCOVA** with a baseline score makes randomized estimates more precise.
- Without randomization: matching, difference-in-differences, regression discontinuity, natural experiments, each with its own assumption.
- Watch for **selection, survivorship, non-response, measurement and social-desirability bias**, **data drift**, and **regression to the mean**.

::: {.qnext}
**Next chapter:** Chapter 26 shows how to avoid fooling yourself during analysis.

[Go to Chapter 26 →](25-honest-analysis.html)
:::
