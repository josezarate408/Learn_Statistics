
Some outcomes aren't scores; they're **yes or no**. Did the student go to the counselor? Did they pass the class? For a yes/no outcome we use **logistic regression**. This chapter explains it in eight illustrated pages. Read the numbered steps in order, like a comic.

::: {.qnote}
**The whole chapter in one breath:** logistic regression tells you **how likely a "yes" is**. From R's output you need two things: the **odds ratio** (above 1 = more likely, below 1 = less likely) and the **predicted chance** (a percentage you can tell people).
:::

::: {.qprev}
Chapter 23 combined questionnaire items into measures. Now the outcome is yes or no: did the student seek help?
:::

::: {.qnote}
**Quick refresher before we start.** This chapter combines three ideas from earlier in the book:

1. **A regression line (Chapter 7).** A line has a starting point (the **intercept**) and a **slope**, the "step size": how much the outcome changes for each one-point step in the predictor.
2. **Probability (Chapter 9).** A chance runs from 0 (never) to 1 (always), or 0% to 100%.
3. **Yes/no outcomes (Chapter 14).** There we compared the share of "yes" answers between groups with chi-square. Logistic regression does the same job, but can also use number predictors and hold other things constant.

Think of logistic regression as Chapter 7's line, bent so it can predict a chance that always stays between 0% and 100%.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| *t* (t value) | the number a t-test produces: the difference divided by its noise (standard error). The farther from 0 (in either direction), the stronger the evidence. |
| χ² (chi-square) | the number a chi-square test produces for counts: how far the counts you saw are from the counts you'd expect. |
| *z* (z-score) | how many standard deviations (or standard errors) a value is from the mean or benchmark. |
| df (degrees of freedom) | roughly, how much independent information a test has; set by the sample size and the number of groups. You report it in APA. |
| p-value (*p*) | how often luck alone would give a result at least this big if nothing were going on. Small (below .05) = luck is a poor explanation. |
| SE (standard error) | how much an estimate would wobble from sample to sample: the 'noise' in signal ÷ noise. |
| CI (confidence interval) | a range of believable values for the true effect, usually 95%. |
| OR (odds ratio) | what the odds get multiplied by: above 1 = more likely, below 1 = less likely. |
:::









::: {.qproblem}
**Does the CRMHL program raise the chance that a student actually seeks help, even after accounting for their stigma and family support?** The outcome is yes or no.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** Taking students' starting stigma and family support into account, are CRMHL students more likely to **actually** seek help?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `stigma_pre`: stigma about mental health, before the program. *Coded:* 1 to 5 (higher = more stigma)
- `family_support`: how supported the student feels at home. *Coded:* 1 to 5 (higher = more support)
- `sought_help`: whether the student actually went for help. *Coded:* 0 = no, 1 = yes

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition | stigma_pre| family_support| sought_help|
|:----------|:---------|----------:|--------------:|-----------:|
|ID001      |control   |       3.00|            4.3|           0|
|ID002      |control   |       4.25|            2.4|           1|
|ID003      |control   |       2.25|            4.3|          NA|
|ID004      |control   |       2.25|            2.9|           0|
|ID061      |CRMHL     |       2.50|            4.8|           0|
|ID062      |CRMHL     |       2.25|            4.2|           0|
|ID063      |CRMHL     |       1.75|            3.9|           0|
|ID064      |CRMHL     |       2.50|            4.3|           1|


:::

::: {.qroad}
**The steps in this chapter.** Here's the order you'll work in for logistic regression:

1. **Name your variables:** `sought_help` (yes/no outcome); `condition` (category predictor); `stigma_pre` (numeric predictor); `family_support` (numeric predictor). *(Page 1)*
2. **Look at the data before fitting anything:** the outcome is coded 0/1; enough events; each student counted once (independence). *(Page 10)*
3. **Fit the model** in R. You need it first, because the next checks are run on the fitted model. *(Pages 5, 9)*
4. **Check the fitted model:** each numeric predictor relates to the log-odds in a straight line; predictors not too similar; no hugely influential students, and no perfect separation. *(Pages 10, 11)*
5. **Read the results:** only once the checks pass (or you've switched to the fix they point to). *(Pages 4, 6, 7, 8)*
6. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Pages 12, 14)*
7. **Write it up.** *(Page 13)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

::: {.qwords}
**New words on this page**

- **Log odds:** The natural log of the odds: the scale on which logistic regression draws a straight line.
:::

## Page 1: Idea · Why a straight line fails

:::: {.qpage}
::: {.qstep}
Our outcome is **yes or no**, coded <span class="k-yes">1 = yes</span> and <span class="k-no">0 = no</span>. Here's made-up data: hours of tutoring and whether each student passed. Every dot sits at 0 or 1.
:::

::: {.qwhy}
**Why logistic regression here?**

- ✔ The outcome is **yes or no** (sought help).
- ✔ We want to predict it from **several predictors**, including numbers (stigma).

**Why not ordinary regression?** It could predict impossible chances below 0% or above 100%. **Why not chi-square?** Chi-square can't handle a number predictor or hold other predictors constant.
:::

::: {.qstep}
A <span class="k-no">straight line</span> (grey) keeps going forever. The problem is that it predicts impossible chances: **below 0%** for students with little tutoring and **above 100%** for students with a lot.

- **The fix:** the <span class="k-yes">S-curve</span> (orange) bends so it always stays between 0% and 100%.



![A straight line predicts impossible chances below 0 and above 1; logistic regression's S-curve doesn't.](figures/ch23-o16_p1-1.png)



:::

::: {.qstep}
So logistic regression fits an **S-curve** to the chance of "yes." To build that curve, it works with **odds**, which is the next page.
:::



::: {.qback}
A yes/no outcome needs a curve that stays between 0% and 100%.
:::

::: {.qnext}
A straight line fails, so we need odds. Next: what odds are.
:::
::::

<details class="check"><summary>A straight line predicts a 130% chance of passing for 10 hours of tutoring. What's wrong, and what does logistic regression do instead?</summary><div>A chance can't be above 100%. Logistic regression bends the line into an S-curve that always stays between 0% and 100%.</div></details>

## Page 2: Idea · Chance and odds

:::: {.qpage}
::: {.qstep}
Picture 4 students in a control school. <span class="k-yes">1 sought help</span>; <span class="k-no">3 didn't</span>.

<svg class="qfig" viewBox="0 0 360 140" role="img" aria-label="Four students: one orange (sought help), three grey (did not)">
<g font-family="Comic Neue, Comic Relief, sans-serif" font-size="15" text-anchor="middle">
<g fill="#e07b00"><circle cx="60" cy="30" r="12"/><path d="M40 78 Q40 48 60 48 Q80 48 80 78 Z"/></g>
<g fill="#9aa5b1"><circle cx="140" cy="30" r="12"/><path d="M120 78 Q120 48 140 48 Q160 48 160 78 Z"/><circle cx="210" cy="30" r="12"/><path d="M190 78 Q190 48 210 48 Q230 48 230 78 Z"/><circle cx="280" cy="30" r="12"/><path d="M260 78 Q260 48 280 48 Q300 48 300 78 Z"/></g>
<text x="60" y="100" fill="#e07b00" font-weight="700">yes</text><text x="140" y="100" fill="#7a8794">no</text><text x="210" y="100" fill="#7a8794">no</text><text x="280" y="100" fill="#7a8794">no</text>
<path d="M30 108 Q180 122 320 108" fill="none" stroke="#1f9d55" stroke-width="2.5" stroke-dasharray="4 4"/>
<text x="180" y="136" fill="#1f9d55" font-weight="700">everyone = 4</text>
</g></svg>
:::

::: {.qstep}
Two ways to describe the same group:

- The <span class="k-chance">chance</span> (probability) compares the yeses with **everyone**: 1 out of 4 = **25%**.
- The <span class="k-odds">odds</span> compare the yeses with the **nos**: 1 yes for every 3 no = 1 ÷ 3 = **0.33**.

:::

::: {.qformula}
$$\text{odds} = \frac{p}{1 - p}$$

$$p = \frac{\text{odds}}{1 + \text{odds}}$$

| Symbol | Means | Here |
|---|---|---|
| $p$ | the chance (probability) of "yes" | 1 ÷ 4 = 0.25 |
| $1 - p$ | the chance of "no" | 0.75 |
| odds | yeses per no | 0.25 ÷ 0.75 = 0.33 |

**Does R calculate this for you?** It's one line of arithmetic, `p / (1 - p)`. `glm(..., family = binomial)` works with odds for you.
:::

::: {.qstep}
Think of a team's **win–loss record**. "Won 25% of games" is the chance. "1 win for every 3 losses" is the odds. Same team, two ways to say it.

| Chance | Odds | In words |
|---|---|---|
| 25% | 0.33 | 1 yes for every 3 no |
| 50% | 1 | 1 yes for every 1 no (even) |
| 75% | 3 | 3 yes for every 1 no |

Odds of 1 = even; above 1 = more yeses than nos; below 1 = more nos.

:::

::: {.qnote}
**Reminder:** odds = chance ÷ (1 − chance). Back again: chance = odds ÷ (1 + odds). **Odds of 1 = even; above 1 = more yeses; below 1 = more nos.**
:::



::: {.qback}
Control students: about 1 yes for every 3 no (odds 0.33).
:::

::: {.qnext}
Chance and odds are two views. Next: why R adds a third, log odds.
:::
::::

<details class="check"><summary>In one school 20% of students sought help. What are the odds, in words and as a number?</summary><div>0.20 ÷ 0.80 = 0.25: 1 yes for every 4 no.</div></details>

## Page 3: Idea · Three ways to say the same thing

:::: {.qpage}
::: {.qstep}
Take Jay: a control student with stigma 3. The model gives him a 24% <span class="k-chance">chance</span> of seeking help, which is <span class="k-odds">odds</span> of 0.31. R takes one more step: the <span class="k-log">log of the odds</span>, ln(0.31) = **−1.16**. Three scales, one student:

<svg class="qfig" viewBox="0 0 360 250" role="img" aria-label="Three number lines showing Jay's chance, odds and log odds">
<g font-family="Comic Neue, Comic Relief, sans-serif" font-size="14">
<text x="8" y="44" fill="#1f9d55" font-weight="700">Chance</text>
<line x1="80" y1="40" x2="340" y2="40" stroke="#1f9d55" stroke-width="3"/>
<text x="80" y="62" text-anchor="middle" fill="#646464">0%</text><text x="340" y="62" text-anchor="middle" fill="#646464">100%</text>
<circle cx="142" cy="40" r="7" fill="#1f9d55"/><text x="142" y="26" text-anchor="middle" fill="#1f9d55" font-weight="700">24%</text>
<text x="8" y="129" fill="#2f86b8" font-weight="700">Odds</text>
<line x1="80" y1="125" x2="340" y2="125" stroke="#2f86b8" stroke-width="3"/><path d="M340 119 L352 125 L340 131 Z" fill="#2f86b8"/>
<text x="80" y="147" text-anchor="middle" fill="#646464">0</text><text x="167" y="147" text-anchor="middle" fill="#646464">1 (even)</text><text x="330" y="147" text-anchor="middle" fill="#646464">… ∞</text>
<line x1="167" y1="119" x2="167" y2="131" stroke="#646464" stroke-width="2"/>
<circle cx="107" cy="125" r="7" fill="#2f86b8"/><text x="122" y="111" text-anchor="middle" fill="#2f86b8" font-weight="700">0.31</text>
<text x="8" y="214" fill="#8a4fd3" font-weight="700">Log odds</text>
<path d="M92 204 L80 210 L92 216 Z" fill="#8a4fd3"/><line x1="86" y1="210" x2="340" y2="210" stroke="#8a4fd3" stroke-width="3"/><path d="M340 204 L352 210 L340 216 Z" fill="#8a4fd3"/>
<text x="95" y="232" text-anchor="middle" fill="#646464">−∞ …</text><text x="215" y="232" text-anchor="middle" fill="#646464">0 (even)</text><text x="330" y="232" text-anchor="middle" fill="#646464">… +∞</text>
<line x1="215" y1="204" x2="215" y2="216" stroke="#646464" stroke-width="2"/>
<circle cx="165" cy="210" r="7" fill="#8a4fd3"/><text x="180" y="196" text-anchor="middle" fill="#8a4fd3" font-weight="700">−1.16</text>
<path d="M138 50 Q115 75 103 112" fill="none" stroke="#323232" stroke-width="1.8" stroke-dasharray="3 4"/>
<path d="M112 135 Q125 175 150 200" fill="none" stroke="#323232" stroke-width="1.8" stroke-dasharray="3 4"/>
</g></svg>
:::

::: {.qstep}
**Moving between the three scales takes one step each way:**

| To go from… | Do this | Jay |
|---|---|---|
| <span class="k-chance">chance</span> → <span class="k-odds">odds</span> | chance ÷ (1 − chance) | 0.24 ÷ 0.76 = 0.31 |
| <span class="k-odds">odds</span> → <span class="k-log">log odds</span> | take the log: `log()` | ln(0.31) = −1.16 |
| <span class="k-log">log odds</span> → <span class="k-odds">odds</span> | raise e to it: `exp()` | e^−1.16^ = 0.31 |
| <span class="k-odds">odds</span> → <span class="k-chance">chance</span> | odds ÷ (1 + odds) | 0.31 ÷ 1.31 = 24% |

Think of it like **converting money**: dollars to euros to yen, and back again. The amount never changes; only the units do.
:::

::: {.qstep}
**Why does R bother with log odds?** Look at the ranges.

- <span class="k-chance">Chance</span> is stuck between 0% and 100%, and <span class="k-odds">odds</span> can't go below 0.
- <span class="k-log">Log odds</span> can be **any number**, positive or negative. **Why it helps:** on that scale a **straight line** works, just like ordinary regression (Chapter 7). R fits the straight line there, then bends it back into the S-curve for chances.

:::

::: {.qstep}
That's why R's `Estimate` column is in log odds. You only need two things from it:

- its **sign**: plus = more likely, minus = less likely;
- `exp()`, to turn it into an odds ratio (next page).

:::

::: {.qnote}
**Picture the earthquake (Richter) scale:** going from 5 to 6 **adds** 1 on the scale but **multiplies** the shaking by 10, because the Richter scale uses base-10 logs. Log odds work the same way, but with **natural** logs, so the multiplier is e ≈ 2.72 instead of 10: adding 1 to the log odds multiplies the odds by 2.72, and adding −0.30 multiplies them by e^−0.30^ = 0.74. Log odds are the scale (you add); odds are the shaking (they multiply).
:::

<details class="deeper">
<summary>Show me the math: natural logs, landmark values, R code, and where the S-curve formula comes from</summary>

**The math, one step at a time.** Here's how Jay's three numbers are linked. Going **up**, from chance to log odds:

1. **Chance → odds.** Divide the chance of "yes" by the chance of "no":
   odds = $p \div (1 - p)$ = 0.24 ÷ 0.76 = **0.31**.
2. **Odds → log odds.** Take the natural log:
   ln(0.31) = **−1.16**.

What's a natural log? It answers one question: **"e (about 2.718) raised to what power gives this number?"** Since e^−1.16^ ≈ 0.31, the log of 0.31 is −1.16.

Going back **down** (what R does when it gives you a chance):

3. **Log odds → odds.** Undo the log by raising e to that power:
   odds = e^−1.16^ = **0.31**.
4. **Odds → chance.** Divide the odds by (1 + odds):
   chance = 0.31 ÷ 1.31 = **0.24**, that is, 24%.

A few landmark values show the pattern. **50% is the middle of everything:** odds 1, log odds 0. Chances below 50% give **negative** log odds; chances above 50% give **positive** ones, and opposite chances (25% and 75%) give opposite log odds.

| Chance | Odds = $p \div (1 - p)$ | Log odds = ln(odds) |
|---|---|---|
| 10% | 0.10 ÷ 0.90 = 0.11 | −2.20 |
| 25% | 0.25 ÷ 0.75 = 0.33 | −1.10 |
| 50% | 0.50 ÷ 0.50 = 1 | 0 |
| 75% | 0.75 ÷ 0.25 = 3 | +1.10 |
| 90% | 0.90 ÷ 0.10 = 9 | +2.20 |

In R, using the 4-student example from Page 2 (1 of 4 sought help):



```{.r}
p <- 0.25                         # the chance
odds <- p / (1 - p); odds         # step 1: chance -> odds
```



```{.output}
[1] 0.3333333
```



```{.r}
log_odds <- log(odds); log_odds   # step 2: log() in R is the natural log
```



```{.output}
[1] -1.098612
```



```{.r}
exp(log_odds)                     # step 3: back to odds
```



```{.output}
[1] 0.3333333
```



```{.r}
exp(log_odds) / (1 + exp(log_odds))  # step 4: back to the chance
```



```{.output}
[1] 0.25
```



```{.r}
qlogis(p); plogis(log_odds)       # R's shortcuts for the whole trip
```



```{.output}
[1] -1.098612
```



```{.output}
[1] 0.25
```



`qlogis()` goes straight from chance to log odds; `plogis()` goes straight back.

::: {.qformula}
$$\ln\!\left(\frac{p}{1 - p}\right) = b_0 + b_1 x_1 + b_2 x_2 + \dots$$

$$p = \frac{1}{1 + e^{-(b_0 + b_1 x_1 + \dots)}}$$

| Symbol | Means | Here |
|---|---|---|
| $\ln$ | the natural log | turns odds into log odds |
| $\ln(p/(1-p))$ | the log odds (logit) | Jay: −1.16 |
| $b_0, b_1, \dots$ | the coefficients in R's `Estimate` column | stigma: −0.30 |
| $e$ | Euler's number, about 2.718 | `exp()` in R |
| second formula | turns log odds back into a chance | Jay: 24% |

**In plain English:** On the log-odds scale, logistic regression is just an ordinary straight line. The left side looks scary, but it's only "log of the odds of yes."

**Does R calculate this for you?** Yes: `glm(sought_help ~ condition + stigma_post, family = binomial, data = survey)` estimates every *b* on the log-odds scale.
:::

**Where does that second formula come from?** It's just steps 3 and 4 squeezed together. Call the log odds $z$ (that's $b_0 + b_1 x_1 + \dots$). Then:

$$\text{odds} = e^{z}$$

$$p = \frac{\text{odds}}{1 + \text{odds}} = \frac{e^{z}}{1 + e^{z}}$$

$$p = \frac{1}{1 + e^{-z}}$$

The last step divides the top and bottom by $e^{z}$. Both versions give the same chance; R's `plogis(z)` does exactly this.

</details>

::: {.qback}
R models log odds; we'll translate everything back to odds and chances.
:::

::: {.qnext}
Three scales, one student. Next: what 1 point more does on each.
:::
::::

<details class="check"><summary>A coefficient in R's output is −0.30. Without any math, what does it tell you?</summary><div>The minus sign means the predictor goes with a <b>lower</b> chance of "yes."</div></details>

## Page 4: Step 5 · Reading one finding in three steps

:::: {.qpage}
::: {.qstep}
Meet three control students with the same family support: **Maria** has stigma 2, **Jay** 3, **Sam** 4. Let's follow **one finding**, the effect of **one extra point of stigma**, through all three scales.
:::

::: {.qstep}
**What R gives you first: <span class="k-log">log odds</span>**

In `summary(fit)`, the slope for `stigma_pre` is **−0.30**. Each extra point of stigma **lowers the log odds** of seeking help by 0.30, every single time, like a straight staircase:.



![On the log-odds scale, the relationship with stigma is a straight line.](figures/ch23-o16_p4a-1.png)



The problem is that nobody thinks in log odds. The minus sign tells you "less likely," but you can't picture what "−0.30 log odds" looks like in real life.

:::

::: {.qstep}
**Then translate to <span class="k-odds">odds</span>: the odds ratio**

Run `exp(coef(fit))`. R takes e^−0.30^, which equals **0.74**. For every extra point of stigma, a student's **odds** of seeking help are **multiplied by 0.74**, that is, about **26% lower**. This helps because "each point of stigma cuts the odds of seeking help by about a quarter" is much clearer than talking about log odds.

| | Maria (2) | Jay (3) | Sam (4) |
|---|---|---|---|
| <span class="k-log">Log odds</span> | −0.86 | −1.16 | −1.46 |
| <span class="k-odds">Odds</span> | 0.42 | 0.31 | 0.23 |
| <span class="k-chance">Chance</span> | 30% | 24% | 19% |

Check it: Maria's odds 0.42 × 0.74 = Jay's odds 0.31.
:::

<details class="deeper">
<summary>Show me why adding on the log-odds scale turns into multiplying the odds</summary>

**Why does adding turn into multiplying?** Jay's log odds are Maria's plus one step: −0.86 + (−0.30) = −1.16. To get odds, raise e to each side, and use the exponent rule $e^{a+b} = e^{a} \times e^{b}$:

Write $M$ for Maria's log odds:

$$\text{odds}_{\text{Jay}} = e^{M + b} = e^{M} \times e^{b}$$

$$\text{odds}_{\text{Jay}} = \text{odds}_{\text{Maria}} \times OR$$

With numbers: 0.42 × 0.74 = 0.31. The same multiplication happens for **every** 1-point step, wherever you start, which is why one odds ratio describes the whole predictor.

::: {.qformula}
$$OR = e^{b}$$

$$\text{percent change in odds} = (OR - 1) \times 100$$

| Symbol | Means | Here (stigma) |
|---|---|---|
| $b$ | a coefficient (log odds per 1-point step) | −0.30 |
| $OR$ | odds ratio: what the odds get **multiplied** by per step | 0.74 |
| $(OR - 1) \times 100$ | the same thing as a percent | −26% |

**In plain English:** To turn a coefficient into an odds ratio, raise e (about 2.718) to that power. In R, that's simply exp(b).

**Does R calculate this for you?** Yes: `exp(coef(model))` turns every log-odds *b* into an odds ratio, and `exp(confint(model))` gives their confidence intervals.
:::

</details>

::: {.qstep}
**Finally, translate to <span class="k-chance">chances</span>: predicted probabilities**

Odds still aren't everyday percentages, so ask R for chances: `predict(fit, type = "response")`. Maria (stigma 2) has a **30%** chance of seeking help, Jay (3) **24%**, and Sam (4) **19%**. This helps because everyone understands percentages. This is the version you tell a principal or a parent. Be careful, though: the drops get smaller as the curve flattens toward 0%, so never say "each point lowers the chance by X%." Compare real students instead.



![The same model on the chance scale: an S-shaped curve.](figures/ch23-o16_p4b-1.png)


:::

::: {.qnote}
**Why is Jay lower if his stigma is higher?** The coefficient is **negative**, so stigma and help-seeking move in **opposite** directions. Students who hold more negative beliefs about mental health are less likely to ask for help.
:::

::: {.qback}
Each extra point of baseline stigma lowers the odds by about 26%.
:::

::: {.qnext}
We can read one coefficient on three scales. Next: the same reading for our main question, CRMHL vs control.
:::
::::

<details class="check"><summary>The stigma odds ratio is 0.74. What happens to the odds for 1 point more stigma? For 2 points more?</summary><div>1 point: odds × 0.74 (26% lower). 2 points: multiply twice, 0.74 × 0.74 = 0.55 (45% lower), not 52%.</div></details>

## Page 5: Steps 3 and 5 · Comparing two groups

:::: {.qpage}
::: {.qstep}
**Ana** goes to a CRMHL school; **Leo** goes to a control school. Same stigma (3), same family support.

**What R gives you first:** `conditionCRMHL` = **0.64** in log odds. Plus, so CRMHL students are more likely to seek help. Control is the **reference group**, so the number compares CRMHL **with** control.

:::

::: {.qstep}
**Then translate to odds:** e^0.64^ = **1.90**. Ana's odds are Leo's odds **× 1.90**, about 90% higher, and that gives her the higher chance:.



![Predicted chance of seeking help for a control and a CRMHL student.](figures/ch23-o16_p5-1.png)



:::

::: {.qstep}
**Finally, translate to chances:** **24%** for Leo versus **37%** for Ana. This is the version people understand. Be careful, though: an odds ratio of 1.90 does **not** mean "1.9 times as likely." Ana's chance is about 1.6 times Leo's.

:::

::: {.qread}


```{.output}
                 OR 2.5 % 97.5 %
(Intercept)    0.55  0.15   2.01
conditionCRMHL 1.90  1.32   2.74
stigma_pre     0.74  0.58   0.96
family_support 1.10  0.85   1.43
```



| R says | In plain English |
|---|---|
| (Intercept) 0.55 | Odds for the reference student (control, all numbers 0). Not interpreted on its own. |
| conditionCRMHL 1.90 [1.32, 2.74] | CRMHL students' odds of seeking help were 1.90 times control students', about 90% higher. The CI misses 1. |
| stigma_pre 0.74 [0.58, 0.96] | Each extra point of baseline stigma multiplied the odds by 0.74: 26% lower. |
| family_support 1.10 [0.85, 1.43] | The CI crosses 1: no clear effect. |
| predicted chances (from `predict()`) | A typical control student: 24%; a typical CRMHL student: 37%. |

**In APA 7:**

> Holding baseline stigma and family support constant, students in CRMHL schools had higher odds of seeking help than students in control schools, OR = 1.90, 95% CI [1.32, 2.74], *p* < .001, and each one-point increase in baseline stigma lowered the odds, OR = 0.74, 95% CI [0.58, 0.96], *p* = .021. For a typical student, the predicted probability of seeking help was 24% in control schools and 37% in CRMHL schools.
:::



::: {.qback}
CRMHL multiplies the odds by 1.90: 24% vs 37% chance for a typical student.
:::

::: {.qnext}
We have odds ratios. Next: are they real, or could they be luck?
:::
::::

<details class="check"><summary>If R had used CRMHL as the reference group, would the odds ratio be bigger or smaller than 1?</summary><div>Smaller: 1 ÷ 1.90 = 0.53. Control students' odds would be 0.53 times CRMHL students' odds. Same finding, told from the other side.</div></details>

## Page 6: Step 5 · Is the effect real?

::: {.qwords}
**New words on this page**

- **Likelihood-ratio test:** A test comparing a simpler and a bigger model: does the extra part improve the fit by more than chance?
:::

:::: {.qpage}
::: {.qstep}
Each odds ratio comes with a **95% confidence interval**: the range of odds ratios that fit the data. The key number is **1**.

- **What 1 means:** "no difference": the odds are multiplied by 1, so they don't change.

:::

::: {.qstep}

- **If the interval doesn't touch 1:** the effect is statistically significant (p-value below .05).
- **If it crosses 1:** the data can't tell "more likely" from "less likely." 



![Odds ratios with 95% confidence intervals. Intervals that cross 1 are not significant.](figures/ch23-o16_p6-1.png)



:::


::: {.qstep}
Here CRMHL ([1.32, 2.74]) and stigma ([0.58, 0.96]) miss 1. Family support ([0.85, 1.43]) crosses 1. The program and stigma clearly matter; we can't say family support does once the other two are in the model.

:::

::: {.qnote}
**Two more tests you'll see:** each coefficient's `z value` and `Pr(>|z|)` in `summary()` test the same question as the CI (confidence interval). And `anova(small_model, big_model, test = "Chisq")` (a likelihood-ratio test) asks whether adding predictors improves the model. Logistic regression has no true *R*²; "pseudo-*R*²" values are rough guides only.
:::



::: {.qback}
The CRMHL and stigma odds ratios have CIs that miss 1; family support's doesn't.
:::

::: {.qnext}
The effects are real. Next: how good is the **whole** model? R² works differently in logistic regression.
:::
::::

<details class="check"><summary>An odds ratio is 1.40 with 95% CI (confidence interval) [0.90, 2.18]. Is it significant?</summary><div>No: the interval includes 1, so the data are consistent with no difference.</div></details>

## Page 7: Step 5 · How well does the model fit?

::: {.qwords}
**New words on this page**

- **Log-likelihood / deviance:** Measures of how badly a model fits; smaller deviance = better fit.
- **AIC and BIC:** Fit scores that reward good fit but penalize extra complexity; smaller is better.
:::

:::: {.qpage}


::: {.qstep}
**Where we are.** We can read single coefficients. Now: how good is the whole model? In ordinary regression, fit is judged by squared misses. Logistic regression uses **likelihood** instead: how probable the actual yes/no answers are under the model.

**A tiny example.** The model gives student A a 70% chance of seeking help, and A did seek help: the model gave A's real answer a probability of 0.7. It gives student B a 20% chance, and B didn't: the probability of B's real answer is 0.8. A good model gives high probabilities to what actually happened. Think of it like a weather forecaster's track record: one who said "90% rain" on the days it rained, and "10% rain" on dry days, earns a high likelihood.

- **The log-likelihood** (LL) adds up the log of the probability the model gave each student's actual answer. It's always negative; **closer to 0 = better fit**. Ours: −342.3.
- **The deviance** = −2 × LL = 684.5. **What this means:** the logistic version of "leftover misses": smaller = better.

:::

::: {.qstep}
**Comparing models with the deviance.** `m0` has no predictors (it gives everyone the same chance), `m1` adds condition, and `fit` adds stigma and family support too. The drop in deviance from a simpler model to a fuller one follows a χ² distribution (the **likelihood-ratio test**):



```{.r}
anova(m0, m1, fit, test = "Chisq")
```



```{.output}
Analysis of Deviance Table

Model 1: sought_help ~ 1
Model 2: sought_help ~ condition
Model 3: sought_help ~ condition + stigma_pre + family_support
  Resid. Df Resid. Dev Df Deviance  Pr(>Chi)    
1       563     704.86                          
2       562     691.43  1  13.4253 0.0002483 ***
3       560     684.53  2   6.9064 0.0316450 *  
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



Condition alone improves on no predictors (χ²(1) = 13.43, p-value < .001), and adding stigma and family support improves it again (χ²(2) = 6.91, p-value = .032).

:::

::: {.qstep}
**R and R² for logistic regression.** There's no single R²; three common versions:



```{.r}
round(r2s(fit), 3)
```



```{.output}
   HL    CS    NK 
0.029 0.035 0.050 
```



In the code, `r2s()` is a small function defined (hidden) at the top of this page that calculates the three versions from the model's deviances.

- **Hosmer–Lemeshow R²~L~:** the share of the deviance removed. **Cox–Snell:** never reaches 1, even for a perfect model. **Nagelkerke:** Cox–Snell rescaled to reach 1.

All are small (Nagelkerke 0.05): the predictors are real but explain only a little of who sought help. That's common for behaviors with many causes.

:::

::: {.qstep}
**Information criteria.** **AIC** and **BIC** penalize extra predictors; smaller is better, and only differences between models on the same data matter. Model with condition only: AIC = 695.4; full model: AIC = 692.5. **What this means:** AIC prefers the full model; BIC, which penalizes extra predictors more, slightly prefers the simpler one (704.1 vs 709.9).
:::
::: {.qnext}
The model fits better than no model. Next: more on testing each predictor, and on choosing which predictors to include.
:::
::::

<details class="check"><summary>Model A has deviance 640 and model B (one extra predictor) has deviance 630. How do you test whether B is better?</summary><div>A likelihood-ratio test: the drop of 10 is compared with a χ² distribution with 1 df (p < .01).</div></details>

## Page 8: Step 5 · Reading each predictor

:::: {.qpage}
::: {.qstep}
**The z-statistic** (also called the Wald statistic) tests whether each predictor's coefficient differs from 0: z = b ÷ SE. It's the logistic version of the t-test value in ordinary regression: the coefficient divided by its typical wobble (standard error).



```{.r}
round(coef(summary(fit)), 3)
```



```{.output}
               Estimate Std. Error z value Pr(>|z|)
(Intercept)      -0.600      0.661  -0.907    0.364
conditionCRMHL    0.643      0.186   3.458    0.001
stigma_pre       -0.299      0.129  -2.314    0.021
family_support    0.097      0.132   0.735    0.462
```



In the output, `Estimate` is each coefficient (on the log-odds scale), `Std. Error` its standard error, `z value` the z-statistic and `Pr(>|z|)` the p-value. Condition (z = 3.46) and stigma (z = −2.31) are significant; family support (z = 0.73) is not. Be careful, though: when a coefficient is very large, its SE inflates and z becomes too **small** (a known flaw). If in doubt, test that predictor with a likelihood-ratio test (previous page), which is more trustworthy.

:::

::: {.qstep}
**Methods of logistic regression.** As in linear regression (Chapter 7):

- **Forced entry:** all predictors at once, chosen by theory. A good default.
- **Hierarchical:** add predictors in blocks by theory (condition first, then stigma and family support), comparing models with likelihood-ratio tests.
- **Stepwise:** let the computer choose by AIC. **Watch out:** it capitalizes on chance; avoid it for testing ideas.

:::
::: {.qnext}
Next: a worked example that builds the model in two steps, condition first and then stigma and family support.
:::
::::

<details class="check"><summary>A predictor has b = 20 and z = 0.1. Should you conclude it doesn't matter?</summary><div>Not necessarily: very large coefficients inflate the standard error and shrink z. Check with a likelihood-ratio test (and look for separation).</div></details>

::: {.qtip}
**Tip:** To explain a logistic regression to anyone, convert the results into predicted chances for a few typical people. "39% vs 25%" lands better than "an odds ratio of 1.9."
:::

## Page 9: Steps 3–5 · A worked example: two models

:::: {.qpage}
::: {.qstep}
**Preparing the data:** the outcome must be coded 0/1 (or a factor whose **second** level is "yes"); predictors can be numbers or factors. Our outcome: `sought_help` (1 = yes).

**Model 1: intervention only.** `summary(m1)$coefficients` shows the coefficients on the log-odds scale; `exp(coef(m1))` converts them to **odds ratios** (`exp()` undoes the log, Chapter 24 Page 3):



```{.r}
summary(m1)$coefficients
```



```{.output}
                 Estimate Std. Error   z value
(Intercept)    -1.1224798  0.1385991 -8.098754
conditionCRMHL  0.6696685  0.1846103  3.627471
                   Pr(>|z|)
(Intercept)    5.552493e-16
conditionCRMHL 2.862104e-04
```



```{.r}
exp(coef(m1))
```



```{.output}
   (Intercept) conditionCRMHL 
     0.3254717      1.9535897 
```



CRMHL students' odds of seeking help were 1.95 times control students' odds. Converted to chances: 39% vs 25%.

:::

::: {.qstep}
**Model 2: intervention plus stigma and family support.** The code puts each odds ratio (`OR`) next to its 95% confidence interval. `cbind()` joins the columns, and `confint.default()` gives the intervals on the log-odds scale, which `exp()` converts:



```{.r}
round(cbind(OR = exp(coef(fit)), exp(confint.default(fit))), 2)
```



```{.output}
                 OR 2.5 % 97.5 %
(Intercept)    0.55  0.15   2.01
conditionCRMHL 1.90  1.32   2.74
stigma_pre     0.74  0.58   0.96
family_support 1.10  0.85   1.43
```



- **How to read an odds ratio:** 1 = no effect; above 1 = higher odds (1.5 = 50% higher); below 1 = lower odds (0.74 = 26% lower).

Holding the other predictors constant, CRMHL raises the odds by about 90%, each extra point of starting stigma lowers them by about 26%, and family support makes no clear difference (its interval includes 1).

- **Did model 2 help?** Yes: the likelihood-ratio test showed a significant improvement (χ²(2) = 6.91, p-value = .032).

:::
::: {.qnext}
Next: the assumptions and pitfalls of logistic regression.
:::
::::

<details class="check"><summary>The odds ratio for a predictor is 0.70 with a 95% CI of 0.55 to 0.89. Interpret it.</summary><div>Each one-unit increase multiplies the odds of "yes" by 0.70 (30% lower odds), and the interval excludes 1, so the effect is significant.</div></details>

## Page 10: Step 4 · Checking the assumptions

:::: {.qpage}
::: {.qstep}
**Assumptions** of logistic regression:

- **Linearity of the logit:** each number predictor relates to the **log odds** in a straight line. (The **logit** is another name for the log odds; Page 3 explains it. The model draws a straight line on that scale, so the predictor's effect must be steady there.)
- **Independence of errors:** each case is independent (students in schools bend this; Chapter 28).
- **No multicollinearity:** predictors aren't near-copies.
- **Not needed:** normal residuals or equal spread.

:::

::: {.qstep}
**Testing for multicollinearity:**



```{.r}
car::vif(fit)
```



```{.output}
     condition     stigma_pre family_support 
      1.002408       1.038780       1.039510 
```



All VIFs near 1: no overlap problem.

**Testing for linearity of the logit (Box–Tidwell):** add each number predictor × its own log (an extra term that can only matter if the relationship curves); a significant term means the relationship bends.



```{.r}
db <- d; db$s_log <- db$stigma_pre * log(db$stigma_pre); db$f_log <- db$family_support * log(db$family_support)
round(coef(summary(glm(sought_help ~ condition + stigma_pre + family_support + s_log + f_log, family = binomial, data = db)))[5:6, ], 3)
```



```{.output}
      Estimate Std. Error z value Pr(>|z|)
s_log    0.199      0.682   0.292    0.770
f_log    0.314      0.927   0.339    0.735
```



Neither bend term is significant, so linearity of the logit holds. (Box–Tidwell needs positive values, and can miss small bends.)

:::

::: {.qstep}
**Incomplete information from the predictors.** If some combinations of predictor values have very few (or no) cases, for example no control students with very high family support who sought help, estimates for those combinations become unstable with huge standard errors. Check crosstabs of categorical predictors with the outcome before modeling.
:::

::: {.qstep}
**Complete separation.** If a predictor **perfectly** splits yes from no (say, every student who did X sought help and no one else did), the model can't find a finite coefficient: it keeps making the effect bigger forever, because "infinitely likely" fits the data best.

In this made-up example, `y` is a copy of `x`, so `x` predicts `y` perfectly:



```{.r}
x <- c(rep(0, 10), rep(1, 10)); y <- x      # y is perfectly predicted by x
round(coef(summary(glm(y ~ x, family = binomial))), 1)
```



```{.output}
            Estimate Std. Error z value Pr(>|z|)
(Intercept)    -25.6    68305.2       0        1
x               51.1    96598.2       0        1
```



An absurd coefficient with an enormous SE. The fix: Firth's penalized logistic regression (the logistf package) or a simpler model.

:::
::: {.qnext}
Next: checking individual students who don't fit, and the effect size.
:::
::::

<details class="check"><summary>A logistic model gives b = 45 with SE = 90,000. What's the likely problem?</summary><div>Complete (or quasi-complete) separation: the predictor perfectly splits the outcome.</div></details>

## Page 11: Step 4 · Unusual students, and effect size

:::: {.qpage}
::: {.qstep}
**Casewise diagnostics**, as in linear regression (Chapter 7): checks on individual students ("cases") who are badly predicted or who pull the model around. The code computes each measure for every student and summarizes it:



```{.r}
c(over2 = mean(abs(rstandard(fit)) > 2), max_cook = max(cooks.distance(fit)),
  mean_leverage = mean(hatvalues(fit)), max_leverage = max(hatvalues(fit)), max_dfbeta = max(abs(dfbeta(fit))))
```



```{.output}
        over2      max_cook mean_leverage  max_leverage 
  0.000000000   0.011483868   0.007092199   0.022877820 
   max_dfbeta 
  0.113715842 
```



- **Standardized residuals:** about 5% beyond ±2 is normal; here 0%.
- **Cook's distance:** above 1 is a concern; ours peaks at 0.011.
- **Leverage:** values above 2–3 times the average (0.0071) deserve a look.
- **DFBeta:** above 1 is a concern.

No student is badly predicted in an unusual way or pulls the model around.

:::

::: {.qstep}
**Calculating the effect size.** The **odds ratio** is the usual effect size for each predictor (with its CI); for the whole model, report a pseudo-R² (Nagelkerke = 0.05) and, for classification, the AUC (next page).
:::
::: {.qnext}
Next: using predicted chances to make yes/no decisions, and measuring how good those decisions are.
:::
::::

<details class="check"><summary>What's the usual effect size for a single predictor in logistic regression?</summary><div>Its odds ratio, with a 95% confidence interval.</div></details>

## Page 12: Step 6 · From chances to decisions



:::: {.qpage}
::: {.qstep}
A school might use the model to **flag** students for a counselor. Pick a **threshold**: flag everyone whose predicted chance is at least 30%. Each dot below is a student:



![Predicted chances of seeking help, used to flag students.](figures/ch23-o16_p8-1.png)


:::

::: {.qstep}
Compare the flags with what really happened. There are four outcomes:

| | Really sought help | Didn't |
|---|---|---|
| **Flagged** | 118 caught (true positive) | 181 false alarms |
| **Not flagged** | 61 missed | 204 correctly left alone |

- **Recall** = caught ÷ all who sought help = 118 ÷ 179 = **0.66**.
- **Precision** = caught ÷ all flagged = 118 ÷ 299 = **0.39**.
- **Accuracy** can fool you: 68% didn't seek help, so always guessing "no" is 68% accurate and useless.

:::

::: {.qstep}
**Move the threshold** and you trade one for the other. Lower it and you catch more (recall up) but get more false alarms (precision down), like turning up a baby monitor.

- **The AUC** sums up every threshold at once: it's the chance the model ranks a random help-seeker above a random non-seeker. 0.5 is a coin flip and 1.0 is perfect; ours is **0.62**. **What this means:** the model is better than guessing, but only modestly.

:::

::: {.qnote}
**Be fair and honest:** test the model on students it wasn't fitted to, and check that its mistakes don't fall more on some groups of students than others.
:::



::: {.qsolved}
**Problem solved:** yes. Holding stigma and family support constant, CRMHL raised a typical student's chance of seeking help from about 24% to 37% (OR (odds ratio) = 1.90, 95% CI (confidence interval) [1.32, 2.74]).
:::

::: {.qnext}
Next: how to report logistic regression in APA style.
:::
::::

<details class="check"><summary>Missing a student who needs support is worse than an extra check-in. Should the school raise or lower the threshold?</summary><div>Lower it: more students get flagged, so fewer are missed (higher recall), at the cost of more false alarms.</div></details>

## Page 13: Step 7 · Writing it up

:::: {.qpage}
::: {.qstep}
Report the model comparison, the fit and each predictor's odds ratio (*OR*), each with its 95% confidence interval:

> A logistic regression predicted seeking help from condition (step 1), then starting stigma and family support (step 2). Step 2 improved the model, χ²(2) = 6.91, *p* = .032; Nagelkerke *R*² = .05. CRMHL students had higher odds of seeking help, *OR* = 1.90, 95% CI [1.32, 2.74], and each point of starting stigma lowered the odds, *OR* = 0.74, 95% CI [0.58, 0.96]. Family support was not a significant predictor, *OR* = 1.10, 95% CI [0.85, 1.43].
:::

::: {.qstep}
**As a table:**

| Predictor | *b* (SE) | *OR* | 95% CI for *OR* | *p* |
|---|---|---|---|---|
| CRMHL | 0.64 (0.19) | 1.90 | [1.32, 2.74] | .001 |
| Stigma before | −0.30 (0.13) | 0.74 | [0.58, 0.96] | .021 |
| Family support | 0.10 (0.13) | 1.10 | [0.85, 1.43] | .46 |
:::
::: {.qnext}
Last page: outcomes with more than two categories.
:::
::::

<details class="check"><summary>Which effect size goes in each row of a logistic regression table?</summary><div>The odds ratio and its 95% confidence interval.</div></details>

## Page 14: Step 6 · Predicting several categories

:::: {.qpage}


::: {.qstep}
**So far the outcome had two answers** (sought help: yes or no). When the outcome has **three or more unordered categories**, **multinomial** logistic regression compares each category with a **reference** category. Example: willingness grouped as low (1–3), medium (4–5) or high (6–7), with "low" as the reference:

In the code, `cut()` (hidden, above) sorts each student's willingness into low, medium or high. `table()` counts each category. `nnet::multinom()` fits the model (`trace = FALSE` hides the fitting messages). `exp(coef(mn))` gives odds ratios; dividing each coefficient by its standard error gives z values (beyond about ±2 = significant).



```{.r}
table(dm$will3)
```



```{.output}

   low medium   high 
    87    295    153 
```



```{.r}
mn <- nnet::multinom(will3 ~ condition + stigma_pre, data = dm, trace = FALSE)
round(exp(coef(mn)), 2)                       # odds ratios
```



```{.output}
       (Intercept) conditionCRMHL stigma_pre
medium        5.35           2.27       0.77
high         12.13           3.45       0.42
```



```{.r}
round(summary(mn)$coefficients / summary(mn)$standard.errors, 2)   # z values
```



```{.output}
       (Intercept) conditionCRMHL stigma_pre
medium        3.01           3.12      -1.46
high          4.10           4.25      -4.35
```


:::

::: {.qstep}
**Interpreting the output:** each row compares one category with "low."

- **Medium vs low:** CRMHL students had 2.27 times the odds of being "medium" rather than "low."
- **High vs low:** CRMHL students had 3.45 times the odds of being "high" rather than "low"; each point of stigma multiplied those odds by 0.42.

The program shifted students upward, and stigma held them back, most strongly at the high end. Be careful, though: since these categories are **ordered**, an **ordinal** logistic regression (`MASS::polr()`) would be simpler; multinomial is for unordered categories (like which kind of help a student chose).

:::
::::

<details class="check"><summary>A multinomial model has 4 outcome categories. How many sets of coefficients does it estimate?</summary><div>3: one for each category compared with the reference category.</div></details>

## Page 15: Step 5 · A worked example by hand: odds, odds ratios and predictions



:::: {.qpage}
::: {.qstep}
::: {.qstudy}
**Did CRMHL students seek help more often?**



```{.r}
sh <- survey |> filter(!is.na(sought_help))
table(sh$condition, sh$sought_help)        # rows: condition; columns: 0 = no, 1 = yes
```



```{.output}
         
            0   1
  control 212  69
  CRMHL   173 110
```


:::

**Odds** = number of "yes" ÷ number of "no" (not ÷ the total, which would be a probability):

- Control: 69 ÷ 212 = **0.325** (about 33 students sought help for every 100 who didn't)
- CRMHL: 110 ÷ 173 = **0.636**

**Odds ratio** = CRMHL odds ÷ control odds = 0.636 ÷ 0.325 = **1.95**: the odds of seeking help were about 2.0 times higher in CRMHL.

**Log-odds:** logistic regression works with the natural log of the odds. log(0.325) = −1.122 is the intercept (control), and log(1.95) = 0.670 is the CRMHL coefficient. Compare with R:



```{.r}
coef(glm(sought_help ~ condition, data = sh, family = binomial))
```



```{.output}
   (Intercept) conditionCRMHL 
    -1.1224798      0.6696685 
```


:::

::: {.qstep}
**Going back to a probability.** For CRMHL, the predicted log-odds are b~0~ + b~1~ = −1.122 + 0.670 = −0.453. Turn that into a probability:

$$p = \frac{e^{\text{log-odds}}}{1 + e^{\text{log-odds}}} = \frac{e^{−0.453}}{1 + e^{−0.453}} = 0.389$$

which is exactly 110 ÷ 283, the share of CRMHL students who sought help.
:::

::: {.qnote}
**Analogy:** odds, log-odds and probabilities are like Celsius, Fahrenheit and Kelvin: three scales for the same temperature. Logistic regression does its math in log-odds, and we convert back to whichever scale is easiest to explain.
:::
::::

## Page 16: Practice problems



**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. Logistic regression predicts a \_\_\_\_\_ outcome, like yes/no.</summary><div>binary (two-category)</div></details>

<details class="check"><summary>b. A probability of .20 equals odds of \_\_\_\_\_.</summary><div>.20 ÷ .80 = 0.25 (1 to 4)</div></details>

<details class="check"><summary>c. An odds ratio of 1 means \_\_\_\_\_.</summary><div>no difference (no relationship)</div></details>

<details class="check"><summary>d. The coefficients in R's output are on the \_\_\_\_\_ scale; `exp()` turns them into \_\_\_\_\_.</summary><div>log-odds; odds ratios</div></details>

<details class="check"><summary>e. Instead of R², logistic regression uses measures based on the \_\_\_\_\_.</summary><div>deviance (likelihood), such as pseudo-R²</div></details>

**2. Stigma and help-seeking.** Predict `sought_help` from `stigma_post`. What is the odds ratio for each 1-point increase in stigma? What's the predicted probability of seeking help for a student with stigma = 2 vs 4?

<details class="check"><summary>Answer</summary><div>



`glm(sought_help ~ stigma_post, data = survey, family = binomial)`: b = −0.700, odds ratio = exp(b) = 0.50. Each extra point of stigma multiplies the odds of seeking help by about 0.50. Predicted probabilities (`predict(..., type = "response")`): 0.41 at stigma 2 and 0.15 at stigma 4.

</div></details>

**3. Two predictors.** Add `condition` to the model in problem 2. Does condition still matter once stigma is in the model?

<details class="check"><summary>Answer</summary><div>



CRMHL coefficient = 0.434 (odds ratio 1.54), p = .025. Condition still predicts help-seeking beyond what stigma explains.

</div></details>

## Page 17: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** Taking students' starting stigma and family support into account, are CRMHL students more likely to **actually** seek help?

**Why logistic regression?** The outcome is **yes/no** (did they seek help?), and we have **several predictors**. A straight-line regression could predict impossible chances (below 0% or above 100%); logistic regression can't. Our hypotheses:

- **H₀:** holding the other predictors steady, condition doesn't change the odds of seeking help (odds ratio = 1).
- **H₁:** it does (odds ratio ≠ 1).
- **α = .05.**

:::

::: {.qstep}
### Step 1 · Name your variables

- `sought_help`: the outcome (0 = no, 1 = yes).
- `condition`: a category predictor (control or CRMHL).
- `stigma_pre`: a numeric predictor, stigma **before** the program.
- `family_support`: a numeric predictor.

:::

::: {.qstep}
### Step 2 · Look at the data before fitting anything



```{.r}
d23 <- survey |> select(sought_help, condition, stigma_pre, family_support) |> drop_na()
nrow(d23)
```



```{.output}
[1] 564
```



```{.r}
d23 |> count(sought_help)
```



```{.output}
  sought_help   n
1           0 385
2           1 179
```



**What we see:** 564 students; 179 sought help and 385 didn't.

*Check: outcome coded 0/1?* Yes. **Passes.**

*Check: enough events?* The rarer outcome (179 yeses) divided by 3 predictors is about 60 per predictor, far above the rule of thumb of 10. **Passes.**

*Check: independent students?* One row per student; schools are a known clustering (Chapter 28 shows the fix). We continue.
:::

::: {.qstep}
### Step 3 · Fit the model



```{.r}
fit23 <- glm(sought_help ~ condition + stigma_pre + family_support, family = binomial, data = d23)
```


:::

::: {.qstep}
### Step 4 · Check the fitted model

*Check: does each numeric predictor relate to the log-odds in a straight line?*



```{.r}
car::crPlots(fit23, terms = ~ stigma_pre + family_support, layout = c(1, 2))
```



![](figures/ch23-p23_c-1.png)



**Result:** in both plots, the smooth curve (pink) stays close to the straight line (blue). **Passes.**

*Check: predictors not too similar, and no hugely influential students?*



```{.r}
car::vif(fit23)
```



```{.output}
     condition     stigma_pre family_support 
      1.002408       1.038780       1.039510 
```



```{.r}
max(cooks.distance(fit23))
```



```{.output}
[1] 0.01148387
```



**Results:** every VIF is about 1.0, far below 5. The largest Cook's distance is 0.01, so no single student steers the model, and the standard errors in the output are all reasonable sizes (no sign of perfect separation). All **pass**.
:::

::: {.qstep}
### Step 5 · Read the results



```{.r}
summary(fit23)
```



```{.output}

Call:
glm(formula = sought_help ~ condition + stigma_pre + family_support, 
    family = binomial, data = d23)

Coefficients:
               Estimate Std. Error z value Pr(>|z|)    
(Intercept)    -0.60012    0.66143  -0.907 0.364248    
conditionCRMHL  0.64292    0.18594   3.458 0.000545 ***
stigma_pre     -0.29935    0.12936  -2.314 0.020661 *  
family_support  0.09704    0.13204   0.735 0.462390    
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

(Dispersion parameter for binomial family taken to be 1)

    Null deviance: 704.86  on 563  degrees of freedom
Residual deviance: 684.53  on 560  degrees of freedom
AIC: 692.53

Number of Fisher Scoring iterations: 4
```



```{.r}
exp(cbind(OR = coef(fit23), confint(fit23)))
```



```{.output}
                      OR     2.5 %    97.5 %
(Intercept)    0.5487463 0.1491398 2.0026248
conditionCRMHL 1.9020294 1.3238563 2.7461433
stigma_pre     0.7412969 0.5739812 0.9538652
family_support 1.1019028 0.8508754 1.4289552
```



**What it says**, as odds ratios (OR):

- `conditionCRMHL`: OR = 1.90, 95% CI [1.32, 2.75], p < .001. CRMHL students had about **1.9 times the odds** of seeking help, compared with control students with the same starting stigma and family support. The CI doesn't include 1, so we **reject H₀**.
- `stigma_pre`: OR = 0.74, 95% CI [0.57, 0.95], p = .02. Each extra point of starting stigma cut the odds by about a quarter.
- `family_support`: OR = 1.10, 95% CI [0.85, 1.43], p = .46. Not significant.

:::

::: {.qstep}
### Step 6 · Turn it into chances, and what next?

Odds ratios are hard to picture, so we turn them into predicted chances for two typical students, identical except for condition:



```{.r}
typical <- data.frame(condition = c("control", "CRMHL"),
                      stigma_pre = mean(d23$stigma_pre), family_support = mean(d23$family_support))
predict(fit23, typical, type = "response")
```



```{.output}
        1         2 
0.2461615 0.3831336 
```



```{.r}
performance::r2_tjur(fit23)
```



```{.output}
 Tjur's R2 
0.03589517 
```



**What it says:** a typical control student has about a **25%** chance of seeking help, and an otherwise identical CRMHL student about **38%**. Tjur's R² is .04: the model explains only a small part of who seeks help, which is normal for real behavior, since many things the survey didn't measure also matter.
:::

::: {.qstep}
### Step 7 · Answer the question in plain words

**Plain answer:** Yes. Even comparing students who started with the same stigma and family support, CRMHL students were more likely to actually seek help: about 38% versus 25%.

**Write-up (APA style):**

> A logistic regression predicting help-seeking from condition, baseline stigma and family support showed that CRMHL students had higher odds of seeking help than control students, OR = 1.90, 95% CI [1.32, 2.75], *p* < .001, and higher baseline stigma predicted lower odds, OR = 0.74, 95% CI [0.57, 0.95], *p* = .02; family support was not significant, OR = 1.10, 95% CI [0.85, 1.43], *p* = .46. Predicted probabilities for a typical student were .25 (control) and .38 (CRMHL), Tjur's *R*² = .04.
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

- *The outcome is coded 0/1:* Three or more unordered outcomes need multinomial regression.
- *Enough events:* Use fewer predictors.
- *Each numeric predictor relates to the log-odds in a straight line:* Add a squared term or split the predictor into groups.
- *Predictors not too similar:* Drop or combine overlapping predictors.
- *No hugely influential students, and no perfect separation:* Huge SEs suggest a predictor perfectly predicts the outcome; combine categories.
- *Each student counted once (independence):* Schools: multilevel logistic model, `lme4::glmer()`.

:::
::::

::: {.qwrong}
**What could go wrong?** **Saying "twice as likely" when you mean "twice the odds."** Odds and chances are different animals. Convert to predicted chances before explaining results to humans.
:::

## Do it in R

Everything from the eight pages, in one place:



```{.r}
fit <- glm(sought_help ~ condition + stigma_pre + family_support,
           family = binomial, data = d)
round(cbind(OR = exp(coef(fit)), exp(confint.default(fit))), 2)
```



```{.output}
                 OR 2.5 % 97.5 %
(Intercept)    0.55  0.15   2.01
conditionCRMHL 1.90  1.32   2.74
stigma_pre     0.74  0.58   0.96
family_support 1.10  0.85   1.43
```



```{.r}
new <- data.frame(condition = c("control", "CRMHL"), stigma_pre = 3, family_support = 3.5)
round(predict(fit, newdata = new, type = "response"), 2)
```



```{.output}
   1    2 
0.24 0.37 
```



::: {.box .code}
Here's what each part does:

- `glm(..., family = binomial)` fits a logistic regression for a yes/no (1/0) outcome. Add predictors with `+`.
- `exp(coef(fit))` turns R's log-odds numbers into **odds ratios**; `exp(confint.default(fit))` gives their 95% CIs. `cbind()` puts them side by side.
- `new` describes two students who differ only in condition. `predict(..., type = "response")` gives their **chances** (without `type = "response"` you'd get log odds).

:::

To compare models, and to make yes/no predictions with a threshold:



```{.r}
fit0 <- glm(sought_help ~ condition, family = binomial, data = d)
anova(fit0, fit, test = "Chisq")
```



```{.output}
Analysis of Deviance Table

Model 1: sought_help ~ condition
Model 2: sought_help ~ condition + stigma_pre + family_support
  Resid. Df Resid. Dev Df Deviance Pr(>Chi)  
1       562     691.43                       
2       560     684.53  2   6.9064  0.03164 *
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



```{.r}
p <- predict(fit, type = "response")
table(Flagged = as.integer(p >= 0.3), Actual = d$sought_help)
```



```{.output}
       Actual
Flagged   0   1
      0 204  61
      1 181 118
```



::: {.box .code}
Here's what each part does:

- `anova(smaller, bigger, test = "Chisq")` runs a likelihood-ratio test: do stigma and family support improve on condition alone?
- `predict(fit, type = "response")` gives every student's chance; `p >= 0.3` flags those at or above 30%, and `as.integer()` turns TRUE/FALSE into 1/0.
- `table()` crosses the flags with what really happened: the confusion matrix from Page 12.

:::

## Reading the output and writing it in APA 7





### Reading `summary(glm())`



```{.r}
summary(fit)
```



```{.output}

Call:
glm(formula = sought_help ~ condition + stigma_pre + family_support, 
    family = binomial, data = d)

Coefficients:
               Estimate Std. Error z value Pr(>|z|)    
(Intercept)    -0.60012    0.66143  -0.907 0.364248    
conditionCRMHL  0.64292    0.18594   3.458 0.000545 ***
stigma_pre     -0.29935    0.12936  -2.314 0.020661 *  
family_support  0.09704    0.13204   0.735 0.462390    
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

(Dispersion parameter for binomial family taken to be 1)

    Null deviance: 704.86  on 563  degrees of freedom
Residual deviance: 684.53  on 560  degrees of freedom
AIC: 692.53

Number of Fisher Scoring iterations: 4
```



| What R prints | What it means | In APA |
|---|---|---|
| `Estimate` | Log odds (Page 3). Read only its **sign**: plus = more likely, minus = less likely | *b*, or convert to an OR |
| `Std. Error` | Uncertainty of the estimate | *SE* |
| `z value` | Estimate ÷ SE (logistic regression uses *z*, not *t*) | *z* |
| `Pr(>|z|)` | *p* value | *p* = .021 or *p* < .001 |
| `Null deviance` / `Residual deviance` | Misfit without and with the predictors | Their difference is the χ² test of the whole model |

The whole-model test is the drop in deviance, 704.86 − 684.53 = 20.33, on 3 df (one per predictor).

::: {.box .apa}
A logistic regression predicting help-seeking from condition, baseline stigma and family support fit better than an intercept-only model, χ²(3, *N* = 564) = 20.33, *p* < .001. Holding the other predictors constant, students in CRMHL schools had higher odds of seeking help than students in control schools, OR = 1.90, 95% CI [1.32, 2.74], *p* < .001, and each one-point increase in baseline stigma lowered the odds, OR = 0.74, 95% CI [0.58, 0.96], *p* = .021. For a student with a baseline stigma score of 3 and family support of 3.5 (close to the averages), the predicted probability of seeking help was 24% in control schools and 37% in CRMHL schools.
:::

### An APA logistic regression table

**Table 5**

*Logistic Regression Predicting Help-Seeking*

| Predictor | *b* | *SE* | *z* | *p* | OR | 95% CI for OR |
|---|---|---|---|---|---|---|
| Intercept | −0.60 | 0.66 | −0.91 | .364 | 0.55 | [0.15, 2.01] |
| Condition (CRMHL) | 0.64 | 0.19 | 3.46 | < .001 | 1.90 | [1.32, 2.74] |
| Baseline stigma | −0.30 | 0.13 | −2.31 | .021 | 0.74 | [0.58, 0.96] |
| Family support | 0.10 | 0.13 | 0.73 | .462 | 1.10 | [0.85, 1.43] |

*Note.* *N* = 564. Outcome coded 1 = sought help, 0 = did not. OR = odds ratio; CI = confidence interval.

::: {.box .papers}
School studies with yes/no outcomes usually report odds ratios with CIs. One large Canadian school study wrote "aOR = 1.76, 95% CI = 1.65, 1.87" for an adjusted odds ratio (Doan et al., 2020). In APA 7 the limits go in brackets: aOR = 1.76, 95% CI [1.65, 1.87]. "aOR" (adjusted odds ratio) signals the model controlled for other variables.
:::

::: {.box .mistake}
The two traps when you write it up:

1. **Odds aren't chances.** "90% higher odds" does **not** mean "90% more likely." Give the predicted chances (24% vs 37%) to say how much more likely.
2. **Percent vs percentage points.** 24% to 37% is a 13-**percentage-point** increase.
:::

::: {.box .readmore}
Two short, plain-language guides that explain logistic coefficients the same way as Pages 2 to 5:

Insufficient. (2025, May 13). *Interpreting logistic regressions coefficients and odds*. Medium. https://medium.com/@insufficient/interpreting-logistic-regressions-coefficients-and-odds-3119f5315d8b

Sperandei, S. (2014). Understanding logistic regression analysis. *Biochemia Medica, 24*(1), 12–18. https://doi.org/10.11613/BM.2014.003
:::

### Practice

::: {.box .worked}
**Problem.** Write the results for a pilot study: 1 of 4 control students and 3 of 4 CRMHL students sought help (OR = 9, 95% CI 0.37 to 221, *p* = .18).

1. Chances: 25% vs 75%. Odds: 0.33 vs 3, so OR = 3 ÷ 0.33 = 9.
2. The CI crosses 1 (and is enormous), so the result isn't significant.

**Answer:** "In the pilot, 75% of CRMHL students and 25% of control students sought help (OR = 9.00), but with only eight students the estimate was very imprecise, 95% CI [0.37, 221.00], *p* = .18." A huge OR with a huge CI is a reason for a bigger study, not a headline.
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

Doan, N., Patte, K. A., Ferro, M. A., & Leatherdale, S. T. (2020). Reluctancy towards help-seeking for mental health concerns at secondary school among students in the COMPASS study. *International Journal of Environmental Research and Public Health, 17*(19), Article 7128. https://doi.org/10.3390/ijerph17197128

Insufficient. (2025, May 13). *Interpreting logistic regressions coefficients and odds*. Medium. https://medium.com/@insufficient/interpreting-logistic-regressions-coefficients-and-odds-3119f5315d8b

Sperandei, S. (2014). Understanding logistic regression analysis. *Biochemia Medica, 24*(1), 12–18. https://doi.org/10.11613/BM.2014.003

## Summary

- Use **logistic regression** for yes/no outcomes: `glm(..., family = binomial)`. It fits an **S-curve** that keeps chances between 0% and 100%.
- **Chance** = yeses out of everyone; **odds** = yeses compared with nos (1 for every 3 = 0.33).
- R works in **log odds**, where the model is a straight line. Read the `Estimate` sign; use `exp()` to get **odds ratios**.
- 1 point more **adds** the coefficient to the log odds, which **multiplies** the odds by the OR (odds ratio). OR (odds ratio) > 1 = more likely, < 1 = less likely, 1 = no difference.
- An OR (odds ratio)'s CI (confidence interval) that misses 1 means a real effect. Report **predicted chances** so people understand.
- Assumptions: independent cases, straight line in log odds, enough events (10 per predictor), no extreme multicollinearity. No normality needed.
- To make decisions, pick a **threshold**; weigh **recall** against **precision**; the **AUC** summarizes all thresholds.

::: {.qnext}
**Next chapter:** Chapter 25 shows how to ask when a relationship really means cause and effect.

[Go to Chapter 25 →](24-bias-causation.html)
:::
