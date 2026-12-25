A = [
("Fitting a regression in R@@**Slope** for `stigma_post`", r"""
```{r st14a, include=FALSE}
pm <- co1[1] + co1[2] * 2; pj <- co1[1] + co1[2] * 3; pk <- co1[1] + co1[2] * 4
```

**Meet Maria and Jay.** Maria's stigma score is 2; Jay's is 3, exactly 1 point more. The line predicts Maria's willingness at `r f(pm)` and Jay's at `r f(pj)`: Jay is `r f(abs(co1[2]))` points lower. A student with stigma 4 (2 points more than Maria) is predicted at `r f(pk)`, which is about `r f(2 * abs(co1[2]))` lower: about `r f(abs(co1[2]))` for each step.

**Why is Jay lower if his stigma is higher?** Because the slope is **negative** (`r f(co1[2])`): the two scores move in **opposite** directions. A high stigma score means a student holds more negative beliefs about mental health problems, like thinking that needing help is embarrassing. A student who feels that way is less likely to ask a counselor for help.

**Picture it:** the line is a path down a hill. Each step to the right (1 more point of stigma) drops you `r f(abs(co1[2]))` points of willingness. Or think of fear of the dentist: the more someone dreads it, the less likely they are to book an appointment.

**Careful:** "predicted" means the line's best guess for a typical student; some students with stigma 3 are more willing than some with stigma 2. And "goes with" means students with more stigma **tend** to be less willing; it doesn't prove stigma causes it.

**In plain words:** students who hold more stigma tend to be less willing to seek help. For every 1-point step up the stigma scale, predicted willingness drops by about `r f(abs(co1[2]))` points.
"""),
("Multiple regression@@Notice the stigma slope changed", r"""
```{r st14b, include=FALSE}
b2 <- co2
```

**Maria and Jay again, now in the same kind of school.** Both are in control schools and both report the same family support. Jay still has 1 more point of stigma. Now the model predicts Jay `r f(abs(b2["stigma_post"]))` points less willing (instead of `r f(abs(co1[2]))`), because they're compared like with like.

**Now meet Ana and Leo.** They have the **same** stigma and the **same** family support, but Ana's school got the CRMHL program and Leo's didn't. The model predicts Ana `r f(b2["conditionCRMHL"])` points **more** willing (the `conditionCRMHL` slope is positive, so CRMHL goes with **higher** willingness).

**Why did the stigma slope shrink?** In the first model, Jay's extra stigma came bundled with something else: students with more stigma were more often in control schools. Holding condition constant removes that piece.

**Picture it:** comparing apples with apples. "Holding the others constant" means comparing two students who are alike on everything else in the model and differ only on the one predictor you're reading.

**In plain words:** among students in the same kind of school with the same family support, 1 more point of stigma goes with about `r f(abs(b2["stigma_post"]))` points less willingness; and students in CRMHL schools are about `r f(b2["conditionCRMHL"])` points more willing than similar students in control schools.
"""),
]
