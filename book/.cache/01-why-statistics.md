

Here's a confession that might make you feel better: most people who sign up for a statistics class are dreading it. They expect math, formulas and a feeling of being lost. If that's you, welcome. This book was written for you.

So before any formulas, let's answer the obvious question. **Why bother?** Why can't we just look at the data and use common sense?

The short answer is that common sense is wonderful for everyday life and surprisingly bad at one particular job: telling the difference between a real pattern and random noise. Statistics is the toolkit people invented for exactly that job.

## Our brains are pattern detectors (and that's a problem)

Humans are brilliant at spotting patterns. That skill kept our ancestors alive: rustling grass might be a predator, so it was safer to assume it was. The catch is that a brain built to see patterns will also see patterns that aren't there. We see faces in clouds, "lucky streaks" in coin flips and "proof" in a single dramatic story.

### A school mystery

Here's a real puzzle that fooled a lot of smart people. In the 1990s and 2000s, researchers looking at test scores noticed that the **best**-scoring schools in a state were disproportionately **small** schools. That sounds like a great discovery: break big schools into small ones and scores will rise! Foundations spent large sums of money doing exactly that.

Then someone looked at the **worst**-scoring schools. They were disproportionately small too.

What's going on? Let's find out by simulating 500 schools in R where **every student, in every school, has exactly the same chance of a high score**. School size makes no difference at all in this made-up world.



```{.r}
set.seed(1)
size <- round(runif(500, 10, 600))                           # students per school
avg <- sapply(size, function(n) mean(rnorm(n, 70, 12)))      # each school's average score
schools <- data.frame(size, avg)

ggplot(schools, aes(size, avg)) +
  geom_point(colour = blue, alpha = 0.7) +
  geom_hline(yintercept = 70, linetype = 2) +
  labs(x = "Number of students in the school", y = "School's average score")
```



![500 simulated schools where size has no real effect. Small schools still produce both the highest and the lowest averages, just by chance.](figures/ch01-smallschools-1.png)



::: {.box .code}
You don't need to type this yet (Chapter 3 starts the coding), but here's what it does.

- `set.seed(1)` fixes R's random number generator, so you get the same "random" schools every time you run it.
- `runif(500, 10, 600)` draws 500 random numbers between 10 and 600 (school sizes). `round()` makes them whole numbers.
- `rnorm(n, 70, 12)` makes `n` random test scores from a bell curve with mean 70 and SD 12. `mean()` averages them.
- `sapply(size, function(n) ...)` repeats that for each of the 500 school sizes, giving 500 school averages.
- `data.frame(size, avg)` puts the two columns into one table called `schools`.
- The `ggplot()` lines draw the graph: `aes(size, avg)` puts size on the x-axis and average on the y-axis, `geom_point()` draws a dot per school, `geom_hline()` adds a dashed line at 70, and `labs()` labels the axes. The `+` signs join the layers together.
:::


The plot looks like a funnel. Small schools are scattered wildly, both very high and very low. Big schools all sit close to the true average of 70. Nothing about small schools makes them better or worse; there's just more **randomness** in an average of 20 students than in an average of 500. Pick out the "top 10 schools" and you'll mostly pick small ones by luck.

::: {.box .analogy}
Think of basketball free throws. A player who has taken only 3 shots can easily be 3 for 3 (100%) or 0 for 3 (0%). A player who has taken 300 shots will sit close to their true skill, say 70%. Small schools are the players with 3 shots: their averages swing to the extremes in **both** directions, so they crowd the top **and** the bottom of any ranking.

**Remember:** few shots, wild percentages. Small groups swing to extremes at both ends.
:::



```{.r}
top10 <- schools[order(-schools$avg), ][1:10, ]
mean(top10$size)      # average size of the "best" schools
```



```{.output}
[1] 57.6
```



```{.r}
mean(schools$size)    # average size of all schools
```



```{.output}
[1] 302.416
```



::: {.box .code}
Here's what each part does:

- `order(-schools$avg)` works out an order from highest to lowest average (the minus sign flips the usual low-to-high order).
- `schools[order(...), ]` sorts the rows that way, and `[1:10, ]` keeps the first 10: the top 10 schools.
- `mean(top10$size)` is the average size of those 10 schools; `mean(schools$size)` is the average size of all 500. Text after `#` is a note, which R ignores.
:::


::: {.box .remember}
Averages of small groups bounce around much more than averages of big groups. Whenever the "best" and the "worst" are both small (small schools, small towns, small hospitals, short winning streaks), suspect chance before you suspect a cause.
:::

That's what statistics gives you: a way to ask "how much of this could be luck?" before you spend millions of dollars on an explanation.

::: {.box .worked}
**Problem.** School A has 4 students; School B has 100, and students usually score 80. One day, one student in each school scores a perfect 100 instead of their usual 80, and everyone else scores 80. How much does each school's average move?

1. School A's average: three students at 80 and one at 100, so $(80 + 80 + 80 + 100) / 4 = 340 / 4 = 85$.
2. School B's average: 99 students at 80 and one at 100, so $(99 \times 80 + 100) / 100 = 8020 / 100 = 80.2$.
3. Compare: one lucky student moved School A by 5 points but School B by only 0.2 points.

**Answer:** Small groups' averages jump around far more, so small schools land at **both** the top and the bottom of rankings by chance alone. Before you explain a ranking, check whether the extremes are just the small groups.
:::

### Belief can blind us

A second problem: we judge evidence by whether we like the conclusion. Psychologists call this **confirmation bias**. If a study says the after-school program you designed is working, you nod along. If it says it isn't, you suddenly have lots of questions about the sample size. Statistics doesn't remove this bias, but it forces you to decide **in advance** what would count as evidence, and then to follow the numbers even when you don't like where they go.

::: {.box .analogy}
Picture a referee who secretly supports one team. Every foul by the other side gets called; the same foul by their own team gets missed. Statistics works like instant replay: the same rules apply no matter which team the call helps.

**Remember:** decide how you'll judge the evidence **before** you know which side it helps.
:::

<details class="check"><summary>A news story says, "The towns with the highest rates of a rare disease are mostly small rural towns." Should you move to a big city?</summary>

Not on that evidence alone. Small towns have few people, so their rates bounce around a lot by chance. They'd likely also have the **lowest** rates. Check both ends before believing a cause.

</details>

::: {.box .worked}
**Problem.** Before seeing any results, a teacher writes: "The new reading program works if students in it gain at least 5 more points than a comparison class." Results: program class gained 3 points more. The teacher now says, "Well, 3 points is still a good sign." What went wrong, and what should the conclusion be?

1. The rule was set **in advance**: at least 5 points.
2. The result was 3 points, which is below 5.
3. Moving the goalpost after seeing the data is confirmation bias in action.

**Answer:** By the teacher's own rule, the program did **not** meet the bar. The honest conclusion is "smaller effect than we hoped; we'd need more evidence," not "it worked."
:::

## The cautionary tale of Simpson's paradox

Here's a story that shows how even an accurate number can point you in the wrong direction.

A district compares how many students graduate on time at two high schools. Westfield graduates 78% of its students and Eastbrook graduates only 70%. Westfield looks like the better school. But one detail matters: many students at Eastbrook are recent immigrants still learning English, a group that faces extra hurdles at every school. Let's break the numbers down by group:



```{.r}
grad <- data.frame(
  school   = rep(c("Westfield", "Eastbrook"), each = 2),
  group    = rep(c("Learning English", "Fluent in English"), 2),
  students = c(100, 900, 600, 400),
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

- `data.frame()` builds a small table, one column per line.
- `rep(c("Westfield", "Eastbrook"), each = 2)` repeats each name twice: Westfield, Westfield, Eastbrook, Eastbrook.
- `rep(c("Learning English", "Fluent in English"), 2)` repeats the pair twice, so each school gets both groups.
- `c(100, 900, 600, 400)` lists the numbers for each row in order.
- `grad$rate <- ...` makes a new column: graduates ÷ students × 100, rounded to a whole percent.
- Typing `grad` on its own prints the table.
:::


Look closely. Among students learning English, Eastbrook graduates **58%** versus Westfield's 54%. Among fluent students, Eastbrook graduates **88%** versus Westfield's 81%. Eastbrook does better for **both** groups, yet worse overall:



```{.r}
aggregate(cbind(graduated, students) ~ school, data = grad, FUN = sum)
```



```{.output}
     school graduated students
1 Eastbrook       700     1000
2 Westfield       780     1000
```



::: {.box .code}
Here's what each part does:

- `aggregate(... ~ school, data = grad, FUN = sum)` adds up rows **for each school**. Read `~` as "split by."
- `cbind(graduated, students)` means "do it for both of these columns."
- The result is each school's total graduates and total students, ignoring the groups. That's where the misleading overall rates come from.
:::


Westfield: 780 of 1,000 = 78%. Eastbrook: 700 of 1,000 = 70%. This flip is called **Simpson's paradox**. It happens because the groups are mixed in different amounts: Eastbrook serves far more students facing the hardest path, which drags its overall rate down even though it serves every group better.

::: {.box .analogy}
Two basketball players. Ana makes more of her easy shots **and** more of her hard shots than Bea. Yet Bea has the better overall shooting percentage. How? Bea took mostly easy shots, while Ana took mostly hard ones. The overall percentage mixes shot difficulty with skill.

In the graduation example, "shot type" is the student group, and Eastbrook took far more of the "hard shots" (students learning English).

**Remember:** before you compare totals, check the mix.
:::



![Eastbrook graduates more students in both groups, but its overall rate is lower because it serves many more students who are learning English.](figures/ch01-simpson-1.png)



::: {.box .mistake}
An overall number can hide, or even reverse, what's happening inside every group. Before you compare two schools, programs or hospitals, ask: **are they serving the same kinds of people?** Fair comparisons often require looking inside the groups, which is one of the things statistics teaches you to do.
:::

::: {.box .worked}
**Problem.** Two tutors report pass rates.

| | Tutor Kim | Tutor Lee |
|---|---|---|
| Easy class | 9 of 10 pass | 80 of 100 pass |
| Hard class | 30 of 100 pass | 2 of 10 pass |

Who has the better pass rate in each class, and overall?

1. Easy class: Kim $9/10 = 90\%$; Lee $80/100 = 80\%$. **Kim** is better.
2. Hard class: Kim $30/100 = 30\%$; Lee $2/10 = 20\%$. **Kim** is better.
3. Overall: Kim $(9 + 30)/(10 + 100) = 39/110 = 35\%$; Lee $(80 + 2)/(100 + 10) = 82/110 = 75\%$. **Lee** looks better!
4. Why? Kim mostly teaches the hard class, Lee mostly the easy one. Class difficulty is hiding inside the overall numbers.

**Answer:** Kim wins in **both** classes, but loses overall. That's Simpson's paradox: always ask whether a lurking group variable is mixing the comparison.
:::

## Statistics in everyday life

You already use statistics, even if you never call it that:

- A weather app says "70% chance of rain." That's a probability (Chapter 8).
- A poll says a candidate has 52% support, "plus or minus 3 points." That's a confidence interval (Chapter 9).
- A drug ad says "patients improved significantly." That's a hypothesis test (Chapter 10), and now you'll be able to ask: *significantly compared with what, and by how much?*
- Your school's data dashboard shows attendance rising from 91% to 93%. Is that real improvement or normal year-to-year wobble? That's the small schools problem again.

In education specifically, statistics is how a teacher knows whether a new reading program worked, how a counselor knows whether a screening tool is accurate, and how a district decides where to send extra support. People who can read numbers critically make better decisions and are much harder to fool.

::: {.box .worked}
**Problem.** A weather app says there's a 30% chance of rain. Over 20 days with that forecast, about how many rainy days should you expect? If it rained on 15 of those 20 days, what would you conclude?

1. Expected rainy days $= 0.30 \times 20 = 6$.
2. Observed: 15, more than double what the forecast implies.
3. One day of rain never "proves" a forecast wrong, but 15 out of 20 is a pattern.

**Answer:** Expect about 6. Seeing 15 suggests the app's "30%" is too low for your area. Judging a forecast by many days, not one, is statistical thinking.
:::

## What statistics actually does

Statistics has two big jobs.

::: {.box .analogy}
Think of tasting soup. Describing the spoonful in your mouth ("salty, a little spicy") is **descriptive statistics**. Deciding what the **whole pot** tastes like from that one spoonful is **inferential statistics**. Stirring the pot first, so every part has an equal chance of ending up on the spoon, is what random sampling does.

**Remember:** the spoonful is the **sample**; the pot is the **population**. Statistics lets you judge the pot from the spoon.
:::

**1. Describing** what's in your data. "The 600 students in our survey slept 7.9 hours on average." This is exactly true for those 600 students. That's **descriptive statistics** (Chapter 5).

**2. Inferring** what's probably true beyond your data. "Middle schoolers like these probably sleep between 7.8 and 8.0 hours on average." This is a careful guess about people you didn't measure, with an honest statement of how unsure you are. That's **inferential statistics**, and it's most of this book.

To keep these straight, statisticians use two words that sound alike but mean very different things:

| | What it describes | Do you know it? | Usual symbols |
|---|---|---|---|
| **Statistic** | Your **sample** (the people you measured) | Yes, you calculate it | Latin letters: $\bar{X}$, $s$, $\hat{p}$ |
| **Parameter** | The **population** (everyone you care about) | No, you estimate it | Greek letters: $\mu$, $\sigma$, $p$ |

::: {.box .plain}
You almost never get to measure everyone. So you measure a sample, calculate **statistics**, and use them to make an educated guess about the **parameters** of the whole population. Every method in this book is a way of saying how good that guess is.
:::

::: {.box .worked}
**Problem.** A school surveys 50 of its 800 students and finds that 20 say they'd talk to a counselor. Label the two jobs of statistics in this situation.

1. **Describing** the sample: $20 / 50 = 0.40$, so 40% of surveyed students said yes.
2. **Inferring** about everyone: our best guess for all 800 students is also about 40%, or $0.40 \times 800 = 320$ students.
3. The inference comes with uncertainty, because a different 50 students would give a slightly different answer (Chapter 9 shows how to measure that).

**Answer:** Description: 40% of the 50. Inference: roughly 320 of the 800, give or take.
:::

### The four stages of a study

Almost every study moves through the same four steps:

1. **Ask a focused question.** "Does knowing more about mental health make students more willing to ask for help?"
2. **Collect data** from a sample that represents the people you care about (Chapter 2).
3. **Fit a model**: a simple description of the pattern, like a straight line (Chapter 14).
4. **Check the model**: how far off is it, and would it work on new people?

Step 4 is where beginners get caught. Any line can be drawn through points; the hard part is getting one that works for people who weren't in your data. A model that hugs its own data too closely, chasing every little bump, is said to **overfit**. It looks great on the data it learned from and disappoints on new data, like a student who memorized last year's answer key instead of learning the material.



![Left: a wiggly curve chases every point in a small sample (overfitting). Right: the same curve on new students from the same population misses badly, while the simple straight line holds up.](figures/ch01-overfit-1.png)



::: {.box .worked}
**Problem.** Put these steps of a sleep study in order and name each stage: (a) compute the average sleep in each group; (b) ask "Do phone curfews increase sleep?"; (c) record sleep for 60 students for two weeks; (d) conclude curfews add about 30 minutes, with some uncertainty.

1. Start with the question: **(b)**.
2. Then collect data: **(c)**.
3. Then analyse it: **(a)**.
4. Then interpret and communicate: **(d)**.

**Answer:** b → c → a → d: question, data, analysis, conclusion.
:::

## Noise, incentives and the file drawer

Two more reasons statistics matters: results are noisy, and the people producing them are human.

### Small studies that "work" exaggerate

Suppose a tutoring program truly raises scores by a small amount, 0.2 standard deviations (you'll meet standard deviations properly in Chapter 5; for now, "a small amount"). Many teams test it with small samples of 20 students per group. Because small samples are noisy, a few teams get lucky and see a big effect. Those are the studies that look exciting enough to publish. The teams who saw nothing put their results in a drawer and move on.

::: {.box .analogy}
Think of fishing photos online. Thousands of people fish the same lake, but only the ones who catch a giant post a picture. Scroll through the photos and you'd think the lake is full of monsters. Published studies are the photos: the small studies that got lucky and found a big effect are the ones that get shared, while the ordinary results stay in the **file drawer**.

**Remember:** what gets published is the lucky catch, not the typical fish.
:::



![1,000 small studies of a program with a true effect of 0.2 (dashed line). Only the studies in orange reached 'statistical significance', and their average estimate is far above the truth.](figures/ch01-filedrawer-1.png)





```{.output}
Share of studies that were significant: 0.1 
```



```{.output}
Average estimate among the significant ones: 0.77 
```



Only about one in ten studies "succeeded," and their average estimate was more than three times the true effect. If you only read the published studies, you'd think the program was amazing. This is called the **file drawer problem** (or **publication bias**), and the inflated estimate is the **winner's curse**. It's one reason many exciting findings shrink or disappear when someone repeats the study.

::: {.box .worked}
**Problem.** The true effect of a study-skills workshop is +2 points. Five small studies estimate: +9, −3, +6, +1, +8. Only studies with an estimate of at least +5 get published. What does a reader of the journal believe?

1. All five studies: average $(9 - 3 + 6 + 1 + 8)/5 = 21/5 = 4.2$ (noisy, but closer to the truth).
2. Published studies only: +9, +6, +8, average $(9 + 6 + 8)/3 = 23/3 \approx 7.7$.
3. Compare with the true effect of 2: the published average is almost **four times** too big.

**Answer:** Readers see an effect of about 7.7 points instead of 2. Filtering on "impressive" results makes small studies exaggerate.
:::

### Incentives shape results

Researchers need publications, companies want their products to look good, and organizations want evidence for their cause. None of that requires anyone to lie. But it nudges choices: which outcome to report, which students to drop as "outliers," which of several analyses to show. A healthy habit: when a result is convenient for the person reporting it, ask what else they could have analyzed, and what they would have said if it had come out the other way. Chapter 18 shows how to protect yourself from these traps in your own work.

::: {.box .fun}
For decades, headlines have flip-flopped on whether eggs, coffee and chocolate are good or bad for you. Most of those headlines came from small, noisy studies. Statistics helps you read the next one with a calmer face.
:::

::: {.box .worked}
**Problem.** A company tests its tutoring app on 5 outcomes: math, reading, science, attendance and homework completion. Only reading improves (p < .05), and the press release says "App boosts reading!" What question should you ask?

1. How many outcomes were tested? 5.
2. With 5 tests and no real effect, the chance at least one looks "significant" is about $1 - 0.95^5 = 1 - 0.77 = 0.23$, roughly 1 in 4.
3. The company had a reason to highlight the one success.

**Answer:** Ask "what else did you measure?" A single win out of five is quite likely by chance alone (Chapter 18 covers this in depth).
:::

### Odds: another way to talk about chance

You'll hear chance described as **odds**, especially in betting and later in this book (Chapter 16). Odds compare how often something happens to how often it doesn't. "Odds of 4 to 1" means 4 times as likely to happen as not. You can turn odds into a probability:

::: {.box .analogy}
Picture a bag with 4 red marbles and 1 blue. The **odds** of red are 4 to 1: four reds for every blue. The **probability** of red is 4 out of 5 (0.8): four reds out of everything in the bag. Same bag, two ways of counting.

**Remember:** odds compare *happens* with *doesn't happen*; probability compares *happens* with *everything*.
:::

$$P = \frac{\text{odds}}{1 + \text{odds}} = \frac{4}{1 + 4} = 0.80$$



```{.r}
odds <- 4
odds / (1 + odds)
```



```{.output}
[1] 0.8
```



::: {.box .code}
Here's what each part does:

- `odds <- 4` stores the number 4 under the name `odds`.
- `odds / (1 + odds)` turns odds into a probability, exactly like the formula above.
:::


::: {.box .worked}
**Problem.** (a) The probability a student turns in homework late is 0.20. What are the odds? (b) The odds a team wins are 3 to 2. What's the probability?

1. (a) Odds $= P / (1 - P) = 0.20 / 0.80 = 0.25$, or "1 to 4": for every 1 late assignment, 4 are on time.
2. (b) "3 to 2" means odds $= 3/2 = 1.5$.
3. Probability $= \text{odds} / (1 + \text{odds}) = 1.5 / 2.5 = 0.60$.

**Answer:** (a) 0.25 (1 to 4). (b) 0.60, a 60% chance.



```{.r}
p <- 0.20; p / (1 - p)
```



```{.output}
[1] 0.25
```



```{.r}
odds_win <- 3 / 2; odds_win / (1 + odds_win)
```



```{.output}
[1] 0.6
```



**The code:**

- A semicolon `;` lets you put two commands on one line.
- Line 1 stores the probability 0.20, then turns it into odds with p ÷ (1 − p).
- Line 2 stores odds of 3 to 2 (3 / 2 = 1.5), then turns them into a probability with odds ÷ (1 + odds).

:::

## Statistics and machine learning

You've probably heard of machine learning and AI. They also learn patterns from data, and they borrow heavily from statistics. The difference is mostly in what they care about:

::: {.box .analogy}
A doctor and a weather app. The doctor wants to know **why** you're sick and how sure they can be about it: that's statistics. The weather app just wants tomorrow's forecast to be right, even if no one can explain how it got there: that's machine learning.

**Remember:** statistics asks "why, and how sure?"; machine learning asks "what comes next?"
:::

- **Statistics** usually wants to **understand**: which things matter, how much, and how sure we are. Models are kept simple enough to explain.
- **Machine learning** usually wants to **predict**: does the model get new cases right, even if nobody can explain how?

Both matter. Prediction models have also gone badly wrong, for example by working well for the groups that filled their training data and poorly for everyone else. Statistics is how you check them. You'll use both mindsets in Chapters 14 and 16.

::: {.box .worked}
**Problem.** A model predicts which students will need extra help. It's right 90% of the time for the 800 students like those it was trained on, but only 60% of the time for 200 newcomer students. What's its overall accuracy, and why might that number mislead?

1. Correct for the main group: $0.90 \times 800 = 720$.
2. Correct for newcomers: $0.60 \times 200 = 120$.
3. Overall: $(720 + 120) / 1000 = 840 / 1000 = 84\%$.

**Answer:** 84% overall sounds good, but it hides that the model is much worse for newcomers. Always check performance group by group.
:::

## There's more to research than statistics

Statistics is one tool in a bigger toolbox. A brilliant analysis can't rescue a badly designed study, a biased sample or a question that doesn't make sense. That's why the next chapter is about **research design**: how to measure things, who to measure and how to set up a fair comparison. Get those right, and the statistics becomes much easier.

::: {.box .worked}
**Problem.** A school wants to know whether students like the new lunch menu. It surveys students in the lunch line on pizza day, and 95% say they love it. What's wrong, and how would you fix the design?

1. Who was asked: only students in line on pizza day, likely the happiest customers.
2. Who was missed: students who skip lunch, bring food, or dislike the menu.
3. No amount of statistics fixes who was sampled.

**Answer:** The sample is biased. A better design surveys a random sample of all students (on different days) about the whole menu, as Chapter 2 explains.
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
