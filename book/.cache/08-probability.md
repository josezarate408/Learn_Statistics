

A counselor at one of our CRMHL schools picks a student at random to check in with. How likely is it that the student has already sought help this year? If she picks two students, how likely is it that **both** have? If she picks four, how many should she expect?

Questions like these are about **probability**: numbers that describe how likely something is. Probability is the engine behind every p-value and confidence interval in the rest of the book, because those all ask, "How likely is this result if only chance were at work?" This chapter covers just the basics: the terms, the main rules, and the idea of a probability distribution, all using our students.

::: {.qnote}
**The whole chapter in one breath:** a probability is a number from 0 to 1. When every outcome is equally likely, it's (the number of outcomes you're interested in) ÷ (the number of possible outcomes). Questions with "or" use the **addition theorem**; questions with "and" use the **multiplication theorem**. A **probability distribution** lists how likely each possible value is. The **binomial** is one of these: it counts how many "yes" answers to expect.
:::

::: {.qstudy}
**The study**

A school district wanted to know whether a **culturally relevant mental health literacy program (CRMHL)** helps middle-school students. Twenty middle schools were **randomly assigned** by coin flip: 10 schools taught the CRMHL program during the school year, and 10 **control** schools carried on as usual. Everything else was kept the same: the same survey, the same timing and the same instructions in every school. **600 students** in grades 6 to 8 (30 per school) answered a survey about stigma, mental health knowledge and willingness to seek help at the start and end of the year; school records added counselor visits, and students were surveyed once more six months later. Notice that the program was given to **whole schools**, not to individual students.

**Packages:** the code in this chapter uses the **tidyverse** (load it with `library(tidyverse)`), which gives you `filter()`, `select()`, `mutate()`, `group_by()`, `summarise()`, `ggplot()` and the pipe `|>` (read it as "and then").

**This chapter's question:** If we pick a student at random, how likely are different outcomes, such as that they sought help?

**The variables we'll use:**

- `condition`: which program the student's school got. *Coded:* "control" or "CRMHL"
- `gender`: the student's gender. *Coded:* girl, boy, nonbinary
- `sought_help`: whether the student actually went for help. *Coded:* 0 = no, 1 = yes

**The raw data** (8 of the 600 students, 4 from control schools and 4 from CRMHL schools; `NA` means the student skipped that question):



|student_id |condition |gender | sought_help|
|:----------|:---------|:------|-----------:|
|ID001      |control   |girl   |           0|
|ID002      |control   |girl   |           1|
|ID003      |control   |boy    |          NA|
|ID004      |control   |girl   |           0|
|ID061      |CRMHL     |boy    |           0|
|ID062      |CRMHL     |girl   |           0|
|ID063      |CRMHL     |girl   |           0|
|ID064      |CRMHL     |boy    |           1|


:::

## Page 1: Probability terms, and odds

:::: {.qpage}
::: {.qstep}
The "something" whose chance we want is called an **event**. We name it with a letter and write its probability as p(letter). Let **S** be the event "a randomly picked student sought help." Of the 564 students who answered that question, 179 did, so

p(S) = 179 ÷ 564 = **.317**

Probabilities run from **0** (it can't happen) to **1** (it must happen).
:::

::: {.qstep}
**Not.** The probability that the student did **not** seek help is written p(¬S). The symbol "¬" just means "not." Every student either sought help or didn't, so these two probabilities must add up to 1:

p(S) + p(¬S) = 1, so p(¬S) = 1 − .317 = **.683**
:::

::: {.qstep}
**Odds.** People also describe chances as **odds**, and that can be confusing.

- "The odds are **1 in 4**" means a probability of 1 ÷ 4 = .25.
- "The odds are **5 to 2 against**" means 5 chances of losing and 2 of winning, out of 5 + 2 = 7. So p(not happening) = 5/7 ≈ .714 and p(happening) = 2/7 ≈ .286.

For our students, 385 didn't seek help and 179 did, so the odds are about 2.2 to 1 **against** a random student having sought help. (Chapter 24's logistic regression works with odds a lot.)
:::

::: {.qnote}
**Analogy:** a probability is like the fraction of a pizza: 0 is no slices, 1 is the whole pie, and "not S" is whatever slices are left.
:::
::::

<details class="check"><summary>If p(A) = .40, what is p(not A)?</summary><div>1 − .40 = .60.</div></details>

## Page 2: Three kinds of probability

::: {.qwords}
**New words on this page**

- **Bayesian statistics:** An approach that updates a starting belief (the prior) with data to get a final belief (the posterior).
:::

:::: {.qpage}
::: {.qstep}
Probability numbers come from three different places.

**1. Theoretical (equal-likelihood) probability.** When a random process produces outcomes that are all **equally likely**,

$$p(E) = \frac{\text{number of outcomes that produce } E}{\text{total number of outcomes}}$$

Flip a fair coin: 2 equally likely outcomes, 1 of them heads, so p(heads) = 1/2 = .50. Pick one of our 564 students completely at random: each student is an equally likely outcome, and 179 of them produce "sought help," so p(S) = 179/564 = .317.
:::

::: {.qstep}
**2. Empirical (relative frequency) probability.** The probability is **how often the event has happened in past trials**. If, over the last three years, about 30% of students at a school sought help, a counselor might estimate a .30 chance for a new student next year. It's "empirical" because it comes from accumulated evidence, not from a theory about equally likely outcomes.
:::

::: {.qstep}
**3. Subjective probability.** A number someone assigns based on **their own judgment** of all the information they have. A counselor who knows a student well might say "I'd put it at about 80% that she'll come to me if things get hard," mixing records, conversations and gut feeling. It's the vaguest kind, but most real decisions run on it. Bayesian statisticians (Chapter 30) combine subjective and empirical probabilities in a formal way.
:::

::: {.qnote}
**Remember:** whatever the source, all three follow the same rules on the next pages.
:::

::: {.qnote}
**Analogy:** three ways to guess whether it will rain tomorrow: theory (like a coin flip), records (how often it rained on days like this before), or your gut (looking at the sky).
:::
::::

<details class="check"><summary>A weather app says there's a 70% chance of rain. Which kind of probability is that?</summary><div>Mostly empirical (how often similar weather patterns led to rain in the past), refined by forecasters' judgment, so partly subjective too.</div></details>

## Page 3: Outcome spaces and outcome trees

::: {.qwords}
**New words on this page**

- **Elementary event:** One single outcome of a random experiment, like rolling a 4.
- **Outcome space:** The full list of everything that could happen in a random experiment.
- **Outcome tree:** A branching diagram that lists every possible outcome, one branch per choice.
- **Sampling without replacement:** Not putting anything back, so each person can be drawn only once. Real samples of people work this way.
:::

:::: {.qpage}
::: {.qstep}
Theoretical probability starts with a **simple random experiment**: a process whose result is due entirely to chance, like flipping a coin or picking a student's name out of a hat. Each possible result is an **outcome**, and the set of all outcomes is the **outcome space**.

Roll one die. The outcome space is {1, 2, 3, 4, 5, 6}: everything that could happen. "Rolling a 1" is a single outcome, called an **elementary event**. "Rolling an even number" includes three outcomes (2, 4 and 6), so p(even) = 3/6 = .50.
:::

::: {.qstep}
**A harder one.** A counselor at school S01 is picking students for a peer-support panel from 5 volunteers: two 6th graders (`ID001`, `ID005`), two 7th graders (`ID004`, `ID008`) and one 8th grader (`ID002`). She draws a name at random, puts it back, and draws again (**sampling with replacement**). What's the probability that **neither** draw is a 7th grader?

The outcome space isn't obvious, so we list every possible pair. On paper this is an **outcome tree**: 5 branches for the first draw, each splitting into 5 for the second. In R, `expand.grid()` builds the same list:



```{.r}
vol <- c("ID001 (6th)", "ID005 (6th)", "ID004 (7th)", "ID008 (7th)", "ID002 (8th)")   # the 5 volunteers
pairs <- expand.grid(first = vol, second = vol)   # every possible (first, second) pair
nrow(pairs)                                             # all outcomes
```



```{.output}
[1] 25
```



```{.r}
no7 <- !grepl("7th", pairs$first) & !grepl("7th", pairs$second)   # TRUE when neither name contains "7th" (grepl = "does it contain?"; ! = not)
sum(no7)                                                # outcomes with no 7th grader
```



```{.output}
[1] 9
```



```{.r}
sum(no7) / nrow(pairs)                                  # the probability
```



```{.output}
[1] 0.36
```





![All 25 outcomes of drawing two names with replacement. Blue cells contain no 7th grader.](figures/ch08-c8_grid-1.png)



25 outcomes, 9 with no 7th grader: p = 9/25 = **.36**.
:::

::: {.qstep}
**Without replacement.** Now she draws two different names (no putting back). The first draw still has 5 possibilities, but the second draw has only 4 (the first student is already out). That makes 5 × 4 = 20 outcomes. How many have no 7th grader? There are 3 non-7th graders for the first pick and then 2 left for the second, so 3 × 2 = 6:



```{.r}
pairs2 <- pairs[pairs$first != pairs$second, ]          # can't pick the same student twice
nrow(pairs2)   # how many outcomes now
```



```{.output}
[1] 20
```



```{.r}
mean(!grepl("7th", pairs2$first) & !grepl("7th", pairs2$second))   # share of pairs with no 7th grader
```



```{.output}
[1] 0.3
```



p = 6/20 = **.30**. Sampling **without replacement** is how real samples of people work: you don't survey the same student twice.
:::

::: {.qnote}
**Analogy:** an outcome tree is like a map of every route through a maze. Each complete path from start to finish is one possible outcome.
:::
::::

<details class="check"><summary>A bag has 3 green and 2 yellow marbles. Draw one, replace it, draw again. How many outcomes are there?</summary><div>5 × 5 = 25.</div></details>

## Page 4: Counting outcomes quickly

::: {.qwords}
**New words on this page**

- **Factorial design:** A design that crosses two or more factors, so every combination of groups is measured.
- **Factorial (!):** Multiply a number by every whole number below it: 4! = 4 × 3 × 2 × 1 = 24.
:::

:::: {.qpage}
::: {.qstep}
Outcome trees grow fast. Two shortcuts count outcomes without drawing them:

- **With replacement:** multiply the number of choices for each draw. Drawing 3 names (with replacement) from 5 people: 5 × 5 × 5 = 5³ = 125 outcomes. Flipping 5 coins: 2 × 2 × 2 × 2 × 2 = 2⁵ = 32. (In general: O choices per draw and E draws give O^E^ outcomes.)
- **Without replacement:** multiply down from O, one step per draw. Drawing 2 from 5: 5 × 4 = 20. Drawing all 5 in order: 5 × 4 × 3 × 2 × 1 = 120, written **5!** ("5 factorial").

In R: `5^3`, `factorial(5)`, and `choose(n, k)` counts the ways to pick k people from n **when order doesn't matter**.
:::

::: {.qstep}
**A real example.** School S01 has 30 students in our survey: 9 boys and 21 girls. The counselor picks 4 students at random for a focus group. What's the chance all 4 are girls? Listing every group of 4 would take a tree with 657,720 ordered branches, so count instead:



```{.r}
choose(30, 4)                       # all possible groups of 4
```



```{.output}
[1] 27405
```



```{.r}
choose(21, 4)                       # groups made only of the 21 girls
```



```{.output}
[1] 5985
```



```{.r}
choose(21, 4) / choose(30, 4)       # the probability
```



```{.output}
[1] 0.2183908
```



About **.218**: roughly a 1 in 5 chance, simply because this school has more girls than boys.
:::

::: {.qnote}
**Analogy:** counting rules are like working out the seats in a theater by multiplying rows by seats per row, instead of counting every seat one by one.
:::
::::

<details class="check"><summary>How many ways can 3 students be picked from 10, if order doesn't matter?</summary><div>choose(10, 3) = 120.</div></details>

## Page 5: The addition theorem: "A or B"

::: {.qwords}
**New words on this page**

- **Mutually exclusive:** Two events that can't both happen at once, like being in grade 6 and grade 7.
:::

:::: {.qpage}
::: {.qstep}
"Or" questions ask for the chance that **at least one** of two events happens (a **disjunctive** event). The **addition theorem**:

$$p(A \text{ or } B) = p(A) + p(B) - p(A \text{ and } B)$$

**Example.** Pick one student at random. What's the chance the student is a **girl (G) or sought help (S)**, or both? Here's the table:



```{.r}
table(ph$gender, ph$sought_help)   # count students in each gender × sought-help cell (0 = no, 1 = yes)
```



```{.output}
           
              0   1
  boy       175  87
  girl      197  87
  nonbinary  13   5
```



- p(G) = 284/564 (all girls)
- p(S) = 179/564 (everyone who sought help)
- p(G and S) = 87/564 (girls who sought help)

p(G or S) = 284/564 + 179/564 − 87/564 = 376/564 = **.667**
:::

::: {.qstep}
**Why subtract?** The 87 girls who sought help were counted twice: once among the girls and once among the help-seekers. Subtracting p(G and S) counts them once. It's the same reason that, in a deck of cards, p(face card or spade) = 12/52 + 13/52 − 3/52: the jack, queen and king of spades are both.



```{.r}
mean(ph$gender == "girl" | ph$sought_help == 1)    # R counts "or" directly: the same answer
```



```{.output}
[1] 0.6666667
```


:::

::: {.qstep}
**Mutually exclusive events.** If two events **can't both happen**, p(A and B) = 0 and the rule simplifies to p(A or B) = p(A) + p(B). A student can't be in grade 6 **and** grade 7, so p(grade 6 or grade 7) = 168/564 + 187/564 = .629.
:::

::: {.qnote}
**Analogy:** count the people at a party who like pizza, then the people who like soda. Anyone who likes both got counted twice, so you subtract them once.
:::
::::

<details class="check"><summary>p(A) = .30, p(B) = .50 and p(A and B) = .10. What is p(A or B)?</summary><div>.30 + .50 − .10 = .70.</div></details>

::: {.qtip}
**Tip:** When probabilities confuse you, turn them into counts: "out of 1,000 students…" Counting people is much easier than juggling percentages.
:::

## Page 6: The multiplication theorem: "A and B"

::: {.qwords}
**New words on this page**

- **Conditional probability:** The chance of something given that something else has already happened, written p(B | A).
:::

:::: {.qpage}
::: {.qstep}
"And" questions ask for the chance that **both** events happen (a **conjunctive** event). The **multiplication theorem**:

$$p(A \text{ and } B) = p(A) \times p(B \mid A)$$

**p(B | A)** is a **conditional probability**: the probability of B **given that** A has already happened. The "|" reads "given."

**Example.** The counselor picks two different students at random. What's the chance **both** have sought help? Let S~1~ = the first sought help and S~2~ = the second did.

- p(S~1~) = 179/564.
- If the first one sought help, 178 help-seekers are left among 563 students, so p(S~2~ | S~1~) = 178/563.

p(S~1~ and S~2~) = 179/564 × 178/563 = **.100**

With replacement (the same student could be picked twice), it would be (179/564)² = .101. Almost the same, because 2 students is tiny compared with 564. The difference only matters when the sample is a big share of the group, like the 5 volunteers on the outcome-tree page (.36 vs .30).
:::

::: {.qstep}
**Independence.** Two events are **independent** if one happening doesn't change the chance of the other: p(B | A) = p(B). Then the rule simplifies to p(A and B) = p(A) × p(B).

Is seeking help independent of which program a student's school got?

- p(S) = .317 overall.
- p(S | CRMHL) = 110/283 = **.389**
- p(S | control) = 69/281 = **.246**

The conditional probabilities differ a lot, so they're **not** independent: knowing a student's school got CRMHL changes the chance they sought help. (Chapter 14 tests whether a difference like this could be luck.)



```{.r}
prop.table(table(ph$condition, ph$sought_help), margin = 1)   # p(sought help | condition), row by row
```



```{.output}
         
                  0         1
  control 0.7544484 0.2455516
  CRMHL   0.6113074 0.3886926
```


:::

::: {.qstep}
**Putting both theorems to work.** Suppose each student, independently, has a .317 chance of seeking help. Of two randomly chosen students, what's the chance **exactly one** sought help? That can happen two ways, which are mutually exclusive:

- first yes, second no: .317 × .683 = .217
- first no, second yes: .683 × .317 = .217

Add them: .433. The chance both did is .101 and neither is .466, and the three add up to 1.
:::

::: {.qnote}
**Analogy:** conditional probability is like drawing cards without putting them back. Once one red card is gone, the deck has changed, so the chance of the next red card changes too.
:::
::::

<details class="check"><summary>Two events are independent, with p(A) = .20 and p(B) = .50. What is p(A and B)?</summary><div>.20 × .50 = .10.</div></details>

## Page 7: Probability distributions and the binomial theorem

::: {.qwords}
**New words on this page**

- **Binomial:** The rule for the chance of getting a certain number of yeses in a set number of tries, when each try is yes or no.
- **Discrete:** Can take only separate values, like counts (0, 1, 2...), with nothing in between.
:::

:::: {.qpage}
::: {.qstep}
A **probability distribution** gives the probability of **every possible value** of an event. Flip 4 fair coins and count the heads. There are 2⁴ = 16 equally likely outcomes (HHHH, HHHT, ...). Counting how many produce each number of heads gives a **discrete probability distribution** ("discrete" because the count can only be 0, 1, 2, 3 or 4):

| Number of heads | Probability |
|---|---|
| 0 | 1/16 = .0625 |
| 1 | 4/16 = .2500 |
| 2 | 6/16 = .3750 |
| 3 | 4/16 = .2500 |
| 4 | 1/16 = .0625 |

It looks like a relative frequency distribution from Chapter 2, but these numbers come from theory, not from data.
:::

::: {.qstep}
**The binomial theorem** gets these numbers without drawing trees, whenever each trial has two outcomes ("success" or not) with fixed probabilities:

$$p(X) = \frac{N!}{(N - X)!\,X!}\, p^X q^{N - X}$$

| Symbol | Means | 4 coins |
|---|---|---|
| $N$ | number of trials | 4 |
| $X$ | number of successes | 0 to 4 |
| $p$ | probability of success on one trial | .5 |
| $q$ | probability of non-success (1 − p) | .5 |

**In plain English:** (the number of ways to get X successes) × (the chance of any one of those ways).

**Does R calculate this for you?** Yes: `dbinom(x, size = N, prob = p)`.

By hand, 2 heads: 4! ÷ (2! × 2!) × .5² × .5² = 6 × .25 × .25 = .375. In R:



```{.r}
dbinom(0:4, size = 4, prob = 0.5)   # chance of 0, 1, 2, 3, 4 heads in 4 flips
```



```{.output}
[1] 0.0625 0.2500 0.3750 0.2500 0.0625
```


:::

::: {.qstep}
**Our students.** Now let the "trials" be 4 students picked at random, and "success" mean the student sought help, with p = .317. How many of the 4 should the counselor expect to have sought help?



```{.r}
p_help <- mean(ph$sought_help == 1)   # share of students who sought help
round(dbinom(0:4, size = 4, prob = p_help), 3)   # chance of 0 to 4 help-seekers among 4 students
```



```{.output}
[1] 0.217 0.404 0.282 0.087 0.010
```



Because p isn't .5, the distribution isn't symmetric: 0 or 1 help-seekers are most likely. To check the theory against reality, R drew 4 real students at random 10,000 times and counted the help-seekers each time (Figure 8.2):



![Blue bars: the share of 10,000 random groups of 4 real students with 0 to 4 help-seekers. Orange dots: the binomial theorem's prediction.](figures/ch08-c8_sim-1.png)



The theory and the real draws match closely.
:::
::::

<details class="check"><summary>A fair coin is flipped 5 times. What's the probability of exactly 3 heads?</summary><div>dbinom(3, 5, 0.5) = 10 × .5⁵ = 10/32 ≈ .31.</div></details>

## Page 8: Continuous distributions: areas under a curve

::: {.qwords}
**New words on this page**

- **Real limits:** The edges a whole number covers on a smooth curve: 4 covers 3.5 to 4.5.
:::

:::: {.qpage}
::: {.qstep}
A **continuous probability distribution** describes a variable that can take any value in a range, like hours of sleep. There, probability is the **area under the curve** between two values (Chapter 3's normal curve did exactly this).

A continuous curve can also stand in for a discrete distribution when there are many trials. Pick **16** students at random: the number who sought help follows a binomial distribution with mean 16 × .317 = 5.08 and SD √(16 × .317 × .683) = 1.86. A normal curve with that mean and SD fits it well (Figure 8.3).



![Bars: the binomial probabilities for help-seekers among 16 random students. Curve: a normal curve with the same mean and SD.](figures/ch08-c8_norm-1.png)


:::

::: {.qstep}
**What's the chance of 4, 5 or 6 help-seekers?** There's one small trick. A smooth curve has no gaps between whole numbers, so we let the number 4 stand for everything from 3.5 to 4.5. These edges are called the **real limits**. So "4, 5 or 6" means the area under the curve from 3.5 to 6.5:



```{.r}
p_help <- mean(ph$sought_help == 1)   # share of students who sought help
mu <- 16 * p_help; sg <- sqrt(16 * p_help * (1 - p_help))   # the binomial's mean and SD for 16 students
pnorm(6.5, mu, sg) - pnorm(3.5, mu, sg)      # normal curve area
```



```{.output}
[1] 0.5791551
```



```{.r}
sum(dbinom(4:6, 16, p_help))                 # exact binomial answer
```



```{.output}
[1] 0.5797702
```



.579 vs .580: the normal curve is a very good approximation. The rest of the book leans on continuous distributions like the normal, t, chi-square and F, because they tell us **what chance alone would produce**.
:::

::: {.qnote}
**Analogy:** a continuous curve is like a ramp, and whole numbers are like stairs. The real limits mark which stretch of the ramp belongs to each step.
:::
::::

<details class="check"><summary>To approximate p(exactly 7) with a normal curve, which range of the curve do you use?</summary><div>From 6.5 to 7.5, the real limits of 7.</div></details>

## Page 9: Screening tests and Bayes' theorem

::: {.qwords}
**New words on this page**

- **Bayes' theorem:** A rule for flipping a probability around: from 'how likely is a positive screen if you have depression?' to 'how likely is depression if the screen is positive?'
:::

:::: {.qpage}
::: {.qstep}
A depression screener catches 90% of students who have depression and wrongly flags 10% who don't. 5% of students have depression. A student screens positive. How likely is it they have depression? Follow 1,000 students:



![Out of 1,000 students: why most positive screens can be false alarms when a condition is uncommon.](figures/ch08-o08_p4-1.png)


:::

::: {.qstep}
45 + 95 = 140 students screen positive, but only **45** of them have depression: 45 ÷ 140 = **32%**. Most positive screens are false alarms.

- **Why:** depression is rare (5%), so the 10% of mistakes among the many students without it outnumber the true cases.

:::

::: {.qformula}
$$\small P(D \mid +) = \frac{P(+ \mid D)\, P(D)}{P(+ \mid D)\,P(D) + P(+ \mid \text{no } D)\,P(\text{no } D)}$$

| Symbol | Means | Here |
|---|---|---|
| $D$ | has depression | |
| $+$ | screens positive | |
| $P(D)$ | base rate: how common it is | 0.05 |
| $P(+ \mid D)$ | sensitivity: catches true cases | 0.90 |
| $P(+ \mid \text{no } D)$ | false-positive rate | 0.10 |
| $P(D \mid +)$ | chance a positive is real | 0.045 ÷ 0.14 = 0.32 |

**In plain English:** Given a positive screen, what's the chance of really having depression? Take the true positives and divide by all positives (true ones plus false alarms). When the condition is rare, false alarms can outnumber true positives.

**Does R calculate this for you?** There's no built-in Bayes'-theorem function in base R; you type the arithmetic. It's short, and the chapter shows the exact line.
:::

::: {.qnote}
**Bayes' theorem** is this tree in one formula. The key lesson: when something is **rare**, even a good test produces mostly false positives. Positive screens need follow-up, not panic.
:::



::: {.qback}
If a school screens students to find those who need help, rare needs mean many false alarms: follow-up matters.
:::

::: {.qnext}
Next: other distributions you'll meet.
:::
::::

<details class="check"><summary>If 30% of students had depression, would a positive screen be more or less likely to be right?</summary><div>More likely: with a higher base rate, true positives outnumber false ones (about 79%).</div></details>

## Page 10: Other distributions you'll meet

:::: {.qpage}
::: {.qstep}
Tools you'll open later, one for each job:



![Other distributions you'll meet later in the book.](figures/ch08-o08_p8-1.png)


:::

::: {.qstep}

- **t distribution:** like the normal but with heavier tails; used when the SD is estimated from the sample (Chapters 10 and 12).
- **χ² (chi-square):** skewed right; for categorical data (Chapter 14).
- **F distribution:** a ratio of two variances; for ANOVA and regression (Chapters 7 and 15).
- **Beta:** uncertainty about a proportion (Chapter 30).
- Also **uniform** (every value equally likely) and **exponential** (waiting times).

:::



::: {.qsolved}
**Problem solved:** a random student has about a 32% chance of having sought help, but that rises to 39% if we know they're in a CRMHL school and falls to 25% for a control school. Whether that difference is more than luck is Chapter 10's job.
:::

::: {.qnext}
Next: practice problems.
:::
::::

<details class="check"><summary>Which distribution goes with a chi-square test of a 2 × 2 table?</summary><div>The χ² (chi-square) distribution.</div></details>

## Page 11: Practice problems

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. Probabilities are numbers between \_\_\_\_\_ and \_\_\_\_\_.</summary><div>0 and 1</div></details>

<details class="check"><summary>b. If the odds for an event are 3 to 5, the event has a probability of \_\_\_\_\_.</summary><div>3 ÷ (3 + 5) = .375</div></details>

<details class="check"><summary>c. If p(A) = .40, then \_\_\_\_\_ = .60.</summary><div>p(not A)</div></details>

<details class="check"><summary>d. In theoretical probability, p(A) = \_\_\_\_\_ divided by \_\_\_\_\_.</summary><div>the number of outcomes producing A; the total number of outcomes</div></details>

<details class="check"><summary>e. All the possible outcomes of a simple random experiment make up the \_\_\_\_\_.</summary><div>outcome space</div></details>

<details class="check"><summary>f. When one outcome equals one event, we call it an \_\_\_\_\_.</summary><div>elementary event</div></details>

<details class="check"><summary>g. p(A or B) is computed using the \_\_\_\_\_ theorem.</summary><div>addition</div></details>

<details class="check"><summary>h. p(B | A) is called a \_\_\_\_\_ and is part of the \_\_\_\_\_ theorem.</summary><div>conditional probability; multiplication</div></details>

<details class="check"><summary>i. If p(B | A) = p(B), events A and B are \_\_\_\_\_.</summary><div>independent</div></details>

<details class="check"><summary>j. A discrete probability distribution lists \_\_\_\_\_, each with its \_\_\_\_\_.</summary><div>every possible value; probability</div></details>

<details class="check"><summary>k. In a continuous probability distribution, probabilities are \_\_\_\_\_.</summary><div>areas under the curve</div></details>

**2. Which kind of probability?** Theoretical, empirical or subjective?

<details class="check"><summary>a. Picking a student at random from the class list and getting a 7th grader.</summary><div>Theoretical: every student is an equally likely outcome.</div></details>

<details class="check"><summary>b. The chance a student seeks help next year, based on the last three years' records.</summary><div>Empirical: it comes from past relative frequency.</div></details>

<details class="check"><summary>c. A teacher's sense that a particular student will open up this week.</summary><div>Subjective: one person's judgment of the information they have.</div></details>

**3. With our data.** Pick one student at random from those who answered.

<details class="check"><summary>a. What is p(boy or sought help)?</summary><div>262/564 + 179/564 − 87/564 = **.628**. In R: `mean(ph$gender == "boy" | ph$sought_help == 1)`.</div></details>

<details class="check"><summary>b. What is p(sought help | 8th grade)?</summary><div>66/209 = **.316**. In R: `mean(ph$sought_help[ph$grade == 8] == 1)`.</div></details>

<details class="check"><summary>c. Two students are picked without replacement. What's the chance neither sought help?</summary><div>385/564 × 384/563 = **.466**.</div></details>

**4. Binomial problems.** Use `dbinom()`.

<details class="check"><summary>a. Flip a fair coin 5 times. What's the probability of exactly 3 heads?</summary><div>`dbinom(3, 5, 0.5)` = .3125</div></details>

<details class="check"><summary>b. Roll a die 3 times; "success" is a 1 or 2 (p = 1/3). What's the probability of exactly 2 successes?</summary><div>`dbinom(2, 3, 1/3)` = 3 × (1/3)² × (2/3) = 6/27 ≈ .222</div></details>

<details class="check"><summary>c. Pick 10 students at random. What's the probability that 5 or more sought help?</summary><div>`sum(dbinom(5:10, 10, p_help))` = **.182**</div></details>

::: {.qwrong}
**What could go wrong?** **The gambler's fallacy.** Five heads in a row, so tails is "due"? Nope. The coin has no memory and no sense of fairness. Every flip is still 50–50.
:::

## Do it in R



```{.r}
dbinom(3, size = 10, prob = 0.32)
```



```{.output}
[1] 0.2643587
```



```{.r}
pnorm(6, mean = 7.91, sd = 1.19)
```



```{.output}
[1] 0.05424228
```



```{.r}
qnorm(0.90, mean = 7.91, sd = 1.19)
```



```{.output}
[1] 9.435046
```



```{.r}
pnorm(1) - pnorm(-1)
```



```{.output}
[1] 0.6826895
```



::: {.box .code}
Here's what each part does:

- `dbinom(k, size, prob)`: the probability of exactly `k` yeses out of `size` tries.
- `pnorm(x, mean, sd)`: the area to the **left** of `x` under a normal curve (the share below `x`).
- `qnorm(p, mean, sd)`: the reverse: the value with share `p` below it.
- `pnorm(1) - pnorm(-1)`: the share within 1 SD of the mean on the standard normal (about 0.68).

:::

## Summary

- A **probability** runs from 0 to 1, and p(not E) = 1 − p(E). Odds of "a to b against" mean p(E) = b ÷ (a + b).
- **Theoretical** probability counts equally likely outcomes; **empirical** probability uses past relative frequency; **subjective** probability is personal judgment.
- **Outcome trees** (in R, `expand.grid()`) list every outcome; `choose()` and `factorial()` count them quickly. Sampling **without replacement** changes the odds on later draws.
- **Addition theorem:** p(A or B) = p(A) + p(B) − p(A and B). If A and B can't both happen, drop the last term.
- **Multiplication theorem:** p(A and B) = p(A) × p(B | A). If A and B are **independent**, p(B | A) = p(B). Help-seeking wasn't independent of program: .39 in CRMHL schools vs .25 in control.
- A **probability distribution** lists every value with its probability. The **binomial** (`dbinom()`) counts successes in N trials; with many trials a **normal curve** approximates it, using areas.

::: {.qnext}
**Next chapter:** Chapter 10 shows how to learn about a whole population from one sample.

[Go to Chapter 10 →](09-sampling-inference.html)
:::
