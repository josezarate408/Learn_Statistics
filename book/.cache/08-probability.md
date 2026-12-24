

Statistics is about drawing conclusions when you're not sure. Probability is the language for talking about "not sure." Every p-value, confidence interval and prediction later in this book is a probability statement, so this chapter builds the ideas you'll need, starting from flipping coins.

## What is a probability?

A **probability** is a number between 0 and 1 that says how likely something is. 0 means impossible; 1 means certain; 0.5 means a coin flip. You'll also see probabilities written as percentages (0.25 = 25%).

::: {.box .analogy}
Think of a weather forecast: "70% chance of rain" means that on days like today, it rains about 7 times out of 10. A probability is that kind of long-run "out of 10" (or "out of 100") statement, squeezed into a number between 0 (never) and 1 (always).

**Remember:** probability = how often it would happen if you could repeat the situation many times.
:::

There are two main ways to think about what a probability *means*:

- **The frequency view:** the probability of heads is 0.5 because if you flip a coin thousands of times, about half the flips come up heads. Probability is a long-run proportion.
- **The belief view (Bayesian):** a probability measures how strongly you believe something, given what you know. "There's a 70% chance this program works" makes sense here even though the program can't be run a thousand times. Chapter 22 returns to this view.

The rules for calculating probabilities are the same either way.

::: {.box .worked}
**Problem.** A spinner has 8 equal slices: 3 red, 4 blue, 1 green. What's the probability of (a) red, (b) not blue, (c) purple?

1. (a) Red slices ÷ all slices: $3/8 = 0.375$.
2. (b) Not blue = $1 - P(\text{blue}) = 1 - 4/8 = 0.5$.
3. (c) No purple slices: $0/8 = 0$.

**Answer:** 0.375, 0.5 and 0. Every probability sits between 0 (impossible) and 1 (certain).
:::

### Seeing the long run

You can watch the frequency idea happen. Let's flip a simulated coin 1,000 times and track the proportion of heads:

::: {.box .analogy}
It's like a basketball player's free-throw percentage early in the season: after 3 shots it could be 0% or 100%, but after 300 shots it settles near their true skill. A few flips can look lopsided; thousands of flips settle near 0.5.

**Remember:** in the short run anything goes; in the long run, proportions settle down.
:::



```{.r}
set.seed(7)
flips <- sample(c("H", "T"), 1000, replace = TRUE)
running <- cumsum(flips == "H") / seq_along(flips)
ggplot(data.frame(flip = 1:1000, prop = running), aes(flip, prop)) +
  geom_hline(yintercept = 0.5, linetype = 2) + geom_line(colour = blue, linewidth = 1) +
  labs(x = "Number of flips", y = "Proportion of heads")
```



![The running proportion of heads in 1,000 simulated coin flips. It bounces around early, then settles near 0.5.](figures/ch08-longrun-1.png)



::: {.box .code}
Here's what each part does:

- `sample(c("H", "T"), 1000, replace = TRUE)` flips a fair coin 1,000 times. `replace = TRUE` lets each side come up again and again.
- `flips == "H"` is TRUE for heads. `cumsum()` keeps a running total of heads: after flip 1, after flip 2, and so on.
- `seq_along(flips)` counts 1, 2, …, 1000. Dividing gives the proportion of heads so far after each flip.
- The plot draws that running proportion as a line, with a dashed reference line at 0.5 (`geom_hline()`).
:::


After 10 flips the proportion might be 0.3 or 0.7; after 1,000 flips it's very close to 0.5. This is the **law of large numbers**, and it's why big samples give more stable answers than small ones.

::: {.box .mistake}
The law of large numbers does **not** mean the coin "owes" you heads after a run of tails. Each flip is brand new; the coin has no memory. Believing otherwise is called the **gambler's fallacy**, and casinos are built on it.
:::

::: {.box .worked}
**Problem.** Flip a fair coin 10 times and then 10,000 times in R. How close is the share of heads to 0.5 each time?



```{.r}
set.seed(8)
mean(sample(c(0, 1), 10, replace = TRUE))
```



```{.output}
[1] 0.6
```



```{.r}
mean(sample(c(0, 1), 10000, replace = TRUE))
```



```{.output}
[1] 0.4946
```



**The code:**

`sample(c(0, 1), 10, replace = TRUE)` makes 10 flips coded 0/1; their `mean()` is the share of 1s (heads). The second line does 10,000 flips.


**Answer:** With 10 flips the share can easily be 0.3 or 0.7; with 10,000 it lands very close to 0.5. Probability describes the **long run**, not any short streak.
:::

### Probabilities from data

With real data, an estimated probability is just a proportion. If 179 of 564 students sought help, our estimate of the probability that a student like these seeks help is $179 / 564 \approx 0.32$.

::: {.box .analogy}
It's how a batting average works. A player with 30 hits in 100 at-bats has an estimated chance of 0.30 of getting a hit next time. With data, a probability is just "how many times it happened ÷ how many chances there were."

**Remember:** an estimated probability is a proportion: happened ÷ chances.
:::

::: {.box .worked}
**Problem.** In the survey, 179 of the 564 students who answered sought help. Estimate the probability that a randomly chosen student sought help, and the expected number in a class of 30.

1. $P(\text{sought help}) \approx 179/564 = 0.317$.
2. Expected in a class of 30: $0.317 \times 30 = 9.5$, so about 9 or 10 students.

**Answer:** About 0.32, or roughly 9–10 students per class of 30.
:::

## The basic rules

Let's use a deck of 52 playing cards: 4 suits (hearts, diamonds, clubs, spades) of 13 cards each.

::: {.box .analogy}
Think of a deck of cards. **Not** (complement): if 1 in 4 cards is a heart, 3 in 4 aren't. **Or** (addition): count hearts plus kings, but don't count the king of hearts twice. **And** (multiplication) for independent events: two coins both landing heads is ½ × ½, a smaller chance than either alone.

**Remember:** "not" subtracts from 1, "or" adds (minus the overlap), "and" multiplies.
:::

**Equally likely outcomes.** When every outcome is equally likely, a probability is a count:

$$P(\text{event}) = \frac{\text{number of outcomes in the event}}{\text{total number of outcomes}}$$

$P(\text{heart}) = 13 / 52 = 0.25$.

**The complement rule.** The probability something does **not** happen is 1 minus the probability it does:

$$P(\text{not } A) = 1 - P(A)$$

$P(\text{not a heart}) = 1 - 0.25 = 0.75$.

**The addition rule ("or").** The probability that A **or** B happens:

$$P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)$$

$P(\text{heart or king}) = 13/52 + 4/52 - 1/52 = 16/52 \approx 0.31$. We subtract the king of hearts because otherwise it gets counted twice. If two events can't happen together (**mutually exclusive**), there's nothing to subtract.

**The multiplication rule ("and")** for **independent** events, where one tells you nothing about the other:

$$P(A \text{ and } B) = P(A) \times P(B)$$

Two coin flips both heads: $0.5 \times 0.5 = 0.25$.



```{.r}
13/52                    # P(heart)
```



```{.output}
[1] 0.25
```



```{.r}
1 - 13/52                # P(not a heart)
```



```{.output}
[1] 0.75
```



```{.r}
13/52 + 4/52 - 1/52      # P(heart or king)
```



```{.output}
[1] 0.3076923
```



```{.r}
0.5 * 0.5                # P(two heads)
```



```{.output}
[1] 0.25
```



::: {.box .code}
Each line is a probability rule typed as arithmetic: one heart out of 52 cards; the complement rule (1 − P); the addition rule (subtracting the king of hearts so it isn't counted twice); and the multiplication rule for two independent flips.
:::


<details class="check"><summary>A spinner lands on red with probability 0.3. What's the probability of red on two spins in a row? And of not getting red on a spin?</summary>

Spins are independent, so $0.3 \times 0.3 = 0.09$. Not red: $1 - 0.3 = 0.7$.

</details>

::: {.box .worked}
**Problem.** In a school, $P(\text{sport}) = 0.40$, $P(\text{band}) = 0.25$ and $P(\text{both}) = 0.10$. Find (a) $P(\text{no sport})$, (b) $P(\text{sport or band})$, (c) whether sport and band are independent.

1. (a) Complement: $1 - 0.40 = 0.60$.
2. (b) Addition rule: $0.40 + 0.25 - 0.10 = 0.55$. (Subtract "both" so those students aren't counted twice.)
3. (c) If independent, $P(\text{both}) = 0.40 \times 0.25 = 0.10$. It is 0.10 → independent.

**Answer:** 0.60; 0.55; yes, independent.
:::

## Conditional probability

A **conditional probability** is the probability of something **given** that something else is true. The vertical bar "|" means "given":

::: {.box .analogy}
Conditional probability is zooming in. "What's the chance a student sought help?" looks at the whole school. "What's the chance a student sought help, **given** they were in a CRMHL school?" zooms in on just those classrooms and asks the same question there.

**Remember:** "given" means "zoom in on this group first."
:::

$$P(A \mid B) = \frac{P(A \text{ and } B)}{P(B)}$$

::: {.box .plain}
Conditioning means **shrinking your world** to just the cases where B is true, then asking how often A happens there.
:::

Here's a table of the survey's help-seeking by condition:



```{.r}
survey <- read.csv("school_survey.csv")
tab <- table(survey$condition, survey$sought_help)
tab
```



```{.output}
         
            0   1
  CRMHL   173 110
  control 212  69
```



::: {.box .code}
Giving `table()` two columns makes a two-way table: conditions in the rows, help-seeking (0 = no, 1 = yes) in the columns. `tab <-` stores it and `tab` prints it.
:::


$P(\text{sought help} \mid \text{CRMHL})$ looks only at the CRMHL row: 110 of 283 students, about 0.39. $P(\text{sought help} \mid \text{control})$ looks only at the control row: 69 of 281, about 0.25. `prop.table(..., margin = 1)` does this for every row at once:



```{.r}
round(prop.table(tab, margin = 1), 2)
```



```{.output}
         
             0    1
  CRMHL   0.61 0.39
  control 0.75 0.25
```



::: {.box .code}
`prop.table(tab, margin = 1)` turns counts into proportions **within each row** (`margin = 1` means rows), so each row adds to 1. That gives P(sought help | condition). `round(..., 2)` keeps 2 decimals.
:::


Almost every research question is secretly about conditional probabilities: "Is help-seeking more likely **given** the program?"

::: {.box .worked}
**Problem.** 200 students: 80 girls (30 sought help) and 120 boys (30 sought help). Find $P(\text{help})$, $P(\text{help} \mid \text{girl})$ and $P(\text{help} \mid \text{boy})$.

| | Sought help | Didn't | Total |
|---|---|---|---|
| Girls | 30 | 50 | 80 |
| Boys | 30 | 90 | 120 |
| Total | 60 | 140 | 200 |

1. $P(\text{help}) = 60/200 = 0.30$.
2. Given girl, look only at the girls' row: $30/80 = 0.375$.
3. Given boy: $30/120 = 0.25$.

**Answer:** 0.30 overall, 0.375 for girls, 0.25 for boys. "Given" means "shrink the table to that row."
:::

### The order matters

$P(A \mid B)$ and $P(B \mid A)$ are different numbers, and mixing them up is the single most common probability mistake. The probability that a professional basketball player is tall is very high. The probability that a tall person is a professional basketball player is tiny.

::: {.box .worked}
**Problem.** Same table. Find $P(\text{girl} \mid \text{help})$ and compare with $P(\text{help} \mid \text{girl})$.

1. Given help, look only at the "Sought help" column: 60 students, 30 of them girls.
2. $P(\text{girl} \mid \text{help}) = 30/60 = 0.50$.
3. $P(\text{help} \mid \text{girl}) = 0.375$ (from before).

**Answer:** 0.50 vs 0.375. Swapping the order changes the question, and the answer.
:::

## Bayes' theorem and screening tests

That mix-up has real consequences in schools and clinics. Suppose a district uses a depression screener with these properties:

::: {.box .analogy}
Picture a smoke alarm that catches 90% of fires but also goes off for 10% of burnt toast. In a house where fires are rare and toast is common, most alarms will be toast, even though the alarm is "90% accurate." A screener is the same: when the condition is rare, most positive results are false alarms.

**Remember:** the rarer the condition, the more positives are false alarms; always ask about the base rate.
:::

- **Sensitivity:** if a student has depression, the screener catches it 90% of the time. $P(+ \mid D) = 0.90$.
- **False positive rate:** if a student doesn't have depression, it still flags them 10% of the time. $P(+ \mid \text{not } D) = 0.10$.
- **Base rate:** 5% of students have depression. $P(D) = 0.05$.

A student screens positive. What's the probability they actually have depression? Many people say 90%. Let's count instead, using 1,000 students:



![1,000 students through the screener. Only 45 of the 140 positive screens are true cases.](figures/ch08-tree-1.png)



Of 1,000 students, 50 have depression and 45 of them screen positive. Of the 950 without depression, 10%, or 95 students, screen positive anyway. That's 140 positives, and only 45 are real:

$$P(D \mid +) = \frac{45}{45 + 95} = \frac{45}{140} \approx 0.32$$

Only about **one in three** positive screens is a true case. The formula version of this calculation is **Bayes' theorem**:

$$P(D \mid +) = \frac{P(+ \mid D)\, P(D)}{P(+ \mid D)\, P(D) + P(+ \mid \text{not } D)\, P(\text{not } D)}$$



```{.r}
sens <- 0.90; fpr <- 0.10; base <- 0.05
(sens * base) / (sens * base + fpr * (1 - base))
```



```{.output}
[1] 0.3214286
```



::: {.box .code}
Here's what each part does:

- Line 1 stores three numbers: the test catches 90% of true cases, wrongly flags 10% of others, and 5% of students truly have the condition.
- Line 2 is Bayes' rule from the formula above, typed with those names.
:::


::: {.box .remember}
When a condition is **rare**, most positive test results are false alarms, even with a good test. A positive screen means "look closer," not "diagnosis." The same test in a group where the condition is common (say 30%) would be right much more often.
:::



```{.r}
base <- 0.30
(sens * base) / (sens * base + fpr * (1 - base))
```



```{.output}
[1] 0.7941176
```



::: {.box .code}
Only the base rate changes; the same formula is run again to show how much it matters.
:::


The same mistake hides inside the most misunderstood number in statistics: a p-value is the probability of the data **given** no effect, not the probability of no effect **given** the data (Chapter 10).

::: {.box .worked}
**Problem.** A depression screener catches 90% of students who have depression (sensitivity) and correctly clears 95% of those who don't (specificity). 10% of students have depression. If a student screens positive, what's the chance they actually have it?

Imagine 1,000 students:

1. With depression: $0.10 \times 1000 = 100$. Screen positive: $0.90 \times 100 = 90$.
2. Without: 900. False positives: $0.05 \times 900 = 45$.
3. All positives: $90 + 45 = 135$.
4. $P(\text{depression} \mid +) = 90/135 = 0.67$.

**Answer:** 67%: one in three positives is a false alarm. A positive screen means "follow up," not "diagnosis."
:::

## Probability distributions

A **random variable** is a number whose value depends on chance: the number of heads in 10 flips, a student's sleep hours, whether someone seeks help (1 or 0). A **probability distribution** lists every value the variable could take and how likely each one is.

::: {.box .analogy}
A probability distribution is like the odds board at a carnival game: it lists every possible prize (every value) and how likely each one is. Add up all the chances and you get 1, because something has to happen.

**Remember:** a distribution lists every possible value and its chance.
:::

- **Discrete** variables take separate values you can list (0, 1, 2...). Their distributions are drawn as bars that add up to 1.
- **Continuous** variables can take any value in a range. Their distributions are smooth curves called **densities**, and probabilities are **areas** under the curve.

::: {.box .worked}
**Problem.** Roll a fair die. List the probability distribution of the result and check it sums to 1.

1. Possible outcomes: 1, 2, 3, 4, 5, 6.
2. Each has probability $1/6 \approx 0.167$.
3. Sum: $6 \times 1/6 = 1$.

**Answer:** A probability distribution lists every possible outcome with its probability, and the probabilities always add to 1.
:::

### The binomial distribution

Count the number of "successes" in $n$ independent tries, each with the same success probability $p$. That count follows a **binomial distribution**. Examples: heads in 10 flips; students out of 10 who seek help.

::: {.box .analogy}
Shooting 10 free throws, each with the same 32% chance of going in. The binomial distribution answers: how likely is it to make exactly 0, 1, 2 … or 10? It needs a fixed number of tries, each with the same chance, not affecting each other.

**Remember:** binomial = count of successes out of a fixed number of tries.
:::

$$P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}$$

::: {.box .formula}
$p^k (1-p)^{n-k}$ is the probability of one particular arrangement of $k$ successes and $n - k$ failures. $\binom{n}{k}$ (say "n choose k") counts how many different arrangements there are. Multiply them and you get the probability of exactly $k$ successes in any order.
:::

R has four functions for every distribution, all starting with the same letters:

| Prefix | Gives | Binomial example |
|---|---|---|
| `d` | the probability of one exact value (the bar height) | `dbinom(3, 10, 0.32)` |
| `p` | the probability of that value **or less** (cumulative) | `pbinom(3, 10, 0.32)` |
| `q` | the value at a given cumulative probability | `qbinom(0.5, 10, 0.32)` |
| `r` | random draws | `rbinom(5, 10, 0.32)` |

If each student has a 0.32 chance of seeking help, how many out of a class of 10 will?



```{.r}
k <- 0:10
probs <- dbinom(k, size = 10, prob = 0.32)
round(probs, 3)
```



```{.output}
 [1] 0.021 0.099 0.211 0.264 0.218 0.123 0.048 0.013 0.002
[10] 0.000 0.000
```



```{.r}
ggplot(data.frame(k, probs), aes(factor(k), probs)) + geom_col(fill = blue) +
  labs(x = "Students (out of 10) who seek help", y = "Probability")
```



![The binomial distribution for 10 students, each with a 0.32 chance of seeking help. Three is the most likely count.](figures/ch08-binom-1.png)



::: {.box .code}
Here's what each part does:

- `k <- 0:10` lists every possible count, from 0 to 10.
- `dbinom(k, size = 10, prob = 0.32)` gives the probability of exactly k "successes" in 10 tries when each has a 0.32 chance.
- The plot draws one bar per count. `factor(k)` treats each count as a separate bar label.
:::


What's the chance that 6 or more of 10 seek help? That's 1 minus the chance of 5 or fewer:



```{.r}
1 - pbinom(5, size = 10, prob = 0.32)
```



```{.output}
[1] 0.0637149
```



```{.r}
pbinom(5, size = 10, prob = 0.32, lower.tail = FALSE)   # same thing
```



```{.output}
[1] 0.0637149
```



::: {.box .code}
Here's what each part does:

- `pbinom(5, ...)` is the probability of **5 or fewer**; 1 minus that gives 6 or more.
- `lower.tail = FALSE` asks directly for the upper tail (more than 5), giving the same answer.
:::


About 6%. So if a counselor saw 6 of 10 students seek help, that would be unusual if the class were typical. That kind of reasoning, "how surprising is this if nothing special is going on?", is the heart of hypothesis testing (Chapter 10).

The binomial has a simple mean and variance: on average you expect $np$ successes ($10 \times 0.32 = 3.2$), with variance $np(1-p)$.

::: {.box .worked}
**Problem.** Each student independently has a 30% chance of seeking help. In a group of 5, what's the probability that exactly 3 seek help? At least 2?

1. Exactly 3: $\binom{5}{3} (0.3)^3 (0.7)^2 = 10 \times 0.027 \times 0.49 = 0.132$.
2. At least 2 = $1 - P(0) - P(1)$. $P(0) = 0.7^5 = 0.168$; $P(1) = 5 \times 0.3 \times 0.7^4 = 0.360$. So $1 - 0.168 - 0.360 = 0.472$.



```{.r}
dbinom(3, size = 5, prob = 0.3)
```



```{.output}
[1] 0.1323
```



```{.r}
1 - pbinom(1, size = 5, prob = 0.3)
```



```{.output}
[1] 0.47178
```



**The code:**

`dbinom()` gives P(exactly 3); `1 - pbinom(1, ...)` gives P(at least 2) as 1 − P(1 or fewer).


**Answer:** 0.132 for exactly 3; 0.472 for at least 2.
:::

### The Poisson distribution

Sometimes there's no fixed number of tries, just events happening over time: walk-ins to the counselor's office per afternoon, emails per hour. If events happen independently at an average rate $\lambda$ ("lambda"), the count follows a **Poisson distribution**. Its mean and its variance are both $\lambda$.

::: {.box .analogy}
Think of raindrops landing on one paving stone during a minute of steady drizzle. There's no fixed number of "tries," just an average rate. Some minutes get 0 drops, some get 3. The Poisson describes those counts.

**Remember:** Poisson = counts of events in a stretch of time or space, at a steady average rate.
:::



```{.r}
dpois(0:4, lambda = 1.5)     # P(0, 1, 2, 3, 4 walk-ins) when the average is 1.5
```



```{.output}
[1] 0.22313016 0.33469524 0.25102143 0.12551072 0.04706652
```



```{.r}
1 - ppois(3, lambda = 1.5)   # P(4 or more)
```



```{.output}
[1] 0.06564245
```



::: {.box .code}
Here's what each part does:

- `dpois(0:4, lambda = 1.5)` gives the chance of exactly 0, 1, 2, 3 or 4 events when the average (`lambda`) is 1.5.
- `ppois(3, ...)` is the chance of 3 or fewer, so 1 minus it is the chance of 4 or more.
:::


Real counts often vary more than a Poisson predicts. Counselor visits in the survey have a mean of about 1.4 but a variance around 6, because students differ: most never visit and a few visit a lot. That extra spread is called **overdispersion**, and it's a clue that the simple model is missing something.

::: {.box .worked}
**Problem.** A counselor gets on average 2 drop-in visits per hour. What's the chance of (a) no visits in an hour, (b) exactly 2, (c) more than 2?

1. Poisson formula: $P(k) = \dfrac{\lambda^k e^{-\lambda}}{k!}$ with $\lambda = 2$.
2. (a) $P(0) = e^{-2} = 0.135$.
3. (b) $P(2) = \dfrac{4 e^{-2}}{2} = 0.271$.
4. (c) $1 - P(0) - P(1) - P(2) = 1 - 0.135 - 0.271 - 0.271 = 0.323$.



```{.r}
dpois(c(0, 2), lambda = 2)
```



```{.output}
[1] 0.1353353 0.2706706
```



```{.r}
1 - ppois(2, lambda = 2)
```



```{.output}
[1] 0.3233236
```



**The code:**

`dpois()` gives P(exactly 0) and P(exactly 2); `1 - ppois(2, ...)` gives P(3 or more).


**Answer:** 0.135, 0.271 and 0.323.
:::

### The normal distribution

The most famous distribution is the **normal distribution**, the bell curve. It's symmetric, it's described completely by two numbers (its mean $\mu$ and standard deviation $\sigma$), and its tails go on forever, getting thinner.

::: {.box .analogy}
Think of the heights of adults in a big crowd. Most people cluster around the middle, fewer are very short or very tall, and the pattern is roughly the same on both sides. Lots of small, independent influences (genes, nutrition, luck) adding up produce that bell shape.

**Remember:** normal = the bell curve, fully described by its mean (center) and SD (width).
:::



```{.r}
x <- seq(-6, 10, length.out = 400)
d <- rbind(data.frame(x, y = dnorm(x, 0, 1), c = "mean 0, SD 1"), data.frame(x, y = dnorm(x, 0, 2), c = "mean 0, SD 2"), data.frame(x, y = dnorm(x, 4, 1), c = "mean 4, SD 1"))
ggplot(d, aes(x, y, colour = c)) + geom_line(linewidth = 1.3) + scale_colour_manual(values = c(blue, orange, green)) + labs(x = NULL, y = "Density", colour = NULL) + theme(legend.position = "top")
```



![Normal curves with different means and standard deviations. The mean sets the center; the SD sets the width.](figures/ch08-normal-1.png)



::: {.box .code}
Here's what each part does:

- `seq(-6, 10, length.out = 400)` makes 400 evenly spaced x values.
- `dnorm(x, mean, sd)` gives the height of a normal curve at each x.
- Three small tables (one per curve, labelled in column `c`) are stacked with `rbind()`.
- `colour = c` draws each curve in its own colour; `theme(legend.position = "top")` moves the key above the plot.
:::


Why do so many things look bell-shaped? Because many measurements are the **sum of lots of small, independent influences**. Your sleep tonight depends on homework, noise, screens, stress, caffeine and more. Getting an extreme total requires almost all of them to push the same way, which is rare; middling totals can happen many ways. So values pile up in the middle.



```{.r}
set.seed(1)
totals <- replicate(10000, sum(sample(c(-1, 1), 12, replace = TRUE)))
ggplot(data.frame(totals), aes(totals)) + geom_bar(fill = blue) + labs(x = "Sum of 12 random nudges", y = "Count")
```



![Add up 12 random nudges of +1 or −1, 10,000 times. The totals form a bell shape, even though each nudge is just a coin flip.](figures/ch08-galton-1.png)



::: {.box .code}
Here's what each part does:

- `sample(c(-1, 1), 12, replace = TRUE)` makes 12 random nudges of +1 or −1, and `sum()` adds them.
- `replicate(10000, ...)` repeats that 10,000 times, giving 10,000 totals.
- `geom_bar()` counts how often each total occurred.
:::


::: {.box .worked}
**Problem.** Students' sleep is roughly normal with mean 7.5 hours and SD 1 hour. Sketch it: where is the peak, and where do most students fall?

1. The peak (and the mean and median) is at 7.5.
2. One SD either side: 6.5 to 8.5.
3. Two SDs: 5.5 to 9.5, which covers nearly everyone.

**Answer:** A symmetric bell centered at 7.5 hours, with most students between about 5.5 and 9.5 hours.
:::

### Probabilities are areas

For a continuous variable, the chance of any single exact value (exactly 7.000000 hours) is zero. Instead we ask about **ranges**, and the probability is the **area under the curve** over that range. R's `pnorm()` gives the area to the left of a value.

::: {.box .analogy}
Think of a darts board painted with the bell curve. The chance of hitting **exactly** one infinitely thin line is zero, but the chance of landing in a band is the amount of board that band covers. For continuous variables, probability is area.

**Remember:** for a continuous variable, probability = area under the curve.
:::

Sleep in the survey is roughly normal with mean 7.91 and SD 1.19. What share of students sleep less than 6 hours?



```{.r}
pnorm(6, mean = 7.91, sd = 1.19)
```



```{.output}
[1] 0.05424228
```



::: {.box .code}
`pnorm(x, mean, sd)` gives the area under the normal curve to the **left** of x: the share of students below 6 hours.
:::




![The shaded area, about 5%, is the model's estimate of the share of students sleeping under 6 hours.](figures/ch08-area-1.png)



| Question | R code |
|---|---|
| Share **below** 6 hours | `pnorm(6, 7.91, 1.19)` |
| Share **above** 10 hours | `1 - pnorm(10, 7.91, 1.19)` |
| Share **between** 7 and 9 hours | `pnorm(9, 7.91, 1.19) - pnorm(7, 7.91, 1.19)` |
| The 90th percentile | `qnorm(0.90, 7.91, 1.19)` |



```{.r}
pnorm(9, 7.91, 1.19) - pnorm(7, 7.91, 1.19)
```



```{.output}
[1] 0.5979344
```



```{.r}
qnorm(0.90, 7.91, 1.19)
```



```{.output}
[1] 9.435046
```



::: {.box .code}
Here's what each part does:

- Area below 9 minus area below 7 gives the share between 7 and 9 hours. (You can leave out the names `mean =` and `sd =` if you keep the order.)
- `qnorm()` goes the other way: given an area (0.90), it returns the value with that much below it, the 90th percentile.
:::


::: {.box .mistake}
`dnorm()` gives the **height** of the curve, which is not a probability. For continuous variables, always use `pnorm()` (areas) or `qnorm()` (percentiles).
:::

::: {.box .worked}
**Problem.** With sleep ~ Normal(mean 7.5, SD 1), what's the probability that a student sleeps between 6 and 9 hours?

1. The probability is the **area** under the curve between 6 and 9.
2. Area below 9 minus area below 6:



```{.r}
pnorm(9, mean = 7.5, sd = 1) - pnorm(6, mean = 7.5, sd = 1)
```



```{.output}
[1] 0.8663856
```



**The code:**

Area below 9 minus area below 6 is the area between them.


**Answer:** 0.866, so about 87% of students sleep between 6 and 9 hours.
:::

### The 68–95–99.7 rule

For any normal distribution:

::: {.box .analogy}
Picture a target centered on the mean. About 68% of darts land within one ring (1 SD), 95% within two rings and almost all (99.7%) within three. Anything outside the third ring is rare.

**Remember:** 68 within 1 SD, 95 within 2, 99.7 within 3.
:::

- about **68%** of values are within 1 SD of the mean,
- about **95%** are within 2 SDs (more exactly, 1.96),
- about **99.7%** are within 3 SDs.



```{.r}
pnorm(1) - pnorm(-1)
```



```{.output}
[1] 0.6826895
```



```{.r}
pnorm(2) - pnorm(-2)
```



```{.output}
[1] 0.9544997
```



```{.r}
pnorm(3) - pnorm(-3)
```



```{.output}
[1] 0.9973002
```



::: {.box .code}
With no mean or SD given, `pnorm()` uses the standard normal (mean 0, SD 1). Each line is the area within 1, 2 and 3 SDs of the mean.
:::


This rule only works for bell-shaped data. For counselor visits (strongly skewed), "within 1 SD of the mean" holds about 87% of students, not 68%.

::: {.box .worked}
**Problem.** Using the 68–95–99.7 rule with sleep mean 7.5, SD 1, estimate the percentage who sleep (a) between 6.5 and 8.5, (b) more than 8.5, (c) less than 5.5.

1. (a) Within 1 SD: **68%**.
2. (b) Outside 1 SD is 32%, split evenly between the two tails: $32/2 =$ **16%** above 8.5.
3. (c) Outside 2 SD is 5%; half below: **2.5%** below 5.5.

**Answer:** 68%, 16% and 2.5%.
:::

### Chebyshev's guarantee for any shape

When data aren't bell-shaped, **Chebyshev's theorem** still guarantees a minimum: for any distribution, at least $1 - 1/k^2$ of values are within $k$ SDs of the mean. Within 2 SDs that's at least 75%; within 3 SDs at least 89%. It's a floor, not an estimate, but it never fails.

::: {.box .analogy}
Chebyshev is like a guarantee on a used car: it promises a minimum (at least 75% within 2 SDs), no matter what shape the data are in. The 68–95–99.7 rule is a more precise promise, but it only applies to bell-shaped data.

**Remember:** Chebyshev is a floor for any shape; 68–95–99.7 is for bell curves only.
:::

::: {.box .worked}
**Problem.** Counselor visits are very skewed, with mean 1.4 and SD 2.4. What's the minimum percentage of students within 2 SDs of the mean?

1. Chebyshev: at least $1 - 1/k^2$ of values lie within $k$ SDs, for **any** shape.
2. $k = 2$: $1 - 1/4 = 0.75$.
3. Range: $1.4 \pm 2 \times 2.4$ = −3.4 to 6.2 visits.

**Answer:** At least 75% of students have between 0 and 6.2 visits. (For normal data it would be 95%; Chebyshev's guarantee is weaker but always holds.)
:::

### Checking whether data look normal

Before using normal-curve calculations on real data, look. A histogram should be roughly bell-shaped, and a **Q-Q plot** should be close to a straight line (it plots your sorted data against where a normal distribution would put them):

::: {.box .analogy}
A Q-Q plot is like lining up your class next to an "ideal" class of the same size, shortest to tallest, and pairing them off. If your students match the ideal ones, the pairs fall on a straight line. If your tallest students are much taller than the ideal ones, the line bends at the end.

**Remember:** on a Q-Q plot, straight line = close to normal; bends at the ends = tails differ.
:::



```{.r}
par(mfrow = c(1, 2), mar = c(4, 4, 2, 1))
qqnorm(survey$sleep_hrs, main = "Sleep hours"); qqline(survey$sleep_hrs, col = "red")
qqnorm(survey$counselor_visits, main = "Counselor visits"); qqline(survey$counselor_visits, col = "red")
```



![Q-Q plots. Sleep hours (left) follow the line closely, so the normal model fits. Counselor visits (right) curve away, so it doesn't.](figures/ch08-qq-1.png)



::: {.box .code}
Here's what each part does:

- `par(mfrow = c(1, 2))` puts two plots side by side.
- `qqnorm()` draws a Q-Q plot, and `qqline()` adds the reference line. Points close to the line mean the data are close to normal.
- The semicolon lets two commands share a line.
:::


::: {.box .worked}
**Problem.** Eight students' sleep: 5.5, 6, 6.5, 7, 7.5, 8, 8, 9. Do they look normal?



```{.r}
sl8 <- c(5.5, 6, 6.5, 7, 7.5, 8, 8, 9)
qqnorm(sl8); qqline(sl8)
```



![](figures/ch08-wk-qq8-1.png)



```{.r}
shapiro.test(sl8)$p.value
```



```{.output}
[1] 0.9453604
```



**The code:**

`qqnorm()` and `qqline()` draw the Q-Q plot; `shapiro.test()` runs a normality test, and `$p.value` pulls out just its p-value.


1. In the Q-Q plot the points hug the line.
2. The Shapiro–Wilk p-value is 0.95, so there's no evidence of non-normality (though with 8 values, the test has little power).

**Answer:** Roughly normal. Trust the plot more than the test, especially for small or very large samples.
:::

### The standard normal and z-scores

Any normal variable can be converted to the **standard normal** (mean 0, SD 1) with a z-score, $z = (x - \mu)/\sigma$ (Chapter 5). That's why one table, or one R function with default settings, covers every normal distribution: `pnorm(z)` with no mean or SD assumes the standard normal.

::: {.box .analogy}
It's like converting every currency to dollars before comparing prices. Every normal curve, whatever its mean and SD, becomes the same standard curve (mean 0, SD 1) once values are expressed as z-scores, so one table works for all of them.

**Remember:** z-scores turn every normal curve into the standard normal.
:::

::: {.box .worked}
**Problem.** Sleep ~ Normal(7.5, 1). (a) What percentage sleep less than 9 hours? (b) How much sleep puts a student in the top 10%?

1. (a) $z = (9 - 7.5)/1 = 1.5$. Area below $z = 1.5$ is 0.933.
2. (b) The $z$ with 90% below it is 1.28. Convert back: $7.5 + 1.28 \times 1 = 8.78$.



```{.r}
pnorm(1.5)
```



```{.output}
[1] 0.9331928
```



```{.r}
qnorm(0.90, mean = 7.5, sd = 1)
```



```{.output}
[1] 8.781552
```



**The code:**

`pnorm(1.5)` is the area below z = 1.5; `qnorm(0.90, ...)` returns the sleep value with 90% below it.


**Answer:** 93.3% sleep less than 9 hours; at least 8.78 hours puts you in the top 10%.
:::

## Other distributions you'll meet

You don't need to memorize these now. Each will come back when it's used; this is just a first introduction.

::: {.box .analogy}
Think of these as tools in a toolbox you'll open later: each fits a particular job (t for small-sample means, χ² for counts in tables, F for comparing several groups). You don't need to know how each one is built to use it, just which job it's for.

**Remember:** each distribution is a tool for a specific test; you'll meet them one at a time.
:::

- **The t distribution** looks like a normal curve with heavier tails. It's used when we estimate the SD from a sample, which is almost always (Chapters 9 and 12). The fewer data you have, the heavier the tails.
- **The chi-square ($\chi^2$) distribution** describes sums of squared normal values. It's skewed right and is used for categorical data (Chapter 11) and variances.
- **The F distribution** is a ratio of two chi-squares and is used in ANOVA and regression (Chapters 13–14).
- **The uniform distribution**: every value in a range is equally likely, like a random number between 0 and 1 (`runif()`).
- **The exponential distribution**: waiting times between events that happen at a steady rate. If walk-ins average 0.5 per hour, the average wait is 1 / 0.5 = 2 hours. It's "memoryless": having already waited an hour doesn't make a walk-in any more likely in the next minute.
- **The beta distribution**: describes uncertainty about a proportion between 0 and 1. After 7 successes in 10 tries, it shows which true success rates are plausible (Chapter 22).



![A gallery: the t distribution (heavier tails than the normal), chi-square, F, uniform, exponential and beta.](figures/ch08-others-1.png)



::: {.box .worked}
**Problem.** Match each test statistic to its distribution: (a) comparing two means with a small sample; (b) testing whether help-seeking differs across 3 grades (counts in a table); (c) comparing means across 4 groups at once.

1. (a) **t** distribution (Chapter 12).
2. (b) **chi-square** ($\chi^2$) distribution (Chapter 11).
3. (c) **F** distribution (Chapter 13).

**Answer:** t, χ², F. All three come from the normal distribution, and R gives their probabilities with `pt()`, `pchisq()` and `pf()`.
:::

## Summary

- A **probability** is between 0 and 1. The **frequency** view sees it as a long-run proportion; the **belief** view as a degree of confidence.
- **Law of large numbers**: proportions settle down as the number of tries grows. The coin has no memory (no gambler's fallacy).
- Rules: complement $1 - P(A)$; addition $P(A) + P(B) - P(A \text{ and } B)$; multiplication $P(A)P(B)$ for independent events.
- **Conditional probability** $P(A \mid B)$ restricts attention to cases where B is true. $P(A \mid B) \neq P(B \mid A)$.
- **Bayes' theorem** reverses a conditional probability. When a condition is rare, most positive screens are false alarms. Count through 1,000 people to see it.
- Distributions: **binomial** (successes in $n$ tries), **Poisson** (events per interval), **normal** (bell curve; sums of many small influences).
- For continuous variables, probabilities are **areas**: use `pnorm()` and `qnorm()`, not `dnorm()`.
- **68–95–99.7** for bell-shaped data; **Chebyshev** gives a minimum for any shape. Check normality with histograms and Q-Q plots.
- The **t**, **chi-square** and **F** distributions will power the tests in later chapters.
