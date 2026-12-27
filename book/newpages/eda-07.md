## Page: Step 5 · Look at groups and clusters

:::: {.qpage}
::: {.qstep}
Our students come in **schools**. Do schools differ? Plot each school's mean, coloured by condition:

```{r eda_sch, fig.height=3.4, fig.cap="Mean end-of-year stigma for each of the 20 schools, sorted. CRMHL schools (blue) cluster at the low end, but the two groups overlap."}
sm <- aggregate(stigma_post ~ school_id + condition, data = survey, mean)
sm$school_id <- reorder(sm$school_id, sm$stigma_post)
ggplot(sm, aes(school_id, stigma_post, colour = condition)) + geom_point(size = 3) +
  scale_colour_manual(values = c(orange, blue)) + labs(x = "School", y = "Mean stigma", colour = NULL) +
  theme(axis.text.x = element_text(angle = 90, size = 7))
```

Two things to notice:

1. CRMHL schools tend to have lower stigma: a pattern worth testing.
2. Schools differ **within** each condition too. Students in the same school are more alike than students from different schools, so the `r nrow(survey)` students aren't `r nrow(survey)` independent pieces of information. Ignoring that would make tests too confident (Chapter 27).
:::

::: {.qstep}
**Look for patterns that change across groups.** A relationship can differ by group, or even reverse (Simpson's paradox, Chapter 0.1). Check the stigma–willingness relationship within each condition:

```{r eda_split, fig.height=3, message=FALSE, fig.cap="Stigma and willingness, separately for each condition. The downward slope is similar in both."}
ggplot(na.omit(survey[, c("condition", "stigma_post", "help_intent")]), aes(stigma_post, help_intent)) +
  geom_jitter(width = .03, height = .15, alpha = .25) + geom_smooth(method = "lm", se = FALSE, colour = red) +
  facet_wrap(~condition) + labs(x = "Stigma", y = "Willingness")
```

```{r eda_split2}
sapply(split(survey, survey$condition), function(d) round(cor(d$stigma_post, d$help_intent, use = "complete.obs"), 2))
```

The relationship is similar in both groups, so there's no sign that it depends on condition. If the lines had looked very different, that would suggest an interaction to test (Chapter 15).
:::

::: {.qnote}
**Analogy:** a store's total sales can look flat while one branch is booming and another is struggling. Always look at the branches, not just the total.
:::
::::
