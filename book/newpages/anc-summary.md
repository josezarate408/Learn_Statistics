## Summary

- **ANCOVA** adds a continuous **covariate** to ANOVA. It reduces error and compares **adjusted means**: group means as if everyone had the same covariate score.
- Two special assumptions: the covariate is **independent of the treatment** (measure it before the treatment; randomization helps), and **homogeneity of regression slopes** (test the covariate × group interaction).
- Fit with `lm(outcome ~ covariate + group)` and `car::Anova(type = 3)` with sum-to-zero contrasts; get adjusted means with `emmeans()`.
- Follow up with contrasts or post hoc tests on the adjusted means; use robust standard errors or the bootstrap if assumptions wobble.
- Report F for the covariate and the group, partial η² and the adjusted means. Our data: adjusting for starting stigma, CRMHL students ended clearly lower.
