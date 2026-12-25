A = [
("The usual way: the t-test@@Read the output:", r"""
```{r st10, include=FALSE}
m10s <- tapply(survey$stigma_post, survey$condition, mean, na.rm = TRUE)
```

**Meet Maria and Jay.** Maria's school got the CRMHL program; Jay's school is a control school. The typical CRMHL student's stigma score is `r f(m10s["CRMHL"])` and the typical control student's is `r f(m10s["control"])`: the CRMHL group is `r f(m10s["control"] - m10s["CRMHL"])` points **lower** on the 1–5 scale.

**Why is the CRMHL group lower?** The program teaches students about mental health, which is meant to reduce negative beliefs. Because schools were **randomly** assigned, the program is the best explanation for the gap, so here we can say the program **lowered** stigma.

**Why is *t* positive if CRMHL is lower?** R subtracted in the order it lists the groups: control − CRMHL. Control is higher, so the difference (and *t*) comes out positive. The sign shows the subtraction order; say the direction in words.

**What *t* = 7.24 means:** the gap between the groups is about 7 times bigger than the gap you'd expect from the luck of which students happened to be sampled. Like hearing a friend's voice clearly over the noise of a crowd.

**Careful:** this compares **averages**. Some control students have lower stigma than some CRMHL students, so Jay could still have lower stigma than Maria.

**In plain words:** on average, students in CRMHL schools ended the program with less stigma than students in control schools, and the gap is far too big to be luck.
"""),
]
