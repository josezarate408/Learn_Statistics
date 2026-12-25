## Page: Between groups or repeated measures?

:::: {.qpage}
::: {.qstep}
What happens if you analyze before–after data with the **wrong** test, the independent t-test?

```{r n12_wrong}
c(paired = unname(t.test(both$mhl_post, both$mhl_pre, paired = TRUE)$statistic),
  independent = unname(t.test(both$mhl_post, both$mhl_pre)$statistic))
```

**Reading the code:** it runs both tests on the same data and keeps only each test's t value (`$statistic`); `unname()` just tidies the labels. The `c()` puts the two numbers side by side.

- **What this means:** the same data give t = `r f(tp$statistic, 1)` with the right test but only `r f(t.test(both$mhl_post, both$mhl_pre)$statistic, 1)` with the wrong one. Ignoring the pairing throws away the fact that each student is their own comparison.
- **The rule:** let the **design** choose the test, never the result.
:::

::: {.qstep}
**Choosing a design:**

- **Repeated measures** need fewer people and are more sensitive, because differences between people drop out. **The catch:** practice, tiredness or the order of conditions can affect the second measurement.
- **Independent groups** avoid order effects and suit things you can't undo (like a program), but need more people.
- **Why it helps:** knowing the trade-off lets you plan the strongest study for your question.
:::
::::

<details class="check"><summary>A study measures students' stress before and after exam week. Which t-test fits?</summary><div>The dependent (paired) t-test, because the same students are measured twice.</div></details>

