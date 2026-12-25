A = [
("Even if nothing is real, 16 tries give", r"""
::: {.qformula}
$$P(\text{at least one false alarm}) = 1 - (1 - \alpha)^k$$

| Symbol | Means | Here |
|---|---|---|
| $\alpha$ | false-alarm rate per test | 0.05 |
| $k$ | number of analyses tried | 16 |
| result | chance at least one "works" by luck | 1 − 0.95¹⁶ = 0.56 |
:::
"""),
("**Absolute vs relative.**", r"""
::: {.qformula}
$$ARR = p_c - p_t, \qquad RRR = \frac{p_c - p_t}{p_c}, \qquad NNT = \frac{1}{ARR}$$

| Symbol | Means | Here |
|---|---|---|
| $p_c$ | rate in the control group | 0.02 |
| $p_t$ | rate in the program group | 0.01 |
| $ARR$ | absolute risk reduction | 0.01 (1 point) |
| $RRR$ | relative risk reduction | 0.50 ("halved") |
| $NNT$ | number needed to treat to prevent one case | 100 |
:::
"""),
]
