## What does "1 point" mean?

```{r units-setup, include=FALSE}
u <- function(x) sd(x, na.rm = TRUE)
f2 <- function(x, k = 2) formatC(x, format = "f", digits = k)
```

Later chapters say things like "each 1-point increase in stigma goes with willingness 0.72 points lower." That sentence only helps if you can picture **one point** on each scale. A point on one scale can be a huge difference, and on another it can be tiny.

::: {.box .analogy}
"It costs 5" means nothing until you know whether that's 5 dollars, 5 pesos or 5 yen. A **point** is the currency of a scale. Before you can judge whether 0.72 points is a lot, you need to know what one point buys on that scale.

**Remember:** before interpreting "1 point," ask "1 point of **what**?"
:::

### The study's scales, translated

Every variable in the CRMHL survey has its own kind of point:

| Variable | How it's measured | What **1 point** means | Typical spread (*SD*) |
|---|---|---|---|
| Sleep (`sleep_hrs`) | Hours on a school night | 1 hour of sleep | `r f2(u(survey$sleep_hrs))` hours |
| Stigma (`stigma_pre`, `stigma_post`) | Average of 4 statements, each answered 1 = strongly disagree, 2 = disagree, 3 = neutral, 4 = agree, 5 = strongly agree | Moving **one answer step on all four** statements, such as from "neutral" to "agree" on every one. A quarter point (0.25) is one step on **one** statement. | `r f2(u(survey$stigma_post))` points |
| Family support (`family_support`) | Average of several statements, 1 = strongly disagree to 5 = strongly agree | One answer step on every statement | `r f2(u(survey$family_support))` points |
| Willingness to seek help (`help_intent`) | One question, 1 = very unlikely, 2 = unlikely, 3 = somewhat unlikely, 4 = not sure, 5 = somewhat likely, 6 = likely, 7 = very likely | **One answer step**, such as from "not sure" (4) to "somewhat likely" (5) | `r f2(u(survey$help_intent))` points |
| Mental health literacy (`mhl_pre`, `mhl_post`) | A 20-question knowledge test | **One more question** answered correctly | `r f2(u(survey$mhl_post))` questions |
| Counselor visits (`counselor_visits`) | Number of visits | **One visit** | `r f2(u(survey$counselor_visits))` visits |
| Sought help, first-generation (`sought_help`, `first_gen`) | Yes/no, coded 1/0 | No in-between: 0 → 1 is the jump from "no" to "yes." The average of a 0/1 variable is the **share** who said yes. | — |
| Condition (`condition`) | Control or CRMHL | No "points" at all: a result for condition is the **difference between the two groups** | — |

Notice the stigma row. Because the score is an **average of four** answers, one point is a big move: four answer steps in total. Most students sit within about `r f2(u(survey$stigma_post))` points of the average, so a 1-point difference in stigma is larger than a typical difference between two students.

### Three ways to tell if a number of points is a lot

Suppose CRMHL students' stigma was 0.42 points lower than control students'. Is that big?

1. **Translate into answer steps.** 0.42 points on an average of four statements is 0.42 × 4 ≈ 1.7 answer steps, spread across the four statements. Picture a student moving from "agree" to "neutral" on one or two statements.
2. **Compare it with the SD.** 0.42 ÷ `r f2(u(survey$stigma_post))` ≈ `r f2(0.42 / u(survey$stigma_post))` SD. A difference of about half to two-thirds of an SD is usually called medium. This is exactly what Cohen's *d* and standardized β do for you.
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

- **Too big:** a 1-point difference in stigma is bigger than most real differences between students. Talk about a realistic difference instead: one SD (about `r f2(u(survey$stigma_post))` points), or the gap between a student at the 25th and one at the 75th percentile.
- **Too small:** for income in dollars, "per $1" is meaningless. Researchers rescale first (per $1,000, or per $10,000).
- **Impossible:** some scales have no zero, so the regression intercept ("the prediction when everything is 0") describes a student who can't exist. Don't interpret it, or center the predictor first so 0 means "average."
- **No natural units:** latent variables and z-scores are measured in SDs, not answer steps. Read them as "per 1 SD."

::: {.box .remember}
To make "1 point" meaningful: say what a point **is** (an hour, an answer step, a correct answer), compare it with the **SD**, and, if one point is unrealistic, talk about a **realistic** difference instead.
:::
