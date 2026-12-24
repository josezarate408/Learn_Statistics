A = [
("Learning by simulation", """
Simulation is a flight simulator for statistics. Pilots practice in a world where the instructor knows exactly what's happening, so they can see whether their moves work. We build a pretend world where we **know** the true answer, then watch how well our methods find it.

**Remember:** simulate a world where you know the truth, then check whether your method finds it.
"""),
("The sampling distribution", """
Imagine 5,000 different cooks each taking one spoonful from the same pot of soup and rating its saltiness. Their ratings won't all match, but they'll cluster around the pot's true saltiness. The spread of those 5,000 spoonful ratings is the sampling distribution.

**Remember:** the sampling distribution is what you'd get if many people took their own sample and computed the same statistic.
"""),
("The standard error", """
The SD describes how much **individual students** differ from each other. The SE describes how much **sample averages** differ from each other: how far one spoonful's rating typically lands from the pot's true taste.

**Remember:** SD = spread of people; SE = spread of sample averages, so how far your estimate is likely to be off.
"""),
("Bigger samples, smaller error, but with a catch", """
Doubling your sample is like doubling the number of people guessing the weight of a cow at the county fair: the crowd's average gets better, but more slowly than you'd hope. To halve the error, you need four times the crowd.

**Remember:** to cut the SE in half, quadruple the sample.
"""),
("The central limit theorem", """
Think of averaging dice. One die gives flat, equal chances for 1 to 6. Average two dice and 7 ÷ 2 becomes the most common result. Average many dice and the averages form a bell curve. It doesn't matter what one die looks like: averages of many tend toward a bell.

**Remember:** whatever the shape of the data, averages of big enough samples are close to normal.
"""),
("Estimating the standard deviation: why n − 1", """
Your sample's own mean sits right in the middle of your sample, closer to your data than the true mean usually is. Measuring spread from your own center is like grading your own homework: it comes out a little too kind. Dividing by n − 1 instead of n corrects for that.

**Remember:** n − 1 fixes the too-kind estimate you get from measuring spread around your own mean.
"""),
("Confidence intervals", """
A point estimate is like throwing a single dart at an invisible bullseye. A confidence interval is like casting a net instead: wider and more likely to catch the true value. The width of the net tells readers how precise you are.

**Remember:** CI = estimate ± margin of error, a net around your best guess.
"""),
("What \"95% confident\" really means", """
Think of a fishing net cast 100 times in different spots. The fish (the true value) stays still; the net moves each time. A "95% net" is one that catches the fish in about 95 of the 100 casts. For any single cast, it either caught the fish or it didn't; the 95% describes the net, not one throw.

**Remember:** 95% describes the method: about 95 of 100 intervals built this way contain the truth.
"""),
("The t distribution: honest intervals for small samples", """
With a small sample, your estimate of the spread is like judging a city's weather from three days of visits: you might have caught only calm days. The t distribution adds extra width to the net to cover that extra uncertainty. With bigger samples, the extra width fades away.

**Remember:** t = the normal curve with wider tails for small samples, because the SD is uncertain too.
"""),
("Confidence intervals for proportions", """
A proportion is the average of a pile of 1s (yes) and 0s (no), like the share of light bulbs in a box that work. So the same recipe applies: estimate ± margin, with the SE coming from p(1 − p)/n.

**Remember:** a proportion is a mean of 0s and 1s, so CIs work the same way.
"""),
("How big a sample do you need?", """
It's like deciding how many people to ask before you trust a restaurant's reputation. Want to be within ±3 points? You need to ask about 1,000. Within ±10 points? About 100 will do. The more precision you want, the more people you need, and the cost grows fast.

**Remember:** decide how precise you need to be, then work backwards to the sample size.
"""),
("Bootstrap intervals: when there's no formula", """
The bootstrap treats your sample as a mini-population. It's like taking your one bag of trail mix, refilling a new bag by drawing handfuls from it (putting each handful back), and checking how the mix changes from bag to bag. That variation tells you how uncertain your estimate is.

**Remember:** resample your own data, with replacement, many times; the spread of the results is your uncertainty.
"""),
]
