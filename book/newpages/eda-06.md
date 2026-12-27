## Page: Step 4 · Look at pairs of variables

:::: {.qpage}
::: {.qstep}
**Numerical with numerical: a correlation matrix and scatterplots.** A correlation matrix shows every pair at once, a quick way to spot strong relationships (and redundant variables):

```{r eda_cor}
num <- survey |> select(family_support, stigma_post, mhl_post, help_intent, sleep_hrs)
round(cor(num, use = "pairwise.complete.obs"), 2)     # each pair uses the students who have both
```

The strongest links with willingness are stigma (r = `r f(cor(survey$stigma_post, survey$help_intent, use = "pair"))`) and knowledge (r = `r f(cor(survey$mhl_post, survey$help_intent, use = "pair"))`); sleep is unrelated to everything. But a correlation only measures **straight-line** relationships, so always look at the scatterplots too:

```{r eda_pairs, fig.height=4.8, message=FALSE, fig.cap="A scatterplot matrix. Each panel plots two variables; the diagonal shows each variable's distribution."}
GGally::ggpairs(survey |> select(stigma_post, mhl_post, help_intent) |> drop_na(),
                lower = list(continuous = GGally::wrap("points", alpha = 0.25, position = position_jitter(0.05, 0.15))))
```

Look for curves, clusters and stray points that a single r would hide.


::: {.qlook}
**What to look for: correlations and scatterplots**

**In the correlation matrix:**

- **Sign:** positive = the two rise together; negative = one rises as the other falls.
- **Size:** as a rough guide, about .1 is small, .3 medium and .5 or more large.
- **Very high correlations** (above about .9) between two predictors mean they measure nearly the same thing; using both in one model causes problems (Chapter 6).
- The diagonal is always 1 (each variable with itself); the top and bottom halves are mirror images, so read just one.

**In each scatterplot**, describe four things:

1. **Direction:** does the cloud slope up or down?
2. **Form:** a straight line, a curve, or no pattern? (A curve means r understates the relationship.)
3. **Strength:** a tight band (strong) or a loose cloud (weak)?
4. **Unusual points:** stray points far from the cloud, or separate clusters that suggest subgroups.

Rating scales like `help_intent` make points stack in rows; the small random "jitter" spreads them out so you can see how many students sit at each value.
:::

:::

::: {.qstep}
**Categorical with numerical: summaries and boxplots by group.**

```{r eda_grp, fig.height=3, fig.cap="Willingness to seek help by condition."}
survey |>
  filter(!is.na(help_intent)) |>
  group_by(condition) |>
  summarise(n = n(), mean = mean(help_intent), sd = sd(help_intent), median = median(help_intent))
survey |>
  filter(!is.na(help_intent)) |>
  ggplot(aes(condition, help_intent)) +
  geom_boxplot(fill = c(orange, blue), alpha = .4, outlier.shape = NA) + geom_jitter(width = .15, height = .15, alpha = .25) + labs(x = NULL, y = "Willingness (1-7)")
```


::: {.qlook}
**What to look for: boxplots by group**

Each box summarizes one group (see the boxplot guide on the page before):

- **Compare the middle lines (medians):** which group is higher, and by how much compared with the height of the boxes?
- **Compare the boxes:** a lot of overlap means the groups are similar for most students, even if the medians differ.
- **Compare the heights of the boxes (spread):** very different spreads matter for tests that assume equal variances.
- **Look at the dots beyond the whiskers:** possible outliers in each group.

Here the CRMHL box sits a little higher, but the boxes overlap a lot: a modest difference, worth testing.
:::

**Categorical with categorical: a cross-table with row percentages.**

```{r eda_xt}
survey |>
  filter(!is.na(sought_help)) |>
  count(condition, sought_help) |>
  group_by(condition) |>
  mutate(percent = round(100 * n / sum(n), 1))        # % within each condition
```


::: {.qlook}
**What to look for: cross-tables**

- **Compare percentages, not counts.** Groups of different sizes make raw counts misleading. Use percentages **within** each group (here, within each condition).
- **Read across the groups:** `r round(100 * mean(survey$sought_help[survey$condition == "CRMHL"], na.rm = TRUE))`% of CRMHL students sought help vs `r round(100 * mean(survey$sought_help[survey$condition == "control"], na.rm = TRUE))`% of control students. A gap like that is a question to test.
- **Watch for tiny cells:** a category with only a few people gives unstable percentages.
:::


Each of these is a **question for later**, not a conclusion yet: Does CRMHL raise willingness? (Chapter 12.) Is help-seeking related to condition? (Chapter 20.)
:::

::: {.qnote}
**Analogy:** after meeting students one at a time, you watch who sits with whom. Pairs reveal relationships no single student shows.
:::
::::
