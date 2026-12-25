A = [
("The **population** is everyone you want conclusions about", r"""
::: {.qformula}
$$\bar{x} \text{ estimates } \mu, \qquad s \text{ estimates } \sigma, \qquad \hat{p} = \frac{x}{n} \text{ estimates } p$$

| Symbol | Means | Sample or population? |
|---|---|---|
| $\bar{x}$, $s$, $\hat{p}$ | sample mean, sample SD, sample proportion (Latin letters) | **sample**: you calculate them |
| $\mu$, $\sigma$, $p$ | "mu," "sigma," p: the true mean, SD and proportion (Greek letters) | **population**: unknown, estimated |
| $x$ | number of "yes" answers | e.g., students who sought help |
| $n$ | sample size | |
:::
"""),
("Darts again.", r"""
::: {.qformula}
$$\text{estimate} = \text{truth} + \text{bias} + \text{random error}$$

| Symbol | Means | Fix |
|---|---|---|
| truth | the population value you want | (the bullseye) |
| bias | a systematic miss in one direction | better design, not more data |
| random error | luck of the draw; shrinks as *n* grows | bigger sample |
:::
"""),
]
