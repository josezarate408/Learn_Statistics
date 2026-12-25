R = {
2: """But any two groups differ a little just by luck: which students happened to land in each one.

- **The problem:** a gap of `r f(gap)` could be a real program effect, or just luck.
- **The question:** is `r f(gap)` **bigger than luck** would produce?""",
3: """Hypothesis testing works like a **courtroom**. Start by assuming innocence: the <span class="k-no">null hypothesis</span> (H~0~) says the program does **nothing**. Then ask how surprising the evidence would be if that were true.

- **What this means:** we don't try to prove the program works; we check whether "it does nothing" is hard to believe.
- **The rule:** very surprising evidence → reject "innocent." """,
5: """The <span class="k-yes">signal</span> is the gap we found: `r f(gap)` points. The <span class="k-no">noise</span> is the **standard error**: how much a gap would wobble from sample to sample by luck alone (`r f(se, 3)` points).

- **What this means:** the noise tells us how big a gap luck usually makes.""",
6: """Divide signal by noise and you get the **t-test value**: t = `r f(gap)` ÷ `r f(se, 3)` = **`r f(gap / se, 1)`**.

- **What this means:** the gap is about `r round(gap / se)` times bigger than the gap luck usually makes. That's a loud, clear voice over the crowd.
- **The problem:** "`r f(gap / se, 1)`" still doesn't say how *unlikely* that is. The next page turns it into a chance.""",
9: """The **p-value** is the share of luck-gaps at least as big as the real one. Here: **none of 3,000**.

- **What this means:** if the program did nothing, a gap this big would almost never happen.
- **Why it helps:** it turns "how surprising?" into a number between 0 and 1. Small = surprising.""",
11: """Read the three key lines:

- **t = `r f(tt$statistic)`:** signal ÷ noise. It's positive only because R subtracted control − CRMHL (control is listed first), so say the direction in words.
- **p-value = `r rp(tt$p.value)`:** tiny. Write it as p < .001. **What this means:** a gap this big would almost never happen by luck.
- **95% CI `r f(tt$conf.int[1])` to `r f(tt$conf.int[2])`:** the range of believable gaps. **Why it helps:** it doesn't include 0, and it shows how big the gap could be.""",
12: """To make a yes/no call, pick a cutoff **before** seeing the data: the **significance level α** (alpha), usually **0.05**.

- **p below 0.05** → **statistically significant**: reject "no effect."
- **p of 0.05 or more** → not significant: the data are consistent with no effect.
- **Watch out:** "not significant" doesn't **prove** there's no effect; it means we couldn't tell.""",
13: ("**Why 0.05 is the false-alarm rate:** these are p-values from 3,000 fake studies where **nothing** was going on. They're spread evenly, so about <span class=\"k-yes\">5%</span> land under 0.05 just by luck:", None),
14: """**One tail or two?** A **two-tailed** test watches both doors: the program might lower *or* raise stigma.

- **The rule:** use two tails unless you chose one direction **before** seeing the data.
- **Watch out:** switching to one tail afterward doubles your false alarms.""",
16: ("**Power** is the chance of catching an effect that's really there. Aim for at least 80%. Power grows with **bigger effects** and **more students**:", None),
17: """**The problem with small studies:** they miss real effects, and when they *do* reach significance they tend to **exaggerate** the effect.

- **The fix:** plan the sample size **before** collecting data with `power.t.test()`.
- **What this means in practice:** for a medium effect (0.5 SD), you need about **64 students per group**.""",
18: ("α = 0.05 protects **one** test. **The problem:** run many tests and false alarms pile up, like buying lots of lottery tickets:", None),
19: """**The fix:** adjust the p-values with `p.adjust()`.

- **Holm:** strict and simple. A good default.
- **False discovery rate (BH):** gentler, for exploring many outcomes.
- **Why it helps:** the whole set of tests keeps its false-alarm rate near 5%.""",
20: """A p-value says **whether** there's an effect, not **how big** it is. With huge samples, tiny useless gaps become "significant." So always report an **effect size**.

**Cohen's d** is the gap measured in standard deviations: here d = **`r f(dz)`**.

- **What this means:** the groups' averages are about `r f(dz, 1)` SDs apart, a medium effect (rough guide: 0.2 small, 0.5 medium, 0.8 large).
- **Why it helps:** it lets you compare effects across studies and scales.
- **Watch out:** even a medium effect leaves the two groups **overlapping a lot**.""",
21: """A p-value is **not**:

- the chance the null hypothesis is true;
- the chance your result is a fluke;
- the chance it will replicate;
- a measure of how big or important the effect is.

And p > 0.05 does **not** prove "no effect." """,
22: """A **confidence interval** answers both questions at once.

- **What this means:** if 0 is outside the interval, the effect is significant; the interval's width shows how big the effect could be.
- **Why it helps:** it gives you the test **and** the size. Lead with it.""",
}
