
Here's a secret most statistics books bury on page 300: **no amount of clever math can rescue a badly designed study.** Measure the wrong thing, measure it sloppily, or measure the wrong people, and your numbers will be wrong no matter how fancy the analysis. Garbage in, garbage out.

So before we touch a single formula, let's learn how good data gets made. Think of this chapter as learning to pick good ingredients before you learn to cook. Eight short pages, lots of pictures, zero equations you need to memorize.

::: {.qprev}
Part 0 got R ready and the data clean. Good numbers start with good design, so that's where we go now.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** How was this study designed, and what kinds of variables did it measure?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `gender`: the student's gender. *Coded:* girl, boy, nonbinary
- `grade`: the student's grade. *Coded:* 6, 7 or 8
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)
- `sought_help`: whether the student actually went for help. *Coded:* 0 = no, 1 = yes

:::

## Page 1: Meet the data

::: {.say who="mateo"}
So, Ms. Rivera, what do I learn first?
:::

::: {.say who="rivera"}
Statistics always starts with **data**, so let's look at some real data instead of talking about it. Remember the survey every student filled out at the end of the year?
:::

::: {.say who="mateo"}
The one with the questions about counselors? Yeah, I did that one.
:::

::: {.say who="rivera"}
That's the one. Here's what it asked.
:::

:::: {.qcard}
::: {.qcard-title}
CRMHL Student Survey (end of year)
:::

1. What grade are you in? *6 / 7 / 8*
2. What is your gender? *girl / boy / nonbinary*
3. What language do you mostly speak at home?
4. Did either of your parents go to college? *yes / no*
5. How supported do you feel by your family? *1 (not at all) to 5 (very)*
6. Four statements about mental health, such as "Mental health problems are a sign of weakness." *1 (strongly disagree) to 5 (strongly agree)*
7. If you were struggling, how willing would you be to talk to a counselor? *1 (not at all) to 7 (very)*
8. This year, did you go to a counselor or another adult for help with how you were feeling? *yes / no*
9. About how many hours do you sleep on a school night?
::::

::: {.say who="mateo"}
And then what happens to everyone's answers?
:::

::: {.say who="rivera"}
They go into one big table. Suppose the first few students' answers look like this:
:::



|student_id |condition |gender | grade| stigma_post| help_intent| sought_help| sleep_hrs|
|:----------|:---------|:------|-----:|-----------:|-----------:|-----------:|---------:|
|ID001      |control   |girl   |     6|        2.75|           4|           0|       6.4|
|ID002      |control   |girl   |     8|        4.00|           5|           1|       8.5|
|ID003      |control   |boy    |     8|          NA|          NA|          NA|      10.0|
|ID004      |control   |girl   |     7|        2.00|           4|           0|       8.9|
|ID005      |control   |girl   |     6|        2.75|           5|           0|       9.2|
|ID006      |control   |girl   |     6|          NA|          NA|          NA|      10.1|



::: {.say who="mateo"}
Wait, some of them say NA.
:::

::: {.say who="rivera"}
Good eye! **NA** means "not available": that student didn't answer. Real data always has a few holes. Now notice how the table is built: **each row is one student**, and **each column is one thing we recorded** about them. Statisticians call each column a **variable**, because its value varies from student to student.
:::

::: {.qnote}
**Remember:** a dataset is a table. Rows are the people (here, 600 students in 20 schools). Columns are the variables.
:::

<details class="check"><summary>In this table, what is one row, and what is one column?</summary><div>One row is one student. One column is one variable, such as grade or hours of sleep.</div></details>

## Page 2: Two kinds of data: categories and numbers

::: {.say who="mateo"}
So the columns are all just answers. Are they all the same kind of thing?
:::

::: {.say who="rivera"}
No, and that's the **first big idea** in statistics. Look at two columns: `gender` and `sleep_hrs`. Can you take the average of each one?
:::

::: {.say who="mateo"}
Average sleep, sure: you add up the hours and divide. But average gender? That doesn't make sense.
:::

::: {.say who="rivera"}
Exactly. `gender` sorts students into **groups**, so it's **categorical** data. `sleep_hrs` is an amount you can do math with, so it's **numerical** data. For categories, we **count** how many fall in each group:
:::



```{.r}
table(survey$gender)
```



```{.output}

      boy      girl nonbinary 
      276       302        22 
```



::: {.say who="rivera"}
For numbers, we can **average**:
:::



```{.r}
mean(survey$sleep_hrs)
```



```{.output}
[1] 7.913833
```



::: {.say who="mateo"}
So 302 girls, 276 boys and 22 nonbinary students, and on average everyone sleeps about 7.9 hours.
:::

::: {.say who="rivera"}
Perfect. Here's our survey sorted into the two kinds:
:::

| Categorical (groups: count them) | Numerical (amounts: average them) |
|---|---|
| `condition`, `gender`, `grade`, `home_language`, `sought_help` | `sleep_hrs`, `stigma_post`, `help_intent`, `counselor_visits` |

::: {.say who="mateo"}
Why does it matter which kind it is?
:::

::: {.say who="rivera"}
Because it decides **everything you're allowed to do next**: which summary, which graph and, later, which test. Almost every chapter in this book starts by asking "is it a category or a number?"
:::

::: {.qnote}
**Remember:** categorical = groups (count them). Numerical = amounts (average them).
:::

<details class="more"><summary>Go deeper: what about grade?</summary><div>Grade (6, 7, 8) is written with numbers, but we use it to sort students into groups, so we treat it as categorical here. A column that <em>looks</em> like numbers isn't automatically numerical: ask what the numbers mean.</div></details>

<details class="check"><summary>Is <code>sought_help</code> (0 = no, 1 = yes) categorical or numerical?</summary><div>Categorical: it puts students into two groups. The 0 and 1 are just labels.</div></details>

## Page 3: What math is allowed?

::: {.say who="mateo"}
So numbers are numbers, right? I can do any math with them?
:::

::: {.say who="rivera"}
Not quite. Think about a basketball team. If jersey numbers 7 and 23 are on the court, is their average, 15, meaningful?
:::

::: {.say who="mateo"}
Ha, no. The numbers are just names.
:::

::: {.say who="rivera"}
Right. Statisticians sort variables into **four levels**, from "least math allowed" to "most math allowed":
:::

1. **Nominal** (names only): `home_language`, `condition`. You can only count.
2. **Ordinal** (an order, but uneven steps): a 1-to-5 agree scale. "Agree" is above "neutral," but is the step from 3 to 4 the same size as 4 to 5? Nobody knows.
3. **Interval** (even steps, no true zero): temperature in °F. 80° is 10 more than 70°, but 0° doesn't mean "no temperature."
4. **Ratio** (even steps **and** a true zero): `sleep_hrs`, `counselor_visits`. 0 visits really means none, so 4 visits is twice 2 visits.

::: {.say who="mateo"}
Our stigma score is from 1-to-5 answers. So it's ordinal? Can we even average it?
:::

::: {.say who="rivera"}
Great question, and researchers argue about it! In practice, when we **add up several** ordinal answers, like the four stigma statements, the total behaves much like a number with even steps, so most researchers treat it as interval and average it. That's what this book does with `stigma_post`. Just know it's a judgment call, not a law.
:::

::: {.qnote}
**Remember:** the level of a variable tells you what math is allowed. You can't average jersey numbers.
:::

<details class="check"><summary>Which level is <code>counselor_visits</code>, and why?</summary><div>Ratio: the steps are even (each visit counts the same) and 0 means no visits at all.</div></details>

## Page 4: Turning an idea into a number

::: {.say who="mateo"}
Here's what I don't get. "Stigma" is a feeling. How did it end up as a number like 2.75?
:::

::: {.say who="rivera"}
That's one of the hardest jobs in research. Stigma is real, but you can't see it or weigh it. Ideas like that are called **constructs**. To study one, you choose something you *can* record that stands in for it. That stand-in is the **operational definition**.
:::

::: {.say who="mateo"}
Like using a thermometer because you can't see "being sick"?
:::

::: {.say who="rivera"}
Exactly like that. For stigma, our stand-in is the four statements in question 6. Each student rated them from 1 to 5, and their **average** became `stigma_post`. Here's the first student:
:::



```{.r}
survey |>
  slice(1) |>                                            # the first student
  select(stig1, stig2, stig3, stig4, stigma_post)
```



```{.output}
  stig1 stig2 stig3 stig4 stigma_post
1     3     2     3     3        2.75
```



::: {.say who="mateo"}
So their four answers averaged out to 2.75.
:::

::: {.say who="rivera"}
Yes. And every stand-in has trade-offs. A survey is cheap and quick, but students might answer the way they think they *should*. A different stand-in, like whether they actually visited a counselor (`sought_help`), measures behavior instead of attitude. Good studies often use both.
:::

::: {.qnote}
**Remember:** a study is only as good as the match between the idea you care about and the number you actually record.
:::

<details class="check"><summary>Name a construct from our survey and how it was measured.</summary><div>For example, willingness to seek help (the construct), measured by one question rated 1 to 7 (<code>help_intent</code>).</div></details>

## Page 5: Is the measure any good?

::: {.qwords}
**New words on this page**

- **Correlation:** A number from −1 to +1 for how strongly two measurements move together in a straight line.
- **Reliability (Cronbach's α):** How consistently a set of items measures the same thing, from 0 to 1 (about .70 or higher is acceptable).
:::

::: {.say who="mateo"}
How do we know those four statements actually measure stigma?
:::

::: {.say who="rivera"}
We check two things. Picture a dartboard. **Reliability** asks: do your darts land close together? **Validity** asks: are they landing on the bullseye?
:::

::: {.say who="mateo"}
So you could be reliable but not valid, if all your darts cluster in the wrong spot?
:::

::: {.say who="rivera"}
Exactly! A bathroom scale that's always 5 pounds off is reliable (consistent) but not valid (wrong). For our stigma statements, reliability means they should **agree with each other**: a student who agrees with one should tend to agree with the others. Let's check:
:::



```{.r}
att <- read.csv("school_attitudes.csv")
round(cor(att[, c("stig1", "stig2", "stig3", "stig4")]), 2)
```



```{.output}
      stig1 stig2 stig3 stig4
stig1  1.00  0.46  0.44  0.35
stig2  0.46  1.00  0.40  0.32
stig3  0.44  0.40  1.00  0.33
stig4  0.35  0.32  0.33  1.00
```



::: {.say who="mateo"}
They're all positive: 0.32 up to 0.46.
:::

::: {.say who="rivera"}
So they move together, as they should. One number sums this up, **Cronbach's alpha**: here it's 0.71. Around 0.70 or higher is usually called acceptable. Validity is harder: we'd show that stigma scores relate to things they *should* relate to, such as lower willingness to seek help. (They do: the correlation is −0.44, as Chapter 6 shows.)
:::

::: {.qnote}
**Remember:** reliable = consistent (darts close together). Valid = measures the right thing (darts on target). You need both.
:::

<details class="check"><summary>A thermometer always reads 2 degrees too high. Reliable, valid, both or neither?</summary><div>Reliable (it's consistent) but not valid (it's wrong every time).</div></details>

## Page 6: Samples and populations

::: {.say who="mateo"}
We surveyed 600 students. Is that everyone?
:::

::: {.say who="rivera"}
It's everyone in our study, but not everyone we *care about*. We want to know about **all** middle-school students like ours. That whole group is the **population**. The 600 we actually measured are a **sample**.
:::

::: {.say who="mateo"}
Why not just survey all of them?
:::

::: {.say who="rivera"}
Way too many, too expensive, too slow. So we use the sample to make an educated guess about the population. Think of tasting soup: you don't drink the whole pot to know if it needs salt. One spoonful works, **if you stir first**.
:::

::: {.say who="mateo"}
What's the stirring part?
:::

::: {.say who="rivera"}
Choosing the sample **fairly**, so it looks like the population. If we only surveyed students who already like counselors, our "spoonful" would taste wrong. Our numbers have names for this, too: a number about the sample, like our average sleep of 7.9 hours, is a **statistic**. The true average for the population, which we never get to see, is a **parameter**.
:::



```{.r}
mean(survey$sleep_hrs)   # a statistic: from our sample
```



```{.output}
[1] 7.913833
```



::: {.qnote}
**Remember:** sample = who you measured. Population = who you want to know about. A fair sample lets one tell you about the other.
:::

<details class="more"><summary>Go deeper: why this matters later</summary><div>From Chapter 10 on, every test asks one question: is a pattern in our sample big enough that it probably exists in the population too, or could it just be the luck of who ended up in the sample? That's what p-values and confidence intervals are for.</div></details>

<details class="check"><summary>Our 600 students' average willingness is 4.8. Is that a statistic or a parameter?</summary><div>A statistic: it comes from the sample. The parameter would be the average for all students like them.</div></details>

::: {.qnext}
We know who we're learning about. Next: inside a study, which variables are the knobs we change, and which is the outcome we watch?
:::

## Page 7: Causes and outcomes

::: {.qwords}
**New words on this page**

- **Predictor:** A variable used to predict or explain the outcome (also called an independent variable).
:::

::: {.say who="mateo"}
The whole point of the study was to see if CRMHL works, right?
:::

::: {.say who="rivera"}
Right. So we have one thing we think might **cause** a change, and one thing that might **change**. The possible cause is the **independent variable**, sometimes called the predictor. The thing that might change is the **dependent variable**, or outcome.
:::

::: {.say who="mateo"}
So `condition` is the independent variable, and something like `help_intent` is the dependent variable?
:::

::: {.say who="rivera"}
You got it. An easy way to remember: the dependent variable **depends** on the independent one. Think of a light switch and a light bulb. The switch is independent: you flip it. The bulb is dependent: it responds.
:::



```{.r}
survey |>
  group_by(condition) |>
  summarise(mean_willingness = mean(help_intent, na.rm = TRUE))
```



```{.output}
# A tibble: 2 × 2
  condition mean_willingness
  <fct>                <dbl>
1 control               4.47
2 CRMHL                 5.06
```



::: {.say who="mateo"}
CRMHL students average 5.06 and control students 4.47. So CRMHL worked!
:::

::: {.say who="rivera"}
Careful! That's a promising difference, but two things could still fool us: luck (which Chapter 13 tests) and an unfair comparison. That second one is the next page.
:::

::: {.qnote}
**Remember:** independent variable = the possible cause (the switch). Dependent variable = the outcome (the bulb).
:::

<details class="check"><summary>A study asks whether more sleep leads to better test scores. Which is the independent variable?</summary><div>Sleep: it's the possible cause. Test scores are the dependent variable.</div></details>

## Page 8: Making the comparison fair

::: {.qwords}
**New words on this page**

- **Random assignment:** Using chance to decide who gets which condition, so the groups start out alike.
:::

::: {.say who="mateo"}
Why might the comparison be unfair?
:::

::: {.say who="rivera"}
Imagine the principal had **chosen** which schools got CRMHL, and picked the schools that already cared most about mental health. Then CRMHL schools might score higher even if the program did nothing.
:::

::: {.say who="mateo"}
So how do you stop that?
:::

::: {.say who="rivera"}
You let **chance** decide. Flip a coin for each school: heads, CRMHL; tails, control. That's **random assignment**. Now any differences between schools, like how much they already cared, get spread evenly across both groups, so the only systematic difference left is the program.
:::

::: {.say who="mateo"}
Did our study do that?
:::

::: {.say who="rivera"}
Yes: the 20 schools were randomly split, 10 and 10. One way to see that it worked is to compare the groups **before** the program started. They should be similar:
:::



```{.r}
survey |>
  group_by(condition) |>
  summarise(mean_stigma_before = mean(stigma_pre))
```



```{.output}
# A tibble: 2 × 2
  condition mean_stigma_before
  <fct>                  <dbl>
1 control                 2.94
2 CRMHL                   2.82
```



::: {.say who="mateo"}
2.94 and 2.82. Pretty close.
:::

::: {.say who="rivera"}
Close, so the groups started on a similar footing. A study where you randomly assign the cause is an **experiment**, and it's the best way to show cause and effect. When you can only observe groups as they already are, it's an **observational study**, and you have to be much more careful about other explanations (Chapter 25).
:::

::: {.qnote}
**Remember:** random assignment makes groups alike at the start, so a difference at the end can be blamed on the cause.
:::

<details class="check"><summary>Why is "let the principal choose" a problem?</summary><div>The principal's choice might be linked to the outcome (picking keen schools), so we couldn't tell the program's effect apart from that choice.</div></details>

## Page 9: Two kinds of mistakes

::: {.qwords}
**New words on this page**

- **Mean:** The average: add the values and divide by how many there are.
- **Confidence interval (CI):** A range of believable values for the true answer, usually 95%.
- **Precision:** How little a statistic bounces around from sample to sample. Precise = a narrow sampling distribution.
:::

::: {.say who="mateo"}
Even with a fair study, can the numbers still be wrong?
:::

::: {.say who="rivera"}
Yes, in two different ways. Back to the dartboard. **Random error** is darts scattering around the bullseye: some too high, some too low. It's annoying, but it averages out, and bigger samples shrink it.
:::

::: {.say who="mateo"}
And the other kind?
:::

::: {.say who="rivera"}
**Bias**: all your darts drift to the same wrong spot. If students tell us they sleep more than they really do, every answer leans the same way. A bigger sample doesn't fix that; you'd just get a very precise wrong answer.
:::

::: {.say who="mateo"}
So bias is worse?
:::

::: {.say who="rivera"}
Usually, yes, because you can't see it in the data. You prevent it with good design: fair samples, random assignment and well-worded questions. Random error, on the other hand, is exactly what statistics is built to measure. Every confidence interval in this book is a way of saying "here's how much random error there might be."
:::

::: {.qnote}
**Remember:** random error scatters and averages out. Bias pushes everything the same wrong way, and only good design prevents it.
:::

<details class="more"><summary>Go deeper: regression to the mean</summary><div>If you pick the students with the very highest stigma in September, they'll probably score a bit lower in May even with no program at all, because part of their extreme score was a bad day (random error) that won't repeat. That's why a study needs a control group: to see how much change happens anyway.</div></details>

<details class="check"><summary>Students all round their sleep up by half an hour. Random error or bias?</summary><div>Bias: everyone's answer leans the same way.</div></details>

## Do it in R

However you collect data, it usually ends up as a table: one **row** per student, one **column** per variable (a **data frame**). Check what type R thinks each column is:



```{.r}
survey |> select(school_id, condition, grade, sleep_hrs, first_gen, sought_help) |> str()
```



```{.output}
'data.frame':	600 obs. of  6 variables:
 $ school_id  : chr  "S01" "S01" "S01" "S01" ...
 $ condition  : Factor w/ 2 levels "control","CRMHL": 1 1 1 1 1 1 1 1 1 1 ...
 $ grade      : int  6 8 8 7 6 6 8 7 8 6 ...
 $ sleep_hrs  : num  6.4 8.5 10 8.9 9.2 10.1 7.5 6.6 9.2 6.2 ...
 $ first_gen  : logi  TRUE FALSE FALSE TRUE FALSE FALSE ...
 $ sought_help: int  0 1 NA 0 0 NA 0 1 0 NA ...
```



```{.r}
mean(survey$sought_help, na.rm = TRUE)
```



```{.output}
[1] 0.3173759
```



::: {.box .code}
Here's what each part does:

- `survey[, c(...)]` picks those columns; `str()` shows each column's type: `chr` = text, `int` = whole numbers, `num` = decimals, `logi` = TRUE/FALSE.
- The **mean of a 0/1 variable is the proportion of 1s**: here, the share of students who sought help. `na.rm = TRUE` skips missing answers.

:::

## Page 10: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. Gender and home language are \_\_\_\_\_ variables; sleep hours is a \_\_\_\_\_ variable.</summary><div>categorical; numerical (continuous)</div></details>

<details class="check"><summary>b. A variable whose categories have an order but unequal gaps (like "never, sometimes, often") is \_\_\_\_\_.</summary><div>ordinal</div></details>

<details class="check"><summary>c. Turning an idea like "stigma" into something you can measure is called \_\_\_\_\_.</summary><div>operationalizing (an operational definition)</div></details>

<details class="check"><summary>d. A measure that gives consistent results is \_\_\_\_\_; one that measures what it's supposed to is \_\_\_\_\_.</summary><div>reliable; valid</div></details>

<details class="check"><summary>e. The variable a researcher changes is the \_\_\_\_\_ variable; the outcome measured is the \_\_\_\_\_ variable.</summary><div>independent; dependent</div></details>

<details class="check"><summary>f. Assigning students to conditions by chance is called \_\_\_\_\_.</summary><div>random assignment</div></details>

<details class="check"><summary>g. A false alarm (finding an effect that isn't real) is a \_\_\_\_\_ error; a miss is a \_\_\_\_\_ error.</summary><div>Type I; Type II</div></details>

**2. Classify the survey's variables.** For each one, say whether it's categorical or numerical: `condition`, `grade`, `first_gen`, `family_support`, `help_intent`, `sought_help`, `counselor_visits`.

<details class="check"><summary>Answer</summary><div>`condition`, `first_gen` and `sought_help` are categorical (two categories each). `grade` has an order (6, 7, 8) and can be treated as numbers or categories. `family_support`, `help_intent` (a 1–7 rating) and `counselor_visits` (a count) are numerical. `str(survey)` shows how R stored each one.</div></details>

**3. Design.** In our study, schools (not individual students) were put in the CRMHL or control condition. Why does that matter for a fair comparison?

<details class="check"><summary>Answer</summary><div>Students in the same school share teachers, neighborhoods and culture, so a difference between conditions could partly be a difference between schools. With 10 schools per condition, the fair comparison involves schools as well as students, which is why Chapter 28 (multilevel models) matters.</div></details>

## Summary

- **Operationalization** turns a construct (an idea like stress) into a measure (a stress survey score).
- Scales of measurement: **nominal** (labels), **ordinal** (order), **interval** (equal gaps), **ratio** (true zero). Variables can also be **continuous** or **discrete**, **categorical** or **quantitative**.
- **Reliability** is consistency; **validity** is measuring and concluding the right thing (construct, internal, external validity).
- **Predictors** (independent variables) and **outcomes** (dependent variables).
- **Random assignment** in experiments supports cause-and-effect claims; observational studies find associations.
- Threats include confounding, selection, history, maturation, testing, **regression to the mean**, attrition, nonresponse, experimenter bias, demand effects and placebo effects.
- **Probability samples** (simple random, systematic, stratified, cluster) protect against bias. **Bias** doesn't shrink with sample size; **random error** does.
- **Random sampling** supports generalizing; **random assignment** supports causal claims.

::: {.qnext}
**Next chapter:** Chapter 2 shows how to describe a set of scores with a few numbers.

[Go to Chapter 2 →](02-descriptives.html)
:::
