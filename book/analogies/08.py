A = [
("What is a probability?", """
Think of a weather forecast: "70% chance of rain" means that on days like today, it rains about 7 times out of 10. A probability is that kind of long-run "out of 10" (or "out of 100") statement, squeezed into a number between 0 (never) and 1 (always).

**Remember:** probability = how often it would happen if you could repeat the situation many times.
"""),
("Seeing the long run", """
It's like a basketball player's free-throw percentage early in the season: after 3 shots it could be 0% or 100%, but after 300 shots it settles near their true skill. A few flips can look lopsided; thousands of flips settle near 0.5.

**Remember:** in the short run anything goes; in the long run, proportions settle down.
"""),
("Probabilities from data", """
It's how a batting average works. A player with 30 hits in 100 at-bats has an estimated chance of 0.30 of getting a hit next time. With data, a probability is just "how many times it happened ÷ how many chances there were."

**Remember:** an estimated probability is a proportion: happened ÷ chances.
"""),
("The basic rules", """
Think of a deck of cards. **Not** (complement): if 1 in 4 cards is a heart, 3 in 4 aren't. **Or** (addition): count hearts plus kings, but don't count the king of hearts twice. **And** (multiplication) for independent events: two coins both landing heads is ½ × ½, a smaller chance than either alone.

**Remember:** "not" subtracts from 1, "or" adds (minus the overlap), "and" multiplies.
"""),
("Conditional probability", """
Conditional probability is zooming in. "What's the chance a student sought help?" looks at the whole school. "What's the chance a student sought help, **given** they were in a CRMHL school?" zooms in on just those classrooms and asks the same question there.

**Remember:** "given" means "zoom in on this group first."
"""),
("Bayes' theorem and screening tests", """
Picture a smoke alarm that catches 90% of fires but also goes off for 10% of burnt toast. In a house where fires are rare and toast is common, most alarms will be toast, even though the alarm is "90% accurate." A screener is the same: when the condition is rare, most positive results are false alarms.

**Remember:** the rarer the condition, the more positives are false alarms; always ask about the base rate.
"""),
("Probability distributions", """
A probability distribution is like the odds board at a carnival game: it lists every possible prize (every value) and how likely each one is. Add up all the chances and you get 1, because something has to happen.

**Remember:** a distribution lists every possible value and its chance.
"""),
("The binomial distribution", """
Shooting 10 free throws, each with the same 32% chance of going in. The binomial distribution answers: how likely is it to make exactly 0, 1, 2 … or 10? It needs a fixed number of tries, each with the same chance, not affecting each other.

**Remember:** binomial = count of successes out of a fixed number of tries.
"""),
("The Poisson distribution", """
Think of raindrops landing on one paving stone during a minute of steady drizzle. There's no fixed number of "tries," just an average rate. Some minutes get 0 drops, some get 3. The Poisson describes those counts.

**Remember:** Poisson = counts of events in a stretch of time or space, at a steady average rate.
"""),
("The normal distribution", """
Think of the heights of adults in a big crowd. Most people cluster around the middle, fewer are very short or very tall, and the pattern is roughly the same on both sides. Lots of small, independent influences (genes, nutrition, luck) adding up produce that bell shape.

**Remember:** normal = the bell curve, fully described by its mean (center) and SD (width).
"""),
("Probabilities are areas", """
Think of a darts board painted with the bell curve. The chance of hitting **exactly** one infinitely thin line is zero, but the chance of landing in a band is the amount of board that band covers. For continuous variables, probability is area.

**Remember:** for a continuous variable, probability = area under the curve.
"""),
("The 68–95–99.7 rule", """
Picture a target centered on the mean. About 68% of darts land within one ring (1 SD), 95% within two rings and almost all (99.7%) within three. Anything outside the third ring is rare.

**Remember:** 68 within 1 SD, 95 within 2, 99.7 within 3.
"""),
("Chebyshev's guarantee for any shape", """
Chebyshev is like a guarantee on a used car: it promises a minimum (at least 75% within 2 SDs), no matter what shape the data are in. The 68–95–99.7 rule is a more precise promise, but it only applies to bell-shaped data.

**Remember:** Chebyshev is a floor for any shape; 68–95–99.7 is for bell curves only.
"""),
("Checking whether data look normal", """
A Q-Q plot is like lining up your class next to an "ideal" class of the same size, shortest to tallest, and pairing them off. If your students match the ideal ones, the pairs fall on a straight line. If your tallest students are much taller than the ideal ones, the line bends at the end.

**Remember:** on a Q-Q plot, straight line = close to normal; bends at the ends = tails differ.
"""),
("The standard normal and z-scores", """
It's like converting every currency to dollars before comparing prices. Every normal curve, whatever its mean and SD, becomes the same standard curve (mean 0, SD 1) once values are expressed as z-scores, so one table works for all of them.

**Remember:** z-scores turn every normal curve into the standard normal.
"""),
("Other distributions you'll meet", """
Think of these as tools in a toolbox you'll open later: each fits a particular job (t for small-sample means, χ² for counts in tables, F for comparing several groups). You don't need to know how each one is built to use it, just which job it's for.

**Remember:** each distribution is a tool for a specific test; you'll meet them one at a time.
"""),
]
