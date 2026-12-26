

In Chapter 5, stigma and willingness to seek help were correlated (r = −0.44). A school counselor wants to go one step further. **For a new student, can we predict how willing they'll be to seek help, using things we can measure?** If so, the school could reach out early to students who might otherwise struggle in silence.

That's what **linear regression** does. It finds the straight-line equation that best predicts one variable (the **criterion**, Y) from one or more others (the **predictors**, X). With one predictor it's **bivariate** (simple) regression; with two or more it's **multiple** regression. Everything here is done in R with our survey.

::: {.qnote}
**The whole chapter in one breath:** regression writes an equation, Y′ = A + B₁X₁ + B₂X₂ + …, chosen so the squared prediction errors are as small as possible (**least squares**). Each B says how much the prediction changes per unit of its predictor, holding the others constant. **R²** says how much of Y the equation predicts, and the **standard error of estimate** says how far off a typical prediction is.
:::

::: {.qtip}
**Remember:** You'll meet **p-values** in this chapter, before we've properly explained them. For now, read a p-value as *how easily luck alone could produce a result like this*. Small (below .05) means luck is a poor explanation. Chapter 9 shows exactly where the number comes from.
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

1. **Name your variables:** `help_intent` (outcome); `stigma_post` (numeric predictor); `family_support` (numeric predictor); `condition` (category predictor). *(Pages 2, 3, 10)*
2. **Look at the data before fitting anything:** look at each variable (type, missing values, scatterplots); each student counted once (independence). *(Pages 4, 13)*
3. **Fit the model** in R. You need it first, because the next checks are run on the fitted model. *(Pages 2, 4)*
4. **Check the fitted model:** linearity: each numeric predictor relates to the outcome in a straight line; equal spread of the residuals; residuals roughly normal; no single student steering the line; predictors not too similar to each other. *(Pages 12, 13)*
5. **Read the results:** only once the checks pass (or you've switched to the fix they point to). *(Pages 5, 7, 8)*
6. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Pages 6, 11, 14)*
7. **Write it up.** *(Page 15)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

::: {.qwords}
**New words on this page**

- **Residual:** A prediction error: a person's actual score minus the score the model predicted.
:::

## Page 1: Idea · Straight lines, planes and equations

::: {.qwords}
**New words on this page**

- **Intercept:** The predicted outcome when every predictor is 0: where the line starts.
:::

:::: {.qpage}
::: {.qstep}
Any straight line can be written as an equation:

$$Y = A + BX$$

- **Y** is the value up the side, and **X** the value along the bottom.
- **A** is the **intercept**: the value of Y when X = 0, where the line crosses the vertical axis.
- **B** is the **slope**: how much Y goes up (or down, if B is negative) for every 1-unit increase in X.

Figure 6.1 shows three lines. Line A starts at 12 and drops 3 units for each step in X (slope −3). Line B starts at 2 and rises slowly (slope +.33). Line C starts at −3 and rises half a unit per step (slope +.50).



![Three straight lines with different intercepts and slopes.](figures/ch06-c6_lines-1.png)


:::

::: {.qstep}
With **two** predictors, the equation gets a second slope:

$$Y = A + B_1X_1 + B_2X_2$$

B₁ says how much Y changes per unit of X₁, and B₂ per unit of X₂. A is still Y when both are 0. With two predictors, the picture is no longer a line. It becomes a flat, tilted surface called a **plane**, like a sheet of cardboard held at an angle above the floor. Figure 6.2 shows the plane for Y = 10 − 1.00X₁ + 1.75X₂.



![The plane Y = 10 − 1.00X₁ + 1.75X₂: it tilts down along X₁ and up along X₂.](figures/ch06-c6_plane-1.png)



Add a third predictor (Y = A + B₁X₁ + B₂X₂ + B₃X₃) and you'd need four dimensions to draw it. We can't picture that (mathematicians call it a **hyperplane**), but the equation works exactly the same way: one slope per predictor.
:::

::: {.qnote}
**Analogy:** an equation is a recipe. A is the base amount you start with; each B says how much to add for each unit of an ingredient.
:::
::::

<details class="check"><summary>In Y = 5 + 2X, what is Y when X = 3?</summary><div>5 + 2 × 3 = 11.</div></details>

## Page 2: Step 3 · One predictor: the least-squares line

::: {.qwords}
**New words on this page**

- **Least squares:** The rule regression uses to choose its line: make the sum of the squared prediction errors as small as possible.
- **Y′ (Y-prime):** A predicted score from a regression equation.
:::

:::: {.qpage}
::: {.qstep}
Regression assumes the same things as Pearson's correlation: the variables are **numbers**, and the predictors relate to the criterion (and to each other) in **straight lines**.

Start with one predictor: **stigma** predicting **willingness to seek help** for our 535 students (Figure 6.3). Infinitely many lines could be drawn through this cloud. Which one is "best"?



![Stigma and willingness with the least-squares line. For three students, the vertical lines show the prediction error (Y − Y′).](figures/ch06-c6_resid-1.png)


:::

::: {.qstep}
For each student, the line gives a **predicted** score, written **Y′** ("Y prime"). The gap between the actual score and the prediction, **Y − Y′**, is the **residual**: the prediction error. Some are positive (the student is more willing than predicted), some negative.

The **least-squares criterion** says: choose the A and B that make the **sum of the squared errors** as small as possible:

$$\sum (Y - Y')^2 \rightarrow \text{as small as possible}$$

Squaring stops positive and negative errors from cancelling out, and there is always exactly one line that wins. One handy result: the least-squares line always passes through the point (mean of X, mean of Y).
:::

::: {.qstep}
In R, `lm()` ("linear model") finds that line:



```{.r}
g1 <- lm(help_intent ~ stigma_post, data = rd)   # lm() = linear model; read ~ as "predicted by"
coef(g1)   # show the intercept (A) and slope (B)
```



```{.output}
(Intercept) stigma_post 
   6.863956   -0.792958 
```



So the equation is **Y′ = 6.86 − 0.79(stigma)**. Reading it:

- 6.86 is the **intercept** (A): the predicted willingness for a student with a stigma score of 0. Our scale starts at 1, so this is just the starting point of the line, not a real student.
- −0.79 is the **slope** (B): each extra point of stigma lowers predicted willingness by 0.79 points.

:::

::: {.qstep}
**Using it.** Maya, a new 7th grader, scores 4.0 on stigma. Her predicted willingness:

Y′ = 6.86 − 0.79 × 4.0 = 6.86 − 3.17 = **3.69**

That's below the scale's middle (4 on a 1–7 scale), so the counselor might check in with her. But stigma alone predicts only about 19% of the differences in willingness (r² from Chapter 5), so Maya could easily end up well above or below 3.69.

In R: `predict(g1, data.frame(stigma_post = 4))`.
:::

::: {.qnote}
**Remember:** an equation from a sample only predicts well for new students if the sample's A and B are close to the population's. That needs a large, representative sample.
:::

::: {.qnote}
**Analogy:** picture a stiff rod laid across the cloud of dots, with a spring connecting each dot to the rod. The rod settles where the springs pull least overall. That resting place is the least-squares line.
:::
::::

<details class="check"><summary>A student's actual willingness is 6 and their predicted score Y′ is 4.5. What is the residual?</summary><div>6 − 4.5 = +1.5: they're 1.5 points more willing than the equation predicted.</div></details>

## Page 3: Step 1 · Adding predictors: from a line to a plane

:::: {.qpage}
::: {.qstep}
In Chapter 5, mental health **knowledge** also correlated with willingness (r = 0.43), and it barely correlated with stigma (r = −0.08). So each should add something of its own. Using both, the students now form a three-dimensional cloud, and the best-fitting shape is a **plane** (Figure 6.4).



![Willingness (up) by stigma and knowledge, with the least-squares plane. Blue dots are above the plane, orange dots below.](figures/ch06-c6_3d-1.png)



The plane tilts **down** along stigma and **up** along knowledge. Just as with one predictor, R picks the numbers in the equation (A, B₁ and B₂) that make the squared prediction errors as small as possible:



```{.r}
g2 <- lm(help_intent ~ stigma_post + mhl_post, data = rd)   # two predictors, joined with +
coef(g2)   # intercept, then one slope per predictor
```



```{.output}
(Intercept) stigma_post    mhl_post 
  5.1217741  -0.7372994   0.1426923 
```



**Y′ = 5.12 − 0.74(stigma) + 0.143(knowledge)**
:::

::: {.qstep}
Predicted willingness drops 0.74 points for each point of stigma and rises 0.143 points for each quiz point. 0.143 looks tiny, but the quiz runs from 0 to 20: 10 extra points of knowledge raises the prediction by 1.43, a real difference.

Maya also scored **16** on the knowledge quiz (well above average). Her new prediction:

Y′ = 5.12 − 0.74(4.0) + 0.143(16) = **4.46**

Her high knowledge partly makes up for her high stigma.
:::

::: {.qstep}
**Adding a third predictor.** What about knowledge at the **start** of the year (`mhl_pre`)? It also correlates with willingness (r = 0.33). Maya scored 15 on it:



```{.r}
g3 <- lm(help_intent ~ stigma_post + mhl_post + mhl_pre, data = rd)   # add a third predictor
coef(g3)   # the new equation's numbers
```



```{.output}
(Intercept) stigma_post    mhl_post     mhl_pre 
 5.08870696 -0.74053393  0.13337077  0.01489024 
```



Her prediction barely moves: **4.48**. Why? Start-of-year knowledge and end-of-year knowledge are strongly correlated (r = 0.77). Once end-of-year knowledge is in the equation, the earlier score has almost nothing new to add. R² goes from 0.352 to just 0.352.
:::

::: {.qnote}
**Analogy:** asking two friends who read the same news site gives you hardly more information than asking one. Predictors that overlap add little.
:::
::::

<details class="check"><summary>Why might adding a predictor barely change the predictions?</summary><div>Because it overlaps strongly with a predictor already in the equation, so it has little new information to add.</div></details>

## Page 4: Steps 2–5 in R: look, fit, check, read

::: {.qwords}
**New words on this page**

- **Standard error (SE):** How much an estimate would wobble from sample to sample: its typical error.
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

## Page 5: Step 5 · The coefficients table: B, standard error, β, t and p

::: {.qwords}
**New words on this page**

- **Standardized coefficient (β):** A slope in standard-deviation units, so predictors with different units can be compared.
- **β (beta):** Means two different things. In regression: a standardized coefficient (a slope in SD units). In hypothesis testing: the chance of a Type II error (missing a real effect).
:::

:::: {.qpage}
::: {.qstep}
Now the full analysis. We enter all four predictors at once (stigma, end-of-year knowledge, start-of-year knowledge and family support) and ask R for the summary:



```{.r}
g4 <- lm(help_intent ~ stigma_post + mhl_post + mhl_pre + family_support, data = rd)   # all four predictors at once
summary(g4)   # the full report: coefficients, R², F-test
```



```{.output}

Call:
lm(formula = help_intent ~ stigma_post + mhl_post + mhl_pre + 
    family_support, data = rd)

Residuals:
     Min       1Q   Median       3Q      Max 
-3.12594 -0.73213  0.01136  0.73265  2.55584 

Coefficients:
               Estimate Std. Error t value Pr(>|t|)    
(Intercept)     4.71657    0.34888  13.519  < 2e-16 ***
stigma_post    -0.72621    0.06438 -11.280  < 2e-16 ***
mhl_post        0.13317    0.01969   6.764 3.56e-11 ***
mhl_pre         0.01524    0.02437   0.625    0.532    
family_support  0.09359    0.06441   1.453    0.147    
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

Residual standard error: 1.044 on 530 degrees of freedom
Multiple R-squared:  0.3547,	Adjusted R-squared:  0.3498 
F-statistic: 72.83 on 4 and 530 DF,  p-value: < 2.2e-16
```



The **Coefficients** block is the heart of it. The rows are the parts of the equation (the intercept, then one row per predictor). Let's take the columns one at a time.
:::

::: {.qstep}
**`Estimate`: the B values.** These are the numbers in the prediction equation. Their full technical name is **unstandardized partial regression coefficients** (unpacked just below). Plugging them in gives the equation:

Y′ = 4.72 − 0.73(stigma) + 0.133(knowledge end) + 0.015(knowledge start) + 0.094(family support)

- **Coefficient** just means a number that multiplies a variable in an equation.
- **Unstandardized** means each B is in its variable's own units (points of stigma, quiz points...). This is also called the **raw-score form** of the equation.
- **Partial** means each B is that predictor's **own, unique** contribution, **with all the other predictors held constant**. In other words: among students who are alike on all the other predictors, how much does this one matter?

Because the units differ, you **can't compare B values directly** to see which predictor matters more. Stigma's B (−0.73) is much bigger than knowledge's (0.133). But that's partly because one point of stigma is a big step (most students fall within about 0.71 points of the average), while one quiz point is a small step (most students fall within about 3.64 points).
:::

::: {.qstep}
**`Std. Error`: the standard error of each B.** Our B values come from one sample, so they're estimates of the population values, and they'd wobble from sample to sample. The standard error estimates how much. Bigger = less precise.

**`t value` and `Pr(>|t|)`: is each B real?** Even if a predictor had no effect in the population (B = 0), a sample B would rarely be exactly 0. The test is

$$t = \frac{B}{\text{Std. Error}}$$

(signal ÷ noise), and the last column is its **p-value**: if the population B were 0, how often would a sample B this far from 0 happen by luck? At p ≤ .05 we say the predictor contributes **significantly**. (The intercept's test, whether A = 0, is rarely of interest.)
:::

::: {.qstep}
**β ("beta"): the standardized coefficients.** To compare predictors fairly, first turn every variable into z-scores (Chapter 3). Now every slope is measured in the same unit, standard deviations, so they can be compared directly. R's `summary()` doesn't print the β values, but `scale()` (which makes z-scores) gets them:



```{.r}
g4z <- lm(scale(help_intent) ~ scale(stigma_post) + scale(mhl_post) + scale(mhl_pre) + scale(family_support), data = rd)   # scale() turns each variable into z-scores first
round(coef(g4z)[-1], 3)   # the β values ([-1] skips the intercept, which is 0)
```



```{.output}
   scale(stigma_post)       scale(mhl_post) 
               -0.401                 0.375 
       scale(mhl_pre) scale(family_support) 
                0.035                 0.051 
```



$$\beta_i = B_i \left(\frac{s_{X_i}}{s_Y}\right)$$

In words: each B, times its predictor's SD, divided by the outcome's SD. Now the sizes can be compared:

- one SD more stigma → willingness changes by −0.40 SDs;
- one SD more end-of-year knowledge → willingness changes by 0.37 SDs.

So stigma and knowledge are about equally strong (one lowers willingness, the other raises it), while start-of-year knowledge and family support add little.
:::

::: {.qnote}
**Analogy:** B values are prices in different currencies; β values are the same prices converted to one currency, so you can see which costs more.
:::
::::

<details class="check"><summary>Predictor A has B = 0.80 and predictor B has B = 0.02. Can you conclude A is the stronger predictor?</summary><div>Not from B alone: the units differ. Compare the β (standardized) values instead.</div></details>

## Page 6: Step 6 · Which predictors to keep? Multicollinearity

::: {.qwords}
**New words on this page**

- **Multicollinearity:** When predictors overlap so much that the model can't tell their effects apart.
- **VIF:** Variance inflation factor: how much a predictor overlaps with the others (above about 5–10 is a problem).
:::

:::: {.qpage}
::: {.qstep}
Look at the p-values in the four-predictor model:



```{.r}
round(summary(g4)$coefficients[, c("Estimate", "Pr(>|t|)")], 3)   # just the B values and their p-values
```



```{.output}
               Estimate Pr(>|t|)
(Intercept)       4.717    0.000
stigma_post      -0.726    0.000
mhl_post          0.133    0.000
mhl_pre           0.015    0.532
family_support    0.094    0.147
```



- **Stigma** and **end-of-year knowledge**: p < .001. Clearly real predictors.
- **Family support**: p = 0.147. Its unique contribution could easily be chance.
- **Start-of-year knowledge**: p = 0.532. Not significant either, even though on its own it correlates 0.33 with willingness.

:::

::: {.qstep}
How can a variable that correlates with willingness not matter? The key phrase is "**when all four are in the equation**." Each B shows only what a predictor adds **beyond** the others. Start- and end-of-year knowledge correlate 0.77, so they largely measure the same thing. Once end-of-year knowledge is in the equation, start-of-year knowledge has almost nothing extra to add.

When two or more predictors are strongly correlated with each other, that's called **multicollinearity**. It's a problem because it makes the B values jumpy and less certain. In R, `car::vif(g4)` gives each predictor a **variance inflation factor (VIF)**, a warning score for overlap. Values above about 5 signal trouble.



```{.r}
round(car::vif(g4), 2)   # VIF: an overlap warning score for each predictor
```



```{.output}
   stigma_post       mhl_post        mhl_pre 
          1.04           2.52           2.50 
family_support 
          1.02 
```



The general lesson: **look for predictors that are relatively independent of each other**, and study the correlation matrix before running the regression.
:::

::: {.qstep}
**Refitting.** Drop the predictors that don't contribute. When two overlapping predictors both relate to the criterion, two rules of thumb help choose: keep the one with the stronger correlation with the criterion, and the one that's more fundamental to your question. End-of-year knowledge wins on both. Our final model is `g2`:



```{.r}
summary(g2)$coefficients   # the final two-predictor model
```



```{.output}
              Estimate Std. Error   t value     Pr(>|t|)
(Intercept)  5.1217741 0.23071718  22.19936 9.079480e-78
stigma_post -0.7372994 0.06342926 -11.62396 5.460419e-28
mhl_post     0.1426923 0.01244953  11.46166 2.469947e-27
```



The B values for stigma and knowledge are almost the same as in the four-predictor model, because the predictors we dropped never shared much with them.
:::

::: {.qnote}
**Analogy:** multicollinearity is like two coworkers who did a project together and each claim the credit. You can't tell how much each one did on their own.
:::
::::

<details class="check"><summary>Two predictors correlate .85 with each other. What problem does that cause in a regression?</summary><div>Multicollinearity: they split their shared predictive power, so their B values become unstable and may not be significant.</div></details>

## Page 7: Step 5 · How good is the equation? F, R, R² and the standard error of estimate

::: {.qwords}
**New words on this page**

- **F:** The number ANOVA produces: spread between groups ÷ spread within groups. Near 1 = no difference.
- **Adjusted R²:** R² with a penalty for each extra predictor: an estimate of how much the model would explain in the population.
- **Standard error of estimate:** How far off a regression's predictions typically are, in the outcome's units.
:::

:::: {.qpage}
::: {.qstep}
**Is the equation as a whole better than nothing?** The **F-test** asks whether the predictors together predict the criterion. It's an ANOVA table (Chapter 14 explains it fully):



```{.r}
anova(lm(help_intent ~ 1, data = rd), g2)   # compare "no predictors" (~ 1) with our model
```



```{.output}
Analysis of Variance Table

Model 1: help_intent ~ 1
Model 2: help_intent ~ stigma_post + mhl_post
  Res.Df    RSS Df Sum of Sq      F    Pr(>F)    
1    534 894.85                                  
2    532 580.15  2     314.7 144.29 < 2.2e-16 ***
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



Model 1 has no predictors (it predicts everyone at the mean); Model 2 is our equation. The F value and its tiny p-value say the equation predicts willingness **much** better than the mean alone. (`summary(g2)` prints the same F on its last line.)
:::

::: {.qstep}
**How accurate is it?** Four numbers, all in `summary(g2)`:

- **R, the multiple correlation:** the correlation between the actual scores (Y) and the predicted scores (Y′). It runs from 0 to 1. Here R = √R² = **0.59**.
- **R², the coefficient of multiple determination** (`Multiple R-squared`): the share of the differences in willingness the equation predicts. Here **0.352**: about 35%. For comparison, stigma alone gave 0.192, and adding start-of-year knowledge would add only 0.000.
- **Adjusted R²:** R² corrected for the fact that the B values are tuned to *this* sample. On a new sample R² would usually **shrink** a little; adjusted R² (0.349) estimates that. Small samples and many predictors mean more shrinkage, so many researchers report adjusted R².
- **The standard error of estimate:** how far off a typical prediction is. Here **1.04** points on the 1–7 willingness scale. R labels it `Residual standard error`; some programs call it RMSE.

:::

::: {.qformula}
$$s_{Y \cdot X} = \sqrt{\frac{\sum (Y - Y')^2}{n - k - 1}}$$

| Symbol | Means | Here |
|---|---|---|
| $Y - Y'$ | each student's prediction error (residual) | |
| $n$ | number of students | 535 |
| $k$ | number of predictors | 2 |
| $s_{Y \cdot X}$ | standard error of estimate: the typical error | 1.04 |

**In plain English:** the typical size of the prediction errors. 0 would mean every prediction is perfect. If the predictors were useless, it would be about the same as the SD of willingness itself (1.29 here), because the equation would be no better than guessing the average for everyone.

**Does R calculate this for you?** Yes: `sigma(g2)`, or `Residual standard error` in `summary(g2)`.
:::

::: {.qnote}
**Analogy:** R² is like the grade the equation earns for predicting. The standard error of estimate is like a forecaster's usual miss: "my forecasts are typically off by about 1 point."
:::
::::

<details class="check"><summary>R² = .35. What does that mean in words?</summary><div>The equation predicts 35% of the differences in the criterion between people; 65% is left unexplained.</div></details>

## Page 8: Step 5 · A range around one prediction

::: {.qwords}
**New words on this page**

- **Prediction interval:** A range likely to contain one new person's actual score, around their predicted score.
- **Point estimate:** A single best guess for a population value, like using the sample mean for the population mean.
:::

:::: {.qpage}
::: {.qstep}
Maya's predicted willingness, from stigma and knowledge, is 4.46. That's a **point estimate**, and it's almost certainly off by some amount. A **prediction interval** gives a range that's likely to contain her actual score.

**The simple version, by hand.** Assume the errors are roughly normal, and that the standard error of estimate (1.04) is accurate for every predicted value. For a normal curve, 90% of values fall within ±1.65 SDs of the mean (Chapter 3), so:

90% interval = Y′ ± 1.65 × s~Y·X~ = 4.46 ± 1.65 × 1.04 = 4.46 ± 1.72 = **2.73 to 6.18**



![Maya's predicted willingness (the center) and the range that holds the middle 90% of students like her.](figures/ch06-c6_pi-1.png)


:::

::: {.qstep}
**R's version** does this properly, also allowing for uncertainty in the equation itself:



```{.r}
predict(g2, data.frame(stigma_post = 4, mhl_post = 16), interval = "prediction", level = 0.90)   # Maya's prediction, with a 90% range
```



```{.output}
       fit      lwr      upr
1 4.455653 2.724147 6.187159
```



`fit` is the prediction; `lwr` and `upr` are the ends of the 90% interval. It's close to the hand version.

Either way, the range runs from about 2.7 to 6.2 on a 1–7 scale: nearly half the scale. **A prediction for one person can be deceptively precise**, so use it to decide who to check in with, not to label a student.
:::

::: {.qnote}
**Analogy:** a prediction for one student is like a weather forecast: "20 degrees, give or take 3." The prediction interval is the "give or take."
:::
::::

<details class="check"><summary>Why is a prediction interval for one student so much wider than the confidence interval for a B value?</summary><div>Because one student's score can land far from the line. The prediction interval has to cover that student-to-student scatter, while the interval for a B value only covers uncertainty about the line itself.</div></details>

::: {.qtip}
**Tip:** After fitting a model, always run `plot(model)`. Four quick pictures can save you from a lot of wrong conclusions.
:::

## Page 9: Idea · Explained and unexplained variance

:::: {.qpage}
::: {.qstep}
Chapter 5 called r² "the share of Y that X predicts." Regression shows exactly what that means. Take 5 students' stigma (X) and willingness (Y), and fit a line to just them:



|Student      |    X|    Y|   Y′| Unpredicted (Y − Y′)| Predicted (Y′ − mean)|
|:------------|----:|----:|----:|--------------------:|---------------------:|
|ID015        | 3.75|    2| 2.29|                −0.29|                 −1.51|
|ID205        | 2.25|    5| 4.81|                 0.19|                  1.01|
|ID257        | 2.75|    2| 3.97|                −1.97|                  0.17|
|ID281        |    2|    6| 5.23|                 0.77|                  1.43|
|ID342        |  3.5|    4| 2.71|                 1.29|                 −1.09|
|**Variance** |     | 2.56|     |                 1.25|                  1.31|



The line for these 5 is Y′ = 8.58 − 1.68X, and their mean willingness is 3.80.
:::

::: {.qstep}
Each student's distance from the mean can be split into two pieces:

$$(Y - \bar{Y}) = (Y - Y') + (Y' - \bar{Y})$$

**Total distance = unpredicted distance + predicted distance.** Take `ID015`: willingness 2, which is 1.80 below the mean. Why so low? Partly because of high stigma: the line predicts 2.29, so 1.51 of the gap is **predicted** by stigma. The rest is **unpredicted**: other reasons the equation doesn't know about.

Now square each piece, add them up across all 5 students, and divide by 5. The same split works for the variances (the variance is the SD squared):

$$s^2_Y = s^2_{Y \cdot X} + s^2_{Y'}$$

In words: **total variance = unpredicted variance + predicted variance**. Here, s²~Y~ is how much willingness varies overall, s²~Y·X~ is how much the prediction errors vary, and s²~Y′~ is how much the predictions vary. For our 5 students: 2.56 = 1.25 + 1.31.
:::

::: {.qstep}
And r² is simply the predicted share:

$$r^2 = \frac{s^2_{Y'}}{s^2_Y} = \frac{\text{predicted variance}}{\text{total variance}} = \frac{1.31}{2.56} = 0.51$$

That's the hard way; the easy way is to square r: −0.71² = 0.51. Splitting variance into parts like this is the key idea behind the t-tests and ANOVAs in Chapters 12–19.
:::

::: {.qnote}
**Analogy:** a student's distance from the average is a total bill. Part of the bill is explained by the receipt (the predictor); the rest is "miscellaneous."
:::
::::

<details class="check"><summary>Total variance is 5.0 and predicted variance is 2.0. What is r²?</summary><div>2.0 ÷ 5.0 = .40.</div></details>

## Page 10: Step 1 · A category as a predictor

::: {.qwords}
**New words on this page**

- **Reference group:** The group every other group is compared with; its dummy code is 0 everywhere.
:::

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

## Page 11: Step 6 · Comparing models

::: {.qwords}
**New words on this page**

- **Sum of squares (SS):** Total squared distance from a mean: ANOVA's way of measuring how much spread there is to explain.
:::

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

- **Homogeneity of variance:** Groups have about the same spread. Also called equal variances or homoscedasticity.
- **Heteroscedasticity:** The spread of scores (or prediction errors) is uneven: wider for some groups or values than others.
- **Robust:** Still gives trustworthy answers when an assumption is broken.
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
   1      0.02876429      1.941175   0.544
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

## Page 16: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. With only one predictor, regression is called \_\_\_\_\_.</summary><div>bivariate (simple) linear regression</div></details>

<details class="check"><summary>b. In Y′ = A + BX, A is the \_\_\_\_\_ and B is the \_\_\_\_\_.</summary><div>intercept (constant); slope</div></details>

<details class="check"><summary>c. With two predictors, the equation generates a \_\_\_\_\_.</summary><div>plane</div></details>

<details class="check"><summary>d. A and B are chosen using the \_\_\_\_\_ criterion, which minimizes \_\_\_\_\_.</summary><div>least-squares; the sum of the squared prediction errors, Σ(Y − Y′)²</div></details>

<details class="check"><summary>e. The least-squares line always predicts \_\_\_\_\_ when X is at its mean.</summary><div>the mean of Y</div></details>

<details class="check"><summary>f. The technical name for a β value is \_\_\_\_\_. Its advantage over B is that it uses \_\_\_\_\_ units.</summary><div>standardized partial regression coefficient; common (z-score) units</div></details>

<details class="check"><summary>g. If a predictor's B has a p-value of .356, the predictor should \_\_\_\_\_.</summary><div>usually be dropped from the final equation</div></details>

<details class="check"><summary>h. \_\_\_\_\_ occurs when two predictors are strongly correlated with each other, and it is \_\_\_\_\_.</summary><div>Multicollinearity; undesirable</div></details>

<details class="check"><summary>i. R is the correlation between \_\_\_\_\_ and \_\_\_\_\_.</summary><div>the actual scores (Y) and the predicted scores (Y′)</div></details>

<details class="check"><summary>j. Adjusted R² is preferred in reports because it more accurately reflects \_\_\_\_\_.</summary><div>how well the equation would predict in a new sample (it corrects for shrinkage)</div></details>

<details class="check"><summary>k. The standard error of estimate is the standard deviation of the \_\_\_\_\_.</summary><div>prediction errors (residuals)</div></details>

<details class="check"><summary>l. Total variance of Y = \_\_\_\_\_ variance + \_\_\_\_\_ variance.</summary><div>unpredicted (error); predicted</div></details>

**2. Predict a student.** Using `g2` (Y′ = 5.12 − 0.74(stigma) + 0.143(knowledge)), what's the predicted willingness for a student with stigma 2.0 and knowledge 10?

<details class="check"><summary>Answer</summary><div>5.12 − 0.74 × 2 + 0.143 × 10 = **5.07**. In R: `predict(g2, data.frame(stigma_post = 2, mhl_post = 10))`.</div></details>

**3. A complete analysis in R.** Which student characteristics predict end-of-year **knowledge** (`mhl_post`)? Use `mhl_pre`, `family_support`, `sleep_hrs` and `stigma_post` as predictors. Do the full analysis: describe each variable, build the correlation matrix, fit the regression, decide which predictors to keep, and write a short summary.

<details class="check"><summary>Answer</summary><div>



`summary(lm(mhl_post ~ mhl_pre + family_support + sleep_hrs + stigma_post, data = survey))` shows that only **start-of-year knowledge** matters (B = 0.96, p < .001); family support, sleep and stigma all have p > .05. The model explains R² = 0.60 of the differences in end-of-year knowledge, nearly all from the start-of-year score (r = 0.77). In words: what students knew at the start of the year is by far the best predictor of what they knew at the end.

</div></details>

## Page 17: Your project: a real question, start to finish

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

- **Linear regression** writes the equation Y′ = A + B₁X₁ + B₂X₂ + … that best predicts a criterion (Y) from one or more predictors. One predictor makes a line; two make a plane.
- The **least-squares criterion** picks A and the B values that make Σ(Y − Y′)², the squared prediction errors (residuals), as small as possible. In R: `lm()`.
- Each **B** says how much the prediction changes when that predictor goes up by 1, comparing students who are alike on the other predictors. **β** values do the same in SD units, so predictors can be compared fairly. Each B gets a **t-test** (B ÷ its standard error) and a p-value.
- Keep predictors that contribute; beware **multicollinearity** (predictors that overlap strongly).
- The **F-test** checks the equation as a whole. **R²** is the share of Y predicted (adjusted R² corrects for shrinkage), and the **standard error of estimate** is the typical prediction error.
- A **prediction interval** shows how uncertain a single prediction is: `predict(model, newdata, interval = "prediction")`.
- Total variance = unpredicted variance + predicted variance, and r² = predicted ÷ total.
- Always check outliers and assumptions with `plot(model)`.
- **Categories** enter as **dummy variables** (one per group except the reference).
- **Building models:** enter predictors by theory and compare models with `anova(m1, m2)`; avoid stepwise selection for testing ideas.
- **Accuracy checks:** standardized residuals (about 5% beyond ±2), Cook's distance (above 1), leverage and DFBeta; Durbin–Watson for independence, VIF for multicollinearity.
- **Generalizing:** cross-validate, and have enough students (about 50 + 8k for the whole model, 104 + k for each predictor, where k is the number of predictors).

::: {.qnext}
**Next chapter:** Chapter 7 shows how to find the link between two variables while holding a third steady (partial correlation).

[Go to Chapter 7 →](07-partial-correlation.html)
:::
