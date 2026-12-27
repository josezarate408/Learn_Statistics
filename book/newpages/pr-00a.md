## Page: Practice problems

```{r pr00a, include=FALSE}
p3 <- function(x) sub("^(-?)0\\.", "\\1.", formatC(x, format = "f", digits = 3))
sch <- aggregate(help_intent ~ school_id, data = survey, function(x) c(m = mean(x), n = length(x)))
sch <- data.frame(school = sch$school_id, m = sch$help_intent[, "m"], n = sch$help_intent[, "n"])
```

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. Describing the students you measured is \_\_\_\_\_ statistics; using them to say something about students you didn't measure is \_\_\_\_\_ statistics.</summary><div>descriptive; inferential</div></details>

<details class="check"><summary>b. The whole group you want to learn about is the \_\_\_\_\_; the part you actually measure is the \_\_\_\_\_.</summary><div>population; sample</div></details>

<details class="check"><summary>c. When a trend in every subgroup reverses once the groups are combined, that's called \_\_\_\_\_.</summary><div>Simpson's paradox</div></details>

<details class="check"><summary>d. Small groups give more \_\_\_\_\_ averages, so they show up at both the top and the bottom of rankings.</summary><div>extreme (variable) averages, just by chance</div></details>

<details class="check"><summary>e. Studies with exciting results get published while dull ones stay hidden. This is the \_\_\_\_\_ problem.</summary><div>file drawer</div></details>

<details class="check"><summary>f. A model that fits the data you have perfectly but predicts new data badly has been \_\_\_\_\_.</summary><div>overfitted</div></details>

**2. Spoonful and pot.** Our survey has `r nrow(survey)` students. Which is the sample and which is the population if a district wants to know about all its middle-school students?

<details class="check"><summary>Answer</summary><div>The `r nrow(survey)` students are the **sample**; all the district's middle-school students are the **population**. Like tasting a spoonful of soup to judge the whole pot, it only works if the spoonful is well stirred: the sample needs to be representative (ideally random).</div></details>

**3. School averages.** Each of our `r nrow(sch)` schools has an average willingness score. The highest school average is `r f(max(sch$m))` and the lowest is `r f(min(sch$m))`; the overall average is `r f(mean(survey$help_intent, na.rm = TRUE))`. A newspaper wants to praise the top school and criticize the bottom one. What would you tell them?

<details class="check"><summary>Answer</summary><div>Each school average is based on only about `r round(mean(sch$n))` students, so some spread between schools is just chance (the small-schools mystery). Before praising or blaming, check whether the gap is bigger than chance would produce; Chapter 13 (ANOVA) and Chapter 27 (multilevel models) show how.</div></details>

**4. In R.** Write one line that gives the average willingness to seek help (`help_intent`) for each condition, ignoring missing values.

<details class="check"><summary>Answer</summary><div>

`survey |> group_by(condition) |> summarise(mean = mean(help_intent, na.rm = TRUE))` gives control = `r f(mean(survey$help_intent[survey$condition == "control"], na.rm = TRUE))` and CRMHL = `r f(mean(survey$help_intent[survey$condition == "CRMHL"], na.rm = TRUE))`.

</div></details>
