
Our 600 students aren't 600 separate draws. They come in **20 schools**, and students in the same school share teachers, friends and a school culture. Ignore that and your p-values come out too small. **Multilevel models** handle data in groups. Here they are in seven illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** students in the same school are a bit alike, so they carry less information than strangers would. A multilevel model gives each school its **own starting level** and gets the uncertainty right. Count your **real** sample: what was randomized?
:::

::: {.qprev}
Chapter 19 said to respect the design. Our design has students inside schools, so now we model that.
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

## Page 1: Data in groups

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
Every school is entirely one condition.

- **What this means:** for the program, we really have **20** randomized units, not 600.
- **Why it matters:** treating 600 students as independent would make us far too confident.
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

## Page 2: How alike are schoolmates?

:::: {.qpage}
::: {.qstep}
Each school's average stigma (with 95% CI (confidence interval)). Schools differ from each other more than random groups of 30 would:



![](figures/ch21-o20_p2-1.png)


:::

::: {.qstep}
The **intraclass correlation** (ICC (intraclass correlation)) is the share of all the spread that lies **between** schools. Ours: **ICC = 0.054**.

- **What this means:** about 5% of the differences in stigma come from which school a student attends.
- **Why it matters:** even a small ICC adds up when each school has 30 students (next page).
:::

::: {.qformula}
$$ICC = \frac{\tau^2}{\tau^2 + \sigma^2}$$

| Symbol | Means | Here |
|---|---|---|
| $\tau^2$ | "tau squared": how much school averages differ (between-school variance) | 0.026 |
| $\sigma^2$ | "sigma squared": how much students differ within a school | 0.456 |
| $ICC$ | the share of all differences that lies between schools | 0.054 |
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

## Page 3: The cost of the echo

:::: {.qpage}
::: {.qstep}
30 schoolmates partly **echo** each other. The **design effect** measures how much that costs: DEFF = 1 + (students per school − 1) × ICC (intraclass correlation) = 1 + 29 × 0.054 = **2.58**

- **What this means:** clustering makes the uncertainty about 2.6 times bigger (in variance) than it would be with independent students.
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
:::

::: {.qstep}
Divide your sample by it to get the **effective sample size**.

- **What this means:** 600 clustered students carry about as much information as **233** independent ones.
- **Why it helps:** it shows, in students, what ignoring schools would hide.



![](figures/ch21-o20_p3-1.png)



:::



::: {.qback}
That costs us: our 600 students carry the information of about 233 independent students.
:::

::: {.qnext}
Clustering costs information. Next: the model that accounts for it.
:::
::::

<details class="check"><summary>ICC (intraclass correlation) = 0.10 with 21 students per school. What's the design effect?</summary><div>1 + 20 × 0.10 = 3: you need 3 times as many students to match independent sampling.</div></details>

## Page 4: The multilevel model

:::: {.qpage}
::: {.qstep}
A multilevel model lets **each school have its own starting level** (a **random intercept**), then estimates the program effect across schools.



![](figures/ch21-o20_p4-1.png)



- **What this means:** each blue line is a school: same slope, different starting height.
- **Why it helps:** the model knows which students share a school.
:::

::: {.qwhy}
**Why a multilevel model here?**

- ✔ Students are **grouped inside schools**, and schoolmates are a bit alike.
- ✔ The program was assigned to **whole schools**.

**Why not ordinary regression?** It treats all 600 students as independent, so its standard errors are too small and results look more certain than they are.
:::

<!--ASSUME-->
::: {.qassume}
**✅ Check the assumptions: multilevel model**

::: {.qa}
[Independence between schools]{.qa-t}

**What it means:** Students within a school can be alike (that's what the model handles), but **schools** must be independent of each other.

**Why it matters:** The model fixes within-school dependence, but if schools share something extra (same district office, same counselor), there's another hidden layer.

**Check it in R:**



```{.r}
VarCorr(m)   # spread between schools and within schools
```



```{.output}
 Groups    Name        Std.Dev.
 school_id (Intercept) 0.16194 
 Residual              0.67527 
```



**What we found:** Schools are separate. The school SD (0.16) is small next to the student SD (0.68): about 5% of the spread is between schools.

**If it fails:** Add another level (for example, districts).
:::

::: {.qa}
[Roughly normal residuals at both levels]{.qa-t}

**What it means:** Students' residuals **and** the schools' random effects (each school's bump up or down) are roughly bell-shaped.

**Why it matters:** The model's uncertainty estimates assume it. Mostly matters with few schools.

**Check it in R:**

Q-Q plots of both:



```{.r}
qq <- rbind(data.frame(level = "Students", r = resid(m)),
            data.frame(level = "Schools", r = ranef(m)$school_id[, 1]))
ggplot(qq, aes(sample = r)) + stat_qq(alpha = 0.4) +
  stat_qq_line(colour = "red") + facet_wrap(~level, scales = "free")
```



![](figures/ch21-o20_a20b-1.png)



**What we found:** Both are close to the line.

**If it fails:** Use robust standard errors or a bootstrap at the school level.
:::

::: {.qa}
[Equal spread of residuals (homoscedasticity)]{.qa-t}

**What it means:** Students' residuals have similar spread in every school.

**Why it matters:** If some schools are far more variable, the model's single residual SD misdescribes them (heteroscedasticity).

**Check it in R:**

**Levene's test** on the residuals, by school:



```{.r}
car::leveneTest(resid(m) ~ factor(m@frame$school_id))
```



```{.output}
Levene's Test for Homogeneity of Variance (center = median)
       Df F value Pr(>F)
group  19  0.6344  0.881
      544               
```



**What we found:** No evidence that spreads differ by school (p-value above .05).

**If it fails:** Model the spread by school (`nlme::lme` with `weights =`).
:::

::: {.qa}
[Enough schools]{.qa-t}

**What it means:** There are enough groups (schools) for the model to learn how much schools differ.

**Why it matters:** With few schools, the program effect itself is still estimated fine, but the school-to-school spread and its standard error tend to be underestimated, so p-values can be too small. Simulations suggest around 50 groups for accurate school-level variances. It's like judging a whole league from a handful of teams.

**Check it in R:**

With few schools, best practice is REML estimation (lmer's default) plus the **Kenward–Roger** small-sample correction for the degrees of freedom:



```{.r}
length(unique(survey$school_id))
```



```{.output}
[1] 20
```



```{.r}
m_kr <- lmerTest::lmer(stigma_post ~ condition + (1 | school_id), data = survey)
round(summary(m_kr, ddf = "Kenward-Roger")$coefficients, 4)
```



```{.output}
               Estimate Std. Error      df t value
(Intercept)      2.8645     0.0652 18.0435 43.9559
conditionCRMHL  -0.4240     0.0921 17.9950 -4.6035
               Pr(>|t|)
(Intercept)       0e+00
conditionCRMHL    2e-04
```



**What we found:** Only 20 schools, so we use the correction. It gives about 18 degrees of freedom for the program effect (the real sample size for it is the schools, not the 600 students), and the effect is still clearly significant (p-value about .0002).

**If it fails:** With very few schools (under about 10), consider a fixed-effects model or a Bayesian multilevel model.
:::

::: {.qverdict}
**Verdict:** the multilevel model's assumptions hold, and it fixes the independence problem that the earlier chapters only flagged. With only 20 schools, the Kenward–Roger correction keeps the p-value honest.
:::

::: {.qrefs}
**📚 Where these rules come from**

- Maas, C. J. M., & Hox, J. J. (2005). Sufficient sample sizes for multilevel modeling. *Methodology, 1*(3), 86–92. https://doi.org/10.1027/1614-2241.1.3.86
- McNeish, D., & Stapleton, L. M. (2016). Modeling clustered data with very few clusters. *Multivariate Behavioral Research, 51*(4), 495–518. https://doi.org/10.1080/00273171.2016.1167008
:::
:::
<!--/ASSUME-->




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
:::



::: {.qback}
A random intercept for school lets each school start at its own level.
:::

::: {.qnext}
The model is set. Next: compare it with ordinary regression.
:::
::::

<details class="check"><summary>What does (1 | school_id) mean in lmer()?</summary><div>Give each school its own intercept (starting level), drawn from a distribution of schools.</div></details>

## Page 5: Same effect, honest uncertainty

:::: {.qpage}
::: {.qstep}
Compare ordinary regression (which pretends students are independent) with the multilevel model:



![](figures/ch21-o20_p5-1.png)


:::

::: {.qstep}
The estimate barely changes (−0.42 vs −0.42), but the **standard error grows** from 0.06 to 0.09.

- **What this means:** the program effect is the same size; we're just more honest about how sure we are.
- **The problem it fixes:** the ordinary analysis was **overconfident**.
:::

::: {.qstep}
And the real comparison is 20 schools, so the test has about 18 degrees of freedom: t(18) = −4.60, p-value below .001.

- **What this means:** still clearly significant, now honestly so.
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

- **What this means:** the program effect is the same size as before (about 0.42 points lower stigma).
- **The problem:** why is the SE (standard error) bigger than ordinary regression's (0.058)?

[Step 2 · Translate the bigger SE: schoolmates are alike]{.qthree-s}

The ICC (intraclass correlation) is **0.05**.

- **What this means:** about 5% of the spread in stigma is between schools, so 30 students from one school carry less new information than 30 strangers.
- **Why it helps:** it explains why the honest uncertainty is larger: the program was given to whole schools, so the real sample for it is 20 schools.

[Step 3 · Translate to plain words]{.qthree-s}

- **What this means:** even counting schools honestly, CRMHL schools had stigma about 0.4 points lower, and the effect is still clearly real (t-test value about 4.6).
- **Why it helps:** this is the version a reviewer will trust.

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

## Page 6: Shrinkage: borrowing strength

:::: {.qpage}
::: {.qstep}
A new restaurant has **3 reviews** averaging 5 stars. Another has **500** averaging 4.3. A sensible guess pulls the new place toward the typical restaurant. Multilevel models do the same with schools:



![](figures/ch21-o20_p6-1.png)


:::

::: {.qstep}
Open circles: each school's raw average. Filled circles: the model's estimate, pulled toward its condition's average (dashed).

- **What this means:** the most extreme schools move the most, because their averages are the least trustworthy.
- **Why it helps:** this **partial pooling** gives better estimates for every school, especially small or unusual ones.
:::



::: {.qback}
The model pulls extreme schools toward their condition's average.
:::

::: {.qnext}
Last page: random slopes and other uses.
:::
::::

<details class="check"><summary>Which schools get pulled toward the average the most?</summary><div>Small or noisy schools, and those far from the average.</div></details>

## Page 7: Random slopes and more

:::: {.qpage}
::: {.qstep}
Schools can differ not only in starting level but also in **how strongly** a predictor matters. That's a **random slope**. In R: `(1 + predictor | school_id)`.

- **What this means:** the program (or stigma) could matter more in some schools than others, and the model can measure that.



![](figures/ch21-o20_p7-1.png)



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
Next chapter: every model assumed complete, accurate data. Chapter 21 deals with missing answers and measurement error.

[Go to Chapter 21 →](21-missing-measurement.html)
:::
::::

<details class="check"><summary>A student's support is 4.0, their school's average 3.2, the district's 3.5. Split it into within- and between-school parts.</summary><div>Within: 4.0 − 3.2 = +0.8. Between: 3.2 − 3.5 = −0.3.</div></details>

## Do it in R



```{.r}
library(lme4)
m <- lmer(stigma_post ~ condition + (1 | school_id), data = survey)
summary(m)$coefficients
```



```{.output}
                 Estimate Std. Error   t value
(Intercept)     2.8644644 0.06516533 43.956880
conditionCRMHL -0.4239763 0.09209630 -4.603619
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
Linear mixed model fit by REML ['lmerMod']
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
               Estimate Std. Error t value
(Intercept)     2.86446    0.06517  43.957
conditionCRMHL -0.42398    0.09210  -4.604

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
Because schools were randomized, we fitted a linear mixed model with a random intercept for school (20 schools, *N* = 564 students). Schools varied modestly in average stigma (school-level *SD* = 0.16, ICC = .05). Students in CRMHL schools reported lower stigma after the program than students in control schools, *b* = −0.42, *SE* = 0.09, 95% CI [−0.62, −0.23], *t*(18) = −4.60, *p* < .001, with degrees of freedom based on the number of schools.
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
| ICC = .05 | About 5% of all the differences in stigma lie **between** schools; the other 95% lie between students in the same school. |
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
