## Page: A worked example by hand: Wilks's lambda

```{r h21, include=FALSE}
d21 <- na.omit(survey[, c("condition", "stigma_post", "mhl_post")])
set.seed(21); x21 <- rbind(d21[d21$condition == "control", ][sample(sum(d21$condition == "control"), 5), ], d21[d21$condition == "CRMHL", ][sample(sum(d21$condition == "CRMHL"), 5), ])
Y <- as.matrix(x21[, 2:3]); g <- x21$condition
gm <- colMeans(Y); m1 <- colMeans(Y[g == "control", ]); m2 <- colMeans(Y[g == "CRMHL", ])
W <- crossprod(scale(Y[g == "control", ], scale = FALSE)) + crossprod(scale(Y[g == "CRMHL", ], scale = FALSE))
B <- 5 * (tcrossprod(m1 - gm) + tcrossprod(m2 - gm))
L <- det(W) / det(W + B)
fm <- function(M) paste0("\\begin{bmatrix} ", f(M[1, 1], 2), " & ", f(M[1, 2], 2), " \\\\ ", f(M[2, 1], 2), " & ", f(M[2, 2], 2), " \\end{bmatrix}")
```

:::: {.qpage}
::: {.qstep}
MANOVA compares groups on **several outcomes at once**. With two outcomes, the "sums of squares" become 2 × 2 **matrices** (sums of squares and cross-products, SSCP): the diagonal holds each outcome's sum of squares, and the off-diagonal holds how the two outcomes vary **together**.

::: {.qstudy}
**Five control and five CRMHL students**, measured on stigma and knowledge at the end of the year.

```{r h21d}
x21 |> group_by(condition) |> summarise(stigma_post = mean(stigma_post), mhl_post = mean(mhl_post))   # group means on both outcomes
```
:::

**Within-groups SSCP (W):** each student's distances from their group's means, squared and cross-multiplied, summed:

$$W = `r fm(W)`$$

**Between-groups SSCP (B):** each group's mean distances from the grand means, times 5 students:

$$B = `r fm(B)`$$

**Wilks's lambda (Λ)** compares the "size" (determinant) of the within-groups matrix with that of the total:

$$\Lambda = \frac{|W|}{|W + B|} = \frac{`r f(det(W), 1)`}{`r f(det(W + B), 1)`} = `r f(L, 3)`$$

Λ is like the share of variation **not** explained by the groups, so smaller is better: Λ = `r f(L, 3)` means the groups account for about `r round((1 - L) * 100)`% of the combined variation in the two outcomes. (For a 2 × 2 matrix, the determinant is top-left × bottom-right − top-right × bottom-left.)

```{r h21r}
summary(manova(cbind(stigma_post, mhl_post) ~ condition, data = x21), test = "Wilks")
```

R's Wilks value matches; it also converts Λ to an approximate F test.
:::

::: {.qnote}
**Analogy:** judging two teams on both speed and strength at once. MANOVA looks at the whole picture, including whether fast players also tend to be strong, instead of judging each skill separately.
:::
::::
