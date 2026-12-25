R = {
2: """Why not run two separate studies?

- **Why it helps:** a factorial design answers a third question for free: **does tutoring help some students more than others?** That's called an **interaction**.""",
5: """How to read the lines:

- **Parallel lines** (left): tutoring adds the same 10 points for everyone. **What this means:** no interaction.
- **Lines that converge or cross** (middle, right): the effect of tutoring **depends on** who you are. **What this means:** an interaction.""",
7: """The lines are nearly **parallel**.

- **What this means:** the program adds about `r f(cm["CRMHL", "continuing-gen"] - cm["control", "continuing-gen"])` points for continuing-generation students and `r f(cm["CRMHL", "first-gen"] - cm["control", "first-gen"])` for first-generation students: a similar boost for both.""",
8: """The ANOVA table agrees:

- **Condition:** F(1, `r tb$Df[4]`) = `r f(tb[["F value"]][1])`, p-value `r pf(tb[["Pr(>F)"]][1])`. **What this means:** the program matters.
- **Family background:** F = `r f(tb[["F value"]][2])`, p-value `r pf(tb[["Pr(>F)"]][2])`. **What this means:** no clear difference between first-gen and continuing-gen students overall.
- **Interaction:** F = `r f(tb[["F value"]][3])`, p-value `r pf(tb[["Pr(>F)"]][3])`. **What this means:** no evidence the program works differently for the two groups.""",
9: """**The problem:** real cells rarely have equal numbers of students. Then the **order** you list factors in `aov()` changes the answer, because it uses "Type I" sums of squares.

- **The fix:** use `car::Anova(..., type = 2)`, which doesn't care about order.""",
10: """**If the interaction is significant**, don't stop at the main effects: they'd hide the real story.

- **What to do instead:** test **simple effects**, the effect of one factor **within each level** of the other. `emmeans` does this: "the program's effect for first-gen students" and "for continuing-gen students," separately.""",
11: """We measured stigma **before**, **after** and **6 months later** for the same `r nrow(wide)` students.

- **What this means:** each student is their own comparison, just like the paired t-test.
- **Why it helps:** the big differences between people drop out, so changes over time are easier to see.""",
14: """CRMHL stigma went `r f(tm["CRMHL", 1])` → `r f(tm["CRMHL", 2])` → `r f(tm["CRMHL", 3])`. Control barely moved: `r f(tm["control", 1])` → `r f(tm["control", 2])` → `r f(tm["control", 3])`.

- **What this means:** the lines are **not** parallel: the two groups changed differently over time.""",
15: """The **condition × time** interaction is the key result: F = `r f(at["condition:time", "F"])`, p-value `r pf(at["condition:time", "Pr(>F)"])`.

- **What this means:** the change over time **depends on** the condition. Stigma fell after the program in CRMHL schools and mostly stayed down, while control schools stayed about the same.
- **Why it helps:** this is the direct test of "did the program change stigma, and did it last?" """,
}
