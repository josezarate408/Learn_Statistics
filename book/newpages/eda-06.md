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

**Categorical with categorical: a cross-table with row percentages.**

```{r eda_xt}
survey |>
  filter(!is.na(sought_help)) |>
  count(condition, sought_help) |>
  group_by(condition) |>
  mutate(percent = round(100 * n / sum(n), 1))        # % within each condition
```

Each of these is a **question for later**, not a conclusion yet: Does CRMHL raise willingness? (Chapter 12.) Is help-seeking related to condition? (Chapter 20.)
:::

::: {.qnote}
**Analogy:** after meeting students one at a time, you watch who sits with whom. Pairs reveal relationships no single student shows.
:::
::::
