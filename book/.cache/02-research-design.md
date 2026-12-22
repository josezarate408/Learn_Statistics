

Before you can analyze data, somebody has to collect it. And here's a hard truth that every researcher learns eventually: **no amount of clever statistics can rescue a badly designed study.** If you measured the wrong thing, measured it sloppily, or measured the wrong people, the numbers will be wrong no matter how carefully you analyze them. Statisticians have a blunt saying for this: *garbage in, garbage out.*

This chapter is a short tour of research design: how to turn an idea into something you can measure, what kinds of numbers you'll end up with, how to set up a fair comparison, and the many sneaky ways a study can fool you.

## Measuring things

### From an idea to a number

Suppose your question is "Does stress hurt students' learning?" You can't put "stress" on a scale or "learning" in a measuring cup. These are **constructs**: ideas we believe are real but can't observe directly. To study them, you have to decide on something concrete you *can* record. That decision is called **operationalization**.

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

### Continuous and discrete

A second way to sort numeric variables:

- **Continuous** variables can take any value in a range: 7.25 hours of sleep, 1.62 meters. Between any two values there's always another possible value.
- **Discrete** variables jump between separate values: number of siblings, number of absences. You can't have 2.5 absences.

And the most useful split of all, the one you'll use to choose analyses throughout this book:

- **Categorical** variables have labels as values (nominal, and usually ordinal). Summarize them with counts and percentages.
- **Quantitative** (numeric) variables have amounts as values (interval and ratio). Summarize them with means, medians and standard deviations.

### What about rating scales?

Surveys love questions like "I would talk to a counselor if I felt down: 1 = strongly disagree to 5 = strongly agree." This is a **Likert item**, and technically it's ordinal: "agree" is more than "neutral," but nobody promises the step from 1 to 2 is the same size as the step from 4 to 5. In practice, researchers usually average several related items into a **scale score** (the CRMHL stigma score averages four items), and that average behaves much like a quantitative variable. A common, sensible rule: treat a single item as ordinal and a multi-item average as roughly interval.

<details class="check"><summary>Classify each: (a) zip code, (b) number of books read this year, (c) class rank, (d) temperature in °C.</summary>

(a) **Nominal**: zip codes are labels, even though they're digits. Averaging them is meaningless. (b) **Ratio** and discrete: zero books means none. (c) **Ordinal**: 1st, 2nd, 3rd, with unequal gaps. (d) **Interval**: 0°C isn't "no temperature."

</details>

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

## The role of variables: predictors and outcomes

In most studies, some variables are things you think **cause or predict** something, and others are the things being **affected or predicted**.

| Name used here | Other names you'll see | Example |
|---|---|---|
| **Predictor** | Independent variable (IV), explanatory variable, factor | Whether a school got the mental health program |
| **Outcome** | Dependent variable (DV), response variable | Students' stigma scores after the program |

"Dependent" variable makes sense once you hear it: the outcome *depends on* the predictor (or so we think). In an experiment, the researcher controls the predictor; in other studies, they simply measure it.

## Experiments and non-experiments

### Experiments

In an **experiment**, the researcher decides who gets which treatment, and the gold standard is to decide **at random** (flip a coin, or let a computer choose). That's **random assignment**.

Why does randomness matter so much? Suppose you let students *choose* whether to join a study-skills workshop. Those who sign up are probably more motivated to begin with. If they later get better grades, was it the workshop or the motivation? You can't tell. But if a coin flip decides who joins, motivated and unmotivated students end up in both groups in roughly equal numbers. Any difference in grades afterward is then most likely caused by the workshop.

::: {.box .plain}
Random assignment makes the groups alike in **everything**, including things you didn't think of and couldn't measure, except the treatment. That's why it's the strongest way to show cause and effect.
:::

The CRMHL study is an experiment of a particular kind: **whole schools** were randomly assigned to get the program or not. This is called a **cluster-randomized** trial, and Chapter 20 shows how to analyze it correctly.

### Non-experimental research

Often random assignment is impossible or unethical. You can't randomly assign students to be first-generation college students, to grow up bilingual or to experience trauma. Then researchers use other designs:

- **Observational (correlational) studies:** measure things as they naturally occur and look for relationships. "Do students who sleep more have higher grades?" These can find associations but struggle to prove causes.
- **Quasi-experiments:** compare groups that weren't randomly formed, like two schools where one adopted a new curriculum. Better than nothing, but the groups may differ in other ways.
- **Case studies:** study one person, class or school in great depth. Rich detail, but hard to generalize.

## Validity: are we measuring and concluding the right things?

**Validity** asks whether your conclusions are actually justified. It comes in several flavors:

- **Construct validity:** does your measure capture the idea you care about? Does a "stress survey" measure stress, or just how willing students are to complain?
- **Internal validity:** can you trust that the predictor *caused* the change in the outcome, rather than something else? Random assignment is the main way to get it.
- **External validity:** do the results apply beyond your study, to other people, places and times? A program tested in one wealthy suburban district may not work the same way in a rural district.
- **Face validity:** does the measure *look* like it measures the right thing? Nice to have, but not proof.
- **Ecological validity:** does the study resemble real life? A memory test in a quiet lab may not reflect studying in a noisy home.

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

### Regression to the mean, up close

This one fools almost everyone, so let's see it. Any test score is part real skill and part luck on the day. If you select the students with the very **highest** stress scores in September, many of them were having an unusually bad week. In May, with no intervention at all, their scores will tend to drift back toward average.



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





![](figures/ch02-regmeanplot-1.png)



Those students "improved" by about 9 points without any help at all. If you had put them in a support group in September, you'd have been tempted to say the group worked. The only way to know is to compare with a similar group that didn't get the program, which is exactly what a randomized control group gives you.

::: {.box .mistake}
Whenever a program is given to people **because** they scored extremely high or low, expect them to move toward average afterward even if the program does nothing. Always ask: compared with what?
:::

::: {.box .fun}
Athletes who appear on the cover of a famous sports magazine often have a worse season next year, and people joked about a "cover jinx." You now know the real reason: you only make the cover after an unusually great season, and unusually great seasons tend to be followed by more ordinary ones.
:::

## Samples and populations

### Who are you trying to learn about?

The **population** is everyone you want your conclusions to apply to: all middle school students in a district, all first-year college students in the US, all patients with a certain condition. A **sample** is the smaller group you actually measure. Measuring an entire population is called a **census**, and it's rarely possible.

Even when you have data on "everyone" (every student in your school this year), your conclusions usually aim further: next year's students, other schools. So in this book we'll treat every dataset as a sample, and every population value as unknown.

### How to draw a sample

The list you sample from is the **sampling frame**: an enrollment roster, an email list. If the frame leaves people out, so will your sample. A survey sent only through a parent app misses families without smartphones. That's **undercoverage**.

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



### Bias versus random error

Two different things can make a sample's answer wrong:

- **Random error:** the luck of the draw. A different random sample would give a slightly different answer. Random error **shrinks** as the sample gets bigger.
- **Bias:** the method systematically misses in one direction, like surveying only students who stay after school. Bias **doesn't shrink** with a bigger sample. A huge biased sample gives a very precise wrong answer.



![Bias and random error as darts. The bullseye is the true value. A big sample shrinks the spread (random error) but can't move the cluster back to the center if the method is biased.](figures/ch02-darts-1.png)



Common routes to bias:

- **Self-selection:** people choose whether to participate. In an online sleep poll, good sleepers may be prouder to answer.
- **Convenience sampling:** you survey whoever is easiest to reach, like the students at the cafeteria door on pizza day.
- **Nonresponse:** if 40% reply, the question is whether they resemble the 60% who didn't.
- **Attrition:** people drop out before the study ends.

<details class="check"><summary>A principal posts a survey on the school's social media and gets 1,200 responses. Is the big sample size reassuring?</summary>

Not much. The sample is self-selected and limited to people who follow the school online. A bigger biased sample just gives a more precise wrong answer. A random sample of 200 students would likely be more trustworthy.

</details>

### Random sampling versus random assignment

These sound alike but do different jobs:

| | What it does | What it lets you claim |
|---|---|---|
| **Random sampling** | Decides **who is in the study** | Results generalize to the population (external validity) |
| **Random assignment** | Decides **who gets the treatment** | The treatment caused the difference (internal validity) |

The ideal study does both. Most real studies manage one. The CRMHL trial randomly assigned schools to conditions (strong evidence that the program caused its effects), but its schools weren't randomly sampled from the whole country (so applying the results elsewhere takes judgment).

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



R stores text as `chr` (character), whole numbers as `int`, decimals as `num` and TRUE/FALSE as `logi`. Notice that `sought_help` is stored as 0/1 numbers. Here's a handy trick you'll use a lot: **the mean of a 0/1 variable is the proportion of 1s.**



```{.r}
mean(survey$sought_help, na.rm = TRUE)   # proportion who sought help
```



```{.output}
[1] 0.3173759
```



Categorical variables should be stored as **factors**, R's name for categories, so R never tries to average them:



```{.r}
survey$condition <- factor(survey$condition, levels = c("control", "CRMHL"))
table(survey$condition)
```



```{.output}

control   CRMHL 
    300     300 
```



Chapters 3 and 4 teach you R from the very beginning.

## Summary

- **Operationalization** turns a construct (an idea like stress) into a measure (a stress survey score).
- Scales of measurement: **nominal** (labels), **ordinal** (order), **interval** (equal gaps), **ratio** (true zero). Variables can also be **continuous** or **discrete**, **categorical** or **quantitative**.
- **Reliability** is consistency; **validity** is measuring and concluding the right thing (construct, internal, external validity).
- **Predictors** (independent variables) and **outcomes** (dependent variables).
- **Random assignment** in experiments supports cause-and-effect claims; observational studies find associations.
- Threats include confounding, selection, history, maturation, testing, **regression to the mean**, attrition, nonresponse, experimenter bias, demand effects and placebo effects.
- **Probability samples** (simple random, systematic, stratified, cluster) protect against bias. **Bias** doesn't shrink with sample size; **random error** does.
- **Random sampling** supports generalizing; **random assignment** supports causal claims.
