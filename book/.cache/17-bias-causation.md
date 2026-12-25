

Every tool so far tells you whether two things are **related**. But the questions people care about are usually **causal**: does the program **reduce** stigma? This chapter covers the gap between "goes together" and "causes," and the biases that sneak into data before you run any test, in seven illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** a correlation can come from many stories besides "X causes Y." **Randomization** rules them out. Without it, draw a **causal diagram**, adjust for **confounders** (never colliders), and ask **who's missing** from your data.
:::

::: {.qprev}
Chapters 10–16 found relationships. Now the big question: when does a relationship mean one thing causes another?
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




## Page 1: Five stories behind one correlation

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



![](figures/ch17-p2-1.png)



- **What this means:** the "effect" vanishes. Motivation was doing all the work.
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

:::: {.qpage}
::: {.qstep}
Before you choose what to adjust for, draw arrows for what causes what. Three shapes matter:



![](figures/ch17-p3-1.png)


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



![](figures/ch17-p4-1.png)


:::

::: {.qstep}
Among admitted students, a strong **negative** link appears.

- **What this means:** to get in with a low test score you needed a great essay, and vice versa.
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

## Page 5: Randomization: the gold standard

:::: {.qpage}
::: {.qstep}
Flip a coin to decide who gets the program, and **every** confounder (motivation, family, even things you never measured) is balanced on average.

- **Why it helps:** any difference afterward can be credited to the program. That's why the CRMHL study **randomly** assigned schools.
:::

::: {.qstep}
With randomization, the simple difference estimates the causal effect: CRMHL lowered stigma by 0.42 points.

- **What this means:** we can say the program **caused** the drop, not just that the two go together.
:::

::: {.qstep}
**ANCOVA** adds the **before** score to the model.

- **What this means:** it doesn't fix bias (randomization already did that); it reduces **noise**.



![](figures/ch17-p5-1.png)



- **Why it helps:** a similar estimate, with a **narrower** interval.
:::

<!--THREE-->
::: {.qthree}
**📖 One finding, three steps:** the program effect, comparing like with like

[Step 1 · What R gives you first: the simple gap]{.qthree-s}

Without the before score, the `conditionCRMHL` estimate is **−0.42** (SE (standard error) 0.058).

- **What this means:** CRMHL students ended with stigma about 0.42 points lower than control students.
- **The problem:** maybe the CRMHL schools just started lower. The simple gap can't tell.

[Step 2 · Translate to the adjusted gap (ANCOVA)]{.qthree-s}

Adding stigma before: **−0.38** (SE (standard error) 0.049).

- **What this means:** comparing students who started at the **same** stigma level, CRMHL students ended about 0.38 points lower.
- **Why it helps:** it removes the head start, so the comparison is fair, and the smaller SE means a more precise estimate.

[Step 3 · Translate to plain words]{.qthree-s}

- **What this means:** the program lowered stigma by about 0.4 points on the 1–5 scale, even after accounting for where students started.
- **Why it helps:** this is the version you can defend to a skeptical reader.
- **Watch out:** adjusting only fixes differences you **measured**; randomization is what protects against the rest.

:::
<!--/THREE-->



::: {.qwhy}
**Why ANCOVA here?**

- ✔ A **number** outcome compared between **groups**.
- ✔ We also have a **before** score (covariate) that predicts the outcome.
- ✔ Including it **removes noise**, so the program effect is estimated more precisely.
:::

<!--ASSUME-->
::: {.qassume}
**✅ Check the assumptions: ANCOVA**

::: {.qa}
[The covariate was measured before the program]{.qa-t}

**What it means:** The "before" score can't have been changed by the program.

**Why it matters:** If the program changed the covariate, adjusting for it would remove part of the program's own effect, like judging a diet by weight after subtracting the weight that was lost.

**Check it in R:**

Check the design: when was it measured?

**What we found:** Stigma before was measured before the program started.

**If it fails:** Don't use that variable as a covariate.
:::

::: {.qa}
[Linear link between covariate and outcome]{.qa-t}

**What it means:** Before and after scores relate in a straight line.

**Why it matters:** ANCOVA adjusts with a straight line. A curve would be adjusted wrongly.

**Check it in R:**



```{.r}
cor(survey$stigma_pre, survey$stigma_post, use = "complete.obs")
```



```{.output}
[1] 0.5481226
```



**What we found:** A clear straight-line link (correlation about 0.55), and the scatterplot shows no curve.

**If it fails:** Add a curve term for the covariate.
:::

::: {.qa}
[Homogeneity of regression slopes]{.qa-t}

**What it means:** The before→after line has the **same slope** in both groups.

**Why it matters:** ANCOVA compares the groups at the same "before" score. If the lines aren't parallel, the gap depends on where you look, so one number can't describe it. Like comparing two runners whose lead keeps changing during the race.

**Check it in R:**

Add the interaction and test it (we want it **not** significant):



```{.r}
m3 <- lm(stigma_post ~ condition * stigma_pre, data = survey)
round(coef(summary(m3))["conditionCRMHL:stigma_pre", ], 3)
```



```{.output}
  Estimate Std. Error    t value   Pr(>|t|) 
    -0.007      0.067     -0.102      0.919 
```



**What we found:** The interaction p-value is .92: the slopes are parallel.

**If it fails:** Report the interaction model and describe the effect at several "before" values.
:::

::: {.qa}
[Equal spread of residuals (homoscedasticity)]{.qa-t}

**What it means:** The residuals have similar spread across groups and predicted values.

**Why it matters:** Unequal spread (heteroscedasticity) makes the standard errors wrong.

**Check it in R:**



```{.r}
lmtest::bptest(m2)
```



```{.output}

	studentized Breusch-Pagan test

data:  m2
BP = 0.26065, df = 2, p-value = 0.8778
```



**What we found:** Breusch–Pagan p-value .88: no evidence of heteroscedasticity.

**If it fails:** Use HC3 robust standard errors: `lmtest::coeftest(m2, vcov = sandwich::vcovHC(m2, type = "HC3"))`.
:::

::: {.qa}
[Independence: each student's answer stands alone]{.qa-t}

**What it means:** No student's answer affects another's. One row per student, and no hidden groups of people who are alike.

**Why it matters:** Every test counts each row as a brand-new piece of information. If schoolmates copy each other's answers, you have less real information than the test thinks, so the p-value comes out too small. It's like asking 30 friends at the same party whether the party is fun: that's closer to one opinion than to 30.

**Check it in R:**

No test can prove independence. You check the **design**: how were students chosen and grouped?



```{.r}
length(unique(survey$school_id))                 # how many schools
```



```{.output}
[1] 20
```



```{.r}
table(survey$condition, survey$school_id)[, 1:4]  # first 4 schools
```



```{.output}
         
          S01 S02 S03 S04
  control  30  30   0  30
  CRMHL     0   0  30   0
```



**What we found:** 600 students sit in 20 schools of 30, and **whole schools** got the program. Schoolmates are a little alike (about 5% of the spread in stigma is between schools). So independence is **bent**, not broken: the p-value here is a bit too optimistic. 

**If it fails:** Use a **multilevel model** that knows students are grouped in schools (Chapter 20). It gives honest, wider uncertainty.
:::

::: {.qa}
[Roughly normal residuals]{.qa-t}

**What it means:** The residuals pile up in a rough bell shape.

**Why it matters:** For the p-values; with hundreds of students it barely matters.

**Check it in R:**

Q-Q plot of `resid(m2)`, as in Chapter 14.

**What we found:** Close to the line.

**If it fails:** Use a bootstrap.
:::

::: {.qverdict}
**Verdict:** all ANCOVA assumptions hold, apart from the usual school clustering.
:::

::: {.qrefs}
**📚 Where these rules come from**

- Long, J. S., & Ervin, L. H. (2000). Using heteroscedasticity consistent standard errors in the linear regression model. *The American Statistician, 54*(3), 217–224.
- Lumley, T., Diehr, P., Emerson, S., & Chen, L. (2002). The importance of the normality assumption in large public health data sets. *Annual Review of Public Health, 23*, 151–169.
:::
:::
<!--/ASSUME-->




::: {.qformula}
$$\small \text{stigma}_{\text{after}} = b_0 + b_1\,\text{CRMHL} + b_2\,\text{stigma}_{\text{before}} + e$$

| Symbol | Means | Here |
|---|---|---|
| $b_1$ | program effect, comparing students with the same before score | −0.38 |
| $b_2$ | how much the before score predicts the after score | |
| $e$ | leftover noise, smaller once the before score is in | SE 0.058 → 0.049 |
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



![](figures/ch17-p6-1.png)


:::

::: {.qstep}
A rose 0.7 hours; B rose 0.2 (what would have happened anyway). Effect ≈ 0.7 − 0.2 = **0.5 hours**.

- **What this means:** the later start time added about half an hour of sleep.
- **Watch out:** this assumes both schools would otherwise have changed in parallel.
:::

::: {.qformula}
$$DiD = (\bar{y}_{A,\text{after}} - \bar{y}_{A,\text{before}}) - (\bar{y}_{B,\text{after}} - \bar{y}_{B,\text{before}})$$

| Symbol | Means | Here |
|---|---|---|
| $\bar{y}_{A}$ | average in the group that got the change | 6.8 → 7.5 |
| $\bar{y}_{B}$ | average in the comparison group | 6.9 → 7.1 |
| $DiD$ | difference-in-differences: extra change in A | 0.7 − 0.2 = 0.5 hours |
:::

::: {.qstep}
Other designs: **matching / propensity scores** (compare look-alikes), **regression discontinuity** (just above vs just below a cutoff), **natural experiments** (a lottery). Each rests on an assumption you must state.
:::



::: {.qback}
Because we randomized, we don't need difference-in-differences here, but it's the tool if a district adopts CRMHL on its own.
:::

::: {.qnext}
Last page: biases hidden in the data before any analysis.
:::
::::

<details class="check"><summary>A group's average rises 5 points; a comparison group rises 2. What's the difference-in-differences estimate?</summary><div>5 − 2 = 3 points, assuming parallel trends.</div></details>

## Page 7: Biases in the data itself

:::: {.qpage}
::: {.qstep}
In World War II, planes came back with bullet holes in some places. Should armor go there? No: the planes hit **elsewhere** never came back to be counted.

- **What this means:** that's **survivorship bias**: you only see who made it through.
- **The lesson:** always ask **who's missing**.
:::

::: {.qstep}
1,000 students get a stigma survey; half are high-stigma. Low-stigma students respond 80% of the time, high-stigma students only 40%:



![](figures/ch17-p7-1.png)



- **What this means:** the people who answered look less stigmatized than students really are. That's **non-response bias**.
:::

::: {.qstep}
Also watch for **selection** (who got into the sample), **measurement** (a scale that works differently across cultures), **social desirability** (reporting what sounds good), **data drift** (the world changed) and **regression to the mean** (extreme scorers look "improved" next time).
:::



::: {.qsolved}
**Problem solved:** yes, with care. Random assignment of schools rules out confounding, so the stigma drop of about 0.42 points can be called a causal program effect. We still watch for non-response and social desirability in the survey answers, and we can only generalize to schools like ours.
:::

::: {.qnext}
Next chapter: even with good design, the analyst can fool themselves. Chapter 18 covers honest analysis.

[Go to Chapter 18 →](18-honest-analysis.html)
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

## Read more

::: {.box .readmore}
[H.-Y. Kim (2018)](https://doi.org/10.5395/rde.2018.43.e43) explains ANCOVA: a model with a categorical predictor (the group) and a continuous one (the covariate). Its example shows a group difference that might partly be due to a covariate, the same reason we adjust for the pre-test here.

**Use it to read:** how the condition coefficient changes once `stigma_pre` is added to the model.
:::

### Source

Kim, H.-Y. (2018). Statistical notes for clinical researchers: Analysis of covariance (ANCOVA). *Restorative Dentistry & Endodontics, 43*(4), Article e43. https://doi.org/10.5395/rde.2018.43.e43

## Summary

- Correlation can come from causation, **reverse causation**, **confounding**, chance or **selection**.
- A **confounder** causes both X and Y; adjust for it, but you can only adjust for what you measured (and measured well).
- **Causal diagrams** guide adjustment: adjust for **confounders**, not **mediators** (for total effects), and never **colliders**.
- Selecting on a collider (admitted, survived, referred) creates fake correlations.
- **Randomization** removes all confounding; **ANCOVA** with a baseline score makes randomized estimates more precise.
- Without randomization: matching, difference-in-differences, regression discontinuity, natural experiments, each with its own assumption.
- Watch for **selection, survivorship, non-response, measurement and social-desirability bias**, **data drift**, and **regression to the mean**.
