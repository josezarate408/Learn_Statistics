A = [
("A quick refresher on correlation", """
Back to the dancers from Chapter 5: r tells you whether they move in the same direction and how tightly they stay in step. Regression goes a step further and writes down the choreography, so you can predict one dancer's move from the other's.

**Remember:** correlation describes how tightly two variables move together; regression gives the line for predicting one from the other.
"""),
("Rank correlation", """
As in Chapter 5, Spearman judges by order of finish rather than exact times, so a single runner who walks the course can't pull the whole result.

**Remember:** skewed data, ranks or outliers → Spearman.
"""),
("Which line is \"best\"?", """
Imagine every dot connected to the line by a rubber band. Each band stretches by that dot's residual, and squaring means long stretches pull much harder. The least-squares line is where the line settles when all the bands are pulling against each other.

**Remember:** OLS picks the line with the smallest total of squared residuals.
"""),
("Fitting a regression in R", """
The formula `help_intent ~ stigma_post` reads like a sentence: "willingness to seek help, explained by stigma." The thing on the left is what you want to predict; the things on the right are your clues.

**Remember:** `lm(outcome ~ predictor)`: read `~` as "explained by."
"""),
("Making predictions", """
A fitted line is a recipe: "start at the intercept, add the slope for each unit of x." `predict()` follows the recipe for whatever x you give it, like converting Celsius to Fahrenheit with a formula.

**Remember:** prediction = intercept + slope × x.
"""),
("Multiple regression", """
Think of a house price. Size matters, but so do location and age. Multiple regression asks: "How much does an extra bedroom add to the price **for houses in the same neighborhood and of the same age**?" Each slope is a predictor's effect with the others held still.

**Remember:** each slope = the effect of that predictor, holding the others constant.
"""),
("Standardized coefficients", """
Comparing a slope "per point of stigma" with one "per dollar of income" is like comparing distances in miles and kilometers. Standardizing converts everything to the same unit (SDs), so you can see which predictor moves the outcome most.

**Remember:** β = SDs of change in the outcome per 1-SD change in the predictor.
"""),
("How good is the model?", """
R² is how much of the mystery your clues solve. If students' willingness varies a lot and your predictors explain 30% of that variation, R² = .30. Adjusted R² is a stricter judge that docks points for every extra clue, so useless clues can't inflate the score.

**Remember:** R² = share of variation explained; adjusted R² penalizes adding weak predictors.
"""),
("Checking assumptions", """
Residuals are the leftovers after the model has done its best. If the leftovers show a pattern (a curve, a funnel), the model missed something, like crumbs on a plate showing which part of the meal nobody ate.

**Remember:** check the residuals: no pattern, even spread, roughly normal.
"""),
("Confidence versus prediction intervals", """
Predicting the **average** height of all 12-year-olds is easy to pin down. Predicting the height of **one particular** 12-year-old is much harder, because individuals vary. The confidence interval is for the average; the prediction interval is for one person, and it's always wider.

**Remember:** CI = the average person; prediction interval = one person (wider).
"""),
]
