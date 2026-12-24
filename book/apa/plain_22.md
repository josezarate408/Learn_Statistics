### What the numbers mean in plain words

::: {.box .meaning}
Here's each number from the Bayesian analysis, decoded:

| Number | Plain-English meaning |
|---|---|
| Posterior mean = `r nz(pm_ctl)` | Our best single guess is that about `r round(100 * pm_ctl)`% of control-school students seek help. |
| 95% credible interval [`r nz(ci_ctl[1])`, `r nz(ci_ctl[2])`] | Given the data and the flat prior, there's a 95% probability the true share is between `r round(100 * ci_ctl[1])`% and `r round(100 * ci_ctl[2])`%. Unlike a confidence interval, you **can** say it this way. |
| Difference = `r nz(mean(delta))` | CRMHL schools' help-seeking rate is about `r round(100 * mean(delta))` **percentage points** higher. |
| P(CRMHL higher) `r ifelse(mean(delta > 0) > .999, "> .999", nz(mean(delta > 0), 3))` | It's practically certain, given the data and prior, that CRMHL students seek help more often. |
:::

::: {.box .analogy}
A confidence interval is like a fishing net judged by how often that **kind** of net catches fish. A credible interval is like a weather forecast: "95% chance the temperature will be in this range." Only the forecast lets you talk about **this** range directly.

**Remember:** a credible interval is a direct probability statement; a confidence interval describes the method.
:::
