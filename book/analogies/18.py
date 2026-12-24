A = [
("Going fishing", """
It's like throwing darts at a wall and then drawing a bullseye around wherever the dart landed. Test 20 outcomes, then report the one that "worked," and you've drawn the target after the throw.

**Remember:** decide what you'll test before you see the results.
"""),
("The familywise error rate", """
Each test is like a small chance of rain on one day. Over a single day you'll probably stay dry, but over a 20-day trip you'll almost certainly get wet at least once.

**Remember:** more tests, more chances for at least one false alarm.
"""),
("Correcting for multiple comparisons", """
Correction is like raising the bar of evidence in a police lineup with many people. With one suspect, a vague match might be enough; with 20 people in the lineup, you need a much stronger match before pointing at anyone.

**Remember:** Bonferroni and Holm protect against any false alarm; Benjamini–Hochberg controls the share of false alarms among your "discoveries."
"""),
("Optional stopping", """
It's like a sports fan who stops watching the moment their team takes the lead and declares victory. Check often enough and you'll catch a moment when your team is ahead, even if they lose in the end.

**Remember:** fix the sample size in advance (or use a method designed for peeking).
"""),
("How to stay honest", """
Preregistration is like a sealed prediction envelope at a magic show: you write down what you'll test before the trick, so nobody can say you changed the plan after seeing the result.

**Remember:** preregister, report everything you tested, and share your code.
"""),
("Absolute versus relative effects", """
A sale that's "50% off" sounds great, until you learn the item cost $2. Relative changes sound big; absolute changes tell you what it means in real life.

**Remember:** always give the absolute change (per 100 people) alongside the relative one.
"""),
("Statistical versus practical significance", """
A bathroom scale that's accurate to 0.01 pounds can reliably show you gained 0.05 pounds. That's real (statistically significant), but nobody should change their life over it (not practically significant).

**Remember:** "significant" means "probably not zero," not "big" or "important."
"""),
("Writing the sentence", """
A results sentence is like a weather report: what's happening (direction), how much (size, in real units), how sure we are (CI) and the evidence (the test). "Rain, about an inch, 80% chance" beats "the weather changed."

**Remember:** direction, size, uncertainty, test, in plain words.
"""),
]
