## Page: Assumptions of parametric data

:::: {.qpage}
::: {.qstep}
**Parametric tests** (t-tests, ANOVA, correlation, regression) are built on the normal distribution. "Parametric" comes from **parameters**, the numbers that describe a distribution, like its mean and standard deviation: these tests assume the data follow a shape that those few numbers can describe. They share four assumptions:

1. **Normality:** the thing the test works with is roughly bell-shaped. Usually that's the **sampling distribution** of the mean or the **residuals**, not the raw data (more on this next page).
2. **Homogeneity of variance:** groups have about the same spread (for regression: the residuals have the same spread at every predicted value).
3. **Interval data:** the numbers are measured on a scale with equal steps, so a difference of 1 means the same everywhere (going from 2 to 3 is the same size as going from 6 to 7, like degrees on a thermometer).
4. **Independence:** one student's score doesn't affect another's.
:::

::: {.qstep}
**Which matter most?**

- **Independence** is the most serious, and no plot or test can confirm it. You check it by thinking about the **design**: here, students sit in 20 schools, so schoolmates are a little alike (Chapter 27 handles this).
- **Normality** matters most for **small** samples. With large samples, the central limit theorem (Chapter 9) makes means bell-shaped anyway.
- **Equal spread** matters most when groups have **different sizes**.
- **Interval data:** rating scales (1–7) are technically **ordinal** (in order, but the steps may not be equal: is "agree" to "strongly agree" the same jump as "neutral" to "agree"?), but treating their averages as interval is standard practice when there are 5 or more options.
:::

::: {.qstep}
**Packages used in this chapter:**

- **ggplot2** for histograms, Q-Q plots and box plots;
- **psych** for `describe()` and `describeBy()` (skew and kurtosis);
- **car** for `leveneTest()`;
- base R for `shapiro.test()`, `log()` and `sqrt()`.

`install.packages()` downloads a package onto your computer (do it once); `library()` switches it on (do it every time you open R):

```r
install.packages(c("ggplot2", "psych", "car"))   # once
library(ggplot2); library(psych); library(car)    # every session
```
:::
::::

<details class="check"><summary>Which assumption can't be checked with a graph or a test?</summary><div>Independence. You judge it from how the data were collected (for example, whether students were grouped in schools).</div></details>

