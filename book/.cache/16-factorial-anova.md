

Chapter 17 crossed two independent variables. **Factorial ANOVA** is the general version, for any number of them. This chapter works through a **three-way ANOVA**: three independent variables at once. Designs with four or more are possible but are very hard to interpret, and they need a lot of participants to fill every cell.

::: {.qnote}
**The whole chapter in one breath:** a three-way ANOVA gives **seven** F tests: three **main effects** (A, B, C), three **first-order (two-way) interactions** (A × B, A × C, B × C), and one **second-order (three-way) interaction** (A × B × C). The sums of squares are found the same way as in two-way ANOVA, by comparing means with the grand mean and subtracting the parts already explained. Follow significant interactions with graphs and simple-effects tests, and report η² or ω².
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** Does the program's effect on willingness depend on first-generation status and grade **together**?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `first_gen`: whether the student is first-generation (parents did not go to college). *Coded:* TRUE or FALSE
- `grade`: the student's grade. *Coded:* 6, 7 or 8
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition |first_gen | grade| help_intent|
|:----------|:---------|:---------|-----:|-----------:|
|ID001      |control   |TRUE      |     6|           4|
|ID002      |control   |FALSE     |     8|           5|
|ID003      |control   |FALSE     |     8|          NA|
|ID004      |control   |TRUE      |     7|           4|
|ID061      |CRMHL     |TRUE      |     7|           5|
|ID062      |CRMHL     |TRUE      |     8|           5|
|ID063      |CRMHL     |FALSE     |     8|           3|
|ID064      |CRMHL     |FALSE     |     8|           7|


:::

::: {.qroad}
**The steps in this chapter.** Here's the order you'll work in for factorial ANOVA (three or more factors):

1. **Name your variables:** `help_intent` (numeric outcome); `condition` (factor 1); `fg` (factor 2); `gender` (factor 3). *(Pages 1, 2)*
2. **Look at the data before fitting anything:** enough students in every combination of all the factors; similar spread in every cell; unequal cells: choose Type III sums of squares, with sum-to-zero contrasts. *(Page 5)*
3. **Fit the model** in R. You need it first, because the next checks are run on the fitted model. *(Pages 4, 5)*
4. **Check the fitted model:** roughly normal residuals. *(Page 5)*
5. **Read the results:** only once the checks pass (or you've switched to the fix they point to). *(Pages 4, 5)*
6. **Decide what's next:** effect size, follow-up tests, and when to stop. *(Page 4)*
7. **Write it up.** *(Page 6)*

Each page title says which step it covers, and the pages in brackets above explain each step. Pages tagged *Idea* explain how the test works rather than a step you do. The pages follow learning order, so a step can appear before the one above it; in your own analysis, do the steps in the order above. The last page answers this chapter's question with our real data, following these steps one by one, with the R code and output for each.
:::

## Page 1: Idea · Factors, levels and cells

:::: {.qpage}
::: {.qstep}
Some vocabulary first:

- In ANOVA, the independent variables are called **factors**. With more than one factor, it's a **factorial ANOVA**.
- Each factor has **levels**. If the levels differ in **amount** (24, 27 or 30 years old; 0 or 500 mg), "levels" is the right word. If they're **kinds** (teaching methods, drug types), they're often called **categories**.
- When the categories are groups people already belong to (gender, profession, race), the factor is called a **grouping variable**. Effects of grouping variables are ambiguous, because people in these groups differ in many ways besides the one named.
- Every combination of levels is a **cell**. When every level of every factor is paired with every level of every other factor, the design is **completely crossed**. Missing ("empty") cells make the results very hard to interpret.
- Designs are named by their levels: a 2 × 2 × 2 design has three factors with two levels each, so **8 cells**. A 2 × 2 × 3 design has 12 cells.

It's best to have **equal (or nearly equal) numbers** of cases in every cell; very unequal cell sizes make the results harder to interpret.
:::

::: {.qstep}
**Seven effects.** With three factors (A, B, C), a three-way ANOVA tests:

| Kind of effect | Effects | What it asks |
|---|---|---|
| Main effects | A, B, C | Does each factor matter, averaging over the others? |
| First-order (two-way) interactions | A × B, A × C, B × C | Does one factor's effect depend on another factor, averaging over the third? |
| Second-order (three-way) interaction | A × B × C | Does a two-way interaction itself change across the levels of the third factor? |

Interpret from the **top down**: if a higher-order interaction is significant, the lower effects it involves can't be read on their own.
:::

::: {.qnote}
**Analogy:** a factorial design is like a pizza menu. Every crust (factor A) comes with every sauce (factor B) and every topping (factor C). Each specific pizza is a cell; "completely crossed" means every combination is on the menu.
:::
::::

<details class="check"><summary>How many cells does a 2 × 3 × 4 design have?</summary><div>2 × 3 × 4 = 24.</div></details>

## Page 2: Step 1 · A 2 × 2 × 2 study

:::: {.qpage}
::: {.qstep}
::: {.qstudy}
**Who is most willing to seek help?**

We look at willingness to seek help (1 to 7) across three factors:

- **A: condition** (control or CRMHL)
- **B: background** (continuing-generation or first-generation student)
- **C: gender** (boy or girl)

That's a 2 × 2 × 2 design with 8 cells. We take a random sample of **5 students per cell** (40 in all) and use α = .05. Only condition was assigned by the researchers; background and gender are grouping variables.



```{.r}
s3 <- survey |>
  filter(gender != "nonbinary", !is.na(help_intent)) |>
  mutate(background = if_else(first_gen, "first-gen", "continuing-gen"))
set.seed(425)
x3 <- s3 |>
  group_by(gender, background, condition) |>   # the 8 cells
  slice_sample(n = 5) |>                       # 5 random students per cell
  ungroup() |>
  select(student_id, condition, background, gender, help_intent)
x3 |>
  group_by(gender, condition, background) |>
  summarise(mean = mean(help_intent), .groups = "drop")    # the 8 cell means
```



```{.output}
# A tibble: 8 × 4
  gender condition background      mean
  <chr>  <fct>     <chr>          <dbl>
1 boy    control   continuing-gen   4.6
2 boy    control   first-gen        5.6
3 boy    CRMHL     continuing-gen   5.8
4 boy    CRMHL     first-gen        5.2
5 girl   control   continuing-gen   4.4
6 girl   control   first-gen        3.8
7 girl   CRMHL     continuing-gen   6  
8 girl   CRMHL     first-gen        5.6
```


:::
:::

::: {.qstep}
**Marginal (main-effect) means** average over the other two factors (20 students each):

- **Condition:** control 4.60, CRMHL 5.65
- **Background:** continuing-gen 5.20, first-gen 5.05
- **Gender:** boy 5.30, girl 4.95
- **Grand mean** of all 40: 5.12

**Two-way tables** collapse over the third factor (10 students per cell). For example, condition × gender, averaging over background:



```{.r}
x3 |>
  group_by(condition, gender) |>
  summarise(mean = mean(help_intent), .groups = "drop")
```



```{.output}
# A tibble: 4 × 3
  condition gender  mean
  <fct>     <chr>  <dbl>
1 control   boy      5.1
2 control   girl     4.1
3 CRMHL     boy      5.5
4 CRMHL     girl     5.8
```



The CRMHL−control gap is 0.40 points for boys but 1.70 points for girls. When the effect of one factor (condition) is different at different levels of another (gender), that hints at a condition × gender interaction.
:::

::: {.qnote}
**Analogy:** marginal means are like a restaurant's average rating; two-way tables are ratings for each dish at each time of day; cell means are ratings for one dish, at one time, from one kind of customer.
:::
::::

## Page 3: Step 3 · The sums of squares by hand

:::: {.qpage}
::: {.qstep}
The analysis splits the total variation into parts, step by step.

**1. Total sum of squares:** every score's squared distance from the grand mean.

$$SS_{Total} = \sum(X - \bar{\bar{X}})^2 = 52.375$$

**2. Main effects:** for each factor, n (the number of scores in each level, here 20) times the squared distances of its level means from the grand mean:

- SS~A~ = 20 × [(4.60 − 5.125)² + (5.65 − 5.125)²] = **11.025**
- SS~B~ = **0.225**
- SS~C~ = **1.225**

:::

::: {.qstep}
**3. First-order interactions.** First find the sum of squares for the **cells** of the two-way table (10 scores per cell), then subtract the main effects it contains:

$$SS_{AB\ cells} = 10\sum(\bar{X}_{cell} - \bar{\bar{X}})^2 = 12.475, \quad SS_{A \times B} = SS_{AB\ cells} - SS_A - SS_B = 1.225$$

The same way:

- SS~AC\ cells~ = 16.475, so SS~A×C~ = 16.475 − 11.025 − 1.225 = **4.225**
- SS~BC\ cells~ = 2.675, so SS~B×C~ = **1.225**

**4. Second-order interaction.** The sum of squares for all 8 cells (5 scores each), minus **all** the main effects and first-order interactions:

$$SS_{ABC\ cells} = 5\sum(\bar{X}_{cell} - \bar{\bar{X}})^2 = 21.175$$

$$SS_{A \times B \times C} = SS_{ABC\ cells} - SS_A - SS_B - SS_C - SS_{AB} - SS_{AC} - SS_{BC} = 2.025$$

**5. Within cells** (R calls it "Residuals"): what's left over, the variation among students in the same cell:

$$SS_{Within} = SS_{Total} - SS_{ABC\ cells} = 52.375 - 21.175 = 31.200$$
:::

::: {.qnote}
**Analogy:** peeling an onion. Each layer you remove (a main effect, then a two-way interaction) is subtracted before you measure the next layer, so nothing is counted twice.
:::
::::

## Page 4: Steps 3–5 · The source table and what it means

:::: {.qpage}
::: {.qstep}
Each effect here has df = 1 (2 levels − 1, or 1 × 1 for interactions), and the within-cells df = 40 − 8 = 32. Each mean square is SS ÷ df, and each F = mean square ÷ the within-cells mean square (0.975). In R:



```{.r}
fit3 <- aov(help_intent ~ condition * background * gender, data = x3)   # all 7 effects
summary(fit3)
```



```{.output}
                            Df Sum Sq Mean Sq F value
condition                    1 11.025  11.025  11.308
background                   1  0.225   0.225   0.231
gender                       1  1.225   1.225   1.256
condition:background         1  1.225   1.225   1.256
condition:gender             1  4.225   4.225   4.333
background:gender            1  1.225   1.225   1.256
condition:background:gender  1  2.025   2.025   2.077
Residuals                   32 31.200   0.975        
                             Pr(>F)   
condition                   0.00201 **
background                  0.63422   
gender                      0.27067   
condition:background        0.27067   
condition:gender            0.04546 * 
background:gender           0.27067   
condition:background:gender 0.15926   
Residuals                             
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



The sums of squares match the hand calculations. With equal cell sizes, `aov()` gives the right answer; with unequal sizes, use Type III sums of squares (next page).

- **Condition** is significant: CRMHL students are more willing to seek help (5.65 vs 4.60).
- **Condition × gender** is significant: the program's effect depends on gender.
- Nothing else is significant, including the three-way interaction.

**Effect sizes:** η² = SS~effect~ ÷ SS~Total~. For condition, 11.025 ÷ 52.375 = .211; for condition × gender, .081. ω² corrects for small samples: (SS~effect~ − df × MS~Within~) ÷ (SS~Total~ + MS~Within~) = .188 and .061.
:::

::: {.qstep}
**Following up the interaction.** An interaction plot shows the pattern; **simple effects** test condition within each gender:



```{.r}
cm <- x3 |> group_by(condition, gender) |> summarise(help_intent = mean(help_intent), .groups = "drop")
ggplot(cm, aes(condition, help_intent, colour = gender, group = gender)) + geom_line(linewidth = 1.2) + geom_point(size = 3) +
  scale_colour_manual(values = c(blue, orange)) + labs(x = NULL, y = "Mean willingness (1-7)", colour = NULL)
```



![Mean willingness by condition, separately for boys and girls (5 per cell × 2 backgrounds = 10 per point).](figures/ch16-c16_plot-1.png)





```{.r}
emmeans::emmeans(fit3, pairwise ~ condition | gender)$contrasts    # CRMHL vs control, within each gender
```



```{.output .msg}
NOTE: Results may be misleading due to involvement in interactions
```



```{.output}
gender = boy:
 contrast        estimate    SE df t.ratio p.value
 control - CRMHL     -0.4 0.442 32  -0.906  0.3718

gender = girl:
 contrast        estimate    SE df t.ratio p.value
 control - CRMHL     -1.7 0.442 32  -3.850  0.0005

Results are averaged over the levels of: background 
```



In this sample, the program goes with a big difference for girls and little for boys. But 5 students per cell is very small. The next page checks whether this holds up with everyone.
:::

::: {.qnote}
**Analogy:** non-parallel lines on an interaction plot are like two roads that aren't parallel: the distance between them changes depending on where you stand.
:::
::::

::: {.qtip}
**Tip:** With three factors, interpret from the top down: start with the three-way interaction, and only read lower effects on their own if the higher ones aren't significant.
:::

## Page 5: Steps 2–5 · A 2 × 3 × 2 ANOVA with all the students

:::: {.qpage}
::: {.qstep}
Now a bigger design with everyone (boys and girls with answers, 517 students): **condition** (2) × **grade** (6, 7, 8) × **gender** (2) = 12 cells.

**Assumptions** are the same as for two-way ANOVA: numerical data; random, independent samples; normal populations; and equal variances in every cell. Our students aren't a random sample, and normality can't be checked well cell by cell, but with large cells ANOVA is **robust** to moderate violations.



```{.r}
sa <- survey |>
  filter(gender != "nonbinary", !is.na(help_intent)) |>
  mutate(grade = factor(grade))                                # grade as groups, not a number
sa |> count(condition, grade, gender)                          # cell sizes: unequal
```



```{.output}
   condition grade gender  n
1    control     6    boy 36
2    control     6   girl 48
3    control     7    boy 48
4    control     7   girl 42
5    control     8    boy 38
6    control     8   girl 53
7      CRMHL     6    boy 28
8      CRMHL     6   girl 40
9      CRMHL     7    boy 55
10     CRMHL     7   girl 26
11     CRMHL     8    boy 45
12     CRMHL     8   girl 58
```



```{.r}
car::leveneTest(help_intent ~ condition * grade * gender, data = sa, center = mean)
```



```{.output}
Levene's Test for Homogeneity of Variance (center = mean)
       Df F value Pr(>F)
group  11  0.4294  0.943
      505               
```



The cell sizes are **unequal**, so we use **Type III sums of squares**, which test each effect after adjusting for all the others. In R, that needs `car::Anova()` and "sum-to-zero" contrasts:



```{.r}
fitA <- lm(help_intent ~ condition * grade * gender, data = sa,
           contrasts = list(condition = "contr.sum", grade = "contr.sum", gender = "contr.sum"))
car::Anova(fitA, type = 3)
```



```{.output}
Anova Table (Type III tests)

Response: help_intent
                        Sum Sq  Df   F value    Pr(>F)
(Intercept)            11085.5   1 6977.0345 < 2.2e-16
condition                 47.9   1   30.1552 6.328e-08
grade                      4.4   2    1.3706    0.2549
gender                     1.3   1    0.7940    0.3733
condition:grade            5.2   2    1.6250    0.1979
condition:gender           0.1   1    0.0656    0.7980
grade:gender               0.1   2    0.0186    0.9816
condition:grade:gender     4.2   2    1.3119    0.2702
Residuals                802.4 505                    
                          
(Intercept)            ***
condition              ***
grade                     
gender                    
condition:grade           
condition:gender          
grade:gender              
condition:grade:gender    
Residuals                 
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



Only **condition** is significant, F(1, 505) = 30.16, p < .001. None of the interactions are, including condition × gender.
:::

::: {.qstep}
**What happened to the condition × gender interaction?** In the small sample it was significant; with everyone, it disappears. With only 5 students per cell, chance patterns can easily look significant, and with seven F tests, the chance of at least one false alarm is high. That's the main weakness of factorial designs: **many cells means small cells**, unless you collect a lot of data. Post hoc tests make it worse, because each cell comparison is corrected for the many comparisons made.



```{.r}
gm <- sa |> group_by(condition, grade, gender) |> summarise(help_intent = mean(help_intent), .groups = "drop")
ggplot(gm, aes(grade, help_intent, colour = condition, group = condition)) + geom_line(linewidth = 1.1) + geom_point(size = 2.5) +
  facet_wrap(~gender) + scale_colour_manual(values = c(orange, blue)) + labs(x = "Grade", y = "Mean willingness (1-7)", colour = NULL) + theme(legend.position = "bottom")
```



![Mean willingness by grade and condition, separately for boys and girls. The CRMHL lines are higher in almost every grade. The zigzags look big only because the y-axis is zoomed in; they are small and not significant.](figures/ch16-c16_fullplot-1.png)



For a three-way design, draw a two-way interaction plot **for each level of the third factor**, side by side, with the same y-axis. A three-way interaction would show up as the two panels looking different.
:::

::: {.qnote}
**Analogy:** small cells are like a few coin flips: you can get 4 heads out of 5 by luck. Fill the cells with more students and luck evens out.
:::
::::

## Page 6: Step 7 · Grouping variables, and writing it up

:::: {.qpage}
::: {.qstep}
**Why include a grouping variable like gender?** Often not because gender is the question, but because boys and girls may differ on the outcome. Leaving gender out would lump that difference into the **within-cells** ("error") variance, the bottom of every F ratio. Putting it in the design pulls that variation out, which can make the other F tests more sensitive.

But be careful interpreting grouping variables. A gender difference could come from many things that go along with gender (how students are raised, what's expected of them, how they answer surveys). The design can show a difference, not explain it.
:::

::: {.qstep}
**Writing it up (APA 7):**

> A 2 (condition) × 3 (grade) × 2 (gender) ANOVA with Type III sums of squares showed a main effect of condition, *F*(1, 505) = 30.16, *p* < .001: CRMHL students were more willing to seek help than control students. There were no significant main effects of grade or gender, and no significant two-way or three-way interactions (all *p*s > .19). The program's effect was similar across grades and genders.

Report the means, an effect size for significant effects, and an interaction plot when an interaction matters.
:::

::: {.qnote}
**Analogy:** adding gender to the design is like using noise-cancelling headphones: it removes background noise (boy–girl differences) so the signal you care about (the program) is easier to hear.
:::
::::

## Page 7: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. Two-way ANOVA is simply a special case of \_\_\_\_\_.</summary><div>factorial ANOVA</div></details>

<details class="check"><summary>b. An A × B interaction is called a \_\_\_\_\_ interaction.</summary><div>first-order (two-way)</div></details>

<details class="check"><summary>c. A third-order interaction would involve \_\_\_\_\_ independent variables.</summary><div>four</div></details>

<details class="check"><summary>d. If a 2 × 2 × 4 design has no cases in one of the cells, it is called \_\_\_\_\_.</summary><div>incompletely crossed (it has an empty cell)</div></details>

<details class="check"><summary>e. In a three-way ANOVA, it's important to have \_\_\_\_\_ numbers of cases in each cell.</summary><div>equal (or nearly equal)</div></details>

<details class="check"><summary>f. A three-way ANOVA has how many variance sources (F tests)?</summary><div>Seven: three main effects, three two-way interactions and one three-way interaction (plus the within-cells, or residual, source).</div></details>

<details class="check"><summary>g. The first thing computed in a factorial ANOVA is \_\_\_\_\_.</summary><div>the total sum of squares</div></details>

<details class="check"><summary>h. R uses the term "Residuals" to mean the \_\_\_\_\_ sums of squares.</summary><div>within-cells</div></details>

<details class="check"><summary>i. Factorial ANOVA is \_\_\_\_\_ in the face of moderate violation of the assumptions.</summary><div>robust (especially with fairly large, equal cells)</div></details>

<details class="check"><summary>j. Gender or race is sometimes included in an ANOVA design simply to \_\_\_\_\_.</summary><div>reduce the within-cells (error) variance, making the other tests more sensitive</div></details>

**2. Stigma.** Run a 2 (condition) × 2 (background: `first_gen`) × 2 (gender, boys and girls only) ANOVA on end-of-year stigma (`stigma_post`) with all students, using Type III sums of squares. Which effects are significant? Draw the condition × background plot for each gender.

<details class="check"><summary>Answer</summary><div>



`car::Anova(lm(stigma_post ~ condition * fg * gender, data = ..., contrasts = list(...)), type = 3)`: significant effects: condition. CRMHL students report lower stigma; no interactions are significant, so the program's effect is similar for every background and gender. In the plot, the CRMHL points should be lower in every panel, with roughly parallel lines.

</div></details>

**3. Knowledge.** Repeat problem 2 with end-of-year knowledge (`mhl_post`). Is the three-way interaction significant? What would it mean if it were?

<details class="check"><summary>Answer</summary><div>



The three-way interaction gives *F*(1, 538) = 3.30, *p* = .070, not significant. Condition (*p* < .001) and background (*p* = .005) are. If the three-way interaction were significant, it would mean the condition × background pattern differs for boys and girls: for example, the program helping first-gen students more than continuing-gen students among girls, but not among boys.

</div></details>

## Summary

- **Factorial ANOVA** handles two or more independent variables (**factors**) at once. Every combination of levels is a **cell**; a **completely crossed** design has every combination, ideally with equal numbers per cell.
- A three-way ANOVA tests **seven effects**: three main effects, three **first-order** (two-way) interactions and one **second-order** (three-way) interaction. Interpret from the top down.
- Sums of squares: SS~Total~ first; main effects from the level means; each interaction from its **cell** means minus the effects it contains; SS~Within~ = SS~Total~ − SS~all\ cells~. Each F = (SS ÷ df) ÷ MS~Within~.
- In R: `aov(y ~ A * B * C)` for equal cell sizes; with unequal cell sizes, use Type III: `car::Anova(lm(y ~ A * B * C, contrasts = list(...sum contrasts...)), type = 3)`.
- Follow up interactions with interaction plots (one panel per level of the third factor) and **simple effects** (`emmeans(fit, pairwise ~ A | C)`). Report η² or ω².
- **Grouping variables** (like gender) can reduce error variance, but their effects are hard to interpret because many things go along with group membership.
- The main weakness: more factors means more, smaller cells, so results from small cells, especially interactions and post hoc tests, can be chance. Collect enough data to fill every cell.

## Page 8: Your project: a real question, start to finish

:::: {.qpage}
::: {.qstep}
Now it's your turn to see the whole thing done for real. Below, we answer one question about our survey from start to finish, in the same order as the steps at the top of this chapter. Every number comes from the real data, so if you run the code yourself you'll get the same results. Each step says what we did, what we saw, and what we decided.
:::

::: {.qstep}
### Before the steps: the question

**Our question:** Does the program's effect on willingness depend on first-generation status and grade **together**?

**Why a factorial (three-way) ANOVA?** The outcome is a **number**, and we have **three grouping variables**. A three-way interaction asks whether the way two factors combine changes with the third. Our hypotheses:

- **Three-way interaction. H₀:** the condition × generation pattern is the same in every grade. **H₁:** it differs.
- **Two-way interactions and main effects:** the same logic, one level down.
- **α = .05.**

:::

::: {.qstep}
### Step 1 · Name your variables

- `help_intent`: the outcome (1 to 7).
- `condition`: factor 1 (control or CRMHL).
- `fg`: factor 2 (continuing- or first-generation).
- `grade`: factor 3 (6, 7 or 8), treated as a category.

:::

::: {.qstep}
### Step 2 · Look at the data before fitting anything



```{.r}
survey$fg <- factor(ifelse(survey$first_gen, "first-gen", "continuing-gen"), levels = c("continuing-gen", "first-gen"))
survey$gradef <- factor(survey$grade)
ftable(table(survey$condition, survey$fg, survey$gradef))
```



```{.output}
                         6  7  8
                                
control continuing-gen  41 63 48
        first-gen       52 45 51
CRMHL   continuing-gen  32 41 47
        first-gen       52 56 72
```



**What we see:** 2 × 2 × 3 = 12 cells, each with 32 to 72 students. That's enough to estimate a three-way interaction. **Passes.**

**A decision worth knowing about.** We first thought about using gender as the third factor. But some combinations would contain only 4 nonbinary students: far too few to estimate an interaction reliably. Dropping those students to make the analysis work wouldn't be fair to them, so we asked about grade instead. This is the cell-size check doing its job **before** any model is fitted.

*Check: similar spread in every cell?*



```{.r}
car::leveneTest(help_intent ~ condition * fg * gradef, data = survey)
```



```{.output}
Levene's Test for Homogeneity of Variance (center = median)
       Df F value Pr(>F)
group  11  0.5134 0.8947
      523               
```



**Result:** p = .89. **Passes.**

*Check: unequal cells, so choose Type III with sum-to-zero contrasts.* We set that up **before** fitting:



```{.r}
options(contrasts = c("contr.sum", "contr.poly"))
```


:::

::: {.qstep}
### Step 3 · Fit the model



```{.r}
fit16 <- lm(help_intent ~ condition * fg * gradef, data = survey)
```


:::

::: {.qstep}
### Step 4 · Check the fitted model



```{.r}
par(mfrow = c(1, 2), mar = c(4, 4, 2.5, 1))
plot(fit16, which = 1:2)
```



![](figures/ch16-p16_e-1.png)



```{.r}
par(mfrow = c(1, 1))
```



**Results:** the 12 columns of residuals have similar spreads, and the Q-Q points follow the line. **Passes.**
:::

::: {.qstep}
### Step 5 · Read the results (from the top down)



```{.r}
car::Anova(fit16, type = 3)
```



```{.output}
Anova Table (Type III tests)

Response: help_intent
                     Sum Sq  Df   F value    Pr(>F)    
(Intercept)         11570.1   1 7326.1673 < 2.2e-16 ***
condition              41.3   1   26.1218 4.502e-07 ***
fg                      5.7   1    3.5959   0.05847 .  
gradef                  2.7   2    0.8668   0.42091    
condition:fg            0.5   1    0.3115   0.57698    
condition:gradef        9.2   2    2.9032   0.05573 .  
fg:gradef               4.1   2    1.3112   0.27039    
condition:fg:gradef     0.7   2    0.2066   0.81339    
Residuals             826.0 523                        
---
Signif. codes:  
0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
```



**What it says**, starting with the highest-order interaction:

- `condition:fg:gradef`: F(2, 523) = 0.21, p = .81. **No three-way interaction.**
- The two-way interactions are not significant either (condition × grade comes closest, p = .056).
- `condition`: F(1, 523) = 26.12, p < .001. CRMHL students are more willing to seek help.
- `fg` (p = .06) and `gradef` (p = .42): not significant.

:::

::: {.qstep}
### Step 6 · How big, and what next?



```{.r}
effectsize::eta_squared(car::Anova(fit16, type = 3), partial = TRUE)
```



```{.output}
# Effect Size for ANOVA (Type III)

Parameter           | Eta2 (partial) |       95% CI
---------------------------------------------------
condition           |           0.05 | [0.02, 1.00]
fg                  |       6.83e-03 | [0.00, 1.00]
gradef              |       3.30e-03 | [0.00, 1.00]
condition:fg        |       5.95e-04 | [0.00, 1.00]
condition:gradef    |           0.01 | [0.00, 1.00]
fg:gradef           |       4.99e-03 | [0.00, 1.00]
condition:fg:gradef |       7.90e-04 | [0.00, 1.00]

- One-sided CIs: upper bound fixed at [1.00].
```



```{.r}
options(contrasts = c("contr.treatment", "contr.poly"))   # back to R's default
```



Partial η² = .05 for condition, and around .01 or less for everything else. With no significant interactions, there's nothing to break down with simple effects (Page 4). The condition × grade result (p = .056) is close enough to mention as worth checking in future data, but not to interpret as a finding.
:::

::: {.qstep}
### Step 7 · Answer the question in plain words

**Plain answer:** No. The program's effect didn't depend on generation status, grade, or the two together; it helped about equally across all 12 groups.

**Write-up (APA style):**

> A 2 (condition) × 2 (generation status) × 3 (grade) ANOVA with Type III sums of squares showed a main effect of condition, *F*(1, 523) = 26.12, *p* < .001, partial η² = .05. The three-way interaction was not significant, *F*(2, 523) = 0.21, *p* = .81, nor were any two-way interactions (all *p*s > .05).
:::

::: {.qstep}
### If a check fails in your own data

Our data passed most checks, but yours might not. Here's what to do for each one:

- *Enough students in every combination of all the factors:* Combine small groups, or drop a factor: each factor multiplies the number of cells.
- *Roughly normal residuals:* Robust methods, or simplify the model.
- *Similar spread in every cell:* Use HC3 robust standard errors in `car::Anova()`.
- *Unequal cells: choose Type III sums of squares, with sum-to-zero contrasts:* Without this setting, Type III results can be wrong.

:::
::::

::: {.qwrong}
**What could go wrong?** **Seeing faces in clouds.** With 8 cell means, your eye will always spot some pattern. Trust the test, and treat surprising patterns as ideas to check in new data, not discoveries.
:::

::: {.qnext}
**Next chapter:** Chapter 19 shows how to analyze the same people measured several times (repeated-measures ANOVA).

[Go to Chapter 19 →](17-repeated-measures-anova.html)
:::
