## Page: What EDA is, and what it isn't

:::: {.qpage}
::: {.qstep}
There are two kinds of data analysis:

| | Exploratory (EDA) | Confirmatory |
|---|---|---|
| Goal | Find patterns, problems and questions | Test a specific hypothesis |
| When | Before you decide on the tests | After you've decided (ideally in advance) |
| Tools | Graphs, summaries, tables | t-tests, ANOVA, regression with p-values |
| Attitude | "What's going on here?" | "Is this claim supported?" |

Both are needed. EDA tells you **whether** a test makes sense (are the variables shaped the way the test expects? are there impossible values? is anything missing in a worrying pattern?) and **which** questions are worth asking.
:::

::: {.qstep}
**One warning.** A pattern you **found** while exploring can't be **tested** on the same data as if you'd predicted it. If you look at 50 graphs, a few will show striking patterns just by chance (Chapter 25 shows how fast this adds up). Treat EDA findings as **ideas to check**: test them on new data, or on a part of the data you set aside, or report them honestly as exploratory.

**The EDA loop** you'll follow in this chapter:

1. **Ask** a question ("How much do students sleep?")
2. **Look** with a graph or a table
3. **Notice** something (an odd value, a skew, a gap between groups)
4. **Ask the next question** ("Who are the students sleeping 4 hours?") and repeat
:::

::: {.qnote}
**Analogy:** EDA is a doctor's first examination: look, listen, ask questions and order a few simple checks. The specific lab tests (confirmatory analysis) come after, aimed at what the examination suggested.
:::
::::

<details class="check"><summary>You notice in a graph that 8th graders seem more willing to seek help. Can you report a t-test on that difference as if you'd predicted it?</summary><div>No. You found it by exploring, so it's a hypothesis to check (on new data, or reported honestly as exploratory), not a confirmed result.</div></details>
