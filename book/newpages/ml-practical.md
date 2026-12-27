## Page: Practical issues: assumptions, sample size and centring

:::: {.qpage}
::: {.qstep}
**Assumptions.** The same as regression (linearity, normal residuals, equal spread) at **each level**, plus random effects that are roughly normal, and independence **between** the highest-level groups. How to check them: [Chapter 10, Exploring assumptions](10-assumptions.html), and the checklist there.
:::

::: {.qstep}
**Sample size and power.** What matters most is the number of **groups** (schools), not just people:

- fixed effects can be estimated with fairly few groups, but school-level variances and their standard errors need many (about 50 groups for good accuracy);
- with few groups (like our 20), use REML and the **Kenward–Roger** correction for p-values;
- power for a school-level effect (like the program) depends mostly on the number of schools.
:::

::: {.qstep}
**Centring variables.** Shifting a predictor so that 0 means something. Why bother? The intercept is the prediction when every predictor is 0, but nobody has a starting stigma of 0 (the scale runs from 1 to 5), so the intercept describes an impossible student. Centring fixes that:

- **Grand-mean centring:** subtract the overall mean. The intercept becomes "the predicted outcome for an average student." Doesn't change the slopes.
- **Group-mean centring:** subtract each **school's** mean. Separates the **within-school** effect (a student higher than their schoolmates) from the **between-school** effect (add the school means as a separate predictor).

```{r n27_center}
mld <- survey |>
  select(stigma_post, stigma_pre, condition, school_id) |>
  drop_na() |>
  mutate(pre_gm = stigma_pre - mean(stigma_pre)) |>        # grand-mean centred
  group_by(school_id) |>
  mutate(pre_school = mean(stigma_pre),                      # each school's mean
         pre_cwc = stigma_pre - pre_school) |>               # group-mean centred
  ungroup()
mld |> summarise(mean_pre_gm = mean(pre_gm), mean_pre_cwc = mean(pre_cwc)) |> round(3)
```

**Reading the code:** `mld` keeps students with all four columns. `pre_gm` subtracts the overall mean; `ave()` computes each school's mean (`pre_school`); `pre_cwc` subtracts that school mean ("centred within cluster"). The last line checks that both centred versions average 0.

- **What this means:** both centred versions average 0, so the intercept describes a typical student.
:::
::::

<details class="check"><summary>What does group-mean centring separate?</summary><div>The within-group effect (relative to your group) from the between-group effect (differences between group averages).</div></details>

