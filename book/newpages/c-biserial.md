## Page: Biserial and point-biserial correlations

:::: {.qpage}
::: {.qstep}
What if one variable has only **two** categories?

- A **true** two-category variable, like condition (CRMHL or control), uses the **point-biserial** correlation, *r*~pb~.
- A two-category variable made by **cutting** a continuous scale, like "willing" (5 or more) vs "not willing," uses the **biserial** correlation, *r*~b~.
:::

::: {.qstep}
**Point-biserial:** code the groups 0 and 1, then run an ordinary Pearson correlation. In the code, `cd$condition == "CRMHL"` gives TRUE for CRMHL students and FALSE for others, and `as.numeric()` turns TRUE/FALSE into 1/0.

```{r n05_pb}
cor.test(as.numeric(cd$condition == "CRMHL"), cd$help_intent)
```

- **What this means:** *r*~pb~ = `r f(cor(as.numeric(cd$condition == "CRMHL"), cd$help_intent))`: being in a CRMHL school goes with higher willingness.
- **A useful fact:** this test gives exactly the same p-value as the Student's t-test comparing the two groups (Chapter 12). They're the same analysis, written two ways.
:::

::: {.qstep}
**Biserial:** a **continuous** scale is one with many possible values in between, like willingness from 1 to 7. When you've split a continuous scale into two, the point-biserial **underestimates** the real relationship, because cutting throws information away. The biserial correlation corrects for that:

```{r n05_bis}
willing <- cd$help_intent >= 5
cor(cd$stigma_post, as.numeric(willing))   # point-biserial: too small
psych::biserial(cd$stigma_post, willing)   # biserial: corrected
```

**Reading the code:** `cd$help_intent >= 5` labels each student TRUE (willingness 5 or more) or FALSE. The second line correlates stigma with that yes/no split the ordinary way; the third uses the **psych** package's `biserial()` to correct it.

- **Think of it like…** describing the weather as only "hot" or "cold" instead of giving the temperature: you lose detail, so relationships look weaker than they are.
- **What this means:** `r f(cor(cd$stigma_post, as.numeric(cd$help_intent >= 5)))` becomes `r f(psych::biserial(cd$stigma_post, cd$help_intent >= 5)[1, 1])`, close to the full-scale correlation of `r f(cor(cd$stigma_post, cd$help_intent))`.
- **Watch out:** better still, don't cut continuous scales in the first place; you lose information and power.
:::
::::

<details class="check"><summary>You correlate stigma with gender (girl or boy). Biserial or point-biserial?</summary><div>Point-biserial, because the two categories aren't a cut of an underlying scale.</div></details>

