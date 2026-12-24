A = [
("Histograms: the shape of one variable", """
Think of sorting coins into jars by year: one jar for 2010–2014, one for 2015–2019, and so on. Line the jars up and look at how full each one is. A histogram does that with numbers: the jars are the **bins**, and the bar heights show how many values landed in each.

**Remember:** a histogram is jars of values, lined up so you can see the shape.
"""),
("Bin width changes the story", """
Bin width is like the zoom on a camera. Zoom out too far (wide bins) and every face in the crowd blurs together. Zoom in too close (narrow bins) and you're staring at pores and freckles that don't tell you anything about the crowd. Try a few zoom levels before you decide what the picture shows.

**Remember:** too wide hides the shape; too narrow invents bumps.
"""),
("Box plots: comparing groups", """
A box plot is a summary of a race at a glance. The line in the box is the runner who finished in the middle. The box holds the middle half of the runners. The whiskers stretch to the fastest and slowest regular finishers, and the dots are the unusual ones: the sprinter who flew and the runner who stopped for lunch.

**Remember:** line = median, box = middle half, whiskers = the regular range, dots = the unusual ones.
"""),
("Show the data, not just the box", """
A box plot is like a restaurant's star rating; the dots are the individual reviews. Four stars from 3 reviews and four stars from 3,000 reviews look identical as a rating. Showing the points lets readers see how many people are behind the summary and how they're spread.

**Remember:** when you can, show the reviews, not just the rating.
"""),
("Bar charts: counting categories", """
A bar chart is a tally on a whiteboard turned into bars. Each category gets one bar, and its height is the number of tally marks.

**Remember:** bar charts count categories; histograms show the shape of numbers.
"""),
("Two categorical variables", """
`position = "dodge"` is like a team photo with each team standing side by side: easy to compare **counts**. `position = "fill"` is like a pie cut into a bar: each bar adds up to 100%, which makes it easy to compare **shares** even when the groups are different sizes.

**Remember:** dodge to compare counts; fill to compare percentages.
"""),
("Scatterplots: two numeric variables", """
A scatterplot is a map of the class. Each student is a pin placed by two coordinates, such as hours studied (left to right) and score (bottom to top). Step back and you can see whether the pins form a trail going up, going down or just a crowd.

**Remember:** one dot per person, placed by two numbers.
"""),
("Line plots: change over time", """
A line plot is like a growth chart on a doorframe: marks at different ages, joined up to show the path. Lines say "these points are connected in order," so use them when the x-axis is time or another sequence, not for unrelated categories.

**Remember:** lines connect points in order; they're for change over time.
"""),
("Showing groups: color and facets", """
**Color** is everyone in one group photo, wearing team shirts. **Facets** are separate photos, one per team, laid side by side. If the group photo is too crowded to see anyone, take separate photos.

**Remember:** color = one crowded picture; facets = several tidy pictures.
"""),
("Making graphs readable", """
A graph is a road sign. Drivers have a second or two to understand it, so it needs a clear label, big enough text and no clutter. If someone has to squint or ask what an axis means, the sign has failed.

**Remember:** label everything, make it big, cut the clutter.
"""),
("How graphs mislead", """
A truncated y-axis is like a photo taken from a low angle: a short person can look like a giant. The person didn't change; the camera angle did. Always check where the y-axis starts before you judge how big a difference is.

**Remember:** check the axis before you believe the size of a gap.
"""),
("Quick graphs in base R", """
Base R graphs are a quick phone snapshot; ggplot2 is a properly framed photo. Use the snapshot to see what's there while exploring, and the framed photo for anything you'll show other people.

**Remember:** base R to explore, ggplot2 to present.
"""),
]
