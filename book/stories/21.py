A = [
("Structural equation modeling (SEM)@@Note `missing = \"fiml\"`", r"""
```{r st21, include=FALSE}
pe21s <- pe[pe$label %in% c("a", "b", "c", "indirect"), ]; rownames(pe21s) <- pe21s$label
```

**Follow Maria through the chain.** Maria's school gets the program. Step 1 (*a* = `r f(pe21s["a", "est"])`): the program **lowers** her stigma; the minus sign means "lower." Step 2 (*b* = `r f(pe21s["b", "est"])`): lower stigma goes with **more** willingness to seek help. (The minus sign says more stigma goes with less willingness, so less stigma goes with more.)

**Why is the indirect effect positive?** Two downward steps make an upward result: the program pushes stigma down, and less stigma pushes willingness up. *a* × *b* = `r f(pe21s["a", "est"])` × `r f(pe21s["b", "est"])` = `r f(pe21s["indirect", "est"])`, a **gain** in willingness that travels **through** stigma.

**Picture it:** dominoes. The program knocks over the stigma domino, and that one knocks over the willingness domino. The direct effect (`r f(pe21s["c", "est"])`) is the program nudging willingness by other routes, without going through stigma.

**In plain words:** part of the reason CRMHL students were more willing to seek help is that the program lowered their stigma.
"""),
]
