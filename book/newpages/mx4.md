## Page: Effect sizes, reporting and robust analysis

:::: {.qpage}
::: {.qstep}
**Calculating effect sizes** (how big each effect is, beyond whether it's significant). afex reports **generalized η²** (ges), designed to be comparable across between and within effects:

- condition × time: `r f(mt["condition:time", "ges"], 3)`; condition: `r f(mt["condition", "ges"], 3)`; time: `r f(mt["time", "ges"], 3)`.
- **What this means:** small numbers, because generalized η² counts all sources of spread, including the large differences between students. For the key comparisons, also report the differences between conditions at each time with their confidence intervals.
:::

::: {.qstep}
**Reporting the results of a mixed ANOVA:**

> A 2 (condition) × 2 (family background) × 3 (time) mixed ANOVA on stigma, with Greenhouse–Geisser corrections, showed a significant condition × time interaction, *F*(`r f(mt["condition:time", "num Df"], 2)`, `r f(mt["condition:time", "den Df"], 1)`) = `r f(mt["condition:time", "F"])`, *p* < .001, η²~G~ = `r nz(mt["condition:time", "ges"], 3)`. The conditions did not differ before the program, but CRMHL students reported lower stigma than control students afterwards and six months later (Holm-corrected *p*s < .001). No effect involving family background was significant (all *p*s > .08).
:::

::: {.qstep}
**Robust analysis for mixed designs.** If assumptions are badly broken:

- the **multilevel model** (previous page) already avoids sphericity; add robust standard errors if residual spreads differ;
- trimmed-mean methods (WRS2's `bwtrim()`; a trimmed mean drops a few of the most extreme scores before averaging) or the **bootstrap** (Chapter 26) avoid normality assumptions.
:::
::::

<details class="check"><summary>Why are generalized η² values often small in mixed designs?</summary><div>Because the denominator includes all sources of variation, including large differences between people.</div></details>

