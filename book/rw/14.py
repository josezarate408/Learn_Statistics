R = {
2: """The cloud slopes **downhill**: more stigma, less willingness. The **correlation** sums it up: r = `r f(r1)`.

- **What the sign means:** minus = the two move in opposite directions.
- **What the size means:** 0 = no link, ±1 = a perfect line. `r f(r1)` is a moderate link.""",
3: """- **The problem:** correlation only says *how tightly* the two move together.
- **Why regression helps:** it says *how much* willingness changes for each point of stigma, and lets you **predict**.""",
5: """The **best** line is the one whose misses are as small as possible overall: it makes the **sum of the squared residuals** as small as it can be.

- **What this means:** no other straight line fits these dots better.
- **Why squared?** So misses above and below the line both count, and big misses count extra. That's why it's called **least squares**.""",
6: ("For all `r nrow(d)` students, R finds the line: **predicted willingness = `r f(co1[1])` + (`r f(co1[2])` × stigma)**. The **slope** is **`r f(co1[2])`**.", None),
7: ("Meet **Maria** (stigma 2), **Jay** (3) and **Sam** (4). Each extra point of stigma **adds `r f(co1[2])`** to predicted willingness: the same step every time, like walking down a hill.\n\n- **What this means:** a student with 1 more point of stigma is predicted to be `r f(abs(co1[2]))` points **less** willing to seek help.\n- **Why it helps:** one number describes the whole relationship, in the outcome's own units.", None),
9: """The **intercept** (`r f(co1[1])`) is the predicted willingness when stigma is **0**.

- **The problem:** stigma runs from 1 to 5, so 0 is impossible here.
- **What this means:** the intercept just anchors where the line starts; don't interpret it on its own.""",
10: """To **predict**, plug in a value. A student with stigma 2.5: `r f(co1[1])` + (`r f(co1[2])` × 2.5) = **`r f(p1f(2.5))`**. In R: `predict(fit, newdata = data.frame(stigma_post = 2.5))`.

- **What this means:** a typical student with stigma 2.5 would score about `r f(p1f(2.5), 1)` on willingness.""",
11: """- **Watch out:** real students scatter around that prediction. A prediction is a typical value, not a promise for one person. Page 8 shows how wide the scatter is.""",
12: """Add family support and condition: **multiple regression**.

- **What this means:** each slope now compares students who are **alike on everything else** in the model.
- **Why it helps:** it's a fairer comparison, like comparing apples with apples.""",
13: """The stigma slope shrinks from `r f(co1[2])` to **`r f(co2["stigma_post"])`**.

- **What this means:** part of the first slope was really about the program. Students with more stigma were more often in control schools, so holding condition constant takes that piece out.""",
14: """**Ana** (CRMHL) and **Leo** (control) have the same stigma (3) and family support. `conditionCRMHL` = **`r f(co2["conditionCRMHL"])`**.

- **What this means:** Ana is predicted to be `r f(co2["conditionCRMHL"])` points more willing: `r f(p2f(3, "CRMHL"))` versus `r f(p2f(3))`.
- **Why control matters here:** control is the **reference group**, so the coefficient compares CRMHL **with** control.""",
18: """For all `r nrow(d)` students: misses from the mean = `r f(ssm, 0)`; misses from the line = `r f(ssf, 0)`. R² = (`r f(ssm, 0)` − `r f(ssf, 0)`) ÷ `r f(ssm, 0)` = **`r f(1 - ssf / ssm)`**

- **What this means:** the line cuts the squared misses by **`r round(100 * (1 - ssf / ssm))`%**. Stigma explains about `r round(100 * (1 - ssf / ssm))`% of why students differ in willingness.
- **Why it helps:** it says how much of the story the model tells, and how much it leaves out.""",
19: """**Is that more than luck?** The **F-test** at the bottom of `summary()` asks whether the model beats the mean alone. Here its p-value is below .001.

- **With three predictors**, R² rises to `r f(summary(fit2)$r.squared)`.
- **Watch out:** R² always rises when you add predictors, even useless ones. Use **adjusted R²** to compare models with different numbers of predictors.""",
}
