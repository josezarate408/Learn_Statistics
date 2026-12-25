## Page: How to report a multilevel model

:::: {.qpage}
::: {.qstep}
Report the structure, how you built the model, the fixed effects and the random effects:

> A multilevel model with students (level 1) nested in 20 schools (level 2) was fitted with lme4. An intercept-only model showed that schools differed in stigma, χ²(1) = `r f(as.numeric(2 * (logLik(mm0) - logLik(l0))), 1)`, *p* < .001. Adding condition and grand-mean-centred starting stigma improved the model; a random slope for starting stigma and the condition × starting stigma interaction did not. In the final model, CRMHL students had lower stigma than control students, *b* = `r f(fixef(mm2)[2])`, *SE* = `r f(sqrt(diag(vcov(mm2)))[2], 3)`, and starting stigma predicted later stigma, *b* = `r f(fixef(mm2)[3])`. A growth model showed that CRMHL students' stigma fell after the program and then levelled off, whereas control students' stigma did not change (condition × time and condition × time² interactions, both *p* < .001).
:::

::: {.qstep}
- **Also report:** the estimation method (ML or REML), how p-values were obtained (for example Satterthwaite or Kenward–Roger), the random-effect variances and any convergence or singular-fit warnings.
- **Why it helps:** readers can judge whether the structure was handled properly.
:::
::::

<details class="check"><summary>Name two details about estimation that a multilevel write-up should include.</summary><div>For example: ML or REML, and how degrees of freedom or p-values were obtained (Satterthwaite or Kenward–Roger).</div></details>

