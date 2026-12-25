## Page: Mixed ANOVA

:::: {.qpage}
::: {.qstep}
**Fitting the mixed ANOVA.** `aov_ez()` takes the person column (`id`), the outcome (`dv`), the **between** factors and the **within** factor:

```{r n18_fit, message=FALSE}
mx <- aov_ez(id = "id", dv = "stigma", data = l18, between = c("condition", "fg"), within = "time")
mx
```

```{r n18_store, include=FALSE}
mt <- mx$anova_table
pr18 <- function(e) if (mt[e, "Pr(>F)"] < .001) "< .001" else paste("=", nz(mt[e, "Pr(>F)"], 3))
```

- **How it's built:** between effects (condition, background and their interaction) are tested against how much **students** differ from each other. Time and every interaction with time are tested against **inconsistent change within students**, with Greenhouse–Geisser-corrected df (ε shrinks the df from 2 and `r 2 * (nrow(w18) - 4)` to `r f(mt["time", "num Df"], 2)` and `r f(mt["time", "den Df"], 1)`).
:::

::: {.qstep}
**Reading the output:** each row is one effect. `num Df` and `den Df` are the two degrees of freedom, `F` the F-test value, `ges` the effect size (generalized eta squared) and `Pr(>F)` the p-value. A colon (`:`) marks an interaction: `condition:time` is condition × time.

Reading from the **top down**:

- **Condition × background × time:** F = `r f(mt["condition:fg:time", "F"])`, p-value `r pr18("condition:fg:time")`. **What this means:** the program's pattern over time was the same for both backgrounds.
- **Condition × time:** F = `r f(mt["condition:time", "F"])`, p-value `r pr18("condition:time")`. **What this means:** the key result. The two conditions **changed differently** over time.
- **Background × time:** p-value `r pr18("fg:time")`, and **condition × background:** p-value `r pr18("condition:fg")`. Neither is significant.
- **Main effects:** condition (p-value `r pr18("condition")`) and time (p-value `r pr18("time")`) are significant, but the interaction tells the fuller story; background (p-value `r pr18("fg")`) isn't.
:::
::::

<details class="check"><summary>The condition main effect and the condition × time interaction are both significant. Which do you interpret first?</summary><div>The interaction: it says the condition difference changes over time, so the main effect (averaged over time) doesn't tell the whole story.</div></details>

