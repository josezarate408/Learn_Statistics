## Page: Generalization: will the model work on new students?

:::: {.qpage}
::: {.qstep}
A model always fits its **own** data better than it fits new data, because it partly fits the noise in that sample.

- **Think of it like…** a student who memorizes last year's exam answers. They ace that exam but do worse on a new one, because they learned the specific questions, not the subject. A model can "memorize" its sample's quirks in the same way; this is called **overfitting**.
- **The problem:** R² from your sample is an **overestimate** of how well the model will predict new students.
:::

::: {.qstep}
**Cross-validation** checks this honestly.

- **Adjusted R²** estimates how much would be explained in the **population** (`r f(summary(fit2)$adj.r.squared, 3)` here vs R² = `r f(summary(fit2)$r.squared, 3)`).
- **Data splitting / k-fold cross-validation** (k is the number of pieces, often 5 or 10): fit the model on part of the data and test it on the rest, rotating (Chapter 26 shows 5-fold cross-validation for this very model).
- **What this means:** the small gap here says the model isn't overfitted.
:::

::: {.qstep}
**Sample size.** More predictors need more people. Common rules of thumb (Green, 1991), with *k* predictors:

- to test the **overall** model: at least **50 + 8k** people (here 50 + 8 × 3 = 74);
- to test **each predictor**: at least **104 + k** people (here 107).

- **What this means:** our `r nrow(d)` students are plenty. A **power analysis** works out how many people you need to have a good chance of detecting an effect of the size you expect; it's better still than these rules of thumb. A power analysis tailored to the effect size you expect is better still.
:::
::::

<details class="check"><summary>Why is R² from your own sample usually too optimistic?</summary><div>The model is fitted to that sample, including its random noise, so it predicts new people less well.</div></details>

