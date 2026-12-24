A = [
("The test statistic: signal over noise", """
Think of trying to hear a friend at a loud concert. What matters isn't how loud your friend is, but how loud they are **compared with the crowd**. A test statistic is your friend's voice (the difference you found) divided by the crowd noise (the standard error).

**Remember:** test statistic = signal ÷ noise. Big ratio, clear message.
"""),
("Where the p-value comes from: shuffling", """
It's like checking whether a coin is loaded by watching what a fair coin does. Shuffling the group labels shows the differences you'd see if the program did nothing at all. If your real difference sits far out beyond almost all the shuffled ones, chance is a poor explanation.

**Remember:** the p-value asks how often pure chance would beat your result.
"""),
("Significance levels: drawing a line", """
α is like setting the bar height before a high jump. You agree in advance that clearing 0.05 counts. Moving the bar after seeing the jump makes the contest meaningless.

**Remember:** choose α before you look at the data, and stick to it.
"""),
("One-tailed and two-tailed tests", """
A two-tailed test is a security guard watching both doors of a building. A one-tailed test watches only one door. Watching one door makes it easier to catch someone coming that way, but anyone who comes through the other door goes unnoticed, even if they're carrying something important.

**Remember:** two-tailed watches both directions; one-tailed only if you truly don't care about the other.
"""),
("Power: the chance of catching a real effect", """
Power is like a metal detector's sensitivity. A cheap detector (small sample) only beeps for big objects buried near the surface (big effects). A better detector (bigger sample, less noisy measurement) can find small coins buried deeper.

**Remember:** power = the chance of finding an effect that's really there; more data, better detector.
"""),
("Running many tests", """
Buy one lottery ticket and you'll almost certainly lose. Buy 20 tickets and your chances of a small win go up. Running 20 tests is buying 20 tickets in the "false alarm" lottery: one "significant" result is quite likely by chance alone.

**Remember:** the more tests you run, the more likely at least one false alarm.
"""),
("Effect sizes: how big, not just whether", """
A p-value is like a smoke detector: it tells you there's smoke, not whether it's a candle or a house fire. The effect size tells you how big the fire is.

**Remember:** p-value = "is there something?"; effect size = "how big is it?"
"""),
("What a p-value is not", """
A p-value is like the chance of rolling at least this many sixes **if the die is fair**. It isn't the chance the die is fair, and it says nothing about how loaded the die is.

**Remember:** a p-value is "how surprising if nothing's going on," not "the chance nothing's going on."
"""),
("Confidence intervals and tests agree", """
A test gives you a yes/no answer: "Is zero in the net?" The confidence interval shows you the net itself: where it landed and how wide it is. You can read the test's answer off the net, but not the other way around.

**Remember:** the CI contains the test's answer and much more.
"""),
]
