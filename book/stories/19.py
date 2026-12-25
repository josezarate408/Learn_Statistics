A = [
("Bootstrapping a difference@@The bootstrap CI is almost identical", r"""
```{r st19a, include=FALSE}
qd19 <- quantile(boot_diff, c(0.025, 0.975))
```

**Meet Maria and Jay.** Maria is in a CRMHL school, Jay in a control school. In our sample, the typical CRMHL student's stigma is `r f(abs(mean(trt) - mean(ctl)))` points lower than the typical control student's.

**What the bootstrap CI tells you:** if we could run the whole study again with new students, the gap wouldn't be exactly `r f(abs(mean(trt) - mean(ctl)))` again. The 95% interval, `r f(qd19[1])` to `r f(qd19[2])`, is the range of gaps we'd expect to see. Every value in it is negative, so CRMHL students are lower on stigma in practically every re-run.

**Picture it:** reshuffling a deck of cards made from our own students thousands of times, and watching how much the answer wobbles.

**In plain words:** CRMHL students' stigma was about `r f(abs(mean(trt) - mean(ctl)))` points lower, and re-running the study would most likely give a gap between `r f(abs(qd19[2]))` and `r f(abs(qd19[1]))` points.
"""),
("Do CRMHL students visit the counselor more?@@CRMHL students averaged about", r"""
**Meet Maria and Jay again.** Maria (CRMHL) and Jay (control) are typical of their groups. CRMHL students averaged about `r f(obs)` more counselor visits.

**What the shuffle shows:** if we tear off the school labels and hand them out at random, so that condition can't matter, we still get a gap as big as `r f(obs)` about `r round(100 * mean(abs(perm) >= abs(obs)))`% of the time. A gap that common under pure chance isn't convincing.

**Picture it:** flipping a coin 10 times and getting 6 heads. That happens so often with a fair coin that it isn't evidence the coin is loaded.

**In plain words:** CRMHL students visited the counselor slightly more, but a difference that size often shows up by chance, so we can't say the program changed visits.
"""),
]
