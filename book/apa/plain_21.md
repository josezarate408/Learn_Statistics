### What the numbers mean in plain words

::: {.box .analogy}
An indirect effect is a **relay race**. The program hands the baton to stigma (path *a*), and stigma hands it to willingness (path *b*). The indirect effect, *a* × *b*, is how far the baton travels through that route. The direct effect, *c*, is the program's effect through every other route.

**Remember:** indirect = *a* × *b*; two negatives multiply to a positive.
:::

::: {.box .meaning}
Here's each number from this chapter's models, decoded:

| Number | Plain-English meaning |
|---|---|
| α = `r nz(al21)` | The four stigma items agree well with each other; most of the variation in the total score is consistent signal rather than noise. |
| Loadings `r nz(min(ld21))`–`r nz(max(ld21))` | Each item tracks the hidden "stigma" factor fairly strongly and about equally. |
| CFI = `r f(fm21["cfi"])`, RMSEA = `r nz(fm21["rmsea"])` | The one-factor model reproduces the pattern of item correlations very well. |
| *a* = `r f(pe21["a", "est"])` | Being in a CRMHL school goes with latent stigma `r f(abs(pe21["a", "est"]))` units **lower**. |
| *b* = `r f(pe21["b", "est"])` | Each 1-unit **increase** in latent stigma goes with willingness `r f(abs(pe21["b", "est"]))` points **lower**, for students in the same condition. |
| Indirect = `r f(pe21["indirect", "est"])` | *a* × *b* = (`r f(pe21["a", "est"])`) × (`r f(pe21["b", "est"])`) = `r f(pe21["indirect", "est"])`. The program raised willingness by about `r f(pe21["indirect", "est"])` points **by lowering stigma**. Positive because lowering something harmful helps. |
| Direct = `r f(pe21["c", "est"])` | The program also raised willingness by about `r f(pe21["c", "est"])` points through routes other than stigma. |
| Pooled *b* = `r f(pl21$estimate[2])` (multiple imputation) | Read like any regression coefficient: CRMHL students were about `r f(pl21$estimate[2])` points more willing, with the missing answers accounted for. |
:::

::: {.box .mistake}
Latent variables have no natural units. "One unit of latent stigma" is set by the first item's scale (lavaan fixes the first loading to 1), so describe *a* and *b* as directions and relative sizes, and lean on the indirect effect, which is in willingness points.
:::
