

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



The plot looks like a funnel. Small schools are scattered wildly, both very high and very low. Big schools all sit close to the true average of 70. Nothing about small schools makes them better or worse; there's just more **randomness** in an average of 20 students than in an average of 500. Pick out the "top 10 schools" and you'll mostly pick small ones by luck.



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



::: {.box .remember}
Averages of small groups bounce around much more than averages of big groups. Whenever the "best" and the "worst" are both small (small schools, small towns, small hospitals, short winning streaks), suspect chance before you suspect a cause.
:::

That's what statistics gives you: a way to ask "how much of this could be luck?" before you spend millions of dollars on an explanation.

### Belief can blind us

A second problem: we judge evidence by whether we like the conclusion. Psychologists call this **confirmation bias**. If a study says the after-school program you designed is working, you nod along. If it says it isn't, you suddenly have lots of questions about the sample size. Statistics doesn't remove this bias, but it forces you to decide **in advance** what would count as evidence, and then to follow the numbers even when you don't like where they go.

<details class="check"><summary>A news story says, "The towns with the highest rates of a rare disease are mostly small rural towns." Should you move to a big city?</summary>

Not on that evidence alone. Small towns have few people, so their rates bounce around a lot by chance. They'd likely also have the **lowest** rates. Check both ends before believing a cause.

</details>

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



Look closely. Among students learning English, Eastbrook graduates **58%** versus Westfield's 54%. Among fluent students, Eastbrook graduates **88%** versus Westfield's 81%. Eastbrook does better for **both** groups, yet worse overall:



```{.r}
aggregate(cbind(graduated, students) ~ school, data = grad, FUN = sum)
```



```{.output}
     school graduated students
1 Eastbrook       700     1000
2 Westfield       780     1000
```



Westfield: 780 of 1,000 = 78%. Eastbrook: 700 of 1,000 = 70%. This flip is called **Simpson's paradox**. It happens because the groups are mixed in different amounts: Eastbrook serves far more students facing the hardest path, which drags its overall rate down even though it serves every group better.



![Eastbrook graduates more students in both groups, but its overall rate is lower because it serves many more students who are learning English.](figures/ch01-simpson-1.png)



::: {.box .mistake}
An overall number can hide, or even reverse, what's happening inside every group. Before you compare two schools, programs or hospitals, ask: **are they serving the same kinds of people?** Fair comparisons often require looking inside the groups, which is one of the things statistics teaches you to do.
:::

## Statistics in everyday life

You already use statistics, even if you never call it that:

- A weather app says "70% chance of rain." That's a probability (Chapter 8).
- A poll says a candidate has 52% support, "plus or minus 3 points." That's a confidence interval (Chapter 9).
- A drug ad says "patients improved significantly." That's a hypothesis test (Chapter 10), and now you'll be able to ask: *significantly compared with what, and by how much?*
- Your school's data dashboard shows attendance rising from 91% to 93%. Is that real improvement or normal year-to-year wobble? That's the small schools problem again.

In education specifically, statistics is how a teacher knows whether a new reading program worked, how a counselor knows whether a screening tool is accurate, and how a district decides where to send extra support. People who can read numbers critically make better decisions and are much harder to fool.

## What statistics actually does

Statistics has two big jobs.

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

### The four stages of a study

Almost every study moves through the same four steps:

1. **Ask a focused question.** "Does knowing more about mental health make students more willing to ask for help?"
2. **Collect data** from a sample that represents the people you care about (Chapter 2).
3. **Fit a model**: a simple description of the pattern, like a straight line (Chapter 14).
4. **Check the model**: how far off is it, and would it work on new people?

Step 4 is where beginners get caught. Any line can be drawn through points; the hard part is getting one that works for people who weren't in your data. A model that hugs its own data too closely, chasing every little bump, is said to **overfit**. It looks great on the data it learned from and disappoints on new data, like a student who memorized last year's answer key instead of learning the material.



![Left: a wiggly curve chases every point in a small sample (overfitting). Right: the same curve on new students from the same population misses badly, while the simple straight line holds up.](figures/ch01-overfit-1.png)



## Noise, incentives and the file drawer

Two more reasons statistics matters: results are noisy, and the people producing them are human.

### Small studies that "work" exaggerate

Suppose a tutoring program truly raises scores by a small amount, 0.2 standard deviations (you'll meet standard deviations properly in Chapter 5; for now, "a small amount"). Many teams test it with small samples of 20 students per group. Because small samples are noisy, a few teams get lucky and see a big effect. Those are the studies that look exciting enough to publish. The teams who saw nothing put their results in a drawer and move on.



![1,000 small studies of a program with a true effect of 0.2 (dashed line). Only the studies in orange reached 'statistical significance', and their average estimate is far above the truth.](figures/ch01-filedrawer-1.png)





```{.output}
Share of studies that were significant: 0.1 
```



```{.output}
Average estimate among the significant ones: 0.77 
```



Only about one in ten studies "succeeded," and their average estimate was more than three times the true effect. If you only read the published studies, you'd think the program was amazing. This is called the **file drawer problem** (or **publication bias**), and the inflated estimate is the **winner's curse**. It's one reason many exciting findings shrink or disappear when someone repeats the study.

### Incentives shape results

Researchers need publications, companies want their products to look good, and organizations want evidence for their cause. None of that requires anyone to lie. But it nudges choices: which outcome to report, which students to drop as "outliers," which of several analyses to show. A healthy habit: when a result is convenient for the person reporting it, ask what else they could have analyzed, and what they would have said if it had come out the other way. Chapter 18 shows how to protect yourself from these traps in your own work.

::: {.box .fun}
For decades, headlines have flip-flopped on whether eggs, coffee and chocolate are good or bad for you. Most of those headlines came from small, noisy studies. Statistics helps you read the next one with a calmer face.
:::

### Odds: another way to talk about chance

You'll hear chance described as **odds**, especially in betting and later in this book (Chapter 16). Odds compare how often something happens to how often it doesn't. "Odds of 4 to 1" means 4 times as likely to happen as not. You can turn odds into a probability:

$$P = \frac{\text{odds}}{1 + \text{odds}} = \frac{4}{1 + 4} = 0.80$$



```{.r}
odds <- 4
odds / (1 + odds)
```



```{.output}
[1] 0.8
```



## Statistics and machine learning

You've probably heard of machine learning and AI. They also learn patterns from data, and they borrow heavily from statistics. The difference is mostly in what they care about:

- **Statistics** usually wants to **understand**: which things matter, how much, and how sure we are. Models are kept simple enough to explain.
- **Machine learning** usually wants to **predict**: does the model get new cases right, even if nobody can explain how?

Both matter. Prediction models have also gone badly wrong, for example by working well for the groups that filled their training data and poorly for everyone else. Statistics is how you check them. You'll use both mindsets in Chapters 14 and 16.

## There's more to research than statistics

Statistics is one tool in a bigger toolbox. A brilliant analysis can't rescue a badly designed study, a biased sample or a question that doesn't make sense. That's why the next chapter is about **research design**: how to measure things, who to measure and how to set up a fair comparison. Get those right, and the statistics becomes much easier.

## Summary

- Our brains see patterns everywhere, including in random noise. Statistics separates signal from noise.
- Small groups give jumpy averages, so they produce both the best and worst results by chance (the small schools problem).
- **Simpson's paradox**: an overall comparison can reverse when you look inside groups.
- **Descriptive** statistics summarize your data; **inferential** statistics make careful guesses about a population.
- **Statistics** (Latin letters) come from samples; **parameters** (Greek letters) describe populations and are usually unknown.
- Studies move through four stages: question, data, model, check. Models that chase their own data **overfit**.
- Small studies that get published tend to exaggerate effects (**file drawer problem**, **winner's curse**), and incentives quietly shape results.
- Odds and probabilities are two ways to describe chance: $P = \text{odds} / (1 + \text{odds})$.
