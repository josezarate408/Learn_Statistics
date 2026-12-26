
Students with more family support are a bit more willing to seek help. But students with more family support also hold **less stigma**. So is it family support itself, or just stigma in disguise? **Partial correlation** answers by removing a third variable's influence, so you see what's left.

::: {.qnote}
**The whole chapter in one breath:** a **partial correlation** is the correlation between X and Y after removing a third variable (Z) from **both**. A **semi-partial (part) correlation** removes Z from **only one** of them. Both tell you what a relationship looks like once the overlap with Z is taken out.
:::

::: {.qprev}
Chapter 5 measured how two variables move together; Chapter 6 predicted one from several. Chapter 7 sits between them: the correlation between two variables, holding a third constant.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| partial correlation (*r*~XY·Z~) | the correlation between X and Y after removing Z from both. |
| semi-partial (part) correlation (*sr*) | the correlation between Y and X after removing Z from X only. |
| control variable | the variable whose influence you remove (Z). |
| residual | what's left of a variable after removing what another variable predicts. |
| first-order partial | a partial correlation controlling for one variable; second-order controls for two, and so on. |
:::

::: {.qproblem}
**Does family support go with willingness to seek help, beyond stigma?** By the end of the chapter we'll have the answer, and a second example where controlling changes nothing.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**This chapter's question:** Students with more family support say they're more willing to seek help. Is that because they feel less stigma?

**The variables we'll use:**

- `family_support`: how supported the student feels at home. *Coded:* 1 to 5 (higher = more support)
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id | family_support| stigma_post| help_intent|
|:----------|--------------:|-----------:|-----------:|
|ID001      |            4.3|        2.75|           4|
|ID002      |            2.4|        4.00|           5|
|ID003      |            4.3|          NA|          NA|
|ID004      |            2.9|        2.00|           4|
|ID061      |            4.8|        2.25|           5|
|ID062      |            4.2|        1.50|           5|
|ID063      |            3.9|        3.00|           3|
|ID064      |            4.3|        2.25|           7|


:::

::: {.qroad}
**The steps in this chapter.** Here's the order you'll work in for partial correlation:

1. **Name your variables:** `family_support` (first variable); `help_intent` (second variable); `stigma_post` (control variable). *(Page 1)*
2. **Look at the data before fitting anything:** all three variables are numeric; each pair has a straight-line relationship; no extreme outliers; same students for all three. *(Page 6)*
3. **Run the test** in R, then **read the results**. *(Pages 2, 3)*
4. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Page 4)*
5. **Write it up.** *(Page 5)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

::: {.qwords}
**New words on this page**

- **Partial correlation:** The correlation between two variables after removing the overlap that each shares with a third.
:::

## Page 1: Idea · What partial correlation does

::: {.qwords}
**New words on this page**

- **Semi-partial correlation:** The correlation after removing a third variable from only one of the two variables.
:::

:::: {.qpage}


::: {.qstep}
**Where we're going.** Sometimes two variables are linked only because a third variable is linked to both. **Partial correlation** asks: if we take that third variable out of the picture, is there still a link?

**Our question:** students with more family support are a bit more willing to seek help. Is that because of family support itself, or because supported students have less stigma, and less stigma means more willingness?

The three plain correlations:



```{.r}
round(cor(pd[, c("family_support", "stigma_post", "help_intent")]), 2)
```



```{.output}
               family_support stigma_post help_intent
family_support           1.00       -0.15        0.12
stigma_post             -0.15        1.00       -0.44
help_intent              0.12       -0.44        1.00
```



- Family support and willingness: 0.12 (a small positive link).
- Family support and stigma: −0.15: more support, less stigma.
- Stigma and willingness: −0.44: more stigma, less willingness.

The problem is that some of family support's link with willingness might travel **through** stigma.

:::

::: {.qstep}
Picture each variable's spread as a circle. Where two circles overlap, the variables share variance (that's *r*²).



![Shared variance as overlapping circles. Area A is family support's link with willingness that doesn't run through stigma; area B is shared with stigma.](figures/ch07-n07_venn-1.png)



- **A** is what family support shares with willingness **only**.
- **B** is what all three share: the part that might just be stigma.

The plain correlation counts A **and** B. Partial and part correlations remove B.

- **The classic example:** ice cream sales and drownings rise and fall together. But both go up in **hot weather**. Compare only days with the **same temperature**, and the link between ice cream and drowning disappears. That's exactly what a partial correlation does: it "holds temperature constant," leveling the playing field.

Think of it like two friends who both like a band. Do they like each other, or do they just keep turning up at the same concerts? Removing B is like asking how close they'd be if the band didn't exist.

:::

::: {.qstep}
**Two ways to remove B:**

- **Partial correlation:** remove stigma from **both** family support and willingness, then correlate what's left. **What this means:** "comparing students with the same stigma, does family support still go with willingness?"
- **Semi-partial (part) correlation:** remove stigma from family support **only**. **What this means:** "how much of all the differences in willingness does family support explain uniquely?"

:::
::: {.qnext}
A partial correlation removes a third variable's overlap from both variables. Next: computing it in R.
:::
::::

<details class="check"><summary>In the circle picture, which area does a partial correlation keep?</summary><div>The overlap between X and Y that isn't shared with the control variable (area A), relative to what's left of each after removing the control.</div></details>

## Page 2: Step 3 · Partial correlation in R

:::: {.qpage}
::: {.qstep}
**The idea, step by step.** Remove stigma from each variable with a regression, keep the **residuals** (what stigma couldn't predict), then correlate the residuals:



```{.r}
fs_left <- resid(lm(family_support ~ stigma_post, data = pd))   # family support without stigma
hw_left <- resid(lm(help_intent ~ stigma_post, data = pd))      # willingness without stigma
cor(fs_left, hw_left)
```



```{.output}
[1] 0.05582697
```



**Reading the code:**

- `lm(family_support ~ stigma_post, data = pd)` predicts family support from stigma.
- `resid(...)` keeps each student's **residual**: the part of their family support that stigma couldn't predict. That's family support "with stigma taken out."
- The second line does the same for willingness.
- `cor(fs_left, hw_left)` correlates the two leftovers.

Think of it like comparing two runners' times after adjusting for wind. You take out the part of each time that the wind explains, then compare what's left. After removing stigma from both, the correlation drops from 0.12 to **0.06**.

:::

::: {.qstep}
**The shortcut.** The same number straight from the three correlations, or from the **psych** package. In `partial.r()`, `x =` lists the two variables to correlate and `y =` lists the variable(s) to control for. (Lines starting with `#` are comments: they show code you could run, but it isn't run here.)



```{.r}
psych::partial.r(pd, x = c("family_support", "help_intent"), y = "stigma_post")
```



```{.output}
partial correlations 
               family_support help_intent
family_support           1.00        0.06
help_intent              0.06        1.00
```



```r
# In your own R, the ppcor package also gives the p-value in one line:
# ppcor::pcor.test(pd$family_support, pd$help_intent, pd$stigma_post)
```
:::

::: {.qformula}
$$r_{XY \cdot Z} = \frac{r_{XY} - r_{XZ}\, r_{YZ}}{\sqrt{(1 - r_{XZ}^2)(1 - r_{YZ}^2)}}$$

| Symbol | Means | Here |
|---|---|---|
| $r_{XY}$ | correlation of family support (X) and willingness (Y) | 0.12 |
| $r_{XZ}$ | correlation of family support and stigma (Z) | −0.15 |
| $r_{YZ}$ | correlation of willingness and stigma | −0.44 |
| $r_{XY \cdot Z}$ | the partial correlation ("XY, controlling Z") | 0.06 |

**In plain English:** Start with the plain X–Y correlation, subtract the part that's really coming through Z, then rescale what's left. Read "XY·Z" as "X and Y, with Z taken out."

**Does R calculate this for you?** Yes: `pcor.test()` from the **ppcor** package gives the partial correlation and its p-value. You can also get it by correlating the residuals from two regressions.
:::

::: {.qstep}
**Is it significant?** We test whether the partial correlation could be zero among all students. Test it like an ordinary correlation, but with one fewer degree of freedom for each control variable: df = n − 2 − (number of controls) = 532.



```{.r}
rp_fw <- cor(fs_left, hw_left); dfp <- nrow(pd) - 3
t_p <- rp_fw * sqrt(dfp / (1 - rp_fw^2)); p_p <- 2 * pt(-abs(t_p), dfp)
c(partial_r = rp_fw, t = t_p, df = dfp, p = p_p)
```



```{.output}
   partial_r            t           df            p 
  0.05582697   1.28966727 532.00000000   0.19772657 
```



In the code, it computes the t-test value from the partial correlation and its degrees of freedom (`dfp`), then `pt()` looks up the two-sided p-value from the t distribution. The last line prints all four numbers together. The plain correlation of 0.12 was significant (p-value = .007), but the partial correlation of 0.06 is **not** (p-value = 0.20).

- **The answer to our problem:** once you compare students with the same stigma, family support no longer clearly goes with willingness. Much of its link was traveling through stigma.

:::
::: {.qnext}
Here, controlling for a third variable changed the result. Next: what it means when controlling changes nothing.
:::
::::

<details class="check"><summary>A plain correlation is .30, but the partial correlation controlling for Z is .02. What does that suggest?</summary><div>That most of the relationship between X and Y is shared with Z: X and Y move together mainly because both are related to Z.</div></details>

## Page 3: Step 3 · Reading it: when controlling changes nothing

::: {.qwords}
**New words on this page**

- **Mediator:** A variable on the path between cause and outcome (X causes M, M causes Y).
- **Collider:** A variable caused by both things you're studying; controlling for it creates a fake link.
:::

:::: {.qpage}
::: {.qstep}
**A contrasting case.** Controlling for a third variable doesn't always change things. Now mental health **knowledge** and willingness: *r* = 0.43. Does that link also travel through stigma?



```{.r}
k_left <- resid(lm(mhl_post ~ stigma_post, data = pd))
cor(pd$mhl_post, pd$help_intent)   # plain
```



```{.output}
[1] 0.4324532
```



```{.r}
cor(k_left, hw_left)               # partial, controlling for stigma
```



```{.output}
[1] 0.4450099
```



The correlation barely moves (0.43 → 0.45).

- **Why:** knowledge and stigma are almost unrelated (r = −0.08), so there's no shared area B to remove. Knowledge goes with willingness in its own right.

:::

::: {.qnote}
The rule of thumb: controlling for Z only changes the correlation when Z is related to **both** X and Y. The stronger those two links, the bigger the change.
:::

::: {.qstep}
**Controlling for more than one variable.** List them all as `y =` in `partial.r()` (a "second-order" partial controls for two variables):



```{.r}
psych::partial.r(pd, x = c("family_support", "help_intent"), y = c("stigma_post", "mhl_post"))
```



```{.output}
partial correlations 
               family_support help_intent
family_support           1.00        0.06
help_intent              0.06        1.00
```



Be careful, though: each control costs one degree of freedom (a little less information for the test), and controlling for a variable that's actually caused by X (a mediator) or by both X and Y (a collider) can mislead you (Chapter 24).

:::
::: {.qnext}
Next: a close cousin, the semi-partial correlation, which removes the third variable from only **one** of the two.
:::
::::

<details class="check"><summary>Z is strongly related to X but unrelated to Y. Will controlling for Z change the correlation between X and Y much?</summary><div>Not much in the partial correlation; it changes most when Z relates to both X and Y.</div></details>

::: {.qtip}
**Tip:** Before controlling for a variable, sketch three circles (X, Y and Z) with arrows showing what you think causes what. If an arrow runs from X into Z, think twice about controlling for Z.
:::

## Page 4: Step 4 · Semi-partial (part) correlations

:::: {.qpage}
::: {.qstep}
**A close cousin.** The partial correlation removed stigma from **both** variables. A **semi-partial (part) correlation** removes stigma from family support **only**, then correlates that leftover with **all** of willingness:



```{.r}
cor(fs_left, pd$help_intent)
```



```{.output}
[1] 0.05019518
```



Think of it like asking what one ingredient adds to a soup that already has everything else in it. You judge the whole soup (all of willingness), but count only the flavor that ingredient brings on its own. *sr* = 0.05. Squared, it's the share of **all** the differences in willingness that family support explains **on its own**: 0.003, under 1%.

:::

::: {.qstep}
**Partial vs semi-partial:**

| | Removes Z from | Answers |
|---|---|---|
| Partial | both X and Y | "Among students alike on Z, do X and Y go together?" |
| Semi-partial | X only | "How much of **all** of Y does X explain uniquely?" |

This matters because the semi-partial is always the same size or smaller than the partial, and it's the one used in regression (Chapter 6).

:::

::: {.qstep}
**The link to regression.** Fit willingness from stigma, then add family support. The rise in R² equals the squared semi-partial correlation:



```{.r}
r2_1 <- summary(lm(help_intent ~ stigma_post, data = pd))$r.squared
r2_2 <- summary(lm(help_intent ~ stigma_post + family_support, data = pd))$r.squared
c(R2_change = r2_2 - r2_1, sr_squared = cor(fs_left, pd$help_intent)^2)
```



```{.output}
  R2_change  sr_squared 
0.002519556 0.002519556 
```



Both are 0.0025. Adding family support explains almost nothing beyond stigma. This helps because it shows that "unique contribution" in regression **is** a semi-partial correlation.

:::
::: {.qnext}
Last page: reporting partial and semi-partial correlations.
:::
::::

<details class="check"><summary>Which is used to describe a predictor's unique share of the outcome in regression: partial or semi-partial?</summary><div>The semi-partial (part) correlation: its square is the rise in R² when that predictor is added last.</div></details>

## Page 5: Step 5 · Writing it up

:::: {.qpage}
::: {.qstep}
Report the plain correlation, the partial correlation, what you controlled for, and the degrees of freedom:

> Family support was weakly correlated with willingness to seek help, *r*(533) = .12, *p* = .007. After controlling for stigma, the relationship was no longer significant, partial *r*(532) = .06, *p* = .20.
:::

::: {.qstep}

The sentence tells the reader the link existed, what you controlled for, and that it shrank. Be careful, though: a partial correlation still isn't proof of cause; it only removes the variables you measured and chose to control.

:::
::::

<details class="check"><summary>What extra detail does a partial correlation report need, compared with an ordinary correlation?</summary><div>Which variables were controlled for, and degrees of freedom reduced by one for each control variable.</div></details>

## Summary

- A **partial correlation** removes a control variable from **both** X and Y, then correlates what's left: "among people alike on Z, do X and Y go together?"
- Compute it from residuals, from the formula, or with `psych::partial.r()`. Test it with df = *n* − 2 − (number of controls).
- Controlling changes a correlation only when the control relates to **both** variables. Family support's link with willingness mostly traveled through stigma; knowledge's link didn't.
- A **semi-partial (part) correlation** removes the control from X only; its square is the rise in R² when X is added to a regression.
- Partial correlations remove only what you measured; they don't prove cause.

## Page 6: Your project: a real question, start to finish

::: {.qwords}
**New words on this page**

- **Transformation:** Applying the same math (like a log or square root) to every score to change the data's shape.
:::

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** Students with more family support say they're more willing to seek help. Is that because they feel less stigma?

**Why a partial correlation?** All three variables are **numbers**, and we want the link between two of them **after removing a third**. That's a partial correlation. Our hypotheses:

- **H₀:** once stigma is removed, family support and willingness aren't related (partial ρ = 0).
- **H₁:** they're still related.
- **α = .05.**

:::

::: {.qstep}
### Step 1 · Name your variables

- `family_support` (1 to 5) and `help_intent` (1 to 7): the two variables we're linking.
- `stigma_post` (1 to 5): the **control variable**, the one we remove.

:::

::: {.qstep}
### Step 2 · Look at the data before testing



```{.r}
pd7 <- na.omit(survey[, c("family_support", "help_intent", "stigma_post")])
nrow(pd7)
```



```{.output}
[1] 535
```



```{.r}
round(cor(pd7), 2)
```



```{.output}
               family_support help_intent stigma_post
family_support           1.00        0.12       -0.15
help_intent              0.12        1.00       -0.44
stigma_post             -0.15       -0.44        1.00
```



**What we see:** 535 students have all three. Family support and willingness are only weakly related (.12). But family support also goes with lower stigma (−.16), and stigma strongly goes with lower willingness (−.44). That's a hint that stigma might explain part of the family-support link.

*Check: straight lines and no wild points, for all three pairs?*



```{.r}
pairs(pd7)
```



![](figures/ch07-p07_b-1.png)



**Result:** no curves and no points far from the rest. **Passes.** Each student is one row, so independence **passes** too (schools: see Chapter 27).
:::

::: {.qstep}
### Step 3 · Run the test and read the results

First the ordinary correlation, then the partial one. To get the partial correlation, we take stigma out of each variable (keeping what regression can't explain, the residuals) and correlate what's left. The **ppcor** package's `pcor.test()` gives the same answer in one line.



```{.r}
cor.test(pd7$family_support, pd7$help_intent)                  # before
```



```{.output}

	Pearson's product-moment correlation

data:  pd7$family_support and pd7$help_intent
t = 2.7279, df = 533, p-value = 0.006584
alternative hypothesis: true correlation is not equal to 0
95 percent confidence interval:
 0.03289889 0.20012349
sample estimates:
      cor 
0.1173429 
```



```{.r}
r_fs <- resid(lm(family_support ~ stigma_post, data = pd7))    # family support, stigma removed
r_hi <- resid(lm(help_intent ~ stigma_post, data = pd7))       # willingness, stigma removed
cor.test(r_fs, r_hi)                                           # after: the partial correlation
```



```{.output}

	Pearson's product-moment correlation

data:  r_fs and r_hi
t = 1.2909, df = 533, p-value = 0.1973
alternative hypothesis: true correlation is not equal to 0
95 percent confidence interval:
 -0.02908194  0.13993599
sample estimates:
       cor 
0.05582697 
```



**What it says:** before removing stigma, r = .12, p = .007: a small but significant link. After removing stigma, the partial r = .06, p = .20: no longer significant. So we **don't reject H₀**: once stigma is accounted for, there's no clear link left.
:::

::: {.qstep}
### Step 4 · What next?

The link roughly halved and lost significance, so much of family support's connection with willingness seems to run **through** lower stigma. To see how much of willingness family support explains *on its own*, use a semi-partial correlation (Page 4). To control for several variables at once, or for a category, use multiple regression (Chapter 6).
:::

::: {.qstep}
### Step 5 · Answer the question in plain words

**Plain answer:** Mostly yes. Family support was linked to willingness, but once we took stigma out, the link shrank to nearly zero.

**Write-up (APA style):**

> Family support was weakly correlated with willingness to seek help, *r*(533) = .12, *p* = .007, but this association was not significant after controlling for stigma, partial *r* = .06, *p* = .20.
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

- *All three variables are numeric:* A category as the control variable? Use regression with it as a predictor (Chapter 6).
- *Each pair has a straight-line relationship:* A curve breaks the method; describe it or transform the variable.
- *No extreme outliers:* Check for typos; report results with and without the outlier.
- *Same students for all three:* A big drop in students is worth reporting (Chapter 28 covers missing data).

:::
::::

::: {.qwrong}
**What could go wrong?** **Controlling for the wrong thing.** If the third variable is a result of X (or of both X and Y), "removing" it can hide a real link or invent a fake one. Think about what causes what before you control.
:::

::: {.qnext}
**Next chapter:** Chapter 8 shows how to learn the language of chance: probability.

[Go to Chapter 8 →](08-probability.html)
:::
