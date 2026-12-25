## Page: Benefits of multilevel models, and fixed vs random coefficients

:::: {.qpage}
::: {.qstep}
**Where we are.** The earlier pages showed the problem: students in the same school are a bit alike, so treating 564 students as fully independent makes us overconfident. A **multilevel model** fixes that by modelling both levels at once: students (level 1) inside schools (level 2).

**Benefits of multilevel models:**

- **Honest uncertainty** when people are grouped (students in schools, measurements within people).
- **No need to average away detail:** you keep every student instead of analyzing 20 school means.
- **Missing data are fine:** a student missing one time point still contributes the others.
- **Questions at several levels:** how much do schools differ? Does a predictor matter more in some schools?
- **No sphericity assumption** for repeated measures (Chapter 17).
:::

::: {.qstep}
**Fixed vs random coefficients.**

- A **fixed** coefficient is one number for everyone: "the program lowers stigma by 0.42 points."
- A **random** coefficient is allowed to **vary across groups**, and the model estimates how much it varies:
  - a **random intercept:** each school has its own starting level;
  - a **random slope:** each school has its own effect of a predictor.
- **What this means:** random effects describe the **spread** across schools, not each school separately. The model estimates one number for "how much do schools typically differ," instead of 20 separate school effects. Think of a fixed effect as the average route for a delivery company and the random effect as how much each driver's route usually differs from it.
:::

::: {.qstep}
**The multilevel model**, written in two levels. (The small letters below the line are labels: *i* = student, *j* = school. γ is the Greek letter gamma.)

- **Level 1 (students):** stigma~ij~ = b~0j~ + b~1~ × CRMHL~j~ + error~ij~
- **Level 2 (schools):** b~0j~ = γ~00~ + u~0j~, where u~0j~ is school *j*'s bump up or down.
- **What this means:** each school's intercept is the overall intercept plus its own random deviation. In plain words: every school starts from the overall average, then gets nudged up or down by its own amount.
:::
::::

<details class="check"><summary>A model lets the effect of stigma differ from school to school. Is that a fixed or random slope?</summary><div>A random slope.</div></details>

