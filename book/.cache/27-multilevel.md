
Our 600 students aren't 600 separate draws. They come in **20 schools**, and students in the same school share teachers, friends and a school culture. Ignore that and your p-values come out too small. **Multilevel models** handle data in groups. Here they are in seven illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** students in the same school are a bit alike, so they carry less information than strangers would. A multilevel model gives each school its **own starting level** and gets the uncertainty right. Count your **real** sample: what was randomized?
:::

::: {.qprev}
Chapter 27 said to respect the design. Our design has students inside schools, so now we model that.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| t-test | a test that compares means (one group vs a number, or two groups). It gives a *t* value and a p-value. |
| *t* (t value) | the number a t-test produces: the difference divided by its noise (standard error). The farther from 0 (in either direction), the stronger the evidence. |
| df (degrees of freedom) | roughly, how much independent information a test has; set by the sample size and the number of groups. You report it in APA. |
| p-value (*p*) | how often luck alone would give a result at least this big if nothing were going on. Small (below .05) = luck is a poor explanation. |
| SE (standard error) | how much an estimate would wobble from sample to sample: the 'noise' in signal ÷ noise. |
| CI (confidence interval) | a range of believable values for the true effect, usually 95%. |
| *r* (correlation) | how strongly two numbers move together, from −1 to +1. |
| ICC (intraclass correlation) | how alike people in the same group (school) are. |
| *b* (coefficient) | in regression, how much the prediction changes for 1 more unit of a predictor. |
:::











::: {.qproblem}
**Is the program effect on stigma still real once we respect that students sit inside 20 schools?**
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** Do CRMHL students have lower stigma than control students once we account for students being grouped in 20 schools?

**The variables we'll use:**

- `school_id`: which school the student attends (20 schools, 30 students each). *Coded:* S01 to S20
- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |school_id |condition | stigma_post|
|:----------|:---------|:---------|-----------:|
|ID001      |S01       |control   |        2.75|
|ID002      |S01       |control   |        4.00|
|ID003      |S01       |control   |          NA|
|ID004      |S01       |control   |        2.00|
|ID061      |S03       |CRMHL     |        2.25|
|ID062      |S03       |CRMHL     |        1.50|
|ID063      |S03       |CRMHL     |        3.00|
|ID064      |S03       |CRMHL     |        2.25|


:::

::: {.qroad}
**The steps in this chapter.** Here's the order you'll work in for multilevel (mixed-effects) model:

1. **Name your variables:** `stigma_post` (numeric outcome); `condition` (predictor measured at the school level); `school_id` (cluster). *(Page 1)*
2. **Look at the data before fitting anything:** is there clustering worth modeling?; enough clusters. *(Pages 2, 10)*
3. **Fit the model** in R. You need it first, because the next checks are run on the fitted model. *(Pages 5, 11)*
4. **Check the fitted model:** residuals roughly normal, with even spread; school-level effects roughly normal. *(Page 10)*
5. **Read the results:** only once the checks pass (or you've switched to the fix they point to). *(Pages 6, 11)*
6. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Pages 8, 9, 12)*
7. **Write it up.** *(Page 13)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

## Page 1: Step 1 · Data in groups

:::: {.qpage}
::: {.qstep}
**Students** (level 1) sit inside **schools** (level 2). And whole **schools** were randomized, not students:

<svg class="qfig" viewBox="0 0 360 150" role="img" aria-label="Schools each containing many students">
<g font-family="Comic Neue, Comic Relief, sans-serif" font-size="13" text-anchor="middle">
<rect x="10" y="20" width="100" height="90" rx="14" fill="#e9f3f9" stroke="#2f86b8" stroke-width="2.5"/>
<rect x="130" y="20" width="100" height="90" rx="14" fill="#eef0f2" stroke="#9aa5b1" stroke-width="2.5"/>
<rect x="250" y="20" width="100" height="90" rx="14" fill="#e9f3f9" stroke="#2f86b8" stroke-width="2.5"/>
<g fill="#2f86b8"><circle cx="35" cy="45" r="6"/><circle cx="60" cy="45" r="6"/><circle cx="85" cy="45" r="6"/><circle cx="35" cy="70" r="6"/><circle cx="60" cy="70" r="6"/><circle cx="85" cy="70" r="6"/><circle cx="47" cy="92" r="6"/><circle cx="73" cy="92" r="6"/></g>
<g fill="#9aa5b1"><circle cx="155" cy="45" r="6"/><circle cx="180" cy="45" r="6"/><circle cx="205" cy="45" r="6"/><circle cx="155" cy="70" r="6"/><circle cx="180" cy="70" r="6"/><circle cx="205" cy="70" r="6"/><circle cx="167" cy="92" r="6"/><circle cx="193" cy="92" r="6"/></g>
<g fill="#2f86b8"><circle cx="275" cy="45" r="6"/><circle cx="300" cy="45" r="6"/><circle cx="325" cy="45" r="6"/><circle cx="275" cy="70" r="6"/><circle cx="300" cy="70" r="6"/><circle cx="325" cy="70" r="6"/><circle cx="287" cy="92" r="6"/><circle cx="313" cy="92" r="6"/></g>
<text x="60" y="14" fill="#2f86b8" font-weight="700">CRMHL school</text><text x="180" y="14" fill="#7a8794" font-weight="700">control school</text><text x="300" y="14" fill="#2f86b8" font-weight="700">CRMHL school</text>
<text x="180" y="138" fill="#646464">… 20 schools × 30 students</text>
</g></svg>
:::

::: {.qstep}
Every school is entirely one condition. For the program, we really have **20** randomized units, not 600. This matters because treating 600 students as independent would make us far too confident.

:::

::: {.qnote}
**Like asking 30 people from one family** whether they like spicy food: you learn a lot about that family, but less about families in general than 30 strangers would tell you.
:::



::: {.qback}
Twenty schools were randomized, not 600 students.
:::

::: {.qnext}
Students are nested. Next: how alike are schoolmates?
:::
::::

<details class="check"><summary>8 classrooms of 25 students; the curriculum was assigned to 4 whole classrooms. How many units were randomized?</summary><div>8 classrooms (not 200 students).</div></details>

## Page 2: Step 2 · How alike are schoolmates? (the ICC)

::: {.qwords}
**New words on this page**

- **Intraclass correlation (ICC):** How alike people in the same group are, from 0 (not at all) to 1 (identical).
:::

:::: {.qpage}
::: {.qstep}
Each school's average stigma (with 95% CI (confidence interval)). Schools differ from each other more than random groups of 30 would:



![Mean stigma in each of the 20 schools.](figures/ch27-o20_p2-1.png)


:::

::: {.qstep}
The **intraclass correlation** (ICC (intraclass correlation)) is the share of all the spread that lies **between** schools. Ours: **ICC = 0.054**. About 5% of the differences in stigma come from which school a student attends. This matters because even a small ICC adds up when each school has 30 students (next page).

:::

::: {.qformula}
$$ICC = \frac{\tau^2}{\tau^2 + \sigma^2}$$

| Symbol | Means | Here |
|---|---|---|
| $\tau^2$ | "tau squared": how much school averages differ (between-school variance) | 0.026 |
| $\sigma^2$ | "sigma squared": how much students differ within a school | 0.456 |
| $ICC$ | the share of all differences that lies between schools | 0.054 |

**In plain English:** Of all the differences between students, what share comes from which school they attend? ICC = .05 means 5% of the differences are "school-level."

**Does R calculate this for you?** Yes: `icc()` from the **performance** package, run on a `lmer()` model, gives it in one line. You can also take the two variances from `VarCorr(model)`.
:::

::: {.qnote}
**5% sounds tiny**, but with 30 students per school it matters a lot. See the next page.
:::



::: {.qback}
Schoolmates are a little alike: ICC (intraclass correlation) = 0.054.
:::

::: {.qnext}
The ICC (intraclass correlation) is small. Next: why it still matters.
:::
::::

<details class="check"><summary>An ICC (intraclass correlation) of 0 would mean what?</summary><div>Students in the same school are no more alike than students in different schools; the clustering doesn't matter.</div></details>

## Page 3: Idea · The cost of the echo

:::: {.qpage}
::: {.qstep}
30 schoolmates partly **echo** each other. The **design effect** measures how much that costs: DEFF = 1 + (students per school − 1) × ICC (intraclass correlation) = 1 + 29 × 0.054 = **2.58**

Clustering makes the uncertainty about 2.6 times bigger (in variance) than it would be with independent students.

:::

::: {.qformula}
$$DEFF = 1 + (m - 1) \times ICC$$

$$n_{\text{eff}} = \frac{n}{DEFF}$$

| Symbol | Means | Here |
|---|---|---|
| $DEFF$ | design effect: how much clustering inflates the variance | 2.58 |
| $m$ | students per school | 30 |
| $n$ | total students | 600 |
| $n_{\text{eff}}$ | effective sample size: the independent-student equivalent | 233 |

**In plain English:** How much does grouping inflate your uncertainty? Even a small ICC gets multiplied by the size of each group, so 30 students per school can turn a tiny echo into a big one.

**Does R calculate this for you?** Not a built-in function, but it's one line of arithmetic once you have the ICC.
:::

::: {.qstep}
Divide your sample by it to get the **effective sample size**. 600 clustered students carry about as much information as **233** independent ones. This helps because it shows, in students, what ignoring schools would hide.



![Clustered students carry less information than the same number of independent students.](figures/ch27-o20_p3-1.png)



:::



::: {.qback}
That costs us: our 600 students carry the information of about 233 independent students.
:::

::: {.qnext}
Ignoring schools makes us overconfident. Next: what multilevel models offer, and two new words: fixed and random effects.
:::
::::

<details class="check"><summary>ICC (intraclass correlation) = 0.10 with 21 students per school. What's the design effect?</summary><div>1 + 20 × 0.10 = 3: you need 3 times as many students to match independent sampling.</div></details>

## Page 4: Idea · What multilevel models add

:::: {.qpage}
::: {.qstep}
**Where we are.** The earlier pages showed the problem: students in the same school are a bit alike, so treating 564 students as fully independent makes us overconfident. A **multilevel model** fixes that by modelling both levels at once: students (level 1) inside schools (level 2).

**Benefits of multilevel models:**

- **Honest uncertainty** when people are grouped (students in schools, measurements within people).
- **No need to average away detail:** you keep every student instead of analyzing 20 school means.
- **Missing data are fine:** a student missing one time point still contributes the others.
- **Questions at several levels:** how much do schools differ? Does a predictor matter more in some schools?
- **No sphericity assumption** for repeated measures (Chapter 19).

:::

::: {.qstep}
**Fixed vs random coefficients.**

- A **fixed** coefficient is one number for everyone: "the program lowers stigma by 0.42 points."
- A **random** coefficient is allowed to **vary across groups**, and the model estimates how much it varies:
  - a **random intercept:** each school has its own starting level;
  - a **random slope:** each school has its own effect of a predictor. Random effects describe the **spread** across schools, not each school separately. The model estimates one number for "how much do schools typically differ," instead of 20 separate school effects. Think of a fixed effect as the average route for a delivery company and the random effect as how much each driver's route usually differs from it.

:::

::: {.qstep}
**The multilevel model**, written in two levels. (The small letters below the line are labels: *i* = student, *j* = school. γ is the Greek letter gamma.)

- **Level 1 (students):** stigma~ij~ = b~0j~ + b~1~ × CRMHL~j~ + error~ij~
- **Level 2 (schools):** b~0j~ = γ~00~ + u~0j~, where u~0j~ is school *j*'s bump up or down.

Each school's intercept is the overall intercept plus its own random deviation. In plain words: every school starts from the overall average, then gets nudged up or down by its own amount.

:::
::: {.qnext}
Next: the multilevel model itself, fitted to our data.
:::
::::

<details class="check"><summary>A model lets the effect of stigma differ from school to school. Is that a fixed or random slope?</summary><div>A random slope.</div></details>

## Page 5: Step 3 · The multilevel model

:::: {.qpage}
::: {.qstep}
A multilevel model lets **each school have its own starting level** (a **random intercept**), then estimates the program effect across schools.



![A multilevel model: each school gets its own starting level.](figures/ch27-o20_p4-1.png)



Each blue line is a school: same slope, different starting height. This helps because the model knows which students share a school.

:::

::: {.qwhy}
**Why a multilevel model here?**

- ✔ Students are **grouped inside schools**, and schoolmates are a bit alike.
- ✔ The program was assigned to **whole schools**.

**Why not ordinary regression?** It treats all 600 students as independent, so its standard errors are too small and results look more certain than they are.
:::

::: {.qnote}
**Assumptions to check:** independence between schools; roughly normal residuals at both levels; equal spread of residuals (homoscedasticity); enough schools. How to check each one, and what to do if one fails: [Chapter 11, Exploring assumptions](10-assumptions.html).
:::




::: {.qstep}
In R, `(1 | school_id)` adds the random intercept:

`lmer(stigma_post ~ condition + (1 | school_id), data = survey)`
:::

::: {.qformula}
$$y_{ij} = \gamma_{0} + \gamma_{1}\,\text{CRMHL}_j + u_j + e_{ij}$$

| Symbol | Means | Here |
|---|---|---|
| $y_{ij}$ | stigma for student *i* in school *j* | |
| $\gamma_0$ | "gamma-zero": average stigma for a typical control school | 2.86 |
| $\gamma_1$ | the program effect (CRMHL − control) | −0.42 |
| $u_j$ | school *j*'s own bump up or down (the random intercept) | SD 0.162 |
| $e_{ij}$ | the student's own leftover difference | SD 0.675 |

**In plain English:** Student i in school j: the overall starting point + the program's effect + a bump for their school + their own personal bump.

**Does R calculate this for you?** Yes: `lmer(stigma_post ~ condition + (1 | school_id), data = survey)` from **lme4** estimates every piece, including the school-to-school spread.
:::



::: {.qback}
A random intercept for school lets each school start at its own level.
:::

::: {.qnext}
We've fitted it. Next: the payoff: the same program effect, now with honest uncertainty.
:::
::::

<details class="check"><summary>What does (1 | school_id) mean in lmer()?</summary><div>Give each school its own intercept (starting level), drawn from a distribution of schools.</div></details>

## Page 6: Step 5 · Same effect, honest uncertainty

:::: {.qpage}
::: {.qstep}
Compare ordinary regression (which pretends students are independent) with the multilevel model:



![The program effect from an ordinary regression and from a multilevel model.](figures/ch27-o20_p5-1.png)


:::

::: {.qstep}
The estimate barely changes (−0.42 vs −0.42), but the **standard error grows** from 0.06 to 0.09. The program effect is the same size; we're just more honest about how sure we are.

- **The problem it fixes:** the ordinary analysis was **overconfident**.

:::

::: {.qstep}
And the real comparison is 20 schools, so the test has about 18 degrees of freedom: t(18) = −4.60, p-value below .001. Still clearly significant, now honestly so.

:::

::: {.qread}


```{.output}
               Estimate Std. Error t value
(Intercept)       2.864      0.065  43.957
conditionCRMHL   -0.424      0.092  -4.604
```



```{.output}
        grp       vcov     sdcor
1 school_id 0.02622415 0.1619387
2  Residual 0.45598706 0.6752681
```



| R says | In plain English |
|---|---|
| (Intercept) 2.86 | A typical control school's average stigma. |
| conditionCRMHL −0.42 | A typical CRMHL school averages 0.42 points **lower**. |
| Std. Error 0.092 | **Std. Error (standard error, SE):** Bigger than ordinary regression's: it counts schools honestly. |
| t value −4.60 | **t value (the t-test value):** Compare with a t distribution with about 18 df (20 schools − 2). |
| school_id variance 0.026 | Schools differ a little (ICC = 0.054). |

**In APA 7:**

> A multilevel model with a random intercept for school (20 schools, 600 students) showed lower stigma in CRMHL schools, *b* = −0.42, *SE* = 0.09, *t*(18) = −4.60, *p* < .001. The intraclass correlation was .05.
:::

<!--THREE-->
::: {.qthree}
**📖 One finding, three steps:** the program effect, counting schools honestly

[Step 1 · What R gives you first: the estimate and its standard error]{.qthree-s}

`lmer()` gives `conditionCRMHL` = **−0.42** with SE (standard error) **0.092**.

The program effect is the same size as before (about 0.42 points lower stigma). The problem is that why is the SE (standard error) bigger than ordinary regression's (0.058)?

[Step 2 · Translate the bigger SE: schoolmates are alike]{.qthree-s}

The ICC (intraclass correlation) is **0.05**. About 5% of the spread in stigma is between schools, so 30 students from one school carry less new information than 30 strangers. This helps because it explains why the honest uncertainty is larger: the program was given to whole schools, so the real sample for it is 20 schools.

[Step 3 · Translate to plain words]{.qthree-s} Even counting schools honestly, CRMHL schools had stigma about 0.4 points lower, and the effect is still clearly real (t-test value about 4.6). This is the version a reviewer will trust.

:::
<!--/THREE-->





::: {.qback}
The program effect barely changes (−0.42), but its standard error grows: *t*(18) = −4.60, still significant.
:::

::: {.qnext}
Uncertainty is honest now. Next: how schools borrow strength from each other.
:::
::::

<details class="check"><summary>Ignoring clustering usually makes p-values too small or too large?</summary><div>Too small: the standard errors are too small, so results look more certain than they are.</div></details>

## Page 7: Idea · Shrinkage: borrowing strength

:::: {.qpage}
::: {.qstep}
A new restaurant has **3 reviews** averaging 5 stars. Another has **500** averaging 4.3. A sensible guess pulls the new place toward the typical restaurant. Multilevel models do the same with schools:



![Shrinkage: each school's estimate is pulled toward the overall mean, more so for small schools.](figures/ch27-o20_p6-1.png)


:::

::: {.qstep}
Open circles: each school's raw average. Filled circles: the model's estimate, pulled toward its condition's average (dashed). The most extreme schools move the most, because their averages are the least trustworthy. This **partial pooling** gives better estimates for every school, especially small or unusual ones.

:::



::: {.qback}
The model pulls extreme schools toward their condition's average.
:::

::: {.qnext}
Next: letting not just starting levels but **effects** vary from school to school.
:::
::::

<details class="check"><summary>Which schools get pulled toward the average the most?</summary><div>Small or noisy schools, and those far from the average.</div></details>

## Page 8: Step 6 · Random slopes and more

::: {.qwords}
**New words on this page**

- **Centring:** Subtracting a mean from a predictor so that 0 means 'average'.
:::

:::: {.qpage}
::: {.qstep}
Schools can differ not only in starting level but also in **how strongly** a predictor matters. That's a **random slope**. In R: `(1 + predictor | school_id)`. The program (or stigma) could matter more in some schools than others, and the model can measure that.



![Random slopes: the effect of a predictor differs from school to school.](figures/ch27-o20_p7-1.png)



:::

::: {.qstep}
Other uses: **repeated measures** (times nested in people, keeping people with missing time points), **three levels** `(1 | school/classroom)`, and **yes/no outcomes** with `glmer(..., family = binomial)`.
:::

::: {.qnote}
**Centering tip:** split a student's score into "vs my classmates" and "my school vs others." Having more family support than your classmates can matter differently from attending a high-support school.
:::



::: {.qsolved}
**Problem solved:** yes. Even counting schools honestly, CRMHL lowered stigma by about 0.42 points (*p* < .001). Ignoring the schools would have made us overconfident, but not wrong about the direction.
:::

::: {.qnext}
We have the ideas. Next: how to judge and compare multilevel models.
:::
::::

<details class="check"><summary>A student's support is 4.0, their school's average 3.2, the district's 3.5. Split it into within- and between-school parts.</summary><div>Within: 4.0 − 3.2 = +0.8. Between: 3.2 − 3.5 = −0.3.</div></details>

::: {.qtip}
**Tip:** Before fitting any model, ask: what was randomized, and what are people grouped in? The answers tell you what your model needs to include.
:::

## Page 9: Step 6 · Comparing models

::: {.qwords}
**New words on this page**

- **REML:** Restricted maximum likelihood: a fitting method for multilevel models that gives better estimates of the random effects.
:::

:::: {.qpage}
::: {.qstep}
**Assessing the fit.** Multilevel models are fitted by **maximum likelihood** (finding the numbers that make the observed data most likely; Chapter 24 introduced it), so fit is judged with:

- **−2 log-likelihood** (the deviance): smaller = better;
- **AIC** and **BIC**: smaller = better, penalizing extra parameters.

Think of it like comparing two explanations of the same story: the one that explains the facts better wins, unless it needs many more assumptions to do it.

**Comparing models:** for two **nested** models (one is the other plus extra terms), the drop in −2LL is a **likelihood-ratio** χ² test, with df = number of extra parameters. Fit models with `REML = FALSE` (ML) when comparing **fixed** effects; REML (the default) gives better variance estimates for the final model.
:::

::: {.qstep}
**Types of covariance structures** describe how random effects (or repeated measurements) relate:

- **Variance components** (independent random effects): the simplest.
- **Unstructured:** random intercepts and slopes can correlate (lme4's default for `(1 + x | group)`).
- **For repeated measures:** structures like **AR(1)** (measurements closer in time correlate more), available in the **nlme** package.

A covariance structure is a rule about which measurements or effects are allowed to go together, and how strongly. Pick the simplest structure that fits; compare options with AIC or likelihood-ratio tests.

:::
::: {.qnext}
Next: practical issues: assumptions, sample size, and centring predictors so 0 means something.
:::
::::

<details class="check"><summary>When comparing two models with different fixed effects, should you fit them with REML or ML?</summary><div>ML (REML = FALSE): REML likelihoods aren't comparable across different fixed effects.</div></details>

## Page 10: Step 4 · Assumptions, sample size and centring

::: {.qwords}
**New words on this page**

- **Kenward–Roger / Satterthwaite:** Ways of working out degrees of freedom (and p-values) in multilevel models.
:::

:::: {.qpage}
::: {.qstep}
**Assumptions.** The same as regression (linearity, normal residuals, equal spread) at **each level**, plus random effects that are roughly normal, and independence **between** the highest-level groups. How to check them: [Chapter 11, Exploring assumptions](10-assumptions.html), and the checklist there.
:::

::: {.qstep}
**Sample size and power.** What matters most is the number of **groups** (schools), not just people:

- fixed effects can be estimated with fairly few groups, but school-level variances and their standard errors need many (about 50 groups for good accuracy);
- with few groups (like our 20), use REML and the **Kenward–Roger** correction for p-values;
- power for a school-level effect (like the program) depends mostly on the number of schools.

:::

::: {.qstep}
**Centring variables.** Shifting a predictor so that 0 means something. Why bother? The intercept is the prediction when every predictor is 0, but nobody has a starting stigma of 0 (the scale runs from 1 to 5), so the intercept describes an impossible student. Centring fixes that:

- **Grand-mean centring:** subtract the overall mean. The intercept becomes "the predicted outcome for an average student." Doesn't change the slopes.
- **Group-mean centring:** subtract each **school's** mean. Separates the **within-school** effect (a student higher than their schoolmates) from the **between-school** effect (add the school means as a separate predictor).



```{.r}
mld <- survey |>
  select(stigma_post, stigma_pre, condition, school_id) |>
  drop_na() |>
  mutate(pre_gm = stigma_pre - mean(stigma_pre)) |>        # grand-mean centred
  group_by(school_id) |>
  mutate(pre_school = mean(stigma_pre),                      # each school's mean
         pre_cwc = stigma_pre - pre_school) |>               # group-mean centred
  ungroup()
mld |> summarise(mean_pre_gm = mean(pre_gm), mean_pre_cwc = mean(pre_cwc)) |> round(3)
```



```{.output}
# A tibble: 1 × 2
  mean_pre_gm mean_pre_cwc
        <dbl>        <dbl>
1           0            0
```



In the code, `mld` keeps students with all four columns. `pre_gm` subtracts the overall mean; `ave()` computes each school's mean (`pre_school`); `pre_cwc` subtracts that school mean ("centred within cluster"). The last line checks that both centred versions average 0. Both centred versions average 0, so the intercept describes a typical student.

:::
::: {.qnext}
Next: building a multilevel model in R, one step at a time.
:::
::::

<details class="check"><summary>What does group-mean centring separate?</summary><div>The within-group effect (relative to your group) from the between-group effect (differences between group averages).</div></details>

## Page 11: Steps 3–5 in R

::: {.qwords}
**New words on this page**

- **Singular fit:** R's warning that a random effect was estimated as zero: the model is more complex than the data can support.
:::

:::: {.qpage}
::: {.qstep}
**Now we build a multilevel model in R, one step at a time**, checking at each step whether the new piece earns its place.

**Packages:** **lme4** (`lmer()`, "linear mixed-effects regression"), **lmerTest** (adds p-values), **ggplot2**. **Entering the data:** long format, one row per student, with a school ID column. **Picturing the data:** each school's mean (Page 7 showed them).

**Ignoring the data structure** first, for comparison:



```{.r}
summary(aov(stigma_post ~ condition, data = mld))                    # ANOVA
```



```{.output}
             Df Sum Sq Mean Sq F value   Pr(>F)    
condition     1  25.13   25.13    52.4 1.49e-12 ***
Residuals   562 269.52    0.48                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



```{.r}
round(coef(summary(lm(stigma_post ~ condition + stigma_pre, data = mld)))[2, ], 3)   # ANCOVA
```



```{.output}
  Estimate Std. Error    t value   Pr(>|t|) 
    -0.377      0.049     -7.763      0.000 
```



Both treat the 564 students as independent, so their standard errors are too small if schools matter.

:::

::: {.qstep}
**Assessing the need for a multilevel model:** compare an intercept-only regression (no predictors, everyone gets the same prediction) with an intercept-only multilevel model (each school gets its own average). In `lmer()`, `(1 | school_id)` means "let the intercept (`1`) differ by school"; `REML = FALSE` uses ordinary maximum likelihood so the models can be compared:



```{.r}
l0 <- lm(stigma_post ~ 1, data = mld)
mm0 <- lmer(stigma_post ~ 1 + (1 | school_id), data = mld, REML = FALSE)
anova(mm0, l0)
```



```{.output}
Data: mld
Models:
l0: stigma_post ~ 1
mm0: stigma_post ~ 1 + (1 | school_id)
    npar    AIC    BIC  logLik deviance  Chisq Df
l0     2 1238.4 1247.0 -617.19   1234.4          
mm0    3 1196.4 1209.4 -595.20   1190.4 43.974  1
    Pr(>Chisq)    
l0                
mm0  3.328e-11 ***
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



Letting schools have their own intercepts improves the fit (χ²(1) = 44.0, p-value < .001). Schools differ, so a multilevel model is needed.

:::

::: {.qstep}
**Adding fixed effects, random slopes and an interaction**, one at a time. `(1 + pre_gm | school_id)` lets both the intercept **and** the effect of starting stigma differ by school (a random slope); `condition * pre_gm` adds their interaction. `anova()` compares the five models in order:



```{.r}
mm1 <- lmer(stigma_post ~ condition + (1 | school_id), data = mld, REML = FALSE)
mm2 <- lmer(stigma_post ~ condition + pre_gm + (1 | school_id), data = mld, REML = FALSE)
mm3 <- lmer(stigma_post ~ condition + pre_gm + (1 + pre_gm | school_id), data = mld, REML = FALSE)
mm4 <- lmer(stigma_post ~ condition * pre_gm + (1 + pre_gm | school_id), data = mld, REML = FALSE)
anova(mm0, mm1, mm2, mm3, mm4)
```



```{.output}
Data: mld
Models:
mm0: stigma_post ~ 1 + (1 | school_id)
mm1: stigma_post ~ condition + (1 | school_id)
mm2: stigma_post ~ condition + pre_gm + (1 | school_id)
mm3: stigma_post ~ condition + pre_gm + (1 + pre_gm | school_id)
mm4: stigma_post ~ condition * pre_gm + (1 + pre_gm | school_id)
    npar     AIC    BIC  logLik deviance    Chisq Df
mm0    3 1196.40 1209.4 -595.20  1190.40            
mm1    4 1182.82 1200.2 -587.41  1174.82  15.5808  1
mm2    5  985.32 1007.0 -487.66   975.32 199.5049  1
mm3    7  989.32 1019.7 -487.66   975.32   0.0000  2
mm4    8  991.31 1026.0 -487.65   975.31   0.0105  1
    Pr(>Chisq)    
mm0               
mm1  7.905e-05 ***
mm2  < 2.2e-16 ***
mm3     1.0000    
mm4     0.9182    
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



- **Condition** (mm1) and **starting stigma** (mm2) each improve the model clearly.
- **A random slope** for starting stigma (mm3) adds nothing: schools don't differ in how strongly starting stigma predicts later stigma. R may warn of a **singular fit**, meaning a variance was estimated at 0: simplify the model.
- **The interaction** (mm4) adds nothing either: the program helped students at every starting level.
- **A notable result:** once starting stigma is in the model, the schools' own variance drops to about 0. School differences in stigma afterwards were mostly differences in where their students **started**.

:::
::: {.qnext}
Students inside schools is one kind of grouping. Next: measurements inside students, which lets us model change over time.
:::
::::

<details class="check"><summary>R warns "boundary (singular) fit" after you add a random slope. What does that usually mean?</summary><div>A random-effect variance was estimated as (nearly) zero, so the model is too complex for the data; drop that random effect.</div></details>

## Page 12: Step 6 · Growth models

::: {.qwords}
**New words on this page**

- **Growth model:** A multilevel model for how people change over time.
:::

:::: {.qpage}


::: {.qstep}
A **growth model** is a multilevel model for **change over time**: measurements (level 1) are nested within people (level 2). Each student gets their own starting point and, optionally, their own rate of change.

**Growth curves (polynomials):** time can enter as a straight line (**linear**), with one bend (**quadratic**, time²), or more bends (cubic). Our example: stigma before (time 0), after (1) and later (2), for 520 students.

**Restructuring the data:** wide → long, one row per student per time (Chapter 19). Time is coded 0, 1, 2 so that the intercept is the starting point (before the program).

Think of it like each student drawing their own line (or curve) through their three scores; the model finds the average line and how much students' lines differ.
:::

::: {.qstep}
**Building the model step by step.** `I(time^2)` adds time squared: the quadratic term that lets the line bend (`I()` tells R to do the math literally). `(1 + time | id)` gives each student their own starting level and their own rate of change:



```{.r}
suppressMessages(library(lmerTest))
gr1 <- lmer(stigma ~ time + (1 | id), data = g27, REML = FALSE)                   # time as a fixed effect
gr2 <- lmer(stigma ~ time + (1 + time | id), data = g27, REML = FALSE)            # random slopes for time
gr3 <- lmer(stigma ~ time + I(time^2) + (1 + time | id), data = g27, REML = FALSE)  # add a quadratic
gr4 <- lmer(stigma ~ condition * (time + I(time^2)) + (1 + time | id), data = g27, REML = FALSE)
anova(gr1, gr2, gr3, gr4)
```



```{.output}
Data: g27
Models:
gr1: stigma ~ time + (1 | id)
gr2: stigma ~ time + (1 + time | id)
gr3: stigma ~ time + I(time^2) + (1 + time | id)
gr4: stigma ~ condition * (time + I(time^2)) + (1 + time | id)
    npar    AIC    BIC  logLik deviance   Chisq Df
gr1    4 2874.6 2896.0 -1433.3   2866.6           
gr2    6 2729.6 2761.8 -1358.8   2717.6 148.911  2
gr3    7 2683.5 2720.9 -1334.7   2669.5  48.170  1
gr4   10 2617.8 2671.3 -1298.9   2597.8  71.724  3
    Pr(>Chisq)    
gr1               
gr2  < 2.2e-16 ***
gr3  3.909e-12 ***
gr4  1.824e-15 ***
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



- **Random slopes** (gr2): students change at different rates, a big improvement.
- **Quadratic term** (gr3): change isn't a straight line; it bends.
- **Condition × time** (gr4): the shape of change differs by condition. The best model by far.

:::

::: {.qstep}


```{.r}
round(coef(summary(gr4))[, c("Estimate", "Std. Error", "Pr(>|t|)")], 3)
```



```{.output}
                         Estimate Std. Error Pr(>|t|)
(Intercept)                 2.944      0.043    0.000
conditionCRMHL             -0.106      0.060    0.078
time                       -0.078      0.052    0.129
I(time^2)                   0.010      0.023    0.652
conditionCRMHL:time        -0.530      0.072    0.000
conditionCRMHL:I(time^2)    0.211      0.032    0.000
```



Control students barely changed (time and time² near 0). For CRMHL students, the **linear** term is strongly negative (stigma fell) and the **quadratic** term is positive (the fall levelled off): drop, then flatten.

- **Modelling the covariance structure:** with more time points you could compare structures like AR(1) using **nlme**; with three points, random intercepts and slopes are enough.
- **Higher-order polynomials:** with 3 time points, a quadratic is the most you can fit; more points allow cubic curves.
- **Further analysis:** add predictors of **who** changed more (for example, family support) as interactions with time.

:::
::: {.qnext}
Last page: how to report a multilevel model.
:::
::::

<details class="check"><summary>In a growth model, what does a positive quadratic term combined with a negative linear term describe?</summary><div>A decline that slows down and levels off (a curve that bends upward).</div></details>

## Page 13: Step 7 · Writing it up

:::: {.qpage}
::: {.qstep}
Report the structure, how you built the model, the fixed effects and the random effects:

> A multilevel model with students (level 1) nested in 20 schools (level 2) was fitted with lme4. An intercept-only model showed that schools differed in stigma, χ²(1) = 44.0, *p* < .001. Adding condition and grand-mean-centred starting stigma improved the model; a random slope for starting stigma and the condition × starting stigma interaction did not. In the final model, CRMHL students had lower stigma than control students, *b* = −0.38, *SE* = 0.048, and starting stigma predicted later stigma, *b* = 0.53. A growth model showed that CRMHL students' stigma fell after the program and then levelled off, whereas control students' stigma did not change (condition × time and condition × time² interactions, both *p* < .001).
:::

::: {.qstep}

- **Also report:** the estimation method (ML or REML), how p-values were obtained (for example Satterthwaite or Kenward–Roger), the random-effect variances and any convergence or singular-fit warnings.

This helps because readers can judge whether the structure was handled properly.

:::
::::

<details class="check"><summary>Name two details about estimation that a multilevel write-up should include.</summary><div>For example: ML or REML, and how degrees of freedom or p-values were obtained (Satterthwaite or Kenward–Roger).</div></details>

## Page 14: Step 2 · A worked example by hand: the ICC and the design effect



:::: {.qpage}
::: {.qstep}
A model with no predictors, just schools, splits the variation in willingness into two parts:



```{.r}
m0 <- lme4::lmer(help_intent ~ 1 + (1 | school_id), data = survey)
lme4::VarCorr(m0)                  # standard deviations of the two parts
```



```{.output}
 Groups    Name        Std.Dev.
 school_id (Intercept) 0.30649 
 Residual              1.26022 
```



- Between schools: τ~00~ = 0.306² = **0.094**
- Within schools (between students): σ² = 1.260² = **1.588**

**The intraclass correlation (ICC)** is the share of the variation that lies between schools:

$$ICC = \frac{\tau_{00}}{\tau_{00} + \sigma^2} = \frac{0.094}{0.094 + 1.588} = 0.056$$

About 5.6% of the differences in willingness are differences between schools.
:::

::: {.qstep}
**Why even a small ICC matters: the design effect.** Students in the same school are a bit alike, so they carry less independent information than strangers. With about m = 26.8 students per school:

$$\text{Design effect} = 1 + (m - 1) \times ICC = 1 + (26.8 - 1)(0.056) = 2.44$$

The **effective sample size** is n ÷ design effect = 535 ÷ 2.44 ≈ **219**. Analyzing the 535 students as if they were independent would make standard errors too small, by a factor of about √2.44 = 1.56. That's what multilevel models correct.
:::

::: {.qnote}
**Analogy:** asking 30 people from one family about the family's holidays gives you less new information than asking 30 strangers. Classmates are like a loose family: they share teachers and surroundings.
:::
::::

## Page 15: Practice problems



**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. When students are nested in schools, their scores are not \_\_\_\_\_.</summary><div>independent</div></details>

<details class="check"><summary>b. The ICC is the share of variation that lies \_\_\_\_\_ groups.</summary><div>between</div></details>

<details class="check"><summary>c. A random intercept lets each school have its own \_\_\_\_\_; a random slope lets each school have its own \_\_\_\_\_.</summary><div>average level; effect of a predictor</div></details>

<details class="check"><summary>d. Estimates for small schools are pulled toward the overall mean. This is called \_\_\_\_\_.</summary><div>shrinkage</div></details>

<details class="check"><summary>e. Ignoring clustering makes standard errors too \_\_\_\_\_ and p-values too \_\_\_\_\_.</summary><div>small; small (too many false alarms)</div></details>

**2. ICC for stigma.** Compute the ICC of `stigma_post` across schools.

<details class="check"><summary>Answer</summary><div>



`lmer(stigma_post ~ 1 + (1 | school_id), data = survey)`: τ~00~ = 0.071, σ² = 0.456, ICC = 0.135. About 14% of the variation in stigma is between schools, partly because half the schools got the program.

</div></details>

**3. The program effect, honestly.** Fit `stigma_post ~ condition + (1 | school_id)` and compare the condition standard error with an ordinary `lm()`.

<details class="check"><summary>Answer</summary><div>



Both give a similar estimate (about −0.42 points lower stigma in CRMHL), but the multilevel standard error is 0.092, vs 0.058 from `lm()`. The program was assigned to whole schools, so the multilevel model's larger, honest standard error is the right one.

</div></details>

## Page 16: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** Do CRMHL students have lower stigma than control students once we account for students being grouped in 20 schools?

**Why a multilevel model?** Students in the same school are more alike than students from different schools, and the program was given to **whole schools**. An ordinary regression treats all 600 students as independent, which makes it overconfident. A multilevel model accounts for the grouping. Our hypotheses:

- **H₀:** accounting for schools, condition makes no difference to stigma (*b* = 0).
- **H₁:** it does.
- **α = .05.**

:::

::: {.qstep}
### Step 1 · Name your variables

- `stigma_post`: the outcome (1 to 5).
- `condition`: the predictor, which applies to whole schools (control or CRMHL).
- `school_id`: the cluster (20 schools).

:::

::: {.qstep}
### Step 2 · Look at the data before fitting the main model

*Check: is there clustering worth modeling?* We fit an "empty" model with no predictors, just to measure how alike schoolmates are:



```{.r}
m0_27 <- lme4::lmer(stigma_post ~ 1 + (1 | school_id), data = survey)
performance::icc(m0_27)
```



```{.output}
# Intraclass Correlation Coefficient

    Adjusted ICC: 0.135
  Unadjusted ICC: 0.135
```



**Result:** the ICC (intraclass correlation) is .135: 13.5% of the differences in stigma lie **between schools**. That's well above .05, so clustering matters and we need the multilevel model.

*Check: enough clusters?*



```{.r}
survey |> distinct(school_id, condition) |> count(condition)    # number of schools in each condition
```



```{.output}
  condition  n
1   control 10
2     CRMHL 10
```



**Result:** 20 schools, 10 in each condition. That's at the low end but workable, as long as we use the Kenward–Roger or Satterthwaite correction (which **lmerTest** does) for honest p-values.
:::

::: {.qstep}
### Step 3 · Fit the model



```{.r}
m1_27 <- lmerTest::lmer(stigma_post ~ condition + (1 | school_id), data = survey)
```


:::

::: {.qstep}
### Step 4 · Check the fitted model



```{.r}
par(mfrow = c(1, 2), mar = c(4, 4, 2.5, 1))
plot(fitted(m1_27), resid(m1_27), xlab = "Fitted", ylab = "Residuals"); abline(h = 0, lty = 2)
qqnorm(resid(m1_27), main = ""); qqline(resid(m1_27))
```



![](figures/ch27-p27_d-1.png)



```{.r}
par(mfrow = c(1, 1))
```



**Results:** the residuals form an even band around 0 (two clusters of fitted values, one per condition), and the Q-Q points follow the line. **Passes.** With only 20 schools, the school-level effects are hard to judge, but nothing looks alarming.
:::

::: {.qstep}
### Step 5 · Read the results



```{.r}
summary(m1_27)$coefficients
```



```{.output}
                 Estimate Std. Error       df   t value
(Intercept)     2.8644644 0.06516533 17.95556 43.956880
conditionCRMHL -0.4239763 0.09209630 17.90728 -4.603619
                   Pr(>|t|)
(Intercept)    9.839894e-20
conditionCRMHL 2.232349e-04
```



```{.r}
confint(m1_27, quiet = TRUE)
```



```{.output}
                     2.5 %     97.5 %
.sig01          0.07316024  0.2451112
.sigma          0.63704982  0.7174811
(Intercept)     2.73728079  2.9917086
conditionCRMHL -0.60386940 -0.2442720
```



**What it says:** CRMHL students' stigma is 0.42 points lower, SE = 0.09, t(17.9) = −4.60, p < .001, 95% CI [−0.60, −0.24]. We **reject H₀**. Notice the degrees of freedom: about 18, not about 560. That's because the program was assigned to only 20 schools, so the effective sample size for this question is the number of schools.

Compare an ordinary regression that ignores schools:



```{.r}
round(coef(summary(lm(stigma_post ~ condition, data = survey)))[2, ], 3)
```



```{.output}
  Estimate Std. Error    t value   Pr(>|t|) 
    -0.422      0.058     -7.239      0.000 
```



The estimate is almost the same (−0.42), but its SE is 0.06 instead of 0.09: about a third too small, so the ordinary regression is overconfident. Here the conclusion survives, but with a smaller effect or fewer schools, ignoring clustering could turn luck into a "finding."
:::

::: {.qstep}
### Step 6 · What next?

The random-effect SD for schools is 0.16 (`summary(m1_27)` shows it under "Random effects"): schools differ somewhat even within the same condition. Natural next steps: add the pre-test as a predictor (it usually shrinks the SE further), and check whether the program's effect varies from school to school with a random slope (Page 8).
:::

::: {.qstep}
### Step 7 · Answer the question in plain words

**Plain answer:** Yes. Even after accounting for students being grouped in schools, CRMHL students had lower stigma, by about 0.4 points. Ignoring the schools would have made us overconfident about how precise that estimate is.

**Write-up (APA style):**

> A multilevel model with students nested in 20 schools (ICC = .135) showed that CRMHL students reported lower stigma than control students, *b* = −0.42, *SE* = 0.09, *t*(17.9) = −4.60, *p* < .001, 95% CI [−0.60, −0.24] (Satterthwaite degrees of freedom).
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

- *Is there clustering worth modeling?:* ICC near 0: ordinary regression gives similar answers, but the multilevel model is still safe.
- *Enough clusters:* Few clusters: use REML with the Kenward–Roger correction (`lmerTest`), or cluster-robust standard errors.
- *Residuals roughly normal, with even spread:* A transformation or robust methods.
- *School-level effects roughly normal:* Report it as a limitation; results are usually robust.

:::
::::

::: {.qwrong}
**What could go wrong?** **Counting students when schools were randomized.** If the program was handed out school by school, your real sample size is closer to 20 schools than 600 students. Ignore that and your results look far more certain than they are.
:::

## Do it in R



```{.r}
library(lme4)
m <- lmer(stigma_post ~ condition + (1 | school_id), data = survey)
summary(m)$coefficients
```



```{.output}
                 Estimate Std. Error       df   t value
(Intercept)     2.8644644 0.06516533 17.95556 43.956880
conditionCRMHL -0.4239763 0.09209630 17.90728 -4.603619
                   Pr(>|t|)
(Intercept)    9.839894e-20
conditionCRMHL 2.232349e-04
```



```{.r}
vc <- as.data.frame(VarCorr(m))
vc$vcov[1] / sum(vc$vcov)
```



```{.output}
[1] 0.05438312
```



::: {.box .code}
Here's what each part does:

- `lmer()` (from `lme4`) fits a multilevel model. `(1 | school_id)` gives each school its own intercept.
- `summary(m)$coefficients` shows the program effect and its (honest) standard error.
- `VarCorr(m)` holds the between-school and within-school variances; the first divided by their total is the **ICC (intraclass correlation)**.

:::

## Reading the output and writing it in APA 7





### Reading `summary(lmer())`



```{.r}
summary(m)
```



```{.output}
Linear mixed model fit by REML. t-tests use
  Satterthwaite's method [lmerModLmerTest]
Formula: stigma_post ~ condition + (1 | school_id)
   Data: survey

REML criterion at convergence: 1182.2

Scaled residuals: 
     Min       1Q   Median       3Q      Max 
-2.61572 -0.72373 -0.00208  0.71642  2.95721 

Random effects:
 Groups    Name        Variance Std.Dev.
 school_id (Intercept) 0.02622  0.1619  
 Residual              0.45599  0.6753  
Number of obs: 564, groups:  school_id, 20

Fixed effects:
               Estimate Std. Error       df t value
(Intercept)     2.86446    0.06517 17.95556  43.957
conditionCRMHL -0.42398    0.09210 17.90728  -4.604
               Pr(>|t|)    
(Intercept)     < 2e-16 ***
conditionCRMHL 0.000223 ***
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

Correlation of Fixed Effects:
            (Intr)
condtnCRMHL -0.708
```



| Block | What R prints | What it means | In APA |
|---|---|---|---|
| Header | `fit by REML`, `Formula` | Estimation method and model | Say "linear mixed model (REML)" and describe the random effects |
| **Random effects** | `school_id (Intercept)` Variance and Std.Dev. | How much schools differ in their average stigma | Report the variance or SD, and the ICC |
| | `Residual` | How much students differ within schools | Used for the ICC |
| | `Number of obs: 564, groups: school_id, 20` | Students and clusters | *N* = 564 students in 20 schools |
| **Fixed effects** | `Estimate` | The coefficient, read like a regression slope | *b* |
| | `Std. Error` | Its standard error | *SE* |
| | `t value` | Estimate ÷ SE | *t*(df) |
| | **no *p* value** | lme4 deliberately doesn't print one, because the right df is debatable | Say how you got *p* (here, df = number of schools − 2) |
| Correlation of fixed effects | How the estimates move together | Not reported |

::: {.box .mistake}
lme4 gives *t* values but no *p* values, and that's on purpose. Don't treat *t* > 2 as "significant" without saying so. Common choices are a conservative df based on the number of clusters (as in this chapter), or the Satterthwaite df from the **lmerTest** package. Report which one you used.
:::

::: {.box .apa}
Because schools were randomized, we fitted a linear mixed model with a random intercept for school (20 schools, *N* = 564 students). Schools varied modestly in average stigma (school-level *SD* = 0.16, ICC = .06). Students in CRMHL schools reported lower stigma after the program than students in control schools, *b* = −0.42, *SE* = 0.09, 95% CI [−0.62, −0.23], *t*(18) = −4.60, *p* < .001, with degrees of freedom based on the number of schools.
:::

Note the order: design and random effects first (so readers know the model), then the fixed effect that answers the research question.

::: {.box .papers}
The Guide Cymru trial analyzed pupils nested in schools with multilevel models and reported the clustering in its method section, giving the average ICC (about .02) rather than putting it in the results (Simkiss et al., 2023). Either place is fine in APA style, as long as readers can find it.
:::

### What the numbers mean in plain words

::: {.box .meaning}
Here's each number from the multilevel model, decoded:

| Number | Plain-English meaning |
|---|---|
| `conditionCRMHL` *b* = −0.42 | Read it exactly like a regression coefficient: students in CRMHL schools scored about 0.42 points **lower** in stigma (1–5 scale) than students in control schools. |
| *SE* = 0.09 | Bigger than ordinary regression's SE, because 600 students in 20 schools carry less independent information than 600 unrelated students. |
| `(Intercept)` = 2.86 | The predicted stigma for a student in a typical **control** school (the comparison group). |
| School *SD* = 0.16 | Typical schools' average stigma sits within about 0.16 points of the overall average. |
| Residual *SD* = 0.68 | Students within the same school differ by about 0.68 points: much more than schools differ from each other. |
| ICC = .06 | About 6% of all the differences in stigma lie **between** schools; the other 94% lie between students in the same school. |
:::

::: {.box .readmore}
[Brown (2021)](https://doi.org/10.1177/2515245920960351) is an approachable tutorial on mixed-effects models in R with the lme4 package, the package used in this chapter. It avoids heavy math, includes R code throughout, and shares its data and script so you can follow along.

**Use it to read:** the random-effects and fixed-effects blocks of `summary(lmer())`.
:::

### Practice

::: {.box .worked}
**Problem.** Write the results using ICC = .05, b = −0.42, SE = 0.09, t(18) = −4.60, p < .001.

**Answer:** "A linear mixed model with a random intercept for school (ICC = .05) showed lower post-program stigma in CRMHL schools than in control schools, *b* = −0.42, *SE* = 0.09, *t*(18) = −4.60, *p* < .001."
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

Simkiss, N. J., Gray, N. S., Kemp, A. H., Dunne, C., & Snowden, R. J. (2023). A randomised controlled trial evaluating the Guide Cymru mental health literacy intervention programme in year 9 (age 13–14) school pupils in Wales. *BMC Public Health, 23*, Article 1062. https://doi.org/10.1186/s12889-023-15922-2

Brown, V. A. (2021). An introduction to linear mixed-effects modeling in R. *Advances in Methods and Practices in Psychological Science, 4*(1). https://doi.org/10.1177/2515245920960351

## Summary

- **Nested** (clustered) data break the independence assumption; ignoring it makes standard errors too small.
- The **ICC** is the share of variation between clusters. **Design effect** = 1 + (m − 1) × ICC; effective n = n / DEFF.
- **Multilevel models** have **fixed effects** (averages) and **random effects** (how clusters vary). `lmer(y ~ x + (1 | cluster))`.
- When treatment is assigned to clusters, the number of **clusters** drives your power and degrees of freedom.
- Analysing cluster means is a simple, honest check.
- **Partial pooling** shrinks noisy cluster estimates toward the average.
- **Random slopes** let effects vary across clusters; with few clusters, expect singular fits.
- Multilevel models also handle longitudinal data, more levels and binary outcomes.

::: {.qnext}
**Next chapter:** Chapter 29 shows how to deal with missing answers and measurement error.

[Go to Chapter 29 →](28-missing-measurement.html)
:::
