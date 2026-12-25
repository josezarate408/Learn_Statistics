A = [
("A **variable** is a **labeled box**", r"""
::: {.qformula}
$$\text{percent} = \frac{\text{part}}{\text{whole}} \times 100$$

| Symbol | Means | Here |
|---|---|---|
| part | the count you care about | `visited` = 7 |
| whole | the total | `class_size` = 28 |
| percent | part as a share of 100 | 25 |
:::
"""),
("A **vector** is an egg carton", r"""
::: {.qformula}
$$\bar{x} = \frac{\sum x}{n} \qquad \texttt{mean(x) = sum(x) / length(x)}$$

| Symbol | Means | For `quiz` |
|---|---|---|
| $\sum x$ | add up every value: `sum()` | 82 |
| $n$ | how many values: `length()` | 5 |
| $\bar{x}$ | the mean: `mean()` | 16.4 |
:::
"""),
("A **comparison** gives TRUE or FALSE", r"""
::: {.qformula}
$$\hat{p} = \frac{\text{number of TRUE}}{n} \qquad \texttt{mean(quiz >= 17)}$$

| Symbol | Means | Here |
|---|---|---|
| number of TRUE | how many values pass the rule: `sum()` | 3 |
| $n$ | how many values in total | 5 |
| $\hat{p}$ | the proportion that pass | 0.6 |
:::
"""),
]
