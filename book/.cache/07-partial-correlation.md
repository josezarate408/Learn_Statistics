

Students who **know more** about mental health at the end of the year are more willing to seek help (r = 0.43). It's tempting to credit the CRMHL lessons: learn more, feel readier to ask for help. But there's a catch. Students who knew more at the **start** of the year also know more at the end, and they were already more willing to seek help. How much of the link between knowledge and willingness is just "students who always knew more"?

**Partial correlation** answers questions like this: what's the correlation between two variables **after removing** the influence of a third?

::: {.qnote}
**The whole chapter in one breath:** a **partial correlation** is the Pearson correlation between X and Y after a third variable (Z) has been removed from **both** of them, using regression. Written r~12.3~. A **part** (semi-partial) correlation removes Z from **only one** of them. Both are tools for asking "is there still a link once we account for something else?"
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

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
2. **Look at the data before fitting anything:** all three variables are numeric; each pair has a straight-line relationship; no extreme outliers; same students for all three. *(Page 8)*
3. **Run the test** in R, then **read the results**. *(Pages 1, 2, 3)*
4. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Pages 4, 5)*
5. **Write it up.** *(Page 6)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

## Page 1: Idea · The problem: a third variable in the triangle

::: {.qwords}
**New words on this page**

- **Zero-order correlation:** An ordinary correlation, with no variables removed (controlled for).
- **Order of a partial correlation:** How many variables are removed: first-order removes one, second-order removes two.
:::

:::: {.qpage}
::: {.qstep}
Here are the three variables and their correlations (Figure 7.1):



![Correlations among end-of-year knowledge, willingness to seek help and start-of-year knowledge.](figures/ch07-c7_tri-1.png)



End-of-year knowledge and willingness correlate 0.43. But start-of-year knowledge correlates strongly with end-of-year knowledge (0.77) and moderately with willingness (0.33). So part of the 0.43 may come from a **pathway through** start-of-year knowledge: students who knew a lot already were more willing **and** knew a lot at the end. We want to remove that pathway, to "partial out" start-of-year knowledge.
:::

::: {.qstep}
**The names.** Number the variables: 1 = end-of-year knowledge, 2 = willingness, 3 = start-of-year knowledge.

- **r~12.3~** (read "r one-two point three") is the **first-order partial correlation**: the correlation between 1 and 2 with variable 3 removed. The numbers before the dot are the two variables being correlated; the number after the dot is the one removed. "First-order" means one variable is removed.
- Remove two variables (3 and 4) and it's a **second-order partial**, r~12.34~. Removing more than one is called **higher-order partialling**.
- A plain Pearson correlation, with nothing removed, is a **zero-order** correlation.

Partial correlation needs the same things as Pearson's r: all variables are **numbers**, and the relationships are **straight lines**.
:::

::: {.qstep}
**The answer, in R.** `psych::partial.r()` takes the data, the two variables to correlate, and the one(s) to remove:



```{.r}
pr <- psych::partial.r(kd, c("mhl_post", "help_intent"), "mhl_pre")   # correlate the first two, removing the third
pr   # print it
```



```{.output}
partial correlations 
            mhl_post help_intent
mhl_post         1.0         0.3
help_intent      0.3         1.0
```



Removing start-of-year knowledge lowers the correlation from 0.43 to **0.30**. A clear drop, but a real link remains: among students who **started** the year with the same knowledge, those who learned more were still more willing to seek help.

Is 0.30 statistically significant? We test it like an ordinary correlation, with one change to the **degrees of freedom** (df). For an ordinary correlation, df is the number of students minus 2. For a partial correlation, subtract one more for each variable removed, so here df = n − 3:



```{.r}
n <- nrow(kd)   # number of students
t_val <- p123 * sqrt((n - 3) / (1 - p123^2))   # the t-test value for a correlation
round(c(t = t_val, df = n - 3), 2)   # show the t-test value and degrees of freedom
```



```{.output}
     t     df 
  7.26 532.00 
```



```{.r}
2 * pt(-abs(t_val), df = n - 3)               # the p-value
```



```{.output}
[1] 1.338503e-12
```



The t-test value is 7.26 with 532 degrees of freedom, and the p-value is far below .001 (R writes very small numbers like `1.2e-12`, meaning 0.0000000000012). The partial correlation is very unlikely to be zero in the population.
:::

::: {.qnote}
**Analogy:** comparing runners' finish times is unfair if some had a head start. A partial correlation is like measuring everyone from the same starting line.
:::
::::

<details class="check"><summary>What does r₁₃.₂ mean in words?</summary><div>The correlation between variables 1 and 3 after removing the influence of variable 2 from both.</div></details>

## Page 2: Step 3 · How partialling works: regression residuals

:::: {.qpage}
::: {.qstep}
How does R "remove" a variable? With the regression residuals from Chapter 7. Six steps:

1. Fit a regression predicting **end-of-year knowledge** from start-of-year knowledge: `lm(mhl_post ~ mhl_pre)`.
2. Use it to get each student's **predicted** end-of-year knowledge (Y′).
3. Subtract: actual − predicted = the **residual**. It's the part of end-of-year knowledge that start-of-year knowledge **couldn't** predict, so it's completely **uncorrelated** with start-of-year knowledge.
4. Fit a second regression, predicting **willingness** from start-of-year knowledge.
5. Get willingness residuals the same way: the part of willingness unrelated to start-of-year knowledge.
6. Correlate the two sets of residuals. That correlation **is** the partial correlation.



```{.r}
fit_k <- lm(mhl_post ~ mhl_pre, data = kd)       # step 1
fit_w <- lm(help_intent ~ mhl_pre, data = kd)    # step 4
coef(fit_k); coef(fit_w)   # the two regression equations
```



```{.output}
(Intercept)     mhl_pre 
  1.7765600   0.9598283 
```



```{.output}
(Intercept)     mhl_pre 
  3.3516260   0.1440886 
```



```{.r}
res_k <- resid(fit_k)                            # steps 2–3: knowledge minus its prediction
res_w <- resid(fit_w)                            # step 5
cor(res_k, res_w)                                # step 6: the partial correlation
```



```{.output}
[1] 0.3004146
```


:::

::: {.qstep}
Here are the first 10 students, with their residuals:



|Student | Know (start)| Know (end)| Willing| Resid know| Resid willing|
|:-------|------------:|----------:|-------:|----------:|-------------:|
|ID001   |            8|          7|       4|      −2.46|         −0.50|
|ID002   |           11|          9|       5|      −3.33|          0.06|
|ID004   |           15|         13|       4|      −3.17|         −1.51|
|ID005   |           11|         10|       5|      −2.33|          0.06|
|ID007   |           15|         13|       4|      −3.17|         −1.51|
|ID008   |           12|         11|       6|      −2.29|          0.92|
|ID009   |           11|         12|       4|      −0.33|         −0.94|
|ID011   |            7|          8|       5|      −0.50|          0.64|
|ID012   |           10|         10|       5|      −1.37|          0.21|
|ID013   |            7|          3|       1|      −5.50|         −3.36|



Residuals can be negative (the student scored below what start-of-year knowledge predicted) or positive (above). The signs don't matter for correlating them.
:::

::: {.qstep}
Now put all five columns in one correlation matrix:



```{.r}
round(cor(data.frame(start = kd$mhl_pre, know = kd$mhl_post, willing = kd$help_intent, res_k, res_w)), 3)   # correlations among the 3 originals and the 2 residual columns
```



```{.output}
        start  know willing res_k res_w
start   1.000 0.773   0.326 0.000 0.000
know    0.773 1.000   0.432 0.634 0.191
willing 0.326 0.432   1.000 0.284 0.945
res_k   0.000 0.634   0.284 1.000 0.300
res_w   0.000 0.191   0.945 0.300 1.000
```



Three things to see:

- The first three rows and columns repeat the original correlations.
- Both residual columns correlate exactly **0** with `start`: start-of-year knowledge has been completely removed.
- The residuals correlate **0.30** with each other: exactly the partial correlation.

:::

::: {.qnote}
**Analogy:** it's like taking a group photo, digitally erasing one person from it, and then seeing whether the two people left are still standing close together.
:::
::::

<details class="check"><summary>Why do the residuals from step 3 correlate zero with the variable that was removed?</summary><div>Because residuals are exactly the part the regression couldn't predict from that variable; everything linked to it went into the prediction.</div></details>

## Page 3: Step 4 · When does partialling change a correlation?

:::: {.qpage}
::: {.qstep}
Partialling out start-of-year knowledge cut the correlation from 0.43 to 0.30, because start-of-year knowledge was linked to **both** variables. The more strongly the removed variable correlates with the predictor and the criterion, the bigger the drop. For a first-order partial, the formula makes this visible:
:::

::: {.qformula}
$$r_{12.3} = \frac{r_{12} - r_{13}\,r_{23}}{\sqrt{(1 - r_{13}^2)(1 - r_{23}^2)}}$$

| Symbol | Means | Here |
|---|---|---|
| $r_{12}$ | correlation of 1 and 2 (end knowledge, willingness) | 0.432 |
| $r_{13}$ | correlation of 1 and 3 (end knowledge, start knowledge) | 0.773 |
| $r_{23}$ | correlation of 2 and 3 (willingness, start knowledge) | 0.326 |
| $r_{12.3}$ | the partial correlation | 0.300 |

**In plain English:** start with the original correlation, subtract the part that travels through variable 3 (r~13~ × r~23~), then divide by the bottom of the fraction to put the answer back on the usual −1 to +1 scale.

**Does R calculate this for you?** Yes: `psych::partial.r()`, or the residual method on the last page.
:::

::: {.qstep}
By hand: (0.432 − 0.773 × 0.326) ÷ √((1 − 0.773²)(1 − 0.326²)) = 0.180 ÷ 0.600 = **0.30**, the same as R.

**What if** start-of-year knowledge had been less tied to end-of-year knowledge? With r~13~ = .40 instead of 0.77, the partial would be 0.35: almost no drop. And with r~13~ = .90, it would fall to 0.34. The removed variable matters most when it overlaps heavily with the others.
:::

::: {.qstep}
**It works in any direction.** We could ask the reverse question: is **start-of-year** knowledge linked to willingness once **end-of-year** knowledge is removed? r~23.1~ = −0.01. Almost nothing: what students knew at the start only matters for willingness through what they know at the end. Which variable to remove is a **logical** choice, based on your question, not a statistical one.
:::

::: {.qnote}
**Analogy:** partialling only changes a correlation when the removed variable is a bridge between the other two. If it's connected to only one side, removing it doesn't cut any path between them.
:::
::::

<details class="check"><summary>A third variable correlates 0 with X and .60 with Y. Will partialling it out change the X–Y correlation much?</summary><div>Not much: it has to be linked to both X and Y to provide a pathway between them. (r₁₃ × r₂₃ = 0 here, so the top of the formula doesn't change.)</div></details>

## Page 4: Step 3 · Higher-order partials: removing two variables

:::: {.qpage}
::: {.qstep}
We can remove more than one variable with the same logic. Suppose we also want to remove **stigma** (variable 4), on the idea that stigma might be another pathway. Now there are six correlations to think about (Figure 7.2):



![Correlations among four variables: end-of-year knowledge (1), willingness (2), start-of-year knowledge (3) and stigma (4).](figures/ch07-c7_four-1.png)



The steps are the same, except each regression now uses **both** removed variables: predict end-of-year knowledge from start-of-year knowledge **and** stigma, predict willingness from both, and correlate the two sets of residuals. That's r~12.34~:



```{.r}
psych::partial.r(kd, c("mhl_post", "help_intent"), c("mhl_pre", "stigma_post"))   # now remove two variables
```



```{.output}
partial correlations 
            mhl_post help_intent
mhl_post        1.00        0.28
help_intent     0.28        1.00
```


:::

::: {.qstep}
The correlation barely moves: from 0.30 (removing start-of-year knowledge) to 0.28 (removing both). Stigma is strongly linked to willingness (−0.44), but hardly at all to knowledge (−0.08), so it isn't a pathway **between** them.

You can partial out as many variables as you like, but more than three is rare. After two or three, there's usually nothing left to remove: the variables tend to overlap, so the first few already took out what they share. It's the same reason regression equations rarely have more than a few useful predictors.
:::

::: {.qnote}
**Analogy:** removing more and more variables is like wringing out a towel. The first squeeze gets most of the water out; later squeezes get very little.
:::
::::

<details class="check"><summary>What is r₁₂.₃₄?</summary><div>A second-order partial correlation: variables 1 and 2, with variables 3 and 4 both removed.</div></details>

::: {.qtip}
**Tip:** Before controlling for a variable, sketch three circles (X, Y and Z) with arrows showing what you think causes what. If an arrow runs from X into Z, think twice about controlling for Z.
:::

## Page 5: Step 4 · Part (semi-partial) correlations

::: {.qwords}
**New words on this page**

- **Semi-partial correlation:** The correlation after removing a third variable from only one of the two variables.
:::

:::: {.qpage}
::: {.qstep}
So far we removed the third variable from **both** the predictor and the criterion. Sometimes it makes sense to remove it from **only one**. That's a **part correlation**, also called a **semi-partial correlation**.

**Example.** Does **start-of-year** knowledge have any link with willingness of its own, apart from what it shares with end-of-year knowledge? So we remove end-of-year knowledge from start-of-year knowledge, but **not** from willingness. Why not? Willingness is the real outcome we care about. A version of willingness with knowledge taken out isn't something any real student has.

Number them: 1 = willingness, 2 = start-of-year knowledge, 3 = end-of-year knowledge. The part correlation is written r~1(2.3)~: the correlation of willingness with **residualized** start-of-year knowledge.



```{.r}
res_start <- resid(lm(mhl_pre ~ mhl_post, data = kd))   # start knowledge, minus end knowledge
cor(kd$help_intent, res_start)                          # part correlation
```



```{.output}
[1] -0.01252025
```



```{.r}
psych::partial.r(kd, c("help_intent", "mhl_pre"), "mhl_post")   # partial, for comparison
```



```{.output}
partial correlations 
            help_intent mhl_pre
help_intent        1.00   -0.01
mhl_pre           -0.01    1.00
```



Both are essentially **zero** (−0.01 and −0.01). Start-of-year knowledge has no unique link with willingness. That matches Chapter 7, where it wasn't significant once end-of-year knowledge was in the regression.
:::

::: {.qstep}
**Two things to notice.**

1. **The part correlation is never bigger than the partial** (ignoring the sign). In the partial, the removed variable is cleaned out of **both** variables. In the part correlation, it's cleaned out of only one, so the other still contains extra differences that have nothing to do with the link we're measuring. Those extra differences act like background noise and weaken the correlation.
2. **They're nearly equal here** because start-of-year knowledge had almost nothing of its own to offer. When a predictor does have a strong link of its own, the gap between part and partial gets bigger.

**Shared variance** is another way to picture this. Imagine Z causes 30% of the differences in X and 20% of the differences in Y, and X and Y have nothing else in common. Then X and Y will still correlate √(.30 × .20) = √.06 = .25, purely because of Z. Partialling Z out of both would bring that correlation down to 0.
:::

::: {.qnote}
**Link to regression:** the **squared** part correlation is exactly how much R² goes up when that predictor is added to a regression that already contains the others.
:::
::::

<details class="check"><summary>What's the difference between a partial and a part correlation?</summary><div>A partial removes the third variable from both X and Y; a part (semi-partial) removes it from only one of them.</div></details>

## Page 6: Step 5 · An important caution, and writing it up

:::: {.qpage}
::: {.qstep}
**Partial correlation is more limited than multiple regression.** It works best when you care about **one** predictor and the outcome, and the variables you remove are just getting in the way. But what if the removed variables might **also** matter for the outcome? Partialling them out throws away what they could tell you. Then it's better to run a multiple regression (Chapter 7), which shows how much each variable matters.

For our question, a regression with all three variables tells the fuller story:



```{.r}
summary(lm(help_intent ~ mhl_post + mhl_pre + stigma_post, data = kd))$coefficients   # a regression with all three predictors
```



```{.output}
               Estimate Std. Error     t value
(Intercept)  5.08870696 0.23712546  21.4599768
mhl_post     0.13337077 0.01970840   6.7672032
mhl_pre      0.01489024 0.02439631   0.6103477
stigma_post -0.74053393 0.06368757 -11.6276047
                Pr(>|t|)
(Intercept) 4.989960e-74
mhl_post    3.480879e-11
mhl_pre     5.418926e-01
stigma_post 5.342168e-28
```



End-of-year knowledge and stigma both predict willingness; start-of-year knowledge adds nothing once end-of-year knowledge is in. If we dropped the weakest variable first and refit (called **backward selection**), start-of-year knowledge would go and the other two would stay. In R, the `step()` function does something similar automatically.
:::

::: {.qstep}
**Writing it up.** Give the plain correlation, what you removed, and the partial correlation:

> End-of-year mental health knowledge was positively correlated with willingness to seek help, *r*(533) = .43, *p* < .001. Because start-of-year knowledge was correlated with both variables, its influence was removed using partial correlation. With start-of-year knowledge controlled, the correlation between end-of-year knowledge and willingness dropped to *r*(532) = .30, *p* < .001.

(APA style drops the leading zero for correlations, since they can't go above 1.)
:::

::: {.qnote}
**Analogy:** a partial correlation is a zoom lens on one relationship. Multiple regression is the wide-angle shot that shows what every variable is doing.
:::
::::

## Page 7: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. r₁₂.₃ is the symbol for a \_\_\_\_\_.</summary><div>first-order partial correlation</div></details>

<details class="check"><summary>b. A zero-order partial is \_\_\_\_\_.</summary><div>a plain Pearson correlation (nothing removed)</div></details>

<details class="check"><summary>c. r₁₂.₃₄ is a \_\_\_\_\_.</summary><div>second-order partial correlation</div></details>

<details class="check"><summary>d. In our example, partialling out start-of-year knowledge \_\_\_\_\_ the knowledge–willingness correlation.</summary><div>reduced it (from .43 to .30)</div></details>

<details class="check"><summary>e. Conceptually, regression partials out a variable from two others by \_\_\_\_\_.</summary><div>predicting each from it and keeping the residuals, then correlating the residuals</div></details>

<details class="check"><summary>f. Once a variable has been partialled out, the residuals correlate \_\_\_\_\_ with it.</summary><div>zero</div></details>

<details class="check"><summary>g. A part (semi-partial) correlation removes a third variable from \_\_\_\_\_.</summary><div>only one of the two variables</div></details>

<details class="check"><summary>h. If 30% of X's variation is due to Z and 40% of Y's is due to Z, and they share nothing else, X and Y will correlate \_\_\_\_\_.</summary><div>√(.30 × .40) = √.12 ≈ .35</div></details>

<details class="check"><summary>i. A part correlation is always \_\_\_\_\_ than a partial correlation, because \_\_\_\_\_.</summary><div>smaller (or equal); the criterion still contains variation related to the removed variable, which acts like noise</div></details>

<details class="check"><summary>j. Partial correlation is most useful for removing the influence of \_\_\_\_\_ variables.</summary><div>nuisance variables of no real interest in themselves</div></details>

**2. Compute it by hand.** A researcher finds that empathy and support for a school mental health program correlate +.25. Age correlates +.43 with empathy and +.52 with support for the program. (a) What do you expect to happen to the .25 if age is partialled out? (b) Use the formula to check.

<details class="check"><summary>Answer</summary><div>(a) It should drop a lot, because age is linked to both variables and provides a pathway between them. (b) r₁₂.₃ = (.25 − .43 × .52) ÷ √((1 − .43²)(1 − .52²)) = (.25 − .2236) ÷ √(.8151 × .7296) = .0264 ÷ .7712 ≈ **.03**. Almost the entire correlation came through age.</div></details>

**3. Your turn in R.** Stigma at the end of the year correlates −0.44 with willingness. Students' stigma at the **start** of the year (`stigma_pre`) is related to both. What is the correlation between end-of-year stigma and willingness once start-of-year stigma is removed?

<details class="check"><summary>Answer</summary><div>



`survey |> select(stigma_post, help_intent, stigma_pre) |> drop_na() |> psych::partial.r(c("stigma_post", "help_intent"), "stigma_pre")` gives **−0.40**, barely weaker than the original −0.44. End-of-year stigma is linked to willingness well beyond what students' earlier stigma explains.

</div></details>

## Summary

- A **partial correlation** (r~12.3~) is the Pearson correlation between two variables after a third has been removed from **both**. Removing one variable is **first-order**, two is **second-order** (r~12.34~), and a plain r is **zero-order**.
- It works through regression: predict each variable from the one being removed, keep the **residuals**, and correlate them. In R: `psych::partial.r()`.
- Partialling changes a correlation only when the removed variable is linked to **both** others. Knowledge's link with willingness dropped from .43 to .30 once start-of-year knowledge was removed.
- A **part (semi-partial) correlation** removes the third variable from only one side. It's always smaller than or equal to the partial, and its square is the rise in R² when that predictor joins a regression.
- If the removed variables might matter in their own right, use **multiple regression** instead. And partial correlations remove only what you measured; they never prove cause.

## Page 8: Your project: a real question, start to finish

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
pd7 <- survey |> select(family_support, help_intent, stigma_post) |> drop_na()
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
GGally::ggpairs(pd7)
```



![](figures/ch07-p07_b-1.png)



**Result:** no curves and no points far from the rest. **Passes.** Each student is one row, so independence **passes** too (schools: see Chapter 28).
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

The link roughly halved and lost significance, so much of family support's connection with willingness seems to run **through** lower stigma. To see how much of willingness family support explains *on its own*, use a semi-partial correlation (Page 4). To control for several variables at once, or for a category, use multiple regression (Chapter 7).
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

- *All three variables are numeric:* A category as the control variable? Use regression with it as a predictor (Chapter 7).
- *Each pair has a straight-line relationship:* A curve breaks the method; describe it or transform the variable.
- *No extreme outliers:* Check for typos; report results with and without the outlier.
- *Same students for all three:* A big drop in students is worth reporting (Chapter 29 covers missing data).

:::
::::

::: {.qwrong}
**What could go wrong?** **Controlling for the wrong thing.** If the third variable is a result of X (or of both X and Y), "removing" it can hide a real link or invent a fake one. Think about what causes what before you control.
:::

::: {.qnext}
**Next chapter:** Chapter 9 shows how to learn the language of chance: probability.

[Go to Chapter 9 →](08-probability.html)
:::
