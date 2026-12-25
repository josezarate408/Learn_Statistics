

Chapter 13 compared groups defined by **one** factor. Real studies often have more: a program **and** a family background, or a program measured at **several times**. This chapter covers both in seven illustrated pages: **factorial ANOVA** (two factors at once) and **repeated-measures ANOVA** (the same people more than once).

::: {.qnote}
**The whole chapter in one breath:** with two factors, ask three questions: does factor A matter, does factor B matter, and does the effect of A **depend on** B (an **interaction**)? Look at the **plot** first: parallel lines mean no interaction.
:::

::: {.qprev}
Chapter 14 read one predictor at a time. Now: what if the effect of one factor depends on another?
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| t-test | a test that compares means (one group vs a number, or two groups). It gives a *t* value and a p-value. |
| *F* (F value) | the number ANOVA and regression produce: spread between groups ÷ spread within groups. Near 1 = no difference. |
| df (degrees of freedom) | roughly, how much independent information a test has; set by the sample size and the number of groups. You report it in APA. |
| p-value (*p*) | how often luck alone would give a result at least this big if nothing were going on. Small (below .05) = luck is a poor explanation. |
| η² (eta squared) | an effect size: the share of all the spread that the groups explain. |
:::










::: {.qproblem}
**Does the CRMHL program work equally well for first-generation students, and do its effects last over time?** Both are "it depends" questions.
:::




## Page 1: Two factors at once

:::: {.qpage}
::: {.qstep}
A tutoring study: students get **tutoring or not**, and they either **started behind** or were **on track**. Two factors with two levels each make **four cells**: a **2 × 2 design**.

<svg class="qfig" viewBox="0 0 360 190" role="img" aria-label="A 2 by 2 grid of the four cells">
<g font-family="Comic Neue, Comic Relief, sans-serif" font-size="14" text-anchor="middle">
<text x="215" y="20" font-weight="700" fill="#e07b00">Tutoring?</text>
<text x="160" y="44" fill="#646464">no</text><text x="270" y="44" fill="#646464">yes</text>
<text x="40" y="100" font-weight="700" fill="#2f86b8">Started</text><text x="40" y="116" font-weight="700" fill="#2f86b8">…</text>
<text x="85" y="88" fill="#646464" text-anchor="end">on track</text><text x="85" y="148" fill="#646464" text-anchor="end">behind</text>
<rect x="105" y="55" width="110" height="55" rx="10" fill="#fff" stroke="#323232" stroke-width="2"/><rect x="215" y="55" width="110" height="55" rx="10" fill="#fff" stroke="#323232" stroke-width="2"/>
<rect x="105" y="115" width="110" height="55" rx="10" fill="#fff" stroke="#323232" stroke-width="2"/><rect x="215" y="115" width="110" height="55" rx="10" fill="#fff" stroke="#323232" stroke-width="2"/>
<text x="160" y="88">cell 1</text><text x="270" y="88">cell 2</text><text x="160" y="148">cell 3</text><text x="270" y="148">cell 4</text>
</g></svg>
:::

::: {.qwhy}
**Why a factorial (two-way) ANOVA here?**

- ✔ A **number** outcome.
- ✔ **Two grouping factors** at once (tutoring, starting point).
- ✔ We want to know whether one factor's effect **depends on** the other (an interaction), which two separate tests can't tell you.
:::

::: {.qstep}
Why not run two separate studies?

- **Why it helps:** a factorial design answers a third question for free: **does tutoring help some students more than others?** That's called an **interaction**.
:::

::: {.qstep}
The three questions:

- **Main effect of tutoring**: does tutoring help, on average?
- **Main effect of starting point**: do "behind" students score lower, on average?
- **Interaction**: does tutoring's effect **depend on** where students started?
:::



::: {.qback}
Factor 1: condition. Factor 2: generation status. Three questions: does each matter, and does the program's effect depend on generation status?
:::

::: {.qnext}
Two factors, three questions. Next: what an interaction looks like.
:::
::::

<details class="check"><summary>A study crosses 3 teaching methods with 2 class sizes. How many cells?</summary><div>3 × 2 = 6.</div></details>

## Page 2: What an interaction looks like

:::: {.qpage}
::: {.qstep}
Plot the four cell means with one line per group. Three possible results:



![](figures/ch15-p2-1.png)


:::

::: {.qstep}
How to read the lines:

- **Parallel lines** (left): tutoring adds the same 10 points for everyone. **What this means:** no interaction.
- **Lines that converge or cross** (middle, right): the effect of tutoring **depends on** who you are. **What this means:** an interaction.
:::

::: {.qformula}
$$y = \mu + \alpha_A + \beta_B + (\alpha\beta)_{AB} + e$$

| Symbol | Means | In the tutoring study |
|---|---|---|
| $\mu$ | "mu": the overall average | everyone's mean score |
| $\alpha_A$ | main effect of factor A | tutoring vs no tutoring |
| $\beta_B$ | main effect of factor B | behind vs on track |
| $(\alpha\beta)_{AB}$ | the interaction: an extra push only for certain combinations | tutoring helps "behind" students extra |
| $e$ | each student's own leftover difference | noise |
:::

::: {.qnote}
**Think of salt and sugar:** each adds flavor on its own, but how much you like extra sugar *depends on* how salty the dish already is. "It depends" = interaction.
:::



::: {.qback}
Parallel lines would mean the program helps both groups equally; crossing lines would mean "it depends."
:::

::: {.qnext}
We know the picture. Next: a real two-way ANOVA.
:::
::::

<details class="check"><summary>The two lines on an interaction plot cross. What does that tell you?</summary><div>There's an interaction: the effect of one factor depends on the level of the other (even reversing direction).</div></details>

## Page 3: A real two-way ANOVA

:::: {.qpage}
::: {.qstep}
Willingness to seek help by **condition** and **family background**:



![](figures/ch15-p3-1.png)


:::

::: {.qstep}
The lines are nearly **parallel**.

- **What this means:** the program adds about 0.67 points for continuing-generation students and 0.51 for first-generation students: a similar boost for both.
:::

::: {.qstep}
The ANOVA table agrees:

- **Condition:** F(1, 531) = 29.75, p-value < .001. **What this means:** the program matters.
- **Family background:** F (the F-test value) = 2.99, p-value = .085. **What this means:** no clear difference between first-gen and continuing-gen students overall.
- **Interaction:** F = 0.52, p-value = .470. **What this means:** no evidence the program works differently for the two groups.
:::

::: {.qread}


```{.output}
              Df Sum Sq Mean Sq F value   Pr(>F)    
condition      1   47.2   47.19  29.754 7.53e-08 ***
fg             1    4.7    4.73   2.985   0.0846 .  
condition:fg   1    0.8    0.83   0.522   0.4703    
Residuals    531  842.1    1.59                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
65 observations deleted due to missingness
```



| R says | In plain English |
|---|---|
| condition: F = 29.75, Pr = 7.5e-08 | Averaging over family background, the program raised willingness. |
| fg: F = 2.99, Pr = 0.085 | First-gen and continuing-gen students didn't clearly differ overall. |
| condition:fg: F = 0.52, Pr = 0.470 | The program's boost was about the same for both groups (no interaction). |
| Residuals Df = 531 | The second df for every *F*. |

**In APA 7:**

> A 2 (condition) × 2 (generation status) ANOVA showed a main effect of condition, *F*(1, 531) = 29.75, *p* < .001, η²~p~ = .053; no main effect of generation status, *F*(1, 531) = 2.99, *p* = .085; and no interaction, *F*(1, 531) = 0.52, *p* = .470.
:::

<!--THREE-->
::: {.qthree}
**📖 One finding, three steps:** does the program work differently for first-gen students?

[Step 1 · What R gives you first: the interaction's F-test value]{.qthree-s}

In the `condition:fg` row, F (the F-test value) = **0.52**.

- **What this means:** this tests whether the program's effect **changes** depending on family background.
- **The problem:** the number alone doesn't say what the pattern looks like.

[Step 2 · Translate to the p-value]{.qthree-s}

p-value **= .470**.

- **What this means:** a difference in program effects this small could easily happen by luck.
- **Why it helps:** it answers the key question: no evidence the program works differently for the two groups.

[Step 3 · Translate to the four averages]{.qthree-s}

Willingness: control continuing-gen 4.33, control first-gen 4.60, CRMHL continuing-gen 5.00, CRMHL first-gen 5.11.

- **What this means:** the program raised willingness by roughly 0.7 points for continuing-generation students and 0.5 for first-generation students: similar gains.
- **Why it helps:** the averages show what "no interaction" actually looks like: roughly parallel lines.

:::
<!--/THREE-->



::: {.qnote}
**Effect size:** partial η² (eta squared, an effect size) for condition is 0.053: the share of spread it explains, setting the other effects aside. Good news for equity: the program helps first-generation students just as much.
:::

::: {.qformula}
$$\eta^2_p = \frac{SS_{\text{effect}}}{SS_{\text{effect}} + SS_{\text{error}}}$$

| Symbol | Means | Here (condition) |
|---|---|---|
| $\eta^2_p$ | partial eta squared: share explained by one effect, setting the others aside | 0.053 |
| $SS_{\text{effect}}$ | that effect's sum of squares | 47.2 |
| $SS_{\text{error}}$ | the residual (within-cell) sum of squares | 842.1 |
:::



::: {.qback}
The lines are nearly parallel: no interaction (*p* = 0.47).
:::

::: {.qnext}
Real data done. Next: unequal groups, and what to do after a significant interaction.
:::
::::

<details class="check"><summary>The interaction p-value is .52. What can you say?</summary><div>No evidence that the program's effect differs between first-generation and continuing-generation students.</div></details>

## Page 4: Unequal groups and follow-ups

:::: {.qpage}
::: {.qstep}
**The problem:** real cells rarely have equal numbers of students. Then the **order** you list factors in `aov()` changes the answer, because it uses "Type I" sums of squares.

- **The fix:** use `car::Anova(..., type = 2)`, which doesn't care about order.
:::

::: {.qstep}
**If the interaction is significant**, don't stop at the main effects: they'd hide the real story.

- **What to do instead:** test **simple effects**, the effect of one factor **within each level** of the other. `emmeans` does this: "the program's effect for first-gen students" and "for continuing-gen students," separately.
:::

::: {.qnote}
**Rule:** when lines cross, a main effect can be misleading. "Tutoring helps on average" hides "tutoring helps one group and hurts the other."
:::



::: {.qback}
Our cells have unequal sizes, so we'd use Type II sums of squares; with no interaction, simple-effect follow-ups aren't needed.
:::

::: {.qnext}
Groups were separate people. Next: the same people measured over time.
:::
::::

<details class="check"><summary>Why can the order of factors change the results in aov()?</summary><div>With unequal cell sizes, aov() credits shared variance to whichever factor comes first. Type II sums of squares avoid that.</div></details>

## Page 5: The same people over time

:::: {.qpage}
::: {.qstep}
We measured stigma **before**, **after** and **6 months later** for the same 520 students.

- **What this means:** each student is their own comparison, just like the paired t-test.
- **Why it helps:** the big differences between people drop out, so changes over time are easier to see.
:::

::: {.qwhy}
**Why a repeated-measures (mixed) ANOVA here?**

- ✔ The **same students** measured at **three or more** times.
- ✔ Plus a **between-group** factor (CRMHL vs control).
- ✔ The key question is whether the groups **change differently over time**.
:::

::: {.qstep}
First, reshape the data from **wide** (one row per student) to **long** (one row per student per time):

<svg class="qfig" viewBox="0 0 360 170" role="img" aria-label="Wide data with three columns becomes long data with one row per time">
<g font-family="Comic Neue, Comic Relief, sans-serif" font-size="13" text-anchor="middle">
<text x="80" y="18" font-weight="700" fill="#2f86b8">wide</text>
<rect x="10" y="26" width="140" height="22" fill="#e9f3f9"/><text x="30" y="41">id</text><text x="65" y="41">pre</text><text x="100" y="41">post</text><text x="135" y="41">6mo</text>
<text x="30" y="64">1</text><text x="65" y="64">3.0</text><text x="100" y="64">2.5</text><text x="135" y="64">2.6</text>
<path d="M155 60 Q180 60 200 70" fill="none" stroke="#e07b00" stroke-width="2.5" marker-end="url(#ah)"/>
<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#e07b00"/></marker></defs>
<text x="285" y="18" font-weight="700" fill="#e07b00">long</text>
<rect x="220" y="26" width="130" height="22" fill="#fdf1e3"/><text x="240" y="41">id</text><text x="285" y="41">time</text><text x="330" y="41">stigma</text>
<text x="240" y="64">1</text><text x="285" y="64">pre</text><text x="330" y="64">3.0</text>
<text x="240" y="86">1</text><text x="285" y="86">post</text><text x="330" y="86">2.5</text>
<text x="240" y="108">1</text><text x="285" y="108">6mo</text><text x="330" y="108">2.6</text>
<text x="180" y="150" fill="#646464">tidyr::pivot_longer() does this</text>
</g></svg>
:::

::: {.qnote}
**Long format:** one row per measurement. Almost every repeated-measures tool in R wants it.
:::



::: {.qback}
For the time question, we reshape stigma at three time points into long format.
:::

::: {.qnext}
Data in long format. Next: combine groups and time in one design.
:::
::::

<details class="check"><summary>4 students measured 3 times. How many rows in long format?</summary><div>4 × 3 = 12.</div></details>

## Page 6: A mixed design: groups × time

:::: {.qpage}
::: {.qstep}
**Condition** is a between-students factor; **time** is within students. Plot the means:



![](figures/ch15-p6-1.png)


:::

::: {.qstep}
CRMHL stigma went 2.84 → 2.45 → 2.51. Control barely moved: 2.94 → 2.88 → 2.83.

- **What this means:** the lines are **not** parallel: the two groups changed differently over time.
:::

::: {.qstep}
The **condition × time** interaction is the key result: F (the F-test value) = 18.46, p-value < .001.

- **What this means:** the change over time **depends on** the condition. Stigma fell after the program in CRMHL schools and mostly stayed down, while control schools stayed about the same.
- **Why it helps:** this is the direct test of "did the program change stigma, and did it last?" 
:::

::: {.qread}


```{.output}
Anova Table (Type 3 tests)

Response: stigma
               num Df den Df    MSE      F      ges
condition      1.0000 518.00 1.2399 25.333 0.036282
time           1.2754 660.67 0.2907 47.148 0.020522
condition:time 1.2754 660.67 0.2907 18.456 0.008135
                  Pr(>F)    
condition      6.665e-07 ***
time           6.711e-14 ***
condition:time 2.715e-06 ***
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



| R says | In plain English |
|---|---|
| condition | Averaging over time, the groups differ (this mixes before and after, so it's not the main question). |
| time | Averaging over groups, stigma changed over time. |
| condition:time, F = 18.46 | **The key result:** the change over time was different in CRMHL and control schools. |
| num Df, den Df with decimals | The sphericity correction (Greenhouse–Geisser) was applied. |
| ges | Generalized eta squared: an effect size. |

**In APA 7:**

> A 2 (condition) × 3 (time) mixed ANOVA with Greenhouse–Geisser correction showed a condition × time interaction, *F*(1.28, 660.7) = 18.46, *p* < .001: stigma in CRMHL schools fell from 2.84 to 2.45 and was 2.51 at six months, while control schools stayed near 2.88.
:::



::: {.qback}
The condition × time interaction is significant: CRMHL stigma dropped and stayed lower; control didn't change.
:::

::: {.qnext}
Last page: the assumptions and follow-ups for repeated measures.
:::
::::

<details class="check"><summary>In a program evaluation with before/after measures, which effect answers "did the program work"?</summary><div>The condition × time interaction: did the groups change differently over time?</div></details>

## Page 7: Assumptions and follow-ups

:::: {.qpage}
<!--ASSUME-->
::: {.qassume}
**✅ Check the assumptions: factorial and repeated-measures ANOVA**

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

**What it means:** Each student's distance from their cell's mean piles up in a rough bell shape.

**Why it matters:** The F-test p-values assume it; with 120+ students per cell the central limit theorem protects you.

**Check it in R:**

Q-Q plot of the two-way ANOVA's residuals:



```{.r}
ggplot(data.frame(r = resid(fit)), aes(sample = r)) +
  stat_qq(alpha = 0.3) + stat_qq_line(colour = "red")
```



![](figures/ch15-a15b-1.png)



**What we found:** Close to the line.

**If it fails:** Use a rank-based or bootstrap approach.
:::

::: {.qa}
[Equal spreads in every cell (homogeneity of variance)]{.qa-t}

**What it means:** All four condition × generation cells have similar spreads. Unequal spreads are **heteroscedasticity**.

**Why it matters:** The F-test uses one pooled spread. Very unequal spreads, especially with unequal cell sizes, can create false alarms.

**Check it in R:**

**Levene's test** across the four cells:



```{.r}
car::leveneTest(help_intent ~ condition * fg, data = survey)
```



```{.output}
Levene's Test for Homogeneity of Variance (center = median)
       Df F value Pr(>F)
group   3  1.0708  0.361
      531               
```



**What we found:** Levene's p-value is .36: no evidence of unequal spreads.

**If it fails:** Use robust standard errors in a regression version of the model.
:::

::: {.qa}
[Unequal cell sizes are handled]{.qa-t}

**What it means:** Cells hold different numbers of students (here 120 to 180).

**Why it matters:** With unequal cells, the order of the factors changes the usual (Type I) results.

**Check it in R:**

Count the students in each cell:



```{.r}
table(survey$condition, survey$fg)
```



```{.output}
         
          continuing-gen first-gen
  control            152       148
  CRMHL              120       180
```



**What we found:** Unequal, so we used **Type II** sums of squares (`car::Anova(..., type = 2)`), which don't depend on order.

**If it fails:** Use Type II (or Type III with proper contrasts).
:::

::: {.qa}
[Sphericity (repeated measures only)]{.qa-t}

**What it means:** With three or more time points, the changes between every pair of times (before→after, after→6 months, before→6 months) have similar spreads.

**Why it matters:** If some changes are much more variable than others, the F-test acts as if it had more information than it does, and raises false alarms. Like a ruler whose markings are evenly spaced on one end and stretched on the other.

**Check it in R:**

**Mauchly's test** is the classic check, but research shows it's unreliable: it flags harmless departures in big samples, misses real ones in small samples, and breaks down when data aren't normal. Best practice is to look at **epsilon (ε)**, which measures *how much* sphericity is violated (1 = perfect; lower = worse), and apply the correction routinely:



```{.r}
summary(rm_fit)$sphericity.tests
```



```{.output}
               Test statistic    p-value
time                   0.4319 5.5934e-95
condition:time         0.4319 5.5934e-95
```



```{.r}
summary(rm_fit)$pval.adjustments[, c("GG eps", "Pr(>F[GG])")]
```



```{.output}
                  GG eps   Pr(>F[GG])
time           0.6377162 6.710629e-14
condition:time 0.6377162 2.715268e-06
```



**What we found:** **Broken!** The Greenhouse–Geisser epsilon is about 0.64, far below 1, and Mauchly's test agrees. The **Greenhouse–Geisser** correction shrinks the degrees of freedom by that epsilon. Even after the correction, both the time effect and the condition × time interaction stay clearly significant.

**If it fails:** Report the Greenhouse–Geisser-corrected results (afex does this automatically), or use a multilevel model for the repeated measures, which doesn't assume sphericity.
:::

::: {.qverdict}
**Verdict:** the two-way ANOVA's assumptions hold. Sphericity failed for the repeated-measures ANOVA, so we report the corrected results, and the conclusion still stands.
:::

::: {.qrefs}
**📚 Where these rules come from**

- Blanca, M. J., Arnau, J., García-Castro, F. J., Alarcón, R., & Bono, R. (2023). Repeated measures ANOVA and adjusted *F* (the F-test value)-tests when sphericity is violated: Which procedure is best? *Frontiers in Psychology, 14*, 1192453. https://doi.org/10.3389/fpsyg.2023.1192453
- Lumley, T., Diehr, P., Emerson, S., & Chen, L. (2002). The importance of the normality assumption in large public health data sets. *Annual Review of Public Health, 23*, 151–169.
:::
:::

::: {.qstep}
**Follow-ups**: compare time points **within each condition**, with a correction for several tests: `pairs(emmeans(rm_fit, ~ time | condition), adjust = "holm")`.
:::
<!--/ASSUME-->


::: {.qsolved}
**Problem solved:** the program helped first-generation students just as much as continuing-generation students (no interaction), and its effect on stigma lasted: still lower six months later. The sphericity correction was applied, so the conclusion is trustworthy.
:::

::: {.qnext}
Next chapter: every outcome so far was a score. Chapter 16 handles yes/no outcomes with logistic regression.

[Go to Chapter 16 →](16-logistic.html)
:::
::::

<details class="check"><summary>Why does afex print df (degrees of freedom) like 1.86 and 1036.4?</summary><div>It applied the Greenhouse–Geisser correction for sphericity, which shrinks the df (degrees of freedom).</div></details>

## Do it in R



```{.r}
fit <- aov(help_intent ~ condition * fg, data = survey)
summary(fit)
```



```{.output}
              Df Sum Sq Mean Sq F value   Pr(>F)    
condition      1   47.2   47.19  29.754 7.53e-08 ***
fg             1    4.7    4.73   2.985   0.0846 .  
condition:fg   1    0.8    0.83   0.522   0.4703    
Residuals    531  842.1    1.59                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
65 observations deleted due to missingness
```



```{.r}
car::Anova(lm(help_intent ~ condition * fg, data = survey), type = 2)
```



```{.output .warn}
Warning in printHypothesis(L, rhs, names(b)): one or more coefficients in the hypothesis include
     arithmetic operators in their names;
  the printed representation of the hypothesis will be omitted
```



```{.output .warn}
Warning in printHypothesis(L, rhs, names(b)): one or more coefficients in the hypothesis include
     arithmetic operators in their names;
  the printed representation of the hypothesis will be omitted
```



```{.output .warn}
Warning in printHypothesis(L, rhs, names(b)): one or more coefficients in the hypothesis include
     arithmetic operators in their names;
  the printed representation of the hypothesis will be omitted
```



```{.output}
Anova Table (Type II tests)

Response: help_intent
             Sum Sq  Df F value    Pr(>F)    
condition     44.29   1 27.9270 1.842e-07 ***
fg             4.73   1  2.9850   0.08462 .  
condition:fg   0.83   1  0.5219   0.47035    
Residuals    842.10 531                      
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



```{.r}
rm_fit <- afex::aov_ez(id = "student_id", dv = "stigma", data = long,
                       within = "time", between = "condition")
```



```{.output .msg}
Contrasts set to contr.sum for the following variables: condition
```



```{.r}
rm_fit
```



```{.output}
Anova Table (Type 3 tests)

Response: stigma
          Effect           df  MSE         F  ges p.value
1      condition       1, 518 1.24 25.33 *** .036   <.001
2           time 1.28, 660.67 0.29 47.15 *** .021   <.001
3 condition:time 1.28, 660.67 0.29 18.46 *** .008   <.001
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '+' 0.1 ' ' 1

Sphericity correction method: GG 
```



::: {.box .code}
Here's what each part does:

- `condition * fg` fits both main effects **and** their interaction (`condition:fg`).
- `car::Anova(..., type = 2)` gives Type II sums of squares, safe when cells have unequal sizes.
- `afex::aov_ez()` runs a repeated-measures (here mixed) ANOVA on long data: `id` names the person, `dv` the outcome, `within` the repeated factor, `between` the group factor. It applies the sphericity correction for you.
:::

## Reading the output and writing it in APA 7





### Reading a two-way ANOVA table



```{.r}
summary(fit)
```



```{.output}
              Df Sum Sq Mean Sq F value   Pr(>F)    
condition      1   47.2   47.19  29.754 7.53e-08 ***
fg             1    4.7    4.73   2.985   0.0846 .  
condition:fg   1    0.8    0.83   0.522   0.4703    
Residuals    531  842.1    1.59                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
65 observations deleted due to missingness
```



The table has one row per effect. Read **the interaction first** (`condition:fg`): if it's significant, the main effects need to be interpreted with care, because the effect of one factor depends on the other. Here it isn't (*p* = .47), so the main effects can be read on their own. The `.` beside `fg` marks a *p* between .05 and .10; it's not a significance level to report.

Every effect is tested against the same `Residuals` row, so each *F* has the same second df (531).

::: {.box .apa}
A 2 (condition: control, CRMHL) × 2 (family background: continuing-generation, first-generation) ANOVA on willingness to seek help showed a main effect of condition, *F*(1, 531) = 29.75, *p* < .001, η²~p~ = .053. Neither the main effect of family background, *F*(1, 531) = 2.99, *p* = .085, η²~p~ = .006, nor the interaction, *F*(1, 531) = 0.52, *p* = .470, η²~p~ = .001, was significant.
:::

APA describes a factorial design by listing each factor's number of levels with "×" (a multiplication sign, not the letter x), followed by the factor names in parentheses.

### Reading `afex` mixed-ANOVA output



```{.r}
rm_fit
```



```{.output}
Anova Table (Type 3 tests)

Response: stigma
          Effect           df  MSE         F  ges p.value
1      condition       1, 518 1.24 25.33 *** .036   <.001
2           time 1.28, 660.67 0.29 47.15 *** .021   <.001
3 condition:time 1.28, 660.67 0.29 18.46 *** .008   <.001
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '+' 0.1 ' ' 1

Sphericity correction method: GG 
```



| What R prints | What it means | In APA |
|---|---|---|
| `Anova Table (Type 3 tests)` | How the sums of squares were split (Type III) | Mention in the method if your field expects it |
| `df 1.28, 660.67` | Degrees of freedom **after** the Greenhouse–Geisser correction (that's why they have decimals) | *F*(1.28, 660.67) |
| `MSE` | Mean squared error for that effect | Optional |
| `F` with `***` | The *F* ratio | *F* = 18.46; drop the stars |
| `ges` | Generalized eta squared, the effect size for designs with repeated measures | η²~G~ = .008 |
| `p.value <.001` | Already formatted APA-style | *p* < .001 |
| `Sphericity correction method: GG` | Greenhouse–Geisser was used | Say so in the write-up |

::: {.box .apa}
A 2 (condition) × 3 (time: before, after, 6-month follow-up) mixed ANOVA with Greenhouse–Geisser correction showed a significant condition × time interaction for stigma, *F*(1.28, 660.67) = 18.46, *p* < .001, η²~G~ = .008. Stigma remained stable in control schools but fell after the program in CRMHL schools and stayed below baseline at the six-month follow-up.
:::

::: {.box .mistake}
Report the **corrected** df when you use Greenhouse–Geisser. Writing *F*(2, 1036) when the correction gave *F*(1.28, 660.67) tells readers you used the uncorrected test.
:::

### What the numbers mean in plain words



::: {.box .analogy}
An interaction is a **difference between differences**. Imagine a fertilizer that adds 5 inches to plants in the sun and 1 inch in the shade. The interaction is 5 − 1 = 4 inches: how much the fertilizer's effect **changes** from one setting to the other.

**Remember:** to read an interaction, find the effect in each group, then compare the effects.
:::

::: {.box .meaning}
Here's each part of the two-way and mixed designs, decoded:

| Number | Plain-English meaning |
|---|---|
| Program effect, continuing-generation | CRMHL − control = 5.00 − 4.33 = 0.67 points higher willingness. |
| Program effect, first-generation | 5.11 − 4.60 = 0.51 points higher willingness. |
| Interaction = difference of those effects | 0.67 − 0.51 = 0.16 points. The program helped both groups by a similar amount, which is why the interaction wasn't significant (*p* = .470). |
| Main effect of condition | Averaging over family background, CRMHL students were more willing to seek help. Safe to say **because** the interaction was small. |
| η²~p~ = .053 for condition | Condition explains about 5% of the variation left over after family background is accounted for. |
| Mixed ANOVA interaction | Stigma in control schools: 2.94 → 2.88 → 2.83. In CRMHL schools: 2.84 → 2.45 → 2.51. The significant condition × time interaction means these two paths differ: CRMHL dropped, control barely moved. |
:::

::: {.box .mistake}
When an interaction **is** significant, don't report a main effect on its own as "the program works." The honest summary is "it depends": give the effect separately for each group (the simple effects).
:::

::: {.box .readmore}
- [H.-Y. Kim (2014b)](https://doi.org/10.5395/rde.2014.39.2.143) shows why running a separate one-way ANOVA for each group misses interactions, and how a model with an interaction term differs from one with main effects only.
- [Lakens (2013)](https://doi.org/10.3389/fpsyg.2013.00863) explains partial η² and how effect sizes differ when the same people are measured repeatedly.

**Use them to read:** the interaction row (`condition:fg`) first, then the main effects and their effect sizes.
:::

### Practice

::: {.box .worked}
Practice data: average test scores in a 2 × 2 tutoring study. On track: **no tutoring 71, tutoring 81**. Started behind: **no tutoring 56, tutoring 76**. (Two students per cell; scores within each cell are 1 point either side of the mean.)

**Problem.** Write the results for the tutoring study.

**Answer:** "A 2 (tutoring) × 2 (starting level) ANOVA showed main effects of tutoring, *F*(1, 4) = 225.00, *p* < .001, and starting level, *F*(1, 4) = 100.00, *p* < .001, qualified by an interaction, *F*(1, 4) = 25.00, *p* = .007. Tutoring raised scores by 20 points for students who started behind and by 10 points for students on track."
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

Kim, H.-Y. (2014b). Statistical notes for clinical researchers: Two-way analysis of variance (ANOVA)—exploring possible interaction between factors. *Restorative Dentistry & Endodontics, 39*(2), 143–147. https://doi.org/10.5395/rde.2014.39.2.143

Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology, 4*, Article 863. https://doi.org/10.3389/fpsyg.2013.00863

## Summary

- **Factorial ANOVA** tests two or more factors at once: a **main effect** for each, plus their **interaction**.
- An **interaction** means the effect of one factor **depends on** the other; in a plot, the lines aren't parallel. Interpret it before main effects.
- **Partial eta squared** is the usual effect size; failing to find an interaction is not proof there isn't one.
- With **unbalanced** cells, Type I, II and III SS can differ; say which you used (Type II is a good default without an interaction).
- Follow up interactions with **simple effects** (`emmeans`).
- **Repeated-measures ANOVA** uses each person as their own control; data must be in **long format**.
- A **mixed** design has within- and between-subjects factors; its key test is usually the interaction.
- Check **sphericity** and use the **Greenhouse–Geisser** correction. The **Friedman test** is the rank-based alternative.
