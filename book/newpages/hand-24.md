## Page: A worked example by hand: checking for confounding

```{r h24, include=FALSE}
d <- survey[!is.na(survey$sought_help), ]
crude <- tapply(d$sought_help, d$first_gen, mean)
strat <- tapply(d$sought_help, list(d$condition, d$first_gen), mean)
nn <- table(d$condition, d$first_gen)
p3 <- function(x) sub("^(-?)0\\.", "\\1.", formatC(x, format = "f", digits = 3))
```

:::: {.qpage}
::: {.qstep}
A confounder is a third variable related to both the "cause" and the "outcome." One simple check: compare the groups **within** each level of the possible confounder.

**Crude comparison.** Did first-generation students seek help less often?

- Continuing-gen: `r p3(crude["FALSE"])` sought help
- First-gen: `r p3(crude["TRUE"])`
- Crude difference: `r f(crude["TRUE"] - crude["FALSE"], 3)`

**Stratified comparison.** Is condition a confounder? Split by condition:

| | Continuing-gen | First-gen | Difference |
|---|---|---|---|
| Control | `r p3(strat["control", "FALSE"])` (n = `r nn["control", "FALSE"]`) | `r p3(strat["control", "TRUE"])` (n = `r nn["control", "TRUE"]`) | `r f(strat["control", "TRUE"] - strat["control", "FALSE"], 3)` |
| CRMHL | `r p3(strat["CRMHL", "FALSE"])` (n = `r nn["CRMHL", "FALSE"]`) | `r p3(strat["CRMHL", "TRUE"])` (n = `r nn["CRMHL", "TRUE"]`) | `r f(strat["CRMHL", "TRUE"] - strat["CRMHL", "FALSE"], 3)` |

If the within-condition differences are about the same as the crude difference, condition isn't confounding this comparison. If they shrink, vanish or flip, the crude difference was (partly) due to condition: first-gen students would be unevenly spread across conditions. Here the first-gen students are `r ifelse(abs(prop.table(nn, 2)["CRMHL", "TRUE"] - prop.table(nn, 2)["CRMHL", "FALSE"]) < .05, "spread about evenly", "not spread evenly")` across conditions (`r round(100 * prop.table(nn, 2)["CRMHL", "TRUE"])`% of first-gen and `r round(100 * prop.table(nn, 2)["CRMHL", "FALSE"])`% of continuing-gen students are in CRMHL), so condition `r ifelse(abs(prop.table(nn, 2)["CRMHL", "TRUE"] - prop.table(nn, 2)["CRMHL", "FALSE"]) < .05, "can't do much confounding", "may confound the comparison")`.

```{r h24r}
d <- survey[!is.na(survey$sought_help), ]
round(tapply(d$sought_help, list(d$condition, d$first_gen), mean), 3)   # rows: condition; columns: first_gen
```
:::

::: {.qnote}
**Analogy:** ice-cream sales and sunburns rise together, but only because of a confounder: sunny weather. Comparing on sunny days only (stratifying) makes the fake link disappear.
:::
::::
