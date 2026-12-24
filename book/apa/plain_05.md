### What the numbers mean in plain words

::: {.box .analogy}
A correlation is a **compass**, not a ruler. It tells you which way two variables point together (the sign) and how consistently (the size), but it has no units, so it can't tell you "how many points per point." That's the regression slope's job (Chapter 14).

**Remember:** *r* gives direction and strength; it doesn't give "per 1-point" amounts.
:::

::: {.box .meaning}
Here's each number from the correlation output, decoded:

| Number | Plain-English meaning |
|---|---|
| *r* = `r nz(ct$estimate)` | Students with **higher** stigma **tended** to report **lower** willingness to seek help, and vice versa. "Tended" matters: plenty of individual students don't fit the pattern. |
| The minus sign | Opposite directions: as one goes up, the other tends to go down. A plus sign would mean both tend to rise together. |
| Size `r nz(abs(ct$estimate))` | Moderate by the usual rough labels (about .1 small, .3 medium, .5 large). |
| *r*² = `r nz(ct$estimate^2)` | Stigma and willingness share about `r round(100 * ct$estimate^2)`% of their variation; the other `r 100 - round(100 * ct$estimate^2)`% is unrelated to stigma. |
| 95% CI [`r nz(ct$conf.int[1])`, `r nz(ct$conf.int[2])`] | The true correlation is plausibly anywhere in this range. All of it is negative, so the direction is clear. |
| *M* = `r f(mean(survey$help_intent, na.rm = TRUE))`, *SD* = `r f(sd(survey$help_intent, na.rm = TRUE))` (willingness) | A typical student scored around `r f(mean(survey$help_intent, na.rm = TRUE))` on the 1–7 scale. If scores are roughly bell-shaped, about two-thirds of students fall within `r f(sd(survey$help_intent, na.rm = TRUE))` points of that (Chapter 8's 68% rule). |
:::

::: {.box .mistake}
Don't write "a 1-point increase in stigma lowers willingness by .44." *r* isn't measured in points, and a correlation doesn't show that one variable causes the other.
:::
