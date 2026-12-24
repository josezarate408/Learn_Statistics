A = [
("Bootstrapping a median", """
It's the trail-mix bag from Chapter 9: refill a new bag by drawing handfuls from your own bag (putting each handful back), find the "middle" ingredient each time, and see how much it changes from bag to bag.

**Remember:** the spread of the bootstrap medians is the uncertainty of your median.
"""),
("Bootstrapping a difference", """
Resampling **within** each group is like refilling two separate bags of trail mix, one from each original bag, and comparing them each time. You never mix the two bags, because the question is how they differ.

**Remember:** to bootstrap a difference between groups, resample within each group.
"""),
("Permutation tests", """
Imagine shuffling the name tags at a party and handing them out at random. If "CRMHL" and "control" don't really matter, the real tags shouldn't produce a bigger difference than the shuffled ones usually do.

**Remember:** shuffle the labels many times; the p-value is how often a shuffle beats the real result.
"""),
("Cross-validation", """
It's like studying with practice tests. If you only check yourself on questions you've already seen, you'll think you're ready. Holding some questions back and testing yourself on those tells you how you'll do on the real exam.

**Remember:** judge a model on data it didn't learn from.
"""),
]
