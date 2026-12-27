## Page: A worked example by hand: a 2 × 2 ANOVA

```{r h15, include=FALSE}
s15 <- survey[!is.na(survey$help_intent), ]; s15$background <- ifelse(s15$first_gen, "first-gen", "continuing-gen")
set.seed(1)
x15 <- do.call(rbind, lapply(split(s15, list(s15$condition, s15$background)), function(g) g[sample(nrow(g), 5), c("condition", "background", "help_intent")]))
g15 <- mean(x15$help_intent)
mA <- tapply(x15$help_intent, x15$condition, mean); mB <- tapply(x15$help_intent, x15$background, mean)
cm <- tapply(x15$help_intent, list(x15$condition, x15$background), mean)
SSt <- sum((x15$help_intent - g15)^2); SSA <- 10 * sum((mA - g15)^2); SSB <- 10 * sum((mB - g15)^2)
SScells <- 5 * sum((cm - g15)^2); SSAB <- SScells - SSA - SSB; SSW <- SSt - SScells; MSW <- SSW / 16
```

:::: {.qpage}
::: {.qstep}
::: {.qstudy}
**Condition × background, 5 students per cell**

Willingness to seek help (1 to 7) for 20 randomly chosen students: 5 in each combination of condition (A) and background (B).

```{r h15d}
s15 <- survey |>
  filter(!is.na(help_intent)) |>
  mutate(background = if_else(first_gen, "first-gen", "continuing-gen"))
set.seed(1)
x15 <- s15 |>
  group_by(background, condition) |>
  slice_sample(n = 5) |>                    # 5 random students per cell
  ungroup() |>
  select(condition, background, help_intent)
x15 |> group_by(condition, background) |> summarise(mean = mean(help_intent), .groups = "drop")   # cell means
```
:::

Grand mean = `r f(g15, 3)`. Condition means: control `r f(mA[1])`, CRMHL `r f(mA[2])`. Background means: continuing-gen `r f(mB[1])`, first-gen `r f(mB[2])`.
:::

::: {.qstep}
**The sums of squares:**

- **Total:** Σ(X − grand mean)² = **`r f(SSt, 2)`**
- **Condition (A):** 10 scores per level × Σ(level mean − grand mean)² = **`r f(SSA, 2)`**
- **Background (B):** **`r f(SSB, 2)`**
- **Cells:** 5 scores per cell × Σ(cell mean − grand mean)² = `r f(SScells, 2)`
- **Interaction (A × B):** SS~cells~ − SS~A~ − SS~B~ = **`r f(SSAB, 2)`**
- **Within cells (residual):** SS~Total~ − SS~cells~ = **`r f(SSW, 2)`**, with df = 20 − 4 = 16

Each effect has df = 1, so its F = SS ÷ (SS~W~ ÷ 16) = SS ÷ `r f(MSW, 3)`:

| Source | SS | df | F |
|---|---|---|---|
| Condition | `r f(SSA, 2)` | 1 | `r f(SSA / MSW, 2)` |
| Background | `r f(SSB, 2)` | 1 | `r f(SSB / MSW, 2)` |
| Condition × background | `r f(SSAB, 2)` | 1 | `r f(SSAB / MSW, 2)` |
| Within cells | `r f(SSW, 2)` | 16 | |

The cut-off for df = 1 and 16 is `qf(0.95, 1, 16)` = `r f(qf(.95, 1, 16))`.

```{r h15r}
summary(aov(help_intent ~ condition * background, data = x15))    # matches the hand calculation
```
:::

::: {.qnote}
**Analogy:** sorting laundry by colour and by fabric. Each sort explains some of the differences in the pile; the interaction asks whether colour matters differently for cotton than for wool.
:::
::::
