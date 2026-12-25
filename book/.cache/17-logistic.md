
Some outcomes aren't scores; they're **yes or no**. Did the student go to the counselor? Did they pass the class? For a yes/no outcome we use **logistic regression**. This chapter explains it in eight illustrated pages. Read the numbered steps in order, like a comic.

::: {.qnote}
**The whole chapter in one breath:** logistic regression tells you **how likely a "yes" is**. From R's output you need two things: the **odds ratio** (above 1 = more likely, below 1 = less likely) and the **predicted chance** (a percentage you can tell people).
:::

::: {.qprev}
Chapter 15 finished the models for scores. Now the outcome is yes or no: did the student seek help?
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

## Page 1: Why a straight line fails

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
A <span class="k-no">straight line</span> (grey) keeps going forever.

- **The problem:** it predicts impossible chances: **below 0%** for students with little tutoring and **above 100%** for students with a lot.
- **The fix:** the <span class="k-yes">S-curve</span> (orange) bends so it always stays between 0% and 100%.



![](figures/ch17-o16_p1-1.png)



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

## Page 2: Chance and odds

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
:::

::: {.qstep}
Think of a team's **win–loss record**. "Won 25% of games" is the chance. "1 win for every 3 losses" is the odds. Same team, two ways to say it.

| Chance | Odds | In words |
|---|---|---|
| 25% | 0.33 | 1 yes for every 3 no |
| 50% | 1 | 1 yes for every 1 no (even) |
| 75% | 3 | 3 yes for every 1 no |

- **What this means:** odds of 1 = even; above 1 = more yeses than nos; below 1 = more nos.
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

## Page 3: Three ways to say the same thing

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
- <span class="k-log">Log odds</span> can be **any number**, positive or negative. **Why it helps:** on that scale a **straight line** works, just like ordinary regression (Chapter 14). R fits the straight line there, then bends it back into the S-curve for chances.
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

## Page 4: One finding, three steps

:::: {.qpage}
::: {.qstep}
Meet three control students with the same family support: **Maria** has stigma 2, **Jay** 3, **Sam** 4. Let's follow **one finding**, the effect of **one extra point of stigma**, through all three scales.
:::

::: {.qstep}
**What R gives you first: <span class="k-log">log odds</span>**

In `summary(fit)`, the slope for `stigma_pre` is **−0.30**.

- **What this means:** each extra point of stigma **lowers the log odds** of seeking help by 0.30, every single time, like a straight staircase:



![](figures/ch17-o16_p4a-1.png)



- **The problem:** nobody thinks in log odds. The minus sign tells you "less likely," but you can't picture what "−0.30 log odds" looks like in real life.
:::

::: {.qstep}
**Then translate to <span class="k-odds">odds</span>: the odds ratio**

Run `exp(coef(fit))`. R takes e^−0.30^, which equals **0.74**.

- **What this means:** for every extra point of stigma, a student's **odds** of seeking help are **multiplied by 0.74**, that is, about **26% lower**.
- **Why it helps:** "each point of stigma cuts the odds of seeking help by about a quarter" is much clearer than talking about log odds.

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
:::

</details>

::: {.qstep}
**Finally, translate to <span class="k-chance">chances</span>: predicted probabilities**

Odds still aren't everyday percentages, so ask R for chances: `predict(fit, type = "response")`.

- **What this means:** Maria (stigma 2) has a **30%** chance of seeking help, Jay (3) **24%**, and Sam (4) **19%**.
- **Why it helps:** everyone understands percentages. This is the version you tell a principal or a parent.
- **Watch out:** the drops get smaller as the curve flattens toward 0%, so never say "each point lowers the chance by X%." Compare real students instead.



![](figures/ch17-o16_p4b-1.png)


:::

::: {.qnote}
**Why is Jay lower if his stigma is higher?** The coefficient is **negative**, so stigma and help-seeking move in **opposite** directions. Students who hold more negative beliefs about mental health are less likely to ask for help.
:::

::: {.qback}
Each extra point of baseline stigma lowers the odds by about 26%.
:::

::: {.qnext}
Number predictors done. Next: comparing two groups.
:::
::::

<details class="check"><summary>The stigma odds ratio is 0.74. What happens to the odds for 1 point more stigma? For 2 points more?</summary><div>1 point: odds × 0.74 (26% lower). 2 points: multiply twice, 0.74 × 0.74 = 0.55 (45% lower), not 52%.</div></details>

## Page 5: Comparing two groups

:::: {.qpage}
::: {.qstep}
**Ana** goes to a CRMHL school; **Leo** goes to a control school. Same stigma (3), same family support.

**What R gives you first:** `conditionCRMHL` = **0.64** in log odds.

- **What this means:** plus, so CRMHL students are more likely to seek help. Control is the **reference group**, so the number compares CRMHL **with** control.
:::

::: {.qstep}
**Then translate to odds:** e^0.64^ = **1.90**.

- **What this means:** Ana's odds are Leo's odds **× 1.90**, about 90% higher, and that gives her the higher chance:



![](figures/ch17-o16_p5-1.png)



:::

::: {.qstep}
**Finally, translate to chances:** **24%** for Leo versus **37%** for Ana.

- **Why it helps:** this is the version people understand.
- **Watch out:** an odds ratio of 1.90 does **not** mean "1.9 times as likely." Ana's chance is about 1.6 times Leo's.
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
We have odds ratios. Next: are they real?
:::
::::

<details class="check"><summary>If R had used CRMHL as the reference group, would the odds ratio be bigger or smaller than 1?</summary><div>Smaller: 1 ÷ 1.90 = 0.53. Control students' odds would be 0.53 times CRMHL students' odds. Same finding, told from the other side.</div></details>

## Page 6: Is the effect real?

:::: {.qpage}
::: {.qstep}
Each odds ratio comes with a **95% confidence interval**: the range of odds ratios that fit the data. The key number is **1**.

- **What 1 means:** "no difference": the odds are multiplied by 1, so they don't change.
:::

::: {.qstep}
- **If the interval doesn't touch 1:** the effect is statistically significant (p-value below .05).
- **If it crosses 1:** the data can't tell "more likely" from "less likely." 



![](figures/ch17-o16_p6-1.png)



:::


::: {.qstep}
Here CRMHL ([1.32, 2.74]) and stigma ([0.58, 0.96]) miss 1. Family support ([0.85, 1.43]) crosses 1.

- **What this means:** the program and stigma clearly matter; we can't say family support does once the other two are in the model.
:::

::: {.qnote}
**Two more tests you'll see:** each coefficient's `z value` and `Pr(>|z|)` in `summary()` test the same question as the CI (confidence interval). And `anova(small_model, big_model, test = "Chisq")` (a likelihood-ratio test) asks whether adding predictors improves the model. Logistic regression has no true *R*²; "pseudo-*R*²" values are rough guides only.
:::



::: {.qback}
The CRMHL and stigma odds ratios have CIs that miss 1; family support's doesn't.
:::

::: {.qnext}
Effects are real. Next: check the assumptions.
:::
::::

<details class="check"><summary>An odds ratio is 1.40 with 95% CI (confidence interval) [0.90, 2.18]. Is it significant?</summary><div>No: the interval includes 1, so the data are consistent with no difference.</div></details>

## Page 7: Check the assumptions

:::: {.qpage}
<!--ASSUME-->
::: {.qassume}
**✅ Check the assumptions: logistic regression**

::: {.qa}
[A yes/no outcome]{.qa-t}

**What it means:** The outcome has exactly two categories, coded 1 (yes) and 0 (no).

**Why it matters:** Logistic regression models the chance of "yes." With more categories you need a different model.

**Check it in R:**



```{.r}
table(d$sought_help)
```



```{.output}

  0   1 
385 179 
```



**What we found:** Only 0s and 1s.

**If it fails:** Three or more ordered categories: ordinal regression. Unordered: multinomial regression.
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
[Straight line on the log-odds scale]{.qa-t}

**What it means:** Each number predictor changes the log-odds (the model's internal scale) at a steady rate.

**Why it matters:** If the real pattern curves, the odds ratio misdescribes the effect, too strong in one range and too weak in another.

**Check it in R:**

The **Box–Tidwell test** adds a "bend" term (x × log x) for each number predictor. A significant bend = not linear.



```{.r}
db <- d
db$s_bend <- db$stigma_pre * log(db$stigma_pre)
db$f_bend <- db$family_support * log(db$family_support)
bt <- glm(sought_help ~ condition + stigma_pre + family_support + s_bend + f_bend,
          family = binomial, data = db)
round(coef(summary(bt))[c("s_bend", "f_bend"), ], 3)
```



```{.output}
       Estimate Std. Error z value Pr(>|z|)
s_bend    0.199      0.682   0.292    0.770
f_bend    0.314      0.927   0.339    0.735
```



**What we found:** Neither bend term is significant (p-values .77 and .73), so the straight-line assumption holds. Two cautions: Box–Tidwell only works with positive values (ours start at 1 and 1.3), and it can miss small bends. A more flexible check is to fit a curve (a spline) and compare.

**If it fails:** Add a curve term or split the predictor into groups.
:::

::: {.qa}
[Enough yes and no cases]{.qa-t}

**What it means:** A popular rule of thumb: at least **10 of the rarer outcome per predictor** ("events per variable"). Treat it as a rough guide only: simulation research found weak support for the exact number 10, and total sample size and separation (a predictor that perfectly splits yes from no) matter too.

**Why it matters:** Too few events and the odds ratios become huge and unstable, like judging a basketball player from three shots.

**Check it in R:**

Count the rarer outcome (above): it's the 1s.

**What we found:** 179 students sought help, for 3 predictors: about 60 per predictor.

**If it fails:** Use fewer predictors or penalized (Firth) logistic regression.
:::

::: {.qa}
[No multicollinearity]{.qa-t}

**What it means:** The predictors aren't near-copies of each other.

**Why it matters:** Overlapping predictors make each odds ratio unstable, because the model can't tell which one deserves the credit.

**Check it in R:**



```{.r}
car::vif(fit)
```



```{.output}
     condition     stigma_pre family_support 
      1.002408       1.038780       1.039510 
```



**What we found:** All VIFs are about 1.0.

**If it fails:** Drop or combine overlapping predictors.
:::

::: {.qa}
[No overly influential students]{.qa-t}

**What it means:** No single student changes the results much.

**Why it matters:** One unusual student can tilt the curve.

**Check it in R:**



```{.r}
max(cooks.distance(fit))
```



```{.output}
[1] 0.01148387
```



**What we found:** The biggest Cook's distance is about 0.01, far below 1.

**If it fails:** Check for data errors; report results with and without the student.
:::

::: {.qverdict}
**Verdict:** logistic regression's assumptions hold. **Not needed here:** unlike ordinary regression, logistic regression does **not** assume normal residuals or equal spread (homoscedasticity).
:::

::: {.qrefs}
**📚 Where these rules come from**

- van Smeden, M., de Groot, J. A. H., Moons, K. G. M., Collins, G. S., Altman, D. G., Eijkemans, M. J. C., & Reitsma, J. B. (2016). No rationale for 1 variable per 10 events criterion for binary logistic regression analysis. *BMC Medical Research Methodology, 16*, 163. https://doi.org/10.1186/s12874-016-0267-3
- O'Brien, R. M. (2007). A caution regarding rules of thumb for variance inflation factors. *Quality & Quantity, 41*(5), 673–690. https://doi.org/10.1007/s11135-006-9018-6
:::
:::
<!--/ASSUME-->


::: {.qback}
We have plenty of students who sought help for three predictors.
:::

::: {.qnext}
Last page: turn chances into decisions.
:::
::::

<details class="check"><summary>200 students, 25 sought help, and you want 6 predictors. Enough?</summary><div>No. 10 × 6 = 60 events needed; 25 events supports about 2 predictors.</div></details>

## Page 8: From chances to decisions



:::: {.qpage}
::: {.qstep}
A school might use the model to **flag** students for a counselor. Pick a **threshold**: flag everyone whose predicted chance is at least 30%. Each dot below is a student:



![](figures/ch17-o16_p8-1.png)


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
**Move the threshold** and you trade one for the other.

- **What this means:** lower it and you catch more (recall up) but get more false alarms (precision down), like turning up a baby monitor.
- **The AUC** sums up every threshold at once: it's the chance the model ranks a random help-seeker above a random non-seeker. 0.5 is a coin flip and 1.0 is perfect; ours is **0.62**. **What this means:** the model is better than guessing, but only modestly.
:::

::: {.qnote}
**Be fair and honest:** test the model on students it wasn't fitted to, and check that its mistakes don't fall more on some groups of students than others.
:::



::: {.qsolved}
**Problem solved:** yes. Holding stigma and family support constant, CRMHL raised a typical student's chance of seeking help from about 24% to 37% (OR (odds ratio) = 1.90, 95% CI (confidence interval) [1.32, 2.74]).
:::

::: {.qnext}
Next chapter: all these models find relationships. Chapter 17 asks when a relationship means one thing causes another.

[Go to Chapter 17 →](17-bias-causation.html)
:::
::::

<details class="check"><summary>Missing a student who needs support is worse than an extra check-in. Should the school raise or lower the threshold?</summary><div>Lower it: more students get flagged, so fewer are missed (higher recall), at the cost of more false alarms.</div></details>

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
- `table()` crosses the flags with what really happened: the confusion matrix from Page 8.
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

