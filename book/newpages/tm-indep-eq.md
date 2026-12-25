## Page: The independent t-test equation explained

:::: {.qpage}
::: {.qstep}
The top of the equation is the **signal**: the difference between the two means. The bottom is the **noise**: the standard error of that difference, built from each group's spread and size.

- **Bigger difference** → bigger t.
- **More spread** within groups → bigger noise → smaller t.
- **More people** → smaller noise → bigger t.
- **Think of it like…** hearing a friend across a room. The difference is their voice (signal); the chatter around you is the noise. A louder voice or a quieter room makes them easier to hear.
:::

::: {.qstep}
**Two versions of the noise:**

- **Student's t-test** ("Student" was the pen name of William Gosset, who invented it while testing beer at the Guinness brewery) pools the two groups' variances into one, so it **assumes equal spreads**. df = n~1~ + n~2~ − 2.
- **Welch's t-test** keeps each group's variance separate (the formula below) and adjusts the df. It's accurate whether or not the spreads are equal, which is why it's R's default.

```{r n12_two}
t.test(help_intent ~ condition, data = survey)                    # Welch (default)
t.test(help_intent ~ condition, data = survey, var.equal = TRUE)  # Student
```

**Reading the code:** `help_intent ~ condition` compares willingness between the conditions. `var.equal = TRUE` switches to Student's version. Everything after `#` is a comment.

- **What this means:** here the two versions agree (t = `r f(t.test(help_intent ~ condition, data = survey)$statistic)` vs `r f(t.test(help_intent ~ condition, data = survey, var.equal = TRUE)$statistic)`), because the spreads are similar. When they're not, Welch is the one to trust.
:::

::: {.qformula}
$$t_{\text{Welch}} = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}}$$

$$t_{\text{Student}} = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{s_p^2\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}$$

| Symbol | Means | Here |
|---|---|---|
| $\bar{x}_1, \bar{x}_2$ | the two group means | `r f(mi["control"])` and `r f(mi["CRMHL"])` |
| $s_1^2, s_2^2$ | each group's variance | |
| $n_1, n_2$ | each group's size | |
| $s_p^2$ | the pooled variance: both groups' variances averaged, weighted by size | |

**Reading the Welch formula in words:** the difference between the means, divided by the square root of (group 1's variance ÷ its size + group 2's variance ÷ its size).
:::
::::

<details class="check"><summary>Why can Welch's t-test be used even when the groups' spreads are equal?</summary><div>Because it gives almost the same answer as Student's t-test then, and stays accurate when the spreads differ.</div></details>

