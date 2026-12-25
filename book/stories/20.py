A = [
("Compare with ordinary regression@@The program effect is still clearly significant", r"""
```{r st20, include=FALSE}
cf20s <- summary(m)$coefficients
```

**Meet Maria, Jay and Ana.** Maria and Ana go to the **same** school; Jay goes to a different one. Students in the same school share teachers, friends and a school culture, so Maria and Ana tend to be a bit more alike than Maria and Jay, like siblings compared with strangers.

**What the model does with that:** it lets each school have its own starting level of stigma, then estimates the program effect across schools. The program effect is about `r f(cf20s["conditionCRMHL", 1])`: a typical student in a CRMHL school is about `r f(abs(cf20s["conditionCRMHL", 1]))` points **lower** in stigma than a typical student in a control school. The minus sign means lower, just as in ordinary regression.

**Why is the standard error bigger?** Because Maria and Ana partly echo each other. 600 students in 20 schools carry less independent information than 600 strangers would, so the model is honestly a bit less certain.

**In plain words:** students in CRMHL schools had lower stigma than students in control schools, and the conclusion holds even after accounting for students in the same school being alike.
"""),
]
