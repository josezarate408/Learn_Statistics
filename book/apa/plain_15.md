### What the numbers mean in plain words

```{r units-15, include=FALSE}
lab7 <- function(x) c("very unlikely", "unlikely", "somewhat unlikely", "not sure", "somewhat likely", "likely", "very likely")[round(x)]
lab5 <- function(x) c("strongly disagree", "disagree", "neutral", "agree", "strongly agree")[round(x)]
```

Not sure what "1 point" is on a scale? Chapter 2's section *What does "1 point" mean?* translates every scale in this study into answer steps, hours or questions.


```{r plain15, include=FALSE}
cm15 <- with(survey, tapply(help_intent, list(condition, fg), mean, na.rm = TRUE))
gap_c <- cm15["CRMHL", "continuing-gen"] - cm15["control", "continuing-gen"]
gap_f <- cm15["CRMHL", "first-gen"] - cm15["control", "first-gen"]
tm <- with(long, tapply(stigma, list(condition, time), mean))
```

::: {.box .analogy}
An interaction is a **difference between differences**. Imagine a fertilizer that adds 5 inches to plants in the sun and 1 inch in the shade. The interaction is 5 − 1 = 4 inches: how much the fertilizer's effect **changes** from one setting to the other.

**Remember:** to read an interaction, find the effect in each group, then compare the effects.
:::

::: {.box .meaning}
Here's each part of the two-way and mixed designs, decoded:

| Number | Plain-English meaning |
|---|---|
| Program effect, continuing-generation | CRMHL − control = `r f(cm15["CRMHL", "continuing-gen"])` − `r f(cm15["control", "continuing-gen"])` = `r f(gap_c)` points higher willingness. |
| Program effect, first-generation | `r f(cm15["CRMHL", "first-gen"])` − `r f(cm15["control", "first-gen"])` = `r f(gap_f)` points higher willingness. |
| Interaction = difference of those effects | `r f(gap_c)` − `r f(gap_f)` = `r f(gap_c - gap_f)` points. The program helped both groups by a similar amount, which is why the interaction wasn't significant (*p* `r pv(tb15[["Pr(>F)"]][3])`). |
| Main effect of condition | Averaging over family background, CRMHL students were more willing to seek help. Safe to say **because** the interaction was small. |
| η²~p~ = `r nz(pe15[1], 3)` for condition | Condition explains about `r round(100 * pe15[1])`% of the variation left over after family background is accounted for. |
| Mixed ANOVA interaction | Stigma in control schools: `r f(tm["control", 1])` → `r f(tm["control", 2])` → `r f(tm["control", 3])`. In CRMHL schools: `r f(tm["CRMHL", 1])` → `r f(tm["CRMHL", 2])` → `r f(tm["CRMHL", 3])`. The significant condition × time interaction means these two paths differ: CRMHL dropped, control barely moved. |
| What these points mean | Willingness gaps of `r f(gap_c)` and `r f(gap_f)` points are about half to two-thirds of one answer step on the 1–7 question. In the mixed ANOVA, CRMHL students' stigma moved from about `r f(tm["CRMHL", 1])` (between "disagree" and "neutral," nearer neutral) to `r f(tm["CRMHL", 2])`: about `r f(4 * (tm["CRMHL", 1] - tm["CRMHL", 2]), 1)` answer steps across the four statements. |
:::

::: {.box .mistake}
When an interaction **is** significant, don't report a main effect on its own as "the program works." The honest summary is "it depends": give the effect separately for each group (the simple effects).
:::
