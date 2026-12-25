A = [
("**Reverse-code** items worded the opposite way", r"""
::: {.qformula}
$$x_{\text{reversed}} = (\text{min} + \text{max}) - x$$

| Symbol | Means | 1–5 scale |
|---|---|---|
| min, max | the lowest and highest possible answers | 1 and 5 |
| $x$ | the original answer | 2 |
| $x_{\text{reversed}}$ | the flipped answer | 6 − 2 = 4 |
:::
"""),
("**Scale scores** with a missing-item rule", r"""
::: {.qformula}
$$\text{scale score} = \frac{\sum \text{answered items}}{\text{number answered}} \quad \text{if number answered} \ge 3$$

| Symbol | Means | Example |
|---|---|---|
| answered items | the items the student didn't skip | 2, 3, 3 |
| number answered | how many they answered | 3 (of 4) |
| scale score | their average | 8 ÷ 3 = 2.67; with only 2 answered → NA |
:::
"""),
("**z-scores** flag values far from the mean", r"""
::: {.qformula}
$$z = \frac{x - \bar{x}}{s}, \qquad \text{fences} = Q_1 - 1.5\,IQR \ \text{ and } \ Q_3 + 1.5\,IQR$$

| Symbol | Means | Flag when |
|---|---|---|
| $z$ | distance from the mean in SDs | beyond about ±3 |
| $Q_1, Q_3, IQR$ | quartiles and interquartile range | |
| fences | Tukey's limits | below the lower or above the upper fence |
:::
"""),
]
