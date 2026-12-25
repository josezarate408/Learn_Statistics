

Every tool in the rest of this book rests on **probability**: the language for "how likely?" This chapter covers what a probability is, the few rules you need, how conditional probability trips up even doctors, and the distributions (especially the normal curve) that describe how data spread, in eight illustrated pages.

::: {.qnote}
**The whole chapter in one breath:** a probability is the **long-run share** of times something happens. "Not" subtracts from 1, "or" adds, "and" multiplies. **P(A given B) is not P(B given A)**. And for bell-shaped data, probabilities are **areas** under the normal curve.
:::

::: {.qprev}
With clean data in hand (Chapter 7), we need the language of chance that every test uses: probability.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| χ² (chi-square) | the number a chi-square test produces for counts: how far the counts you saw are from the counts you'd expect. |
| *z* (z-score) | how many standard deviations (or standard errors) a value is from the mean or benchmark. |
| df (degrees of freedom) | roughly, how much independent information a test has; set by the sample size and the number of groups. You report it in APA. |
:::



::: {.qproblem}
Pick one student at random from our survey. **How likely is it that they sought help, and how does that chance change once we know more about them?** Each page adds one probability tool.
:::




## Page 1: What is a probability?

:::: {.qpage}
::: {.qstep}
Flip a coin. After 10 flips you might have 70% heads. Keep going:



![](figures/ch08-p1-1.png)


:::

::: {.qstep}
A **probability** is the share of times something happens **in the long run**, from 0 (never) to 1 (always).

- **What this means:** a coin's chance of heads is 0.5 because, over thousands of flips, about half come up heads.
- **Watch out:** small samples bounce around; big ones settle down. That's the **law of large numbers**.
:::

::: {.qstep}
From data, a probability is just a proportion. 32% of our students sought help.

- **What this means:** if you picked a student at random, the chance they sought help is about 0.32.
:::



::: {.qback}
Overall, 32% sought help: that's the probability for a randomly picked student.
:::

::: {.qnext}
A probability is a long-run share. Next: the three rules for combining probabilities.
:::
::::

<details class="check"><summary>A weather app says 30% chance of rain. What does that mean in long-run terms?</summary><div>On many days with that forecast, it rains on about 30% of them.</div></details>

## Page 2: Three rules: not, or, and

:::: {.qpage}
::: {.qstep}
With a deck of 52 cards (13 hearts, 4 kings):

- **Not** subtracts from 1: P(not a heart) = 1 − 13/52 = **0.75**.
- **Or** adds, minus the overlap: P(heart or king) = 13/52 + 4/52 − 1/52 = **0.31**. (Don't count the king of hearts twice.)
- **And** multiplies, for **independent** events: P(two heads) = 0.5 × 0.5 = **0.25**.
:::

::: {.qformula}
$$P(\text{not } A) = 1 - P(A)$$

$$P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)$$

$$P(A \text{ and } B) = P(A)\,P(B)$$

| Symbol | Means | Cards |
|---|---|---|
| $P(A)$ | probability of event A | P(heart) = 13/52 |
| $P(B)$ | probability of event B | P(king) = 4/52 |
| $P(A \text{ and } B)$ | both happen (the overlap) | king of hearts = 1/52 |
| last rule | only when A and B are **independent** | two coin flips |
:::

::: {.qstep}
<svg class="qfig" viewBox="0 0 360 130" role="img" aria-label="Venn diagram of hearts and kings overlapping at the king of hearts">
<g font-family="Comic Neue, Comic Relief, sans-serif" font-size="14" text-anchor="middle">
<circle cx="140" cy="65" r="55" fill="#d64545" fill-opacity="0.25" stroke="#d64545" stroke-width="2.5"/>
<circle cx="215" cy="65" r="40" fill="#2f86b8" fill-opacity="0.25" stroke="#2f86b8" stroke-width="2.5"/>
<text x="115" y="70" fill="#d64545" font-weight="700">13 hearts</text><text x="237" y="70" fill="#2f86b8" font-weight="700">4 kings</text>
<text x="183" y="125" fill="#323232">overlap: the king of hearts (count it once!)</text>
</g></svg>
:::

::: {.qnote}
**Remember:** "not" subtracts from 1, "or" adds (minus the overlap), "and" multiplies (if independent).
:::



::: {.qback}
The chance a random student did **not** seek help is 1 − 0.32.
:::

::: {.qnext}
'Not, or, and' handle simple events. Next: what changes when you know something already.
:::
::::

<details class="check"><summary>P(a student is in grade 8) = 0.33. What's P(not grade 8)?</summary><div>1 − 0.33 = 0.67.</div></details>

## Page 3: Conditional probability: "given that"

:::: {.qpage}
::: {.qstep}
**P(A | B)** means "the probability of A **given that** B is true." **What this means:** zoom in on just the B group and ask how often A happens there.



```{.r}
tab <- table(survey$condition, survey$sought_help)
round(prop.table(tab, margin = 1), 2)
```



```{.output}
         
             0    1
  control 0.75 0.25
  CRMHL   0.61 0.39
```



Given a student was in a CRMHL school, P(sought help) = 0.39. Given control: 0.25.

- **Why it helps:** comparing the two is how we compare groups.
:::

::: {.qformula}
$$P(A \mid B) = \frac{P(A \text{ and } B)}{P(B)}$$

| Symbol | Means | Here |
|---|---|---|
| $\mid$ | "given that" | |
| $P(A \mid B)$ | chance of A among only the B cases | P(sought help ∣ CRMHL) = 0.39 |
| $P(A \text{ and } B)$ | share who are both | CRMHL **and** sought help |
| $P(B)$ | share who are B | CRMHL students |
:::

::: {.qstep}
**Watch out: the order matters.** P(speaks Spanish | lives in Mexico) is high. P(lives in Mexico | speaks Spanish) is much lower: plenty of Spanish speakers live elsewhere.

- **Why it matters:** mixing these up is one of the most common mistakes in reading statistics.
:::



::: {.qback}
Knowing the student's school changes the answer: 39% given CRMHL vs 25% given control.
:::

::: {.qnext}
'Given that' matters. Next: it explains why most positive screens are false alarms.
:::
::::

<details class="check"><summary>Is P(has a fever | has the flu) the same as P(has the flu | has a fever)?</summary><div>No. Most people with flu have a fever, but many fevers have other causes.</div></details>

## Page 4: Screening tests and Bayes' theorem

:::: {.qpage}
::: {.qstep}
A depression screener catches 90% of students who have depression and wrongly flags 10% who don't. 5% of students have depression. A student screens positive. How likely is it they have depression? Follow 1,000 students:



![](figures/ch08-p4-1.png)


:::

::: {.qstep}
45 + 95 = 140 students screen positive, but only **45** of them have depression: 45 ÷ 140 = **32%**.

- **What this means:** most positive screens are false alarms.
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
:::

::: {.qnote}
**Bayes' theorem** is this tree in one formula. The key lesson: when something is **rare**, even a good test produces mostly false positives. Positive screens need follow-up, not panic.
:::



::: {.qback}
If a school screens students to find those who need help, rare needs mean many false alarms: follow-up matters.
:::

::: {.qnext}
We've counted single events. Next: distributions that count many yeses.
:::
::::

<details class="check"><summary>If 30% of students had depression, would a positive screen be more or less likely to be right?</summary><div>More likely: with a higher base rate, true positives outnumber false ones (about 79%).</div></details>

## Page 5: Counting yeses: binomial and Poisson

:::: {.qpage}
::: {.qstep}
If each student has a 32% chance of seeking help, how many out of 10 will? The **binomial distribution** gives the chance of every possible count:



![](figures/ch08-p5-1.png)



- **What this means:** each bar is the chance of exactly that many students out of 10.
- **In R:** `dbinom(3, size = 10, prob = 0.32)` for exactly 3; `1 - pbinom(5, 10, 0.32)` for 6 or more.
:::


::: {.qstep}
The **Poisson distribution** counts events in a stretch of time with no fixed maximum, like walk-ins to the counselor's office per hour.

- **In R:** `dpois(0:4, lambda = 1.5)` when the average is 1.5 per hour.
:::



::: {.qback}
Among 10 random students (32% chance each), the binomial distribution says how many to expect to seek help: usually 2 to 4.
:::

::: {.qnext}
Counts are discrete. Next: the normal curve, where probabilities are areas.
:::
::::

<details class="check"><summary>A coin is flipped 5 times. Which distribution gives the chance of exactly 3 heads?</summary><div>The binomial: dbinom(3, size = 5, prob = 0.5).</div></details>

## Page 6: The normal curve: probabilities are areas

:::: {.qpage}
::: {.qstep}
Many things add up from lots of small random nudges, and that makes a **bell curve**. Sleep is roughly normal (mean 7.91, SD 1.19). The chance a student sleeps **less than 6 hours** is the **area** under the curve to the left of 6:



![](figures/ch08-p6-1.png)



In R: `pnorm(6, mean = 7.91, sd = 1.19)` = 0.054. The reverse, "what value marks the top 10%?": `qnorm(0.90, 7.91, 1.19)` = 9.4 hours.
:::

::: {.qstep}
**The 68–95–99.7 rule:** about 68% of values fall within 1 SD of the mean, 95% within 2 SDs, and 99.7% within 3 SDs.

- **Why it helps:** for sleep, that means about 95% of students sleep between 5.5 and 10.3 hours.



![](figures/ch08-p6b-1.png)



:::

::: {.qnote}
**Not bell-shaped?** **Chebyshev's guarantee** still promises at least 75% within 2 SD for **any** shape: a floor, like a used-car warranty.
:::



::: {.qback}
For a number like sleep, chances are areas: about 5% of students sleep under 6 hours.
:::

::: {.qnext}
The normal curve is handy, if data fit it. Next: how to check, and how z-scores help.
:::
::::

<details class="check"><summary>Scores are normal with mean 100 and SD 15. About what share score between 70 and 130?</summary><div>95%: that's within 2 SDs of the mean.</div></details>

## Page 7: Is it normal? z-scores

:::: {.qpage}
::: {.qstep}
Check whether data are bell-shaped with a **Q-Q plot**.



![](figures/ch08-p7-1.png)



- **What this means:** points along the line = roughly normal; a curve = skewed.
:::

::: {.qstep}
Any normal curve can be turned into the **standard normal** (mean 0, SD 1) with **z-scores**: z = (value − mean) ÷ SD. Then `pnorm(z)` gives the share of values below it.

- **What this means:** z = 1.5 is 1.5 SDs above the mean, with 93% of values below it.
- **Why it helps:** one table (or one R function) works for every normal curve.
:::

::: {.qformula}
$$z = \frac{x - \mu}{\sigma}$$

$$P(X < x) = \texttt{pnorm(z)}$$

| Symbol | Means | Sleep |
|---|---|---|
| $x$ | a value | 6 hours |
| $\mu$ | the mean of the normal curve | 7.91 |
| $\sigma$ | its standard deviation | 1.19 |
| $z$ | SDs from the mean | −1.61 |
| `pnorm(z)` | share below *x* | 0.054 |
:::



::: {.qback}
Sleep is close to normal, so z-scores and `pnorm()` give trustworthy answers for it.
:::

::: {.qnext}
Last page: the other distributions you'll meet later in the book.
:::
::::

<details class="check"><summary>A Q-Q plot bends upward sharply at the right end. What does that suggest?</summary><div>A long right tail: the data are right-skewed.</div></details>

## Page 8: Other distributions you'll meet

:::: {.qpage}
::: {.qstep}
Tools you'll open later, one for each job:



![](figures/ch08-p8-1.png)


:::

::: {.qstep}
- **t distribution:** like the normal but with heavier tails; used when the SD is estimated from the sample (Chapters 9, 12).
- **χ² (chi-square):** skewed right; for categorical data (Chapter 11).
- **F distribution:** a ratio of two variances; for ANOVA and regression (Chapters 13–14).
- **Beta:** uncertainty about a proportion (Chapter 22).
- Also **uniform** (every value equally likely) and **exponential** (waiting times).
:::



::: {.qsolved}
**Problem solved:** a random student has about a 32% chance of having sought help, but that rises to 39% if we know they're in a CRMHL school and falls to 25% for a control school. Whether that difference is more than luck is Chapter 10's job.
:::

::: {.qnext}
Next chapter: probability describes one sample's luck. Chapter 9 asks how good a sample's estimate of the truth is.

[Go to Chapter 9 →](09-estimation.html)
:::
::::

<details class="check"><summary>Which distribution goes with a chi-square test of a 2 × 2 table?</summary><div>The χ² (chi-square) distribution.</div></details>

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

- A **probability** is between 0 and 1. The **frequency** view sees it as a long-run proportion; the **belief** view as a degree of confidence.
- **Law of large numbers**: proportions settle down as the number of tries grows. The coin has no memory (no gambler's fallacy).
- Rules: complement $1 - P(A)$; addition $P(A) + P(B) - P(A \text{ and } B)$; multiplication $P(A)P(B)$ for independent events.
- **Conditional probability** $P(A \mid B)$ restricts attention to cases where B is true. $P(A \mid B) \neq P(B \mid A)$.
- **Bayes' theorem** reverses a conditional probability. When a condition is rare, most positive screens are false alarms. Count through 1,000 people to see it.
- Distributions: **binomial** (successes in $n$ tries), **Poisson** (events per interval), **normal** (bell curve; sums of many small influences).
- For continuous variables, probabilities are **areas**: use `pnorm()` and `qnorm()`, not `dnorm()`.
- **68–95–99.7** for bell-shaped data; **Chebyshev** gives a minimum for any shape. Check normality with histograms and Q-Q plots.
- The **t**, **chi-square** and **F** distributions will power the tests in later chapters.
