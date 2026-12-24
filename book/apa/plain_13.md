### What the numbers mean in plain words

::: {.box .meaning}
Here's each number from the ANOVA and Tukey tests, decoded:

| Number | Plain-English meaning |
|---|---|
| *F* = `r f(tab13[["F value"]][1])`, *p* `r pv(tab13[["Pr(>F)"]][1])` | The four group means differ by more than chance would explain, but *F* doesn't say **which** groups differ. |
| η² = `r nz(eta13)` | Knowing which group a student is in explains about `r round(100 * eta13)`% of the differences in willingness. The other `r 100 - round(100 * eta13)`% are differences between students in the same group. |
| Tukey `diff` = `r f(tk13["CRMHL, continuing-gen-control, continuing-gen", "diff"])` | CRMHL continuing-generation students scored `r f(tk13["CRMHL, continuing-gen-control, continuing-gen", "diff"])` points **higher** than control continuing-generation students. Tukey's `diff` is always the first-named group minus the second. |
| Its CI [`r f(tk13["CRMHL, continuing-gen-control, continuing-gen", "lwr"])`, `r f(tk13["CRMHL, continuing-gen-control, continuing-gen", "upr"])`] | The true gap is plausibly in this range; it doesn't include 0, so the difference is clear. |
| A pair with `p adj` above .05 | No clear difference between those two groups, which isn't proof they're identical. |
:::
