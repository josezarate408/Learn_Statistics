

Everything so far has used **frequentist** statistics: probability means long-run frequency, parameters are fixed unknown numbers, and a p-value describes how surprising the data would be **if** $H_0$ were true. **Bayesian** statistics takes a different view: probability describes **how strongly you believe something**, and you update those beliefs as data arrive. It answers the questions people often wish p-values answered, like "what's the probability the program works?"

## Bayes' theorem, again

You met Bayes' theorem in Chapter 8 with a screening test. Applied to a parameter $\theta$ (say, the share of students who seek help) it reads:

$$\underbrace{P(\theta \mid \text{data})}_{\text{posterior}} \propto \underbrace{P(\text{data} \mid \theta)}_{\text{likelihood}} \times \underbrace{P(\theta)}_{\text{prior}}$$

- **Prior**: what you believed about $\theta$ **before** the data.
- **Likelihood**: how probable the data are for each possible value of $\theta$.
- **Posterior**: what you believe **after** the data. It's a whole distribution, not one number.

::: {.box .analogy}
You're new at a school and guess the cafeteria serves pizza about one day in five (your prior). Then you see pizza three days in a row (the data). You don't jump to "pizza every day", but you revise upward (your posterior). With a whole term of lunches, the data would swamp your first guess entirely.
:::

::: {.box .worked}
**Problem.** Before a study, you think there's a 50% chance a program works. If it works, there's a 60% chance of seeing results this good; if it doesn't, 20%. You see the good results. What's your updated belief?

1. Prior × likelihood: works $0.5 \times 0.6 = 0.30$; doesn't $0.5 \times 0.2 = 0.10$.
2. Total $= 0.30 + 0.10 = 0.40$.
3. Posterior $P(\text{works} \mid \text{data}) = 0.30/0.40 = 0.75$.

**Answer:** Your belief rises from 50% to 75%.
:::

## A first example: what share seek help?

In control schools, how many students sought help?

::: {.box .analogy}
Think of a weather forecaster updating tomorrow's forecast. They start with what's typical for the season (the **prior**), look at today's radar (the **data**) and combine them into an updated forecast (the **posterior**). With a lot of radar data, the starting guess barely matters.

**Remember:** prior + data → posterior. More data, less influence from the prior.
:::



```{.r}
ctl <- na.omit(survey$sought_help[survey$condition == "control"])
c(yes = sum(ctl), n = length(ctl))
```



```{.output}
yes   n 
 69 281 
```



::: {.box .code}
`ctl` keeps control students' 1/0 answers (blanks removed). `sum()` counts the yeses and `length()` the students.
:::


For a proportion, a convenient prior is the **beta distribution**, $\text{Beta}(a, b)$. Think of $a$ and $b$ as "pretend" earlier successes and failures. **Beta(1, 1)** is flat: every value from 0 to 1 is equally plausible. After seeing $y$ yeses in $n$ students, the posterior is simply:

$$\text{Beta}(a + y,\; b + n - y)$$

Add the real yeses to the pretend yeses, and the real nos to the pretend nos.



```{.r}
y <- sum(ctl); n <- length(ctl); th <- seq(0, 1, 0.001)
g <- rbind(data.frame(th, dens = dbeta(th, 1, 1), what = "Flat prior"),
           data.frame(th, dens = dbeta(th, 8, 12), what = "Informative prior"),
           data.frame(th, dens = dbeta(th, 1 + y, 1 + n - y), what = "Posterior (flat prior)"),
           data.frame(th, dens = dbeta(th, 8 + y, 12 + n - y), what = "Posterior (informative)"))
ggplot(g, aes(th, dens, colour = what, linetype = what)) + geom_line(linewidth = 1.1) +
  scale_colour_manual(values = c(grey, orange, blue, blue), name = NULL) + scale_linetype_manual(values = c(1, 1, 1, 2), name = NULL) +
  coord_cartesian(xlim = c(0, 0.7)) + labs(x = "Share who seek help", y = "Belief (density)") + theme(legend.position = "bottom", legend.text = element_text(size = 11)) +
  guides(colour = guide_legend(nrow = 2))
```



![Updating a belief about the share of control students who seek help. Grey: a flat prior. Orange: a prior from an earlier study suggesting about 40%, worth 20 students. Blue lines: the two posteriors. With about 280 students, both posteriors end up nearly in the same place.](figures/ch22-beta-1.png)



::: {.box .code}
Here's what each part does:

- `th` lists possible values of the true share, from 0 to 1.
- `dbeta(th, a, b)` gives the height of a Beta curve. Beta(1, 1) is flat, Beta(8, 12) is the informative prior, and adding the real yeses (`y`) and nos (`n - y`) gives each posterior.
- `rbind()` stacks the four curves into one table, and the plot draws them with different colours and line types.
- `coord_cartesian(xlim = c(0, 0.7))` zooms in on 0 to 0.7.
:::


::: {.box .worked}
**Problem.** Start with a flat Beta(1, 1) prior. In a class, 3 of 10 students sought help. What's the posterior? Its mean?

1. Posterior $= \text{Beta}(1 + 3,\; 1 + 10 - 3) = \text{Beta}(4, 8)$.
2. Mean $= a/(a + b) = 4/12 = 0.33$.

**Answer:** Beta(4, 8), centered at 0.33.
:::

### Summarizing the posterior



```{.r}
a_post <- 1 + y; b_post <- 1 + n - y
c(mean = a_post / (a_post + b_post), lower = qbeta(0.025, a_post, b_post), upper = qbeta(0.975, a_post, b_post))
```



```{.output}
     mean     lower     upper 
0.2473498 0.1989183 0.2991632 
```



::: {.box .code}
Here's what each part does:

- The posterior is Beta(1 + yeses, 1 + nos).
- Its mean is a ÷ (a + b), and `qbeta(0.025, ...)` and `qbeta(0.975, ...)` give the 95% credible interval.
:::


The middle 95% of the posterior is a **95% credible interval**: given the data and the prior, there is a 95% probability the true share lies between 0.20 and 0.30.

::: {.box .analogy}
A credible interval says what most people **think** a confidence interval says: "there's a 95% chance the true value is in here, given the data and the prior." It's like a forecast saying "high between 61 and 67 degrees, 95% likely."

**Remember:** 95% credible interval = a 95% probability the value is inside, given your model and prior.
:::

::: {.box .plain}
**Credible interval vs confidence interval.** A 95% **credible** interval says what people often **wish** a confidence interval said: "95% probability the value is in here." A 95% **confidence** interval is a statement about the **method**: 95% of intervals built this way capture the true value (Chapter 9). With lots of data and flat priors the two are often numerically almost identical; their meanings differ.
:::

::: {.box .worked}
**Problem.** Find the 95% credible interval for Beta(4, 8). Then compare with 30 of 100 students, i.e. Beta(31, 71).



```{.r}
qbeta(c(0.025, 0.975), 4, 8)
```



```{.output}
[1] 0.1092634 0.6097426
```



```{.r}
qbeta(c(0.025, 0.975), 31, 71)
```



```{.output}
[1] 0.2189787 0.3961471
```



**The code:**

`qbeta()` gives the 2.5th and 97.5th percentiles of each Beta distribution.


**Answer:** 0.11 to 0.61 with 10 students; 0.22 to 0.40 with 100. Same 30% rate, but much more certainty with more data.
:::

## Comparing two groups

Did CRMHL students seek help more often? Find each group's posterior, then **simulate** from both and look at the difference. Simulation is how most Bayesian analysis is done in practice.

::: {.box .analogy}
Simulation is like rolling two sets of loaded dice, each built to match one group's posterior, 20,000 times, and counting how often the CRMHL die beats the control die. The share of wins is the probability CRMHL is higher.

**Remember:** draw from each posterior, subtract, and count; Bayesian questions become counting questions.
:::



```{.r}
trt <- na.omit(survey$sought_help[survey$condition == "CRMHL"])
set.seed(22)
p_ctl <- rbeta(20000, 1 + sum(ctl), 1 + length(ctl) - sum(ctl))
p_trt <- rbeta(20000, 1 + sum(trt), 1 + length(trt) - sum(trt))
delta <- p_trt - p_ctl
c(mean_diff = mean(delta), quantile(delta, c(0.025, 0.975)), prob_CRMHL_higher = mean(delta > 0))
```



```{.output}
        mean_diff              2.5%             97.5% 
       0.14258311        0.06686235        0.21842019 
prob_CRMHL_higher 
       0.99995000 
```



::: {.box .code}
Here's what each part does:

- `rbeta()` draws 20,000 random values from each group's posterior.
- `delta` is the difference for each pair of draws.
- The last line gives the average difference, a 95% credible interval and the probability CRMHL is higher (the share of draws where `delta > 0`).
:::




```{.r}
ggplot(data.frame(delta), aes(delta)) + geom_histogram(bins = 60, fill = blue, colour = "white") + geom_vline(xintercept = 0, colour = orange, linewidth = 1.2) +
  labs(x = "Difference in share seeking help", y = "Draws")
```



![Posterior distribution of the difference in help-seeking rates (CRMHL minus control). Almost all of it lies above zero.](figures/ch22-diffplot-1.png)



::: {.box .code}
A histogram of the 20,000 differences, with an orange line at zero.
:::


Now you can make direct probability statements: the probability that CRMHL students seek help more often is above 0.999, and the difference is most plausibly around 14 percentage points. You can also ask practical questions, like the probability that the program raises help-seeking by **at least 10 points**:

::: {.box .story}
**Meet Maria and Jay.** Maria is in a CRMHL school, Jay in a control school. Given the data, the share of CRMHL students who seek help is most likely about 39%, and for control students about 25%.

**What the Bayesian answer lets you say:** the probability that CRMHL students seek help more often than control students is above 99.9%. The difference is most likely around 14 percentage points, and very probably between 7 and 22.

**Picture it:** a weather forecast. "There's a 99.9% chance it rains more in Seattle than in Phoenix this week" is a direct statement about how likely something is, and that's the kind of sentence a Bayesian analysis gives you.

**In plain words:** we can be practically certain that students in CRMHL schools seek help more often, by roughly 14 percentage points.
:::



```{.r}
mean(delta > 0.10)
```



```{.output}
[1] 0.8681
```



::: {.box .code}
The share of draws where the difference is more than 10 percentage points.
:::


::: {.box .worked}
**Problem.** Class A: 6 of 10 sought help; class B: 3 of 10. With flat priors, estimate the probability that A's true rate is higher.



```{.r}
set.seed(22)
pa <- rbeta(20000, 1 + 6, 1 + 4); pb <- rbeta(20000, 1 + 3, 1 + 7)
mean(pa > pb)
```



```{.output}
[1] 0.89825
```



```{.r}
quantile(pa - pb, c(0.025, 0.975))
```



```{.output}
      2.5%      97.5% 
-0.1388612  0.5981470 
```



**The code:**

Draw from each class's posterior, then find the share of draws where A > B and a 95% interval for the difference.


1. Posteriors: A ~ Beta(7, 5), B ~ Beta(4, 8).
2. Draw from both and count how often A's draw is bigger.

**Answer:** About 0.90. The difference is probably positive, but its interval still includes 0: with 10 students per class, we're fairly, not very, sure.
:::

## Choosing priors

The prior is the part people argue about. Options:

::: {.box .analogy}
A prior is like the starting odds a bookmaker sets before a game. A flat prior is "I have no idea." An informative prior is "based on last season, team A usually wins." Either way, once the game is played (the data arrive), the odds update.

**Remember:** priors should be justified and reported; check whether different reasonable priors change the conclusion.
:::

- **Flat or weakly informative priors**: let the data dominate; just rule out absurd values (a mean willingness of 50 on a 1–7 scale).
- **Informative priors**: build in evidence from earlier studies or meta-analyses. Powerful with small samples, but you must justify them.
- **Skeptical priors**: centred on "no effect", so the data have to work harder to convince you.

::: {.box .mistake}
**Priors matter most when data are scarce.** With hundreds of observations, reasonable priors lead to nearly the same posterior (as in the figure above). With 10 students, the prior can dominate. Always report the prior, justify it, and check whether conclusions change under other reasonable priors (a **prior sensitivity analysis**).
:::

::: {.box .worked}
**Problem.** Last year's large survey found 20% of students seek help. Encode it as a Beta(20, 80) prior (worth 100 students) and update with 3 of 10. Compare with the flat-prior result.

1. Informative posterior: Beta(20 + 3, 80 + 7) = Beta(23, 87). Mean $= 23/110 = 0.21$.
2. Flat posterior: Beta(4, 8), mean 0.33.

**Answer:** With only 10 new students, the strong prior dominates (0.21 vs 0.33). With 1,000 new students, both would agree. Always justify your prior and show how much it matters.
:::

## Bayes factors

A **Bayes factor** compares how well two hypotheses predicted the data:

::: {.box .analogy}
A Bayes factor is like scoring two weather forecasters after the fact. If one said "rain" and the other said "sun," and it rained, the first one predicted better. BF = 10 means the data were 10 times more likely under one hypothesis than the other.

**Remember:** the Bayes factor = how many times better one hypothesis predicted the data. About 3 is weak, 10 is strong.
:::

$$BF_{10} = \frac{P(\text{data} \mid H_1)}{P(\text{data} \mid H_0)}$$

$BF_{10} = 10$ means the data were 10 times more likely under $H_1$ than $H_0$. Unlike a p-value, a Bayes factor can also show evidence **for** the null ($BF_{10} < 1$). Common rough labels: 1–3 "anecdotal", 3–10 "moderate", 10–30 "strong", above 30 "very strong" (and the reverse for values below 1).

A quick approximation uses the **BIC** (Bayesian information criterion) of two models: $BF_{10} \approx e^{(BIC_0 - BIC_1)/2}$.



```{.r}
d <- na.omit(survey[, c("stigma_post", "condition", "sleep_hrs")])
bf <- function(m0, m1) exp((BIC(m0) - BIC(m1)) / 2)
c(program_on_stigma = bf(lm(stigma_post ~ 1, d), lm(stigma_post ~ condition, d)),
  sleep_on_stigma = bf(lm(stigma_post ~ 1, d), lm(stigma_post ~ sleep_hrs, d)))
```



```{.output}
program_on_stigma   sleep_on_stigma 
     3.488993e+09      5.809470e-02 
```



::: {.box .code}
Here's what each part does:

- `d` keeps complete rows.
- `bf()` is a homemade function for the BIC approximation to the Bayes factor. `BIC()` scores each model, and `exp()` turns the difference into a ratio.
- `lm(stigma_post ~ 1, d)` is the "no effect" model (an intercept only). Each Bayes factor compares it with a model that adds one predictor.
:::


The evidence that the program affects stigma is overwhelming. For sleep, $BF_{10}$ is well below 1: the data actually favour **no** relationship between sleep and stigma, something a non-significant p-value can never tell you. (Packages such as **BayesFactor** compute Bayes factors with carefully chosen default priors; the BIC version is a rough stand-in.)

::: {.box .worked}
**Problem.** Data are 3 times as likely if the program works as if it doesn't ($BF_{10} = 3$). Starting from 50:50 prior odds, what are the posterior odds and probability?

1. Posterior odds = prior odds × BF $= 1 \times 3 = 3$.
2. Probability $= 3/(1 + 3) = 0.75$.

**Answer:** 75%, matching the Bayes' theorem example. $BF = 3$ is only "moderate" evidence; if you started skeptical (1:4 odds), you'd end at $0.25 \times 3 = 0.75$ odds, a probability of only 43%.
:::

## Bayesian models in practice

For anything beyond simple cases, the posterior has no neat formula. Software uses **Markov chain Monte Carlo** (MCMC): a clever random walk that produces thousands of draws from the posterior, just like the `rbeta` draws above. In R, the **brms** and **rstanarm** packages fit Bayesian versions of everything in this book (regression, logistic, multilevel, even SEM) with the same formula style you already know:

::: {.box .analogy}
MCMC is like mapping a dark room by walking around it with a flashlight and noting where you spend most of your time. After thousands of steps, the places you visited most often are where the posterior is highest.

**Remember:** MCMC gives you thousands of draws from the posterior; summarize them as you did with `rbeta()`.
:::

```r
# Not run here: needs Stan installed
library(brms)
fit <- brm(help_intent ~ condition + (1 | school_id), data = survey)
```

When you use MCMC, check that the chains **converged** (an $\hat{R}$ value close to 1.00) and that you have enough effective draws.

::: {.box .worked}
**Problem.** You fit a Bayesian regression with 4 MCMC chains. The output shows $\hat{R}$ = 1.00 for the program effect and 1.15 for a school variance. What should you do?

1. $\hat{R}$ near 1.00 means the chains agree → the program effect is trustworthy.
2. $\hat{R}$ = 1.15 means the chains disagree for the school variance → not converged.
3. Fixes: run more iterations, use a more informative prior for the variance, or simplify the model.

**Answer:** Don't report the model until every $\hat{R}$ is below about 1.01.
:::

## Which should you use?

Both are legitimate; they answer slightly different questions.

::: {.box .analogy}
Frequentist and Bayesian approaches are like two maps of the same city: one shows the streets, one shows the subway. They describe the same place but answer slightly different questions.

**Remember:** frequentist asks "how surprising are these data if nothing's going on?"; Bayesian asks "given the data, how likely is each value?"
:::

| | Frequentist | Bayesian |
|---|---|---|
| Probability means | Long-run frequency | Degree of belief |
| Parameters are | Fixed, unknown | Uncertain, described by distributions |
| Main outputs | p-values, confidence intervals | Posteriors, credible intervals, Bayes factors |
| Prior information | Not used formally | Built in explicitly |
| Can support the null? | Not directly | Yes (Bayes factors, posteriors near 0) |
| Small samples | Relies on approximations | Priors help, but matter more |

Many researchers use both: a frequentist test because reviewers expect it, plus a Bayesian estimate for a more natural interpretation.

::: {.box .worked}
**Problem.** A pilot with 12 students finds a promising effect, and a previous meta-analysis gives a good guess about its size. A reviewer wants to know "how likely is it that the effect is positive?" Which approach fits?

1. Small sample + real prior information → a Bayesian analysis can use the meta-analysis as the prior.
2. "How likely is the effect positive?" is a direct probability question that a posterior answers and a p-value can't.

**Answer:** Bayesian, with a prior sensitivity check (also show a weakly informative prior) so readers see how much the conclusion depends on it.
:::

## Reading the output and writing it in APA 7





A Bayesian write-up answers different questions from a frequentist one, so it reports different numbers. The JARS-Quant standards include a separate module for Bayesian analyses (Appelbaum et al., 2018). At a minimum, describe the **priors** and why you chose them, say what software computed the posterior, and summarize the posterior with a central value and an interval.

| What your code produced | What it means | In APA |
|---|---|---|
| `a_post / (a_post + b_post)` | Posterior mean | Posterior mean = .25 |
| `qbeta(c(0.025, 0.975), …)` | 2.5th and 97.5th percentiles of the posterior | 95% credible interval [LL, UL] |
| `mean(delta > 0)` | Posterior probability that CRMHL is higher | A direct probability statement |
| `bf()` | Bayes factor comparing two models | *BF*~10~ = value |

Spell out "credible interval" the first time (some authors then use "CrI"), so readers don't mistake it for a confidence interval.

::: {.box .apa}
Using a flat Beta(1, 1) prior, the posterior mean share of control students who sought help was .25, 95% credible interval [.20, .30]. The posterior difference in help-seeking between CRMHL and control students averaged .14, 95% credible interval [.07, .22], and the posterior probability that CRMHL students sought help more often was > .999.
:::

::: {.box .mistake}
Don't write *p* for a posterior probability. *p* means a frequentist *p* value; a posterior probability should be described in words, as above.
:::

### What the numbers mean in plain words

::: {.box .meaning}
Here's each number from the Bayesian analysis, decoded:

| Number | Plain-English meaning |
|---|---|
| Posterior mean = .25 | Our best single guess is that about 25% of control-school students seek help. |
| 95% credible interval [.20, .30] | Given the data and the flat prior, there's a 95% probability the true share is between 20% and 30%. Unlike a confidence interval, you **can** say it this way. |
| Difference = .14 | CRMHL schools' help-seeking rate is about 14 **percentage points** higher. |
| P(CRMHL higher) > .999 | It's practically certain, given the data and prior, that CRMHL students seek help more often. |
:::

::: {.box .analogy}
A confidence interval is like a fishing net judged by how often that **kind** of net catches fish. A credible interval is like a weather forecast: "95% chance the temperature will be in this range." Only the forecast lets you talk about **this** range directly.

**Remember:** a credible interval is a direct probability statement; a confidence interval describes the method.
:::

::: {.box .readmore}
[van de Schoot et al. (2014)](https://doi.org/10.1111/cdev.12169) is a gentle introduction to Bayesian analysis without formulas, written for developmental researchers. It explains priors, how to interpret the results, and gives guidelines for reporting a Bayesian analysis.

**Use it to read:** the posterior summaries, credible intervals and priors in this chapter.
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist, 73*(1), 3–25. https://doi.org/10.1037/amp0000191

van de Schoot, R., Kaplan, D., Denissen, J., Asendorpf, J. B., Neyer, F. J., & van Aken, M. A. G. (2014). A gentle introduction to Bayesian analysis: Applications to developmental research. *Child Development, 85*(3), 842–860. https://doi.org/10.1111/cdev.12169

## Summary

- **Bayesian** inference treats probability as belief and updates it with data: **posterior ∝ likelihood × prior**.
- For proportions, a **Beta(a, b)** prior plus $y$ successes in $n$ gives a **Beta(a + y, b + n − y)** posterior.
- A **95% credible interval** contains the parameter with 95% probability, given data and prior.
- Simulating from posteriors lets you answer direct questions: P(effect > 0), P(effect > a meaningful size).
- **Priors** should be stated, justified and checked with a sensitivity analysis; they matter most with little data.
- **Bayes factors** compare how well hypotheses predicted the data and can support the null.
- Complex models use **MCMC** (brms, rstanarm); check convergence with $\hat{R}$.
