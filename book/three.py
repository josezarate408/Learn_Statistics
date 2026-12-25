# "One finding, three steps" cards, modeled on: what R gives you -> translate -> translate.
# Each stage: (title, lead, [(label, text), ...])

def three(title, stages):
    out = ["::: {.qthree}", f"**📖 One finding, three steps:** {title}", ""]
    for i, (st, lead, bullets) in enumerate(stages, 1):
        out += [f"[Step {i} · {st}]{{.qthree-s}}", ""]
        if lead:
            out += [lead, ""]
        out += [f"- **{lab}:** {txt}" for lab, txt in bullets] + [""]
    out += [":::"]
    return "\n".join(out)

M, P, H, W = "What this means", "The problem", "Why it helps", "Watch out"

T = {}

T["05"] = ("```{r c5r, echo=FALSE}", three("how stigma and willingness move together", [
 ("What R gives you first: the correlation", "R says *r* = `r f(ct5$estimate)`.",
  [(M, "as stigma goes up, willingness tends to go **down** (the minus sign), and the link is moderate (0 = none, ±1 = perfect)."),
   (P, "\"−0.44\" isn't a unit anyone uses. Is that a lot or a little?")]),
 ("Translate to shared spread: *r*²", "Square it: `r f(ct5$estimate)` × `r f(ct5$estimate)` = `r f(ct5$estimate^2)`.",
  [(M, "about `r round(100 * ct5$estimate^2)`% of the differences in willingness go along with differences in stigma."),
   (H, "a percentage is easier to picture: a real link, but most of what makes students willing lies elsewhere.")]),
 ("Translate to plain words", "",
  [(M, "students who hold more stigma tend to be less willing to seek help, and the p-value (`r pv(ct5$p.value)`) says the link is too strong to be luck."),
   (H, "this is the sentence you'd tell a teacher."),
   (W, "a correlation doesn't show that stigma **causes** lower willingness (Chapter 17).")]),
]))

T["09"] = ("[95 percent confidence interval: `r f(t.test(survey$sleep_hrs)$conf.int[1], 4)`", three("how much students sleep", [
 ("What R gives you first: the sample average", "R says the mean is **`r f(mean(survey$sleep_hrs))`** hours.",
  [(M, "the 600 students in our sample slept about `r f(mean(survey$sleep_hrs), 1)` hours on average."),
   (P, "a different 600 students would give a slightly different average. How far off could ours be?")]),
 ("Translate to the standard error", "R works out SE = SD ÷ √n = `r f(sd(survey$sleep_hrs) / sqrt(600), 3)` hours.",
  [(M, "averages from samples this size typically miss the true average by about `r f(sd(survey$sleep_hrs) / sqrt(600) * 60, 0)` minutes."),
   (H, "it puts a size on the luck of sampling.")]),
 ("Translate to a range: the 95% confidence interval", "About 2 SEs either side: **`r f(t.test(survey$sleep_hrs)$conf.int[1])` to `r f(t.test(survey$sleep_hrs)$conf.int[2])`** hours.",
  [(M, "the true average for students like these is very likely between about `r f(t.test(survey$sleep_hrs)$conf.int[1], 1)` and `r f(t.test(survey$sleep_hrs)$conf.int[2], 1)` hours."),
   (H, "a range is honest: it says both what we think and how sure we are.")]),
]))

T["10"] = ("[t = `r f(tt$statistic)`, df =", three("is the 0.42-point stigma gap real?", [
 ("What R gives you first: the t-test value", "R says t = **`r f(tt$statistic)`**.",
  [(M, "the gap between the groups is about `r round(abs(tt$statistic))` times bigger than the gap that luck alone usually produces (its standard error)."),
   (P, "\"`r f(tt$statistic)`\" isn't in any unit you care about, and on its own it doesn't say \"real\" or \"luck.\"")]),
 ("Translate to the p-value", "R turns the t-test value into p-value **`r pv(tt$p.value)`**.",
  [(M, "if the program did nothing, a gap this big would almost never happen just by luck."),
   (H, "it answers the yes/no question: real or luck? Here: real."),
   (W, "a tiny p-value says the gap is real, not that it's **big**.")]),
 ("Translate to the size of the gap", "Control students averaged **`r f(m[\"control\"])`**, CRMHL students **`r f(m[\"CRMHL\"])`**: a gap of **`r f(gap)`** points on the 1–5 scale (95% CI `r f(tt$conf.int[1])` to `r f(tt$conf.int[2])`), Cohen's d = `r f(dz)`.",
  [(M, "CRMHL students ended with stigma about `r f(gap)` points lower, a medium-sized difference."),
   (H, "a gap in real points (plus its range) is what a principal can understand and act on.")]),
]))

T["11"] = ("[Pearson's Chi-squared test: X-squared", three("did more CRMHL students seek help?", [
 ("What R gives you first: the chi-square value", "R says χ² = **`r f(chi$statistic)`**.",
  [(M, "this adds up how far each cell's count is from what we'd expect if the program made no difference."),
   (P, "the number has no units, and it grows with sample size, so you can't read its size directly.")]),
 ("Translate to the p-value", "R turns it into p-value **`r pv(chi$p.value)`**.",
  [(M, "if the program made no difference, counts this far from expected would almost never happen by luck."),
   (H, "it answers \"real or luck?\" Here: real.")]),
 ("Translate to percentages", "**`r pc(pr[\"CRMHL\"])`** of CRMHL students sought help versus **`r pc(pr[\"control\"])`** of control students (Cramér's V = `r f(V)`).",
  [(M, "about `r round(100 * (pr[\"CRMHL\"] - pr[\"control\"]))` more students in every 100 sought help in CRMHL schools, a small-to-modest effect."),
   (H, "percentages are what everyone understands; this is the sentence for the school board.")]),
]))

T["12"] = ("[Welch Two Sample t-test: t =", three("are CRMHL students more willing to seek help?", [
 ("What R gives you first: the t-test value", "R says t = **`r f(ti$statistic)`**.",
  [(M, "the gap in willingness is about `r round(abs(ti$statistic))` times bigger than the gap luck usually creates. (The minus sign just means R subtracted CRMHL from control.)"),
   (P, "it's not in any unit you care about.")]),
 ("Translate to the p-value", "p-value **`r pv(ti$p.value)`**.",
  [(M, "a gap this big would almost never happen by luck if the program did nothing."),
   (H, "it answers \"real or luck?\" Here: real.")]),
 ("Translate to the size of the gap", "Control averaged **`r f(mi[\"control\"])`**, CRMHL **`r f(mi[\"CRMHL\"])`** on the 1–7 scale, Cohen's d = `r f(dw)`.",
  [(M, "CRMHL students were about `r f(mi[\"CRMHL\"] - mi[\"control\"], 1)` points more willing to seek help, a small-to-medium effect."),
   (H, "points on the real scale are what people can picture.")]),
]))

T["13"] = ("```{r c13o, echo=FALSE}", three("do the four groups differ in willingness?", [
 ("What R gives you first: the F-test value", "R says F = **`r f(at[[\"F value\"]][1])`**.",
  [(M, "the spread **between** the four group averages is about `r round(at[[\"F value\"]][1])` times the spread you'd expect from differences **inside** the groups."),
   (P, "it says nothing about **which** groups differ, or by how much.")]),
 ("Translate to the p-value", "p-value **`r pv(at[[\"Pr(>F)\"]][1])`**.",
  [(M, "differences this big among four group averages would almost never happen by luck."),
   (H, "it tells you there's something real to look for."),
   (W, "\"at least one group differs\" is all it says.")]),
 ("Translate to group averages and size", "Averages: `r paste(paste0(names(mg), \" \", f(mg)), collapse = \"; \")`. η² = `r f(eta)`.",
  [(M, "the two CRMHL groups are more willing than the two control groups, and group membership explains about `r round(100 * eta)`% of the differences in willingness (Tukey's test on Page 6 shows exactly which pairs differ)."),
   (H, "averages and a percentage are what readers can actually use.")]),
]))

T["14"] = ("```{r c14b, echo=FALSE}", three("how stigma predicts willingness", [
 ("What R gives you first: the slope", "In `summary(fit2)`, the `Estimate` for `stigma_post` is **`r f(co2[\"stigma_post\"])`**.",
  [(M, "for each extra point of stigma, predicted willingness is `r f(abs(co2[\"stigma_post\"]))` points **lower**, comparing students with the same family support and condition."),
   (P, "one slope is abstract: what does it look like for real students?")]),
 ("Translate to real students", "Use the equation for two students who differ only in stigma:",
  [(M, "a control student with stigma 2 has predicted willingness **`r f(p2f(2))`**; one with stigma 4 has **`r f(p2f(4))`**: `r f(p2f(2) - p2f(4))` points apart on the 1–7 scale."),
   (H, "comparing two concrete students makes the slope visible.")]),
 ("Translate to the big picture: R²", "R² = **`r f(summary(fit2)$r.squared)`**.",
  [(M, "stigma, family support and the program together explain about `r round(100 * summary(fit2)$r.squared)`% of the differences in willingness."),
   (H, "it says how much of the story the model tells, and how much it leaves out.")]),
]))

T["15"] = ("```{r c15a, echo=FALSE}", three("does the program work differently for first-gen students?", [
 ("What R gives you first: the interaction's F-test value", "In the `condition:fg` row, F = **`r f(tb[[\"F value\"]][3])`**.",
  [(M, "this tests whether the program's effect **changes** depending on family background."),
   (P, "the number alone doesn't say what the pattern looks like.")]),
 ("Translate to the p-value", "p-value **`r pv(tb[[\"Pr(>F)\"]][3])`**.",
  [(M, "a difference in program effects this small could easily happen by luck."),
   (H, "it answers the key question: no evidence the program works differently for the two groups.")]),
 ("Translate to the four averages", "Willingness: control continuing-gen `r f(cm[1, 1])`, control first-gen `r f(cm[1, 2])`, CRMHL continuing-gen `r f(cm[2, 1])`, CRMHL first-gen `r f(cm[2, 2])`.",
  [(M, "the program raised willingness by roughly `r f(cm[2, 1] - cm[1, 1], 1)` points for continuing-generation students and `r f(cm[2, 2] - cm[1, 2], 1)` for first-generation students: similar gains."),
   (H, "the averages show what \"no interaction\" actually looks like: roughly parallel lines.")]),
]))

T["17"] = ("**ANCOVA** adds the **before** score", three("the program effect, comparing like with like", [
 ("What R gives you first: the simple gap", "Without the before score, the `conditionCRMHL` estimate is **`r f(c1[1])`** (SE `r f(c1[2], 3)`).",
  [(M, "CRMHL students ended with stigma about `r f(abs(c1[1]))` points lower than control students."),
   (P, "maybe the CRMHL schools just started lower. The simple gap can't tell.")]),
 ("Translate to the adjusted gap (ANCOVA)", "Adding stigma before: **`r f(c2[1])`** (SE `r f(c2[2], 3)`).",
  [(M, "comparing students who started at the **same** stigma level, CRMHL students ended about `r f(abs(c2[1]))` points lower."),
   (H, "it removes the head start, so the comparison is fair, and the smaller SE means a more precise estimate.")]),
 ("Translate to plain words", "",
  [(M, "the program lowered stigma by about `r f(abs(c2[1]), 1)` points on the 1–5 scale, even after accounting for where students started."),
   (H, "this is the version you can defend to a skeptical reader."),
   (W, "adjusting only fixes differences you **measured**; randomization is what protects against the rest.")]),
]))

T["19"] = ("[estimate = `r f(mean(trt) - mean(ctl), 3)`", three("how sure are we about the stigma gap?", [
 ("What R gives you first: 5,000 bootstrap differences", "R resampled the students 5,000 times and computed the CRMHL − control gap each time.",
  [(M, "each of those numbers is what the gap might have been with a slightly different sample."),
   (P, "5,000 numbers is too many to report.")]),
 ("Translate to the middle 95%", "The 2.5th and 97.5th percentiles: **`r f(qd[1])` to `r f(qd[2])`**.",
  [(M, "95% of the bootstrap gaps fall in this range: our 95% confidence interval."),
   (H, "one range summarizes all 5,000, without assuming a bell curve.")]),
 ("Translate to plain words", "",
  [(M, "CRMHL students' stigma is very likely between `r f(abs(qd[2]))` and `r f(abs(qd[1]))` points lower, and the range never gets close to 0."),
   (H, "a plain range is what readers can use."),
   (W, "the bootstrap still assumes students are independent; school clustering makes this range a bit too narrow.")]),
]))

T["20"] = ("```{r c20a, echo=FALSE}", three("the program effect, counting schools honestly", [
 ("What R gives you first: the estimate and its standard error", "`lmer()` gives `conditionCRMHL` = **`r f(cm[1])`** with SE **`r f(cm[2], 3)`**.",
  [(M, "the program effect is the same size as before (about `r f(abs(cm[1]))` points lower stigma)."),
   (P, "why is the SE bigger than ordinary regression's (`r f(co[2], 3)`)?")]),
 ("Translate the bigger SE: schoolmates are alike", "The ICC is **`r f(icc)`**.",
  [(M, "about `r round(100 * icc)`% of the spread in stigma is between schools, so 30 students from one school carry less new information than 30 strangers."),
   (H, "it explains why the honest uncertainty is larger: the program was given to whole schools, so the real sample for it is 20 schools.")]),
 ("Translate to plain words", "",
  [(M, "even counting schools honestly, CRMHL schools had stigma about `r f(abs(cm[1]), 1)` points lower, and the effect is still clearly real (t-test value about `r f(abs(t_val), 1)`)."),
   (H, "this is the version a reviewer will trust.")]),
]))

T["22"] = ("[mean_diff = `r f(mean(delta), 3)`", three("how likely is it that the program helps?", [
 ("What R gives you first: 20,000 believable differences", "R drew 20,000 values for each group's chance of seeking help and subtracted them.",
  [(M, "together they show every believable size of the program effect, and how believable each one is (the posterior)."),
   (P, "20,000 numbers is too many to report.")]),
 ("Translate to a 95% credible interval", "The middle 95%: **`r pc(quantile(delta, .025))` to `r pc(quantile(delta, .975))`** more students seeking help.",
  [(M, "given the data, there's a 95% probability the true difference is in this range."),
   (H, "unlike a confidence interval, it means exactly what it sounds like.")]),
 ("Translate to one probability", "The share of draws above 0: **`r if (mean(delta > 0) > .999) 'more than 99.9%' else pc(mean(delta > 0))`**.",
  [(M, "there's `r if (mean(delta > 0) > .999) 'more than a 99.9%' else paste('about a', pc(mean(delta > 0)))` probability that CRMHL students are more likely to seek help than control students."),
   (H, "it answers the question people actually ask: \"how likely is it that the program works?\"")]),
]))
