### What the numbers mean in plain words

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
:::

::: {.box .analogy}
The sign of *t* and of the CI is like reading a thermometer in a doorway: "5 degrees warmer inside" and "−5 degrees going outside" describe the same gap. R picks one direction (the first group minus the second), so always check the order before you read the sign.

**Remember:** the sign depends on which group R subtracts from which; say the direction in words.
:::
