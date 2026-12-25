A = [
("Comparing two groups@@Now you can make direct probability statements", r"""
**Meet Maria and Jay.** Maria is in a CRMHL school, Jay in a control school. Given the data, the share of CRMHL students who seek help is most likely about `r round(100 * mean(p_trt))`%, and for control students about `r round(100 * mean(p_ctl))`%.

**What the Bayesian answer lets you say:** the probability that CRMHL students seek help more often than control students is above 99.9%. The difference is most likely around `r round(100 * mean(delta))` percentage points, and very probably between `r round(100 * quantile(delta, .025))` and `r round(100 * quantile(delta, .975))`.

**Picture it:** a weather forecast. "There's a 99.9% chance it rains more in Seattle than in Phoenix this week" is a direct statement about how likely something is, and that's the kind of sentence a Bayesian analysis gives you.

**In plain words:** we can be practically certain that students in CRMHL schools seek help more often, by roughly `r round(100 * mean(delta))` percentage points.
"""),
]
