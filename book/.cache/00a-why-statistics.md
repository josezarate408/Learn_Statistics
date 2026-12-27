
Most people who sign up for statistics are dreading it. If that's you, welcome: this book was written for you. Before any formulas, let's answer the obvious question: **why bother?** Common sense is wonderful for everyday life and surprisingly bad at one job: telling a real pattern from random noise. Statistics is the toolkit for exactly that job. Here's why, in seven illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** our brains see patterns everywhere, even in noise. Statistics asks "**how much of this could be luck?**" and "**is this a fair comparison?**" before we spend time and money on an explanation.
:::

::: {.qprev}
This is the start of the journey: why statistics exists at all. Each page leads to the next, and each chapter to the next one.
:::

::: {.qproblem}
A district newsletter says: "Schools with the CRMHL mental health program have the best help-seeking rates in the state, so every school should adopt it." Should we believe it? We'll test that claim page by page.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**This chapter's question:** With 600 students' answers in hand, can we tell whether the program worked just by looking? Why do we need statistics at all?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `stigma_post`: stigma after the program (the average of stig1 to stig4). *Coded:* 1 to 5 (higher = more stigma)
- `help_intent`: willingness to seek help if struggling. *Coded:* 1 to 7 (higher = more willing)

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition | stigma_post| help_intent|
|:----------|:---------|-----------:|-----------:|
|ID001      |control   |        2.75|           4|
|ID002      |control   |        4.00|           5|
|ID003      |control   |          NA|          NA|
|ID004      |control   |        2.00|           4|
|ID061      |CRMHL     |        2.25|           5|
|ID062      |CRMHL     |        1.50|           5|
|ID063      |CRMHL     |        3.00|           3|
|ID064      |CRMHL     |        2.25|           7|


:::

::: {.qwords}
**New words on this page**

- **Variable:** Anything that varies from person to person and that you measure, like stigma score or age.
:::

## Page 1: The small-schools mystery

:::: {.qpage}
::: {.qstep}
Researchers noticed the **best**-scoring schools were mostly **small**. Break big schools into small ones? Then someone checked the **worst**-scoring schools. They were mostly small too.
:::

::: {.qstep}
Here are 500 made-up schools where size makes **no difference at all**: every student has the same chance of a high score.



![Average scores of schools of different sizes. The smallest schools land at both extremes, by chance alone.](figures/ch00a-o01_p1-1.png)


:::

::: {.qstep}
A **funnel**: small schools are scattered wildly; big ones sit near the true 70. Like free throws: a player who's taken **3 shots** can easily be 100% or 0%; after **300 shots** they sit near their true skill.
:::


::: {.qnote}
**Remember:** small groups swing to extremes at **both** ends. When the best *and* the worst are both small, suspect luck before you suspect a cause.
:::




::: {.qback}
If the top-ranked schools are mostly small, their high rates could be luck. Before believing the newsletter, check the size of the schools at **both** the top and the bottom.
:::

::: {.qnext}
Small groups fool us by chance. But our own wishes fool us too: next, how belief bends what we see.
:::
::::

<details class="check"><summary>The towns with the highest rates of a rare disease are mostly small towns. Should you move to a city?</summary><div>Not on that evidence. Small towns' rates bounce around by chance; they'd likely also have the lowest rates.</div></details>

## Page 2: Belief can blind us

:::: {.qpage}
::: {.qstep}
We judge evidence by whether we **like** the conclusion: **confirmation bias**. A study says your program works? You nod. It says it doesn't? Suddenly you have lots of questions about the methods.
:::

::: {.qstep}
Picture a referee who secretly supports one team: every foul by the other side gets called, the same foul by their own team gets missed. Statistics is **instant replay**: the same rules, whichever team the call helps.
:::

::: {.qnote}
**Remember:** decide how you'll judge the evidence **before** you know which side it helps.
:::




::: {.qback}
If we helped design CRMHL, we'll *want* the claim to be true. Decide how we'll judge the evidence before we look.
:::

::: {.qnext}
Fair rules protect us from our biases. Next, a puzzle where even accurate numbers point the wrong way.
:::
::::

## Page 3: Simpson's paradox

:::: {.qpage}
::: {.qstep}
Westfield graduates **78%** of its students; Eastbrook only **70%**. Westfield is better, right? Look inside the groups:



![Graduation rates overall and within each group: the pattern reverses once groups are separated (Simpson's paradox).](figures/ch00a-o01_p3-1.png)


:::

::: {.qstep}
Eastbrook does better in **both** groups, yet worse overall! Why? Eastbrook serves far more students who are **learning English** (600 vs 100), the group facing the hardest path. That mix drags its overall rate down.
:::


::: {.qnote}
**Like two basketball players:** Ana makes more of her easy **and** hard shots than Bea, but Bea has the better overall percentage because she took mostly easy shots. **Before you compare totals, check the mix.**
:::




::: {.qback}
CRMHL schools might simply serve different students (say, more students who already seek help). Compare like with like before comparing totals.
:::

::: {.qnext}
Simpson's paradox shows that numbers need careful reading. Next, the two jobs statistics does with numbers.
:::
::::

<details class="check"><summary>Tutor Kim beats Tutor Lee in both the easy and the hard class but has a lower overall pass rate. How?</summary><div>Kim teaches mostly the hard class and Lee mostly the easy one. Class difficulty is mixing the overall comparison: Simpson's paradox.</div></details>

## Page 4: Describe the spoonful, infer the pot

::: {.qwords}
**New words on this page**

- **Population:** The whole group you want to learn about, like all high-school students in the state.
- **Sample:** The smaller group you actually measured, used to learn about the population.
- **Descriptive statistics:** Numbers and graphs that summarize the data you have, like an average.
- **Inference:** Using a sample to make a careful guess about the whole population.
- **Parameter:** A number that describes a whole population, like the population mean (μ). We usually estimate it from a sample.
- **μ (mu):** The population mean.
- **σ (sigma):** The population standard deviation.
- **X̄ (X-bar):** A sample mean.
:::

:::: {.qpage}
::: {.qstep}
Tasting soup. Describing the spoonful in your mouth is **descriptive statistics**. Judging the **whole pot** from that spoonful is **inferential statistics**. (Stirring first, so the spoonful is representative, is good sampling.)
:::

::: {.qstep}
"Our 600 students slept 7.9 hours on average" **describes** the sample: exactly true for them. "Students like these probably sleep 7.8 to 8.0 hours" **infers** about everyone, with honest uncertainty.

| | Describes | Do you know it? | Symbols |
|---|---|---|---|
| **Statistic** | your **sample** | Yes, you calculate it | *X̄*, *s*, *p̂* |
| **Parameter** | the **population** | No, you estimate it | *μ*, *σ*, *p* |
:::

::: {.qnote}
**Remember:** spoonful = **sample**; pot = **population**. Every method in this book is a way of saying how good your guess about the pot is.
:::




::: {.qback}
The newsletter **describes** some schools. The claim "every school should adopt it" is an **inference** about schools it didn't measure, so we need to know how good that guess is.
:::

::: {.qnext}
To judge the pot from a spoonful, we need a plan. Next, the four stages every study follows.
:::
::::

<details class="check"><summary>20 of 50 surveyed students would talk to a counselor. What's the description, and what's the inference for all 800 students?</summary><div>Description: 40% of the 50. Inference: about 40% of 800, roughly 320 students, give or take.</div></details>

::: {.qtip}
**Tip:** Whenever you see a surprising statistic in the news, ask two questions before you believe it: "compared with what?" and "out of how many?" Those two questions defuse most bad statistics.
:::

## Page 5: Four stages of a study, and overfitting

:::: {.qpage}
::: {.qstep}
Almost every study: **1** ask a focused question, **2** collect data from a sample that represents the people you care about, **3** fit a model (like a line), **4** check it: would it work for **new** people?
:::

::: {.qstep}
Step 4 catches beginners. A wiggly curve (orange) hugs the 10 students it learned from, then misses badly on new students. The simple line (blue) holds up:



![A model that fits every wiggle of the data (overfitting) versus a simple line.](figures/ch00a-o01_p5-1.png)


:::

::: {.qnote}
**Overfitting** = memorizing the answer key instead of learning the subject. Judge a model on people it hasn't seen.
:::




::: {.qback}
A fair answer needs all four stages: a focused question (does CRMHL raise help-seeking?), good data, a model, and a check on new schools.
:::

::: {.qnext}
Even a good plan can be fooled by luck. Next, what happens when only the lucky studies get published.
:::
::::

<details class="check"><summary>A model predicts its own data perfectly but new data badly. What's that called?</summary><div>Overfitting.</div></details>

## Page 6: Lucky studies and the file drawer

::: {.qwords}
**New words on this page**

- **Statistically significant:** The p-value is below the cut-off (usually .05), so luck alone is an unlikely explanation. It doesn't mean big or important.
:::

:::: {.qpage}
::: {.qstep}
A program truly helps a **little** (0.2 SD). 1,000 small teams test it. Only the lucky ones reach "significance" and get published:



![Estimated effects from many small studies. Only the lucky, exaggerated ones reach significance and get published.](figures/ch00a-o01_p6-1.png)


:::

::: {.qstep}
Only about 10% "succeeded," and their average estimate was **0.77**: more than three times the truth. Read only the published studies and you'd think the program was amazing.
:::

::: {.qnote}
**Like fishing photos online:** thousands fish the same lake, but only people who catch a giant post a picture. Published studies are the photos. This is the **file drawer problem** (publication bias).
:::




::: {.qback}
If only the successful CRMHL pilots were reported, the newsletter is showing us the lucky catches. Ask about the studies that didn't get written up.
:::

::: {.qnext}
Luck plus selective publishing distorts results. Last page: incentives, odds and where statistics fits.
:::
::::

<details class="check"><summary>A company tested its app on 5 outcomes and announces the 1 that improved. What should you ask?</summary><div>"What else did you measure?" One success out of five is fairly likely by chance alone (about 1 in 4).</div></details>

## Page 7: Incentives, odds and the bigger picture

::: {.qwords}
**New words on this page**

- **Regression:** A model that draws the best line through the data to predict one variable from others.
- **Outcome:** The variable you are trying to predict or explain (also called the dependent variable).
- **Probability:** How likely something is, from 0 (never) to 1 (always).
- **Odds:** Chance it happens ÷ chance it doesn't. A 75% chance is odds of 3 (3 to 1).
- **Logistic regression:** Regression for a yes/no outcome; it predicts the chance of 'yes'.
:::

:::: {.qpage}
::: {.qstep}
**Incentives** nudge choices without anyone lying: which outcome to report, which students to drop, which analysis to run. That's why headlines about coffee and eggs flip-flop.
:::

::: {.qstep}
**Odds** are another way to talk about chance. A bag with 4 red marbles and 1 blue: the **odds** of red are 4 to 1 (red vs not-red); the **probability** is 4 out of 5 = 0.80 (red vs everything). You'll use odds in Chapter 24.
:::

::: {.qformula}
$$\text{odds} = \frac{P}{1 - P}$$

$$P = \frac{\text{odds}}{1 + \text{odds}}$$

| Symbol | Means | Marble bag |
|---|---|---|
| $P$ | probability: happens ÷ everything | 4 ÷ 5 = 0.80 |
| $1 - P$ | probability it doesn't happen | 0.20 |
| odds | happens ÷ doesn't happen | 0.80 ÷ 0.20 = 4 ("4 to 1") |

**In plain English:** Odds are just "chance it happens" divided by "chance it doesn't." A 75% chance is 0.75 ÷ 0.25 = 3, or "3 to 1."

**Does R calculate this for you?** Not as a single command, but it's one line of arithmetic: `p / (1 - p)`. Logistic regression (Chapter 24) works in odds for you behind the scenes.
:::

::: {.qstep}
**Statistics vs machine learning:** a doctor wants to know **why** you're sick and how sure she can be (statistics); a weather app just wants tomorrow's forecast to be right (machine learning). And statistics is only one part of research: good questions, ethical design and knowing your community matter just as much.
:::




::: {.qsolved}
**Problem solved (for now):** we shouldn't believe the newsletter yet. Small schools, a different student mix, wishful thinking and missing studies could each explain it. The rest of this book gives us the tools to test it properly: in our survey, 39% of CRMHL students vs 25% of control students sought help, and later chapters check whether that gap is real.
:::

::::

<details class="check"><summary>The probability of turning homework in late is 0.20. What are the odds?</summary><div>0.20 ÷ 0.80 = 0.25: 1 late for every 4 on time.</div></details>

## Do it in R

You don't need to type this yet (Chapter 0.2 starts the coding), but here's the Simpson's paradox table:



```{.r}
grad <- data.frame(
  school    = rep(c("Westfield", "Eastbrook"), each = 2),
  group     = rep(c("Learning English", "Fluent in English"), 2),
  students  = c(100, 900, 600, 400),
  graduated = c(54, 726, 348, 352)
)
grad$rate <- round(100 * grad$graduated / grad$students)
grad
```



```{.output}
     school             group students graduated rate
1 Westfield  Learning English      100        54   54
2 Westfield Fluent in English      900       726   81
3 Eastbrook  Learning English      600       348   58
4 Eastbrook Fluent in English      400       352   88
```



::: {.box .code}
Here's what each part does:

- `data.frame()` builds a table; each `name = values` pair is one column. `rep(x, each = 2)` repeats each value twice.
- `grad$rate <- ...` adds a new column: the graduation percentage, rounded with `round()`.
- Typing `grad` on its own prints the table.

:::

## Page 8: Practice problems

::: {.qwords}
**New words on this page**

- **Missing data:** Answers that weren't given. Why they're missing (at random or not) decides how to handle them.
:::



**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. Describing the students you measured is \_\_\_\_\_ statistics; using them to say something about students you didn't measure is \_\_\_\_\_ statistics.</summary><div>descriptive; inferential</div></details>

<details class="check"><summary>b. The whole group you want to learn about is the \_\_\_\_\_; the part you actually measure is the \_\_\_\_\_.</summary><div>population; sample</div></details>

<details class="check"><summary>c. When a trend in every subgroup reverses once the groups are combined, that's called \_\_\_\_\_.</summary><div>Simpson's paradox</div></details>

<details class="check"><summary>d. Small groups give more \_\_\_\_\_ averages, so they show up at both the top and the bottom of rankings.</summary><div>extreme (variable) averages, just by chance</div></details>

<details class="check"><summary>e. Studies with exciting results get published while dull ones stay hidden. This is the \_\_\_\_\_ problem.</summary><div>file drawer</div></details>

<details class="check"><summary>f. A model that fits the data you have perfectly but predicts new data badly has been \_\_\_\_\_.</summary><div>overfitted</div></details>

**2. Spoonful and pot.** Our survey has 600 students. Which is the sample and which is the population if a district wants to know about all its middle-school students?

<details class="check"><summary>Answer</summary><div>The 600 students are the **sample**; all the district's middle-school students are the **population**. Like tasting a spoonful of soup to judge the whole pot, it only works if the spoonful is well stirred: the sample needs to be representative (ideally random).</div></details>

**3. School averages.** Each of our 20 schools has an average willingness score. The highest school average is 5.48 and the lowest is 4.15; the overall average is 4.76. A newspaper wants to praise the top school and criticize the bottom one. What would you tell them?

<details class="check"><summary>Answer</summary><div>Each school average is based on only about 27 students, so some spread between schools is just chance (the small-schools mystery). Before praising or blaming, check whether the gap is bigger than chance would produce; Chapter 15 (ANOVA) and Chapter 28 (multilevel models) show how.</div></details>

**4. In R.** Write one line that gives the average willingness to seek help (`help_intent`) for each condition, ignoring missing values.

<details class="check"><summary>Answer</summary><div>

`survey |> group_by(condition) |> summarise(mean = mean(help_intent, na.rm = TRUE))` gives control = 4.47 and CRMHL = 5.06.

</div></details>

::: {.qwrong}
**What could go wrong?** **Falling for small numbers.** A school of 20 students with the "best" scores is often just lucky, like a coin landing heads five times in a row. Small groups swing wildly by chance, so always ask: how many people is this based on?
:::

## Summary

- Our brains see patterns everywhere, including in random noise. Statistics separates signal from noise.
- Small groups give jumpy averages, so they produce both the best and worst results by chance (the small schools problem).
- **Simpson's paradox**: an overall comparison can reverse when you look inside groups.
- **Descriptive** statistics summarize your data; **inferential** statistics make careful guesses about a population.
- **Statistics** (Latin letters) come from samples; **parameters** (Greek letters) describe populations and are usually unknown.
- Studies move through four stages: question, data, model, check. Models that chase their own data **overfit**.
- Small studies that get published tend to exaggerate effects (**file drawer problem**, **winner's curse**), and incentives quietly shape results.
- Odds and probabilities are two ways to describe chance: $P = \text{odds} / (1 + \text{odds})$.

::: {.qnext}
**Next chapter:** Chapter 0.2 shows how to start using R, the free program we'll use to analyze data.

[Go to Chapter 0.2 →](00b-getting-started-r.html)
:::
