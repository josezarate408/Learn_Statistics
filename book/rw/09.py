R = {
2: """One sample of 25 gave a mean of `r f(means25[1])` hours. Another gave `r f(means25[2])`. Another `r f(means25[3])`.

- **What this means:** every sample tells a slightly different story, just by the luck of who got picked.
- **The problem:** in real life you only get **one** sample. How far off might it be?""",
4: """This pile is the **sampling distribution**: every mean you *could* have gotten.

- **What this means:** it's **centered on the truth** (samples aren't biased up or down), and it's **much narrower** than the spread of individual students (SD `r f(sd(means25))` vs `r f(sd(survey$sleep_hrs))`).
- **Why it helps:** averages are calmer than individuals, so one sample mean is usually close to the truth.""",
5: """The spread of that pile has a name: the **standard error**. It's the typical distance between a sample's average and the truth. You don't need 4,000 samples to find it: **SE = SD ÷ √n** = `r f(sd(survey$sleep_hrs))` ÷ √25 = **`r f(sd(survey$sleep_hrs) / 5, 3)`** hours.

- **What this means:** a sample of 25 students usually lands within about `r f(sd(survey$sleep_hrs) / 5, 2)` hours of the true average.
- **Why it helps:** it puts a size on the luck of sampling, from just one sample.""",
8: """This is the **central limit theorem**: whatever shape the data have, **averages of enough values** pile up in a bell curve.

- **What this means:** even though counselor visits are lopsided, their sample averages are bell-shaped.
- **Why it helps:** it's why the bell curve (and the tests built on it) works even when the data themselves aren't bell-shaped.""",
9: """About 95% of sample means land within **2 standard errors** of the truth. So if you go 2 SEs either way from your estimate, you'll catch the truth about 95% of the time. That range, **estimate ± 2 SE**, is a **95% confidence interval**.

- **What this means:** it's a range of believable values for the true average.
- **Why it helps:** a single number hides its uncertainty; a range shows it.""",
10: ("**Watch out:** \"95% confident\" describes the **method**, not one interval. Here are 100 intervals from 100 samples of 30. About 95 catch the true mean (blue) and about 5 miss (orange):", None),
11: """An interval gets **narrower** (more precise) with:

- **more data** (the standard error shrinks);
- **less spread** in the data;
- **less confidence** (a 90% interval is narrower than a 95% one, but misses more often).""",
12: """We have to estimate the SD from the sample too, which adds a little extra uncertainty. So instead of the normal curve we use the **t distribution**, which has heavier tails for small samples.

- **What this means:** the multiplier is about **2.78** with 5 students, **2.05** with 30, and **1.96** with 1,000.
- **Why it helps:** small samples get the wider intervals they deserve; with big samples, it hardly matters.""",
13: ("179 of 564 students sought help, so the sample proportion is **p̂ = `r f(179 / 564, 3)`** (about `r pc(179 / 564)`). Its standard error is √(p̂(1 − p̂) ÷ n), and `prop.test()` gives a good interval:", None),
14: """**How many people do you need?** For a poll with a margin of error of ±3 percentage points: n = 1.96² × 0.5 × 0.5 ÷ 0.03² ≈ **1,068**.

- **What this means:** to pin a percentage down to ±3 points, you need about 1,000 people.
- **Why it helps:** it's why national polls survey about 1,000 people.""",
16: """That's the **bootstrap**: treat your sample as a stand-in for the population and resample from it.

- **What this means:** the middle 95% of those resampled medians is a 95% confidence interval for the median.
- **Why it helps:** it works for statistics that have no simple formula. Chapter 19 covers it in depth.""",
}
