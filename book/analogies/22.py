A = [
("A first example: what share seek help?", """
Think of a weather forecaster updating tomorrow's forecast. They start with what's typical for the season (the **prior**), look at today's radar (the **data**) and combine them into an updated forecast (the **posterior**). With a lot of radar data, the starting guess barely matters.

**Remember:** prior + data → posterior. More data, less influence from the prior.
"""),
("Summarizing the posterior", """
A credible interval says what most people **think** a confidence interval says: "there's a 95% chance the true value is in here, given the data and the prior." It's like a forecast saying "high between 61 and 67 degrees, 95% likely."

**Remember:** 95% credible interval = a 95% probability the value is inside, given your model and prior.
"""),
("Comparing two groups", """
Simulation is like rolling two sets of loaded dice, each built to match one group's posterior, 20,000 times, and counting how often the CRMHL die beats the control die. The share of wins is the probability CRMHL is higher.

**Remember:** draw from each posterior, subtract, and count; Bayesian questions become counting questions.
"""),
("Choosing priors", """
A prior is like the starting odds a bookmaker sets before a game. A flat prior is "I have no idea." An informative prior is "based on last season, team A usually wins." Either way, once the game is played (the data arrive), the odds update.

**Remember:** priors should be justified and reported; check whether different reasonable priors change the conclusion.
"""),
("Bayes factors", """
A Bayes factor is like scoring two weather forecasters after the fact. If one said "rain" and the other said "sun," and it rained, the first one predicted better. BF = 10 means the data were 10 times more likely under one hypothesis than the other.

**Remember:** the Bayes factor = how many times better one hypothesis predicted the data. About 3 is weak, 10 is strong.
"""),
("Bayesian models in practice", """
MCMC is like mapping a dark room by walking around it with a flashlight and noting where you spend most of your time. After thousands of steps, the places you visited most often are where the posterior is highest.

**Remember:** MCMC gives you thousands of draws from the posterior; summarize them as you did with `rbeta()`.
"""),
("Which should you use?", """
Frequentist and Bayesian approaches are like two maps of the same city: one shows the streets, one shows the subway. They describe the same place but answer slightly different questions.

**Remember:** frequentist asks "how surprising are these data if nothing's going on?"; Bayesian asks "given the data, how likely is each value?"
"""),
]
