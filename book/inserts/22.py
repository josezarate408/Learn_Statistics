A = [
("That's Bayes' theorem:", r"""
::: {.qformula}
$$P(\theta \mid \text{data}) = \frac{P(\text{data} \mid \theta)\, P(\theta)}{P(\text{data})}$$

| Symbol | Means | In the example |
|---|---|---|
| $\theta$ | "theta": the thing you're unsure about | "the program works" |
| $P(\theta)$ | the prior: belief before the data | 0.50 |
| $P(\text{data} \mid \theta)$ | the likelihood: how expected the data are if $\theta$ is true | 0.60 |
| $P(\text{data})$ | how likely the data are overall (all possibilities) | 0.30 + 0.10 = 0.40 |
| $P(\theta \mid \text{data})$ | the posterior: belief after the data | 0.75 |
:::
"""),
("The middle 95% of the posterior", r"""
::: {.qformula}
$$\text{prior: Beta}(a, b) \;\longrightarrow\; \text{posterior: Beta}(a + y,\ b + n - y)$$

| Symbol | Means | Here (flat prior) |
|---|---|---|
| $a, b$ | the prior's "pretend" yeses and nos | 1 and 1 (no idea) |
| $y$ | yeses in the data | `r y` |
| $n - y$ | nos in the data | `r n - y` |
| posterior mean | $(a + y) / (a + b + n)$ | `r f(a_post / (a_post + b_post), 3)` |
:::

::: {.qread}
[mean = `r f(a_post / (a_post + b_post), 3)`, lower = `r f(qbeta(0.025, a_post, b_post), 3)`, upper = `r f(qbeta(0.975, a_post, b_post), 3)`]{.rsays}

| R says | In plain English |
|---|---|
| mean = `r f(a_post / (a_post + b_post), 3)` | Our best estimate: about `r pc(a_post / (a_post + b_post))` of control students seek help. |
| lower, upper | There's a 95% probability the true share is between `r pc(qbeta(0.025, a_post, b_post))` and `r pc(qbeta(0.975, a_post, b_post))`. |

**In APA 7:**

> With a uniform Beta(1, 1) prior, the posterior mean proportion of control students who sought help was `r nz(a_post / (a_post + b_post))`, 95% credible interval [`r nz(qbeta(0.025, a_post, b_post))`, `r nz(qbeta(0.975, a_post, b_post))`].
:::
"""),
("Now you can say things a p-value can't", r"""
::: {.qread}
[mean_diff = `r f(mean(delta), 3)`;  2.5% = `r f(quantile(delta, .025), 3)`;  97.5% = `r f(quantile(delta, .975), 3)`;  prob_CRMHL_higher = `r f(mean(delta > 0), 4)`]{.rsays}

| R says | In plain English |
|---|---|
| mean_diff = `r f(mean(delta), 3)` | CRMHL students seek help about `r round(100 * mean(delta))` percentage points more often. |
| 2.5% to 97.5% | There's a 95% probability the true difference is between `r round(100 * quantile(delta, .025))` and `r round(100 * quantile(delta, .975))` points. |
| prob_CRMHL_higher = `r f(mean(delta > 0), 4)` | It's practically certain that CRMHL students seek help more. |

**In APA 7:**

> Using uniform priors, the posterior mean difference in help-seeking (CRMHL − control) was `r round(100 * mean(delta))` percentage points, 95% credible interval [`r round(100 * quantile(delta, .025))`, `r round(100 * quantile(delta, .975))`], and the posterior probability that CRMHL students sought help more often was `r if (mean(delta > 0) > .999) "greater than .999" else nz(mean(delta > 0), 3)`.
:::
"""),
("scores two hypotheses like two weather forecasters", r"""
::: {.qformula}
$$BF_{10} = \frac{P(\text{data} \mid H_1)}{P(\text{data} \mid H_0)} \approx e^{(BIC_0 - BIC_1)/2}$$

| Symbol | Means | Read it |
|---|---|---|
| $BF_{10}$ | Bayes factor for $H_1$ (an effect) over $H_0$ (no effect) | above 1 favours an effect |
| $P(\text{data} \mid H)$ | how well each hypothesis predicted the data | |
| $BIC_0, BIC_1$ | a fit score for each model (lower is better); gives a quick approximation | from `BIC()` in R |
:::

::: {.qread}
[program_on_stigma = `r format(signif(bfp, 2), big.mark = ",")`;  sleep_on_stigma = `r f(bfs)`]{.rsays}

| R says | In plain English |
|---|---|
| program_on_stigma | The data were far more likely if the program affects stigma than if it doesn't. |
| sleep_on_stigma = `r f(bfs)` | Below 1: the data were about `r round(1 / bfs)` times more likely under **no** relationship. |

**In APA 7:**

> A BIC-approximated Bayes factor showed very strong evidence that condition was related to stigma, *BF*~10~ > 100, and moderate-to-strong evidence that sleep was not, *BF*~10~ = `r f(bfs)` (*BF*~01~ = `r f(1 / bfs, 1)`).
:::
"""),
]
