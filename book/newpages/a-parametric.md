## Page: Assumptions of parametric data

:::: {.qpage}
::: {.qstep}
**Parametric tests** (t-tests, ANOVA, correlation, regression) are built on the normal distribution. They share four assumptions:

1. **Normality:** the thing the test works with is roughly bell-shaped. Usually that's the **sampling distribution** of the mean or the **residuals**, not the raw data (more on this next page).
2. **Homogeneity of variance:** groups have about the same spread (for regression: the residuals have the same spread at every predicted value).
3. **Interval data:** the numbers are measured on a scale with equal steps, so a difference of 1 means the same everywhere.
4. **Independence:** one student's score doesn't affect another's.
:::

::: {.qstep}
**Which matter most?**

- **Independence** is the most serious, and no plot or test can confirm it. You check it by thinking about the **design**: here, students sit in 20 schools, so schoolmates are a little alike (Chapter 27 handles this).
- **Normality** matters most for **small** samples. With large samples, the central limit theorem (Chapter 9) makes means bell-shaped anyway.
- **Equal spread** matters most when groups have **different sizes**.
- **Interval data:** rating scales (1–7) are technically ordinal, but treating their averages as interval is standard practice when there are 5 or more options.
:::

::: {.qstep}
**Packages used in this chapter:**

- **ggplot2** for histograms, Q-Q plots and box plots;
- **psych** for `describe()` and `describeBy()` (skew and kurtosis);
- **car** for `leveneTest()`;
- base R for `shapiro.test()`, `log()` and `sqrt()`.

```r
install.packages(c("ggplot2", "psych", "car"))   # once
library(ggplot2); library(psych); library(car)    # every session
```
:::
::::

<details class="check"><summary>Which assumption can't be checked with a graph or a test?</summary><div>Independence. You judge it from how the data were collected (for example, whether students were grouped in schools).</div></details>

