A = [
("Measures of central tendency", """
Imagine describing a new town to a friend in one sentence: "a typical house costs about…" Central tendency is that one-sentence summary. The **mean**, **median** and **mode** are three different ways to pick the "typical" house.

**Remember:** central tendency answers "what's a typical value?"
"""),
("The median", """
Line everyone up by height. The **median** is the person standing exactly in the middle of the line: half the people are shorter, half are taller. It doesn't matter how tall the tallest person is; the middle person stays the middle person.

**Remember:** median = the middle of the line.
"""),
("Mean or median? What's the difference?", """
Back to the seesaw, now with five kids on it. The **mean** is the balance point. If one kid scoots to the very end, the balance point moves a lot toward them. The **median** is simply the kid in the middle seat, and they don't move at all when someone at the end scoots further out.

**Remember:** one extreme value drags the mean but barely nudges the median.
"""),
("Trimmed mean", """
The Olympic judges example above **is** the analogy: throw out the highest and lowest scores, then average the rest. One extreme judge can't decide the medal.

**Remember:** a trimmed mean drops the extremes from both ends before averaging.
"""),
("Mode", """
The mode is the most popular item on a cafeteria menu: whatever the most students ordered. You can't average "pizza" and "tacos," but you can see which one was picked most.

**Remember:** mode = the most common answer, and it works for categories.
"""),
("Measures of variability", """
Two pizza places both deliver in 30 minutes **on average**. One always takes 28 to 32 minutes. The other takes anywhere from 10 to 50. The averages match, but you'd trust only one of them before a party. Variability measures that difference: how spread out the values are around the middle.

**Remember:** the center tells you what's typical; the spread tells you how much to trust "typical."
"""),
("Range", """
The range is the distance between the shortest and the tallest kid in class. It's easy to measure, but one unusually tall kid changes it completely.

**Remember:** range = biggest minus smallest, and it's at the mercy of the extremes.
"""),
("Interquartile range", """
Think of a line of 100 runners at the finish. Ignore the 25 fastest and the 25 slowest. The **IQR** is the time gap between the first and last of the middle 50 runners: how spread out the "regular" runners are, without the record-breakers or the walkers.

**Remember:** IQR = the spread of the middle half.
"""),
("Mean absolute deviation", """
Imagine everyone in class standing on a number line, with a flag at the mean. Measure how many steps each person is from the flag, ignoring which side they're on, then average those step counts. That's the mean absolute deviation: the typical distance from the middle.

**Remember:** MAD = the average number of steps from the flag.
"""),
("Variance", """
Variance is like a penalty system where being far from the mean costs extra. One step away costs 1 point; two steps cost 4; three steps cost 9 (each distance is **squared**). Average the penalties and you have the variance. Big misses count much more than small ones.

**Remember:** variance = the average **squared** distance from the mean.
"""),
("Standard deviation", """
Variance is measured in "squared hours," which nobody can picture. The SD is the square root, which converts back to plain hours. Think of the SD as the **typical distance** between a student and the average: "most students sleep within about an hour of 7.9."

**Remember:** SD = the typical distance from the mean, in the original units.
"""),
("Median absolute deviation", """
If the median is the middle kid in the line, the MAD is the **typical** distance from that middle kid, chosen in a way that one kid far away can't distort. It's the outlier-proof partner of the median, the way the SD partners the mean.

**Remember:** mean goes with SD; median goes with IQR or MAD.
"""),
("Skew and kurtosis", """
Think of a slide in a playground. **Skew** is which way the long, gentle slope runs: a long tail to the right (a few very large values) is positive skew, like income. **Kurtosis** is about how heavy the tails are: how often you get values far out on the slope compared with a normal curve.

**Remember:** skew = which way the tail stretches; kurtosis = how heavy the tails are.
"""),
("Getting an overall summary of a variable", """
`summary()` and `describe()` are like a car's dashboard: instead of checking the speed, fuel and temperature one at a time, you see all the important readings at a glance.

**Remember:** one function, the whole dashboard.
"""),
("Standard scores", """
Comparing a 78 in math with an 85 in reading is like comparing prices in dollars and pesos: you need a common currency. The **z-score** is that common currency. It turns any score into "how many SDs above or below average," so scores from different tests can be compared fairly.

**Remember:** a z-score converts any score into "SDs from the mean."
"""),
("The strength and direction of a relationship", """
Think of two dancers. **Direction** is whether they move the same way (positive: one steps up, the other steps up) or opposite ways (negative: one steps up, the other steps down). **Strength** is how closely they stay in sync: tightly together or barely related.

**Remember:** direction = same way or opposite; strength = how tightly in step.
"""),
("The correlation coefficient", """
r is a tightness meter for a straight line. At +1 the dots sit perfectly on a rising line; at −1 they sit perfectly on a falling line; at 0 they're a shapeless cloud. Halfway values mean a fuzzy line you can still see.

**Remember:** the sign is the direction; the size (closer to ±1) is how tight the line is.
"""),
("Interpreting a correlation", """
Ice cream sales and sunburns are strongly correlated. Ice cream doesn't cause sunburn: hot sunny days cause both. A correlation tells you two things move together, not why.

**Remember:** correlation is not causation; look for a third thing driving both.
"""),
("Spearman's rank correlation", """
Spearman cares about the **order of finish**, not the exact times. If the students who studied most also finished highest in the class, the ranks line up perfectly, even if the score gains weren't a neat straight line.

**Remember:** Spearman = correlation of ranks, so it's for "goes up together" rather than "straight line."
"""),
("Handling missing values", """
Missing values are like blank answers on a test. You can't grade a blank as right or wrong, so you need a rule: skip it (`na.rm = TRUE`) and say how many you skipped, or deal with it more carefully (Chapter 21). Pretending the blanks aren't there is the one wrong choice.

**Remember:** count the blanks first, then decide what to do with them.
"""),
]
