## Summary

- **Factorial ANOVA** handles two or more independent variables (**factors**) at once. Every combination of levels is a **cell**; a **completely crossed** design has every combination, ideally with equal numbers per cell.
- A three-way ANOVA tests **seven effects**: three main effects, three **first-order** (two-way) interactions and one **second-order** (three-way) interaction. Interpret from the top down.
- Sums of squares: SS~Total~ first; main effects from the level means; each interaction from its **cell** means minus the effects it contains; SS~Within~ = SS~Total~ − SS~all\ cells~. Each F = (SS ÷ df) ÷ MS~Within~.
- In R: `aov(y ~ A * B * C)` for equal cell sizes; with unequal cell sizes, use Type III: `car::Anova(lm(y ~ A * B * C, contrasts = list(...sum contrasts...)), type = 3)`.
- Follow up interactions with interaction plots (one panel per level of the third factor) and **simple effects** (`emmeans(fit, pairwise ~ A | C)`). Report η² or ω².
- **Grouping variables** (like gender) can reduce error variance, but their effects are hard to interpret because many things go along with group membership.
- The main weakness: more factors means more, smaller cells, so results from small cells, especially interactions and post hoc tests, can be chance. Collect enough data to fill every cell.
