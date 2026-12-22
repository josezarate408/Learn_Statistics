Lesson({
id:'5.1', level:5, topic:'Sample size superpowers', title:'Confidence intervals for means',
question:'What range of values is plausible?',
intro:`<p>A study reports that a sample of students sleeps an average of 6.8 hours, with a 95% confidence interval of 6.4 to 7.2 hours. Here you'll repeat a study many times from a population with a known true mean of 50, building a 95% interval each time.</p>`,
predict:{q:'which statement about a 95% confidence interval is correct?', options:['There\'s a 95% chance the true mean is inside this particular interval','95% of intervals built this way will capture the true mean'], answer:1,
 go:'Tap "Run 50 studies" a few times. Red intervals missed the true mean. Then change the confidence level.',
 reveal:'The true mean is fixed; each interval either contains it or not. The 95% describes the method: over many studies, about 95% of intervals capture the truth. You never know whether yours is one of the misses.'},
lab(el,A){
 const st=A.state; st.n=st.n||20; st.cl=st.cl||95; let seed=1, tot=0, hit=0, cis=[];
 const svg=A.svg(el,330,'Confidence intervals from 50 simulated studies');
 const set=A.stats(el,[{id:'cov',label:'Intervals capturing 50',color:'var(--g)'},{id:'w',label:'Average width'}]);
 const draw=w=>{const x=A.D.scale(38,62,24,w-16);let h=A.D.axis(x,38,62,4,312,w,'')+A.D.vline(x(50),6,312,'var(--ink)','',true);
  cis.forEach(([lo,hi,m],i)=>{const y=10+i*6,miss=lo>50||hi<50;h+=`<line x1="${x(Math.max(38,lo))}" y1="${y}" x2="${x(Math.min(62,hi))}" y2="${y}" stroke="${miss?'var(--bad)':'var(--b)'}" stroke-width="${miss?3:2}"/><circle cx="${x(m)}" cy="${y}" r="2" fill="var(--ink)"/>`});svg.innerHTML=h;};
 const re=A.resize(svg,draw);
 const run=()=>{const r=A.S.rng(seed++*313),tc=A.S.qt(1-(1-st.cl/100)/2,st.n-1);cis=[];
  for(let i=0;i<50;i++){const s=A.S.rnorms(r,st.n,50,10),m=A.S.mean(s),e=tc*A.S.sd(s)/Math.sqrt(st.n);cis.push([m-e,m+e,m])}
  tot+=50;hit+=cis.filter(c=>c[0]<=50&&c[1]>=50).length;set('cov',`${hit} of ${tot} (${(100*hit/tot).toFixed(0)}%)`);set('w',A.S.mean(cis.map(c=>c[1]-c[0])).toFixed(2));re();
  if(tot>=150)A.done();};
 const reset=()=>{tot=0;hit=0;run()};
 A.slider(el,{id:'n',label:'n per study',min:5,max:200,step:5,value:st.n,on:v=>{st.n=v;A.save();reset()}});
 A.slider(el,{id:'cl',label:'Confidence level',min:50,max:99,value:st.cl,fmt:v=>v+'%',on:v=>{st.cl=v;A.save();reset()}});
 const b=A.div(el,'btns');A.button(b,'Run 50 studies',run,'primary');run();
},
mathTitle:'Building a confidence interval',
math:`<p>A confidence interval for a mean is the estimate plus or minus a margin of error:</p>
<div class="math-box" data-say="A confidence interval is the sample mean plus or minus a critical t value times the standard error.">$$\\bar{x} \\pm t^{*}_{df}\\,\\frac{s}{\\sqrt{n}}$$</div>
<p>\\(t^{*}\\) is the critical value that leaves the right share in the tails, with \\(df = n - 1\\). For 95% and \\(n = 20\\), \\(t^{*} = 2.09\\). (For large samples it approaches 1.96.)</p>
<p>Worked example: \\(\\bar{x} = 6.8\\) hours, \\(s = 0.85\\), \\(n = 20\\). The margin is \\(2.09 \\times 0.85/\\sqrt{20} = 0.40\\), so the interval is 6.4 to 7.2 hours.</p>
<p>Three things make intervals narrower: larger \\(n\\), less variability, or a lower confidence level (which means more misses).</p>
<h3>Intervals and tests</h3>
<p>A 95% CI for a difference that excludes 0 corresponds to \\(p < 0.05\\) for that difference. Intervals carry more information: they show both whether an effect is detectable and the range of sizes the data are compatible with.</p>
<h3>Empirical intervals</h3>
<p>The <b>bootstrap</b> resamples your data with replacement many times and takes the middle 95% of the recomputed statistic. It works for medians, correlations and other statistics with no simple formula.</p>
<p class="mute">A CI is not the range where 95% of individual students fall. That's a much wider range, about \\(\\bar{x} \\pm 2s\\).</p>`,
r:{code:String.raw`
set.seed(14)
sleep <- rnorm(20, mean = 6.8, sd = 0.85)

# By hand
m  <- mean(sleep)
se <- sd(sleep) / sqrt(20)
tc <- qt(0.975, df = 19)
round(c(lower = m - tc * se, upper = m + tc * se), 2)

# The same interval from t.test()
round(t.test(sleep)$conf.int, 2)

# Bootstrap interval for the median
boot_medians <- replicate(5000, median(sample(sleep, replace = TRUE)))
round(quantile(boot_medians, c(0.025, 0.975)), 2)
`, expected:""},
task:'Change <code>0.975</code> to <code>0.995</code> to make a 99% interval. How much wider does it get?',
terms:[['Estimate','A number computed from the sample to approximate a population value.'],['Confidence interval','A range built by a method that captures the true value in a set share (e.g., 95%) of repeated samples.'],['Margin of error','Half the width of a confidence interval.'],['Critical value','The cutoff (like 1.96 or t*) that sets the interval\'s confidence level.'],['Bootstrap','Resampling your own data with replacement to estimate uncertainty.']],
r2:{title:'Confidence intervals for the CRMHL effects, and what 95% really means', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>You'll build 95% confidence intervals for the program's effect on stigma (a difference in means) and on actual help-seeking (a difference in proportions), draw a forest plot of the 20 school means, and then test the meaning of "95%" directly: draw 100 samples from the 600 students and count how many intervals capture the true mean.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
set.seed(408)
survey <- read.csv("school_survey.csv")

# 1. CI for a difference in means, by hand and with t.test()
d <- survey |> filter(!is.na(stigma_post))
g <- d |> group_by(condition) |> summarise(n = n(), M = mean(stigma_post), V = var(stigma_post))
diff <- g$M[g$condition == "CRMHL"] - g$M[g$condition == "control"]
se   <- sqrt(sum(g$V / g$n))
df   <- sum(g$V / g$n)^2 / sum((g$V / g$n)^2 / (g$n - 1))    # Welch degrees of freedom
tcrit <- qt(.975, df)                                         # t critical value, not 1.96
round(c(diff = diff, se = se, df = df, t_crit = tcrit,
        lower = diff - tcrit * se, upper = diff + tcrit * se), 3)
round(t.test(stigma_post ~ condition, data = d)$conf.int, 3)

# 2. CI for a difference in proportions: actual help-seeking
h <- survey |> filter(!is.na(sought_help)) |> group_by(condition) |>
  summarise(n = n(), p = mean(sought_help))
h
pd <- h$p[1] - h$p[2]
se_p <- sqrt(sum(h$p * (1 - h$p) / h$n))
# For proportions the usual large-sample interval uses z = 1.96 (no SD is estimated separately)
round(c(diff = pd, lower = pd - 1.96 * se_p, upper = pd + 1.96 * se_p), 3)

# 3. A forest plot of school means with 95% CIs
school_ci <- d |> group_by(school_id, condition) |>
  summarise(n = n(), M = mean(stigma_post), se = sd(stigma_post) / sqrt(n),
            lo = M - qt(.975, n - 1) * se, hi = M + qt(.975, n - 1) * se, .groups = "drop")
ggplot(school_ci, aes(x = M, y = reorder(school_id, M), colour = condition)) +
  geom_pointrange(aes(xmin = lo, xmax = hi)) +
  labs(x = "Post-program stigma, mean and 95% CI", y = "School",
       title = "School means: wide intervals for ~28 students each") +
  theme_minimal()

# 4. What "95%" means: coverage across 100 samples of 40 students
true_mean <- mean(survey$stigma_pre)     # treat the 600 as the population
cis <- t(replicate(100, {
  x <- sample(survey$stigma_pre, 40)
  t.test(x)$conf.int
}))
covers <- cis[, 1] <= true_mean & cis[, 2] >= true_mean
round(true_mean, 3)
sum(covers)                    # how many of the 100 intervals contain the truth?
round(colMeans(cis), 3)        # intervals vary; the truth doesn't
`, expected2:"", plots:[],
task:'In step 4, change the sample size from 40 to 10 and then to 160. Does the coverage stay near 95? What happens to the average width of the intervals (<code>mean(cis[, 2] - cis[, 1])</code>)?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const n=R.pick([16,25,36,49,64,100]),m=+(R.int(200,400)/100).toFixed(2),s=+(R.int(50,120)/100).toFixed(2),se=s/Math.sqrt(n),tc=S.qt(0.975,n-1),w=R.int(0,1),v=w?m+tc*se:m-tc*se;return{q:`<p>n = ${n}, mean = ${m}, SD = ${s}. The critical value is \\(t_{.975,${n-1}} = ${tc.toFixed(3)}\\). What is the <b>${w?'upper':'lower'}</b> limit of the 95% CI? Give two decimals.</p>`,a:+v.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${v.toFixed(2)}.</b> SE = ${s}/√${n} = ${se.toFixed(4)}; margin = ${tc.toFixed(3)} × ${se.toFixed(4)} = ${(tc*se).toFixed(3)}; ${m} ${w?'+':'−'} ${(tc*se).toFixed(3)} = ${v.toFixed(2)}.`}}
 if(t===1){const p=R.pick([0.2,0.25,0.3,0.4,0.5]),n=R.pick([100,200,400,600]),me=1.96*Math.sqrt(p*(1-p)/n);return{q:`<p>In a sample of ${n} students, a proportion of ${p} sought help. What is the margin of error of the 95% CI (1.96 × SE)? Give three decimals.</p>`,a:+me.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${me.toFixed(3)}.</b> \\(SE = \\sqrt{p(1-p)/n} = \\sqrt{${p} \\times ${+(1-p).toFixed(2)}/${n}} = ${Math.sqrt(p*(1-p)/n).toFixed(4)}\\); margin = 1.96 × ${Math.sqrt(p*(1-p)/n).toFixed(4)} = ${me.toFixed(3)}. The CI is ${p} ± ${me.toFixed(3)}.`}}
 if(t===2){const lo=+(R.pick([-1,1])*R.int(1,60)/100).toFixed(2),wd=+(R.int(20,80)/100).toFixed(2),hi=+(lo+wd).toFixed(2);return{q:`<p>A 95% CI for a difference in means is [${lo}, ${hi}]. At α = .05 (two-sided), is the difference statistically significant?</p>`,choices:['Yes','No'],a:(lo>0||hi<0)?0:1,sol:`<b>${(lo>0||hi<0)?'Yes':'No'}.</b> ${(lo>0||hi<0)?'The interval excludes 0, so p < .05.':'The interval includes 0, so p ≥ .05. It also includes meaningful effects, so the data are inconclusive rather than showing no effect.'} A 95% CI and a two-sided test at α = .05 always agree in this way.`}}
 const f=R.pick([2,3,4]);return{q:`<p>To make a 95% confidence interval ${f} times narrower, by what factor must the sample size grow?</p>`,a:f*f,hint:'a whole number',sol:`<b>${f*f}.</b> Width is proportional to \\(1/\\sqrt{n}\\), so dividing the width by ${f} requires multiplying n by ${f}² = ${f*f}.`};
},
chapterTitle:'Confidence intervals: estimating with honest uncertainty',
chapter:`<p>A p-value answers a yes-or-no question: is there evidence of an effect? Researchers usually care more about "how big is it?" and "how precisely do we know?" A <b>confidence interval</b> (CI) answers both. It gives a range of plausible values for a population parameter, and its width shows how much the data actually tell you. Many methodologists now argue that estimates with confidence intervals, not p-values alone, should be the main way results are reported (Cumming, 2014), and APA style requires them.</p>

<h3>The basic recipe</h3>
<p>Nearly every confidence interval has the same structure:</p>
<p>\\(\\text{estimate} \\pm \\text{critical value} \\times \\text{standard error}\\)</p>
<p>The estimate is your best single guess (a mean, a difference, a proportion, a regression slope). The standard error measures how much it would vary across samples (Chapter 4.3). The critical value sets the confidence level. For means and differences in means, where the SE comes from your sample's SD, the critical value comes from the t distribution with the test's degrees of freedom: for 95% it's 2.09 with 19 df, 2.01 with 49 df and about 1.96 with several hundred. (For proportions, the standard large-sample interval uses the normal value 1.96 directly.) The product, critical value × SE, is the <b>margin of error</b>.</p>
<p>For a mean, using your sample's SD:</p>
<p>\\(\\bar{x} \\pm t_{.975,\\,n-1} \\dfrac{s}{\\sqrt{n}}\\)</p>
<div class="example"><b>Worked example</b>The CRMHL effect on stigma is a difference of −0.42 points with a standard error of 0.058. With about 562 degrees of freedom the t critical value is 1.96, so the 95% CI is −0.42 ± 1.96 × 0.058, or [−0.54, −0.31]. The data are consistent with effects as small as a third of a point and as large as about half a point, all in the direction of lower stigma. For actual help-seeking, 38.9% of CRMHL students and 24.6% of control students sought help, a difference of 14.3 percentage points, 95% CI [6.7, 21.9].</div>

<h3>What "95% confidence" means</h3>
<p>This is the subtle part. The population parameter is fixed; it's the interval that varies from sample to sample. "95% confidence" describes the <b>procedure</b>: if you repeated the study many times and built an interval each time, about 95% of those intervals would contain the true value. That long-run success rate is called the interval's <b>coverage</b>. The R lab checks it directly: of 100 intervals, each from a different random sample of 40 students, close to 95 contain the true mean of the 600.</p>
<p>For any single interval, such as [−0.54, −0.31], the true value is either inside or not; we don't know which. Strictly, it's incorrect in the frequentist framework to say "there's a 95% probability the true effect is between −0.54 and −0.31." In practice, many statisticians accept the informal reading "we're 95% confident the effect lies in this range," as long as you understand that the confidence refers to the method's reliability. Bayesian credible intervals (Chapter 12.5) do support direct probability statements, given a prior.</p>
<div class="warn"><b>Common mistake</b>Thinking a 95% CI contains 95% of the data, or that a new study's estimate will fall in it 95% of the time. The CI is about the population parameter, not individual scores. A range containing most individuals is a different quantity (a prediction or reference interval) and is much wider.</div>

<h3>Width, sample size and confidence level</h3>
<p>Three things control how wide an interval is:</p>
<ul class="steps">
<li><b>Variability.</b> Noisier outcomes give wider intervals. Better measurement narrows them.</li>
<li><b>Sample size.</b> Width shrinks with \\(1/\\sqrt{n}\\). Halving the width requires four times the data. This is the basis of planning for precision: choose n so the CI will be narrow enough to be useful (an alternative to power analysis).</li>
<li><b>Confidence level.</b> A 99% interval uses a larger critical value (2.58) and is wider; a 90% interval is narrower. Higher confidence costs precision.</li>
</ul>

<h3>CIs and significance tests</h3>
<p>A 95% CI and a two-sided test at α = .05 always agree: the test is significant exactly when the interval excludes the H₀ value (usually 0). But the interval says much more. Compare three studies with p &gt; .05: one with CI [−0.05, 0.04] shows the effect is near zero; one with [−0.80, 0.70] shows the study learned almost nothing; one with [−0.02, 0.60] suggests a possibly meaningful effect that needs a larger study. A p-value treats all three the same. Likewise, a "significant" CI of [0.01, 0.03] may describe an effect too small to matter.</p>

<h3>Intervals for other quantities</h3>
<ul class="steps">
<li><b>Proportions:</b> \\(\\hat{p} \\pm 1.96\\sqrt{\\hat{p}(1-\\hat{p})/n}\\) (the Wald interval) works for moderate n and proportions not near 0 or 1. For small samples or extreme proportions, the Wilson interval (<code>prop.test()</code>) is more accurate.</li>
<li><b>Differences between groups:</b> the SE of a difference combines both groups' SEs: \\(\\sqrt{SE_1^2 + SE_2^2}\\).</li>
<li><b>Correlations:</b> use Fisher's z (Chapter 7.1).</li>
<li><b>Anything else</b>, such as a median or an indirect effect: the bootstrap. Resample the data with replacement thousands of times and take the 2.5th and 97.5th percentiles of the estimates (the <b>percentile bootstrap</b>).</li>
</ul>

<h3>Reading overlapping intervals</h3>
<p>A forest plot, like the one of 20 school means in the R lab, shows many CIs at once. It's tempting to conclude that two groups don't differ significantly if their intervals overlap. That's wrong: two 95% CIs can overlap by up to about a quarter of their length and the difference can still be significant at p &lt; .05 (Cumming &amp; Finch, 2005). To compare two estimates, compute the CI for their difference.</p>
<div class="note"><b>Notation</b>APA style reports intervals in square brackets after the estimate, with the confidence level stated once: "The program lowered stigma by 0.42 points, 95% CI [0.31, 0.54]." Use the same units and decimals as the estimate.</div>

<div class="research"><b>In research</b>For a CRMHL trial, the most useful single sentence is often the effect estimate with its CI, on both the raw scale (points on the stigma measure) and a standardized scale (d with its CI). Funders and policy makers care whether the plausible range includes effects big enough to justify the program's cost. Remember that intervals computed as if students were independent are too narrow for a cluster-randomized design; the multilevel model in Chapter 12.1 gives wider, honest intervals.</div>

<div class="summary"><b>Summary</b><ul>
<li>A CI is estimate ± critical value × SE; the second part is the margin of error.</li>
<li>95% describes the procedure: about 95% of intervals from repeated studies contain the true value.</li>
<li>Width depends on variability, sample size (1/√n) and the confidence level.</li>
<li>A 95% CI excludes 0 exactly when a two-sided test gives p &lt; .05, but says much more.</li>
<li>Use Wilson intervals for proportions, Fisher's z for correlations, and the bootstrap for anything without a formula.</li>
<li>Overlapping intervals don't show that two estimates are similar; compute the CI of the difference.</li>
<li>Clustered data need methods that widen the intervals appropriately.</li></ul></div>`,
//@@story
story:{title:'Episode 16: One number or a range?', panels:[
 {bg:'meeting', board:'Post-program stigma', chars:[{who:'santos', x:85, mood:'excited', pose:'point', say:'Just give me THE average stigma score for CRMHL schools.'},{who:'rivera', x:240, mood:'think', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'Our sample says 2.44. Another sample would say something a bit different.'},{who:'santos', x:240, mood:'worried', flip:true, say:'So which is true?'}]},
 {bg:'class', board:'2.44 [2.36, 2.52]', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'A confidence interval: the range of values our sample supports.'},{who:'amara', x:240, mood:'happy', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Estimate ± (multiplier × standard error). Every interval has that shape.'}]}
]},
pictures:[
 {at:'What "95% confidence" means</h3>', svg:'<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Twenty confidence intervals stacked vertically; most cross the true value line, one misses."><rect width="320" height="200" fill="#f3f7ff"/><line x1="160" y1="10" x2="160" y2="190" stroke="#e8643c" stroke-width="2" stroke-dasharray="5 4"/><text x="166" y="20" font-size="11" fill="#e8643c">truth (unknown in real life)</text>'+[-12,8,-3,15,-20,4,-8,22,-5,10,-15,2,48,-9,6,-2,13,-18,7,-6].map(function(c,i){var miss=Math.abs(c)>40,x=160+c,y=28+i*8;return '<line x1="'+(x-34)+'" y1="'+y+'" x2="'+(x+34)+'" y2="'+y+'" stroke="'+(miss?'#b3261e':'#2f6fe0')+'" stroke-width="3"/><circle cx="'+x+'" cy="'+y+'" r="3" fill="'+(miss?'#b3261e':'#2f6fe0')+'"/>'}).join('')+'</svg>', caption:'Twenty samples, twenty intervals. About 19 of 20 catch the truth; the red one missed. You never know which kind yours is.'},
 {at:'Width, sample size and confidence level</h3>', tip:'Want a narrower interval? Collect more students. Four times the sample halves the width.'}
],
challenges:[
 {title:'Build a 95% CI by hand', who:'linh', mood:'excited', ask:'Let\'s compute the CRMHL stigma interval step by step.',
  task:'<p>Mean, standard error, t multiplier, then mean ± margin. Fill in the degrees of freedom.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
x <- survey$stigma_post[survey$condition == "CRMHL" & !is.na(survey$stigma_post)]
n <- length(x)
se <- sd(x) / sqrt(n)
t_star <- qt(0.975, df = ___)
ci <- mean(x) + c(-1, 1) * t_star * se
round(c(mean = mean(x), lower = ci[1], upper = ci[2]), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
x <- survey$stigma_post[survey$condition == "CRMHL" & !is.na(survey$stigma_post)]
n <- length(x)
se <- sd(x) / sqrt(n)
t_star <- qt(0.975, df = n - 1)
ci <- mean(x) + c(-1, 1) * t_star * se
round(c(mean = mean(x), lower = ci[1], upper = ci[2]), 3)
`, check:String.raw`
if (!exists("t_star") || abs(t_star - qt(0.975, 282)) > 1e-9) "For one mean, df = n - 1." else TRUE
`, hint:'Degrees of freedom for one mean: <code>n - 1</code>.', win:'2.44, 95% CI [2.36, 2.52]. Students like these average somewhere in that range.'},
 {title:'Let R do it', who:'mateo', mood:'think', ask:'Is there a shortcut?',
  task:'<p><code>t.test()</code> computes the same interval. Pull it out with <code>$conf.int</code>.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
x <- survey$stigma_post[survey$condition == "CRMHL" & !is.na(survey$stigma_post)]
ci_r <- t.test(x)$___
round(ci_r, 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
x <- survey$stigma_post[survey$condition == "CRMHL" & !is.na(survey$stigma_post)]
ci_r <- t.test(x)$conf.int
round(ci_r, 3)
`, check:String.raw`
if (!exists("ci_r") || length(ci_r) != 2 || abs(ci_r[1] - 2.3606) > 0.001) "Extract conf.int from the t.test result." else TRUE
`, hint:'The piece is called <code>conf.int</code>.', win:'Same numbers as your hand calculation.'},
 {title:'What a smaller sample costs', who:'santos', mood:'worried', ask:'What if we had surveyed only 25 CRMHL students?',
  task:'<p>Draw 25 of them at random and compare the interval\'s width with the full sample\'s.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
x <- survey$stigma_post[survey$condition == "CRMHL" & !is.na(survey$stigma_post)]
set.seed(9)
small <- sample(x, ___)
w_small <- diff(t.test(small)$conf.int)
w_full  <- diff(t.test(x)$conf.int)
round(c(width_25 = w_small, width_283 = w_full), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
x <- survey$stigma_post[survey$condition == "CRMHL" & !is.na(survey$stigma_post)]
set.seed(9)
small <- sample(x, 25)
w_small <- diff(t.test(small)$conf.int)
w_full  <- diff(t.test(x)$conf.int)
round(c(width_25 = w_small, width_283 = w_full), 3)
`, check:String.raw`
if (!exists("small") || length(small) != 25) "Draw 25 students." else TRUE
`, hint:'The sample size is 25.', win:'The 25-student interval is about three times as wide. Precision costs students.'}
],
//@@end
//@@comic
comic:[{"cap": "Principal Santos reads the results: \"The program lowered stigma by 0.42 points.\"", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "But how sure are we? Could it really be 0.1? Or 0.8?", "x": 85}, {"who": "linh", "mood": "smile", "say": "A confidence interval answers both \"how big?\" and \"how precisely?\"", "x": 240, "flip": true}]}, {"cap": "The recipe for (nearly) every interval.", "w": 2, "board": "<div class=\"math-box\">$$\\text{estimate} \\pm \\text{critical value} \\times \\text{standard error}$$</div>\nThe product is the <b>margin of error</b>.", "bg": "#ffffff"}, {"cap": "For a mean.", "w": 2, "board": "<div class=\"math-box\">$$\\bar{x} \\pm t^{*}_{n-1}\\,\\frac{s}{\\sqrt{n}}$$</div>\nFor 95%: t* = 2.09 with 19 df, 2.01 with 49 df, about 1.96 with hundreds.", "bg": "#ffffff"}, {"bg": "class", "boardText": "x̄ = 6.8, s = 0.85, n = 20", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "Margin = 2.09 × 0.85/√20 = 0.40. So 6.4 to 7.2 hours!", "x": 160}]}, {"pic": 0, "w": 2}, {"cap": "Our program effect.", "bg": "meeting", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "−0.42 ± 1.96 × 0.058 gives [−0.54, −0.31]. Effects from a third of a point to about half, all toward less stigma.", "x": 85}, {"who": "santos", "mood": "smile", "say": "And help-seeking: 38.9% vs 24.6%, a 14.3-point difference, 95% CI [6.7, 21.9].", "x": 240, "flip": true}]}, {"cap": "Where the interval comes from: a pivot.", "w": 2, "board": "<div class=\"math-box\">$$P\\left(-t^{*} \\le \\frac{\\bar{x} - \\mu}{s/\\sqrt{n}} \\le t^{*}\\right) = 0.95$$</div>\nRearrange:\n<div class=\"math-box\">$$P\\left(\\bar{x} - t^{*}\\tfrac{s}{\\sqrt{n}} \\le \\mu \\le \\bar{x} + t^{*}\\tfrac{s}{\\sqrt{n}}\\right) = 0.95$$</div>\nThe ENDPOINTS are random. μ is fixed.", "bg": "#ffffff"}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "So there's a 95% chance μ is in [−0.54, −0.31]?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "think", "say": "Not quite. 95% describes the METHOD: 95 of 100 such intervals catch μ.", "x": 160}]}, {"bg": "office", "w": 2, "sfx": "NO!", "chars": [{"who": "rivera", "mood": "worried", "say": "And a CI is NOT where 95% of students fall. That's about x̄ ± 2s, much wider.", "x": 160}]}, {"cap": "What makes intervals narrower?", "w": 2, "board": "<ul><li>Less variability (better measurement)</li><li>Larger n: width shrinks like 1/√n</li><li>Lower confidence: 90% is narrower, 99% (2.58) is wider</li></ul>", "bg": "#ffffff"}, {"cap": "Three studies, all p > .05.", "bg": "meeting", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "[−0.05, 0.04]: effect near zero. [−0.80, 0.70]: learned almost nothing. [−0.02, 0.60]: maybe meaningful, needs a bigger study.", "x": 85}, {"who": "santos", "mood": "surprised", "say": "The p-value treats all three the same!", "x": 240, "flip": true}]}, {"cap": "Intervals for other things.", "w": 2, "board": "<ul><li>Proportions: p̂ ± 1.96√(p̂(1 − p̂)/n), or Wilson with prop.test()</li><li>Differences: SE = √(SE₁² + SE₂²)</li><li>Medians and more: the bootstrap's middle 95%</li></ul>", "bg": "#ffffff"}, {"pic": 1, "w": 2}, {"bg": "class", "w": 2, "chars": [{"who": "linh", "mood": "worried", "say": "Overlapping intervals don't mean \"no difference.\" Two 95% CIs can overlap by about a quarter and still differ at p < .05. Compute the CI of the difference!", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "A 95% CI for a difference excludes 0 exactly when p < .05, and it tells you much more.", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Doubling n (with everything else equal) makes a CI:',o:['Half as wide','About 71% as wide','Twice as wide'],a:1,w:'Width depends on 1/√n, and 1/√2 ≈ 0.71.'},
 {q:'A 95% CI for a group difference is [−1.2, 4.5]. At α = 0.05, the difference is:',o:['Significant','Not significant','Impossible to tell'],a:1,w:'The interval includes 0, so 0 is a plausible value for the difference.'},
 {q:'Moving from a 95% to a 99% interval:',o:['Makes it narrower','Makes it wider','Doesn\'t change it'],a:1,w:'More confidence requires a wider net.'}],
derive:`<p><b>Building a confidence interval from a pivot.</b> As Chapter 5.2 shows, for normal data,</p>
<div class="math-box" data-say="The standardized mean, using s, follows a t distribution with n − 1 degrees of freedom.">$$T = \\frac{\\bar{x} - \\mu}{s/\\sqrt{n}} \\sim t_{n-1}$$</div>
<p>This is a <b>pivot</b>: its distribution doesn't depend on the unknown \\(\\mu\\). So we can write a probability statement about it:</p>
<div class="math-box" data-say="Before collecting data, there is a 95% chance that the standardized mean lands between minus t-star and plus t-star.">$$P\\left(-t^{*} \\le \\frac{\\bar{x} - \\mu}{s/\\sqrt{n}} \\le t^{*}\\right) = 0.95$$</div>
<p>Multiply through by \\(s/\\sqrt{n}\\), subtract \\(\\bar{x}\\), and multiply by −1 (which flips the inequalities):</p>
<div class="math-box" data-say="Rearranging that inequality gives a 95% chance that the random interval covers the fixed true mean mu.">$$P\\left(\\bar{x} - t^{*}\\frac{s}{\\sqrt{n}} \\le \\mu \\le \\bar{x} + t^{*}\\frac{s}{\\sqrt{n}}\\right) = 0.95$$</div>
<p>Read carefully what is random here: \\(\\bar{x}\\) and \\(s\\), so the <i>endpoints</i>. \\(\\mu\\) is fixed. The 95% is the probability that this random interval, before you collect data, will cover \\(\\mu\\). Once you compute it, the interval either contains \\(\\mu\\) or it doesn't. That's the precise reason behind the correct interpretation in the predict question.</p>
<p><b>Duality with tests:</b> \\(\\mu_0\\) lies outside the 95% interval exactly when \\(|t| > t^{*}\\) for \\(H_0: \\mu = \\mu_0\\), which is when the two-sided p-value is below 0.05.</p>`,
defend:[
{q:`Interpret your 95% confidence interval of [6.4, 7.2] hours.`,a:`The interval was produced by a method that captures the true mean in 95% of repeated samples, so it gives the range of population means compatible with my data at that confidence level. It doesn't mean there's a 95% probability the mean is in this specific interval; that statement requires a Bayesian credible interval.`},
{q:`Why did you report confidence intervals rather than only p-values?`,a:`An interval shows the estimated size of the effect and its precision. A p-value only addresses whether the data are compatible with exactly zero. Two studies can have the same p-value with very different, practically important differences in effect size.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 5: "Confidence intervals with means" and "CIs with larger samples." Note that the book uses z critical values for large samples; this site uses t throughout, because you always estimate the SD from your sample.',
next:['5.2 Small samples and the t-distribution','5-2-t-distribution.html']
});
