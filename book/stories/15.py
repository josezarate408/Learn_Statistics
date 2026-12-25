A = [
("A real two-way ANOVA@@That last result matters for equity research", r"""
```{r st15a, include=FALSE}
cm15s <- with(survey, tapply(help_intent, list(condition, fg), mean, na.rm = TRUE))
```

**Meet two pairs of students.** Pair 1: two continuing-generation students, one in a CRMHL school, one in a control school. The CRMHL student is about `r f(cm15s["CRMHL", "continuing-gen"] - cm15s["control", "continuing-gen"])` points more willing. Pair 2: two first-generation students, one in each kind of school. The CRMHL student is about `r f(cm15s["CRMHL", "first-gen"] - cm15s["control", "first-gen"])` points more willing.

**What "no interaction" means:** the program's boost is about the same size in both pairs (`r f(cm15s["CRMHL", "continuing-gen"] - cm15s["control", "continuing-gen"])` vs `r f(cm15s["CRMHL", "first-gen"] - cm15s["control", "first-gen"])`). If the boost were big for one pair and tiny for the other, that would be an interaction: "it depends on who you are."

**Picture it:** a fertilizer that makes plants grow about the same extra amount whether they're in the sun or the shade. No interaction means the fertilizer works the same everywhere.

**In plain words:** the program raised willingness to seek help by a similar amount for first-generation and continuing-generation students.
"""),
("A mixed design@@The **condition:time** interaction is clearly significant", r"""
```{r st15b, include=FALSE}
tm15s <- with(long, tapply(stigma, list(condition, time), mean))
```

**Meet Maria and Jay.** Maria is in a CRMHL school, Jay in a control school, and both were measured three times. A typical CRMHL student's stigma went `r f(tm15s["CRMHL", 1])` → `r f(tm15s["CRMHL", 2])` → `r f(tm15s["CRMHL", 3])` (before, after, 6 months). A typical control student's went `r f(tm15s["control", 1])` → `r f(tm15s["control", 2])` → `r f(tm15s["control", 3])`.

**What the interaction means:** the two students' paths over time are different. Maria's stigma dropped after the program and mostly stayed down; Jay's barely moved. "Condition × time" asks whether the change over time **depends on** the condition, and here it does.

**Picture it:** two people tracking their weight over a year, one who started an exercise program and one who didn't. What matters isn't where they started but whether their lines move differently.

**In plain words:** stigma fell after the program in CRMHL schools and stayed lower six months later, while it stayed about the same in control schools.
"""),
]
