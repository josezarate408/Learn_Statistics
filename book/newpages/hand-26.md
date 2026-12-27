## Page: Worked examples by hand: a tiny bootstrap and a complete permutation test

```{r h26, include=FALSE}
x5 <- survey |> slice(1:5) |> pull(sleep_hrs)
set.seed(26); bs <- replicate(3, sample(x5, replace = TRUE))
ga <- na.omit(survey$help_intent[survey$condition == "CRMHL"])[8:10]; gb <- na.omit(survey$help_intent[survey$condition == "control"])[8:10]
allv <- c(ga, gb); obs <- mean(ga) - mean(gb)
cmb <- combn(6, 3); diffs <- apply(cmb, 2, function(i) mean(allv[i]) - mean(allv[-i]))
```

:::: {.qpage}
::: {.qstep}
**A bootstrap by hand.** Five students slept `r paste(x5, collapse = ", ")` hours (mean `r f(mean(x5), 2)`). A **bootstrap sample** draws 5 values **with replacement** from these same 5, so some values repeat and some are left out. Three bootstrap samples:

| Sample | Values | Mean |
|---|---|---|
`r paste0("| ", 1:3, " | ", apply(bs, 2, paste, collapse = ", "), " | ", f(colMeans(bs), 2), " |", collapse = "\n")`

Each bootstrap mean is a little different. Repeat this thousands of times, and the spread of the bootstrap means estimates the **standard error**; the middle 95% of them gives a **95% confidence interval**, with no formula needed:

```{r h26b}
x5 <- survey |> slice(1:5) |> pull(sleep_hrs)
set.seed(1)
boot_means <- replicate(5000, mean(sample(x5, replace = TRUE)))
c(se = sd(boot_means), quantile(boot_means, c(.025, .975)))
```

(With only 5 students, the interval is wide and rough; the bootstrap works best with bigger samples.)
:::

::: {.qstep}
**A complete permutation test by hand.** Three CRMHL students scored `r paste(ga, collapse = ", ")` on willingness and three control students scored `r paste(gb, collapse = ", ")`. The observed difference in means is `r f(obs, 2)`.

If condition made no difference, the group labels are arbitrary: any 3 of the 6 scores could have been "CRMHL." There are only `choose(6, 3)` = **20** ways to split 6 scores into two groups of 3, so we can list every one and compute each difference:

```{r h26p}
ga <- survey |> filter(condition == "CRMHL", !is.na(help_intent)) |> slice(8:10) |> pull(help_intent)    # 3 CRMHL students
gb <- survey |> filter(condition == "control", !is.na(help_intent)) |> slice(8:10) |> pull(help_intent)  # 3 control students
allv <- c(ga, gb); obs <- mean(ga) - mean(gb)
splits <- combn(6, 3)                                            # all 20 ways to pick the "CRMHL" three
diffs <- apply(splits, 2, function(i) mean(allv[i]) - mean(allv[-i]))
sort(round(diffs, 2))
mean(abs(diffs) >= abs(obs) - 1e-9)                              # two-sided p-value
```

`r sum(abs(diffs) >= abs(obs) - 1e-9)` of the 20 splits give a difference at least as big (in either direction) as the one we saw, so p = `r sum(abs(diffs) >= abs(obs) - 1e-9)` ÷ 20 = `r f(mean(abs(diffs) >= abs(obs) - 1e-9), 2)`. With bigger groups there are too many splits to list, so we shuffle randomly a few thousand times instead.
:::

::: {.qnote}
**Analogy:** a permutation test is like reshuffling name tags at a party. If the tags don't matter, the "real" arrangement should look like just another random shuffle.
:::
::::
