

Before you can analyze data, somebody has to collect it. And here's a hard truth that every researcher learns eventually: **no amount of clever statistics can rescue a badly designed study.** If you measured the wrong thing, measured it sloppily, or measured the wrong people, the numbers will be wrong no matter how carefully you analyze them. Statisticians have a blunt saying for this: *garbage in, garbage out.*

This chapter is a short tour of research design: how to turn an idea into something you can measure, what kinds of numbers you'll end up with, how to set up a fair comparison, and the many sneaky ways a study can fool you.

## Measuring things

### From an idea to a number

Suppose your question is "Does stress hurt students' learning?" You can't put "stress" on a scale or "learning" in a measuring cup. These are **constructs**: ideas we believe are real but can't observe directly. To study them, you have to decide on something concrete you *can* record. That decision is called **operationalization**.

::: {.box .analogy}
Think of checking a child for a fever. You can't see "being sick" directly, so you pick something you **can** measure that stands in for it: body temperature. "Sick" is the **construct**; "temperature above 100.4°F on a thermometer" is the **operational definition**. Choose a different stand-in (how tired they look, how much they eat) and you might reach a different conclusion.

**Remember:** the construct is the idea; the operational definition is the thermometer you choose.
:::

| Construct (the idea) | Possible operationalizations (what you actually record) |
|---|---|
| Stress | A 10-question stress survey; heart rate before an exam; cortisol in saliva; number of nurse visits |
| Learning | End-of-unit test score; grade in the class; teacher rating; improvement from pre-test to post-test |
| Help-seeking | "Would you talk to a counselor?" (1–7); whether the student actually visited the counselor |
| Sleep | Self-reported hours; hours recorded by a fitness tracker |

Each choice has pros and cons. Self-reported sleep is cheap but people misremember. A fitness tracker is more precise but expensive and only measures movement. There's rarely a perfect measure, so researchers pick the best available and are honest about its limits.

::: {.box .plain}
A **construct** is the idea you care about. A **measure** is the specific thing you record. A study is only as good as the match between the two.
:::

::: {.box .worked}
**Problem.** You want to measure "school belonging". Turn it into a number for each student.

1. Name the construct: school belonging, how much a student feels part of their school.
2. Pick observable indicators, for example three statements rated 1 (strongly disagree) to 5 (strongly agree): "I feel close to people at this school," "I feel like I belong here," "Teachers here care about me."
3. Decide the score: the average of the three ratings.
4. Try it on one student who answers 4, 5 and 3: score $= (4 + 5 + 3)/3 = 12/3 = 4.0$.

**Answer:** Belonging is **operationalized** as the average of three 1–5 ratings; this student scores 4.0.
:::

### Types of variables

Once you've measured something, you have a **variable**: a characteristic that varies from person to person. Different kinds of variables allow different kinds of math. The classic way to sort them uses four **scales of measurement**:

| Scale | What the numbers mean | Example | What you can do |
|---|---|---|---|
| **Nominal** | Just labels; no order | Home language, eye color, school ID | Count, find the most common (mode) |
| **Ordinal** | Ordered, but gaps may be unequal | Finishing place in a race (1st, 2nd, 3rd); "never / sometimes / often" | Everything above, plus the median |
| **Interval** | Ordered, equal gaps, but zero is arbitrary | Temperature in °F or °C; calendar year | Everything above, plus differences and means |
| **Ratio** | Equal gaps **and** a true zero | Height, hours of sleep, number of absences, reaction time | Everything, including "twice as much" |

::: {.box .analogy}
Think of a race. **Nominal**: the runners' jersey colors. **Ordinal**: who finished 1st, 2nd and 3rd (but the gap between 1st and 2nd could be a second or a minute). **Interval**: the clock time of day each runner finished. **Ratio**: how long each runner took, where 0 seconds really means "no time at all," so a 20-minute runner really took twice as long as a 10-minute runner.
:::

Why does "true zero" matter? Because it decides whether ratios make sense. 80°F is not "twice as hot" as 40°F, because 0°F isn't "no heat." But 8 hours of sleep really is twice as much as 4 hours.

::: {.box .worked}
**Problem.** Classify each variable as nominal, ordinal, interval or ratio: (a) home language; (b) class rank (1st, 2nd, 3rd…); (c) temperature in °F; (d) number of absences.

1. (a) Home language: categories with no order → **nominal**.
2. (b) Class rank: ordered, but the gap between 1st and 2nd may differ from 2nd to 3rd → **ordinal**.
3. (c) °F: equal gaps, but 0°F isn't "no temperature," so 80° isn't "twice as hot" as 40° → **interval**.
4. (d) Absences: equal gaps and a true zero, so 10 absences really is twice 5 → **ratio**.

**Answer:** nominal, ordinal, interval, ratio.
:::

### Continuous and discrete

A second way to sort numeric variables:

::: {.box .analogy}
Water from a tap versus eggs in a carton. You can pour 1.3 or 1.37 cups of water: any amount in between is possible, so it's **continuous**. You can't have 2.4 eggs: you count them in whole steps, so they're **discrete**.

**Remember:** if you pour it, it's continuous; if you count it, it's discrete.
:::

- **Continuous** variables can take any value in a range: 7.25 hours of sleep, 1.62 meters. Between any two values there's always another possible value.
- **Discrete** variables jump between separate values: number of siblings, number of absences. You can't have 2.5 absences.

And the most useful split of all, the one you'll use to choose analyses throughout this book:

- **Categorical** variables have labels as values (nominal, and usually ordinal). Summarize them with counts and percentages.
- **Quantitative** (numeric) variables have amounts as values (interval and ratio). Summarize them with means, medians and standard deviations.

::: {.box .worked}
**Problem.** Which are continuous and which are discrete: (a) hours of sleep; (b) number of siblings; (c) reaction time in a game; (d) number of texts sent today?

1. Ask: "Can a value fall **between** two others?"
2. (a) Sleep can be 7.25 hours → **continuous**. (b) You can't have 2.5 siblings → **discrete**.
3. (c) Reaction time can be 0.312 seconds → **continuous**. (d) Texts are counted in whole numbers → **discrete**.

**Answer:** Continuous: (a), (c). Discrete: (b), (d).
:::

### What about rating scales?

Surveys love questions like "I would talk to a counselor if I felt down: 1 = strongly disagree to 5 = strongly agree." This is a **Likert item**, and technically it's ordinal: "agree" is more than "neutral," but nobody promises the step from 1 to 2 is the same size as the step from 4 to 5. In practice, researchers usually average several related items into a **scale score** (the CRMHL stigma score averages four items), and that average behaves much like a quantitative variable. A common, sensible rule: treat a single item as ordinal and a multi-item average as roughly interval.

::: {.box .analogy}
Think of race finishing places. 1st, 2nd and 3rd tell you the **order**, but not the gaps: 1st might win by a second, and 3rd might be a minute behind 2nd. A Likert scale is like that. "Agree" is more than "neutral," but nobody promises the steps are the same size.

**Remember:** Likert steps are finishing places, not distances on a ruler.
:::

<details class="check"><summary>Classify each: (a) zip code, (b) number of books read this year, (c) class rank, (d) temperature in °C.</summary>

(a) **Nominal**: zip codes are labels, even though they're digits. Averaging them is meaningless. (b) **Ratio** and discrete: zero books means none. (c) **Ordinal**: 1st, 2nd, 3rd, with unequal gaps. (d) **Interval**: 0°C isn't "no temperature."

</details>

::: {.box .worked}
**Problem.** Two students rate stress on 1–5. Ana answers 2 and Ben answers 4. Is it fair to say Ben is "twice as stressed"? Can you average ratings?

1. A 1–5 rating is technically **ordinal**: 4 is more than 2, but the gaps aren't guaranteed equal.
2. "Twice as stressed" needs a true zero (ratio scale), which a 1–5 rating doesn't have. So **no**.
3. Averaging several items or many students is common and usually works fine in practice, as long as you remember the scale's limits.

**Answer:** Ben reports **more** stress, not "twice as much." Averaging is acceptable with care.
:::

## Reliability: is the measure consistent?

A good measure gives consistent answers. Imagine a bathroom scale that says 150 pounds, then 162, then 141, all within a minute. Even if it's right on average, you can't trust any single reading. That scale has low **reliability**.

There are several ways to check reliability:

- **Test–retest reliability:** measure the same people twice, a short time apart. Do they get similar scores?
- **Inter-rater reliability:** have two people score the same thing (two teachers grading the same essay). Do they agree?
- **Parallel-forms reliability:** give two versions of a test (Form A and Form B). Do they give similar scores?
- **Internal consistency:** do the questions on a scale agree with each other? If someone strongly agrees with three stigma items, they probably agree with the fourth too. This is usually measured with Cronbach's alpha (Chapter 21).

::: {.box .remember}
**Reliability** means consistency. **Validity** (below) means measuring the right thing. A measure can be reliable without being valid: a scale that always reads exactly 5 pounds too heavy is perfectly consistent and always wrong.
:::

::: {.box .worked}
**Problem.** Five students take the same stress survey twice, a week apart:

| Student | Week 1 | Week 2 |
|---|---|---|
| A | 2 | 2 |
| B | 4 | 4 |
| C | 3 | 3 |
| D | 5 | 4 |
| E | 1 | 2 |

Is the survey reliable?

1. Compute each change: 0, 0, 0, −1, +1.
2. Most students got the same score; two moved by only 1 point.
3. Students keep the same order (E and A lowest, D and B highest), which is what **test–retest reliability** looks for.

**Answer:** Fairly reliable. In R, `cor(c(2,4,3,5,1), c(2,4,3,4,2))` gives about 0.93, a high test–retest correlation.
:::

## The role of variables: predictors and outcomes

In most studies, some variables are things you think **cause or predict** something, and others are the things being **affected or predicted**.

::: {.box .analogy}
Think of a shower's knobs and the water temperature. The knobs are the **predictors**: the things you change or look at. The water temperature is the **outcome**: the thing that responds. A study asks, "when this knob turns, what happens to the water?"

**Remember:** predictors are the knobs; the outcome is what you feel.
:::

| Name used here | Other names you'll see | Example |
|---|---|---|
| **Predictor** | Independent variable (IV), explanatory variable, factor | Whether a school got the mental health program |
| **Outcome** | Dependent variable (DV), response variable | Students' stigma scores after the program |

"Dependent" variable makes sense once you hear it: the outcome *depends on* the predictor (or so we think). In an experiment, the researcher controls the predictor; in other studies, they simply measure it.

::: {.box .worked}
**Problem.** "Do students who eat breakfast score higher on morning quizzes?" Name the predictor and the outcome. Then flip the question so their roles swap.

1. What might be doing the influencing? Eating breakfast → **predictor** (independent variable).
2. What is being affected? Quiz score → **outcome** (dependent variable).
3. Flipped: "Do students who score higher on quizzes start eating breakfast more?" Now quiz score is the predictor and breakfast the outcome.

**Answer:** Predictor = breakfast, outcome = quiz score. The roles come from your question, not from the variables themselves.
:::

## Experiments and non-experiments

### Experiments

In an **experiment**, the researcher decides who gets which treatment, and the gold standard is to decide **at random** (flip a coin, or let a computer choose). That's **random assignment**.

::: {.box .analogy}
Think of picking teams at recess. If a captain chooses, the best players may all end up on one side, and the result tells you about the picking, not the game. If a coin decides who goes where, the talent splits roughly evenly. Then, if one team wins big, it wasn't because one side got all the stars.

**Remember:** random assignment makes the groups alike in everything except the treatment.
:::

Why does randomness matter so much? Suppose you let students *choose* whether to join a study-skills workshop. Those who sign up are probably more motivated to begin with. If they later get better grades, was it the workshop or the motivation? You can't tell. But if a coin flip decides who joins, motivated and unmotivated students end up in both groups in roughly equal numbers. Any difference in grades afterward is then most likely caused by the workshop.

::: {.box .plain}
Random assignment makes the groups alike in **everything**, including things you didn't think of and couldn't measure, except the treatment. That's why it's the strongest way to show cause and effect.
:::

The CRMHL study is an experiment of a particular kind: **whole schools** were randomly assigned to get the program or not. This is called a **cluster-randomized** trial, and Chapter 20 shows how to analyze it correctly.

::: {.box .worked}
**Problem.** You have 40 students and want to test whether listening to music while studying helps. Design an experiment.

1. **Manipulate** the cause: music or silence.
2. **Randomly assign**: put the 40 names in a hat (or use `sample()` in R) and draw 20 for music, 20 for silence.
3. Keep everything else the same: same material, same time, same quiz.
4. **Measure** the outcome: quiz score.
5. Compare averages, e.g., music 78, silence 74: a 4-point difference.

**Answer:** Because chance decided who got music, a difference (beyond chance) can be credited to the music itself.
:::

### Non-experimental research

Often random assignment is impossible or unethical. You can't randomly assign students to be first-generation college students, to grow up bilingual or to experience trauma. Then researchers use other designs:

::: {.box .analogy}
A lab scientist versus a detective. The scientist sets up the experiment and controls who gets what. The detective arrives after the fact and can only study the clues left behind, ruling out other suspects one by one. Non-experimental research is detective work: valuable, but you have to work harder to rule out other explanations.

**Remember:** experiments **set up** the comparison; non-experiments **find** one and have to rule out the other suspects.
:::

- **Observational (correlational) studies:** measure things as they naturally occur and look for relationships. "Do students who sleep more have higher grades?" These can find associations but struggle to prove causes.
- **Quasi-experiments:** compare groups that weren't randomly formed, like two schools where one adopted a new curriculum. Better than nothing, but the groups may differ in other ways.
- **Case studies:** study one person, class or school in great depth. Rich detail, but hard to generalize.

::: {.box .worked}
**Problem.** A survey finds that students who play a sport have higher GPAs (3.4 vs 3.1). A principal says, "Sports raise grades; let's require them." What's wrong?

1. Nobody was assigned to play a sport; students chose. This is **non-experimental** (correlational).
2. Other explanations: schools often require a minimum GPA to play (reverse direction), or family support helps with both (confounding).
3. The 0.3-point difference is real in the data but may not be caused by sports.

**Answer:** The study shows an **association**, not cause. You'd need an experiment, or careful adjustment for confounders, before requiring sports.
:::

## Validity: are we measuring and concluding the right things?

**Validity** asks whether your conclusions are actually justified. It comes in several flavors:

- **Construct validity:** does your measure capture the idea you care about? Does a "stress survey" measure stress, or just how willing students are to complain?
- **Internal validity:** can you trust that the predictor *caused* the change in the outcome, rather than something else? Random assignment is the main way to get it.
- **External validity:** do the results apply beyond your study, to other people, places and times? A program tested in one wealthy suburban district may not work the same way in a rural district.
- **Face validity:** does the measure *look* like it measures the right thing? Nice to have, but not proof.
- **Ecological validity:** does the study resemble real life? A memory test in a quiet lab may not reflect studying in a noisy home.

::: {.box .worked}
**Problem.** A school measures "mental health knowledge" with one question: "Do you know where the counselor's office is?" 90% say yes. Which kind of validity is weak?

1. **Construct validity**: does the measure capture the idea? Knowing a room's location is only a tiny part of mental health knowledge. Weak.
2. **Internal validity** isn't the issue here: nothing causal is being claimed.
3. **External validity**: would results generalize? Unknown, but secondary.

**Answer:** Construct validity is weak. A better measure would ask about recognizing symptoms, where to get help, and how treatments work.
:::

## Threats to your conclusions

Here is a field guide to the most common things that make a study say something false. Learning to spot them is one of the most valuable skills in this book.

- **Confounding:** a third variable affects both the predictor and the outcome. Ice cream sales and drownings both rise in summer because of hot weather. Chapter 17 is all about this.
- **Selection bias:** the groups differed from the start. Volunteers for a tutoring program are more motivated than non-volunteers.
- **History:** something else happened during the study. A new school counselor was hired the same semester the program started.
- **Maturation:** people change naturally over time. Eighth graders are more mature in May than in September, program or no program.
- **Testing effects:** taking a test once changes how you do the second time (you remember the questions).
- **Regression to the mean:** people picked because they scored extremely high or low tend to score closer to average next time, just by chance. More on this below.
- **Attrition:** people drop out of the study, and the ones who leave may differ from the ones who stay.
- **Nonresponse:** people who don't answer a survey may differ from those who do.
- **Experimenter bias:** researchers who know who got the treatment may unconsciously treat or score them differently. The fix is a **blind** study, where the people collecting data don't know who's in which group.
- **Demand effects and reactivity:** participants change their behavior because they know they're being studied, or try to give the "right" answer. Students may underreport stigma because they know what the teacher hopes to hear.
- **Placebo effects:** people improve because they *expect* to. In medicine this is why control groups get a sugar pill.

::: {.box .worked}
**Problem.** Name the main threat in each: (a) students who knew they were in the "new program" group worked harder; (b) half the comparison group moved away before the post-test; (c) a school-wide anti-bullying campaign started the same month as your program.

1. (a) Behaving differently because you know you're being studied → **reactivity** (Hawthorne effect).
2. (b) Losing participants unevenly → **attrition**.
3. (c) Something else happening at the same time → **history**.

**Answer:** reactivity, attrition, history.
:::

### Regression to the mean, up close

This one fools almost everyone, so let's see it. Any test score is part real skill and part luck on the day. If you select the students with the very **highest** stress scores in September, many of them were having an unusually bad week. In May, with no intervention at all, their scores will tend to drift back toward average.

::: {.box .analogy}
Think of a basketball player's career-best game: 45 points. Their next game will probably be lower, not because anything changed, but because a 45-point night needed skill **plus** a lot of luck, and the luck doesn't repeat. Students picked because their stress was at its very worst are having their "45-point night" in reverse.

**Remember:** extreme today, closer to average tomorrow, even with no treatment at all.
:::



```{.r}
set.seed(3)
true_stress <- rnorm(500, 50, 8)                    # each student's typical level
sept <- true_stress + rnorm(500, 0, 8)              # plus luck in September
may  <- true_stress + rnorm(500, 0, 8)              # plus different luck in May
top  <- sept >= quantile(sept, 0.9)                 # the most stressed 10% in September
c(September = mean(sept[top]), May = mean(may[top]))
```



```{.output}
September       May 
 68.87137  60.01612 
```



::: {.box .code}
Here's what each part does:

- `set.seed(3)` makes the random numbers the same each time you run it.
- `rnorm(500, 50, 8)` makes 500 random numbers from a bell curve with mean 50 and SD 8: each student's typical stress.
- `sept` and `may` add a different bit of random luck (`rnorm(500, 0, 8)`) to the same typical level, like two test days.
- `quantile(sept, 0.9)` is the score that 90% of students fall below. `sept >= ...` is TRUE for the top 10%, saved as `top`.
- `sept[top]` keeps only those students' September scores and `may[top]` their May scores. `c(September = ..., May = ...)` prints both averages side by side with labels.
:::




![](figures/ch02-regmeanplot-1.png)



Those students "improved" by about 9 points without any help at all. If you had put them in a support group in September, you'd have been tempted to say the group worked. The only way to know is to compare with a similar group that didn't get the program, which is exactly what a randomized control group gives you.

::: {.box .mistake}
Whenever a program is given to people **because** they scored extremely high or low, expect them to move toward average afterward even if the program does nothing. Always ask: compared with what?
:::

::: {.box .fun}
Athletes who appear on the cover of a famous sports magazine often have a worse season next year, and people joked about a "cover jinx." You now know the real reason: you only make the cover after an unusually great season, and unusually great seasons tend to be followed by more ordinary ones.
:::

::: {.box .worked}
**Problem.** On a test where scores are a mix of skill plus luck, students average 70. A tutoring program enrolls only students who scored 50 or below; their average was 45. With **no** tutoring at all, roughly where would you expect their next average? Assume about half of each student's distance from 70 is luck.

1. Distance from the mean: $70 - 45 = 25$ points.
2. About half is luck, which won't repeat: $25 \times 0.5 = 12.5$ points.
3. Expected next score: $45 + 12.5 = 57.5$.

**Answer:** About 57–58, a 12.5-point "improvement" with no help at all. A program for low scorers needs a comparison group to prove it did anything.
:::

## Samples and populations

### Who are you trying to learn about?

The **population** is everyone you want your conclusions to apply to: all middle school students in a district, all first-year college students in the US, all patients with a certain condition. A **sample** is the smaller group you actually measure. Measuring an entire population is called a **census**, and it's rarely possible.

::: {.box .analogy}
Back to the soup from Chapter 1. The **population** is the whole pot, and its true taste is the **parameter**. The **sample** is your spoonful, and how that spoonful tastes is the **statistic**. You never taste the whole pot; you use the spoon to make your best judgment about it.

**Remember:** population = pot, sample = spoon, parameter = the pot's true taste, statistic = the spoon's taste.
:::

Even when you have data on "everyone" (every student in your school this year), your conclusions usually aim further: next year's students, other schools. So in this book we'll treat every dataset as a sample, and every population value as unknown.

::: {.box .worked}
**Problem.** A district wants to know how many of its 12,000 middle schoolers feel safe at school. It surveys 400 students. Identify the population, the sample, the parameter and the statistic. 300 of the 400 say they feel safe.

1. **Population**: all 12,000 middle schoolers in the district.
2. **Sample**: the 400 surveyed.
3. **Parameter** (unknown): the true share of all 12,000 who feel safe.
4. **Statistic**: $300/400 = 0.75$, i.e. 75%.

**Answer:** We estimate the parameter with the statistic: about 75% of district middle schoolers feel safe.
:::

### How to draw a sample

The list you sample from is the **sampling frame**: an enrollment roster, an email list. If the frame leaves people out, so will your sample. A survey sent only through a parent app misses families without smartphones. That's **undercoverage**.

::: {.box .analogy}
Imagine fishing with a net that has a big hole on one side. Every fish that swims on that side escapes, no matter how many times you cast. A sampling frame with gaps is that net: the people missing from the list can never end up in your sample.

**Remember:** if someone isn't on the list, they can't be in the sample.
:::

In a **probability sample**, everyone on the frame has a known chance of being picked. Four common designs:

- **Simple random sampling:** every student has the same chance, like drawing names from a hat.
- **Systematic sampling:** pick a random starting point, then every 10th name on the list.
- **Stratified sampling:** split people into groups that matter (strata), like grades, then randomly sample within each group. This guarantees every group is included.
- **Cluster sampling:** randomly pick whole groups (schools, classrooms) and include everyone in them. Cheaper, but less precise, because students in the same school are similar.



![Four ways to sample 40 students. Filled orange dots are the students chosen. In the lower panels, color shows grade (stratified) or school (cluster).](figures/ch02-sampling-1.png)



In R, drawing a simple random sample takes one line. Here we pick 50 of the 600 survey students:



```{.r}
set.seed(42)
rows <- sample(nrow(survey), 50)
my_sample <- survey[rows, ]
nrow(my_sample)
```



```{.output}
[1] 50
```



```{.r}
mean(my_sample$sleep_hrs)   # sample mean
```



```{.output}
[1] 7.99
```



```{.r}
mean(survey$sleep_hrs)      # mean of all 600, for comparison
```



```{.output}
[1] 7.913833
```



::: {.box .code}
Here's what each part does:

- `nrow(survey)` is the number of students (600).
- `sample(600, 50)` picks 50 different row numbers at random, like drawing names from a hat. `set.seed(42)` makes the draw repeatable.
- `survey[rows, ]` keeps just those 50 rows (all columns), saved as `my_sample`.
- `mean(my_sample$sleep_hrs)` averages sleep in the sample; the last line averages it for all 600, for comparison.
:::


::: {.box .worked}
**Problem.** A school has 600 students: 300 in grade 6, 200 in grade 7, 100 in grade 8. You can survey 60. How many from each grade with a **stratified** sample that matches the school?

1. Sampling fraction: $60 / 600 = 0.10$ (10%).
2. Grade 6: $0.10 \times 300 = 30$.
3. Grade 7: $0.10 \times 200 = 20$.
4. Grade 8: $0.10 \times 100 = 10$.
5. Check: $30 + 20 + 10 = 60$. Then randomly pick that many within each grade.

**Answer:** 30, 20 and 10 students.
:::

### Bias versus random error

Two different things can make a sample's answer wrong:

- **Random error:** the luck of the draw. A different random sample would give a slightly different answer. Random error **shrinks** as the sample gets bigger.
- **Bias:** the method systematically misses in one direction, like surveying only students who stay after school. Bias **doesn't shrink** with a bigger sample. A huge biased sample gives a very precise wrong answer.

::: {.box .analogy}
Two bathroom scales. One jitters: weigh yourself three times and you get 149, 152, 150. Weigh yourself many times and average, and the jitter cancels out. That's **random error**. The other scale always reads 5 pounds light. Weighing yourself a hundred times just gives you a very confident wrong answer. That's **bias**.

**Remember:** more data cancels out jitter, but it never fixes a scale that's set wrong.
:::



![Bias and random error as darts. The bullseye is the true value. A big sample shrinks the spread (random error) but can't move the cluster back to the center if the method is biased.](figures/ch02-darts-1.png)



Common routes to bias:

- **Self-selection:** people choose whether to participate. In an online sleep poll, good sleepers may be prouder to answer.
- **Convenience sampling:** you survey whoever is easiest to reach, like the students at the cafeteria door on pizza day.
- **Nonresponse:** if 40% reply, the question is whether they resemble the 60% who didn't.
- **Attrition:** people drop out before the study ends.

<details class="check"><summary>A principal posts a survey on the school's social media and gets 1,200 responses. Is the big sample size reassuring?</summary>

Not much. The sample is self-selected and limited to people who follow the school online. A bigger biased sample just gives a more precise wrong answer. A random sample of 200 students would likely be more trustworthy.

</details>

::: {.box .worked}
**Problem.** True average sleep is 8 hours. Survey 1 (three samples) gives 6.9, 7.0, 7.1. Survey 2 gives 7.2, 8.6, 8.2. Which has bias, which has random error?

1. Survey 1 average: $(6.9 + 7.0 + 7.1)/3 = 7.0$, consistently **1 hour too low**, but tightly grouped. → **Bias**, little random error.
2. Survey 2 average: $(7.2 + 8.6 + 8.2)/3 = 8.0$, right on target on average, but scattered. → Little bias, more **random error**.
3. More data shrinks random error; it does **not** fix bias.

**Answer:** Survey 1 is biased (maybe it asked on exam week). Survey 2 is unbiased but noisy; a bigger sample would steady it.
:::

### Random sampling versus random assignment

These sound alike but do different jobs:

| | What it does | What it lets you claim |
|---|---|---|
| **Random sampling** | Decides **who is in the study** | Results generalize to the population (external validity) |
| **Random assignment** | Decides **who gets the treatment** | The treatment caused the difference (internal validity) |

The ideal study does both. Most real studies manage one. The CRMHL trial randomly assigned schools to conditions (strong evidence that the program caused its effects), but its schools weren't randomly sampled from the whole country (so applying the results elsewhere takes judgment).

::: {.box .analogy}
Think of a party. **Random sampling** decides who gets **invited**: does the crowd look like the whole town? **Random assignment** decides who gets **cake**: if the people with cake are happier, was it the cake? One tells you who your results apply to; the other tells you what caused them.

**Remember:** sampling = who's invited (generalize); assignment = who gets cake (cause).
:::

::: {.box .worked}
**Problem.** For each study, say whether it used random sampling, random assignment, both, or neither, and what you can conclude: (a) 200 randomly chosen district students are randomly split into "mindfulness" and "no mindfulness"; (b) volunteers from one school are randomly split; (c) 200 randomly chosen students are surveyed about sleep and grades.

1. (a) **Both** → cause-and-effect conclusions that generalize to the district.
2. (b) Random **assignment** only → causal conclusions, but only for volunteers like these.
3. (c) Random **sampling** only → describes the district, but sleep–grade links are only associations.

**Answer:** Sampling buys generalization; assignment buys causation.
:::

## Your data in R

However you collect data, it usually ends up as a table: one **row** per case (a student), one **column** per variable. In R this is a **data frame**. Before analyzing, check what type R thinks each column is:



```{.r}
str(survey[, c("school_id", "condition", "grade", "sleep_hrs", "first_gen", "sought_help")])
```



```{.output}
'data.frame':	600 obs. of  6 variables:
 $ school_id  : chr  "S01" "S01" "S01" "S01" ...
 $ condition  : chr  "control" "control" "control" "control" ...
 $ grade      : int  6 8 8 7 6 6 8 7 8 6 ...
 $ sleep_hrs  : num  6.4 8.5 10 8.9 9.2 10.1 7.5 6.6 9.2 6.2 ...
 $ first_gen  : logi  TRUE FALSE FALSE TRUE FALSE FALSE ...
 $ sought_help: int  0 1 NA 0 0 NA 0 1 0 NA ...
```



::: {.box .code}
Here's what each part does:

- `survey[, c(...)]` keeps all rows but only the six columns listed.
- `str()` shows the **str**ucture: each column's name, type and first few values.
:::


R stores text as `chr` (character), whole numbers as `int`, decimals as `num` and TRUE/FALSE as `logi`. Notice that `sought_help` is stored as 0/1 numbers. Here's a handy trick you'll use a lot: **the mean of a 0/1 variable is the proportion of 1s.**



```{.r}
mean(survey$sought_help, na.rm = TRUE)   # proportion who sought help
```



```{.output}
[1] 0.3173759
```



::: {.box .code}
Here's what each part does:

- `sought_help` is coded 1 = yes and 0 = no, so its mean is the proportion of 1s: the share who sought help.
- `na.rm = TRUE` means "ignore missing values"; otherwise one blank would make the answer `NA`.
:::


Categorical variables should be stored as **factors**, R's name for categories, so R never tries to average them:



```{.r}
survey$condition <- factor(survey$condition, levels = c("control", "CRMHL"))
table(survey$condition)
```



```{.output}

control   CRMHL 
    300     300 
```



::: {.box .code}
Here's what each part does:

- `factor()` tells R this column holds categories, not text to read or numbers to average.
- `levels = c("control", "CRMHL")` sets the order of the categories; the first one is treated as the comparison group in later analyses.
- `table()` counts how many students are in each category.
:::


Chapters 3 and 4 teach you R from the very beginning.

::: {.box .worked}
**Problem.** A data frame has a column `grade` stored as `"6"`, `"7"`, `"8"` (text). You run `mean(survey$grade)` and get a warning and `NA`. Fix it.

1. Check the type: `class(survey$grade)` says `"character"`.
2. Text can't be averaged, so convert: `survey$grade <- as.numeric(survey$grade)`.
3. Re-run `mean(survey$grade)`; now it works.

**Answer:** Always check column types first; convert text that should be numbers with `as.numeric()` (and categories with `factor()`).
:::

## What does "1 point" mean?



Later chapters say things like "each 1-point increase in stigma goes with willingness 0.72 points lower." That sentence only helps if you can picture **one point** on each scale. A point on one scale can be a huge difference, and on another it can be tiny.

::: {.box .analogy}
"It costs 5" means nothing until you know whether that's 5 dollars, 5 pesos or 5 yen. A **point** is the currency of a scale. Before you can judge whether 0.72 points is a lot, you need to know what one point buys on that scale.

**Remember:** before interpreting "1 point," ask "1 point of **what**?"
:::

### The study's scales, translated

Every variable in the CRMHL survey has its own kind of point:

::: {.unitcards}
| Variable | How it's measured | What **1 point** means | Typical spread (*SD*) |
|---|---|---|---|
| Sleep (`sleep_hrs`) | Hours on a school night | 1 hour of sleep | 1.19 hours |
| Stigma (`stigma_pre`, `stigma_post`) | Average of 4 statements, each answered 1 = strongly disagree, 2 = disagree, 3 = neutral, 4 = agree, 5 = strongly agree | Moving **one answer step on all four** statements, such as from "neutral" to "agree" on every one. A quarter point (0.25) is one step on **one** statement. | 0.72 points |
| Family support (`family_support`) | Average of several statements, 1 = strongly disagree to 5 = strongly agree | One answer step on every statement | 0.71 points |
| Willingness to seek help (`help_intent`) | One question, 1 = very unlikely, 2 = unlikely, 3 = somewhat unlikely, 4 = not sure, 5 = somewhat likely, 6 = likely, 7 = very likely | **One answer step**, such as from "not sure" (4) to "somewhat likely" (5) | 1.29 points |
| Mental health literacy (`mhl_pre`, `mhl_post`) | A 20-question knowledge test | **One more question** answered correctly | 3.67 questions |
| Counselor visits (`counselor_visits`) | Number of visits | **One visit** | 2.44 visits |
| Sought help, first-generation (`sought_help`, `first_gen`) | Yes/no, coded 1/0 | No in-between: 0 → 1 is the jump from "no" to "yes." The average of a 0/1 variable is the **share** who said yes. | — |
| Condition (`condition`) | Control or CRMHL | No "points" at all: a result for condition is the **difference between the two groups** | — |
:::

Notice the stigma row. Because the score is an **average of four** answers, one point is a big move: four answer steps in total. Most students sit within about 0.72 points of the average, so a 1-point difference in stigma is larger than a typical difference between two students.

### Three ways to tell if a number of points is a lot

Suppose CRMHL students' stigma was 0.42 points lower than control students'. Is that big?

1. **Translate into answer steps.** 0.42 points on an average of four statements is 0.42 × 4 ≈ 1.7 answer steps, spread across the four statements. Picture a student moving from "agree" to "neutral" on one or two statements.
2. **Compare it with the SD.** 0.42 ÷ 0.72 ≈ 0.58 SD. A difference of about half to two-thirds of an SD is usually called medium. This is exactly what Cohen's *d* and standardized β do for you.
3. **Place it on the labels.** Average willingness to seek help was about 4.5 in control schools and 5.1 in CRMHL schools: from just above "not sure" (4) to just past "somewhat likely" (5). Labels turn a number into something you can say out loud.

::: {.box .worked}
**Problem.** A model says each extra question correct on the knowledge test goes with willingness 0.15 points higher. Is that big or small?

1. "1 point" of knowledge is one more correct answer out of 20, a small step.
2. "0.15 points" of willingness is about a seventh of one answer step on the 1–7 question.
3. The knowledge test's SD is about 3.7 questions, so students typically differ by about 3.7 × 0.15 ≈ 0.55 points of willingness: about half an answer step.

**Answer:** small per question, but a typical difference in knowledge (one SD, about 4 questions) goes with roughly half an answer step on the willingness question.
:::

### When "1 point" doesn't make sense

Sometimes one point is an unrealistic amount, so a "per 1-point" sentence sounds strange:

- **Too big:** a 1-point difference in stigma is bigger than most real differences between students. Talk about a realistic difference instead: one SD (about 0.72 points), or the gap between a student at the 25th and one at the 75th percentile.
- **Too small:** for income in dollars, "per $1" is meaningless. Researchers rescale first (per $1,000, or per $10,000).
- **Impossible:** some scales have no zero, so the regression intercept ("the prediction when everything is 0") describes a student who can't exist. Don't interpret it, or center the predictor first so 0 means "average."
- **No natural units:** latent variables and z-scores are measured in SDs, not answer steps. Read them as "per 1 SD."

::: {.box .remember}
To make "1 point" meaningful: say what a point **is** (an hour, an answer step, a correct answer), compare it with the **SD**, and, if one point is unrealistic, talk about a **realistic** difference instead.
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
