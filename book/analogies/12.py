A = [
("The one-sample t-test", """
It's like checking a bakery's claim that its loaves weigh 500 grams. You weigh a sample of loaves. If they average 470 g, is the bakery short-changing customers, or did you happen to pick light ones? The one-sample t-test compares your sample's mean with the claimed value.

**Remember:** one-sample t = your mean versus a fixed benchmark.
"""),
("Why not a z-test?", """
A z-test assumes you know exactly how much loaves vary in weight, as if the bakery handed you the true number. You almost never have that. You estimate the spread from your sample, and the t distribution adds the extra width that guesswork deserves.

**Remember:** estimated SD → t-test, at any sample size.
"""),
("The paired t-test: the same people twice", """
Think of weighing yourself before and after a vacation. What matters is **your** change, not how your weight compares with other people's. The paired t-test looks at each person's own before-to-after change, which removes the big differences between people.

**Remember:** paired = the same people measured twice; test each person's change.
"""),
("The independent-samples t-test: two separate groups", """
Two different classes take the same test. You compare their averages, but students in each class vary a lot, so you need to know whether the gap between classes is big compared with that variation. Welch's version doesn't assume the two classes vary by the same amount.

**Remember:** independent t = two different groups; use Welch unless you have a reason not to.
"""),
("Effect size: Cohen's d", """
Cohen's d is like measuring a height difference in "head heights" instead of inches. Saying one group is "half a head taller" means something whether you're comparing kids or giraffes. d expresses the gap in SD units, so effects from different scales can be compared.

**Remember:** d = difference in means ÷ SD. About 0.2 is small, 0.5 medium and 0.8 large.
"""),
("Checking assumptions", """
Assumptions are like the conditions on a warranty: "valid if used indoors, not dropped." The t-test's guarantee (correct p-values) holds when the observations are independent and the data aren't wildly skewed in small samples. Break the conditions and the guarantee may not hold.

**Remember:** check independence first, then shape (especially in small samples).
"""),
("Normality tests: use with caution", """
A normality test is like a metal detector that gets more sensitive the more people walk through. With big samples it beeps at tiny harmless differences; with small samples it misses real problems. That's backwards from what you need, so look at plots instead.

**Remember:** judge normality with plots, not just a test's p-value.
"""),
("When assumptions fail: rank-based tests", """
Rank tests are like judging a race by finishing places instead of times. One runner who takes three hours can't distort the comparison: they're simply last.

**Remember:** rank-based tests swap values for ranks, so outliers lose their pull.
"""),
("Reporting a t-test", """
A good report is like a complete receipt: what was bought (means and SDs), the total (the test result), how big a deal it was (effect size) and the range it could fall in (CI). Leave one out and the reader can't check your math.

**Remember:** means and SDs, t(df), p, d and the CI.
"""),
]
