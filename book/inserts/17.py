A = [
("A rose 0.7 hours; B rose 0.2", r"""
::: {.qformula}
$$DiD = (\bar{y}_{A,\text{after}} - \bar{y}_{A,\text{before}}) - (\bar{y}_{B,\text{after}} - \bar{y}_{B,\text{before}})$$

| Symbol | Means | Here |
|---|---|---|
| $\bar{y}_{A}$ | average in the group that got the change | 6.8 → 7.5 |
| $\bar{y}_{B}$ | average in the comparison group | 6.9 → 7.1 |
| $DiD$ | difference-in-differences: extra change in A | 0.7 − 0.2 = 0.5 hours |
:::
"""),
("**ANCOVA** adds the **before** score", r"""
::: {.qformula}
$$\text{stigma}_{\text{after}} = b_0 + b_1\,\text{CRMHL} + b_2\,\text{stigma}_{\text{before}} + e$$

| Symbol | Means | Here |
|---|---|---|
| $b_1$ | program effect, comparing students with the same before score | `r f(c2[1])` |
| $b_2$ | how much the before score predicts the after score | |
| $e$ | leftover noise, smaller once the before score is in | SE `r f(c1[2], 3)` → `r f(c2[2], 3)` |
:::
"""),
]
