A = [
("Two factors at once", """
Think of a plant experiment: some plants get fertilizer and some don't, and some sit in sun and some in shade. Two dials, four combinations. A two-way design lets you study both dials at once and see whether they work together.

**Remember:** factorial design = every combination of two (or more) factors.
"""),
("What an interaction looks like", """
Fertilizer helps a lot in the sun but barely helps in the shade. That's an **interaction**: the effect of one dial depends on where the other dial is set. On an interaction plot, it shows up as lines that aren't parallel.

**Remember:** interaction = "it depends"; non-parallel lines.
"""),
("The model", """
Back to the variation pie. In a two-way ANOVA the explained part is cut into three slices: one for each factor (the main effects) and one for their teamwork (the interaction).

**Remember:** two-way ANOVA = main effect A + main effect B + A × B interaction + noise.
"""),
("Effect sizes", """
Partial η² is like judging each player's contribution after setting aside what the other players did: each effect's slice, compared with the slice it shares with the unexplained noise only.

**Remember:** partial η² = effect SS ÷ (effect SS + error SS).
"""),
("Unbalanced designs", """
When cell sizes differ, the two factors overlap a little, like two friends who both helped carry a couch. Who gets credit for the shared lifting depends on how you count. Type I counts in order (whoever is listed first gets the shared part); Type II gives each factor credit only for what it did beyond the other.

**Remember:** with unequal cell sizes, use Type II tests (`car::Anova`) so the order doesn't matter.
"""),
("Following up", """
A significant interaction says "it depends." Simple effects answer "depends how?" They're like checking the fertilizer's effect separately in the sunny bed and in the shady bed.

**Remember:** simple effects = the effect of one factor at each level of the other.
"""),
("Getting the data into long format", """
It's the gradebook again (Chapter 4): instead of one row per student with three columns of scores, write one line per measurement, like a diary entry: "student 12, before, 3.5."

**Remember:** repeated measures need long data: one row per person per time.
"""),
("A mixed design", """
Think of a diet study where everyone is weighed every month (within-subjects: time) but half the people are on each diet (between-subjects: diet). The key question isn't "did weight change?" but "did weight change **differently** on the two diets?"

**Remember:** mixed design = within (time) + between (group); look at the interaction.
"""),
("Sphericity", """
Sphericity asks that every pair of time points be about equally "wobbly" in how people change. If one stretch of time is much more unpredictable than the others, the regular F test becomes too trigger-happy, and the Greenhouse–Geisser correction calms it down.

**Remember:** sphericity violated → use the Greenhouse–Geisser correction.
"""),
("When assumptions fail: the Friedman test", """
Friedman is the finishing-places idea applied over time: within each student, rank their three scores 1st, 2nd and 3rd, then see whether one time point keeps coming out on top.

**Remember:** Friedman = rank-based repeated-measures test.
"""),
]
