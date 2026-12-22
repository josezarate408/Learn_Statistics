Lesson({
id:'6.1', level:6, topic:'Hypothesis testing', title:'Hypotheses and p-values',
question:'If nothing were going on, how surprising would my result be?',
intro:`<p>A school tries a 6-week mindfulness program. Twenty students get the program and twenty are in a control group. On a stress scale (SD about 10 points), the program group ends up 5 points lower. Is that a real effect, or could chance alone produce a 5-point gap?</p>`,
predict:{q:'the study reports p = 0.03. Which statement is correct?', options:['There is a 3% chance the program has no effect','If the program had no effect, a gap this large would happen about 3% of the time','The program works for 97% of students'], answer:1,
 go:'Below are 2,000 simulated studies in a world where the program does nothing. Slide the observed gap and watch the shaded share change.',
 reveal:'A p-value is calculated assuming the null hypothesis is true. It tells you how unusual your data would be in that world. It is not the probability that the null hypothesis is true, and it says nothing about who benefits.'},
lab(el,A){
 const st=A.state; st.d=st.d??5;
 const r=A.S.rng(21), sims=Array.from({length:2000},()=>A.S.mean(A.S.rnorms(r,20,0,10))-A.S.mean(A.S.rnorms(r,20,0,10)));
 const svg=A.svg(el,230,'Null distribution of mean differences');
 const set=A.stats(el,[{id:'p',label:'Share as extreme (simulated p)',color:'var(--a)'},{id:'pt',label:'p from a t-test',color:'var(--b)'}]);
 const draw=w=>{const lo=-15,hi=15,bins=60,bw=(hi-lo)/bins,h=A.D.hist(sims,{lo,hi,bins,w,h:230,color:'var(--mute)',op:.5});
  let s=h.svg;h.counts.forEach((c,i)=>{const a=lo+i*bw,m=a+bw/2;if(Math.abs(m)>=st.d&&st.d>0){const y=h.base-(h.base-h.top)*c/Math.max(...h.counts);s+=`<rect x="${h.x(a)+1}" y="${y}" width="${h.x(lo+bw)-h.x(lo)-2}" height="${h.base-y}" rx="2" fill="var(--a)"/>`}});
  s+=A.D.axis(h.x,lo,hi,5,h.base,w,'difference in means (points)')+A.D.vline(h.x(st.d),16,h.base,'var(--a)','observed',false,12)+A.D.vline(h.x(-st.d),30,h.base,'var(--a)','',true);
  svg.innerHTML=s;const p=sims.filter(v=>Math.abs(v)>=st.d).length/sims.length;set('p',p.toFixed(3));
  const t=st.d/Math.sqrt(100/20+100/20);set('pt',(2*(1-A.S.pt(t,38))).toFixed(3));};
 const re=A.resize(svg,draw);
 A.slider(el,{id:'d',label:'Observed gap',min:0,max:12,step:0.5,value:st.d,fmt:v=>v+' pts',on:v=>{st.d=v;A.save();re();A.done()}});
},
mathTitle:'The logic of a significance test',
math:`<ol class="steps"><li>State a <b>null hypothesis</b> \\(H_0\\): the program has no effect, \\(\\mu_{\\text{program}} - \\mu_{\\text{control}} = 0\\). The <b>alternative</b> \\(H_A\\): the difference is not 0.</li>
<li>Pick a <b>test statistic</b> that measures how far the data are from \\(H_0\\), in units of noise. For two means:
<div class="math-box" data-say="The t statistic is the difference between two group means divided by the standard error of that difference. Here, 5 points divided by 3.16 gives about 1.58.">$$t = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}} = \\frac{5}{\\sqrt{100/20 + 100/20}} = \\frac{5}{3.16} \\approx 1.58$$</div></li>
<li>Find the <b>p-value</b>: the probability, if \\(H_0\\) were true, of a statistic at least this extreme:
<div class="math-box" data-say="The p-value is the probability, if the null hypothesis is true, of a t statistic at least as far from zero as the one observed.">$$p = P(|T| \\ge |t_{\\text{obs}}| \\mid H_0)$$</div>
Here \\(p \\approx 0.12\\), so a 5-point gap is not unusual in a world with no effect.</li>
<li>Compare with a threshold \\(\\alpha\\) chosen in advance (often 0.05). If \\(p < \\alpha\\), call the result "statistically significant."</li></ol>
<h3>What a p-value is not</h3>
<ul class="steps"><li>Not the probability that \\(H_0\\) is true.</li><li>Not the probability your result is a fluke.</li><li>Not a measure of how big or important the effect is.</li></ul>
<p>And \\(p > 0.05\\) doesn't prove there's no effect. Absence of evidence is not evidence of absence, especially with small samples.</p>`,
r:{code:String.raw`
set.seed(3)
program <- rnorm(20, mean = 45, sd = 10)   # true effect: 5 points lower stress
control <- rnorm(20, mean = 50, sd = 10)
t.test(program, control)

# The same logic by simulation: a world where the program does nothing
null_diffs <- replicate(5000, mean(rnorm(20, 50, 10)) - mean(rnorm(20, 50, 10)))
observed <- mean(program) - mean(control)
mean(abs(null_diffs) >= abs(observed))   # simulated two-sided p-value
# It differs a little from t.test(), which estimates the SD from the data
# instead of using the true SD of 10.
`, expected:""},
task:'Change the sample sizes from 20 to 80 and rerun. With the same true effect, what happens to the p-value?',
symbols:[
[/(?<![A-Za-z\\])T(?![A-Za-z])/,'T','T: the t statistic thought of as a random quantity that changes from sample to sample'],
[/(?<![A-Za-z\\])V(?![A-Za-z])/,'V','V: a scaled version of s² that follows a chi-square distribution with n − 1 df'],
[/F_\{t/,'F_{t,df}','the cumulative distribution function of the t distribution: the area to the left of a value'],
[/./,'F',null],
],
terms:[['Null hypothesis (H₀)','The "no effect" claim you test against.'],['Alternative hypothesis','The claim that there is an effect.'],['Test statistic','A number measuring how far the data are from H₀, in units of noise.'],['p-value','The probability of results at least this extreme if H₀ were true.'],['Significance level (α)','The false-positive rate you accept, usually 0.05.'],['Two-sided test','A test that counts extreme results in either direction.']],
r2:{title:'Where the p-value for the CRMHL effect comes from', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>A p-value answers one question: if the program did nothing, how surprising would a difference this large be? You'll answer it three ways for post-program stigma: by shuffling condition labels thousands of times (a permutation test), with the t distribution, and with <code>t.test()</code>. Then you'll simulate what p-values look like when there is no effect at all.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
set.seed(408)
d <- read.csv("school_survey.csv") |> filter(!is.na(stigma_post))

# 1. The observed difference
diff_obs <- mean(d$stigma_post[d$condition == "CRMHL"]) -
            mean(d$stigma_post[d$condition == "control"])
round(diff_obs, 3)

# 2. A world where H0 is true: shuffle the condition labels
null_diffs <- replicate(5000, {
  shuffled <- sample(d$condition)
  mean(d$stigma_post[shuffled == "CRMHL"]) - mean(d$stigma_post[shuffled == "control"])
})
round(c(null_mean = mean(null_diffs), null_sd = sd(null_diffs),
        biggest_shuffled = max(abs(null_diffs))), 3)
mean(abs(null_diffs) >= abs(diff_obs))   # permutation p-value

ggplot(data.frame(diff = null_diffs), aes(x = diff)) +
  geom_histogram(bins = 50, fill = "grey70", colour = "white") +
  geom_vline(xintercept = diff_obs, colour = "#e8643c", linewidth = 1) +
  labs(x = "Difference in means if condition labels were random",
       y = "Shuffles", title = "The observed difference (orange) vs the null distribution") +
  theme_minimal()

# 3. The same logic with a formula: t = estimate / standard error
tt <- t.test(stigma_post ~ condition, data = d)
round(c(t = unname(tt$statistic), df = unname(tt$parameter)), 2)
2 * pt(-abs(tt$statistic), df = tt$parameter)    # two-sided p by hand
tt$p.value

# 4. When H0 is true, p-values are uniform: about 5% fall below .05
p_null <- replicate(2000, {
  x <- rnorm(30); y <- rnorm(30)
  t.test(x, y)$p.value
})
round(c(share_below_05 = mean(p_null < .05),
        share_below_50 = mean(p_null < .50)), 3)

# 5. A small subsample: same true effect, much less certainty
small <- d |> group_by(condition) |> slice_sample(n = 15) |> ungroup()
t.test(stigma_post ~ condition, data = small)$p.value |> round(3)
`, expected2:"", plots:[],
task:'Rerun step 5 several times without <code>set.seed</code> (or with different seeds). How often is the small-sample p-value below .05? What does that tell you about "non-significant" results from small studies?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const tv=+(R.int(80,320)/100).toFixed(2),df=R.pick([9,14,19,29,49,99]),p=2*(1-S.pt(tv,df));return{q:`<p>A one-sample t-test on n = ${df+1} students gives \\(t = ${tv}\\) with df = ${df}. What is the <b>two-sided</b> p-value? Give three decimals.</p>`,a:+p.toFixed(3),hint:'three decimals',tol:0.0021,sol:`<b>${p.toFixed(3)}.</b> Two-sided means counting both tails of the t distribution with ${df} df: \\(p = 2 \\times P(T_{${df}} \\ge ${tv}) = 2 \\times ${(1-S.pt(tv,df)).toFixed(4)} = ${p.toFixed(3)}\\). In R: <code>2 * pt(-${tv}, df = ${df})</code>. (The normal distribution would give ${(2*(1-S.pnorm(tv))).toFixed(3)}, a little too small, because it ignores the uncertainty in s.)`}}
 if(t===1){const df=R.pick([10,20,30,60]),tv=+(R.int(150,350)/100).toFixed(2),p=2*(1-S.pt(tv,df));return{q:`<p>A t-test gives \\(t(${df}) = ${tv}\\). At α = .05, do you reject H₀? (The two-sided p is ${p<0.001?'&lt; .001':p.toFixed(3)}.)</p>`,choices:['Reject H₀','Do not reject H₀'],a:p<0.05?0:1,sol:`<b>${p<0.05?'Reject':'Do not reject'}.</b> p ${p<0.05?'&lt;':'≥'} .05. ${p<0.05?'The data would be unusual if H₀ were true.':'This does not show H₀ is true; it means the data are not unusual enough to rule it out.'} The critical value for df = ${df} is ${S.qt(0.975,df).toFixed(3)}.`}}
 if(t===2){const st=['There is a 3% probability that the null hypothesis is true.','If the null hypothesis were true, a result at least this extreme would occur about 3% of the time.','There is a 97% probability that the effect is real.','The effect is large and important.'];const ord=[1,0,2,3],r=R.int(0,3),ch=ord.slice(r).concat(ord.slice(0,r));return{q:`<p>A study reports p = .03. Which statement is <b>correct</b>?</p>`,choices:ch.map(i=>st[i]),a:ch.indexOf(1),sol:`<b>${st[1]}</b> A p-value is computed <i>assuming</i> H₀ is true, so it can't be the probability that H₀ is true, and it says nothing about the size of the effect.`}}
 const n=R.pick([1000,2000,5000,10000]);return{q:`<p>You simulate ${n} studies in which the null hypothesis is exactly true, and test each at α = .05. About how many will give p &lt; .05?</p>`,a:n*0.05,hint:'a whole number',tol:n*0.006+0.5,sol:`<b>About ${n*0.05}.</b> When H₀ is true, p-values are uniformly distributed between 0 and 1, so 5% fall below .05: ${n} × .05 = ${n*0.05}. Each of these is a false positive.`};
},
chapterTitle:'Hypothesis testing and the p-value',
chapter:`<p>In the case study, students in CRMHL schools ended the year with stigma scores about 0.42 points lower than students in control schools. Is that a real program effect, or could chance alone have produced it? Students vary, so any two groups will differ somewhat even if the program does nothing. <b>Null hypothesis significance testing</b> (NHST) is the most widely used framework for deciding whether a difference is larger than chance would plausibly produce. Its central quantity, the p-value, is reported in almost every quantitative paper, and it's also the most misunderstood number in science. This chapter explains exactly what it is and what it isn't.</p>

<h3>The logic: proof by surprise</h3>
<p>Hypothesis testing works like an argument by contradiction. You start by assuming the opposite of what you suspect, and ask whether the data would be surprising under that assumption.</p>
<ul class="steps">
<li>The <b>null hypothesis</b> H₀ is the claim of "no effect": the program doesn't change stigma, so the population means are equal, \\(\\mu_{\\text{CRMHL}} = \\mu_{\\text{control}}\\).</li>
<li>The <b>alternative hypothesis</b> H₁ is that there is an effect: \\(\\mu_{\\text{CRMHL}} \\neq \\mu_{\\text{control}}\\).</li>
<li>You compute a <b>test statistic</b> that measures how far the data are from what H₀ predicts.</li>
<li>You ask how often a statistic at least that extreme would occur if H₀ were true. That probability is the <b>p-value</b>.</li>
</ul>
<p>If the p-value is small, the data would be unusual in a world with no effect, so you have evidence against H₀. If it's large, the data are consistent with H₀, though they may be consistent with many other hypotheses too.</p>

<h3>The test statistic: signal over noise</h3>
<p>Most test statistics have the same form:</p>
<p>\\(\\text{test statistic} = \\dfrac{\\text{estimate} - \\text{value under } H_0}{\\text{standard error}}\\)</p>
<p>The numerator is the signal, how far the estimate is from what H₀ predicts. The denominator is the noise, how much the estimate would vary by chance (Chapter 4.3). A difference of 0.42 points means little by itself; divided by its standard error of about 0.058, it becomes t ≈ −7.2. The observed difference is more than seven standard errors from zero.</p>

<h3>The null distribution</h3>
<p>To turn a test statistic into a p-value, you need its <b>null distribution</b>: the distribution it would have across repeated studies if H₀ were true. There are two ways to get it.</p>
<p>The intuitive way is a <b>permutation test</b>. If the program truly does nothing, the condition labels are arbitrary: any student's score would have been the same in either condition. So shuffle the labels at random, recompute the difference, and repeat thousands of times. The shuffled differences show what chance alone produces. In the R lab, 5,000 shuffles produce differences centered on 0 with an SD of about 0.06; the largest is about 0.24. None comes close to the observed 0.42, so the permutation p-value is below 1/5,000.</p>
<p>The classical way uses mathematics: under H₀ and some assumptions, the t statistic follows a known <b>t distribution</b>, so the p-value is an area under that curve. Both approaches give nearly the same answer here. The permutation test makes the logic visible; the formula is what <code>t.test()</code> uses.</p>
<div class="example"><b>Worked example</b>For the CRMHL comparison, <code>t.test()</code> gives t(562) = −7.24. The two-sided p-value is the probability that a t-distributed value with 562 degrees of freedom is at least 7.24 away from zero in either direction: \\(p = 2 \\times P(T \\le -7.24) \\approx 1.5 \\times 10^{-12}\\). If the program had no effect, a difference this large would almost never happen by chance.</div>

<h3>One-sided and two-sided tests</h3>
<p>A <b>two-sided</b> test counts extreme results in both directions: the program might lower or raise stigma. A <b>one-sided</b> test counts only one direction and gives half the p-value. One-sided tests are justified only when a result in the other direction would be treated exactly like no effect, and the direction is specified before seeing the data. Because they're easy to misuse, most journals and reviewers expect two-sided tests.</p>

<h3>The significance level α</h3>
<p>To make a yes/no decision, researchers compare the p-value with a threshold α (alpha), set in advance, usually .05. If p &lt; α, the result is called <b>statistically significant</b> and H₀ is rejected. The value of α is the rate of false positives you accept: if H₀ is true, you'll wrongly reject it in 5% of studies. The R lab confirms this by simulation: when there's no effect, p-values are spread evenly between 0 and 1, so 5% of them fall below .05 by chance. Chapter 6.5 develops this into the theory of Type I and Type II errors.</p>
<div class="note"><b>Notation</b>Papers report tests like this: t(562) = −7.24, p &lt; .001. The number in parentheses is the degrees of freedom. APA style reports exact p-values to two or three decimals (p = .031) and "p &lt; .001" for smaller ones, with no leading zero because p can't exceed 1.</div>

<h3>What a p-value is not</h3>
<p>The American Statistical Association took the unusual step in 2016 of issuing a statement on p-values, because misinterpretation was so widespread. The key points:</p>
<ul class="steps">
<li><b>It is not the probability that H₀ is true.</b> The p-value is computed assuming H₀ is true, \\(P(\\text{data this extreme} \\mid H_0)\\). The probability that H₀ is true given the data, \\(P(H_0 \\mid \\text{data})\\), is a different quantity (Chapter 3.1) that requires prior information to compute (Chapter 12.5).</li>
<li><b>It is not the probability that the result is due to chance</b>, or that it will fail to replicate.</li>
<li><b>It does not measure the size or importance of an effect.</b> With 10,000 students, a trivially small effect gives a tiny p-value. With 20 students, a large and important effect may give p = .20. Always report an effect size and confidence interval (Chapters 6.4 and 5.1).</li>
<li><b>p &gt; .05 does not show there is no effect.</b> It shows the data aren't inconsistent with no effect. "Absence of evidence is not evidence of absence." Small studies often produce non-significant results for real effects.</li>
<li><b>p = .049 and p = .051 are essentially the same evidence.</b> Treating .05 as a bright line encourages p-hacking and distorts the literature.</li>
</ul>
<div class="warn"><b>Common mistake</b>Writing "p = .03, so there is a 97% chance the program works." Nothing in the calculation of a p-value refers to the probability of the hypothesis. A correct sentence is "If the program had no effect, a difference this large would occur in about 3% of studies."</div>

<h3>Assumptions behind the p-value</h3>
<p>A p-value is only as valid as the model used to compute it. The t-test assumes independent observations, roughly normal sampling distributions, and a correctly specified comparison. The CRMHL comparison above treats 564 students as independent, but they were randomized by school. Students in the same school are more alike, so the real standard error is larger and the true p-value is less extreme than the one shown. The effect may still be significant, but the right analysis accounts for clustering (Chapter 12.1). The number on the screen depends on the assumptions behind it.</p>

<div class="research"><b>In research</b>A well-reported CRMHL result looks like: "Post-program stigma was lower in CRMHL schools (M = 2.44, SD = 0.69) than control schools (M = 2.86, SD = 0.69), a difference of −0.42, 95% CI [−0.54, −0.31], d = −0.61." The p-value supports the claim, but the estimate, interval and effect size carry the substance. Many journals now ask authors to go beyond significance, and preregistering the hypotheses and α protects the p-value's meaning.</div>

<div class="summary"><b>Summary</b><ul>
<li>NHST assumes no effect (H₀) and asks whether the data would be surprising.</li>
<li>Test statistics compare an estimate with its standard error: signal over noise.</li>
<li>The p-value is the probability, assuming H₀, of a result at least as extreme as the one observed.</li>
<li>Permutation tests build the null distribution by shuffling labels; formulas use known distributions.</li>
<li>α is the false-positive rate you accept; when H₀ is true, 5% of p-values fall below .05.</li>
<li>A p-value is not P(H₀ is true), not an effect size, and p &gt; .05 is not evidence of no effect.</li>
<li>p-values depend on assumptions such as independence.</li></ul></div>`,
//@@story
story:{title:'Episode 19: Could it be luck?', panels:[
 {bg:'meeting', board:'Stigma: CRMHL 2.44 vs control 2.86', chars:[{who:'santos', x:85, mood:'excited', pose:'point', say:'The CRMHL schools are lower. The program works!'},{who:'mateo', x:240, mood:'think', flip:true, say:'Or they just got lucky?'}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'think', pose:'chin', say:'Pretend the program does nothing. How often would we see a gap this big?'},{who:'linh', x:240, mood:'excited', flip:true, pose:'clipboard', say:'Let\'s shuffle the labels and see!'}]},
 {bg:'class', board:'shuffled gaps: never as big', chars:[{who:'linh', x:85, mood:'happy', pose:'point', say:'In 1,000 shuffles, not one gap was as large as ours.'},{who:'santos', x:240, mood:'happy', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'A p-value asks: IF nothing were going on, how surprising is this? It is not the chance the program works.'}]}
]},
pictures:[
 {at:'The logic: proof by surprise</h3>', panel:{bg:'class', board:'H₀: the program does nothing', chars:[{who:'amara', x:85, mood:'think', say:'So we assume the boring answer first…'},{who:'linh', x:240, mood:'excited', flip:true, say:'…and see if the data embarrass it!'}]}, caption:'Hypothesis testing is proof by surprise: assume nothing is happening, then measure how surprising your data would be.'},
 {at:'What a p-value is not</h3>', tip:'p = 0.03 does NOT mean a 3% chance the null is true. It means data this extreme would show up 3% of the time if the null were true.'}
],
challenges:[
 {title:'Signal over noise', who:'linh', mood:'excited', ask:'Compute the t statistic for the stigma gap by hand.',
  task:'<p>t = (difference in means) / (standard error of the difference). Fill in the CRMHL group\'s SE piece.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
d <- survey[!is.na(survey$stigma_post), ]
a <- d$stigma_post[d$condition == "CRMHL"]
b <- d$stigma_post[d$condition == "control"]
se_diff <- sqrt(var(a) / length(___) + var(b) / length(b))
t_stat <- (mean(a) - mean(b)) / se_diff
round(c(diff = mean(a) - mean(b), se = se_diff, t = t_stat), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
d <- survey[!is.na(survey$stigma_post), ]
a <- d$stigma_post[d$condition == "CRMHL"]
b <- d$stigma_post[d$condition == "control"]
se_diff <- sqrt(var(a) / length(a) + var(b) / length(b))
t_stat <- (mean(a) - mean(b)) / se_diff
round(c(diff = mean(a) - mean(b), se = se_diff, t = t_stat), 3)
`, check:String.raw`
if (!exists("t_stat") || abs(t_stat - (-7.2391)) > 0.001) "Each group's variance is divided by its own size: length(a) for the CRMHL group." else TRUE
`, hint:'The CRMHL group is called <code>a</code>.', win:'t = −7.24: the gap is more than seven standard errors from zero. That\'s a lot of signal.'},
 {title:'Get the p-value', who:'santos', mood:'worried', ask:'Just tell me the p-value.',
  task:'<p><code>t.test(outcome ~ group, data)</code> runs Welch\'s t-test. Pull out <code>$p.value</code>.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
res <- t.test(stigma_post ~ condition, data = survey)
p <- res$___
p
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
res <- t.test(stigma_post ~ condition, data = survey)
p <- res$p.value
p
`, check:String.raw`
if (!exists("p") || !is.numeric(p) || p > 1e-10) "Extract p.value from the test result." else TRUE
`, hint:'It is called <code>p.value</code>.', win:'About 1.5 × 10⁻¹²: essentially impossible if the program did nothing.'},
 {title:'Shuffle the labels', who:'mateo', mood:'think', ask:'I want to SEE the "nothing is happening" world.',
  task:'<p>Shuffle the condition labels 1,000 times, record each fake gap, and compare with the real one.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
d <- survey[!is.na(survey$stigma_post), ]
gap <- function(lab) mean(d$stigma_post[lab == "CRMHL"]) - mean(d$stigma_post[lab == "control"])
obs <- gap(d$condition)
set.seed(11)
null_gaps <- replicate(1000, gap(sample(d$___)))
hist(null_gaps, xlim = range(c(null_gaps, obs)), col = "grey80", main = "Gaps when labels are shuffled")
abline(v = obs, col = "red", lwd = 3)
p_perm <- mean(abs(null_gaps) >= abs(obs))
p_perm
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
d <- survey[!is.na(survey$stigma_post), ]
gap <- function(lab) mean(d$stigma_post[lab == "CRMHL"]) - mean(d$stigma_post[lab == "control"])
obs <- gap(d$condition)
set.seed(11)
null_gaps <- replicate(1000, gap(sample(d$condition)))
hist(null_gaps, xlim = range(c(null_gaps, obs)), col = "grey80", main = "Gaps when labels are shuffled")
abline(v = obs, col = "red", lwd = 3)
p_perm <- mean(abs(null_gaps) >= abs(obs))
p_perm
`, check:String.raw`
if (!exists("null_gaps") || length(null_gaps) != 1000 || sd(null_gaps) > 0.2) "Shuffle the condition column." else TRUE
`, hint:'Shuffle <code>condition</code>, the group labels.', win:'The red line is far outside every shuffled gap. That picture IS the p-value.'}
],
//@@end
//@@comic
comic:[{"cap": "CRMHL students ended the year 0.42 points lower on stigma.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "Real effect, or just chance? Any two groups differ a little.", "x": 85}, {"who": "linh", "mood": "smile", "say": "Hypothesis testing: proof by surprise.", "x": 240, "flip": true}]}, {"cap": "The logic.", "w": 2, "board": "<ol><li>Assume the opposite: <b>H₀</b>, no effect, μ<sub>CRMHL</sub> = μ<sub>control</sub>. <b>H₁</b>: they differ.</li><li>Compute a test statistic: how far the data are from H₀.</li><li>Ask how often a result at least that extreme happens if H₀ were true. That's the <b>p-value</b>.</li></ol>", "bg": "#ffffff"}, {"cap": "Signal over noise.", "w": 2, "board": "<div class=\"math-box\">$$\\text{test statistic} = \\frac{\\text{estimate} - \\text{value under } H_0}{\\text{standard error}}$$</div>\n<div class=\"math-box\">$$t = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}$$</div>", "bg": "#ffffff"}, {"bg": "class", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "A 5-point gap with SDs of 10 and 20 per group: 5/√(100/20 + 100/20) = 5/3.16 ≈ 1.58.", "x": 85}, {"who": "linh", "mood": "think", "say": "p ≈ 0.12. A gap like that is ordinary in a no-effect world.", "x": 240, "flip": true}]}, {"pic": 0, "w": 2}, {"cap": "The null distribution, by shuffling.", "bg": "class", "boardText": "sample(condition)", "w": 2, "chars": [{"who": "mateo", "mood": "think", "say": "If the program does nothing, the labels are arbitrary. So... shuffle them?", "x": 85}, {"who": "linh", "mood": "excited", "pose": "point", "say": "5,000 shuffles: centered on 0, SD about 0.06, biggest about 0.24. None reaches 0.42!", "x": 240, "flip": true}]}, {"cap": "The p-value, formally.", "w": 2, "board": "<div class=\"math-box\">$$p = P(|T| \\ge |t_{\\text{obs}}| \\mid H_0)$$</div>\nOurs: −0.42/0.058 gives t(562) = −7.24, so p = 2 × P(T ≤ −7.24) ≈ 1.5 × 10⁻¹². Reported as p < .001.", "bg": "#ffffff"}, {"bg": "meeting", "w": 2, "sfx": "!!", "chars": [{"who": "santos", "mood": "surprised", "say": "Seven standard errors from zero!", "x": 160}]}, {"cap": "The significance level α.", "w": 2, "board": "<p>Choose it in advance (often .05). If p < α, reject H₀: \"statistically significant.\" α is the false-positive rate you accept: with no effect, p-values are spread evenly from 0 to 1, so 5% land below .05.</p>", "bg": "#ffffff"}, {"cap": "One-sided or two-sided?", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "Two-sided counts both directions. One-sided halves p, but only if the direction is set in advance and the other direction would count as \"no effect.\"", "x": 160}]}, {"bg": "office", "w": 2, "sfx": "STOP", "chars": [{"who": "rivera", "mood": "worried", "say": "What a p-value is NOT: the probability H₀ is true, the chance your result is a fluke, or how big or important the effect is.", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "And p > .05 means no effect?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "smile", "say": "No! Absence of evidence isn't evidence of absence.", "x": 160}]}, {"pic": 1, "w": 2}, {"cap": "Reporting.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "t(562) = −7.24, p < .001. Degrees of freedom in parentheses, exact p to two or three decimals, no leading zero. And add the effect size and CI!", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "p = how surprising your data would be IF there were no effect.", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'p = 0.20 in a small study. The best conclusion is:',o:['The program has no effect','The data are not strong enough to rule out no effect','There\'s a 20% chance the program works'],a:1,w:'A non-significant result means the data are compatible with no effect, not that no effect is proven.'},
 {q:'The null hypothesis in a two-group study usually states that:',o:['The groups differ','The population means are equal','The sample means are equal'],a:1,w:'Hypotheses are about populations. Sample means almost never match exactly.'},
 {q:'A p-value is computed assuming:',o:['The alternative is true','The null hypothesis is true','The sample is large'],a:1,w:'Everything about a p-value is calculated in the hypothetical world where H₀ is true.'}],
derive:`<p><b>Why we use the t distribution instead of the normal.</b> If data are normal with known \\(\\sigma\\), the standardized mean is exactly standard normal:</p>
<div class="math-box" data-say="If sigma were known, the standardized sample mean would follow a standard normal distribution, with mean 0 and SD 1.">$$Z = \\frac{\\bar{x} - \\mu}{\\sigma/\\sqrt{n}} \\sim N(0, 1)$$</div>
<p>But \\(\\sigma\\) is unknown, so we plug in \\(s\\). Rewrite the result as a ratio:</p>
<div class="math-box" data-say="Replacing sigma with s turns the statistic into a standard normal divided by the square root of a chi-square over its degrees of freedom, which is the definition of a t distribution.">$$T = \\frac{\\bar{x} - \\mu}{s/\\sqrt{n}} = \\frac{(\\bar{x} - \\mu)/(\\sigma/\\sqrt{n})}{\\sqrt{s^2/\\sigma^2}} = \\frac{Z}{\\sqrt{V/(n-1)}}, \\qquad V = \\frac{(n-1)s^2}{\\sigma^2}$$</div>
<p>For normal data, two facts hold: \\(V\\) follows a chi-square distribution with \\(n - 1\\) degrees of freedom, and \\(V\\) is independent of \\(\\bar{x}\\). A standard normal divided by the square root of an independent chi-square over its degrees of freedom is, by definition, a <b>t distribution with \\(n - 1\\) df</b>.</p>
<p>The extra uncertainty from estimating \\(\\sigma\\) gives the t distribution heavier tails than the normal, so critical values are larger (2.09 instead of 1.96 for 19 df). As \\(n\\) grows, \\(s\\) becomes a precise estimate of \\(\\sigma\\) and \\(t_{n-1}\\) approaches \\(N(0,1)\\).</p>
<p><b>The p-value, formally:</b> with a two-sided test and observed statistic \\(t_{\\text{obs}}\\),</p>
<div class="math-box" data-say="The two-sided p-value is twice the area in the t distribution's tail beyond the observed value.">$$p = P\\big(|T| \\ge |t_{\\text{obs}}| \\;\\big|\\; H_0\\big) = 2\\,\\big[1 - F_{t,\\,df}(|t_{\\text{obs}}|)\\big]$$</div>
<p>where \\(F_{t,df}\\) is the t distribution's cumulative distribution function. When \\(H_0\\) is true (and assumptions hold), p-values are uniformly distributed between 0 and 1, which is exactly why rejecting when \\(p < 0.05\\) gives a 5% false-positive rate.</p>`,
defend:[
{q:`Define a p-value precisely.`,a:`The probability, computed assuming the null hypothesis and the model's assumptions are true, of obtaining a test statistic at least as extreme as the one observed. It is not the probability that the null hypothesis is true, and it doesn't measure effect size.`},
{q:`Why did you use a two-sided test?`,a:`Before seeing the data, I had no basis to rule out an effect in the unexpected direction, and a harmful effect would matter. A one-sided test is only justified when the opposite direction is impossible or genuinely irrelevant, and it must be specified in advance.`},
{q:`Your result was p = 0.08. Does that show the program doesn't work?`,a:`No. It means the data aren't strong enough to rule out no effect at α = 0.05. The confidence interval tells me what effect sizes remain plausible; if it includes meaningful benefits, the study was inconclusive rather than negative, possibly because it was underpowered.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 6: "Hypothesis testing big ideas" and "Chasing the truth."',
next:['6.2 Two-tailed and one-tailed tests','6-2-tails.html']
});
