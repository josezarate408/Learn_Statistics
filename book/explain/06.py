E = [
("geom_something() +", [
 "This is a pattern, not real code:",
 "",
 "- `ggplot(data, aes(x = ..., y = ...))` names the data and says which columns go on which axis. `aes` is short for *aesthetics*: what each column controls.",
 "- `geom_something()` picks the shape to draw: `geom_point()`, `geom_histogram()`, `geom_boxplot()` and so on.",
 "- `labs()` sets the axis labels.",
 "- Each `+` adds a layer. It must go at the **end** of a line, not the start of the next one.",
]),
("=library(ggplot2)", [
 "`library(ggplot2)` switches on the graph package (install it once first with `install.packages(\"ggplot2\")`), and `read.csv()` loads the survey.",
]),
("geom_histogram(binwidth = 0.5, fill = blue, colour = \"white\") +\n  labs(x = \"Hours of sleep\", y = \"Number of students\")", []),
]
E = [e for e in E if e[1]]
E += [
("labs(x = \"Hours of sleep\", y = \"Number of students\")", [
 "- `aes(x = sleep_hrs)`: a histogram needs only an x variable; R counts the y for you.",
 "- `geom_histogram(binwidth = 0.5, ...)` makes bins half an hour wide. `fill` colours the bars and `colour = \"white\"` outlines them so they don't blur together. (`blue` is a colour code stored at the start of the chapter.)",
 "- `labs()` names the axes.",
]),
("labs(x = \"Counselor visits this year\"", [
 "Same recipe as before, with `binwidth = 1` because visits are whole numbers.",
]),
("geom_boxplot(fill = c(grey, blue), width = 0.5, na.rm = TRUE)", [
 "- `aes(x = condition, y = stigma_post)`: one box per condition.",
 "- `geom_boxplot()` draws the boxes. `fill` colours the two boxes, `width` makes them narrower, and `na.rm = TRUE` quietly skips missing scores.",
 "- `x = NULL` in `labs()` removes the x-axis title, since the group names say enough.",
]),
("geom_violin(fill = \"#e8f4f8\"", [
 "Three layers on top of each other:",
 "",
 "- `geom_violin()` draws the smooth shape of each distribution. `colour = NA` removes its outline.",
 "- `geom_jitter()` draws every student as a dot, nudged slightly sideways (`width`) and up/down (`height`) so dots don't hide each other. `alpha = 0.3` makes them see-through.",
 "- `geom_boxplot(width = 0.12, outlier.shape = NA, fill = NA)` adds a thin, hollow box without separate outlier dots, since every point is already shown.",
]),
("geom_bar(fill = blue) +", [
 "`geom_bar()` counts the rows in each category for you, so you only give an x variable.",
]),
("pct <- aggregate(sought_help ~ condition", [
 "- `aggregate(sought_help ~ condition, data = survey, FUN = mean)` averages `sought_help` (1 = yes, 0 = no) for each condition: the proportion who sought help.",
 "- `pct$percent <- 100 * ...` turns proportions into percentages.",
 "- `geom_col()` draws bars whose heights you supply (`y = percent`).",
 "- `geom_text(aes(label = ...), vjust = -0.5)` writes the percentage just above each bar. `paste0(round(percent), \"%\")` glues the rounded number to a % sign.",
 "- `scale_y_continuous(limits = c(0, 50))` makes the y-axis run from 0 to 50.",
]),
("survey$help <- ifelse(survey$sought_help == 1", [
 "- The first line makes a text column: \"Sought help\" if `sought_help` is 1, otherwise \"Did not\".",
 "- `subset(survey, !is.na(help))` drops students with no answer.",
 "- `aes(x = factor(grade), fill = help)`: one bar per grade (`factor()` treats grade as a category), coloured by help-seeking.",
 "- `position = \"fill\"` stretches every bar to 100%, so each bar shows shares.",
 "- `scale_fill_manual(values = ...)` picks the two colours, and `scales::percent` labels the y-axis as percentages.",
]),
("geom_smooth(method = \"lm\"", [
 "- `geom_jitter()` draws the dots with a little random nudge, because many students share the same scores.",
 "- `geom_smooth(method = \"lm\", se = FALSE)` adds a straight trend line (`lm` = linear model) without its shaded uncertainty band. `formula = y ~ x` just says \"y depends on x.\"",
]),
("means <- data.frame(", [
 "- The `data.frame()` builds a 4-row table of averages:",
 "    - `time` repeats Before/After twice, made a factor so Before is drawn first.",
 "    - `condition` repeats each group twice.",
 "    - `stigma` holds four means. `survey$stigma_pre[survey$condition == \"control\"]` picks control students' pre-test scores before averaging them.",
 "- In `ggplot()`, `colour = condition` gives each group its own colour and `group = condition` tells R which points to join with a line.",
 "- `geom_line()` draws the lines and `geom_point()` the dots; `scale_colour_manual()` sets the colours.",
]),
("facet_wrap(~ grade, labeller = label_both)", [
 "`facet_wrap(~ grade)` draws a separate small histogram for each grade. `labeller = label_both` labels the panels \"grade: 6\" rather than just \"6\".",
]),
("counts <- as.data.frame(table(survey$home_language))", [
 "- `table()` counts each language and `as.data.frame()` turns the counts into a table with two columns, which `names()` renames to `language` and `n`.",
 "- `reorder(language, n)` sorts the bars by count.",
 "- `coord_flip()` turns the chart sideways so long labels are easy to read.",
 "- `title` in `labs()` adds a title, and `theme_minimal(base_size = 16)` uses a clean look with larger text.",
]),
("ggsave(\"output/sleep_histogram.png\"", [
 "- `ggsave()` saves the last plot you made. The file ending (.png, .pdf) sets the format.",
 "- `width` and `height` are in inches; `dpi = 300` sets the sharpness for PNGs.",
]),
("par(mfrow = c(2, 2), mar = c(4, 4, 2, 1))", [
 "- `par(mfrow = c(2, 2))` splits the picture into 2 × 2 panels; `mar` sets the margin sizes.",
 "- `hist()` draws a histogram, `boxplot(y ~ group, data = ...)` one box per group, `plot(x, y)` a scatterplot and `barplot(table(...))` a bar chart of counts.",
 "- `main`, `xlab` and `ylab` set the title and axis labels.",
]),
# worked
("geom_point(alpha = 0.5)", ["`colour = condition` inside `aes()` colours each dot by group; `alpha = 0.5` makes dots half see-through."]),
("sl <- data.frame(h = c(6.0", ["`breaks = 6:10` sets the bin edges at 6, 7, 8, 9, 10, and `closed = \"left\"` puts a value like 7.0 in the 7–8 bin."]),
("q <- data.frame(s = c(2, 5, 6", ["`quantile()` prints the five-number summary; `y = \"\"` draws a single sideways box."]),
("lunch <- data.frame(food", ["`reorder(food, -n)` sorts the bars from largest to smallest count (the minus flips the order)."]),
("d5 <- data.frame(hours = 1:5", ["One dot per row; `size = 3` makes the dots bigger."]),
("tr <- data.frame(time = factor(", ["`factor(..., levels = ...)` keeps the time points in order, and `group = 1` tells R all three points belong to one line."]),
("facet_grid(condition ~ grade)", ["`facet_grid(condition ~ grade)` makes a grid of panels: rows for conditions, columns for grades."]),
("p <- ggplot(survey, aes(sleep_hrs))", ["Storing the plot as `p` lets you pass it to `ggsave()` by name."]),
("par(mfrow = c(1, 2))", ["`par(mfrow = c(1, 2))` puts two plots side by side; `hist()` and `plot()` draw them with one line each."]),
]
