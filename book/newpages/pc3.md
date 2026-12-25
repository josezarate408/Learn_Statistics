## Page: When controlling changes nothing

:::: {.qpage}
::: {.qstep}
**A contrasting case.** Controlling for a third variable doesn't always change things. Now mental health **knowledge** and willingness: *r* = `r f(cor(pd$mhl_post, pd$help_intent))`. Does that link also travel through stigma?

```{r n07_know}
k_left <- resid(lm(mhl_post ~ stigma_post, data = pd))
cor(pd$mhl_post, pd$help_intent)   # plain
cor(k_left, hw_left)               # partial, controlling for stigma
```

- **What this means:** the correlation barely moves (`r f(cor(pd$mhl_post, pd$help_intent))` → `r f(cor(resid(lm(mhl_post ~ stigma_post, data = pd)), hw_left))`).
- **Why:** knowledge and stigma are almost unrelated (r = `r f(cor(pd$mhl_post, pd$stigma_post))`), so there's no shared area B to remove. Knowledge goes with willingness in its own right.
:::

::: {.qnote}
**The rule:** controlling for Z only changes the correlation when Z is related to **both** X and Y. The stronger those two links, the bigger the change.
:::

::: {.qstep}
**Controlling for more than one variable.** List them all as `y =` in `partial.r()` (a "second-order" partial controls for two variables):

```{r n07_two}
psych::partial.r(pd, x = c("family_support", "help_intent"), y = c("stigma_post", "mhl_post"))
```

- **Watch out:** each control costs one degree of freedom (a little less information for the test), and controlling for a variable that's actually caused by X (a mediator) or by both X and Y (a collider) can mislead you (Chapter 24).
:::
::::

<details class="check"><summary>Z is strongly related to X but unrelated to Y. Will controlling for Z change the correlation between X and Y much?</summary><div>Not much in the partial correlation; it changes most when Z relates to both X and Y.</div></details>

