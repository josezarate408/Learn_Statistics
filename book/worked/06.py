W = {
"The grammar of graphics": r"""
**Problem.** You want a scatterplot of sleep (x) against willingness to seek help (y), with points coloured by condition. Name the data, aesthetics and geom, then write the code.

1. **Data**: `survey`.
2. **Aesthetics** (which variable goes where): `x = sleep_hrs`, `y = help_intent`, `colour = condition`.
3. **Geom** (what shape draws each row): points, `geom_point()`.

```{r wk-grammar, fig.height=3.4}
ggplot(subset(survey, !is.na(help_intent)), aes(x = sleep_hrs, y = help_intent, colour = condition)) +
  geom_point(alpha = 0.5)
```

**Answer:** Every ggplot is data + aesthetics + geom, added together with `+`.
""",
"Histograms": r"""
**Problem.** Ten students' sleep hours: 6.0, 6.5, 7.0, 7.2, 7.5, 7.8, 8.0, 8.1, 8.6, 9.4. Make a histogram by hand with 1-hour bins starting at 6.

1. Bin 6–7: 6.0, 6.5 → **2**. (A value exactly on the edge, like 7.0, goes in the next bin.)
2. Bin 7–8: 7.0, 7.2, 7.5, 7.8 → **4**.
3. Bin 8–9: 8.0, 8.1, 8.6 → **3**.
4. Bin 9–10: 9.4 → **1**.
5. Draw bars of heights 2, 4, 3, 1. Check: $2 + 4 + 3 + 1 = 10$.

```{r wk-hist, fig.height=3}
sl <- data.frame(h = c(6.0, 6.5, 7.0, 7.2, 7.5, 7.8, 8.0, 8.1, 8.6, 9.4))
ggplot(sl, aes(h)) + geom_histogram(breaks = 6:10, closed = "left", fill = blue, colour = "white") + labs(x = "Sleep (hours)", y = "Students")
```

**Answer:** The peak is in the 7–8 hour bin, with a few students on each side.
""",
"Bin width changes the story": r"""
**Problem.** Using the same ten sleep values, redraw with 2-hour bins (6–8, 8–10). What changes?

1. Bin 6–8: 6.0, 6.5, 7.0, 7.2, 7.5, 7.8 → 6.
2. Bin 8–10: 8.0, 8.1, 8.6, 9.4 → 4.
3. Only two bars: the peak around 7–8 hours and the lone 9.4 disappear into wide bins.

**Answer:** Wider bins hide detail; very narrow bins make noise look like bumps. Try a few widths before choosing.
""",
"Describing a shape in words": r"""
**Problem.** A histogram of counselor visits has a tall bar at 0, shorter bars at 1, 2 and 3, and a few tiny bars stretching out to 20. Describe it with the four Ss: shape, center, spread, strange things.

1. **Shape**: one peak at 0, long tail to the right → **right-skewed**.
2. **Center**: most students are at 0–2 visits, so the median is low (likely 0 or 1).
3. **Spread**: wide, from 0 to 20.
4. **Strange**: a few students with 15–20 visits, worth checking (real high users, or data errors?).

**Answer:** Right-skewed, centered near 0–1 visits, spread out to 20, with a handful of extreme values. Use the median, not the mean, to summarize it.
""",
"Box plots": r"""
**Problem.** Draw a box plot by hand for quiz scores 2, 5, 6, 6, 7, 8, 8, 9, 10, 18.

1. Five-number summary (R's default quantiles): min 2, Q1 = 6, median = $(7 + 8)/2 = 7.5$, Q3 = 8.75, max 18.
2. IQR $= 8.75 - 6 = 2.75$. Fences: lower $6 - 1.5 \times 2.75 = 1.875$; upper $8.75 + 1.5 \times 2.75 = 12.875$.
3. 18 is above the upper fence → plotted as a separate dot (an outlier). The whisker stops at 10, the largest value inside the fence. 2 is inside the lower fence, so the lower whisker reaches 2.

```{r wk-box, fig.height=2.4}
q <- data.frame(s = c(2, 5, 6, 6, 7, 8, 8, 9, 10, 18))
quantile(q$s)
ggplot(q, aes(x = s, y = "")) + geom_boxplot(fill = blue, alpha = 0.4, width = 0.4) + labs(x = "Quiz score", y = NULL)
```

**Answer:** Box from 6 to 8.75, line at 7.5, whiskers to 2 and 10, and a dot at 18.
""",
"Show the data, not just the box": r"""
**Problem.** Two classes both have median 7 and the same box, but class A has 30 students and class B has 4. Why add the raw points?

1. A box plot of 4 students uses only 4 numbers, but looks just as "solid" as a box for 30.
2. Adding jittered points shows how many students sit behind each box and where they cluster.

**Answer:** Add `geom_jitter()` (or use a violin plus points) so readers can see sample size and any gaps or clusters the box hides.
""",
"Bar charts": r"""
**Problem.** A class of 20 picks a favorite lunch: pizza 8, tacos 6, salad 2, pasta 4. Make the bar chart and give each bar's percentage.

1. Percentages: pizza $8/20 = 40\%$, tacos 30%, pasta 20%, salad 10%.
2. Order bars from most to least popular so the pattern is easy to read.

```{r wk-bar, fig.height=3}
lunch <- data.frame(food = c("pizza", "tacos", "pasta", "salad"), n = c(8, 6, 4, 2))
ggplot(lunch, aes(reorder(food, -n), n)) + geom_col(fill = blue) + labs(x = NULL, y = "Students")
```

**Answer:** Pizza 40%, tacos 30%, pasta 20%, salad 10%.
""",
"Two categorical variables": r"""
**Problem.** In grade 6, 12 of 40 students sought help; in grade 8, 15 of 30 did. Which grade sought help more, and how should you plot it?

1. Raw counts say grade 8 (15 vs 12), but the grades are different sizes.
2. Percentages: grade 6 $12/40 = 30\%$; grade 8 $15/30 = 50\%$.
3. Plot **percentages** (a filled bar with `position = "fill"`), not counts.

**Answer:** Grade 8 sought help more often: 50% vs 30%. Compare groups of different sizes with proportions.
""",
"Scatterplots": r"""
**Problem.** Plot hours studied against quiz score for (1, 2), (2, 4), (3, 5), (4, 4), (5, 5), and describe what you see.

```{r wk-scatter, fig.height=3}
d5 <- data.frame(hours = 1:5, score = c(2, 4, 5, 4, 5))
ggplot(d5, aes(hours, score)) + geom_point(size = 3, colour = blue) + labs(x = "Hours studied", y = "Quiz score")
```

1. Direction: upward.
2. Form: rises quickly, then levels off around 4–5.
3. Strength: fairly strong (Chapter 5 found $r = 0.77$).

**Answer:** A positive relationship that flattens out: extra hours help less after about three.
""",
"Line plots": r"""
**Problem.** Average stigma in CRMHL schools was 2.9 before, 2.5 after and 2.6 six months later. Plot the trend and describe it.

```{r wk-line, fig.height=3}
tr <- data.frame(time = factor(c("Before", "After", "6 months"), levels = c("Before", "After", "6 months")), stigma = c(2.9, 2.5, 2.6))
ggplot(tr, aes(time, stigma, group = 1)) + geom_line(colour = blue, linewidth = 1.2) + geom_point(size = 3) + labs(x = NULL, y = "Mean stigma")
```

**Answer:** Stigma drops 0.4 after the program, then creeps up 0.1. Lines suit values measured in order over time.
""",
"Showing groups": r"""
**Problem.** You want to compare the distribution of sleep across 3 grades and 2 conditions (6 groups). Which approach is clearer: 6 colours on one histogram, or small panels?

1. Six overlapping coloured histograms are hard to read.
2. **Facets** draw one small panel per group on the same axes, so you compare shapes directly.

```{r wk-facet, fig.height=3.6}
ggplot(survey, aes(sleep_hrs)) + geom_histogram(binwidth = 0.5, fill = blue, colour = "white") + facet_grid(condition ~ grade) + labs(x = "Sleep (hours)", y = NULL)
```

**Answer:** Use `facet_grid()` or `facet_wrap()` when there are more than two or three groups.
""",
"Making graphs readable": r"""
**Problem.** A graph has axis labels `help_intent` and `cond`, a grey background and tiny text. List four fixes.

1. Replace code names with words: "Willingness to seek help (1–7)" and "Condition", using `labs()`.
2. Add a title that states the finding, e.g. "CRMHL students were more willing to seek help."
3. Use a clean theme and larger text: `theme_minimal(base_size = 16)`.
4. Use colours that are colour-blind friendly and keep them consistent across graphs.

**Answer:** Clear labels with units, a message title, readable text, sensible colours.
""",
"How graphs mislead": r"""
**Problem.** A bar chart shows means of 4.5 and 5.1, with the y-axis running from 4.4 to 5.2. How much bigger does the second bar **look**, and how much bigger is it really?

1. Bar heights above 4.4: $4.5 - 4.4 = 0.1$ and $5.1 - 4.4 = 0.7$. The second bar looks $0.7/0.1 = 7$ times taller.
2. Real ratio: $5.1/4.5 = 1.13$, about 13% bigger.

**Answer:** It looks 7× bigger but is only 13% bigger. Bars should start at zero (or at the scale's minimum, with that stated clearly).
""",
"Saving graphs": r"""
**Problem.** Save your last plot as a 6 × 4 inch PNG good enough for a slide.

```{r, eval=FALSE}
p <- ggplot(survey, aes(sleep_hrs)) + geom_histogram(binwidth = 0.5)
ggsave("figures/sleep_hist.png", p, width = 6, height = 4, dpi = 300)
```

**Answer:** `ggsave()` with width, height and `dpi = 300` gives a sharp image. Save into a `figures/` folder inside your project.
""",
"Quick graphs in base R": r"""
**Problem.** You just want a quick look at sleep and its link with help-seeking, without ggplot.

```{r wk-base, fig.height=3.2, fig.width=8}
par(mfrow = c(1, 2))
hist(survey$sleep_hrs, main = "Sleep", xlab = "Hours")
plot(survey$sleep_hrs, survey$help_intent, xlab = "Sleep", ylab = "Willingness")
```

**Answer:** `hist()`, `boxplot()` and `plot()` are great for a 5-second check; use ggplot for graphs you'll share.
""",
}
