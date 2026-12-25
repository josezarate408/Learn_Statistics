A good graph shows in a second what a table hides: the shape of the data, how groups compare and whether something has gone wrong. This chapter teaches **ggplot2**, R's graphing package, one piece at a time, then uses it for every graph a researcher needs.

::: {.qnote}
**The whole chapter in one breath:** a ggplot is built in **layers**. Start with the data and say which column goes on which axis (**aesthetics**), then add shapes (**geoms**) and finish with labels and a **theme**. Pick the graph by your variables: scatterplots for two numbers, histograms, box plots and density plots for one number, and bar or line graphs for means.
:::

::: {.qprev}
Chapter 3 placed single values inside a distribution. Chapter 4 draws whole distributions, and comparisons between groups.
:::

::: {.qkey}
| Word | In plain words |
|---|---|
| ggplot2 | R's most popular graphing package. You build each graph in layers. |
| layer | one piece of a graph, added with `+`. |
| geom | the shape that shows the data: points, bars, lines, boxes. |
| aesthetic (`aes()`) | which column controls which visual property: x position, y position, color, size. |
| stat | the calculation behind a geom, like counting values for a histogram. |
| overplotting | dots piling on top of each other so you can't see how many there are. |
| theme | the look of everything that isn't data: background, fonts, gridlines. |
| error bar | a line showing the uncertainty around a mean, usually its 95% confidence interval. |
:::

::: {.qproblem}
**Show the CRMHL program's results in pictures.** By the end of the chapter we'll have a set of clear, honest graphs of stigma, willingness and sleep.
:::

