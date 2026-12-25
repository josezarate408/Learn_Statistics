R = {
1: """Towns that send more firefighters to a fire have more damage. Do firefighters cause damage?

- **What's really going on:** **bigger fires** bring more firefighters **and** cause more damage.
- **The lesson:** two things moving together doesn't mean one causes the other.""",
4: ("Compare tutored with untutored students and tutoring **looks** like it adds points. Now compare students with the **same motivation**:", "- **What this means:** the \"effect\" vanishes. Motivation was doing all the work.\n- **The lesson:** that's **confounding**: a hidden cause makes a fake effect."),
6: """What to do with each shape:

- **Confounder** (causes both): **adjust** for it. **Why:** otherwise it creates a fake effect.
- **Mediator** (the path from X to Y): **don't** adjust if you want X's total effect. **Why:** you'd erase the very thing you're measuring.
- **Collider** (caused by both): **never** adjust for it. **Why:** doing so creates a fake link (next page).""",
8: """Among admitted students, a strong **negative** link appears.

- **What this means:** to get in with a low test score you needed a great essay, and vice versa.
- **The lesson:** selecting on "admitted" (the collider) created a link that doesn't exist among all applicants.""",
9: """Flip a coin to decide who gets the program, and **every** confounder (motivation, family, even things you never measured) is balanced on average.

- **Why it helps:** any difference afterward can be credited to the program. That's why the CRMHL study **randomly** assigned schools.""",
10: """With randomization, the simple difference estimates the causal effect: CRMHL lowered stigma by `r f(abs(c1[1]))` points.

- **What this means:** we can say the program **caused** the drop, not just that the two go together.""",
11: ("**ANCOVA** adds the **before** score to the model.\n\n- **What this means:** it doesn't fix bias (randomization already did that); it reduces **noise**.", "- **Why it helps:** a similar estimate, with a **narrower** interval."),
13: """A rose 0.7 hours; B rose 0.2 (what would have happened anyway). Effect ≈ 0.7 − 0.2 = **0.5 hours**.

- **What this means:** the later start time added about half an hour of sleep.
- **Watch out:** this assumes both schools would otherwise have changed in parallel.""",
15: """In World War II, planes came back with bullet holes in some places. Should armor go there? No: the planes hit **elsewhere** never came back to be counted.

- **What this means:** that's **survivorship bias**: you only see who made it through.
- **The lesson:** always ask **who's missing**.""",
16: ("1,000 students get a stigma survey; half are high-stigma. Low-stigma students respond 80% of the time, high-stigma students only 40%:", "- **What this means:** the people who answered look less stigmatized than students really are. That's **non-response bias**."),
}
