
Does the CRMHL program work equally well for first-generation and continuing-generation students? To answer, you need **two** grouping variables at once. **Two-way ANOVA** tests each one, and whether their effects **combine** or **interact**.

::: {.qnote}
**The whole chapter in one breath:** a two-way ANOVA splits the spread between groups into three parts: factor A, factor B and the **A × B interaction**. An interaction means one factor's effect **depends on** the other. Follow up with simple effects, read the interaction graph, and report partial η².
:::

::: {.qprev}
Chapters 15 and 16 compared groups defined by one variable. Chapter 17 crosses two variables.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| factor | a grouping variable (condition; family background). |
| level | one group within a factor (control or CRMHL). |
| main effect | a factor's overall effect, averaging over the other factor. |
| interaction (A × B) | when one factor's effect depends on the level of the other. |
| simple effect | one factor's effect within one level of the other factor. |
| partial η² | the share of spread a factor explains, ignoring the other factors. |
:::

::: {.qproblem}
**Does the program help first-generation students as much as continuing-generation students?** We'll test both factors and their interaction, then read the graph.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** Does the program's effect on willingness to seek help depend on whether a student is first-generation?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `first_gen`: whether the student is first-generation (parents did not go to college). *Coded:* TRUE or FALSE
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition |first_gen | help_intent|
|:----------|:---------|:---------|-----------:|
|ID001      |control   |TRUE      |           4|
|ID002      |control   |FALSE     |           5|
|ID003      |control   |FALSE     |          NA|
|ID004      |control   |TRUE      |           4|
|ID061      |CRMHL     |TRUE      |           5|
|ID062      |CRMHL     |TRUE      |           5|
|ID063      |CRMHL     |FALSE     |           3|
|ID064      |CRMHL     |FALSE     |           7|


:::

::: {.qroad}
**The steps in this chapter.** Here's the order you'll work in for two-way ANOVA:

1. **Name your variables:** `help_intent` (numeric outcome); `condition` (factor 1); `fg` (factor 2). *(Page 1)*
2. **Look at the data before fitting anything:** both factors are categories, with separate students in every combination; similar spread in every combination; unequal cell sizes?; each student counted once (independence). *(Pages 6, 8)*
3. **Fit the model** in R. You need it first, because the next checks are run on the fitted model. *(Pages 6, 7)*
4. **Check the fitted model:** roughly normal residuals. *(Page 10)*
5. **Read the results:** only once the checks pass (or you've switched to the fix they point to). *(Pages 3, 7)*
6. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Pages 9, 10)*
7. **Write it up.** *(Page 10)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

::: {.qwords}
**New words on this page**

- **Factor:** In ANOVA, a grouping variable like condition or gender.
:::

## Page 1: Idea · Two factors at once

::: {.qwords}
**New words on this page**

- **Main effect:** The effect of one factor averaged over the other factors.
:::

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
Why not run two separate studies? This helps because a factorial design answers a third question for free: **does tutoring help some students more than others?** That's called an **interaction**.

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

## Page 2: Idea · What an interaction looks like

::: {.qwords}
**New words on this page**

- **Level:** One of the groups within a factor, like 'control' or 'CRMHL'.
:::

:::: {.qpage}
::: {.qstep}
Plot the four cell means with one line per group. Three possible results:



![An interaction: tutoring helps one group of students more than the other.](figures/ch15-o15_p2-1.png)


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

**In plain English:** Your score = the overall average + a nudge for your level of factor A + a nudge for factor B + an extra nudge for your particular combination + whatever's left (error).

**Does R calculate this for you?** R fits this model for you: `aov(y ~ A * B)` estimates every piece. This formula just describes what the model contains.
:::

::: {.qnote}
**Think of salt and sugar:** each adds flavor on its own, but how much you like extra sugar *depends on* how salty the dish already is. "It depends" = interaction.
:::



::: {.qback}
Parallel lines would mean the program helps both groups equally; crossing lines would mean "it depends."
:::

::: {.qnext}
Interactions show up as lines that aren't parallel. Next: the common interaction patterns side by side, and the graph for our own data.
:::
::::

<details class="check"><summary>The two lines on an interaction plot cross. What does that tell you?</summary><div>There's an interaction: the effect of one factor depends on the level of the other (even reversing direction).</div></details>

## Page 3: Step 5 · Reading interaction graphs

:::: {.qpage}
::: {.qstep}
**Why graphs?** Interactions are much easier to see than to read from a table. An **interaction graph** puts one factor on the x-axis and draws a separate line for each **level** (group) of the other. The key is whether the lines are **parallel**.



![Four common interaction patterns.](figures/ch15-n14_patterns-1.png)


:::

::: {.qstep}
How to read each pattern:

- **A, parallel lines:** the program adds the same amount for both groups. **No interaction.**
- **B, same direction, different steepness:** the program helps both, but one group more. An interaction (**ordinal**).
- **C, lines cross:** the program helps one group and hurts the other. A **crossover** (disordinal) interaction. Here the main effects alone would be badly misleading.
- **D, one flat line:** the program helps only one group.

Think of it like sunscreen and skin type. If sunscreen cuts sunburn by the same amount for everyone, the lines are parallel. If it helps fair-skinned people much more, the lines spread apart: the effect of sunscreen **depends on** skin type.

:::

::: {.qstep}
**Plots in factorial ANOVA**, for our data:



```{.r}
ggplot(survey, aes(condition, help_intent, colour = fg, group = fg)) +
  stat_summary(fun = mean, geom = "line", linewidth = 1.2) +
  stat_summary(fun.data = mean_cl_normal, geom = "pointrange", position = position_dodge(0.1)) +
  scale_colour_manual(values = c(blue, orange)) + labs(x = NULL, y = "Mean willingness", colour = NULL)
```



![Mean willingness by condition and family background. The nearly parallel lines suggest no interaction.](figures/ch15-n14_plot-1.png)



In the code, `colour = fg, group = fg` draws one line per family background. The first `stat_summary()` joins the means with lines; the second adds each mean's confidence interval, and `position_dodge(0.1)` nudges the two groups' bars sideways so they don't hide each other. Close to pattern A: nearly parallel lines, matching the non-significant interaction. Be careful, though: judge interactions with the test, not just the picture; lines that look a little apart can easily be luck.

:::
::: {.qnext}
We can see an interaction. Next: how a two-factor ANOVA is built as a regression, so the interaction becomes a number we can test.
:::
::::

<details class="check"><summary>The lines in an interaction plot cross in an X. What kind of interaction is that, and why does it matter?</summary><div>A crossover (disordinal) interaction: the effect reverses between groups, so the main effects alone would mislead.</div></details>

## Page 4: Idea · Two-way ANOVA as regression

:::: {.qpage}
::: {.qstep}
**Factorial designs.** A **factor** is a grouping variable, like condition (control or CRMHL) or family background (continuing-gen or first-gen). Crossing two factors makes every combination a **cell**: 2 conditions × 2 backgrounds = 4 cells. Here, every student is in exactly one cell, so it's an **independent factorial design**.
:::

::: {.qstep}
**An example with two independent variables.** Code each factor as 0/1 and add a third column: their **product**, the **interaction term**.

| Cell | CRMHL (A) | first-gen (B) | A × B |
|---|---|---|---|
| control, continuing-gen | 0 | 0 | 0 |
| control, first-gen | 0 | 1 | 0 |
| CRMHL, continuing-gen | 1 | 0 | 0 |
| CRMHL, first-gen | 1 | 1 | 1 |

willingness = b~0~ + b~1~A + b~2~B + b~3~(A × B) + error

- **Why a product?** A × B is 1 only for students who are **both** in CRMHL **and** first-gen. Its coefficient captures anything special about that combination: the extra boost (or shortfall) that the two factors don't explain separately.

:::

::: {.qstep}


```{.r}
round(coef(lm(help_intent ~ condition * fg, data = survey)), 3)
```



```{.output}
               (Intercept)             conditionCRMHL 
                     4.333                      0.667 
               fgfirst-gen conditionCRMHL:fgfirst-gen 
                     0.267                     -0.159 
```



In the code, `condition * fg` means "condition, family background **and** their interaction" (`fg` is our family-background factor). `coef()` prints the four coefficients.

- **b~0~** (intercept): the control, continuing-gen mean.
- **b~1~** (`conditionCRMHL`): the program effect **for continuing-gen students**.
- **b~2~** (`fgfirst-gen`): the background difference **in control schools**.
- **b~3~** (the interaction): how much **more** (or less) the program helps first-gen students than continuing-gen students. Here it's small (−0.16).
- **Extending the model:** more factors add more columns and more products (Chapter 18 adds a third factor).

:::
::: {.qnext}
Next: how the two-way ANOVA splits the spread into pieces, one for each question.
:::
::::

<details class="check"><summary>In the regression version of a 2 × 2 ANOVA, which coefficient tests the interaction?</summary><div>The coefficient for the product term (A × B).</div></details>

## Page 5: Idea · Behind the scenes: splitting the spread

:::: {.qpage}


::: {.qstep}
**A page about what happens inside.** Like one-way ANOVA (Chapter 15), a two-way ANOVA splits all the differences between students into pieces, one for each question. We'll use a tiny made-up example so you can see the pieces clearly.

A small example: 16 students, tutoring (no/yes) × prior achievement (low/high), 4 per cell. Cell means: low/no 50, low/yes 60, high/no 70, high/yes 90.

**Total sum of squares (SS~T~):** every score's squared distance from the grand mean (67.5): **3532**. **What this means:** all the spread there is to explain.
:::

::: {.qstep}
**The model sum of squares (SS~M~):** each **cell** mean's squared distance from the grand mean, times the cell size: **3500**. In a two-way ANOVA it splits into three pieces:

- **SS~A~ (tutoring):** how far the tutoring means are from the grand mean: 900.
- **SS~B~ (prior):** how far the prior-achievement means are: 2500.
- **SS~A×B~ (interaction):** whatever cell differences are left after the two main effects (the part that only makes sense by looking at the **combination** of the two factors): 100.

:::

::: {.qstep}
**The residual sum of squares (SS~R~):** each student's distance from their **own cell's** mean: 32. **What this means:** differences the model can't explain.

Think of it like splitting a restaurant bill. The total (SS~T~) is divided into what each person ordered (each effect) plus a leftover tip that nobody claims (the residual).

**The F-ratios:** divide each SS by its df (degrees of freedom) to get a mean square, an average amount of spread, then divide by the residual mean square:



```{.r}
summary(aov(score ~ tutoring * prior, data = toy2))
```



```{.output}
               Df Sum Sq Mean Sq F value   Pr(>F)    
tutoring        1    900   900.0   337.5 3.75e-10 ***
prior           1   2500  2500.0   937.5 9.24e-13 ***
tutoring:prior  1    100   100.0    37.5 5.15e-05 ***
Residuals      12     32     2.7                     
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



All three effects are large here. Tutoring helps, prior achievement matters, and tutoring helps the high-prior group **more** (10 points vs 20), which is the interaction.

:::

::: {.qformula}
$$SS_T = SS_A + SS_B + SS_{A \times B} + SS_R, \qquad F_A = \frac{SS_A / df_A}{SS_R / df_R}$$

| Symbol | Means | Here |
|---|---|---|
| $df_A$, $df_B$ | levels − 1 for each factor | 1 and 1 |
| $df_{A \times B}$ | $df_A \times df_B$ | 1 |
| $df_R$ | people − number of cells | 16 − 4 = 12 |

**In plain English:** All the spread gets split into four piles: factor A's, factor B's, the interaction's, and the leftover. Each F compares one pile with the leftover pile.

**Does R calculate this for you?** Yes: `summary(aov(y ~ A * B))` (or `car::Anova()` for unequal groups) prints each SS, df, F and p-value.
:::
::: {.qnext}
We know what each piece means. Next: the routine for running it in R.
:::
::::

<details class="check"><summary>In a 3 × 2 design, how many degrees of freedom does the interaction have?</summary><div>(3 − 1) × (2 − 1) = 2.</div></details>

## Page 6: Steps 1–3 in R: data, contrasts and fitting

::: {.qwords}
**New words on this page**

- **Simple effect:** The effect of one factor within just one level of another, used to unpack an interaction.
:::

:::: {.qpage}
::: {.qstep}
**Packages:** **car** (`Anova()` for Type II/III sums of squares), **emmeans** (simple effects and follow-ups), **ggplot2** (interaction plots).

**General procedure:**

1. **Enter the data:** long format, with one factor column per factor and one score column.
2. **Explore:** cell means, SDs and sizes, and an interaction plot.
3. **Choose contrasts** (and sums of squares type).
4. **Fit the model** with `*` between the factors (main effects **and** interaction).
5. **Check the fitted model:** residuals roughly normal and similar spread in every cell (Page 10 has the fixes). Do this before reading any results.
6. **Interpret** the interaction first, then the main effects.
7. **Follow up** with simple effects or post hoc tests, and **report**.
:::

::: {.qstep}
**Exploring the data.** `group_by(condition, fg)` makes one group for each cell, and `summarise()` gives each cell's number of students (`n()`) and mean willingness:



```{.r}
survey |>
  group_by(condition, fg) |>
  summarise(n = n(), mean = mean(help_intent, na.rm = TRUE), .groups = "drop")
```



```{.output}
# A tibble: 4 × 4
  condition fg                 n  mean
  <fct>     <fct>          <int> <dbl>
1 control   continuing-gen   152  4.33
2 control   first-gen        148  4.6 
3 CRMHL     continuing-gen   120  5   
4 CRMHL     first-gen        180  5.11
```



CRMHL means are higher in both backgrounds, and the cells have unequal sizes, which matters for the next point.

:::

::: {.qstep}
**Choosing contrasts and sums of squares.** This is a technical point, so here's the gist: when cells have different numbers of students, the two factors overlap a little, and there's more than one way to split the spread between them. The "type" of sums of squares is which way you choose. With unequal cells, the order of factors changes R's default (Type I) results. Two safe options:

- **Type II** (`car::Anova(fit, type = 2)`): tests each main effect after the other, assuming no interaction. Good when the interaction isn't significant.
- **Type III** (`car::Anova(fit, type = 3)`): tests each effect after **all** others; requires **sum-to-zero contrasts**, set with `options(contrasts = c("contr.sum", "contr.poly"))`.

This matters because with Type III and R's default treatment contrasts, the main effects come out wrong.

:::

::: {.qnote}
**Assumptions to check:** independence; roughly normal residuals; equal spreads in every cell. How to check each one: [Chapter 11, Exploring assumptions](10-assumptions.html).
:::
::: {.qnext}
Next: fitting the model to our data and reading the table.
:::
::::

<details class="check"><summary>You want Type III sums of squares in R. What must you set first?</summary><div>Sum-to-zero contrasts, for example <code>options(contrasts = c("contr.sum", "contr.poly"))</code>.</div></details>

::: {.qtip}
**Tip:** Draw the interaction plot before reading the ANOVA table. The picture tells you what the numbers will say.
:::

## Page 7: Steps 3 and 5 · Fitting and reading a two-way ANOVA

:::: {.qpage}
::: {.qstep}
Willingness to seek help by **condition** and **family background**:



![Willingness to seek help by condition and family background.](figures/ch15-o15_p3-1.png)


:::

::: {.qstep}
The lines are nearly **parallel**. The program adds about 0.67 points for continuing-generation students and 0.51 for first-generation students: a similar boost for both.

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

In the `condition:fg` row, F (the F-test value) = **0.52**. This tests whether the program's effect **changes** depending on family background. The problem is that the number alone doesn't say what the pattern looks like.

[Step 2 · Translate to the p-value]{.qthree-s}

p-value **= .470**. A difference in program effects this small could easily happen by luck. This helps because it answers the key question: no evidence the program works differently for the two groups.

[Step 3 · Translate to the four averages]{.qthree-s}

Willingness: control continuing-gen 4.33, control first-gen 4.60, CRMHL continuing-gen 5.00, CRMHL first-gen 5.11. The program raised willingness by roughly 0.7 points for continuing-generation students and 0.5 for first-generation students: similar gains. This helps because the averages show what "no interaction" actually looks like: roughly parallel lines.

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

**In plain English:** This effect's share of the spread, ignoring the spread that other effects already claimed.

**Does R calculate this for you?** Yes, with a package: `eta_squared(model, partial = TRUE)` from **effectsize**.
:::



::: {.qback}
The lines are nearly parallel: no interaction (*p* = 0.47).
:::

::: {.qnext}
Real data done. Next: unequal groups, and what to do after a significant interaction.
:::
::::

<details class="check"><summary>The interaction p-value is .52. What can you say?</summary><div>No evidence that the program's effect differs between first-generation and continuing-generation students.</div></details>

## Page 8: Step 2 · Unequal group sizes

:::: {.qpage}
::: {.qstep}
The problem is that real cells rarely have equal numbers of students. Then the **order** you list factors in `aov()` changes the answer, because it uses "Type I" sums of squares.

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
We have the main effects and the interaction. Next: zooming in on each group with simple effects and post hoc tests.
:::
::::

<details class="check"><summary>Why can the order of factors change the results in aov()?</summary><div>With unequal cell sizes, aov() credits shared variance to whichever factor comes first. Type II sums of squares avoid that.</div></details>

## Page 9: Step 6 · Simple effects and post hoc tests

:::: {.qpage}
::: {.qstep}
**Where we are.** The two-way ANOVA told us about each factor on average (the main effects) and whether they combine (the interaction). Now we zoom in.

A **simple effects analysis** looks at one factor's effect **within each level** of the other: "Did the program help **continuing-gen** students? Did it help **first-gen** students?" It's the natural follow-up to an interaction, and still informative when there isn't one.

Think of it like a weather report. "It rained 2 inches across the state" is the main effect. "It rained 4 inches in the north and none in the south" is the simple effects: the same total, broken down by region.

R's **emmeans** package does this. Its name stands for **estimated marginal means**: the group means the model predicts, which you can then compare.



```{.r}
library(emmeans)
fit_lm <- lm(help_intent ~ condition * fg, data = survey)
pairs(emmeans(fit_lm, ~ condition | fg))
```



```{.output}
fg = continuing-gen:
 contrast        estimate    SE  df t.ratio p.value
 control - CRMHL   -0.667 0.165 531  -4.048  0.0001

fg = first-gen:
 contrast        estimate    SE  df t.ratio p.value
 control - CRMHL   -0.508 0.146 531  -3.473  0.0006
```



The program raised willingness by about 0.67 points for continuing-gen students and 0.51 for first-gen students, and **both** effects are significant. This helps because it shows the program works in each group, not just on average.

:::

::: {.qstep}
**Post hoc analysis.** Each combination of the two factors (like "CRMHL, first-gen") is called a **cell**. With 2 × 2 = 4 cells, there are 6 pairs. To compare **every** cell with every other, ask emmeans for all pairs, with a correction for running many tests (Chapter 15):



```{.r}
pairs(emmeans(fit_lm, ~ condition * fg), adjust = "holm")
```



```{.output}
 contrast                                         
 (control continuing-gen) - (CRMHL continuing-gen)
 (control continuing-gen) - (control first-gen)   
 (control continuing-gen) - (CRMHL first-gen)     
 (CRMHL continuing-gen) - (control first-gen)     
 (CRMHL continuing-gen) - (CRMHL first-gen)       
 (control first-gen) - (CRMHL first-gen)          
 estimate    SE  df t.ratio p.value
   -0.667 0.165 531  -4.048  0.0003
   -0.267 0.153 531  -1.745  0.1630
   -0.774 0.148 531  -5.214  <.0001
    0.400 0.163 531   2.460  0.0426
   -0.108 0.159 531  -0.679  0.4977
   -0.508 0.146 531  -3.473  0.0022

P value adjustment: holm method for 6 tests 
```



Six comparisons. The significant ones compare CRMHL cells with control cells; same-condition cells don't differ.

:::

::: {.qstep}
**Overall conclusions:** the program raises willingness; family background doesn't clearly matter; and the program's effect is similar for both groups (no interaction).
:::
::: {.qnext}
Last page: a robust check, effect sizes and the write-up.
:::
::::

<details class="check"><summary>The interaction is significant. Which follow-up tells you where the effect of factor A holds?</summary><div>A simple effects analysis: the effect of A within each level of B.</div></details>

## Page 10: Steps 6–7 · Robust options, effect sizes and writing it up

:::: {.qpage}
::: {.qstep}
**Robust factorial ANOVA.** (Robust = trustworthy even when assumptions are bent; residuals = each student's distance from their cell's mean.) If the residuals are badly non-normal or spreads differ a lot between cells:

- use **robust (HC3) standard errors**, which don't assume equal spreads: `car::Anova(fit_lm, type = 2, white.adjust = "hc3")`;
- compare **trimmed means** with the WRS2 package (`t2way()`);
- or **bootstrap** the effects (Chapter 27).



```{.r}
car::Anova(fit_lm, type = 2, white.adjust = "hc3")
```



```{.output .msg}
Coefficient covariances computed by hccm()
```



```{.output}
Analysis of Deviance Table (Type II tests)

Response: help_intent
              Df       F    Pr(>F)    
condition      1 27.4220 2.361e-07 ***
fg             1  2.8546    0.0917 .  
condition:fg   1  0.5126    0.4743    
Residuals    531                      
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



The same conclusions with robust standard errors, so unequal spreads aren't driving the result.

:::

::: {.qstep}
**Effect sizes.** For each effect, **partial η²** = its SS ÷ (its SS + residual SS):

- condition: 0.053; family background: 0.006; interaction: 0.001.

The program explains about 5% of the variance it could explain; the other two explain almost nothing.

- **For the key comparisons,** report the difference and Cohen's *d* from the simple effects.

:::

::: {.qstep}
**Reporting a two-way ANOVA.** "Between-subjects" means each student is in only one cell:

> A 2 (condition) × 2 (family background) between-subjects ANOVA on willingness to seek help showed a main effect of condition, *F*(1, 531) = 29.75, *p* < .001, partial η² = .05, with CRMHL students more willing than control students. Neither the main effect of family background, *F*(1, 531) = 2.99, *p* = .085, nor the interaction, *F*(1, 531) = 0.52, *p* = .470, was significant. Simple effects showed the program raised willingness for both continuing-generation and first-generation students (both *p*s < .001).
:::
::::

<details class="check"><summary>What does partial η² leave out of the denominator, compared with η²?</summary><div>The other effects' sums of squares: it's this effect's SS divided by (this effect's SS + residual SS).</div></details>

## Page 11: Step 3 · A worked example by hand: a 2 × 2 ANOVA



:::: {.qpage}
::: {.qstep}
::: {.qstudy}
**Condition × background, 5 students per cell**

Willingness to seek help (1 to 7) for 20 randomly chosen students: 5 in each combination of condition (A) and background (B).



```{.r}
s15 <- survey |>
  filter(!is.na(help_intent)) |>
  mutate(background = if_else(first_gen, "first-gen", "continuing-gen"))
set.seed(1)
x15 <- s15 |>
  group_by(background, condition) |>
  slice_sample(n = 5) |>                    # 5 random students per cell
  ungroup() |>
  select(condition, background, help_intent)
x15 |> group_by(condition, background) |> summarise(mean = mean(help_intent), .groups = "drop")   # cell means
```



```{.output}
# A tibble: 4 × 3
  condition background      mean
  <fct>     <chr>          <dbl>
1 control   continuing-gen   4.8
2 control   first-gen        4.2
3 CRMHL     continuing-gen   5.4
4 CRMHL     first-gen        6.2
```


:::

Grand mean = 5.150. Condition means: control 4.50, CRMHL 5.80. Background means: continuing-gen 5.10, first-gen 5.20.
:::

::: {.qstep}
**The sums of squares:**

- **Total:** Σ(X − grand mean)² = **28.55**
- **Condition (A):** 10 scores per level × Σ(level mean − grand mean)² = **8.45**
- **Background (B):** **0.05**
- **Cells:** 5 scores per cell × Σ(cell mean − grand mean)² = 10.95
- **Interaction (A × B):** SS~cells~ − SS~A~ − SS~B~ = **2.45**
- **Within cells (residual):** SS~Total~ − SS~cells~ = **17.60**, with df = 20 − 4 = 16

Each effect has df = 1, so its F = SS ÷ (SS~W~ ÷ 16) = SS ÷ 1.100:

| Source | SS | df | F |
|---|---|---|---|
| Condition | 8.45 | 1 | 7.68 |
| Background | 0.05 | 1 | 0.05 |
| Condition × background | 2.45 | 1 | 2.23 |
| Within cells | 17.60 | 16 | |

The cut-off for df = 1 and 16 is `qf(0.95, 1, 16)` = 4.49.



```{.r}
summary(aov(help_intent ~ condition * background, data = x15))    # matches the hand calculation
```



```{.output}
                     Df Sum Sq Mean Sq F value Pr(>F)  
condition             1   8.45    8.45   7.682 0.0136 *
background            1   0.05    0.05   0.045 0.8339  
condition:background  1   2.45    2.45   2.227 0.1550  
Residuals            16  17.60    1.10                 
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```


:::

::: {.qnote}
**Analogy:** sorting laundry by colour and by fabric. Each sort explains some of the differences in the pile; the interaction asks whether colour matters differently for cotton than for wool.
:::
::::

## Page 12: Practice problems



**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. A two-way ANOVA tests two \_\_\_\_\_ effects and one \_\_\_\_\_.</summary><div>main; interaction</div></details>

<details class="check"><summary>b. An interaction means \_\_\_\_\_.</summary><div>the effect of one factor depends on the level of the other</div></details>

<details class="check"><summary>c. On an interaction graph, \_\_\_\_\_ lines suggest no interaction.</summary><div>parallel</div></details>

<details class="check"><summary>d. With unequal group sizes, use Type \_\_\_\_\_ sums of squares.</summary><div>III</div></details>

<details class="check"><summary>e. To follow up an interaction, test \_\_\_\_\_ effects: one factor within each level of the other.</summary><div>simple</div></details>

**2. Stigma.** Run a two-way ANOVA on `stigma_post` with condition and gender (boys and girls only), using Type III sums of squares. Which effects are significant? Draw the interaction plot.

<details class="check"><summary>Answer</summary><div>



Condition: *F*(1, 542) = 49.53, *p* < .001. Gender: *F* = 1.86, *p* = .173. Interaction: *F* = 0.58, *p* = .446. Only condition matters; the lines on `interaction.plot(d2$condition, d2$gender, d2$stigma_post)` are roughly parallel.

</div></details>

**3. Simple effects.** Using `emmeans`, compare CRMHL with control separately for first-generation and continuing-generation students on `help_intent`.

<details class="check"><summary>Answer</summary><div>



`emmeans(lm(help_intent ~ condition * first_gen, data = survey), pairwise ~ condition | first_gen)`: the control − CRMHL difference is −0.67 (p < .001) for continuing-gen students and −0.51 (p < .001) for first-gen students. The program helps both groups.

</div></details>

## Summary

- A **two-way ANOVA** crosses two factors and tests each **main effect** and their **interaction**. It's a regression with dummy variables and their product.
- Behind the scenes: SS~T~ = SS~A~ + SS~B~ + SS~A×B~ + SS~R~; each F = (effect SS ÷ df) ÷ (residual SS ÷ df).
- With unequal cells use **Type II** (or Type III with sum-to-zero contrasts) sums of squares.
- **Interpret the interaction first.** Parallel lines = no interaction; different steepness = ordinal; crossing lines = crossover.
- Follow up with **simple effects** (one factor within each level of the other) or corrected **post hoc** comparisons.
- Report F, df, p and **partial η²** for each effect. Our data: a clear program effect for both backgrounds, and no interaction.

## Page 13: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** Does the program's effect on willingness to seek help depend on whether a student is first-generation?

**Why two-way ANOVA?** The outcome is a **number**, and we have **two grouping variables** (condition and generation status). We want each one's effect **and** whether they **interact**, which is exactly the "does it depend on" part of the question. Our hypotheses, one set per effect:

- **Interaction. H₀:** the program's effect is the same for first- and continuing-generation students. **H₁:** it differs.
- **Main effects. H₀:** no difference between conditions (or between generation groups), averaging over the other factor.
- **α = .05.**

:::

::: {.qstep}
### Step 1 · Name your variables

- `help_intent`: the outcome (1 to 7).
- `condition`: factor 1 (control or CRMHL).
- `fg`: factor 2 (continuing- or first-generation), made at the start of this chapter.

:::

::: {.qstep}
### Step 2 · Look at the data before fitting anything



```{.r}
table(survey$condition, survey$fg)
```



```{.output}
         
          continuing-gen first-gen
  control            152       148
  CRMHL              120       180
```



```{.r}
interaction.plot(survey$fg, survey$condition, survey$help_intent, fun = function(x) mean(x, na.rm = TRUE),
                 xlab = "", ylab = "Mean willingness", trace.label = "")
```



![](figures/ch15-p15_a-1.png)



**What we see:** every combination has 120 to 180 students, plenty for each cell. In the interaction plot, the CRMHL line sits above the control line for both generation groups, and the lines are roughly parallel. That hints at a program effect but no interaction, though the test will decide.

*Check: similar spread in every combination?*



```{.r}
car::leveneTest(help_intent ~ condition * fg, data = survey)
```



```{.output}
Levene's Test for Homogeneity of Variance (center = median)
       Df F value Pr(>F)
group   3  1.0708  0.361
      531               
```



**Result:** p = .36. **Passes.**

*Check: unequal cell sizes?* Yes (120 to 180), so the type of sums of squares matters. We'll use **Type II**, the usual choice when the interaction turns out not to be significant (Page 8).
:::

::: {.qstep}
### Step 3 · Fit the model



```{.r}
fit15 <- lm(help_intent ~ condition * fg, data = survey)
```


:::

::: {.qstep}
### Step 4 · Check the fitted model



```{.r}
par(mfrow = c(1, 2), mar = c(4, 4, 2.5, 1))
plot(fit15, which = 1:2)
```



![](figures/ch15-p15_d-1.png)



```{.r}
par(mfrow = c(1, 1))
```



**Results:** with only four groups, the residuals-vs-fitted plot shows four columns of similar height, and the Q-Q points follow the line closely. **Passes.**
:::

::: {.qstep}
### Step 5 · Read the results



```{.r}
car::Anova(fit15, type = 2)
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
emmeans::emmeans(fit15, ~ condition * fg)
```



```{.output}
 condition fg             emmean    SE  df lower.CL
 control   continuing-gen   4.33 0.110 531     4.12
 CRMHL     continuing-gen   5.00 0.123 531     4.76
 control   first-gen        4.60 0.106 531     4.39
 CRMHL     first-gen        5.11 0.100 531     4.91
 upper.CL
     4.55
     5.24
     4.81
     5.30

Confidence level used: 0.95 
```



**What it says**, starting with the interaction:

- `condition:fg`: F(1, 531) = 0.52, p = .47. **Not significant**: the program's effect doesn't depend on generation status. Because there's no interaction, we can read the main effects on their own.
- `condition`: F(1, 531) = 27.93, p < .001. CRMHL students are more willing (about 5.0 to 5.1) than control students (about 4.3 to 4.6) in both generation groups.
- `fg`: F(1, 531) = 2.99, p = .08. Not significant.

:::

::: {.qstep}
### Step 6 · How big, and what next?



```{.r}
effectsize::eta_squared(car::Anova(fit15, type = 2), partial = TRUE)
```



```{.output}
# Effect Size for ANOVA (Type II)

Parameter    | Eta2 (partial) |       95% CI
--------------------------------------------
condition    |           0.05 | [0.02, 1.00]
fg           |       5.59e-03 | [0.00, 1.00]
condition:fg |       9.82e-04 | [0.00, 1.00]

- One-sided CIs: upper bound fixed at [1.00].
```



Partial η² = .05 for condition (small to medium), and practically 0 for generation status and the interaction. Since the interaction isn't significant, there are no simple effects to follow up (Page 9 shows what you'd do if it were).
:::

::: {.qstep}
### Step 7 · Answer the question in plain words

**Plain answer:** No. The program helped first-generation and continuing-generation students about equally: CRMHL students were more willing to seek help in both groups.

**Write-up (APA style):**

> A 2 (condition) × 2 (generation status) ANOVA with Type II sums of squares showed a main effect of condition, *F*(1, 531) = 27.93, *p* < .001, partial η² = .05, with higher willingness in CRMHL schools. Neither the main effect of generation status, *F*(1, 531) = 2.99, *p* = .08, nor the interaction, *F*(1, 531) = 0.52, *p* = .47, was significant.
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

- *Both factors are categories, with separate students in every combination:* An empty or tiny cell means you can't estimate the interaction; combine groups or drop the factor.
- *Roughly normal residuals:* Use robust methods, or a rank-based alternative.
- *Similar spread in every combination:* Use robust (HC3) standard errors: `car::Anova(fit, type = 2, white.adjust = "hc3")`.
- *Unequal cell sizes?:* Unequal: use Type II (`car::Anova(fit, type = 2)`) when the interaction isn't significant, Type III when it is (Chapter 18).
- *Each student counted once (independence):* Schools: multilevel model (Chapter 28).

:::
::::

::: {.qwrong}
**What could go wrong?** **Trusting the average when the effect depends.** If the program helps one group and does nothing for another, "it helps on average" hides the real story. Read the interaction first.
:::

::: {.qnext}
**Next chapter:** Chapter 18 shows how to go further, to three or more factors (factorial ANOVA).

[Go to Chapter 18 →](16-factorial-anova.html)
:::
