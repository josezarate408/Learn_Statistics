## Page: When to use MANOVA, and how it differs from ANOVA

:::: {.qpage}
```{r n21_data, include=FALSE}
md <- na.omit(survey[, c("condition", "first_gen", "stigma_post", "mhl_post", "help_intent")])
md$grp <- factor(paste(md$condition, ifelse(md$first_gen, "first-gen", "continuing-gen"), sep = ", "),
                 levels = c("control, continuing-gen", "control, first-gen", "CRMHL, continuing-gen", "CRMHL, first-gen"))
Y <- as.matrix(md[, c("stigma_post", "mhl_post", "help_intent")])
```

::: {.qstep}
**Where we're going.** Every test so far had **one** outcome. But the program might change several things at once: stigma, mental health knowledge and willingness to seek help. **MANOVA** (multivariate analysis of variance; "multivariate" = several outcome variables) compares groups on all of them **together**.

**Think of it like…** judging a decathlete. You could compare athletes event by event, but some athletes are good all-rounders: no single event stands out, yet together they add up. MANOVA looks at the whole set at once.

**When to use MANOVA:** when you have **several outcomes** that are conceptually related, and a theory about how groups differ on them.

- **Why not separate ANOVAs?** Three ANOVAs at .05 give a much higher chance of at least one false alarm, and they ignore how the outcomes go together. MANOVA can detect a difference that lies in the **combination** of outcomes even when no single outcome shows it clearly.
:::

::: {.qstep}
**Similarities to ANOVA:** groups are compared; between-group spread is compared with within-group spread. **Differences:** the "spread" is now a set of **matrices**, because it includes how the outcomes **co-vary**:

**Reading the code:** `Y` holds the three outcomes as columns; `cor(Y)` shows how they correlate with each other.

```{r n21_cor}
round(cor(Y), 2)
```

- **What this means:** stigma, knowledge and willingness are moderately related (for example, stigma and willingness at `r f(cor(Y)[1, 3])`). MANOVA uses those relationships.
:::

::: {.qstep}
**Words of warning:**

- Choose outcomes from **theory**; don't throw in everything you measured.
- Outcomes that are very highly correlated (above about .9) add nothing new; outcomes that are unrelated are better analyzed separately.
- A significant MANOVA says the groups differ somehow; you still need follow-ups to say **how**.
:::
::::

<details class="check"><summary>Why run one MANOVA instead of three separate ANOVAs on three related outcomes?</summary><div>It controls the overall false-alarm rate and uses the relationships between outcomes, so it can detect differences in their combination.</div></details>

