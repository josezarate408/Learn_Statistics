A = [
("The question ANOVA asks", """
Imagine three classrooms with different teaching methods. Instead of running a separate test for every pair of classrooms (and buying extra lottery tickets for false alarms), ANOVA asks one big question first: "Is there any difference among these classrooms at all?"

**Remember:** ANOVA asks one question about all the groups at once: do any of the means differ?
"""),
("Splitting the variability", """
Think of why people's commute times differ. Part of it is **which neighborhood** they live in (between groups), and part is personal stuff within a neighborhood: when they leave, which route they take (within groups). ANOVA splits all the variation into those two piles.

**Remember:** total variation = between groups (the explained part) + within groups (the noise).
"""),
("The F ratio", """
F is the concert idea from Chapter 10 again. The between-groups mean square is your friend's voice (how different the groups are), and the within-groups mean square is the crowd noise (how much people differ inside each group). F is how many times louder the voice is than the crowd.

**Remember:** F = between-groups variation ÷ within-groups variation. Near 1 = just noise.
"""),
("Effect size: eta squared", """
Think of η² as the share of a pie. The whole pie is all the variation in scores. η² is the slice explained by which group people are in. A slice of 0.06 means groups explain 6% of why scores differ.

**Remember:** η² = the share of the variation explained by the groups.
"""),
("Which groups differ?", """
A significant F is like a teacher saying "someone in this room took my stapler." It tells you it happened, not who did it. Follow-up comparisons find out which groups differ.

**Remember:** F says "some means differ"; follow-ups say which ones.
"""),
("Post hoc comparisons", """
Tukey's HSD is like checking every pair of suspects but raising the bar of evidence, because the more people you question, the more likely someone looks guilty by chance.

**Remember:** post hoc = compare every pair, with a correction for the number of comparisons.
"""),
("Planned contrasts", """
A planned contrast is like a detective who arrives with one specific suspect in mind and checks just that lead. Asking one focused question, decided in advance, gives more power than interviewing everyone.

**Remember:** a contrast tests one question decided before seeing the data; its weights add up to zero.
"""),
("Assumptions", """
ANOVA's assumptions are the same warranty conditions as the t-test's: independent observations, roughly normal data within groups, and similar spreads. When spreads differ a lot, Welch's ANOVA is the version whose warranty still holds.

**Remember:** unequal spreads → Welch's ANOVA; strong skew in small groups → Kruskal–Wallis.
"""),
("ANOVA is a special case of regression", """
ANOVA, the t-test and regression are like a car, an SUV and a truck from the same factory: different bodies, same engine underneath. They're all the "general linear model."

**Remember:** t-test, ANOVA and regression share one engine; with two groups, F = t².
"""),
]
