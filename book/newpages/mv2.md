## Page: Theory of MANOVA: matrices and the test statistic

:::: {.qpage}
::: {.qstep}
**Introduction to matrices.** A **matrix** is a grid of numbers handled as one object. A correlation matrix is one example. MANOVA uses **SSCP matrices** (sums of squares and cross-products):

- the **diagonal** holds each outcome's sum of squares (its spread), exactly as in ANOVA;
- the **off-diagonal** cells hold cross-products: how two outcomes vary **together**.
:::

::: {.qstep}
**Some important matrices.** Fit the MANOVA and look at its two key matrices:

```{r n21_fit}
mv <- manova(Y ~ grp, data = md)
round(summary(mv)$SS$grp, 1)        # H: the model (between-group) SSCP
round(summary(mv)$SS$Residuals, 0)  # E: the error (within-group) SSCP
```

- **H** (hypothesis) is the between-group version of SS~M~; **E** (error) is the within-group version of SS~R~.
- **What this means:** just as F compares SS~M~ with SS~R~, MANOVA compares H with E.
:::

::: {.qstep}
**The principle of the MANOVA test statistic.** You can't divide one matrix by another, so MANOVA uses the matrix equivalent: **HE^−1^**. Its **eigenvalues** summarize how big the group differences are along each underlying dimension (a **variate**: a weighted combination of the outcomes).

```{r n21_eig}
Re(eigen(solve(summary(mv)$SS$Residuals) %*% summary(mv)$SS$grp)$values)
```

- **What this means:** one large eigenvalue (`r f(Re(eigen(solve(summary(mv)$SS$Residuals) %*% summary(mv)$SS$grp)$values)[1], 3)`) and two near zero: the groups differ along essentially **one** combination of the outcomes.
- **Calculating MANOVA by hand** means building H and E from each person's deviations, exactly as above; R does the arithmetic.
:::
::::

<details class="check"><summary>What does the off-diagonal of an SSCP matrix capture?</summary><div>How pairs of outcomes vary together (their cross-products), which ANOVA ignores.</div></details>

