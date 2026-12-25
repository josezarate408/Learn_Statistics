## Page: How to report factor analysis

:::: {.qpage}
::: {.qstep}
Report the decisions **and** the results: method, rotation, how you chose the number of factors, the suitability checks, the loadings (usually in a table) and the variance explained.

> An exploratory factor analysis (maximum likelihood, oblimin rotation) was conducted on the 12 attitude items. Sampling adequacy was acceptable (KMO = `r nz(KMO(att)$MSA, 2)`) and Bartlett's test was significant, χ²(66) = `r f(cortest.bartlett(cor(att), n = nrow(att))$chisq, 0)`, *p* < .001. Parallel analysis and the scree plot supported three factors, which together explained `r pc(sum(efa$Vaccounted["Proportion Var", ]), 0)` of the variance. All items loaded above .40 on their intended factor (Stigma, Openness to help and Peer support) with no cross-loadings above .30. The factors were modestly correlated (|*r*| = `r nz(min(abs(efa$Phi[lower.tri(efa$Phi)])), 2)` to `r nz(max(abs(efa$Phi[lower.tri(efa$Phi)])), 2)`).
:::
::::

<details class="check"><summary>Name three decisions a factor analysis write-up should report.</summary><div>For example: the extraction method, the rotation, and how the number of factors was chosen.</div></details>

