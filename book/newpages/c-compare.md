## Page: Comparing correlations

:::: {.qpage}
::: {.qstep}
**Why compare correlations?** Sometimes the question isn't "is there a relationship?" but "is the relationship **stronger** in one place than another?" Two correlations always differ a little by chance, so we need a test.

**Comparing independent rs.** Is the stigma–willingness link the same in CRMHL and control schools? They're **different students**, so the two correlations are independent.

```{r n05_ind}
by_cond <- cd |>
  group_by(condition) |>
  summarise(r = cor(stigma_post, help_intent), n = n())    # r and n in each condition
by_cond
r_by <- setNames(by_cond$r, by_cond$condition); n_by <- setNames(by_cond$n, by_cond$condition)
psych::r.test(n = n_by[["control"]], r12 = r_by[["control"]], n2 = n_by[["CRMHL"]], r34 = r_by[["CRMHL"]])
```

**Reading the code:** `split(cd, cd$condition)` splits the data into a control part and a CRMHL part; `sapply(..., function(x) cor(...))` computes the correlation inside each part. `table()` counts the students in each condition. `psych::r.test()` then tests whether the two correlations differ, given each one's sample size (`n`, `n2`) and value (`r12`, `r34`).

- **What this means:** `r f(r_by[["control"]])` in control and `r f(r_by[["CRMHL"]])` in CRMHL. The test (which uses Fisher's z) gives z = `r f(psych::r.test(n = n_by[["control"]], r12 = r_by[["control"]], n2 = n_by[["CRMHL"]], r34 = r_by[["CRMHL"]])$z)`, p-value = `r f(psych::r.test(n = n_by[["control"]], r12 = r_by[["control"]], n2 = n_by[["CRMHL"]], r34 = r_by[["CRMHL"]])$p, 2)`: no evidence they differ.
- **Why it helps:** the relationship holds about equally in both kinds of school.
:::

::: {.qstep}
**Comparing dependent rs.** "Dependent" here means the two correlations are connected, because they come from the same people. Does willingness go more with stigma or with mental health knowledge? Both correlations come from the **same students**, and they share a variable (willingness), so they're linked.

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

