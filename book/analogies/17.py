A = [
("Correlation is not causation (and why)", """
Towns with more firefighters at a fire tend to have more damage. Firefighters don't cause damage: bigger fires bring more firefighters **and** cause more damage. A correlation can come from X causing Y, Y causing X, a third thing causing both, or plain chance.

**Remember:** before you say "causes," rule out reverse direction, a third variable and chance.
"""),
("Confounding", """
Ice cream and drowning go up together because hot weather drives both. Hot weather is the **confounder**: it's connected to the "cause" and to the "outcome," so it builds a fake bridge between them.

**Remember:** a confounder affects both the supposed cause and the outcome.
"""),
("Manufacturing a fake effect", """
It's like a gym that advertises "our members are fitter than non-members." Of course they are: fit, motivated people are the ones who join. The gym may have done nothing.

**Remember:** when people choose their own treatment, the choosers may differ before anything happens.
"""),
("Adjusting for a confounder", """
Adjusting is comparing like with like: motivated tutored students with motivated untutored students, and unmotivated with unmotivated. It's comparing gym members with non-members **who exercise just as much**.

**Remember:** adjusting compares people who are alike on the confounder, but only for confounders you measured.
"""),
("Drawing causal diagrams", """
A causal diagram is a map of pipes carrying water (association). A **fork** (a common cause) lets water flow between two variables, so you block it by adjusting. A **chain** (X → M → Y) carries X's effect through M. A **collider** (X → C ← Y) is a closed valve; adjusting for it **opens** it and creates a fake flow.

**Remember:** adjust for forks; don't adjust for colliders or for the middle of a chain you want to keep.
"""),
("Collider bias in action", """
Think of Hollywood actors: talent and good looks seem negatively related among famous actors. In the general public they're unrelated, but to become famous you usually need at least one, so among the famous, those with less of one tend to have more of the other. Selecting on a collider creates the pattern.

**Remember:** selecting or adjusting on a common result of two variables can invent a relationship.
"""),
("Randomization: the gold standard", """
Randomization is the coin flip at recess again: talent, motivation and everything you **didn't** measure get spread evenly across the teams. It's the only method that deals with confounders you never thought of.

**Remember:** random assignment cuts every arrow into the treatment, even the invisible ones.
"""),
("ANCOVA: adjusting for the baseline", """
Imagine judging a diet by people's final weight alone. People started at very different weights, so that's noisy. Judging by each person's final weight **given** where they started removes that noise and sharpens the comparison.

**Remember:** in a randomized study, adjusting for the pre-test reduces noise, not bias.
"""),
("When you can't randomize", """
Natural experiments are like finding a coin flip that nature already did: a lottery for school places, a birthday cutoff for kindergarten. Researchers look for these "as if random" splits when they can't flip the coin themselves.

**Remember:** without randomization, look for designs that mimic it, and name the assumptions you're making.
"""),
("Biases in the data itself", """
Survivorship bias is the classic story of studying airplanes that came back from battle with bullet holes. The holes show where a plane **can** be hit and survive; the planes hit elsewhere never made it back to be counted.

**Remember:** ask who's missing from your data before you trust what's there.
"""),
]
