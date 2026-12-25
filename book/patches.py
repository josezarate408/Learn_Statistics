"""Extra beginner material applied to composed chapters: 'What could go wrong?' boxes and small inserts into older pages."""
WRONG = {
 '00a': '**Falling for small numbers.** A school of 20 students with the "best" scores is often just lucky, like a coin landing heads five times in a row. Small groups swing wildly by chance, so always ask: how many people is this based on?',
 '00b': "**The mysterious `NA`.** You run `mean(x)` and R hands you `NA` instead of a number. R isn't broken; it's waving a flag because one value is missing. Add `na.rm = TRUE` once you've decided that's okay.",
 '00c': "**Sneaky hand edits.** Fixing a typo by clicking into a spreadsheet feels harmless, but it's invisible: nobody (including next-month you) will know it happened. Make every change in your script, where it's written down.",
 '00d': "**Throwing out everyone with a blank.** Deleting every row with any missing answer can quietly wipe out a big chunk of your students, and the ones left may not be typical. Count how many you'd lose, and who they are, first.",
 '01': "**Doing math the numbers don't allow.** The average jersey number of a team is a perfectly computable, perfectly meaningless number. Before you calculate, ask: what does this number actually stand for?",
 '02': '**Letting the mean speak alone.** For counselor visits, the mean makes it sound like everyone pops in now and then. The median is 0: most students never go. Always look at the shape, and give every average a sidekick (a measure of spread).',
 '03': '**Forcing the bell curve onto lopsided data.** The 68–95–99.7% rule only works for bell-shaped data. Use it on counselor visits and it will confidently tell you nonsense. Check the shape first.',
 '04': "**Graphs that fib.** Chop the bottom off a bar chart's y-axis and a tiny difference suddenly looks like a cliff. Start bar axes at 0, and show the spread so readers can see how much people vary.",
 '05': "**Trusting r without looking.** A perfect U-shape can have r ≈ 0, and one wild outlier can conjure a big r out of nothing. Always plot first. And say it with me: correlation isn't causation.",
 '06': "**Driving off the edge of the map.** The line was fitted to stigma scores from 1 to 5. Asking it about a score of 8 is like using a map of your town to navigate another country. Don't predict beyond your data.",
 '07': '**Controlling for the wrong thing.** If the third variable is a result of X (or of both X and Y), "removing" it can hide a real link or invent a fake one. Think about what causes what before you control.',
 '08': '**The gambler\'s fallacy.** Five heads in a row, so tails is "due"? Nope. The coin has no memory and no sense of fairness. Every flip is still 50–50.',
 '09': "**Misreading the p-value.** It is not the chance that nothing is going on, and p > .05 does not prove there's no effect (you may just need more data). A p-value only says how surprising your data would be if nothing were going on.",
 '10': '**Panicking over a normality test.** With hundreds of people, normality tests flag tiny, harmless bumps as "significant." Look at the plots, judge how big the problem is, and breathe.',
 '11': "**Comparing with the wrong yardstick.** Testing your students against a national average only makes sense if that average was measured the same way, on similar people. Otherwise you're comparing apples with oranges.",
 '12': "**Using the wrong t-test for before-and-after data.** Treating the same students' two scores as two separate groups throws away your secret weapon (each student is their own comparison). Let the design pick the test.",
 '13': "**Testing every pair with no correction.** With 4 groups there are 6 pairs, and six uncorrected tests give about a 1-in-4 chance of a false alarm. That's not science; that's a lottery. Use contrasts or a post hoc test.",
 '14': "**Adjusting for something the program changed.** If the covariate was measured after the program, adjusting for it can erase part of the very effect you're looking for. Covariates come before the program.",
 '15': '**Trusting the average when the effect depends.** If the program helps one group and does nothing for another, "it helps on average" hides the real story. Read the interaction first.',
 '16': '**Seeing faces in clouds.** With 8 cell means, your eye will always spot some pattern. Trust the test, and treat surprising patterns as ideas to check in new data, not discoveries.',
 '17': '**Forgetting sphericity.** Skip the correction and your F-test gets overconfident, raising false alarms. Use Greenhouse–Geisser (or a multilevel model) and within-person error bars.',
 '18': '**Staring at the wrong row.** In a mixed design, the main effect of condition averages over time. The real question, did the groups change differently, lives in the condition × time interaction.',
 '19': '**Reporting means for a rank test.** Rank tests compare places in line, not averages. Report medians so your summary matches your test.',
 '20': '**Chi-square on tiny counts.** If many cells expect fewer than about 5 people, the test gets wobbly. And each person must land in exactly one cell: no double-counting.',
 '21': '**The kitchen-sink MANOVA.** Throwing in every outcome you measured makes MANOVA weaker, not stronger. Pick outcomes that belong together for a reason.',
 '22': '**Forgetting the backwards question.** One reverse-worded item that you forgot to flip can make a perfectly good scale look unreliable. Reverse it before computing α.',
 '23': '**Saying "twice as likely" when you mean "twice the odds."** Odds and chances are different animals. Convert to predicted chances before explaining results to humans.',
 '24': '**"Significant" doesn\'t mean "causes."** A significant correlation tells you the link probably isn\'t luck. It says nothing about which way the arrow points, or whether a third thing is pulling the strings.',
 '25': '**The forking-paths trap.** Try enough analyses and one will "work" by luck. Decide your plan in advance, and report everything you tried.',
 '26': "**Bootstrapping the wrong thing.** If students are grouped in schools, resampling single students pretends they're independent. Resample whole schools instead (or use a multilevel model).",
 '27': '**Counting students when schools were randomized.** If the program was handed out school by school, your real sample size is closer to 20 schools than 600 students. Ignore that and your results look far more certain than they are.',
 '28': '**Filling blanks with the average.** It feels tidy, but it makes everyone look more alike and your results more certain than they are. Use multiple imputation or FIML instead.',
 '29': '**Picking the prior after peeking.** Choosing a prior because it gives the answer you like defeats the purpose. Pick it in advance, and show the answer holds with other sensible priors.',
}
# small inserts into text that comes from the older chapter sources: (anchor, replacement)
PATCH = {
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

PATCH.setdefault('06', []).append(("A prediction is a typical value, not a promise for one person. Page 8 shows how wide the scatter is.", "A prediction is a typical value, not a promise for one person. The goodness-of-fit page (next) shows how much students scatter around the line."))
PATCH.setdefault('09', []).append(("we use a proportion interval (Page 7). For a **median**, the bootstrap (Page 8).", "we use a proportion interval (Chapter 11). For a **median**, the bootstrap (Chapter 26)."))
PATCH.setdefault('13', []).extend([("ANOVA won't say *which* group differs; that comes on Page 6.", "ANOVA won't say *which* group differs; that comes later in this chapter (planned contrasts and post hoc tests, Pages 9–12)."),
                                    ("(Tukey's test on Page 6 shows exactly which pairs", "(Tukey's test on Page 12 shows exactly which pairs")])
PATCH.setdefault('20', []).append(("(otherwise use Fisher's exact test, Page 8)", "(otherwise use Fisher's exact test, Page 6)"))
PATCH.setdefault('23', []).append(("the confusion matrix from Page 8.", "the confusion matrix from Page 12."))
PATCH.setdefault('05', []).append(("we'd use Spearman (next page).", "we'd use Spearman (Page 8)."))

TIP = {
 '00a': "Whenever you see a surprising statistic in the news, ask two questions before you believe it: \"compared with what?\" and \"out of how many?\" Those two questions defuse most bad statistics.",
 '00b': "Stuck? Type `?mean` (or `?` plus any function name) in the console. R opens the help page for that function. The examples at the bottom are the most useful part.",
 '00c': "Restart R often (Session → Restart R) and rerun your script from the top. If it still works from a fresh start, your analysis is truly repeatable.",
 '00d': "Never overwrite your raw data file. Save cleaned data under a new name, like `survey_clean.csv`. Future-you will be grateful.",
 '01': "Before analyzing anything, write down in one sentence what each variable measures and how. If you can't, you're not ready to analyze it yet.",
 '02': "`summary(data)` gives you the minimum, quartiles, median, mean and maximum of every column in one go. Run it first on any new dataset.",
 '03': "In R, `scale(x)` turns a whole column into z-scores at once. No need to do the arithmetic by hand.",
 '04': "Make the ugly, quick version of a graph first to see the pattern. Polish only the graphs you're going to show someone.",
 '05': "`cor(data)` on several columns gives you every correlation at once. Wrap it in `round(..., 2)` so it's readable.",
 '06': "After fitting a model, always run `plot(model)`. Four quick pictures can save you from a lot of wrong conclusions.",
 '07': "Before controlling for a variable, sketch three circles (X, Y and Z) with arrows showing what you think causes what. If an arrow runs from X into Z, think twice about controlling for Z.",
 '08': "When probabilities confuse you, turn them into counts: \"out of 1,000 students…\" Counting people is much easier than juggling percentages.",
 '09': "When you read \"p < .05,\" immediately ask: how big is the effect, and how wide is the confidence interval? The p-value alone never tells the whole story.",
 '10': "Look at the plots before you look at any assumption test. Your eyes catch the problems that matter; the tests mostly react to sample size.",
 '11': "`t.test(x, mu = 9)` tests whether the average of x differs from 9. Change `mu` to whatever benchmark you care about.",
 '12': "R's `t.test()` uses Welch's version by default. That's a good thing: keep the default unless you have a strong reason not to.",
 '13': "Decide which comparisons you care about before you look at the data. Then you can use planned contrasts, which are more powerful than testing every pair.",
 '14': "Measure your covariate before the program starts. If it's measured afterwards, the program might have changed it.",
 '15': "Draw the interaction plot before reading the ANOVA table. The picture tells you what the numbers will say.",
 '16': "With three factors, interpret from the top down: start with the three-way interaction, and only read lower effects on their own if the higher ones aren't significant.",
 '17': "Use `afex::aov_ez()` for repeated-measures ANOVA. It applies the sphericity correction for you, so you can't forget it.",
 '18': "In a mixed design, the interaction between group and time is usually the answer to your research question. Find that row first.",
 '19': "Report medians (not means) alongside rank-based tests, because that's closer to what the test actually compares.",
 '20': "`chisq.test(table)$expected` shows the expected count for every cell. Check that most are 5 or more before trusting the test.",
 '21': "Report Pillai's trace by default. It's the MANOVA statistic that holds up best when assumptions wobble.",
 '22': "Run `fa.parallel()` to decide how many factors to keep. It's more trustworthy than the old \"eigenvalue above 1\" rule.",
 '23': "To explain a logistic regression to anyone, convert the results into predicted chances for a few typical people. \"39% vs 25%\" lands better than \"an odds ratio of 1.9.\"",
 '24': "Before claiming a cause, list every other story that could explain the same correlation. If you can't rule them out, say \"associated with,\" not \"causes.\"",
 '25': "Write your analysis plan down (even in a dated email to yourself) before you look at the results. It's the easiest protection against fooling yourself.",
 '26': "Always use `set.seed()` before bootstrapping or shuffling, so you (and anyone else) get exactly the same answer next time.",
 '27': "Before fitting any model, ask: what was randomized, and what are people grouped in? The answers tell you what your model needs to include.",
 '28': "Make a table of how many answers are missing for each variable before you do anything else. `colSums(is.na(data))` does it in one line.",
 '29': "Try your Bayesian analysis with two or three different reasonable priors. If the answer barely changes, your data are doing the talking.",
}
