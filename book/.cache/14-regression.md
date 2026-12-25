

Students with more stigma seem less willing to seek help. **How much** less, for each extra point of stigma? And does that hold once we account for family support and the program? **Regression** answers both questions. It's the most useful tool in this book, and it's what logistic regression (Chapter 16) builds on. Here it is in eight illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** regression draws the **best straight line** through the data. Its **slope** says how much the outcome changes for **each 1-point increase** in a predictor. **R²** says how much of the spread the line explains.
:::

::: {.qprev}
Chapter 13 hinted that ANOVA is regression in disguise. Now we learn regression itself.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| t-test | a test that compares means (one group vs a number, or two groups). It gives a *t* value and a p-value. |
| *t* (t value) | the number a t-test produces: the difference divided by its noise (standard error). The farther from 0 (in either direction), the stronger the evidence. |
| *F* (F value) | the number ANOVA and regression produce: spread between groups ÷ spread within groups. Near 1 = no difference. |
| df (degrees of freedom) | roughly, how much independent information a test has; set by the sample size and the number of groups. You report it in APA. |
| p-value (*p*) | how often luck alone would give a result at least this big if nothing were going on. Small (below .05) = luck is a poor explanation. |
| SE (standard error) | how much an estimate would wobble from sample to sample: the 'noise' in signal ÷ noise. |
| CI (confidence interval) | a range of believable values for the true effect, usually 95%. |
| *r* (correlation) | how strongly two numbers move together, from −1 to +1. |
| R² (R squared) | the share of the outcome's spread that a regression model explains. |
| *b* (coefficient) | in regression, how much the prediction changes for 1 more unit of a predictor. |
:::










::: {.qproblem}
**How much does stigma predict willingness to seek help, and does the program still matter once we account for stigma and family support?**
:::




## Page 1: Two variables that move together

:::: {.qpage}
::: {.qstep}
Each dot is a student: their stigma (across) and their willingness to seek help (up).



![](figures/ch14-p1-1.png)


:::

::: {.qstep}
The cloud slopes **downhill**: more stigma, less willingness. The **correlation** sums it up: r = −0.44.

- **What the sign means:** minus = the two move in opposite directions.
- **What the size means:** 0 = no link, ±1 = a perfect line. −0.44 is a moderate link.
:::

::: {.qformula}
$$r = \frac{\sum z_x z_y}{n - 1}$$

$$z_x = \frac{x - \bar{x}}{s_x}$$

$$z_y = \frac{y - \bar{y}}{s_y}$$

| Symbol | Means | Here |
|---|---|---|
| $r$ | the correlation, from −1 to +1 | −0.44 |
| $z_x, z_y$ | each student's stigma and willingness as z-scores | both above average → positive product |
| $\sum z_x z_y$ | add up every student's product | mostly negative here: high stigma with low willingness |
| $n$ | number of students | 535 |
:::

::: {.qstep}
- **The problem:** correlation only says *how tightly* the two move together.
- **Why regression helps:** it says *how much* willingness changes for each point of stigma, and lets you **predict**.
:::



::: {.qback}
The scatterplot shows a downhill cloud: *r* (the correlation) = −0.44.
:::

::: {.qnext}
The two move together. Next: draw the best line through them.
:::
::::

<details class="check"><summary>A correlation is −0.44. What do the sign and the size tell you?</summary><div>Minus: as one goes up, the other tends to go down. 0.44: a moderate relationship, far from a perfect line.</div></details>

## Page 2: Drawing the best line

:::: {.qpage}
::: {.qstep}
Here are 12 students. Any line we draw misses each dot by some amount: the <span style="color:#d64545;font-weight:700">residuals</span> (red).



![](figures/ch14-p2-1.png)


:::

::: {.qstep}
The **best** line is the one whose misses are as small as possible overall: it makes the **sum of the squared residuals** as small as it can be.

- **What this means:** no other straight line fits these dots better.
- **Why squared?** So misses above and below the line both count, and big misses count extra. That's why it's called **least squares**.
:::

::: {.qformula}
$$e_i = y_i - \hat{y}_i$$

$$\text{least squares makes } \sum e_i^2 \text{ as small as possible}$$

| Symbol | Means | Example |
|---|---|---|
| $y_i$ | one student's actual willingness | 5 |
| $\hat{y}_i$ | "y-hat": the line's prediction for that student | 4.3 |
| $e_i$ | the residual (miss) | 5 − 4.3 = 0.7 |
| $\sum e_i^2$ | all the squared misses added up | the line R picks makes this smallest |
:::

::: {.qnote}
**Why square them?** So misses above and below the line don't cancel out, and big misses count extra.
:::



::: {.qback}
The least-squares line is our best single description of how willingness changes with stigma.
:::

::: {.qnext}
We have the line. Next: read what its slope means, one point at a time.
:::
::::

<details class="check"><summary>A student's actual willingness is 5 and the line predicts 4.3. What's the residual?</summary><div>5 − 4.3 = 0.7 (above the line).</div></details>

## Page 3: Reading the line: 1 point more

:::: {.qpage}
::: {.qstep}
For all 535 students, R finds the line: **predicted willingness = 6.86 + (−0.79 × stigma)**. The **slope** is **−0.79**.
:::

::: {.qwhy}
**Why regression here?**

- ✔ The predictor (stigma) is a **number**, not a group.
- ✔ We want **how much** the outcome changes for each 1-point increase, and to **predict**.

**Why not a correlation?** *r* (the correlation) says how strongly two numbers move together. Regression adds the size of the change in real units and lets you add more predictors.
:::

::: {.qformula}
$$\hat{y} = b_0 + b_1 x$$

| Symbol | Means | Here |
|---|---|---|
| $\hat{y}$ | predicted willingness | Jay: 4.49 |
| $b_0$ | the intercept: prediction when *x* = 0 | 6.86 |
| $b_1$ | the slope: change in $\hat{y}$ for **each 1-point increase** in *x* | −0.79 |
| $x$ | the predictor (stigma) | Jay: 3 |
:::

::: {.qstep}
Meet **Maria** (stigma 2), **Jay** (3) and **Sam** (4). Each extra point of stigma **adds −0.79** to predicted willingness: the same step every time, like walking down a hill.

- **What this means:** a student with 1 more point of stigma is predicted to be 0.79 points **less** willing to seek help.
- **Why it helps:** one number describes the whole relationship, in the outcome's own units.



![](figures/ch14-p3-1.png)



:::

::: {.qstep}
**Why is Jay lower if his stigma is higher?** The slope is **negative**, so the two move in opposite directions. Students with more negative beliefs about mental health are less likely to ask for help.
:::

::: {.qnote}
**Careful:** "predicted" = the line's best guess for a typical student. "Goes with" ≠ "causes": stigma might not *cause* lower willingness.
:::



::: {.qback}
Each 1-point increase in stigma goes with 0.79 points lower predicted willingness.
:::

::: {.qnext}
The slope tells the change. Next: the intercept, and using the line to predict.
:::
::::

<details class="check"><summary>The slope is −0.79. What's the predicted difference between students with stigma 1 and stigma 4?</summary><div>3 points × −0.79 = −2.38: about 2.4 points less willing.</div></details>

## Page 4: The intercept and predictions

:::: {.qpage}
::: {.qstep}
The **intercept** (6.86) is the predicted willingness when stigma is **0**.

- **The problem:** stigma runs from 1 to 5, so 0 is impossible here.
- **What this means:** the intercept just anchors where the line starts; don't interpret it on its own.
:::

::: {.qstep}
To **predict**, plug in a value. A student with stigma 2.5: 6.86 + (−0.79 × 2.5) = **4.88**. In R: `predict(fit, newdata = data.frame(stigma_post = 2.5))`.

- **What this means:** a typical student with stigma 2.5 would score about 4.9 on willingness.
:::

::: {.qread}


```{.output}
            Estimate Std. Error t value Pr(>|t|)
(Intercept)    6.864      0.194  35.448        0
stigma_post   -0.793      0.071 -11.239        0
```



| R says | In plain English |
|---|---|
| (Intercept) Estimate 6.86 | Predicted willingness for stigma 0 (not a real student: just where the line starts). |
| stigma_post Estimate −0.79 | Each 1-point increase in stigma goes with 0.79 points **lower** predicted willingness. |
| Std. Error 0.071 | **Std. Error (standard error, SE):** How much the slope would wobble from sample to sample. |
| t value −11.24 | **t value (the t-test value):** Slope ÷ its SE: far from 0. |
| Pr(>\| **p-value:** t\|) | The p-value: a slope this steep would almost never happen if stigma and willingness were unrelated. |
| R² = 0.19 (bottom of `summary()`) | Stigma explains about 19% of the differences in willingness. |

**In APA 7:**

> Stigma predicted willingness to seek help, *b* = −0.79, *SE* = 0.07, *t*(533) = −11.24, *p* < .001, *R*² = .19: each one-point increase in stigma was associated with a 0.79-point decrease in predicted willingness.
:::

::: {.qstep}
- **Watch out:** real students scatter around that prediction. A prediction is a typical value, not a promise for one person. Page 8 shows how wide the scatter is.
:::



::: {.qback}
A student with stigma 2.5 is predicted at 4.88.
:::

::: {.qnext}
One predictor so far. Next: add more and compare like with like.
:::
::::

<details class="check"><summary>Intercept 6.86, slope −0.79. Predict willingness for stigma 3.</summary><div>6.86 − 0.79 × 3 = 4.49.</div></details>

## Page 5: More than one predictor

:::: {.qpage}
::: {.qstep}
Add family support and condition: **multiple regression**.

- **What this means:** each slope now compares students who are **alike on everything else** in the model.
- **Why it helps:** it's a fairer comparison, like comparing apples with apples.
:::

::: {.qwhy}
**Why multiple regression here?**

- ✔ **Several** predictors at once, mixing numbers and groups.
- ✔ We want each predictor's effect **holding the others constant** (comparing like with like).
:::

::: {.qstep}
The stigma slope shrinks from −0.79 to **−0.72**.

- **What this means:** part of the first slope was really about the program. Students with more stigma were more often in control schools, so holding condition constant takes that piece out.



![](figures/ch14-p5-1.png)



:::

::: {.qstep}
**Ana** (CRMHL) and **Leo** (control) have the same stigma (3) and family support. `conditionCRMHL` = **0.29**.

- **What this means:** Ana is predicted to be 0.29 points more willing: 4.65 versus 4.36.
- **Why control matters here:** control is the **reference group**, so the coefficient compares CRMHL **with** control.
:::

::: {.qformula}
$$\hat{y} = b_0 + b_1 x_1 + b_2 x_2 + b_3 x_3$$

| Symbol | Means | Here |
|---|---|---|
| $x_1, x_2, x_3$ | the predictors | stigma, family support, CRMHL (1 = yes, 0 = control) |
| $b_1$ | change for 1 more point of stigma, others held constant | −0.72 |
| $b_2$ | change for 1 more point of family support | 0.09 |
| $b_3$ | CRMHL minus control, others held constant | 0.29 |
| $b_0$ | prediction when every predictor is 0 (a reference point) | 6.22 |
:::

::: {.qread}


```{.output}
               Estimate Std. Error t value Pr(>|t|)
(Intercept)       6.221      0.356  17.478    0.000
stigma_post      -0.721      0.074  -9.780    0.000
family_support    0.087      0.071   1.216    0.225
conditionCRMHL    0.294      0.104   2.820    0.005
```



| R says | In plain English |
|---|---|
| stigma_post −0.72 | Comparing students alike on family support and condition, 1 more point of stigma goes with 0.72 points lower willingness. |
| family_support 0.09 | 1 more point of family support goes with 0.09 points higher willingness (p = 0.22: not clearly different from 0). |
| conditionCRMHL 0.29 | CRMHL students are 0.29 points more willing than similar control students. |
| R² = 0.21 | Together, the three predictors explain about 21% of the differences in willingness. |

**In APA 7:**

> A multiple regression with stigma, family support and condition explained 21% of the variance in willingness, *R*² = .21, *F*(3, 531) = 45.92, *p* < .001. Holding the other predictors constant, stigma was negatively associated with willingness, *b* = −0.72, *p* < .001, and students in CRMHL schools reported higher willingness, *b* = 0.29, *p* = .005.
:::

<!--THREE-->
::: {.qthree}
**📖 One finding, three steps:** how stigma predicts willingness

[Step 1 · What R gives you first: the slope]{.qthree-s}

In `summary(fit2)`, the `Estimate` for `stigma_post` is **−0.72**.

- **What this means:** for each extra point of stigma, predicted willingness is 0.72 points **lower**, comparing students with the same family support and condition.
- **The problem:** one slope is abstract: what does it look like for real students?

[Step 2 · Translate to real students]{.qthree-s}

Use the equation for two students who differ only in stigma:

- **What this means:** a control student with stigma 2 has predicted willingness **5.08**; one with stigma 4 has **3.64**: 1.44 points apart on the 1–7 scale.
- **Why it helps:** comparing two concrete students makes the slope visible.

[Step 3 · Translate to the big picture: R²]{.qthree-s}

R² = **0.21**.

- **What this means:** stigma, family support and the program together explain about 21% of the differences in willingness.
- **Why it helps:** it says how much of the story the model tells, and how much it leaves out.

:::
<!--/THREE-->





::: {.qback}
Holding family support and condition constant, the stigma slope is −0.72, and CRMHL adds 0.29 points.
:::

::: {.qnext}
Several predictors. Next: a routine to read every coefficient.
:::
::::

<details class="check"><summary>What does "holding the other predictors constant" mean?</summary><div>Comparing two students who are the same on every other predictor in the model and differ only on the one you're reading.</div></details>

## Page 6: Reading every coefficient

:::: {.qpage}
::: {.qstep}
The routine for any coefficient: **1** know the outcome's unit (points of willingness); **2** a number predictor: 1 more point **adds** the coefficient; **3** a group predictor: compare with the reference group; **4** the sign gives the direction.
:::

::: {.qstep}
Think of a **price per item**. Apples at $0.50 each: 1 more apple adds $0.50, every time. A group predictor is a **flat fee**: the CRMHL "ticket" adds 0.29 points whatever else is true.

| 1 more of… | Predicted willingness |
|---|---|
| point of stigma | add −0.72 (lower) |
| point of family support | add 0.09 (higher) |
| CRMHL instead of control | add 0.29 (higher) |
:::

::: {.qnote}
**Comparing predictors?** Their units differ, so standardize them first (**β**, Chapter 7's z-scores). A β is the change in SDs of the outcome per SD of the predictor.
:::



::: {.qback}
Every coefficient reads the same way: 1 more unit adds the coefficient to predicted willingness.
:::

::: {.qnext}
Coefficients read. Next: how good is the line overall?
:::
::::

<details class="check"><summary>The family support coefficient is 0.09. What does 2 more points of family support do?</summary><div>Adds 2 × 0.09 = 0.18 points of predicted willingness.</div></details>

## Page 7: How good is the line? R²

:::: {.qpage}
::: {.qstep}
Without any predictor, our best guess for everyone is the **mean** (green). With stigma, we use the **fitted line** (blue). Add up the squared misses for each:



![](figures/ch14-p7-1.png)


:::

::: {.qstep}
For all 535 students: misses from the mean = 895; misses from the line = 723. R² = (895 − 723) ÷ 895 = **0.19**

- **What this means:** the line cuts the squared misses by **19%**. Stigma explains about 19% of why students differ in willingness.
- **Why it helps:** it says how much of the story the model tells, and how much it leaves out.
:::

::: {.qformula}
$$R^2 = \frac{SS_{\text{mean}} - SS_{\text{fit}}}{SS_{\text{mean}}}$$

$$R^2_{\text{adj}} = 1 - (1 - R^2)\frac{n - 1}{n - k - 1}$$

| Symbol | Means | Here |
|---|---|---|
| $SS_{\text{mean}}$ | squared misses when you predict everyone with the mean | 895 |
| $SS_{\text{fit}}$ | squared misses from the fitted line | 723 |
| $R^2$ | share of the misses the line removes | 0.19 |
| $n, k$ | number of students and number of predictors | 535, 1 |
| $R^2_{\text{adj}}$ | R² with a small penalty for each extra predictor | 0.19 |
:::

::: {.qstep}
**Is that more than luck?** The **F-test** at the bottom of `summary()` asks whether the model beats the mean alone. Here its p-value is below .001.

- **With three predictors**, R² rises to 0.21.
- **Watch out:** R² always rises when you add predictors, even useless ones. Use **adjusted R²** to compare models with different numbers of predictors.
:::

::: {.qnote}
**Reminder:** R² = (misses from mean − misses from line) ÷ misses from mean. 0 = the line is no better than the mean; 1 = perfect predictions.
:::



::: {.qback}
Stigma alone explains 19% of the differences in willingness; all three predictors explain 21%.
:::

::: {.qnext}
Last page: check the line's assumptions.
:::
::::

<details class="check"><summary>Misses from the mean total 45.5 and misses from the line total 25.5. What's R²?</summary><div>(45.5 − 25.5) ÷ 45.5 = 0.44: the line explains 44% of the spread.</div></details>

## Page 8: Check the assumptions

:::: {.qpage}
<!--ASSUME-->
::: {.qassume}
**✅ Check the assumptions: linear regression (LINE + 2)**

::: {.qa}
[L — Linear: a straight line fits]{.qa-t}

**What it means:** Each number predictor relates to the outcome in a straight line, not a curve.

**Why it matters:** If the truth curves, the line is wrong in a systematic way: too high in some places, too low in others. Like fitting a ruler to a rainbow.

**Check it in R:**

Plot residuals against predicted values (a **residual plot**). The orange smooth line should be flat. The **RESET test** asks "would a curve fit better?"



```{.r}
rd <- data.frame(fit = fitted(fit2), res = resid(fit2))
ggplot(rd, aes(fit, res)) + geom_hline(yintercept = 0, linetype = 2) +
  geom_jitter(width = 0.02, height = 0.1, alpha = 0.3) +
  geom_smooth(method = "loess", formula = y ~ x, se = FALSE, colour = "orange")
```



![](figures/ch14-p8-1.png)





```{.r}
lmtest::resettest(fit2)
```



```{.output}

	RESET test

data:  fit2
RESET = 1.0072, df1 = 2, df2 = 529, p-value =
0.3659
```



**What we found:** The smooth line is flat and the RESET p-value is .37: no sign of a curve.

**If it fails:** Add a curve term, like `I(stigma_post^2)`, or transform the predictor.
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
[N — Normal residuals]{.qa-t}

**What it means:** The residuals (each student's miss) pile up in a rough bell shape.

**Why it matters:** The p-values and confidence intervals assume it. With hundreds of students, it barely matters (the central limit theorem).

**Check it in R:**

Q-Q plot of the residuals:



```{.r}
ggplot(data.frame(r = resid(fit2)), aes(sample = r)) +
  stat_qq(alpha = 0.3) + stat_qq_line(colour = "red")
```



![](figures/ch14-a14c-1.png)



**What we found:** Close to the line, with 535 students. With samples this big, normality hardly matters for the p-values.

**If it fails:** Use robust standard errors or a bootstrap (Chapter 19).
:::

::: {.qa}
[E — Equal spread (homoscedasticity)]{.qa-t}

**What it means:** The residuals have the same spread at every predicted value. The opposite, **heteroscedasticity**, looks like a **funnel** in the residual plot: narrow on one side, wide on the other.

**Why it matters:** With a funnel, the standard errors are wrong, so p-values and confidence intervals can't be trusted. It's like a weather forecaster who's precise for sunny days and wild for rainy ones, but reports one accuracy for both.

**Check it in R:**

Look at the residual plot above for a funnel, then run the **Breusch–Pagan test**, which asks "does the spread change with the predictions?":



```{.r}
lmtest::bptest(fit2)
```



```{.output}

	studentized Breusch-Pagan test

data:  fit2
BP = 1.1586, df = 3, p-value = 0.763
```



**What we found:** A shapeless band, and the Breusch–Pagan p-value is .76: no evidence of heteroscedasticity. (`bptest()` uses the "studentized" version by default, which still works when residuals aren't normal.)

**If it fails:** Use **robust (heteroscedasticity-consistent) standard errors**, the **HC3** type recommended by research: `lmtest::coeftest(fit2, vcov = sandwich::vcovHC(fit2, type = "HC3"))`. Here they barely change anything (the program's p-value stays about .006), another sign that spreads are fine.
:::

::: {.qa}
[No multicollinearity]{.qa-t}

**What it means:** The predictors aren't near-copies of each other.

**Why it matters:** If two predictors carry the same information, the model can't tell which one deserves credit, so their slopes become unstable. Like two people pushing a car together: you can't tell who did the work.

**Check it in R:**

The **VIF** (variance inflation factor) shows how much each slope's uncertainty is inflated. Under 5 is fine; over 10 is a problem.



```{.r}
car::vif(fit2)
```



```{.output}
   stigma_post family_support      condition 
      1.108725       1.025413       1.087681 
```



**What we found:** All VIFs are about 1.0–1.1: the predictors are nearly unrelated.

**If it fails:** Don't drop a predictor just because its VIF passes a cut-off. A high VIF only means that slope is less precise (wider confidence interval). Drop or combine predictors only if they truly measure the same thing.
:::

::: {.qa}
[No overly influential students]{.qa-t}

**What it means:** No single student pulls the line much by themselves.

**Why it matters:** One unusual student can tilt the whole line, like one heavy kid on a seesaw.

**Check it in R:**

**Cook's distance** measures each student's pull. Two common guides: above **1** is clearly influential; above **4/n** (here about 0.007) is worth a look. The best check is to refit without the flagged students and see if anything changes:



```{.r}
max(cooks.distance(fit2))
```



```{.output}
[1] 0.0219809
```



```{.r}
big <- cooks.distance(fit2) > 4 / nrow(d)
sum(big)                                       # students flagged
```



```{.output}
[1] 21
```



```{.r}
round(cbind(all = coef(fit2),
            without = coef(update(fit2, data = d[!big, ]))), 2)
```



```{.output}
                 all without
(Intercept)     6.22    6.28
stigma_post    -0.72   -0.75
family_support  0.09    0.09
conditionCRMHL  0.29    0.34
```



**What we found:** The biggest Cook's distance is about 0.02, far below 1. The 21 students above 4/n don't change the story: the slopes barely move.

**If it fails:** Check the student's data for errors, and report results with and without them.
:::

::: {.qverdict}
**Verdict:** every regression assumption holds. Only the usual school clustering bends independence.
:::

::: {.qrefs}
**📚 Where these rules come from**

- Long, J. S., & Ervin, L. H. (2000). Using heteroscedasticity consistent standard errors in the linear regression model. *The American Statistician, 54*(3), 217–224.
- O'Brien, R. M. (2007). A caution regarding rules of thumb for variance inflation factors. *Quality & Quantity, 41*(5), 673–690. https://doi.org/10.1007/s11135-006-9018-6
- Lumley, T., Diehr, P., Emerson, S., & Chen, L. (2002). The importance of the normality assumption in large public health data sets. *Annual Review of Public Health, 23*, 151–169.
:::
:::

::: {.qnote}
**Shortcut:** `performance::check_model(fit2)` draws all of these diagnostic plots at once.
:::

::: {.qnote}
**Two kinds of interval:** a **confidence interval** is for the *average* willingness of students with stigma 3 (narrow). A **prediction interval** is for *one* student (much wider, because individuals scatter).
:::
<!--/ASSUME-->


::: {.qsolved}
**Problem solved:** stigma is a strong predictor (each point goes with about 0.72 points less willingness, holding the others constant), and the program still adds about 0.29 points. The residuals look like a shapeless band, so the straight-line model is reasonable.
:::

::: {.qnext}
Next chapter: regression handles one factor at a time well. Chapter 15 asks what happens when two factors interact.

[Go to Chapter 15 →](15-factorial-anova.html)
:::
::::

<details class="check"><summary>The residual plot looks like a funnel: narrow on the left, wide on the right. Which assumption is in trouble?</summary><div>Equal spread (the E in LINE).</div></details>

## Do it in R



```{.r}
fit <- lm(help_intent ~ stigma_post + family_support + condition, data = d)
summary(fit)
```



```{.output}

Call:
lm(formula = help_intent ~ stigma_post + family_support + condition, 
    data = d)

Residuals:
    Min      1Q  Median      3Q     Max 
-4.1078 -0.8075 -0.0084  0.8517  2.8286 

Coefficients:
               Estimate Std. Error t value Pr(>|t|)    
(Intercept)     6.22073    0.35593  17.478  < 2e-16 ***
stigma_post    -0.72139    0.07376  -9.780  < 2e-16 ***
family_support  0.08681    0.07141   1.216  0.22466    
conditionCRMHL  0.29421    0.10433   2.820  0.00498 ** 
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

Residual standard error: 1.157 on 531 degrees of freedom
Multiple R-squared:  0.206,	Adjusted R-squared:  0.2015 
F-statistic: 45.92 on 3 and 531 DF,  p-value: < 2.2e-16
```



```{.r}
predict(fit, newdata = data.frame(stigma_post = 3, family_support = 3.5, condition = "CRMHL"),
        interval = "prediction")
```



```{.output}
       fit      lwr      upr
1 4.654597 2.376511 6.932683
```



::: {.box .code}
Here's what each part does:

- `lm(outcome ~ predictor1 + predictor2 + ..., data = d)` fits a linear regression. `d` holds students with no missing values on these variables.
- `summary(fit)` prints the coefficients (`Estimate`), their SEs, *t* (the t-test value) and *p* (the p-value) values, R², adjusted R² and the overall F-test.
- `predict(..., interval = "prediction")` predicts one new student and gives a 95% prediction interval. Use `interval = "confidence"` for the average of such students.
- `plot(fit)` draws the assumption-checking plots.
:::

## Reading the output and writing it in APA 7





### Reading `summary(lm())`



```{.r}
summary(lm(help_intent ~ stigma_post + family_support + condition, data = d))
```



```{.output}

Call:
lm(formula = help_intent ~ stigma_post + family_support + condition, 
    data = d)

Residuals:
    Min      1Q  Median      3Q     Max 
-4.1078 -0.8075 -0.0084  0.8517  2.8286 

Coefficients:
               Estimate Std. Error t value Pr(>|t|)    
(Intercept)     6.22073    0.35593  17.478  < 2e-16 ***
stigma_post    -0.72139    0.07376  -9.780  < 2e-16 ***
family_support  0.08681    0.07141   1.216  0.22466    
conditionCRMHL  0.29421    0.10433   2.820  0.00498 ** 
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

Residual standard error: 1.157 on 531 degrees of freedom
Multiple R-squared:  0.206,	Adjusted R-squared:  0.2015 
F-statistic: 45.92 on 3 and 531 DF,  p-value: < 2.2e-16
```



Work through it in four blocks:

| Block | What R prints | What it means | In APA |
|---|---|---|---|
| **Call** | The formula you ran | Check it's the model you meant | Describe the model in words |
| **Residuals** | Min, quartiles, max of the residuals | Should be roughly centered on 0 and symmetric | Not reported; check the plots |
| **Coefficients** | `Estimate` | The slope *b* (for `(Intercept)`, the predicted value when every predictor is 0) | *b* = −0.72 |
| | `Std. Error` | How uncertain each slope is | *SE* = 0.07 |
| | `t value`, `Pr(>|t|)` | Test of whether the slope is 0; df = residual df | *t*(531) = −9.78, *p* < .001 |
| **Model fit** | `Residual standard error … on 531 degrees of freedom` | Typical size of a prediction error; 531 is the df for each *t* | The df in *t*(531) |
| | `Multiple R-squared`, `Adjusted R-squared` | Share of variation explained | *R*² = .21 (no leading zero) |
| | `F-statistic: 45.92 on 3 and 531 DF, p-value: < 2.2e-16` | Test of the whole model | *F*(3, 531) = 45.92, *p* < .001 |

If R prints a line like `(65 observations deleted due to missingness)` above the *R*², those students were dropped. Your *N* is the number actually analyzed. In this chapter `d` already holds complete cases, so no line appears and *N* = 535.

R doesn't print CIs for the slopes; `confint()` does:



```{.r}
confint(lm(help_intent ~ stigma_post + family_support + condition, data = d))
```



```{.output}
                     2.5 %     97.5 %
(Intercept)     5.52153141  6.9199273
stigma_post    -0.86630006 -0.5764864
family_support -0.05347320  0.2270950
conditionCRMHL  0.08926066  0.4991581
```



::: {.box .apa}
A multiple regression predicting willingness to seek help from post-program stigma, family support and condition explained 21% of the variance, *R*² = .21, *F*(3, 531) = 45.92, *p* < .001. Holding the other predictors constant, students with more stigma were less willing to seek help, *b* = −0.72, 95% CI [−0.87, −0.58], *t*(531) = −9.78, *p* < .001, and students in CRMHL schools were more willing than students in control schools, *b* = 0.29, 95% CI [0.09, 0.50], *p* = .005. Family support was not a significant unique predictor, *b* = 0.09, *p* = .225.
:::

### An APA regression table

**Table 4**

*Regression of Willingness to Seek Help on Stigma, Family Support and Condition*

| Predictor | *b* | *SE* | 95% CI *LL* | 95% CI *UL* | β | *t* | *p* |
|---|---|---|---|---|---|---|---|
| Intercept | 6.22 | 0.36 | 5.52 | 6.92 | | 17.48 | < .001 |
| Stigma | −0.72 | 0.07 | −0.87 | −0.58 | −0.40 | −9.78 | < .001 |
| Family support | 0.09 | 0.07 | −0.05 | 0.23 | 0.05 | 1.22 | .225 |
| Condition (CRMHL) | 0.29 | 0.10 | 0.09 | 0.50 | 0.11 | 2.82 | .005 |

*Note.* *N* = 535. *R*² = .21, adjusted *R*² = .20. *b* = unstandardized coefficient; β = standardized coefficient; *LL* and *UL* = lower and upper limits of the confidence interval. Condition is coded 0 = control, 1 = CRMHL.

APA's sample regression table puts *LL* and *UL* side by side under one spanning "95% CI" header (APA, n.d.). A web table can't span columns, so here each column carries the label.

::: {.box .mistake}
*b* (unstandardized, in the outcome's units) and β (standardized, in SD units) are different numbers, so label which one you report. β is a Greek letter, so it isn't italic. Unlike *r*, β can occasionally be larger than 1 when predictors overlap a lot, so it keeps its leading zero (β = −0.40).
:::

### What the numbers mean in plain words



::: {.box .analogy}
A slope is a **price tag**. If apples cost \$0.72 each, one more apple adds \$0.72 to the bill and one fewer takes \$0.72 off. In regression, the "item" is one unit of the predictor and the "price" is the change in the outcome. A **negative** price works like a coupon: each extra unit takes points **off**.

**Remember:** slope = change in the outcome for each 1-unit step up in the predictor. The sign says up or down; the number says how much.
:::

Every regression coefficient can be read with one template:

> For every **1-unit increase** in *predictor*, *outcome* is expected to **[go up / go down]** by **|b|** *outcome units*, holding the other predictors constant.

Use the sign of *b* to pick "go up" (positive) or "go down" (negative), and drop the minus sign when you say the amount. Here's that template applied to every number in the model:

::: {.box .meaning}
Here's each number from the model, decoded:

| Number from R | Plain-English meaning |
|---|---|
| `stigma_post` *b* = −0.72 | Each **1-point increase** in stigma (on the 1–5 scale) goes with willingness about 0.72 points **lower** (on the 1–7 scale), comparing students with the same family support and condition. |
| Flip it: a 1-point **decrease** | Each 1-point **decrease** in stigma goes with willingness about 0.72 points **higher**. Same number, opposite direction. |
| Scale it: 2 points | A 2-point difference in stigma goes with about 2 × 0.72 = 1.44 points lower willingness. Slopes multiply. |
| `conditionCRMHL` *b* = 0.29 | A **yes/no** predictor has no "1-point increase"; it compares two groups. CRMHL students scored about 0.29 points **higher** than control students who had the **same** stigma and family support. Control is the comparison group because it's the first factor level. |
| `family_support` *b* = 0.09, *p* = .225 | Each 1-point increase in family support goes with willingness 0.09 points higher, but the CI includes 0, so we can't rule out **no** link once stigma and condition are accounted for. |
| `(Intercept)` = 6.22 | The predicted willingness when **every** predictor is 0: stigma 0, family support 0, control school. Stigma and family support can't be 0 on a 1–5 scale, so this number is just the line's starting point and isn't interpreted. |
| β = −0.40 for stigma | In SD units: students 1 SD higher in stigma were about 0.40 SD lower in willingness. Use β to compare predictors measured on different scales. |
| *R*² = .21 | The three predictors together explain about 21% of the differences in willingness between students. The other 79% comes from things not in the model. |
| 95% CI for stigma [−0.87, −0.58] | The true slope is plausibly anywhere from 0.58 to 0.87 points lower per point of stigma. Both ends are negative, so the direction is clear. |
:::

**Check it with a prediction.** Take two control students who both have family support of 3.5. One has stigma 2, the other stigma 3. The model predicts 5.08 and 4.36: a difference of exactly 0.72 points, the size of the stigma slope. That's what "per 1-point increase" means.

::: {.box .mistake}
Two common misreadings:

- **"Stigma causes a 0.72-point drop."** This is observational: stigma wasn't randomly assigned. Say "is associated with" or "predicts," not "causes." (The condition coefficient comes from a randomized comparison, so for it causal language is fairer.)
- **Reading a negative slope as "decreases stigma."** The slope belongs to the **outcome**. *b* = −0.72 means **more** stigma goes with **less** willingness; it says nothing about what lowers stigma.
:::

::: {.box .readmore}
[Schneider, Hommel and Blettner (2010)](https://doi.org/10.3238/arztebl.2010.0776) is a plain-language introduction to linear regression. It shows that a negative coefficient (*b* < 0) means a falling line and a positive one a rising line, and it walks through common errors of interpretation with practical examples.

**Use it to read:** the `Estimate` column of `summary(lm())`, especially the sign and size of each slope.
:::

### Practice

::: {.box .worked}
Practice data: five students' hours studied ($x$) and quiz score ($y$): (1, 2), (2, 4), (3, 5), (4, 4), (5, 5).

**Problem.** Write the results sentence.

**Answer:** "Hours studied was positively related to quiz score, *b* = 0.60, *SE* = 0.28, *t*(3) = 2.12, *p* = .12, $R^2$ = .60. Each additional hour predicted 0.6 more points, though with only five students the estimate is very uncertain."
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

American Psychological Association. (n.d.). *Sample tables*. APA Style. https://apastyle.apa.org/style-grammar-guidelines/tables-figures/sample-tables

Schneider, A., Hommel, G., & Blettner, M. (2010). Linear regression analysis: Part 14 of a series on evaluation of scientific publications. *Deutsches Ärzteblatt International, 107*(44), 776–782. https://doi.org/10.3238/arztebl.2010.0776

## Summary

- **Correlation** ($r$) measures the strength and direction of a straight-line relationship; **Spearman's** $\rho$ uses ranks. Always plot first.
- **Regression** fits $\hat{y} = b_0 + b_1 x$ by **least squares**: the smallest sum of squared residuals.
- The **slope** is the change in prediction for one unit more of $x$; $b_1 = r \cdot s_y / s_x$.
- **Multiple regression** slopes are effects **holding other predictors constant**. Categorical predictors become **dummy variables**.
- **$R^2$** = share of variation explained; **adjusted $R^2$** penalizes useless predictors; compare nested models with `anova()`.
- Assumptions (**LINE**): linearity, independence, normal residuals, equal variance. Check residual plots, Cook's distance and VIF.
- **Confidence intervals** are for the average; **prediction intervals** are for one person, and are wider.
- t-tests and ANOVA are special cases of regression.
