## Page: Practice problems

```{r pr00c, include=FALSE}
p3 <- function(x) sub("^(-?)0\\.", "\\1.", formatC(x, format = "f", digits = 3))
```

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. A data frame has one row per \_\_\_\_\_ and one column per \_\_\_\_\_.</summary><div>case (here, student); variable</div></details>

<details class="check"><summary>b. `survey$grade` picks out \_\_\_\_\_.</summary><div>the grade column of the survey data frame</div></details>

<details class="check"><summary>c. `survey[2, 5]` gives \_\_\_\_\_.</summary><div>the value in row 2, column 5</div></details>

<details class="check"><summary>d. In dplyr, `filter()` keeps \_\_\_\_\_ and `select()` keeps \_\_\_\_\_.</summary><div>rows that meet a condition; columns</div></details>

<details class="check"><summary>e. The pipe `|>` means \_\_\_\_\_.</summary><div>"take this, then do the next step with it"</div></details>

<details class="check"><summary>f. Data with one row per student and separate columns for each time is \_\_\_\_\_ format; one row per student per time is \_\_\_\_\_ format.</summary><div>wide; long</div></details>

**2. Look at the data.** How many students and variables does `survey` have, and how many are in each grade?

<details class="check"><summary>Answer</summary><div>

`dim(survey)` gives `r nrow(survey)` rows (students) and `r ncol(survey)` columns (variables). `table(survey$grade)` gives grade 6: `r sum(survey$grade == 6)`, grade 7: `r sum(survey$grade == 7)`, grade 8: `r sum(survey$grade == 8)`.

</div></details>

**3. dplyr.** Using dplyr, find the average sleep of 8th graders in each condition.

<details class="check"><summary>Answer</summary><div>

```{r pr00c3, message=FALSE}
library(tidyverse)
survey |> filter(grade == 8) |> group_by(condition) |> summarise(mean_sleep = mean(sleep_hrs, na.rm = TRUE))
```

</div></details>

**4. Join.** The follow-up stigma scores are in a separate file, `school_followup.csv`, with a `student_id` column. How would you add them to the survey?

<details class="check"><summary>Answer</summary><div>`fu <- read.csv("school_followup.csv")`, then `merge(survey, fu, by = "student_id")` (or `left_join(survey, fu, by = "student_id")` in dplyr). The shared ID column matches each student's rows.</div></details>
