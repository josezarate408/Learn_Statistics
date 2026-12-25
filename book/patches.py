"""Extra beginner material applied to composed chapters: 'What could go wrong?' boxes and small inserts into older pages."""
WRONG = {
 '00a': "**Trusting a result from a tiny group.** A school of 20 students with the \"best\" scores is often just lucky: small groups swing wildly by chance. Always ask how many people a result is based on.",
 '00b': "**Forgetting `na.rm = TRUE`.** `mean(x)` gives `NA` if even one value is missing. R isn't broken; it's warning you there's a hole in the data. Decide on purpose how to handle missing values.",
 '00c': "**Fixing the data by hand in a spreadsheet.** The change is invisible and can't be repeated, so nobody (including future you) knows it happened. Keep the raw file untouched and make every change in your script.",
 '00d': "**Deleting every row that has any missing value.** You can lose a big chunk of students, and the ones left may not be typical. First check how many you'd drop and who they are (Chapter 28 shows better options).",
 '01': "**Doing math that the numbers don't allow.** School ID 4 isn't \"twice\" school ID 2, and the average jersey number means nothing. Before calculating, ask: what math is allowed on these numbers?",
 '02': "**Reporting only the mean for lopsided data.** For counselor visits, the mean makes it sound as if a typical student visits now and then, but the median is 0: most students never go. Look at the shape, and pair every center with a spread.",
 '03': "**Using bell-curve percentages on data that aren't bell-shaped.** The 68–95–99.7% rule fails for skewed data like counselor visits. Check the shape before you use the normal curve.",
 '04': "**Graphs that exaggerate or hide.** A bar chart whose y-axis doesn't start at 0 makes a tiny difference look huge, and bars of means hide how much people vary. Start bar axes at 0 and show the spread (dots or error bars).",
 '05': "**Trusting r without looking at the scatterplot.** A strong curved pattern can give r ≈ 0, and one outlier can create a big r out of nothing. Always plot first, and remember that correlation isn't causation.",
 '06': "**Predicting beyond your data (extrapolation).** The line was fitted to stigma scores from 1 to 5. It says nothing trustworthy about scores outside that range, or about people very different from your sample.",
 '07': "**Controlling for the wrong variable.** If the third variable is caused by X (a mediator) or by both X and Y (a collider), \"removing\" it can hide a real relationship or invent a fake one. Think about what causes what before you control.",
 '08': "**The gambler's fallacy.** After five heads in a row, tails is not \"due.\" A coin has no memory: each flip is still 50–50.",
 '09': "**Misreading the p-value.** It is **not** the chance that the null hypothesis is true, and p > .05 does **not** mean \"no effect\" (it can simply mean too little data). A p-value says how surprising your data would be if nothing were going on.",
 '10': "**Panicking over a normality test in a big sample.** With hundreds of people, tiny harmless bumps come out \"significant.\" Look at the plots and the size of the problem, not just the p-value.",
 '11': "**Comparing with the wrong benchmark.** Testing your group against a national average only makes sense if that number was measured the same way, on similar people.",
 '12': "**Using the independent t-test on before-and-after scores.** It ignores that each student was measured twice and throws away power. Let the design choose the test, never the result.",
 '13': "**Running every pairwise t-test with no correction.** With 4 groups, six uncorrected tests give about a 26% chance of at least one false alarm. Use planned contrasts or a post hoc test.",
 '14': "**Adjusting for a covariate measured after the program.** The program may have changed it, so adjusting for it can remove part of the very effect you're testing. Measure covariates before the program.",
 '15': "**Reading main effects when there's a strong interaction.** If the program helps one group and not another, \"the program helps on average\" hides the real story. Interpret the interaction first.",
 '16': "**Over-reading a three-way interaction graph.** With 8 cell means, some pattern always appears by chance. Trust the test, and confirm surprising patterns with new data.",
 '17': "**Ignoring sphericity, or drawing ordinary error bars for repeated measures.** Use the Greenhouse–Geisser correction (or a multilevel model), and within-person error bars (Chapter 12).",
 '18': "**Looking only at the main effect of condition.** In a mixed design the key question is usually the condition × time interaction: did the groups change differently over time?",
 '19': "**Thinking rank tests compare means.** They compare ranks (roughly, typical values), so report medians, not means.",
 '20': "**Using chi-square with tiny expected counts, or counting the same person twice.** Check that expected counts are about 5 or more, and that each person appears in only one cell.",
 '21': "**Throwing every outcome you measured into a MANOVA.** Choose outcomes from theory. Unrelated or near-duplicate outcomes make the analysis weaker and harder to interpret.",
 '22': "**Forgetting to reverse-score reverse-worded items before computing α.** One unreversed item can make a good scale look unreliable.",
 '23': "**Reading an odds ratio as a change in chance.** An odds ratio of 2 does not mean \"twice as likely\" unless the outcome is rare. Convert to predicted chances when you explain results.",
 '24': "**Calling a link a cause because it's \"significant.\"** Significance says the link probably isn't luck, not that one thing causes the other.",
 '25': "**Trying analysis after analysis and reporting only the one that \"worked.\"** Decide your plan in advance, and report everything you tried.",
 '26': "**Bootstrapping single students when they're grouped in schools.** Resample at the level that was randomized (whole schools), or use a multilevel model.",
 '27': "**Counting students when schools were randomized.** If whole schools got the program, the number that really matters is closer to 20 schools than to 600 students.",
 '28': "**Filling in missing answers with the average.** It makes the data look less spread out and more certain than they are. Use multiple imputation or FIML instead.",
 '29': "**Choosing a prior after seeing the data.** Pick priors in advance, and show that the conclusion holds with other reasonable priors too.",
}
# small inserts into text that comes from the older chapter sources: (anchor, replacement)
PATCH = {
 '01': [("Think of a **race**:", "**The key question for any number: what math is allowed on it?** You can't average jersey numbers, and you can't say 2nd place was \"twice as slow\" as 1st. The scale of measurement tells you which math makes sense.\n\nThink of a **race**:")],
 '03': [("- **Why it helps:** z-scores put different scales on one ruler.", "- **Think of it like…** a universal translator: whatever the original scale, a z-score says the same thing, \"how many standard deviations above or below average?\"\n- **Why it helps:** z-scores put different scales on one ruler."),
        ("""A student sleeping 9 hours is `r f((9 - mean(sl)) / sd(sl))` SDs above average: a bit more than most, not extreme.
:::""", """A student sleeping 9 hours is `r f((9 - mean(sl)) / sd(sl))` SDs above average: a bit more than most, not extreme.
:::

::: {.qstep}
**The classic example: SAT vs ACT.** Maya scored **1300** on the SAT. Jordan scored **28** on the ACT. Who did better? The raw numbers can't be compared: the SAT runs from 400 to 1600 and the ACT from 1 to 36.

Translate both into z-scores. Using round numbers for the example, say the SAT has a mean of 1050 and an SD of 200, and the ACT a mean of 20 and an SD of 5:

- **Maya:** z = (1300 − 1050) ÷ 200 = 250 ÷ 200 = **1.25**
- **Jordan:** z = (28 − 20) ÷ 5 = 8 ÷ 5 = **1.6**

- **What this means:** Jordan is 1.6 SDs above average and Maya 1.25, so Jordan did relatively better, even though 28 looks like a much smaller number than 1300.
:::""")],
}

PATCH.setdefault('01', []).append(("(Random assignment, Page 5.)", "(Random assignment, Page 6.)"))
PATCH.setdefault('06', []).append(("A prediction is a typical value, not a promise for one person. Page 8 shows how wide the scatter is.", "A prediction is a typical value, not a promise for one person. The goodness-of-fit page (next) shows how much students scatter around the line."))
PATCH.setdefault('09', []).append(("we use a proportion interval (Page 7). For a **median**, the bootstrap (Page 8).", "we use a proportion interval (Chapter 11). For a **median**, the bootstrap (Chapter 26)."))
PATCH.setdefault('13', []).extend([("ANOVA won't say *which* group differs; that comes on Page 6.", "ANOVA won't say *which* group differs; that comes later in this chapter (planned contrasts and post hoc tests, Pages 9–12)."),
                                    ("(Tukey's test on Page 6 shows exactly which pairs", "(Tukey's test on Page 12 shows exactly which pairs")])
PATCH.setdefault('20', []).append(("(otherwise use Fisher's exact test, Page 8)", "(otherwise use Fisher's exact test, Page 6)"))
PATCH.setdefault('23', []).append(("the confusion matrix from Page 8.", "the confusion matrix from Page 12."))
PATCH.setdefault('05', []).append(("we'd use Spearman (next page).", "we'd use Spearman (Page 8)."))
