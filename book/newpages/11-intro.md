Did CRMHL students end up more willing to seek help than control students? Did students know more after the program than before? Both compare **two means**: two groups of different people, or the same people measured twice. This chapter covers the t-tests for both designs, and how to show them honestly in graphs.

::: {.qnote}
**The whole chapter in one breath:** a t-test divides the **difference between two means** by its **standard error**. Different people → the **independent t-test** (use Welch's version). The same people twice → the **dependent (paired) t-test**, which works on each person's change. Report the difference, its confidence interval and **Cohen's d**.
:::

::: {.qprev}
Chapter 11 compared one sample with a fixed number. Chapter 12 compares two samples with each other.
:::

::: {.qkey}
| Word or symbol | In plain words |
|---|---|
| independent design (between groups) | different people in each group. |
| repeated measures (within subjects) | the same people measured in every condition. |
| independent t-test | compares two separate groups' means. |
| Welch's t-test | the independent t-test without assuming equal spreads; R's default. |
| dependent (paired) t-test | compares the same people's two scores, using each person's difference. |
| standard error of the difference | how much a difference between two means would wobble by luck. |
| Cohen's *d* | a difference in standard-deviation units: 0.2 small, 0.5 medium, 0.8 large. |
:::

::: {.qproblem}
**Did the program make a difference?** We'll compare CRMHL with control students on willingness, and students' knowledge before and after the program.
:::

