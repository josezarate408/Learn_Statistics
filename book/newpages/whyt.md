## Page: Why a t-test? Because we only have a sample

```{r wt_data, include=FALSE}
crit <- data.frame(n = c(6, 11, 31, 101, 600))
crit$df <- crit$n - 1; crit$t <- qt(0.975, crit$df)
s_sleep <- sd(survey$sleep_hrs)
```

:::: {.qpage}
::: {.qstep}
Every test in this chapter starts from the same honest admission: **we didn't measure everyone.** Our 600 students are a **sample**. The question we really care about is about the **population**: all middle-school students like them. A test uses the sample to make an educated guess about that population, and the t-test is the tool for doing that with averages.

Here's why it's a *t*-test rather than a *z*-test. Every test of an average is built the same way, as **signal ÷ noise**:

$$\text{test value} = \frac{\text{difference we found}}{\text{standard error}}$$

The **standard error** (the noise) depends on how spread out students are, measured by the **standard deviation (SD)**. And that's the catch. To use a z-test, you need the **population SD**, written σ ("sigma"): the true spread for *every* student in the population. We never know σ. All we have is the SD of the students we measured, written *s*, which is an **estimate** of σ.
:::

::: {.qstep}
**Using an estimate adds a second layer of luck.** Our sample's average might be a little off by chance, and so might our sample's SD. If *s* happens to come out too small, the standard error looks too small, and the test value looks bigger and more impressive than it should. The **t distribution** is the normal curve's more cautious cousin: it has slightly **fatter tails**, so you need a bit more evidence before calling a result "real." That extra caution is exactly the price of estimating the spread instead of knowing it.

Think of it like measuring a room. A z-test is like measuring with a certified steel ruler: you trust every mark. A t-test is like measuring with a ruler you made yourself out of cardboard. It's probably close, but you leave a little extra margin in case your marks are slightly off. The more carefully made your ruler (the more students you measured), the less margin you need.

**How much extra caution?** It depends on the **degrees of freedom (df)**, which for one group is the number of students minus 1. The table shows the cutoff a test value has to pass to reach p < .05 (two-sided). The z-test's cutoff is always 1.96.

| Students measured (*n*) | Degrees of freedom (*n* − 1) | t-test cutoff | z-test cutoff |
|---|---|---|---|
| `r crit$n[1]` | `r crit$df[1]` | `r f(crit$t[1])` | 1.96 |
| `r crit$n[2]` | `r crit$df[2]` | `r f(crit$t[2])` | 1.96 |
| `r crit$n[3]` | `r crit$df[3]` | `r f(crit$t[3])` | 1.96 |
| `r crit$n[4]` | `r crit$df[4]` | `r f(crit$t[4])` | 1.96 |
| `r crit$n[5]` | `r crit$df[5]` | `r f(crit$t[5])` | 1.96 |

With 6 students, the t-test demands a test value above `r f(crit$t[1])`, a much higher bar than 1.96. With our 600 students, the two cutoffs are practically the same (`r f(crit$t[5], 3)` vs 1.960), because an SD estimated from 600 people is very close to the truth. So the t-test is never *wrong* for averages: with small samples it protects you, and with big samples it costs you nothing.
:::

::: {.qnote}
**Remember: which test, when?**

- **The average of one group, compared with a number** (sleep vs 9 hours): **one-sample t-test.** We estimate the SD from our sample.
- **The same students measured twice** (knowledge before vs after): **paired t-test.** We estimate the SD of the changes from our sample.
- **Two separate groups** (CRMHL vs control): **independent (Welch) t-test**, in Chapter 12. We estimate each group's SD from our sample.
- **A percentage** (the share who sought help): **z-test for a proportion**, later in this chapter. A percentage's spread comes straight from the percentage itself, so nothing extra is estimated, and z is the right tool.
- **An average when the population SD is truly known** (rare, such as a test designed to have SD = 15 in the population): a z-test. In real research you'll almost never be in this situation, which is why R's `t.test()` is the everyday tool and base R doesn't even include a z-test function for averages.
:::

::: {.qstep}
**In our data.** Our students' sleep has a sample SD of *s* = `r f(s_sleep)` hours. That number is our best guess at σ, the spread for all students. Because it's a guess, every average we test in this chapter gets a t-test, and R's output will always say `t =` and `df =`.
:::

::: {.qnext}
Next: the simplest t-test, one group vs a fixed number.
:::
::::

<details class="check"><summary>Why do we usually use a t-test instead of a z-test to test an average?</summary><div>Because we only have a sample, so the population's standard deviation (σ) is unknown. We estimate it with the sample's SD (s), and the t distribution adds a little extra caution for that guess. With large samples, t and z give almost the same answer.</div></details>

