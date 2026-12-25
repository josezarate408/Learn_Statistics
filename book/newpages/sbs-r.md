## Page: Pearson's r, step by step

```{r s05_data, include=FALSE}
x5 <- c(1, 2, 2, 3, 4, 5); y5 <- c(6, 6, 5, 4, 3, 2)
dx5 <- x5 - mean(x5); dy5 <- y5 - mean(y5)
```

:::: {.qpage}
::: {.qstep}
**When to use it.** When you have **two numeric variables** measured on the **same people** (for example, each student's stigma score and their willingness to seek help), and you want to know how strongly they move together in a straight line, you use Pearson's correlation, *r*.

**The formula:**

$$r = \frac{\sum (x - \bar{x})(y - \bar{y})}{\sqrt{\sum (x - \bar{x})^2 \; \sum (y - \bar{y})^2}}$$

where *x* and *y* are each person's two scores, $\bar{x}$ and $\bar{y}$ ("x-bar" and "y-bar") are the two averages, and Σ ("sigma") means "add up over everyone."
:::

::: {.qstep}
**How to calculate it, step by step:**

1. **Find the average of each variable.**
2. **For each person, subtract the averages** to get their distance from average on x and on y.
3. **Multiply each person's two distances together**, then add up those products. This is the top of the formula.
4. **Square each distance, add up the squares for x and for y separately**, multiply those two totals, and take the square root. This is the bottom.
5. **Divide the top by the bottom.** The answer is *r*, somewhere between −1 and +1.
:::

::: {.qstep}
**A worked example.** Six students, with stigma (x, 1–5) and willingness to seek help (y, 1–7). "Product" means (x − x̄) × (y − ȳ):

| x | y | x − x̄ | y − ȳ | Product |
|---|---|---|---|---|
| 1 | 6 | `r f(dx5[1])` | `r f(dy5[1])` | `r f(dx5[1]*dy5[1])` |
| 2 | 6 | `r f(dx5[2])` | `r f(dy5[2])` | `r f(dx5[2]*dy5[2])` |
| 2 | 5 | `r f(dx5[3])` | `r f(dy5[3])` | `r f(dx5[3]*dy5[3])` |
| 3 | 4 | `r f(dx5[4])` | `r f(dy5[4])` | `r f(dx5[4]*dy5[4])` |
| 4 | 3 | `r f(dx5[5])` | `r f(dy5[5])` | `r f(dx5[5]*dy5[5])` |
| 5 | 2 | `r f(dx5[6])` | `r f(dy5[6])` | `r f(dx5[6]*dy5[6])` |

1. **Averages:** x̄ = `r f(mean(x5))`, ȳ = `r f(mean(y5))`.
2. **Distances:** in the table above.
3. **Top:** add up the products = **`r f(sum(dx5*dy5))`**.
4. **Bottom:** Σ(x − x̄)² = `r f(sum(dx5^2))` and Σ(y − ȳ)² = `r f(sum(dy5^2))`; √(`r f(sum(dx5^2))` × `r f(sum(dy5^2))`) = **`r f(sqrt(sum(dx5^2)*sum(dy5^2)))`**.
5. **Divide:** r = `r f(sum(dx5*dy5))` ÷ `r f(sqrt(sum(dx5^2)*sum(dy5^2)))` = **`r f(cor(x5, y5))`**.

**What it means:** a very strong negative relationship. In these six students, the more stigma, the less willing to seek help.
:::

::: {.qstep}
**Checking it in R:**

```{r s05_r}
cor(c(1, 2, 2, 3, 4, 5), c(6, 6, 5, 4, 3, 2))
```

Same answer, no arithmetic.
:::
::::

<details class="check"><summary>In step 3, most products came out negative. What does that tell you before you even finish?</summary><div>That r will be negative: students above average on one variable tend to be below average on the other.</div></details>
