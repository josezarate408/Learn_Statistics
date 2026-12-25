## Page: Reporting partial correlations

:::: {.qpage}
::: {.qstep}
Report the plain correlation, the partial correlation, what you controlled for, and the degrees of freedom:

> Family support was weakly correlated with willingness to seek help, *r*(`r nrow(pd) - 2`) = `r nz(r_fw, 2)`, *p* = `r nz(cor.test(pd$family_support, pd$help_intent)$p.value, 3)`. After controlling for stigma, the relationship was no longer significant, partial *r*(`r nrow(pd) - 3`) = `r nz(rp_fw, 2)`, *p* = `r nz(p_p, 2)`.
:::

::: {.qstep}
- **What this means:** the sentence tells the reader the link existed, what you controlled for, and that it shrank.
- **Watch out:** a partial correlation still isn't proof of cause; it only removes the variables you measured and chose to control.
:::
::::

<details class="check"><summary>What extra detail does a partial correlation report need, compared with an ordinary correlation?</summary><div>Which variables were controlled for, and degrees of freedom reduced by one for each control variable.</div></details>

