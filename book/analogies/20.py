A = [
("How similar are students in the same school?", """
Think of siblings. Two kids from the same family tend to be more alike than two random kids, because they share a house, food and parents. Students in the same school share teachers, a neighborhood and a culture. The ICC is the share of the differences between students that comes from which "family" (school) they belong to.

**Remember:** ICC = how much of the variation is between schools rather than within them.
"""),
("The design effect", """
Asking 30 students from one school is like asking 30 members of the same family for their opinion: you hear the same views echoing. You have 30 answers but less independent information than 30 strangers would give. The design effect measures how much the echo costs you.

**Remember:** effective sample size = n ÷ design effect; clustering means fewer independent voices.
"""),
("The multilevel model", """
A multilevel model is like describing a neighborhood of houses: one overall average height for the neighborhood, plus how much each street sits above or below that average, plus how each house differs from its street. Each school gets its own "street level."

**Remember:** random intercept = each school gets its own baseline, drawn from a shared distribution.
"""),
("Shrinkage: borrowing strength", """
Think of a new restaurant with only 3 reviews averaging 5 stars versus one with 500 reviews averaging 4.3. A sensible guess pulls the new place toward the typical restaurant until more reviews come in. Multilevel models do the same with small or noisy schools.

**Remember:** small, noisy groups get pulled toward the overall average.
"""),
("Random slopes", """
A random intercept lets each school **start** at a different level. A random slope lets each school's line **tilt** differently, like a program working great in one school and barely at all in another.

**Remember:** random intercepts = different starting points; random slopes = different effects.
"""),
]
