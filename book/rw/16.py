R = {
2: """A <span class="k-no">straight line</span> (grey) keeps going forever.

- **The problem:** it predicts impossible chances: **below 0%** for students with little tutoring and **above 100%** for students with a lot.
- **The fix:** the <span class="k-yes">S-curve</span> (orange) bends so it always stays between 0% and 100%.""",
3: """So logistic regression fits an **S-curve** to the chance of "yes." To build that curve, it works with **odds**, which is the next page.""",
5: """Two ways to describe the same group:

- The <span class="k-chance">chance</span> (probability) compares the yeses with **everyone**: 1 out of 4 = **25%**.
- The <span class="k-odds">odds</span> compare the yeses with the **nos**: 1 yes for every 3 no = 1 ÷ 3 = **0.33**.""",
6: """Think of a team's **win–loss record**. "Won 25% of games" is the chance. "1 win for every 3 losses" is the odds. Same team, two ways to say it.

| Chance | Odds | In words |
|---|---|---|
| 25% | 0.33 | 1 yes for every 3 no |
| 50% | 1 | 1 yes for every 1 no (even) |
| 75% | 3 | 3 yes for every 1 no |

- **What this means:** odds of 1 = even; above 1 = more yeses than nos; below 1 = more nos.""",
9: """**Why does R bother with log odds?** Look at the ranges.

- <span class="k-chance">Chance</span> is stuck between 0% and 100%, and <span class="k-odds">odds</span> can't go below 0.
- <span class="k-log">Log odds</span> can be **any number**, positive or negative. **Why it helps:** on that scale a **straight line** works, just like ordinary regression (Chapter 14). R fits the straight line there, then bends it back into the S-curve for chances.""",
10: """That's why R's `Estimate` column is in log odds. You only need two things from it:

- its **sign**: plus = more likely, minus = less likely;
- `exp()`, to turn it into an odds ratio (next page).""",
15: """**Ana** goes to a CRMHL school; **Leo** goes to a control school. Same stigma (3), same family support.

**What R gives you first:** `conditionCRMHL` = **`r f(b["conditionCRMHL"])`** in log odds.

- **What this means:** plus, so CRMHL students are more likely to seek help. Control is the **reference group**, so the number compares CRMHL **with** control.""",
16: ("**Then translate to odds:** e^`r f(b[\"conditionCRMHL\"])`^ = **`r f(orr[\"conditionCRMHL\"])`**.\n\n- **What this means:** Ana's odds are Leo's odds **× `r f(orr[\"conditionCRMHL\"])`**, about `r round(100 * (orr[\"conditionCRMHL\"] - 1))`% higher, and that gives her the higher chance:", None),
17: """**Finally, translate to chances:** **`r pc(pp[1])`** for Leo versus **`r pc(pp[2])`** for Ana.

- **Why it helps:** this is the version people understand.
- **Watch out:** an odds ratio of `r f(orr["conditionCRMHL"])` does **not** mean "`r f(orr["conditionCRMHL"], 1)` times as likely." Ana's chance is about `r f(pp[2] / pp[1], 1)` times Leo's.""",
18: """Each odds ratio comes with a **95% confidence interval**: the range of odds ratios that fit the data. The key number is **1**.

- **What 1 means:** "no difference": the odds are multiplied by 1, so they don't change.""",
19: """- **If the interval doesn't touch 1:** the effect is statistically significant (p-value below .05).
- **If it crosses 1:** the data can't tell "more likely" from "less likely." """,
20: """Here CRMHL ([`r f(ci[2, 1])`, `r f(ci[2, 2])`]) and stigma ([`r f(ci[3, 1])`, `r f(ci[3, 2])`]) miss 1. Family support ([`r f(ci[4, 1])`, `r f(ci[4, 2])`]) crosses 1.

- **What this means:** the program and stigma clearly matter; we can't say family support does once the other two are in the model.""",
23: """**Move the threshold** and you trade one for the other.

- **What this means:** lower it and you catch more (recall up) but get more false alarms (precision down), like turning up a baby monitor.
- **The AUC** sums up every threshold at once: it's the chance the model ranks a random help-seeker above a random non-seeker. 0.5 is a coin flip and 1.0 is perfect; ours is **`r f(auc)`**. **What this means:** the model is better than guessing, but only modestly.""",
}
