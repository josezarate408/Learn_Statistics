## Page: When to use factor analysis, and what factors are

:::: {.qpage}
```{r n22_data, include=FALSE}
library(psych)
att <- read.csv("school_attitudes.csv")[, -1]
```

::: {.qstep}
**Where we're going.** A questionnaire often asks several questions (**items**) about the same idea. "I'd feel embarrassed to see a counselor" and "People would think less of me if I got help" both tap **stigma**. **Factor analysis** looks at how the items correlate and finds the hidden ideas (**factors**) that explain why some items go together.

**Think of it like…** sorting a pile of songs into playlists without knowing the genres. Songs that people tend to like together end up in the same playlist, and only afterwards do you look inside and name each playlist ("rock," "jazz"). Factors are the playlists; items are the songs.

**When to use factor analysis:**

- to understand the **structure** of a questionnaire: which items go together;
- to **reduce** many items to a few scores;
- to check that a new scale measures what it's meant to (a step toward validity).

Our data: 12 items answered by the same 600 students on a 1–5 scale. They were written to cover stigma (`stig1`–`stig4`), openness to seeking help (`open1`–`open4`) and peer support (`peer1`–`peer4`). `open4` is worded the opposite way ("I'd rather handle problems alone"). (These items are simulated for teaching; the data file `school_attitudes.csv` is with the other practice data.)
:::

::: {.qstep}
**Factors, graphically.** A **loading** is how strongly an item relates to a factor, like a correlation (from −1 to +1). Picture each factor as an **axis**, and each item as a point placed by its loadings: items that cluster near one axis belong to that factor.

**Mathematically,** each item is modeled as a weighted sum of the factors plus its own unique part:

item = loading~1~ × factor~1~ + loading~2~ × factor~2~ + … + unique error

- **What this means:** a high loading = the item is a good indicator of that factor.
- **Factor scores:** each student's estimated position on each factor, which can be used in later analyses.
:::

::: {.qstep}
**Communality** is the share of an item's spread explained by the factors together (an item with a communality of .60 shares 60% of its variation with the factors); the rest is unique to that item. **Choosing a method** (how R estimates the factors): maximum likelihood (`fm = "ml"`) gives fit statistics and suits roughly normal items; principal axis (`fm = "pa"`) is sturdier when items are skewed.
:::
::::

<details class="check"><summary>An item has loadings of .72 on factor 1 and .05 on factor 2. Which factor does it belong to?</summary><div>Factor 1.</div></details>

