## Page: An introduction to regression: some important information about straight lines

:::: {.qpage}
::: {.qstep}
**Where we're going.** A correlation says how strongly two variables move together. **Regression** goes one step further: it draws the line that best fits the dots, so you can **predict** one variable (the **outcome**, here willingness to seek help) from another (the **predictor**, here stigma).

Every straight line is described by just **two numbers**:

- the **intercept** (*b*~0~): where the line crosses the y-axis, the predicted outcome when the predictor is 0;
- the **slope** (*b*~1~, also called the **gradient**): how much the line rises (or falls) for each 1-step move to the right. Think of it as the line's **step size**: every time X goes up by 1, Y takes one step of this size (up if positive, down if negative).

**predicted outcome = b~0~ + b~1~ × predictor**

**A tiny example.** A taxi charges $3 to get in plus $2 per mile. The fare is: fare = 3 + 2 × miles. The **intercept** is 3 (what you pay for 0 miles) and the **slope** is 2 (each extra mile adds $2). A 5-mile ride costs 3 + 2 × 5 = $13. A regression line works exactly the same way.
:::

::: {.qstep}
```{r n06_lines, echo=FALSE, fig.height=4.4}
ln <- rbind(data.frame(p = "Same intercept,\ndifferent slopes", g = rep(c("b1 = +1", "b1 = 0", "b1 = −1"), each = 2), x = c(0, 5), y = c(3, 8, 3, 3, 3, -2)),
            data.frame(p = "Same slope,\ndifferent intercepts", g = rep(c("b0 = 1", "b0 = 3", "b0 = 5"), each = 2), x = c(0, 5), y = c(1, 3.5, 3, 5.5, 5, 7.5)))
ggplot(ln, aes(x, y, colour = g)) + geom_line(linewidth = 1.2) + facet_wrap(~p) +
  scale_colour_manual(values = c(blue, grey, orange, purple, green, red)) + labs(x = "Predictor", y = "Outcome", colour = NULL) +
  theme(legend.position = "bottom")
```

- **Reading the graph:** the left panel shows three lines that all start at the same point (same intercept) but tilt differently (different slopes). The right panel shows three lines with the same tilt, shifted up or down (different intercepts).
- **What this means:** a **positive** slope rises, a **negative** slope falls, and a slope of **0** is flat (the predictor makes no difference). The intercept just moves the whole line up or down.
- **Why it helps:** once you know these two numbers you can draw the line and predict anyone's outcome.
:::

::: {.qnote}
**Remember:** every prediction comes with a **residual**, the miss between the real score and the line. Real data never sit exactly on the line: outcome = b~0~ + b~1~ × predictor + residual.
:::
::::

<details class="check"><summary>A regression line has slope 0. What does that say about the predictor?</summary><div>The predicted outcome is the same at every value of the predictor, so it doesn't help predict the outcome.</div></details>

