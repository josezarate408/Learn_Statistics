A = [
("Why not ordinary regression?", """
Fitting a straight line to yes/no data is like using a ruler to trace the shape of a light switch: a switch is off, then on. A straight line will happily predict "120% chance" or "−15% chance," which makes no sense. Logistic regression uses an S-shaped curve that stays between 0 and 1.

**Remember:** yes/no outcome → an S-curve (logistic), not a straight line.
"""),
("Probability, odds and log-odds", """
Think of three ways to give the same temperature: Celsius, Fahrenheit and Kelvin. Probability (0 to 1), odds (0 to infinity) and log-odds (−∞ to +∞) are three scales for the same chance. Logistic regression does its math on the log-odds scale, where a straight line works, then converts back.

**Remember:** probability → odds → log-odds are three scales for the same chance.
"""),
("Odds ratios", """
An odds ratio is a multiplier, like a price tag "×1.9." OR = 1.9 means the odds of seeking help are multiplied by 1.9 in CRMHL schools. OR = 1 means "no change," and below 1 means the odds shrink.

**Remember:** OR > 1 raises the odds, OR < 1 lowers them, OR = 1 does nothing.
"""),
("Predicted probabilities", """
Odds ratios are like a currency exchange rate; predicted probabilities are the actual price in your pocket. Readers understand "a typical CRMHL student has a 40% chance versus 25% in control" far more easily than "OR = 1.9."

**Remember:** report predicted probabilities for realistic students alongside odds ratios.
"""),
("Testing and comparing models", """
It's like asking whether a more detailed map actually gets you there faster. The likelihood-ratio test compares the simpler model with the richer one and asks whether the extra detail improves the fit by more than chance.

**Remember:** `anova(small, big, test = "Chisq")` asks whether the added predictors help.
"""),
("From probabilities to decisions: classification", """
A threshold is like a spam filter setting: mark an email as spam if the chance is above some cutoff. Set it low and you catch more spam but lose some real emails; set it high and real emails get through but so does more spam.

**Remember:** the threshold turns probabilities into yes/no decisions, and every setting is a trade-off.
"""),
("The confusion matrix", """
Think of a metal detector at an airport. **True positive:** it beeps and there's metal. **False positive:** it beeps at a belt buckle you forgot to take off. **False negative:** it stays silent and someone walks through with keys. **True negative:** silent, and nothing there.

**Remember:** the confusion matrix counts the four ways a yes/no prediction can turn out.
"""),
("Moving the threshold", """
It's the volume knob on a baby monitor. Turn it up and you hear every cry (high recall) but also every rustle (low precision). Turn it down and you sleep better but might miss a cry.

**Remember:** lower threshold = more catches and more false alarms.
"""),
("The ROC curve and AUC", """
AUC is like a "who's more likely" game. Pick one student who sought help and one who didn't. AUC is how often the model gives the help-seeker the higher score. 0.5 is coin-flipping; 1.0 is never wrong.

**Remember:** AUC = the chance the model ranks a random "yes" above a random "no."
"""),
]
