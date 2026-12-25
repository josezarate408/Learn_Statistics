### What the numbers mean in plain words

::: {.box .meaning}
Here's each number from the multilevel model, decoded:

| Number | Plain-English meaning |
|---|---|
| `conditionCRMHL` *b* = `r f(cf20["conditionCRMHL", 1])` | Read it exactly like a regression coefficient: students in CRMHL schools scored about `r f(abs(cf20["conditionCRMHL", 1]))` points **lower** in stigma (1–5 scale) than students in control schools. |
| *SE* = `r f(cf20["conditionCRMHL", 2])` | Bigger than ordinary regression's SE, because 600 students in 20 schools carry less independent information than 600 unrelated students. |
| `(Intercept)` = `r f(cf20[1, 1])` | The predicted stigma for a student in a typical **control** school (the comparison group). |
| School *SD* = `r f(vc20$sdcor[1])` | Typical schools' average stigma sits within about `r f(vc20$sdcor[1])` points of the overall average. |
| Residual *SD* = `r f(vc20$sdcor[2])` | Students within the same school differ by about `r f(vc20$sdcor[2])` points: much more than schools differ from each other. |
| ICC = `r nz(icc)` | About `r round(100 * icc)`% of all the differences in stigma lie **between** schools; the other `r 100 - round(100 * icc)`% lie between students in the same school. |
:::
