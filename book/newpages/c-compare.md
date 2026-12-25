## Page: Comparing correlations

:::: {.qpage}
::: {.qstep}
**Comparing independent rs.** Is the stigma–willingness link the same in CRMHL and control schools? They're **different students**, so the two correlations are independent.

```{r n05_ind}
r_by <- sapply(split(cd, cd$condition), function(x) cor(x$stigma_post, x$help_intent))
n_by <- table(cd$condition)
round(r_by, 2)
psych::r.test(n = n_by[["control"]], r12 = r_by[["control"]], n2 = n_by[["CRMHL"]], r34 = r_by[["CRMHL"]])
```

- **What this means:** `r f(r_by[["control"]])` in control and `r f(r_by[["CRMHL"]])` in CRMHL. The test (which uses Fisher's z) gives z = `r f(psych::r.test(n = n_by[["control"]], r12 = r_by[["control"]], n2 = n_by[["CRMHL"]], r34 = r_by[["CRMHL"]])$z)`, p-value = `r f(psych::r.test(n = n_by[["control"]], r12 = r_by[["control"]], n2 = n_by[["CRMHL"]], r34 = r_by[["CRMHL"]])$p, 2)`: no evidence they differ.
- **Why it helps:** the relationship holds about equally in both kinds of school.
:::

::: {.qstep}
**Comparing dependent rs.** Does willingness go more with stigma or with mental health knowledge? Both correlations come from the **same students**, and they share a variable (willingness), so they're linked.

```{r n05_dep}
r_sw <- cor(cd$stigma_post, cd$help_intent)   # stigma–willingness
r_kw <- cor(cd$mhl_post, cd$help_intent)      # knowledge–willingness
r_sk <- cor(cd$stigma_post, cd$mhl_post)      # stigma–knowledge
psych::r.test(n = nrow(cd), r12 = abs(r_sw), r13 = r_kw, r23 = -r_sk)
```

- **What this means:** the stigma link (`r f(r_sw)`) and the knowledge link (`r f(r_kw)`) are almost equally strong in size, and the test (t = `r f(psych::r.test(n = nrow(cd), r12 = abs(r_sw), r13 = r_kw, r23 = -r_sk)$t)`) finds no difference.
- **Note:** we compared their **sizes**, so we flipped stigma's sign; the code uses `abs()` and `-r_sk` to do that.
:::
::::

<details class="check"><summary>You compare the correlation between sleep and grades in grade 6 students with the same correlation in grade 8 students. Independent or dependent rs?</summary><div>Independent, because the two correlations come from different students.</div></details>

