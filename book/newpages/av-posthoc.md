## Page: Post hoc procedures

:::: {.qpage}
::: {.qstep}
**Where we are.** The ANOVA said "yes, at least one group is different" (a significant F). But it didn't say **which** groups. We have four groups, so there are six possible pairs to compare:

- control continuing-gen vs control first-gen
- control continuing-gen vs CRMHL continuing-gen
- … and four more pairs like these.

A **post hoc test** compares those pairs. "Post hoc" is Latin for **"after this"**: you run these tests **after** the ANOVA, when you had no specific prediction about which pairs would differ.

**Think of it like…** a smoke alarm. The ANOVA is the alarm: it tells you there's smoke somewhere in the house. Post hoc tests walk from room to room to find the fire.
:::

::: {.qstep}
**The problem: many tests pile up false alarms.** Each test at the .05 level has a 5% chance of a **false alarm** (a Type I error: calling a difference real when it's just luck). Run one test and you accept a 5% risk. Run six, and the risks add up:

- chance of **no** false alarm in one test = 0.95
- chance of no false alarm in six tests = 0.95 × 0.95 × 0.95 × 0.95 × 0.95 × 0.95 ≈ 0.74
- so the chance of **at least one** false alarm ≈ 1 − 0.74 = **0.26**, or about 26%.

**Think of it like…** buying lottery tickets. One ticket rarely wins. Buy six and your chance of "winning" (here, a false alarm) goes way up.

- **What this means:** if you test every pair at .05 with no correction, about one study in four would report a "difference" that isn't there.
:::

::: {.qstep}
**The fix: make each test stricter.** Post hoc methods raise the bar for each pair so that the risk across **all** the pairs stays near 5%. They do it by **adjusting** the p-values: making each one bigger so it can still be compared with .05.

- **Bonferroni:** the simplest. Multiply each p-value by the number of tests (here 6). A pair with p = .02 becomes .12: no longer significant.
- **Holm:** a smarter version of Bonferroni. It sorts the p-values from smallest to largest and multiplies the smallest by 6, the next by 5, then 4, and so on. It protects just as well but misses fewer real differences, so it's a good default.
- **Tukey's HSD** ("honestly significant difference"): built specially for comparing every pair of group means. Best when groups have similar spreads and sizes.
- **Games–Howell:** like Tukey, but safe when the groups have **different spreads or sizes**.

**The trade-off.** A stricter test raises fewer false alarms but **misses** more real differences (a Type II error). Every method picks a balance between the two. A **conservative** test leans toward caution; a **liberal** test leans toward finding things.
:::

::: {.qstep}
**Which one should you use?**

| Your situation | Use |
|---|---|
| Comparing every pair, groups have similar spreads and sizes | **Tukey's HSD** |
| Comparing every pair, spreads or group sizes differ | **Games–Howell** |
| Only a few comparisons, or a mix of tests | **Holm** (or Bonferroni if you want the simplest) |
| You predicted specific comparisons **before** seeing the data | Not post hoc: use **planned contrasts** (the previous pages) |
:::

::: {.qstep}
**Post hoc tests in R.** `pairwise.t.test()` runs a t-test for every pair and adjusts the p-values:

```{r n13_bonf}
pairwise.t.test(survey$help_intent, survey$group, p.adjust.method = "holm")
```

**How to read it:** it's a grid. Find one group along the side and another along the top; the number where they meet is the **adjusted p-value** for that pair.

- **What this means:** the pairs below .05 are all **CRMHL vs control** pairs. Within each condition, first-gen and continuing-gen students don't differ.
- **In plain words:** the program made the difference; family background didn't.
:::
::::

<details class="check"><summary>You compare 4 pairs and one has p = .03 before any correction. With Bonferroni, is it still significant?</summary><div>No. Bonferroni multiplies it by the number of tests: .03 × 4 = .12, which is above .05.</div></details>

<details class="check"><summary>Your four groups have quite different sizes and spreads. Which post hoc test fits best?</summary><div>Games–Howell, which doesn't assume equal spreads or group sizes.</div></details>
