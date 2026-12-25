A = [
("Adjusting for a confounder@@Now the estimate is near zero", r"""
**Meet Maria and Jay.** Maria is very motivated and signed up for tutoring; Jay isn't and didn't. Maria gets better grades. Was it the tutoring?

**Why the first model was fooled:** in this made-up world tutoring does **nothing**. Maria's grades are higher because she's motivated, and motivated students are also the ones who sign up. Comparing tutored with untutored students mixes the two together.

**What adjusting does:** it compares Maria with an **equally motivated** student who skipped tutoring. Their grades turn out about the same, so the tutoring estimate drops to about zero.

**Picture it:** a gym that says "our members are fitter than non-members." Of course they are: fit, motivated people are the ones who join. Compare members with non-members who exercise just as much, and the gym's advantage may disappear.

**In plain words:** the tutoring "effect" was really a motivation effect. Once we compare students with the same motivation, tutoring makes no difference.
"""),
]
