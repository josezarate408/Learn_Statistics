A = [
("Testing one proportion", """
It's like a basketball coach who knows a player usually makes 25% of their three-pointers. This season they're hitting 31.7%. Real improvement, or a hot streak? The test asks how often a 25% shooter would get that hot over 564 shots by luck alone.

**Remember:** a one-proportion test compares your sample's share with a known benchmark.
"""),
("Comparing two proportions", """
Two coffee shops each ask customers whether they'd come back. Shop A: 39% yes. Shop B: 25% yes. Is Shop A really better, or did it just get a friendlier crowd that week? The two-proportion test asks whether the gap is bigger than the luck of who walked in.

**Remember:** a two-proportion test asks whether two groups' shares differ by more than chance.
"""),
("The chi-square idea: observed versus expected", """
Think of a bag of M&Ms. The company says what share of each color to expect. You open a bag and count. χ² adds up how far each color's count is from what you expected, in a way that counts big misses more. A small total means the bag matches the promise; a big total means it doesn't.

**Remember:** χ² = how far the counts you saw are from the counts you expected.
"""),
("Goodness of fit: does the sample match?", """
It's checking a class photo against the school roster. If the school is 30% Spanish-speaking but your sample is 10%, your sample doesn't "fit" the school, and anything you conclude may not apply to everyone.

**Remember:** goodness of fit = does one variable's mix match an expected mix?
"""),
("Test of independence: are two variables related?", """
Independence means knowing one thing tells you nothing about the other, like knowing someone's shoe size tells you nothing about their favorite color. If knowing a student's condition changes your guess about whether they sought help, the two are related.

**Remember:** independent = knowing one doesn't change your guess about the other.
"""),
("Which cells matter?", """
A significant χ² is like a smoke alarm going off somewhere in the house. The standardized residuals tell you which room the smoke is in: cells beyond about ±2 are where the counts differ most from what independence predicts.

**Remember:** χ² says "something's off"; residuals say "where."
"""),
("How strong is the relationship?", """
χ² is like the volume of a crowd: a bigger stadium is louder even if each person cheers the same. Cramér's V adjusts for the size of the crowd, so you can compare how enthusiastic people are, not just how many there are.

**Remember:** Cramér's V = strength of the relationship, from 0 (none) to 1 (perfect), no matter the sample size.
"""),
("Assumptions and alternatives", """
χ² is like a kitchen scale that's accurate for flour by the cup but not for a pinch of salt. With small expected counts (under 5), use a finer tool: Fisher's exact test.

**Remember:** small expected counts → Fisher's exact test; the same people twice → McNemar's test.
"""),
]
