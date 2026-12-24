### What the numbers mean in plain words

::: {.box .meaning}
Here's how to say each part of a test result in plain English:

| Number | Plain-English meaning |
|---|---|
| Difference = `r f(diff(rev(m10)))` points, 95% CI [`r f(tt10$conf.int[1])`, `r f(tt10$conf.int[2])`] | On average, CRMHL students scored `r f(diff(rev(m10)))` points **lower** in stigma than control students. The true gap is plausibly between `r f(tt10$conf.int[1])` and `r f(tt10$conf.int[2])` points. |
| *t* = `r f(abs(tt10$statistic))` | The gap is about `r round(abs(tt10$statistic))` times bigger than the gap you'd expect from sampling noise alone. |
| *p* `r pv(tt10$p.value)` | If the program truly did nothing, a gap this big would almost never happen by chance. It is **not** the chance that the program does nothing. |
| *d* = `r f(abs(d_10))` | The gap is about `r f(abs(d_10))` of a standard deviation: a medium-sized difference. The average CRMHL student had lower stigma than about `r round(100 * pnorm(abs(d_10)))`% of control students. |
| Sleep: *p* `r pv(tn$p.value)`, CI [`r f(tn$conf.int[1])`, `r f(tn$conf.int[2])`] | No clear difference. The CI includes 0, so the true difference could be slightly positive, zero or slightly negative. |
:::

The last row of *d* uses a handy translation: for a difference of *d* SDs, the average person in one group scores beyond about `pnorm(d)` × 100% of the other group (assuming roughly normal scores).
