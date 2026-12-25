### What the numbers mean in plain words

```{r units-14, include=FALSE}
lab7 <- function(x) c("very unlikely", "unlikely", "somewhat unlikely", "not sure", "somewhat likely", "likely", "very likely")[round(x)]
lab5 <- function(x) c("strongly disagree", "disagree", "neutral", "agree", "strongly agree")[round(x)]
```

Not sure what "1 point" is on a scale? Chapter 2's section *What does "1 point" mean?* translates every scale in this study into answer steps, hours or questions.


```{r plain14, include=FALSE}
bs <- ct14["stigma_post", 1]; bc <- ct14["conditionCRMHL", 1]; bf14 <- ct14["family_support", 1]; b0 <- ct14[1, 1]
ex_lo <- b0 + bs * 2 + bf14 * 3.5; ex_hi <- b0 + bs * 3 + bf14 * 3.5
```

::: {.box .analogy}
A slope is a **price tag**. If apples cost \$0.72 each, one more apple adds \$0.72 to the bill and one fewer takes \$0.72 off. In regression, the "item" is one unit of the predictor and the "price" is the change in the outcome. A **negative** price works like a coupon: each extra unit takes points **off**.

**Remember:** slope = change in the outcome for each 1-unit step up in the predictor. The sign says up or down; the number says how much.
:::

Every regression coefficient can be read with one template:

> For every **1-unit increase** in *predictor*, *outcome* is expected to **[go up / go down]** by **|b|** *outcome units*, holding the other predictors constant.

Use the sign of *b* to pick "go up" (positive) or "go down" (negative), and drop the minus sign when you say the amount. Here's that template applied to every number in the model:

::: {.box .meaning}
Here's each number from the model, decoded:

| Number from R | Plain-English meaning |
|---|---|
| `stigma_post` *b* = `r f(bs)` | Each **1-point increase** in stigma (on the 1–5 scale) goes with willingness about `r f(abs(bs))` points **lower** (on the 1–7 scale), comparing students with the same family support and condition. |
| Flip it: a 1-point **decrease** | Each 1-point **decrease** in stigma goes with willingness about `r f(abs(bs))` points **higher**. Same number, opposite direction. |
| Scale it: 2 points | A 2-point difference in stigma goes with about 2 × `r f(abs(bs))` = `r f(2 * abs(bs))` points lower willingness. Slopes multiply. |
| `conditionCRMHL` *b* = `r f(bc)` | A **yes/no** predictor has no "1-point increase"; it compares two groups. CRMHL students scored about `r f(bc)` points **higher** than control students who had the **same** stigma and family support. Control is the comparison group because it's the first factor level. |
| `family_support` *b* = `r f(bf14)`, *p* `r pv(ct14["family_support", 4])` | Each 1-point increase in family support goes with willingness `r f(bf14)` points higher, but the CI includes 0, so we can't rule out **no** link once stigma and condition are accounted for. |
| `(Intercept)` = `r f(b0)` | The predicted willingness when **every** predictor is 0: stigma 0, family support 0, control school. Stigma and family support can't be 0 on a 1–5 scale, so this number is just the line's starting point and isn't interpreted. |
| β = `r f(b14[2])` for stigma | In SD units: students 1 SD higher in stigma were about `r f(abs(b14[2]))` SD lower in willingness. Use β to compare predictors measured on different scales. |
| *R*² = `r nz(s14$r.squared)` | The three predictors together explain about `r round(100 * s14$r.squared)`% of the differences in willingness between students. The other `r 100 - round(100 * s14$r.squared)`% comes from things not in the model. |
| 95% CI for stigma [`r f(ci14[2, 1])`, `r f(ci14[2, 2])`] | The true slope is plausibly anywhere from `r f(abs(ci14[2, 2]))` to `r f(abs(ci14[2, 1]))` points lower per point of stigma. Both ends are negative, so the direction is clear. |
| What "1 point of stigma" means | One answer step on **all four** stigma statements (e.g., "neutral" → "agree" on every one). That's bigger than a typical difference between students (*SD* = `r f(sd(d$stigma_post))`). |
| What 0.72 points of willingness means | About three-quarters of one answer step on the 1–7 question (e.g., from "somewhat likely" most of the way to "likely"). |
| A realistic difference | Two students 1 *SD* apart in stigma (`r f(sd(d$stigma_post))` points) differ in predicted willingness by `r f(abs(bs))` × `r f(sd(d$stigma_post))` = `r f(abs(bs) * sd(d$stigma_post))` points: about half an answer step. |
| What 0.29 points (CRMHL) means | About a third of one answer step on the willingness question. |
:::

**Check it with a prediction.** Take two control students who both have family support of 3.5. One has stigma 2, the other stigma 3. The model predicts `r f(ex_lo)` and `r f(ex_hi)`: a difference of exactly `r f(ex_lo - ex_hi)` points, the size of the stigma slope. That's what "per 1-point increase" means.

::: {.box .mistake}
Two common misreadings:

- **"Stigma causes a 0.72-point drop."** This is observational: stigma wasn't randomly assigned. Say "is associated with" or "predicts," not "causes." (The condition coefficient comes from a randomized comparison, so for it causal language is fairer.)
- **Reading a negative slope as "decreases stigma."** The slope belongs to the **outcome**. *b* = `r f(bs)` means **more** stigma goes with **less** willingness; it says nothing about what lowers stigma.
:::
