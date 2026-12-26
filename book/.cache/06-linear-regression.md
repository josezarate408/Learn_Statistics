
Correlation says stigma and willingness move together. **Regression** goes further: it draws the best straight line through the data, says **how much** willingness changes for each point of stigma, **predicts** new students, and handles several predictors at once.

::: {.qnote}
**The whole chapter in one breath:** regression fits the line that makes the squared misses as small as possible. Check **how well** it fits (R², the F-test), **what each predictor adds** (its slope, t-test and confidence interval), whether it's **accurate** (outliers, influential cases, assumptions) and whether it will **generalize** to new people.
:::

::: {.qprev}
Chapter 5 measured how strongly two variables go together. Chapter 6 turns that into a prediction line, with as many predictors as you need.
:::

::: {.qtip}
**Remember:** You'll meet **p-values** in this chapter, before we've properly explained them. For now, read a p-value as *how easily luck alone could produce a result like this*. Small (below .05) means luck is a poor explanation. Chapter 9 shows exactly where the number comes from.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| outcome (*Y*) | the variable you're predicting (willingness). |
| predictor (*X*) | a variable you predict from (stigma, family support, condition). |
| intercept (*b*~0~) | the predicted outcome when every predictor is 0. |
| slope (*b*~1~) | how much the predicted outcome changes for each 1-point rise in a predictor. |
| residual | a person's actual score minus their predicted score: the miss. |
| R² | the share of the outcome's spread the model explains. |
| adjusted R² | R² with a penalty for each extra predictor. |
| standardized beta (β) | a slope in standard-deviation units, for comparing predictors. |
| dummy variable | a 0/1 column that lets a category enter a regression. |
:::

::: {.qproblem}
**What predicts willingness to seek help?** By the end of the chapter we'll have a tested model with stigma, family support and the program, checked and reported.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**This chapter's question:** After taking stigma and family support into account, are students in CRMHL schools more willing to seek help than students in control schools?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)
- `family_support`: how supported the student feels at home. *Coded:* 1 to 5 (higher = more support)
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition | stigma_post| family_support| help_intent|
|:----------|:---------|-----------:|--------------:|-----------:|
|ID001      |control   |        2.75|            4.3|           4|
|ID002      |control   |        4.00|            2.4|           5|
|ID003      |control   |          NA|            4.3|          NA|
|ID004      |control   |        2.00|            2.9|           4|
|ID061      |CRMHL     |        2.25|            4.8|           5|
|ID062      |CRMHL     |        1.50|            4.2|           5|
|ID063      |CRMHL     |        3.00|            3.9|           3|
|ID064      |CRMHL     |        2.25|            4.3|           7|


:::

::: {.qroad}
**The steps in this chapter.** Here's the order you'll work in for linear regression:

1. **Name your variables:** `help_intent` (outcome); `stigma_post` (numeric predictor); `family_support` (numeric predictor); `condition` (category predictor). *(Pages 1, 7, 8)*
2. **Look at the data before fitting anything:** look at each variable (type, missing values, scatterplots); each student counted once (independence). *(Pages 6, 13)*
3. **Fit the model** in R. You need it first, because the next checks are run on the fitted model. *(Pages 2, 6)*
4. **Check the fitted model:** linearity: each numeric predictor relates to the outcome in a straight line; equal spread of the residuals; residuals roughly normal; no single student steering the line; predictors not too similar to each other. *(Pages 12, 13)*
5. **Read the results:** only once the checks pass (or you've switched to the fix they point to). *(Pages 3, 4, 5, 9)*
6. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Pages 10, 11, 14)*
7. **Write it up.** *(Page 15)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

::: {.qwords}
**New words on this page**

- **Residual:** A prediction error: a person's actual score minus the score the model predicted.
:::

## Page 1: Step 1 · What regression does

::: {.qwords}
**New words on this page**

- **Intercept:** The predicted outcome when every predictor is 0: where the line starts.
:::

:::: {.qpage}
::: {.qstep}
**Where we're going.** A correlation says how strongly two variables move together. **Regression** goes one step further: it draws the line that best fits the dots, so you can **predict** one variable (the **outcome**, here willingness to seek help) from another (the **predictor**, here stigma).

Every straight line is described by just **two numbers**:

- the **intercept** (*b*~0~): where the line crosses the y-axis, the predicted outcome when the predictor is 0;
- the **slope** (*b*~1~, also called the **gradient**): how much the line rises (or falls) for each 1-step move to the right. Think of it as the line's **step size**: every time X goes up by 1, Y takes one step of this size (up if positive, down if negative).

**predicted outcome = b~0~ + b~1~ × predictor**

**A tiny example.** A taxi charges $3 to get in plus $2 per mile. The fare is: fare = 3 + 2 × miles. The **intercept** is 3 (what you pay for 0 miles) and the **slope** is 2 (each extra mile adds $2). A 5-mile ride costs 3 + 2 × 5 = $13. A regression line works exactly the same way.
:::

::: {.qstep}


![Lines with the same intercept but different slopes (left), and the same slope but different intercepts (right).](figures/ch06-n06_lines-1.png)



- **Reading the graph:** the left panel shows three lines that all start at the same point (same intercept) but tilt differently (different slopes). The right panel shows three lines with the same tilt, shifted up or down (different intercepts).

A **positive** slope rises, a **negative** slope falls, and a slope of **0** is flat (the predictor makes no difference). The intercept just moves the whole line up or down. This helps because once you know these two numbers you can draw the line and predict anyone's outcome.

:::

::: {.qnote}
**Remember:** every prediction comes with a **residual**, the miss between the real score and the line. Real data never sit exactly on the line: outcome = b~0~ + b~1~ × predictor + residual.
:::
::: {.qnext}
A line has a starting point (intercept) and a slope. Next: how R picks the **best** line through a cloud of dots.
:::
::::

<details class="check"><summary>A regression line has slope 0. What does that say about the predictor?</summary><div>The predicted outcome is the same at every value of the predictor, so it doesn't help predict the outcome.</div></details>

## Page 2: Step 3 · Fitting the line: least squares

:::: {.qpage}
::: {.qstep}
Here are 12 students. Any line we draw misses each dot by some amount: the <span style="color:#d64545;font-weight:700">residuals</span> (red).



![The least-squares line through stigma and willingness. The vertical gaps are the residuals.](figures/ch06-o14_p2-1.png)


:::

::: {.qstep}
The **best** line is the one whose misses are as small as possible overall: it makes the **sum of the squared residuals** as small as it can be. No other straight line fits these dots better.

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

**In plain English:** A residual is just "what really happened minus what the line guessed." Positive = the line guessed too low; negative = too high.

**Does R calculate this for you?** Yes: `residuals(model)` gives every student's miss, and `fitted(model)` gives every ŷ.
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

## Page 3: Step 5 · Reading the slope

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

**In plain English:** Predicted score = starting point + (step size × your X). The little hat on y means "predicted," not "actual."

**Does R calculate this for you?** Yes: `lm(help_intent ~ stigma_post, data = survey)` finds *b*~0~ and *b*~1~ for you (the `Estimate` column of `summary()`), and `predict()` plugs in new values of *x*.
:::

::: {.qstep}
Meet **Maria** (stigma 2), **Jay** (3) and **Sam** (4). Each extra point of stigma **adds −0.79** to predicted willingness: the same step every time, like walking down a hill. A student with 1 more point of stigma is predicted to be 0.79 points **less** willing to seek help. This helps because one number describes the whole relationship, in the outcome's own units.



![Each extra point of stigma lowers predicted willingness by the slope.](figures/ch06-o14_p3-1.png)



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

## Page 4: Step 5 · The intercept and predictions

::: {.qwords}
**New words on this page**

- **Standard error (SE):** How much an estimate would wobble from sample to sample: its typical error.
:::

:::: {.qpage}
::: {.qstep}
The **intercept** (6.86) is the predicted willingness when stigma is **0**. The problem is that stigma runs from 1 to 5, so 0 is impossible here. The intercept just anchors where the line starts; don't interpret it on its own.

:::

::: {.qstep}
To **predict**, plug in a value. A student with stigma 2.5: 6.86 + (−0.79 × 2.5) = **4.88**. In R: `predict(fit, newdata = data.frame(stigma_post = 2.5))`. A typical student with stigma 2.5 would score about 4.9 on willingness.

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

Be careful, though: real students scatter around that prediction. A prediction is a typical value, not a promise for one person. The goodness-of-fit page (next) shows how much students scatter around the line.

:::



::: {.qback}
A student with stigma 2.5 is predicted at 4.88.
:::

::: {.qnext}
We can predict a score from the line. Next: how good are those predictions? R² measures how much the line explains.
:::
::::

<details class="check"><summary>Intercept 6.86, slope −0.79. Predict willingness for stigma 3.</summary><div>6.86 − 0.79 × 3 = 4.49.</div></details>

## Page 5: Step 5 · How well does the line fit? R²

::: {.qwords}
**New words on this page**

- **F:** The number ANOVA produces: spread between groups ÷ spread within groups. Near 1 = no difference.
- **Adjusted R²:** R² with a penalty for each extra predictor: an estimate of how much the model would explain in the population.
:::

:::: {.qpage}
::: {.qstep}
Without any predictor, our best guess for everyone is the **mean** (green). With stigma, we use the **fitted line** (blue). Add up the squared misses for each:



![Squared misses when everyone is predicted with the mean (left) and with the fitted line (right).](figures/ch06-o14_p7-1.png)


:::

::: {.qstep}
For all 535 students: misses from the mean = 895; misses from the line = 723. R² = (895 − 723) ÷ 895 = **0.19**

The line cuts the squared misses by **19%**. Stigma explains about 19% of why students differ in willingness. This helps because it says how much of the story the model tells, and how much it leaves out.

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

**In plain English:** Compare two ways of guessing: everyone gets the average (lots of misses) vs everyone gets the line's prediction (fewer misses). R² is the share of misses the line wiped out.

**Does R calculate this for you?** Yes: `summary(model)` prints it as `Multiple R-squared` (and `Adjusted R-squared`). You never add up the squared misses yourself.
:::

::: {.qstep}
**Is that more than luck?** The **F-test** at the bottom of `summary()` asks whether the model beats the mean alone. Here its p-value is below .001.

- **With three predictors**, R² rises to 0.21.

Be careful, though: R² always rises when you add predictors, even useless ones. Use **adjusted R²** to compare models with different numbers of predictors.

:::

::: {.qnote}
**Reminder:** R² = (misses from mean − misses from line) ÷ misses from mean. 0 = the line is no better than the mean; 1 = perfect predictions.
:::



::: {.qback}
Stigma alone explains 19% of the differences in willingness; all three predictors explain 21%.
:::

::: {.qnext}
We know how well the whole model fits. Next: is each predictor's slope really different from 0?
:::
::::

<details class="check"><summary>Misses from the mean total 45.5 and misses from the line total 25.5. What's R²?</summary><div>(45.5 − 25.5) ÷ 45.5 = 0.44: the line explains 44% of the spread.</div></details>

## Page 6: Steps 2–5 in R: look, fit, check, read

::: {.qwords}
**New words on this page**

- **Influential case:** One person whose data pull the model's results noticeably; Cook's distance measures how much.
- **Package:** An add-on toolkit for R, installed once with install.packages() and loaded each session with library().
:::

:::: {.qpage}
::: {.qstep}
**Packages:** base R's `lm()` ("linear model") fits the model; **car** adds diagnostics (`vif()`, `durbinWatsonTest()`); **ggplot2** draws the plots.

**General procedure:**

1. **Look:** scatterplots of each predictor with the outcome.
2. **Fit:** `model <- lm(outcome ~ predictor, data = mydata)`.
3. **Check:** outliers, influential cases and assumptions, using the fitted model (Pages 12–13).
4. **Read:** `summary(model)` for the fit and the slopes; `confint(model)` for their intervals.
5. **Report.**

In your own analysis, check (step 3) before you read (step 4): if a check fails, the numbers in `summary()` may not be trustworthy. This chapter teaches *reading* first, because the checks only make sense once you know what a slope and a residual are.
:::

::: {.qstep}
`fit1` is the one-predictor model from earlier in this chapter: `lm(help_intent ~ stigma_post, data = …)`. The `~` (tilde) means "is predicted by": willingness is predicted by stigma. `summary()` prints everything about it:



```{.r}
summary(fit1)
```



```{.output}

Call:
lm(formula = help_intent ~ stigma_post, data = d)

Residuals:
    Min      1Q  Median      3Q     Max 
-4.2780 -0.6921 -0.0798  0.9114  2.7132 

Coefficients:
            Estimate Std. Error t value Pr(>|t|)    
(Intercept)  6.86396    0.19364   35.45   <2e-16 ***
stigma_post -0.79296    0.07055  -11.24   <2e-16 ***
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

Residual standard error: 1.165 on 533 degrees of freedom
Multiple R-squared:  0.1916,	Adjusted R-squared:  0.1901 
F-statistic: 126.3 on 1 and 533 DF,  p-value: < 2.2e-16
```


:::

::: {.qstep}
**Interpreting a simple regression**, from the bottom of the output up. (Don't worry about every line; these three parts are the ones you'll use.)

- **Overall fit of the model:** F(1, 533) = 126.3, p-value < .001. **What this means:** the line predicts willingness better than just guessing the mean for everyone.
- **R² = 0.19:** stigma explains about 19% of the differences in willingness.
- **Model parameters:** the `Coefficients` table. The `(Intercept)` row is the predicted willingness for a student with stigma 0 (not very meaningful here, since stigma runs from 1 to 5). The `stigma_post` row. Its **Estimate** (−0.79) is the slope; its **t value** (−11.2) is the slope ÷ its standard error.

:::

::: {.qstep}
**Assessing an individual predictor** means asking: is its slope different from 0? The **t-test** does that, t = b ÷ SE(b). Think of it like asking whether the taxi really charges per mile, or whether the "$2 per mile" was just random variation in a few fares. SE(b), the **standard error**, is how much the slope would wobble from sample to sample; t compares the slope with that wobble. A slope of 0 means "no relationship." With t = −11.2 and p-value < .001, stigma's slope is clearly not 0.

- **The confidence interval** gives the believable range for the true slope:



```{.r}
confint(fit1)
```



```{.output}
                 2.5 %     97.5 %
(Intercept)  6.4835722  7.2443389
stigma_post -0.9315578 -0.6543582
```



This helps because each extra point of stigma lowers predicted willingness by somewhere between 0.65 and 0.93 points.

:::
::: {.qnext}
One predictor works. Real outcomes have many causes, so next we add more predictors: multiple regression.
:::
::::

<details class="check"><summary>A predictor's slope has a 95% confidence interval from −0.10 to 0.40. Is the predictor significant?</summary><div>No: the interval includes 0, so a slope of zero (no relationship) is believable.</div></details>

## Page 7: Step 1 · Adding more predictors

::: {.qwords}
**New words on this page**

- **Reference group:** The group every other group is compared with; its dummy code is 0 everywhere.
:::

:::: {.qpage}
::: {.qstep}
Add family support and condition: **multiple regression**. Each slope now compares students who are **alike on everything else** in the model. This helps because it's a fairer comparison, like comparing apples with apples.

:::

::: {.qwhy}
**Why multiple regression here?**

- ✔ **Several** predictors at once, mixing numbers and groups.
- ✔ We want each predictor's effect **holding the others constant** (comparing like with like).

:::

::: {.qstep}
The stigma slope shrinks from −0.79 to **−0.72**. Part of the first slope was really about the program. Students with more stigma were more often in control schools, so holding condition constant takes that piece out.



![The slope for stigma on its own and after adding other predictors.](figures/ch06-o14_p5-1.png)



:::

::: {.qstep}
**Ana** (CRMHL) and **Leo** (control) have the same stigma (3) and family support. `conditionCRMHL` = **0.29**. Ana is predicted to be 0.29 points more willing: 4.65 versus 4.36.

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

**In plain English:** Predicted score = starting point + (step size × your X). The little hat on y means "predicted," not "actual."

**Does R calculate this for you?** Yes: `lm(help_intent ~ stigma_post, data = survey)` finds *b*~0~ and *b*~1~ for you (the `Estimate` column of `summary()`), and `predict()` plugs in new values of *x*.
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

In `summary(fit2)`, the `Estimate` for `stigma_post` is **−0.72**. For each extra point of stigma, predicted willingness is 0.72 points **lower**, comparing students with the same family support and condition. The problem is that one slope is abstract: what does it look like for real students?

[Step 2 · Translate to real students]{.qthree-s}

Use the equation for two students who differ only in stigma:

A control student with stigma 2 has predicted willingness **5.08**; one with stigma 4 has **3.64**: 1.44 points apart on the 1–7 scale. This helps because comparing two concrete students makes the slope visible.

[Step 3 · Translate to the big picture: R²]{.qthree-s}

R² = **0.21**. Stigma, family support and the program together explain about 21% of the differences in willingness. This helps because it says how much of the story the model tells, and how much it leaves out.

:::
<!--/THREE-->





::: {.qback}
Holding family support and condition constant, the stigma slope is −0.72, and CRMHL adds 0.29 points.
:::

::: {.qnext}
One of our predictors, condition, is a category (control or CRMHL), not a number. Next: how categories get into a regression (dummy coding), before we read every coefficient.
:::
::::

<details class="check"><summary>What does "holding the other predictors constant" mean?</summary><div>Comparing two students who are the same on every other predictor in the model and differ only on the one you're reading.</div></details>

## Page 8: Step 1 · A category as a predictor

:::: {.qpage}
::: {.qstep}
**The problem.** Regression works with numbers, but many predictors are **categories** (also called categorical variables): condition, home language, gender. How do you put "Spanish" into an equation?

A category with **two** groups is easy: code it 0 and 1 (control = 0, CRMHL = 1). Its slope is then the difference between the groups' means.

With **more than two** groups, like home language (English, Spanish, Tagalog, Vietnamese, Other), make **one 0/1 column per group except one**. The group left out is the **reference group**.
:::

::: {.qstep}
| Student's language | Spanish | Tagalog | Vietnamese | Other |
|---|---|---|---|---|
| English (reference) | 0 | 0 | 0 | 0 |
| Spanish | 1 | 0 | 0 | 0 |
| Tagalog | 0 | 1 | 0 | 0 |

Think of it like a row of light switches, one per group. Each switch is on (1) or off (0). For an English speaker, every switch is off: that's how the model knows they're in the reference group. Each column asks "is this student in this group?" English speakers are 0 on all of them. This helps because each slope compares one group **with the reference group**.

:::

::: {.qstep}
**Regression with dummy variables.** R makes the dummies for you when the predictor is a factor. Set the reference group with `relevel()`:



```{.r}
dl <- na.omit(survey[, c("help_intent", "home_language")])
dl$home_language <- relevel(factor(dl$home_language), ref = "English")
round(coef(summary(lm(help_intent ~ home_language, data = dl))), 3)
```



```{.output}
                        Estimate Std. Error t value
(Intercept)                4.813      0.096  50.052
home_languageOther        -0.020      0.196  -0.103
home_languageSpanish      -0.049      0.138  -0.355
home_languageTagalog      -0.247      0.193  -1.276
home_languageVietnamese   -0.043      0.192  -0.222
                        Pr(>|t|)
(Intercept)                0.000
home_languageOther         0.918
home_languageSpanish       0.723
home_languageTagalog       0.202
home_languageVietnamese    0.824
```



In the code, `na.omit()` keeps only students who answered both questions. `factor()` tells R that home language is a category, and `relevel(..., ref = "English")` makes English the reference group. `coef(summary(...))` prints just the coefficient table, and `round(..., 3)` rounds to 3 decimals. The intercept (4.81) is the English speakers' mean willingness. Each other row is that group's mean **minus** the English mean; all are small and none is significant.

- **To test the whole category at once**, use `anova(lm(help_intent ~ home_language, data = dl))`: F = 0.42, p-value = 0.79. Language doesn't predict willingness.

:::
::: {.qnext}
Now every kind of predictor is covered. Next: reading each coefficient in a multiple regression, one at a time.
:::
::::

<details class="check"><summary>A categorical predictor has 4 groups. How many dummy variables does the regression need?</summary><div>3: one for each group except the reference group.</div></details>

::: {.qtip}
**Tip:** After fitting a model, always run `plot(model)`. Four quick pictures can save you from a lot of wrong conclusions.
:::

## Page 9: Step 5 · Reading every coefficient

::: {.qwords}
**New words on this page**

- **Standardized coefficient (β):** A slope in standard-deviation units, so predictors with different units can be compared.
:::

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
**Comparing predictors?** Their units differ, so standardize them first (**β**, Chapter 3's z-scores). A β is the change in SDs of the outcome per SD of the predictor.
:::



::: {.qback}
Every coefficient reads the same way: 1 more unit adds the coefficient to predicted willingness.
:::

::: {.qnext}
Each coefficient is read the same way. Next: how to judge the whole multiple regression, and how to decide which predictors to include.
:::
::::

<details class="check"><summary>The family support coefficient is 0.09. What does 2 more points of family support do?</summary><div>Adds 2 × 0.09 = 0.18 points of predicted willingness.</div></details>

## Page 10: Step 6 · Which predictors to keep

::: {.qwords}
**New words on this page**

- **Sum of squares (SS):** Total squared distance from a mean: ANOVA's way of measuring how much spread there is to explain.
- **AIC and BIC:** Fit scores that reward good fit but penalize extra complexity; smaller is better.
:::

:::: {.qpage}
::: {.qstep}
**Sums of squares, R and R².** In multiple regression the logic is the same as with one predictor:

**SS** stands for **sum of squares**: take each student's miss (actual score minus predicted score), square it so negatives don't cancel positives, and add them all up. It's a total amount of "wrongness."

- **Total SS:** misses from just guessing the mean.
- **Residual SS:** misses left over from the model.
- **R² = (total − residual) ÷ total:** the share of misses the model removes. For our three-predictor model, R² = **0.206**.
- **Multiple R** = √R² = 0.45: the correlation between the predicted and the actual scores.

:::

::: {.qstep}
**Parsimony-adjusted measures of fit.** R² **always** creeps up when you add a predictor, even a useless one. Two fixes reward simpler (more **parsimonious**) models:

- **Adjusted R²** = 0.202. **What this means:** R² with a penalty per predictor; it can go down when a predictor adds nothing.

Think of it like packing for a trip: every extra item might come in handy, but a lighter bag is easier to carry. Parsimony means keeping only the predictors that earn their place.

- **AIC** (Akaike information criterion, named after the statistician Hirotugu Akaike): 1685.7 for stigma alone vs 1680.1 for three predictors. **What this means:** **smaller is better**, and only differences between models fitted to the same data mean anything.

:::

::: {.qstep}
**Methods of regression**: how predictors get into the model.

- **Hierarchical (blockwise) entry:** you decide the order from theory, usually known predictors first, then new ones. **Why it helps:** it answers "does X add anything beyond what we already know?" (next page).
- **Forced entry:** all predictors at once, chosen by theory. A good default.
- **Stepwise:** the computer adds or drops predictors one at a time by p-value or AIC. **Watch out:** it capitalizes on chance and gives models that often don't replicate. Avoid it for testing ideas.

:::
::: {.qnext}
We can build models. Next: how to compare two models, and how to compare predictors measured in different units.
:::
::::

<details class="check"><summary>Adding a fourth predictor raises R² from .206 to .207 but lowers adjusted R². What does that suggest?</summary><div>The new predictor adds almost nothing; the tiny rise in R² is the kind any predictor would give by chance.</div></details>

## Page 11: Step 6 · Comparing models

:::: {.qpage}
::: {.qstep}
**Comparing models (hierarchical regression).** Model 1 (`fit1`): stigma only. Model 2 (`fit2`): add family support and condition. Does Model 2 explain more? `anova()` compares two models fitted to the same students:

Think of it like hiring a second employee. They'll always get *some* work done, but are they worth the cost? The test asks whether the extra predictors explain more than extra predictors would by chance alone.



```{.r}
anova(fit1, fit2)
```



```{.output}
Analysis of Variance Table

Model 1: help_intent ~ stigma_post
Model 2: help_intent ~ stigma_post + family_support + condition
  Res.Df    RSS Df Sum of Sq      F   Pr(>F)   
1    533 723.41                                
2    531 710.52  2    12.896 4.8187 0.008434 **
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



R gives you F(2, 531) = 4.82, p-value = .008. In the output, row 1 is Model 1 and row 2 is Model 2. `RSS` is each model's residual sum of squares (total squared misses; smaller = better), `Df` is how many predictors were added, and `F` with `Pr(>F)` tests whether the drop in misses is bigger than chance. The two extra predictors improve the model beyond stigma alone. (**Δ**, the Greek letter delta, means "change in.") R² rises from 0.192 to 0.206 (**ΔR²** = 0.014). This helps because it tests whether a set of new predictors is worth adding, as a block.

:::

::: {.qstep}
**Standardized betas (β).** Slopes depend on units, so stigma (1–5) and family support (1–5, but different spread) aren't directly comparable. Standardize everything to z-scores first. In the code, `scale()` turns each variable into z-scores (mean 0, SD 1), and `coef()` prints just the coefficients:



```{.r}
coef(lm(scale(help_intent) ~ scale(stigma_post) + scale(family_support), data = d))
```



```{.output}
          (Intercept)    scale(stigma_post) 
         8.538594e-16         -4.298361e-01 
scale(family_support) 
         5.080757e-02 
```



Β for stigma is about −0.43: a 1-SD rise in stigma goes with a 0.43-SD drop in willingness. Family support's β is near 0. Think of it like comparing a runner's 100-meter time with a swimmer's 100-meter time. The raw numbers aren't comparable, but "how many SDs faster than average" is. This helps because it puts predictors on one ruler, so you can see which matters most.

:::
::: {.qnext}
We have a model we like. Next: can a few unusual students be driving the results?
:::
::::

<details class="check"><summary>What does anova(model1, model2) test?</summary><div>Whether the predictors added in model 2 explain significantly more of the outcome than model 1 (the change in R²).</div></details>

## Page 12: Step 4 · Outliers and influential students

::: {.qwords}
**New words on this page**

- **Power:** The chance a study finds an effect that is really there. More people = more power.
:::

:::: {.qpage}
::: {.qstep}
A model can fit well overall and still be dragged around by a few students. Two different problems:

- **Outliers:** students the model predicts badly (big residuals).
- **Influential cases:** students who **change** the model a lot. Remove them and the line moves.

Think of it like a see-saw. A student far out on the end (an unusual predictor value) has more power to tip the line than a student near the middle, just as a child at the end of a see-saw has more pull than one near the pivot.

:::

::: {.qstep}
**Outliers: standardized residuals.** Each residual divided by its standard error, so it's in z-score units.



```{.r}
sr <- rstandard(fit2)
c(n = length(sr), over2 = sum(abs(sr) > 2), over2.5 = sum(abs(sr) > 2.5), over3 = sum(abs(sr) > 3))
```



```{.output}
      n   over2 over2.5   over3 
    535      16       3       1 
```



In the code, `rstandard()` gives each student's standardized residual; `sum(abs(sr) > 2)` counts how many are more than 2 away from 0 in either direction (`abs()` drops the minus signs).

- **The rules of thumb:** in a normal sample, about 5% of cases exceed ±2, about 1% exceed ±2.5, and almost none exceed ±3.

3.0% beyond ±2, 0.6% beyond ±2.5 and 1 beyond ±3. **What this means:** right in line with what chance produces.

:::

::: {.qstep}
**Influential cases:** three ways to measure how much one student moves the model.



```{.r}
c(max_cook = max(cooks.distance(fit2)), mean_leverage = mean(hatvalues(fit2)), max_leverage = max(hatvalues(fit2)))
```



```{.output}
     max_cook mean_leverage  max_leverage 
  0.021980896   0.007476636   0.027650911 
```



In the code, `cooks.distance()` and `hatvalues()` compute the measures below for every student; `max()` and `mean()` summarize them.

- **Cook's distance:** how much **all** predictions change without this student. Above **1** is a concern. Ours peaks at 0.022.
- **Leverage (hat values):** how unusual a student's **predictor** values are. Average leverage is (predictors + 1) ÷ n = 0.0075; values above 2–3 times that deserve a look.
- **DFBeta:** how much each **slope** changes without this student (`dfbeta(fit2)`).

Nobody is pulling the model around.

:::
::: {.qnext}
No single student is pulling the line. Next: checking the assumptions that the p-values rely on.
:::
::::

<details class="check"><summary>A student has a large residual but tiny Cook's distance. Outlier, influential case, both or neither?</summary><div>An outlier (badly predicted) but not influential (removing them wouldn't change the model much).</div></details>

## Page 13: Step 4 · Checking the assumptions

::: {.qwords}
**New words on this page**

- **Multicollinearity:** When predictors overlap so much that the model can't tell their effects apart.
- **Homogeneity of variance:** Groups have about the same spread. Also called equal variances or homoscedasticity.
- **Heteroscedasticity:** The spread of scores (or prediction errors) is uneven: wider for some groups or values than others.
- **Robust:** Still gives trustworthy answers when an assumption is broken.
- **VIF:** Variance inflation factor: how much a predictor overlaps with the others (above about 5–10 is a problem).
:::

:::: {.qpage}
::: {.qstep}
**When do these checks happen?** In your own analysis: right after you fit the model and **before** you read `summary()` (Step 4 in the box at the start of this chapter). We cover them here, after the results pages, only because you now know what residuals and slopes are.

**Why check assumptions?** The p-values and confidence intervals from a regression are only trustworthy if certain conditions hold. Think of them as the safety checks before a flight: the plane might fly fine without them, but you want to know. (Chapter 10 covers assumptions in depth; here we check them for this model.)

**Independence of errors: the Durbin–Watson test.** The "errors" are the residuals (each student's miss). Are neighbouring residuals related (as when data are collected in order)?



```{.r}
car::durbinWatsonTest(fit2)
```



```{.output}
 lag Autocorrelation D-W Statistic p-value
   1      0.02876429      1.941175   0.492
 Alternative hypothesis: rho != 0
```



Here's how to read it: the statistic runs from 0 to 4; **2** means no correlation, and values below 1 or above 3 are a concern. Ours is 1.94. Be careful, though: it only checks order effects. Students clustered in schools still break independence (Chapter 27).

:::

::: {.qstep}
**No multicollinearity.** Predictors shouldn't be near-copies of each other.



```{.r}
car::vif(fit2)
```



```{.output}
   stigma_post family_support      condition 
      1.108725       1.025413       1.087681 
```



Think of it like two witnesses who always tell the same story. Hearing both adds little, and you can't tell which one you're really relying on. Overlapping predictors cause the same confusion for the model. Here's how to read it: the **VIF** (variance inflation factor) shows how much a slope's uncertainty is inflated by overlap with the other predictors. Around 1 = no overlap; above about 10 (some say 5) deserves attention. **Tolerance** is 1 ÷ VIF (below about 0.2 is a concern). All near 1.

:::

::: {.qstep}
**Checking assumptions about the residuals**: linearity, equal spread (homoscedasticity) and normality. One command draws the four standard plots. In the code, `par(mfrow = c(2, 2))` arranges the next plots in a 2 × 2 grid, `plot(fit2)` draws the four checks, and `par(mfrow = c(1, 1))` puts the layout back to one plot at a time:



```{.r}
par(mfrow = c(2, 2), mar = c(4, 4, 2.5, 1)); plot(fit2, id.n = 0); par(mfrow = c(1, 1))
```



![R's four standard checks of a regression model.](figures/ch06-n06_plots-1.png)



- **Residuals vs Fitted:** a shapeless band = linear with equal spread; a curve = not linear; a **funnel** = unequal spread (heteroscedasticity).
- **Q-Q plot:** dots on the line = roughly normal residuals.
- **Scale-Location:** a flat line = equal spread.
- **Residuals vs Leverage:** points beyond the dashed Cook's distance lines are influential.

All four look healthy. (Chapter 10 explains each assumption in depth.)

:::

::: {.qstep}
**What if I violate an assumption? Robust regression: bootstrapping.** Resample the students thousands of times, refit the model each time, and take the middle 95% of each slope (Chapter 26):



```{.r}
set.seed(1)
boots <- t(replicate(2000, coef(lm(help_intent ~ stigma_post + family_support + condition, data = d[sample(nrow(d), replace = TRUE), ]))))
round(apply(boots, 2, quantile, c(0.025, 0.975)), 2)
```



```{.output}
      (Intercept) stigma_post family_support
2.5%         5.56       -0.86          -0.06
97.5%        6.90       -0.58           0.22
      conditionCRMHL
2.5%            0.10
97.5%           0.49
```



In the code, each of the 2,000 repeats draws a pretend sample of students (`sample(..., replace = TRUE)`), refits the same model and keeps its coefficients. `t()` flips the result so each column is one coefficient. `apply(boots, 2, quantile, c(0.025, 0.975))` finds the middle 95% of each column. The bootstrap intervals almost match `confint(fit2)`, so the usual results are trustworthy here. When assumptions fail, trust the bootstrap intervals instead.

:::
::: {.qnext}
The model is sound for these students. Next: would it work as well for **new** students?
:::
::::

<details class="check"><summary>The Residuals vs Fitted plot fans out from narrow on the left to wide on the right. Which assumption is broken?</summary><div>Equal spread of residuals (homoscedasticity): the spread grows with the predicted values.</div></details>

## Page 14: Step 6 · Will it work on new students?

::: {.qwords}
**New words on this page**

- **Cross-validation:** Testing a model on data it wasn't fitted to, to see how well it predicts new people.
:::

:::: {.qpage}
::: {.qstep}
A model always fits its **own** data better than it fits new data, because it partly fits the noise in that sample. Think of it like a student who memorizes last year's exam answers. They ace that exam but do worse on a new one, because they learned the specific questions, not the subject. A model can "memorize" its sample's quirks in the same way; this is called **overfitting**. The problem is that R² from your sample is an **overestimate** of how well the model will predict new students.

:::

::: {.qstep}
**Cross-validation** checks this honestly.

- **Adjusted R²** estimates how much would be explained in the **population** (0.202 here vs R² = 0.206).
- **Data splitting / k-fold cross-validation** (k is the number of pieces, often 5 or 10): fit the model on part of the data and test it on the rest, rotating (Chapter 26 shows 5-fold cross-validation for this very model).

The small gap here says the model isn't overfitted.

:::

::: {.qstep}
**Sample size.** More predictors need more people. Common rules of thumb (Green, 1991), with *k* predictors:

- to test the **overall** model: at least **50 + 8k** people (here 50 + 8 × 3 = 74);
- to test **each predictor**: at least **104 + k** people (here 107).

Our 535 students are plenty. A **power analysis** works out how many people you need to have a good chance of detecting an effect of the size you expect; it's better still than these rules of thumb. A power analysis tailored to the effect size you expect is better still.

:::
::: {.qnext}
Last page: putting it all together in an APA write-up.
:::
::::

<details class="check"><summary>Why is R² from your own sample usually too optimistic?</summary><div>The model is fitted to that sample, including its random noise, so it predicts new people less well.</div></details>

## Page 15: Step 7 · Writing it up

:::: {.qpage}
::: {.qstep}
Report three things: the **overall model**, **each predictor**, and the **checks**.

**Decoding the symbols:** *F*(3, df) is the test of the whole model, with 3 predictors; *R*² is the share of differences explained; *b* is each predictor's slope (in raw units); 95% CI is the believable range for each slope; *p* is each p-value; SE is the standard error; *t* is the slope ÷ its SE.

> A multiple regression predicted willingness to seek help from stigma, family support and condition. The model was significant, *F*(3, 531) = 45.92, *p* < .001, *R*² = .21, adjusted *R*² = .20. Higher stigma predicted lower willingness, *b* = −0.72, 95% CI [−0.87, −0.58], *p* < .001, and CRMHL students were more willing than control students, *b* = 0.29, 95% CI [0.09, 0.50], *p* = .005. Family support did not add significantly, *b* = 0.09, *p* = .22. Residual diagnostics showed no influential cases or assumption violations.
:::

::: {.qstep}
With several predictors, a **table** is clearer:

| Predictor | *b* | 95% CI | SE | *t* | *p* |
|---|---|---|---|---|---|
| Intercept | 6.22 | [5.52, 6.92] | 0.36 | 17.48 | < .001 |
| Stigma | −0.72 | [−0.87, −0.58] | 0.07 | −9.78 | < .001 |
| Family support | 0.09 | [−0.05, 0.23] | 0.07 | 1.22 | .22 |
| CRMHL | 0.29 | [0.09, 0.50] | 0.10 | 2.82 | .005 |

This helps because readers can see every predictor's size, precision and significance at a glance.

:::
::::

<details class="check"><summary>Which three parts belong in a regression write-up?</summary><div>The overall model (F, p, R²), each predictor (b, CI, p) and the diagnostic checks.</div></details>

## Page 16: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** After taking stigma and family support into account, are students in CRMHL schools more willing to seek help than students in control schools?

**Why regression?** The outcome is a **number**, and we have **several predictors** (two numbers and one category). We want each predictor's effect while **holding the others steady**. That's multiple linear regression. Our hypotheses, written before looking at results:

- **H₀:** once stigma and family support are held constant, condition makes no difference (its *b* = 0).
- **H₁:** it does make a difference (*b* ≠ 0).
- **α = .05.** (The same logic applies to each predictor's *b*.)

:::

::: {.qstep}
### Step 1 · Name your variables

- `help_intent`: the **outcome**, willingness to seek help (1 to 7).
- `stigma_post`: a numeric **predictor** (1 to 5).
- `family_support`: a numeric **predictor** (1 to 5).
- `condition`: a category **predictor** (control or CRMHL). Control is the reference group, so the model compares CRMHL with control.

:::

::: {.qstep}
### Step 2 · Look at the data before fitting anything



```{.r}
d6 <- na.omit(survey[, c("help_intent", "stigma_post", "family_support", "condition")])
nrow(d6)
```



```{.output}
[1] 535
```



```{.r}
str(d6)
```



```{.output}
'data.frame':	535 obs. of  4 variables:
 $ help_intent   : int  4 5 4 5 4 6 4 5 5 1 ...
 $ stigma_post   : num  2.75 4 2 2.75 2.25 2.5 3.5 2 2.75 2 ...
 $ family_support: num  4.3 2.4 2.9 4.5 4.2 4.5 2.4 3.6 5 3.8 ...
 $ condition     : Factor w/ 2 levels "control","CRMHL": 1 1 1 1 1 1 1 1 1 1 ...
 - attr(*, "na.action")= 'omit' Named int [1:65] 3 6 10 19 39 47 53 59 72 73 ...
  ..- attr(*, "names")= chr [1:65] "3" "6" "10" "19" ...
```



**What we see:** 535 students have all four variables. The three numbers are stored as numbers (`num`) and condition as a category (`Factor`), which is what `lm()` needs.

*Check: does each numeric predictor relate to the outcome in a straight line?*



```{.r}
par(mfrow = c(1, 2))
plot(d6$stigma_post, d6$help_intent, xlab = "Stigma", ylab = "Willingness")
plot(d6$family_support, d6$help_intent, xlab = "Family support", ylab = "Willingness")
```



![](figures/ch06-p06_b-1.png)



```{.r}
par(mfrow = c(1, 1))
```



**Result:** stigma shows a clear downhill straight line. Family support shows only a weak, flat pattern. Neither shows a curve or wild points. **Passes.**

*Check: is each student independent?* Each student is one row, but students are grouped in 20 schools. We note this and carry on; Chapter 27 checks it properly (and the program effect holds up there).
:::

::: {.qstep}
### Step 3 · Fit the model

The next checks are run on the fitted model, so we fit it now, **without reading the results yet**:



```{.r}
fit6 <- lm(help_intent ~ stigma_post + family_support + condition, data = d6)
```


:::

::: {.qstep}
### Step 4 · Check the fitted model



```{.r}
par(mfrow = c(2, 2), mar = c(4, 4, 2.5, 1))
plot(fit6, id.n = 0)
```



![](figures/ch06-p06_d-1.png)



```{.r}
par(mfrow = c(1, 1))
```



**Results, plot by plot:**

- **Residuals vs Fitted** (top left): the red line stays flat around 0, so the relationships are straight lines. **Passes.** (The diagonal stripes appear because willingness is answered in whole numbers, so the misses fall on a few lines. That's normal for rating scales and not a problem.)
- **Q-Q Residuals** (top right): the points hug the diagonal, with slight wiggles at the ends. With 535 students that's fine. **Passes.**
- **Scale-Location** (bottom left): an even band with no funnel, so the residuals have equal spread. **Passes.**
- **Residuals vs Leverage** (bottom right): no student is near the dashed Cook's distance lines, so no single student is steering the line. **Passes.**

Two numeric checks back this up:



```{.r}
car::vif(fit6)
```



```{.output}
   stigma_post family_support      condition 
      1.108725       1.025413       1.087681 
```



```{.r}
car::ncvTest(fit6)
```



```{.output}
Non-constant Variance Score Test 
Variance formula: ~ fitted.values 
Chisquare = 0.08319334, Df = 1, p = 0.77302
```



**Results:** every VIF is between 1.03 and 1.11, far below 5, so the predictors don't overlap too much. The test for unequal spread gives p = .77, so there's no sign of a problem. All checks pass, so we can trust the results.
:::

::: {.qstep}
### Step 5 · Read the results



```{.r}
summary(fit6)
```



```{.output}

Call:
lm(formula = help_intent ~ stigma_post + family_support + condition, 
    data = d6)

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
confint(fit6)
```



```{.output}
                     2.5 %     97.5 %
(Intercept)     5.52153141  6.9199273
stigma_post    -0.86630006 -0.5764864
family_support -0.05347320  0.2270950
conditionCRMHL  0.08926066  0.4991581
```



**What it says:**

- `stigma_post`: *b* = −0.72, 95% CI [−0.87, −0.58], p < .001. For each extra point of stigma, willingness is 0.72 points lower, for students with the same family support and condition.
- `family_support`: *b* = 0.09, 95% CI [−0.05, 0.23], p = .23. Not significant once stigma is in the model.
- `conditionCRMHL`: *b* = 0.29, 95% CI [0.09, 0.50], p = .005. CRMHL students score 0.29 points higher than control students **with the same stigma and family support**. So we **reject H₀** for condition.
- The whole model: R² = .21, F(3, 531) = 45.92, p < .001. Together, the three predictors explain 21% of the spread in willingness.

:::

::: {.qstep}
### Step 6 · What next?

The model explains a fair share (21%), and stigma is the strongest predictor. Family support adds nothing once stigma is known, so you could compare a model without it (Page 11). Because students are clustered in schools, the next careful step would be a multilevel model (Chapter 27). And if the outcome were yes/no, such as *actually* seeking help, you'd switch to logistic regression (Chapter 23).
:::

::: {.qstep}
### Step 7 · Answer the question in plain words

**Plain answer:** Yes. Even after accounting for stigma and family support, CRMHL students were somewhat more willing to seek help. Stigma mattered most; family support didn't add anything once stigma was in the model.

**Write-up (APA style):**

> A multiple regression predicting willingness to seek help from stigma, family support and condition explained 21% of the variance, *R*² = .21, *F*(3, 531) = 45.92, *p* < .001. Higher stigma predicted lower willingness, *b* = −0.72, 95% CI [−0.87, −0.58], *p* < .001, and CRMHL students reported higher willingness than control students, *b* = 0.29, 95% CI [0.09, 0.50], *p* = .005. Family support was not a significant predictor, *b* = 0.09, 95% CI [−0.05, 0.23], *p* = .23.
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

- *Look at each variable (type, missing values, scatterplots):* Fix typos and coding first (Chapter 0.4). A clear curve means you'll need a curve term in the model.
- *Linearity: each numeric predictor relates to the outcome in a straight line:* Add a curve term (for example `I(stigma_post^2)`) or transform the predictor.
- *Equal spread of the residuals:* Use robust standard errors: `lmtest::coeftest(fit, vcov = sandwich::vcovHC(fit, type = "HC3"))`.
- *Residuals roughly normal:* With a small sample and a strong bend, use bootstrapped confidence intervals (Chapter 26).
- *No single student steering the line:* Check for typos, then report the model with and without that student.
- *Predictors not too similar to each other:* Drop or combine predictors that measure nearly the same thing.
- *Each student counted once (independence):* Students in 20 schools are clustered, so check with a multilevel model (Chapter 27).

:::
::::

::: {.qwrong}
**What could go wrong?** **Driving off the edge of the map.** The line was fitted to stigma scores from 1 to 5. Asking it about a score of 8 is like using a map of your town to navigate another country. Don't predict beyond your data.
:::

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

## Summary

- A straight line is an **intercept** plus a **slope**; regression finds the line with the smallest squared misses (**least squares**).
- **Goodness of fit:** R² (share explained), the F-test (better than the mean?), adjusted R² and AIC (rewarding simpler models).
- **Each predictor:** its slope, t-test (b ÷ SE) and confidence interval. Standardized betas compare predictors on one ruler.
- **Methods:** forced entry or hierarchical entry by theory; compare models with `anova(m1, m2)`. Avoid stepwise for testing ideas.
- **Accuracy:** standardized residuals (about 5% beyond ±2), Cook's distance (above 1), leverage and DFBeta; Durbin–Watson for independence, VIF for multicollinearity and the four `plot(model)` panels for the residuals. If assumptions fail, bootstrap the slopes.
- **Generalization:** cross-validate, and have enough people (about 50 + 8k for the model, 104 + k per predictor).
- **Categories** enter as **dummy variables** (one per group except the reference).

::: {.qnext}
**Next chapter:** Chapter 7 shows how to find the link between two variables while holding a third steady (partial correlation).

[Go to Chapter 7 →](07-partial-correlation.html)
:::
