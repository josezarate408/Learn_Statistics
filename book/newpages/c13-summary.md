## Summary

- **One-way ANOVA** tests H₀ that two or more population means are all equal, with **one** test. Running many t-tests instead inflates the chance of a false alarm: 1 − (1 − α)^C for C tests.
- The **F ratio** divides two independent, unbiased estimates of the population variance. It can't be negative, its distribution is positively skewed, its shape depends on two df, and its average is about 1.
- The **within-groups estimate** (s²~WG~ = SS~WG~ ÷ df~WG~) reflects only random variation inside groups. The **between-groups estimate** (s²~BG~ = n × the variance of the group means, with df = K − 1) reflects random variation **plus** any real differences among the population means. F = s²~BG~ ÷ s²~WG~; a large F means reject H₀. The test is always one-tailed.
- Sums of squares add up: SS~Total~ = SS~BG~ + SS~WG~. The **source table** lists each SS, df, mean square (SS ÷ df), F and p. In R: `summary(aov(y ~ group, data = ...))`.
- Assumptions: numerical data, independent random samples, normal populations, equal variances (largest ÷ smallest variance under about 4; Levene's test). ANOVA is fairly robust with 20+ per group.
- After a significant F, **post hoc** tests such as **Tukey's HSD** (`TukeyHSD()`) find which pairs differ while controlling false alarms.
- Effect size: **η²** = SS~BG~ ÷ SS~Total~, the share of variation that goes with the groups; **ω²** corrects η²'s overestimate. Report both.
- A **function graph** shows the means across levels: connect the points for ordered levels; use separate points or bars for unordered categories.
