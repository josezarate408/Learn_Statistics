### What the numbers mean in plain words

```{r units-12, include=FALSE}
lab7 <- function(x) c("very unlikely", "unlikely", "somewhat unlikely", "not sure", "somewhat likely", "likely", "very likely")[round(x)]
lab5 <- function(x) c("strongly disagree", "disagree", "neutral", "agree", "strongly agree")[round(x)]
```

Not sure what "1 point" is on a scale? Chapter 2's section *What does "1 point" mean?* translates every scale in this study into answer steps, hours or questions.


::: {.box .meaning}
Here's each number from the three tests, decoded:

| Number | Plain-English meaning |
|---|---|
| Difference = `r f(m12[2] - m12[1])` points (independent *t*) | On the 1–7 scale, CRMHL students were on average `r f(m12[2] - m12[1])` points **more** willing to seek help than control students. |
| R's CI [`r f(ti$conf.int[1])`, `r f(ti$conf.int[2])`] is negative | Not a contradiction: R subtracted CRMHL **from** control (control − CRMHL), so CRMHL being higher shows up as a minus. Flip the signs when you describe CRMHL − control: [`r f(-ti$conf.int[2])`, `r f(-ti$conf.int[1])`]. |
| *d* = `r f(dd12)` | The gap is about half an SD. The average CRMHL student was more willing than about `r round(100 * pnorm(dd12))`% of control students. |
| Paired: mean difference = `r f(tp$estimate)` | Students' mental health literacy rose by `r f(tp$estimate)` points on average from before to after. Positive because R computed after − before (the first column minus the second). |
| *d*~z~ = `r f(dz)` | The typical student's change was `r f(dz)` times the spread of changes, a sizeable and consistent improvement. |
| Wilcoxon *p* `r pv(w12$p.value)` | No clear difference in counselor visits; students in the two conditions had similar ranks. |
| What 0.59 points means | Willingness is one question with seven answer steps, so 0.59 points is a bit more than half a step. Control students averaged `r f(m12[1])` (just above "not sure"); CRMHL students averaged `r f(m12[2])` (about "somewhat likely"). |
| What 1.45 points means (paired) | The knowledge test has 20 questions, so a point is one correct answer: students got about one and a half more questions right after the program. |
:::

::: {.box .analogy}
The sign of *t* and of the CI is like reading a thermometer in a doorway: "5 degrees warmer inside" and "−5 degrees going outside" describe the same gap. R picks one direction (the first group minus the second), so always check the order before you read the sign.

**Remember:** the sign depends on which group R subtracts from which; say the direction in words.
:::
