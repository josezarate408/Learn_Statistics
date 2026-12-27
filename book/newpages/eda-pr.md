## Page: Practice problems

```{r edapr, include=FALSE}
p3 <- function(x) sub("^(-?)0\\.", "\\1.", formatC(x, format = "f", digits = 3))
```

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. The statistician who made exploratory data analysis famous was \_\_\_\_\_.</summary><div>John Tukey</div></details>

<details class="check"><summary>b. EDA \_\_\_\_\_ hypotheses; confirmatory analysis \_\_\_\_\_ them.</summary><div>suggests (generates); tests</div></details>

<details class="check"><summary>c. The five-number summary is the minimum, \_\_\_\_\_, median, \_\_\_\_\_ and maximum.</summary><div>Q1 (25th percentile); Q3 (75th percentile)</div></details>

<details class="check"><summary>d. Tukey's upper outlier fence is \_\_\_\_\_.</summary><div>Q3 + 1.5 × IQR</div></details>

<details class="check"><summary>e. A correlation matrix only shows \_\_\_\_\_ relationships, so also look at \_\_\_\_\_.</summary><div>straight-line (linear); scatterplots</div></details>

<details class="check"><summary>f. A flagged outlier should be deleted only if \_\_\_\_\_.</summary><div>it's an error (checked against the raw data and codebook), never just because it's inconvenient</div></details>

<details class="check"><summary>g. Re-running an analysis with and without unusual cases is called a \_\_\_\_\_.</summary><div>sensitivity analysis</div></details>

**2. Explore knowledge.** For `mhl_pre` and `mhl_post`: give the n, mean, median, SD, min and max, and describe their shapes. Are any values outside the possible 0–20 range?

<details class="check"><summary>Answer</summary><div>

```{r edapr2, echo=FALSE}
d2 <- psych::describe(survey[, c("mhl_pre", "mhl_post")])
```

`survey |> select(mhl_pre, mhl_post) |> psych::describe()`: start of year *n* = `r d2$n[1]`, *M* = `r f(d2$mean[1])`, median = `r d2$median[1]`, *SD* = `r f(d2$sd[1])`, range `r d2$min[1]`–`r d2$max[1]`; end of year *n* = `r d2$n[2]`, *M* = `r f(d2$mean[2])`, median = `r d2$median[2]`, *SD* = `r f(d2$sd[2])`, range `r d2$min[2]`–`r d2$max[2]`. Both are roughly symmetrical (skew `r f(d2$skew[1])` and `r f(d2$skew[2])`), and all values are inside 0–20.

</div></details>

**3. Outlier fences.** Find the upper Tukey fence for `sleep_hrs`, and count the students beyond either fence.

<details class="check"><summary>Answer</summary><div>

```{r edapr3, echo=FALSE}
s <- survey$sleep_hrs; qs <- quantile(s, c(.25, .75)); iqs <- diff(qs); lo <- qs[1] - 1.5 * iqs; hi <- qs[2] + 1.5 * iqs
```

Q1 = `r qs[1]`, Q3 = `r qs[2]`, IQR = `r f(iqs, 1)`. Fences: `r f(lo, 2)` and `r f(hi, 2)` hours. `r sum(s < lo | s > hi)` students fall outside (`sum(s < lo | s > hi)`): all are possible values, so they stay in.

</div></details>

**4. Groups.** Make a table of mean willingness by grade and condition. Does any pattern suggest a question to test later?

<details class="check"><summary>Answer</summary><div>

```{r edapr4, echo=FALSE}
tb <- round(tapply(survey$help_intent, list(survey$grade, survey$condition), mean, na.rm = TRUE), 2)
```

`survey |> group_by(grade, condition) |> summarise(mean = mean(help_intent, na.rm = TRUE))`:

| Grade | Control | CRMHL |
|---|---|---|
`r paste0("| ", rownames(tb), " | ", tb[, 1], " | ", tb[, 2], " |", collapse = "\n")`

CRMHL is higher in every grade, but the gap ranges from `r f(min(tb[, 2] - tb[, 1]))` to `r f(max(tb[, 2] - tb[, 1]))` points. A question to test (Chapter 15): does the program's effect really differ by grade, or is that just chance? Because we found it by exploring, we'd report it as exploratory or test it on new data.

</div></details>
