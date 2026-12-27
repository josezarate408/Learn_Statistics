```{r edasetup, include=FALSE}
p3 <- function(x) sub("^(-?)0\\.", "\\1.", formatC(x, format = "f", digits = 3))
miss <- colSums(is.na(survey)); endvars <- c("stig1", "stig2", "stig3", "stig4", "stigma_post", "mhl_post", "sought_help")
noend <- rowSums(is.na(survey[, endvars])) == length(endvars)
v <- survey$counselor_visits; q1 <- quantile(v, .25); q3 <- quantile(v, .75); iq <- q3 - q1; hi_f <- q3 + 1.5 * iq
```
You've cleaned the data (Chapter 0.4), you can describe it (Chapter 2) and you can draw it (Chapter 4). Before running a single test, there's one more job: **exploratory data analysis (EDA)**. EDA means getting to know a data set the way a detective gets to know a crime scene: look at everything, notice what's odd, write down questions, and only **then** decide which tests to run.

The statistician John Tukey made EDA famous in the 1970s. His point: if you jump straight to testing, you'll answer the questions you came with, and miss what the data are actually telling you, including problems that could make your tests wrong.

::: {.qnote}
**The whole chapter in one breath:** EDA is a loop: **ask a question → look (a graph or a table) → notice something → ask the next question.** Work through it in order: (1) know the structure of your data, (2) find the missing values, (3) look at each variable alone, (4) look at pairs of variables, (5) look at groups and clusters, (6) check unusual cases, and (7) write down what you found. EDA **suggests** hypotheses; it doesn't test them.
:::
