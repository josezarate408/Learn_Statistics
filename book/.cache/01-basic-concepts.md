
Here's a secret most statistics books bury on page 300: **no amount of clever math can rescue a badly designed study.** Measure the wrong thing, measure it sloppily, or measure the wrong people, and your numbers will be wrong no matter how fancy the analysis. Garbage in, garbage out.

So before we touch a single formula, let's learn how good data gets made. Think of this chapter as learning to pick good ingredients before you learn to cook. Eight short pages, lots of pictures, zero equations you need to memorize.

::: {.qnote}
**The whole chapter in one breath:** turn ideas into good **measures**, know what **type** of variable you have, make **fair comparisons** (random assignment), pick a sample that represents the **population** (random sampling), and watch for the sneaky ways a study can fool you.
:::

::: {.qprev}
Part 0 got R ready and the data clean. Good numbers start with good design, so that's where we go now.
:::

::: {.qproblem}
Design a study that can fairly answer: **does the CRMHL program reduce students' mental health stigma?** Each page adds one piece of the design.
:::

::: {.qdata}
**The data in this chapter**

We use `survey`, our school mental-health survey (the file `school_survey.csv`): **600 students** from **20 middle schools**, one row per student and one column per variable. Half the schools taught the CRMHL program and half didn't (control). This chapter uses these columns:

- `school_id`: which school the student attends (20 schools, 30 students each). *Values:* S01 to S20
- `condition`: which program the student's school got. *Values:* "control" or "CRMHL"
- `grade`: the student's grade. *Values:* 6, 7 or 8
- `first_gen`: whether the student is first-generation (parents did not go to college). *Values:* TRUE or FALSE
- `sought_help`: whether the student actually went for help. *Values:* 0 = no, 1 = yes
- `sleep_hrs`: hours of sleep on a school night. *Values:* hours, e.g. 7.5
:::

## Page 1: From an idea to a number

:::: {.qpage}
::: {.qstep}
Quick: how much stress are you feeling right now? You can't put it on a kitchen scale. Stress is real, but you can't see it or hold it. Researchers call ideas like this **constructs** (a fancy word for "a real thing you can't observe directly"): stress, learning, happiness, stigma.

So how do you study something invisible? You pick something you **can** record that stands in for it. That stand-in is called an **operational definition**, which is just researcher-speak for "here's exactly how we'll measure it."

<svg class="qfig" viewBox="0 0 360 130" role="img" aria-label="A construct cloud connected to measurable things">
<g font-family="Comic Neue, Comic Relief, sans-serif" font-size="14" text-anchor="middle">
<defs><marker id="a02" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="#323232"/></marker></defs>
<ellipse cx="70" cy="65" rx="62" ry="38" fill="#f3ecfb" stroke="#8a4fd3" stroke-width="2.5" stroke-dasharray="6 4"/>
<text x="70" y="60" font-weight="700" fill="#8a4fd3">Stress</text><text x="70" y="78" fill="#8a4fd3" font-size="12">(the idea)</text>
<rect x="200" y="8" width="150" height="30" rx="10" fill="#fff" stroke="#323232" stroke-width="1.8"/><text x="275" y="28">10-question survey</text>
<rect x="200" y="50" width="150" height="30" rx="10" fill="#fff" stroke="#323232" stroke-width="1.8"/><text x="275" y="70">heart rate before a test</text>
<rect x="200" y="92" width="150" height="30" rx="10" fill="#fff" stroke="#323232" stroke-width="1.8"/><text x="275" y="112">visits to the nurse</text>
<path d="M132 55 L196 25" stroke="#323232" stroke-width="1.8" marker-end="url(#a02)"/><path d="M134 65 L196 65" stroke="#323232" stroke-width="1.8" marker-end="url(#a02)"/><path d="M132 75 L196 105" stroke="#323232" stroke-width="1.8" marker-end="url(#a02)"/>
</g></svg>
:::

::: {.qstep}
Think of it like a parent checking a child for a fever. You can't see "sick," so you grab a thermometer. "Sick" is the construct; the number on the thermometer is the measure.

Every stand-in has trade-offs. Asking people how much they slept is cheap, but people misremember (we all think we slept more than we did). A fitness tracker is precise, but it only knows whether you were moving, not whether you were asleep. There's no perfect measure, only a well-chosen one.
:::

::: {.qnote}
**Remember:** a study is only as good as the match between the idea you care about and the number you actually record.
:::



::: {.qback}
Stigma is a construct. We'll measure it with a four-question survey (1–5), and help-seeking with whether a student actually visited a counselor.
:::

::: {.qnext}
You've turned an invisible idea into a number you can write down. Next question: what kind of number is it, and what math is it allowed to do?
:::
::::

<details class="check"><summary>Name a construct and two ways to measure it.</summary><div>For example, help-seeking: "Would you talk to a counselor?" (1–7), or whether the student actually visited the counselor.</div></details>

## Page 2: What kind of variable is it?

::: {.qwords}
**New words on this page**

- **Median:** The middle value once the data are lined up from smallest to largest.
:::

:::: {.qpage}
::: {.qstep}
Not all numbers are created equal. Some numbers are just labels wearing a number costume (your jersey number, your zip code). Others are real amounts you can add and average. The key question for any number: **what math is allowed on it?** You can't average jersey numbers, and nobody says 2nd place was "twice as slow" as 1st.

Statisticians sort numbers into four **scales of measurement**. Here they are, using a race:

| Scale | In the race | Can you… |
|---|---|---|
| **Nominal** | jersey colors | count them |
| **Ordinal** | 1st, 2nd, 3rd (gaps unknown) | also find the median |
| **Interval** | clock time they finished | also average and subtract |
| **Ratio** | time it took (true zero) | also say "twice as long" |
:::

::: {.qstep}
Read the table from top to bottom: each row lets you do everything the row above allows, plus one more thing.

**Continuous or discrete?** Here's a handy test: if you'd **pour** it (water, hours of sleep), it's **continuous**: it can take any value in between, like 7.38 hours. If you'd **count** it (eggs, absences), it's **discrete**: you can't miss 2.5 days of school.

In practice, the split you'll use most is simpler: **categorical** (labels, like "control" or "CRMHL": summarize them by counting) vs **quantitative** (real amounts, like stigma scores: summarize them with averages and spreads).
:::

::: {.qnote}
**A sneaky case: rating scales.** "1 = strongly disagree … 5 = strongly agree" looks like an amount, but it's really more like finishing places: is the jump from "agree" to "strongly agree" the same size as "neutral" to "agree"? Nobody knows. Technically that makes them ordinal. In practice, averaging several rating questions into one score is so common that it's considered fine, and we'll do it too.
:::



::: {.qback}
Stigma scores (1–5, averaged) are quantitative; condition (CRMHL or control) and sought help (yes/no) are categorical. That decides which analyses we can use later.
:::

::: {.qnext}
You know what kind of number you've got. But is it a good number? Next: the two tests every measure has to pass.
:::
::::

<details class="check"><summary>Classify: zip code, number of books read, class rank, temperature in °C.</summary><div>Nominal (labels, even though they're digits), ratio, ordinal, interval.</div></details>

## Page 3: Consistent, and on target

::: {.qwords}
**New words on this page**

- **Reliability (Cronbach's α):** How consistently a set of items measures the same thing, from 0 to 1 (about .70 or higher is acceptable).
- **Random assignment:** Using chance to decide who gets which condition, so the groups start out alike.
:::

:::: {.qpage}
::: {.qstep}
You've picked your measure. Now, is it any good? Two questions.

**Question 1: Is it consistent?** That's **reliability**. Picture stepping on a bathroom scale three times in a minute and getting 150, then 162, then 141. Even if it averages out right, you can't trust any single reading.

Three ways to check consistency:

- **Test–retest:** measure the same people twice, a little apart. Similar scores = consistent.
- **Inter-rater:** have two people score the same thing (say, two teachers grading the same essay). Agreement = consistent.
- **Internal consistency:** check whether the questions on a survey agree with each other, since they're supposed to measure the same thing.

:::

::: {.qstep}
**Question 2: Is it measuring the right thing?** That's **validity**. It comes in three flavors:

- **Construct validity:** does your "stress survey" actually measure stress, or just how much someone likes to complain?
- **Internal validity:** if you find a difference, did your program really **cause** it, or did something else? (Random assignment, on Page 6, is the hero here.)
- **External validity:** would the results hold for other people, other places, other years?

:::

::: {.qnote}
**Remember: reliable doesn't mean valid.** A bathroom scale that always reads exactly 5 pounds too heavy is perfectly consistent, and perfectly wrong, every single time.
:::



::: {.qback}
We'll check that the four stigma questions agree (reliability) and that the scale relates to help-seeking as expected (validity).
:::

::: {.qnext}
A good measure is consistent and hits its target. Next: **who** we measure: the difference between the population we care about and the sample we actually study.
:::
::::

<details class="check"><summary>Two teachers grade the same essays and agree closely. Which kind of reliability is that?</summary><div>Inter-rater reliability.</div></details>

## Page 4: Samples and populations

:::: {.qpage}
::: {.qstep}
So far we've talked about **what** to measure. Now: **who** do we measure?

Imagine you've made a giant pot of soup and want to know if it needs salt. You don't drink the whole pot. You taste a spoonful.

- The **population** is everyone you want to draw conclusions about: the whole pot. ("All middle school students in districts like ours.")
- The **sample** is the people you actually measure: the spoonful. ("The 600 students we surveyed.")
- The **sampling frame** is the list you pick your sample from. If someone isn't on the list, they can't end up in your sample, like a fishing net with a hole in it.

The whole point of statistics, from here to the end of the book, is figuring out how much the spoonful can tell you about the pot.
:::

::: {.qformula}
$$\bar{x} \text{ estimates } \mu$$

$$s \text{ estimates } \sigma$$

$$\hat{p} = \frac{x}{n} \text{ estimates } p$$

| Symbol | Means | Sample or population? |
|---|---|---|
| $\bar{x}$, $s$, $\hat{p}$ | sample mean, sample SD, sample proportion (Latin letters) | **sample**: you calculate them |
| $\mu$, $\sigma$, $p$ | "mu," "sigma," p: the true mean, SD and proportion (Greek letters) | **population**: unknown, estimated |
| $x$ | number of "yes" answers | e.g., students who sought help |
| $n$ | sample size | |

**In plain English:** The average of the people you measured (x-bar) is your best guess at the average of everyone you care about (mu). Same idea, different scale: spoonful vs whole pot.

**Does R calculate this for you?** R calculates x̄ for you with `mean()`. It can never calculate μ: that's the population value we're guessing at. This is an idea, not a calculation.
:::

::: {.qstep}
How you scoop the spoonful matters. Here are four ways to choose 8 students out of 40 (orange = chosen):



![Four ways of choosing 8 students from 40 (orange = chosen).](figures/ch01-o02_p7-1.png)


:::

::: {.qnote}
**Tip:** even "every student in my school this year" is usually a sample. You probably care about next year's students too, or students at other schools. If your conclusions reach further than the people you measured, you have a sample.
:::



::: {.qback}
Our population is middle school students in districts like ours; we'll sample 20 schools and survey 30 students in each.
:::

::: {.qnext}
We know who we're learning about. Next: inside a study, which variables are the knobs we change, and which is the outcome we watch?
:::
::::

<details class="check"><summary>A survey sent only through a parent app. Who might be missing?</summary><div>Families without the app, smartphones or reliable internet: a gap in the sampling frame.</div></details>

::: {.qtip}
**Tip:** Before analyzing anything, write down in one sentence what each variable measures and how. If you can't, you're not ready to analyze it yet.
:::

## Page 5: Knobs and outcomes

::: {.qwords}
**New words on this page**

- **Predictor:** A variable used to predict or explain the outcome (also called an independent variable).
:::

:::: {.qpage}
::: {.qstep}
Now that we know who we're studying, let's name the parts of a study.

Think of a shower. You fiddle with the **knobs**; the **water temperature** responds. In a study, the knobs are the **predictors** (what you change, or what you think makes a difference), and the water temperature is the **outcome** (what responds).

Annoyingly, these go by several names, so here's your decoder ring:

| Name here | Other names | Example |
|---|---|---|
| **Predictor** | independent variable (IV), factor | Did the school get the program? |
| **Outcome** | dependent variable (DV), response | Students' stigma afterward |
:::

::: {.qstep}
"Dependent" makes sense once you hear it: the outcome *depends on* the predictor (or so we think).
:::



::: {.qback}
Condition is the predictor (the knob we turn); stigma after the program is the outcome.
:::

::: {.qnext}
You've named the knobs and the outcome. Next: how to compare groups fairly, so the knobs get the credit (or the blame) they deserve.
:::
::::

<details class="check"><summary>A study asks whether hours of sleep predict grades. Which is the outcome?</summary><div>Grades.</div></details>

## Page 6: Fair comparisons

:::: {.qpage}
::: {.qstep}
Say you want to know if the CRMHL program lowers stigma. You give it to some schools and not others, then compare. But which schools get it? This is where studies live or die.

Remember picking teams at recess? If the captains choose, all the best players end up on one team, and of course that team wins. If you **flip a coin** for each kid, talent splits roughly evenly. That coin flip is **random assignment**: letting chance decide who gets the treatment. A study where the researcher assigns the treatment is called an **experiment**.

<svg class="qfig" viewBox="0 0 360 120" role="img" aria-label="A coin splits mixed students into two similar groups">
<g font-family="Comic Neue, Comic Relief, sans-serif" font-size="13" text-anchor="middle">
<defs><marker id="b02" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="#323232"/></marker></defs>
<g><circle cx="30" cy="40" r="7" fill="#e07b00"/><circle cx="50" cy="40" r="7" fill="#2f86b8"/><circle cx="70" cy="40" r="7" fill="#1f9d55"/><circle cx="30" cy="62" r="7" fill="#2f86b8"/><circle cx="50" cy="62" r="7" fill="#e07b00"/><circle cx="70" cy="62" r="7" fill="#1f9d55"/><circle cx="40" cy="84" r="7" fill="#1f9d55"/><circle cx="60" cy="84" r="7" fill="#e07b00"/></g>
<text x="50" y="112" fill="#646464">all kinds of students</text>
<circle cx="160" cy="60" r="20" fill="#f6d365" stroke="#323232" stroke-width="2"/><text x="160" y="65" font-weight="700">coin</text>
<path d="M90 60 L136 60" stroke="#323232" stroke-width="1.8" marker-end="url(#b02)"/><path d="M182 50 L240 30" stroke="#323232" stroke-width="1.8" marker-end="url(#b02)"/><path d="M182 70 L240 92" stroke="#323232" stroke-width="1.8" marker-end="url(#b02)"/>
<g><circle cx="260" cy="25" r="7" fill="#e07b00"/><circle cx="280" cy="25" r="7" fill="#2f86b8"/><circle cx="300" cy="25" r="7" fill="#1f9d55"/><circle cx="320" cy="25" r="7" fill="#e07b00"/></g>
<g><circle cx="260" cy="95" r="7" fill="#2f86b8"/><circle cx="280" cy="95" r="7" fill="#1f9d55"/><circle cx="300" cy="95" r="7" fill="#e07b00"/><circle cx="320" cy="95" r="7" fill="#1f9d55"/></g>
<text x="290" y="48" fill="#2f86b8" font-weight="700">program</text><text x="290" y="80" fill="#7a8794" font-weight="700">control</text>
</g></svg>

Here's the magic: with random assignment, the two groups end up alike in **everything except the treatment**, even things you never thought to measure, like motivation or family stress. So if the groups differ afterward, the treatment is the prime suspect.
:::

::: {.qstep}
Sometimes you **can't** flip the coin. You can't randomly assign students to be first-generation college-goers, or to grow up with less money. Then researchers turn into **detectives**:

- **Observational studies** watch what happens naturally, without assigning anything.
- **Quasi-experiments** ("almost experiments") compare groups that already exist, like two schools where one happened to adopt a new curriculum.
- **Case studies** look closely at one person, class or school.

Detectives can still solve cases, but they have to work harder to rule out the other suspects.
:::



::: {.qback}
We'll randomly assign **schools** to CRMHL or control, so the two groups start out alike in everything except the program.
:::

::: {.qnext}
Random assignment gives you a fair fight. But even fair fights have dirty tricks. Next: the traps to watch for, including the sneakiest one of all.
:::
::::

<details class="check"><summary>Students choose whether to join a workshop, and joiners get better grades. Why can't you conclude the workshop worked?</summary><div>Joiners were probably more motivated to begin with. Without random assignment, motivation is a rival explanation.</div></details>

## Page 7: Threats, and regression to the mean

::: {.qwords}
**New words on this page**

- **Confounder:** A third variable that causes both things you're studying, creating a link that isn't cause and effect.
:::

:::: {.qpage}
::: {.qstep}
Even a fair comparison has booby traps. Here's your field guide to the usual suspects, the things that can make a study tell you something false:

- **Confounding:** a third thing causes both what you changed and what you measured.
- **Selection:** the groups were different before the study even started.
- **History:** something else happened at the same time (a celebrity talked about therapy on TikTok, say).
- **Maturation:** people change on their own as they grow up.
- **Attrition:** people drop out, and the ones who leave aren't random.
- **Placebo and demand effects:** people behave differently just because they know they're in a study.

:::

::: {.qstep}
And the sneakiest trap of all: **regression to the mean**. It's a mouthful, but the idea is simple: extreme scores tend to drift back toward average next time, all by themselves.

Watch it happen. Pick the 10% most stressed students in September. Give them **absolutely nothing**. Then measure them again in May:



![Regression to the mean: the most stressed students in September score lower in May, with no help at all.](figures/ch01-o02_p6-1.png)



They "improved" by about 9 points. With no help. By luck alone. If you'd given them a program, you'd have been tempted to take the credit.
:::

::: {.qnote}
Think of it like a basketball player's career-best 45-point game. That night took skill **plus** a lucky streak, so the next game will probably be lower, not because they got worse, but because the luck ran out. **Remember:** whenever people are picked **because** they scored extremely high or low, ask: compared with what?
:::



::: {.qback}
We'll measure every student before and after, and compare with control schools, so maturation and regression to the mean affect both groups equally.
:::

::: {.qnext}
Most of those threats are about bias. Last page: the two kinds of error (bias and random error), and the two different jobs randomness does: choosing who is in the sample, and deciding who gets the program.
:::
::::

<details class="check"><summary>The lowest-scoring 5% of readers get a tutor and improve the next term. Why isn't that proof the tutor worked?</summary><div>Regression to the mean: extreme scorers tend to move toward average anyway. You need a comparison group.</div></details>

## Page 8: Bias vs random error, sampling vs assignment

:::: {.qpage}
::: {.qstep}
Last page: two kinds of mistakes, and two kinds of "random." Picture throwing darts at a bullseye.

- **Random error** is when your darts scatter all over the place. It's the luck of the draw, and the good news is that a bigger sample **shrinks** it.
- **Bias** is when your whole cluster of darts lands off to one side. A bigger sample **doesn't** fix it; you just get a tighter cluster in the wrong place.



![Random error (scattered darts) versus bias (darts clustered in the wrong place).](figures/ch01-o02_p8-1.png)



That's why a huge but biased sample (say, 1,200 replies to an Instagram poll) gives you a very precise, very **wrong** answer.
:::


::: {.qstep}
Now, the two "randoms," which do completely different jobs. Think of throwing a party:

| | Decides | Lets you claim |
|---|---|---|
| **Random sampling** | who's **invited** | results generalize to the population |
| **Random assignment** | who gets **cake** | the cake **caused** the difference |

The CRMHL trial randomly **assigned** schools (strong causal evidence) but didn't randomly **sample** them, so be careful generalizing.
:::



::: {.qsolved}
**Problem solved:** our design measures stigma with a reliable four-item scale, randomly assigns 20 schools to CRMHL or control, measures students before and after, and is honest about who the results apply to. That's exactly the CRMHL survey we'll analyze for the rest of the book.
:::

::::

<details class="check"><summary>A study randomly assigns volunteers to two programs. What can it claim, and what can't it?</summary><div>It can claim the program caused differences among these volunteers, but generalizing beyond volunteers needs care (no random sampling).</div></details>

::: {.qwrong}
**What could go wrong?** **Doing math the numbers don't allow.** The average jersey number of a team is a perfectly computable, perfectly meaningless number. Before you calculate, ask: what does this number actually stand for?
:::

## Do it in R

However you collect data, it usually ends up as a table: one **row** per student, one **column** per variable (a **data frame**). Check what type R thinks each column is:



```{.r}
str(survey[, c("school_id", "condition", "grade", "sleep_hrs", "first_gen", "sought_help")])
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
