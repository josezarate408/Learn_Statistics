A = [
("Summaries **by group** with", r"""
::: {.qformula}
$$\bar{x}_g = \frac{\sum_{i \in g} x_i}{n_g}$$

| Symbol | Means | In `summarise()` |
|---|---|---|
| $g$ | one group (e.g., control) | set by `group_by(condition)` |
| $x_i$ | one student's value in that group | `stigma_post` |
| $n_g$ | students in the group | `n()` |
| $\bar{x}_g$ | the group's mean | `mean(stigma_post, na.rm = TRUE)` |
:::
"""),
]
