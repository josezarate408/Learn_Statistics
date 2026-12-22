Lesson({
id:'11.6', level:11, topic:'Permutation tests and bootstrapping', title:'Permutation tests and bootstrapping',
question:'What if my data break the usual assumptions?',
intro:`<p>Eight students in an attendance program and eight comparison students. Days absent this term are small, skewed counts, not the bell-shaped data a t-test assumes. A permutation test builds its own null distribution directly from your data.</p>
<p class="small mute">Program: 1, 0, 2, 1, 3, 0, 1, 2 &nbsp;·&nbsp; Comparison: 3, 5, 2, 8, 4, 1, 6, 3</p>`,
predict:{q:'randomly shuffling the "program" and "comparison" labels simulates which world?', options:['A world where the program works','A world where group membership makes no difference (H₀)'], answer:1,
 go:'Tap "Shuffle once" to see one relabeling. Then tap "Shuffle 2,000 times" to build the null distribution.',
 reveal:'If the program made no difference, the labels would be arbitrary, so any shuffle is as likely as the real assignment. The share of shuffles with a gap at least as large as the observed −2.75 days is the p-value.'},
lab(el,A){
 const prog=[1,0,2,1,3,0,1,2], comp=[3,5,2,8,4,1,6,3], all=[...prog,...comp], obs=A.S.mean(prog)-A.S.mean(comp);
 let seed=5, diffs=[], last=null;
 const svg=A.svg(el,230,'Permutation null distribution');
 const set=A.stats(el,[{id:'obs',label:'Observed gap (days)',color:'var(--a)'},{id:'n',label:'Shuffles so far'},{id:'p',label:'Permutation p-value',color:'var(--a)'}]);
 const show=A.div(el,'small mute');
 const draw=w=>{const h=A.D.hist(diffs.length?diffs:[0],{lo:-4.5,hi:4.5,bins:36,w,h:230,color:'var(--mute)',op:diffs.length?.7:0});
  let s=h.svg+A.D.axis(h.x,-4,4,1,h.base,w,'gap in mean days absent (program − comparison)')+A.D.vline(h.x(obs),16,h.base,'var(--a)','observed −2.75',false,12)+A.D.vline(h.x(-obs),30,h.base,'var(--a)','',true);
  if(last!==null)s+=A.D.vline(h.x(last),40,h.base,'var(--b)','last shuffle',false,36);svg.innerHTML=s;
  set('obs',obs.toFixed(2));set('n',diffs.length);set('p',diffs.length?(diffs.filter(d=>Math.abs(d)>=Math.abs(obs)-1e-9).length/diffs.length).toFixed(3):'–');};
 const re=A.resize(svg,draw);
 const one=r=>{const s=A.S.shuffle(r,all);return A.S.mean(s.slice(0,8))-A.S.mean(s.slice(8))};
 const b=A.div(el,'btns');
 A.button(b,'Shuffle once',()=>{const r=A.S.rng(seed++*61),s=A.S.shuffle(r,all);last=A.S.mean(s.slice(0,8))-A.S.mean(s.slice(8));diffs.push(last);
  show.textContent=`"Program": ${s.slice(0,8).join(', ')} · "Comparison": ${s.slice(8).join(', ')} → gap ${last.toFixed(2)}`;re();});
 A.button(b,'Shuffle 2,000 times',()=>{const r=A.S.rng(seed++*61);for(let i=0;i<2000;i++)diffs.push(one(r));last=null;show.textContent='';re();A.done()},'primary');
 re();
},
mathTitle:'Permutation tests and the bootstrap',
math:`<p><b>Permutation test</b> recipe:</p>
<ol class="steps"><li>Compute the observed statistic: \\(\\bar{x}_{\\text{prog}} - \\bar{x}_{\\text{comp}} = 1.25 - 4.00 = -2.75\\) days.</li>
<li>Shuffle the group labels and recompute the statistic. Repeat thousands of times.</li>
<li>The two-sided p-value is the share of shuffled statistics at least as extreme as the observed one:
<div class="math-box" data-say="The permutation p-value is the share of shuffled differences that are at least as extreme as the observed one.">$$p = \\frac{\\#\\{|d^{*}| \\ge |d_{\\text{obs}}|\\}}{B}$$</div></li></ol>
<p>It assumes only that labels are <b>exchangeable</b> under \\(H_0\\), not normality. The same recipe works for medians, correlations or any statistic you can compute. With 16 students there are \\(\\binom{16}{8} = 12{,}870\\) possible relabelings, so a few thousand random shuffles approximate the exact answer well.</p>
<h3>Bootstrap</h3>
<p>The bootstrap answers a different question: how precise is my estimate? Resample your data <b>with replacement</b>, recompute the statistic, and repeat. The spread of those values estimates the standard error, and their middle 95% gives a confidence interval.</p>
<p><b>Permutation</b> shuffles labels to test \\(H_0\\). <b>Bootstrap</b> resamples values to measure uncertainty.</p>`,
r:{code:String.raw`
program    <- c(1, 0, 2, 1, 3, 0, 1, 2)
comparison <- c(3, 5, 2, 8, 4, 1, 6, 3)
observed <- mean(program) - mean(comparison)
observed

set.seed(43)
all_days <- c(program, comparison)
perm_diffs <- replicate(10000, {
  shuffled <- sample(all_days)
  mean(shuffled[1:8]) - mean(shuffled[9:16])
})
mean(abs(perm_diffs) >= abs(observed))   # permutation p-value

# Compare with a t-test
t.test(program, comparison)$p.value

# Bootstrap 95% CI for the program group's mean
boot_means <- replicate(10000, mean(sample(program, replace = TRUE)))
quantile(boot_means, c(0.025, 0.975))
`, expected:""},
task:'Change the statistic to the difference in <b>medians</b> inside <code>replicate()</code>. Does the p-value change?',
symbols:[
[/d\^\{\*\}/,'d^{*}','d-star: the group difference after a random shuffle of the labels'],
[/d_\{\\text/,'d_{\\text{obs}}','the observed group difference',1],
[/(?<![A-Za-z\\])B(?![A-Za-z])/,'B','B: the number of random shuffles'],
[/(?<![A-Za-z\\])b(?![A-Za-z])/,'b','b: how many shuffles were at least as extreme as observed'],
[/\\hat\{p\}/,'\\hat{p}','p-hat: the estimated p-value'],
],
terms:[['Permutation test','A test that builds its null distribution by shuffling group labels.'],['Exchangeability','The assumption that, under H₀, labels could be swapped without changing the data\'s distribution.'],['Bootstrap','Resampling the data with replacement to estimate uncertainty.'],['Resampling','Methods that reuse the observed data to make inferences.'],['Nonparametric','Not relying on an assumed distribution such as the normal.']],
r2:{title:'Resampling the CRMHL data: permutation tests and bootstrap intervals', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>Counselor visits are badly behaved: most students have none and a few have many. That's where resampling shines. You'll test the program's effect on visits with a permutation test, compare it with a t-test and a Wilcoxon test, and build bootstrap confidence intervals for a difference in means, a difference in medians, and Cohen's d for stigma.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
set.seed(408)
survey <- read.csv("school_survey.csv")
v_c <- survey$counselor_visits[survey$condition == "CRMHL"]
v_k <- survey$counselor_visits[survey$condition == "control"]

# 1. The data are skewed and zero-heavy
rbind(CRMHL   = c(mean = mean(v_c), median = median(v_c), pct_zero = mean(v_c == 0)),
      control = c(mean = mean(v_k), median = median(v_k), pct_zero = mean(v_k == 0))) |> round(3)

# 2. Permutation test for the difference in means
obs <- mean(v_c) - mean(v_k)
all_v <- c(v_c, v_k); n1 <- length(v_c)
perm <- replicate(10000, {
  idx <- sample(length(all_v), n1)
  mean(all_v[idx]) - mean(all_v[-idx])
})
round(c(observed = obs, perm_p = mean(abs(perm) >= abs(obs))), 3)

# 3. Compare with a t-test and the rank-based Wilcoxon test
round(c(t_test = t.test(v_c, v_k)$p.value,
        wilcoxon = wilcox.test(v_c, v_k, exact = FALSE)$p.value), 3)

# 4. Bootstrap: resample each group with replacement
boot <- replicate(5000, {
  bc <- sample(v_c, replace = TRUE); bk <- sample(v_k, replace = TRUE)
  c(mean_diff = mean(bc) - mean(bk), median_diff = median(bc) - median(bk))
})
round(apply(boot, 1, quantile, probs = c(.025, .975)), 3)   # percentile 95% CIs

ggplot(data.frame(diff = boot["mean_diff", ]), aes(x = diff)) +
  geom_histogram(bins = 50, fill = "#1d7a4c", colour = "white") +
  geom_vline(xintercept = quantile(boot["mean_diff", ], c(.025, .975)), linetype = "dashed") +
  labs(x = "Bootstrap difference in mean visits (CRMHL - control)", y = "Resamples",
       title = "The bootstrap distribution and its 95% percentile interval") +
  theme_minimal()

# 5. A bootstrap CI for Cohen's d on post-program stigma
d <- survey |> filter(!is.na(stigma_post))
cohen <- function(x, g) {
  a <- x[g == "CRMHL"]; b <- x[g == "control"]
  sp <- sqrt(((length(a) - 1) * var(a) + (length(b) - 1) * var(b)) / (length(x) - 2))
  (mean(a) - mean(b)) / sp
}
boot_d <- replicate(3000, {
  i <- c(sample(which(d$condition == "CRMHL"), replace = TRUE),
         sample(which(d$condition == "control"), replace = TRUE))
  cohen(d$stigma_post[i], d$condition[i])
})
round(c(d = cohen(d$stigma_post, d$condition), quantile(boot_d, c(.025, .975))), 3)
`, expected2:"", plots:[],
task:'Rerun the permutation test (step 2) for <code>help_intent</code> (drop missing values first). How does the permutation p-value compare with <code>t.test()</code> for this better-behaved outcome?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const N=R.int(6,12),k=Math.floor(N/2);let c=1;for(let i=0;i<k;i++)c=c*(N-i)/(i+1);c=Math.round(c);return{q:`<p>${N} students are split into two groups of ${k}. How many different ways can the condition labels be assigned (the number of possible permutations for an exact test)?</p>`,a:c,hint:'a whole number',sol:`<b>${c}.</b> \\(\\binom{${N}}{${k}} = \\dfrac{${N}!}{${k}!\\,${N-k}!} = ${c}\\). For small studies you can enumerate every one (an exact test); for larger ones, a random sample of shuffles approximates it. In R: <code>choose(${N}, ${k})</code>.`}}
 if(t===1){const B=R.pick([1000,2000,5000,10000]),x=R.int(1,Math.round(B*0.12));return{q:`<p>In ${B} random shuffles, ${x} gave a difference at least as extreme as the observed one. What is the permutation p-value? Give four decimals.</p>`,a:+(x/B).toFixed(4),hint:'four decimals',tol:0.00006,sol:`<b>${(x/B).toFixed(4)}.</b> p = ${x}/${B} = ${(x/B).toFixed(4)}. Some analysts use (x + 1)/(B + 1) = ${((x+1)/(B+1)).toFixed(4)}, which counts the observed arrangement itself and can never give p = 0.`}}
 if(t===2){const v=R.ints(20,10,99).sort((a,b)=>a-b);return{q:`<p>You have 20 sorted bootstrap estimates. Using the simple percentile method, which value is the lower limit of a 90% interval (the 5th percentile, taking the 1st of the 20 sorted values to represent 0–5%)?</p><pre class="out">${v.join(', ')}</pre>`,a:v[0],hint:'one of the values',sol:`<b>${v[0]}.</b> A 90% percentile interval cuts 5% from each tail. With 20 values, 5% is 1 value, so the limits are the 1st and 20th sorted values here (${v[0]} and ${v[19]}). Real bootstraps use thousands of resamples so the tails are estimated precisely.`}}
 const n=R.pick([5,10,20,50,100]),p=Math.pow(1-1/n,n);return{q:`<p>A bootstrap resample draws n = ${n} values with replacement from n = ${n} observations. What is the probability that a particular observation is <b>not</b> selected at all? Give three decimals.</p>`,a:+p.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${p.toFixed(3)}.</b> Each draw misses it with probability 1 − 1/${n}, so all ${n} draws miss it with probability \\((1 - 1/${n})^{${n}} = ${p.toFixed(3)}\\). As n grows this approaches \\(e^{-1} \\approx 0.368\\): each resample contains about 63% of the distinct original observations.`};
},
chapterTitle:'Resampling: permutation tests and the bootstrap',
chapter:`<p>Classical tests rely on formulas that hold when certain assumptions are met: normal sampling distributions, known standard-error formulas, large enough samples. <b>Resampling methods</b> replace those formulas with computation. They reuse the data you have, shuffling or redrawing it thousands of times, to see directly how a statistic behaves. They're intuitive, they work for almost any statistic, and they make the logic of inference visible. Efron and Tibshirani's work in the 1980s and 1990s, made practical by fast computers, turned them from curiosities into standard tools.</p>

<h3>Permutation tests</h3>
<p>Chapter 6.1 introduced the idea. In a randomized study, if the null hypothesis that the program has no effect on anyone is true, each student's outcome would have been the same whichever condition they were assigned to. The labels are then arbitrary, and every way of reassigning them was equally likely. A <b>permutation test</b> follows directly:</p>
<ol class="steps">
<li>Compute the observed statistic, such as the difference in means.</li>
<li>Shuffle the condition labels at random, keeping the group sizes, and recompute the statistic.</li>
<li>Repeat many times (often 10,000) to build the null distribution.</li>
<li>The p-value is the proportion of shuffled statistics at least as extreme as the observed one.</li>
</ol>
<p>With small samples you can enumerate every possible relabeling, which gives an <b>exact test</b>. Eight students split 4 and 4 have only \\(\\binom{8}{4} = 70\\) possible arrangements; 600 students have astronomically many, so a random sample of shuffles approximates the exact p-value with a small Monte Carlo error.</p>
<p>The test's validity comes from the randomization itself, not from distributional assumptions. That makes permutation tests attractive for skewed outcomes, small samples, and unusual statistics (a difference in medians, a ratio, a correlation). Their key requirement is <b>exchangeability</b>: under H₀, the labels could be swapped without changing the distribution. With students randomized by school, you'd need to shuffle the school labels, not the student labels, which is exactly how cluster-randomized trials are analyzed with randomization inference.</p>
<div class="example"><b>Worked example</b>Counselor visits average 1.45 in CRMHL schools and 1.28 in control schools, a difference of 0.17 visits. Both medians are 0, and more than half of students have no visits. Across 10,000 shuffles of the labels, about 40% produce a difference at least this large in either direction, so p ≈ .40. The bootstrap 95% CI for the difference, [−0.21, 0.58] visits, includes 0 comfortably. The program doesn't appear to change how often students visit counselors, at least within a school year.</div>

<h3>The bootstrap</h3>
<p>A permutation test answers "is there an effect?" The <b>bootstrap</b> (Efron, 1979) answers "how precise is my estimate?" The idea is that the sample is our best picture of the population, so we can mimic drawing new samples from the population by drawing new samples from the sample, <i>with replacement</i>:</p>
<ol class="steps">
<li>Draw n observations from the data with replacement (some appear several times, some not at all; each resample includes about 63% of the distinct observations).</li>
<li>Compute the statistic.</li>
<li>Repeat B times (1,000 for SEs, 5,000–10,000 for confidence intervals).</li>
<li>The SD of the B statistics estimates the standard error; their 2.5th and 97.5th percentiles give a 95% <b>percentile interval</b>.</li>
</ol>
<p>In a two-group study, resample within each group separately, preserving the design. For clustered data, resample whole schools (the <b>cluster bootstrap</b>), because the school, not the student, is the independent unit.</p>

<h3>What the bootstrap is good for</h3>
<p>The bootstrap is most useful when no simple standard-error formula exists or the formula's assumptions are doubtful: medians and other percentiles, trimmed means, ratios, correlations in small samples, effect sizes such as Cohen's d, and especially <b>indirect effects</b> in mediation analysis, whose sampling distributions are skewed. It's the standard way to test whether CRMHL lowers stigma <i>through</i> increased literacy.</p>
<div class="note"><b>Better bootstrap intervals</b>The percentile interval is simple but can be inaccurate when the bootstrap distribution is skewed or the estimate is biased. The <b>BCa</b> (bias-corrected and accelerated) interval adjusts for both and is the default in the <code>boot</code> package (<code>boot.ci(type = "bca")</code>). For published work, BCa is usually the better choice.</div>

<h3>Limits</h3>
<ul class="steps">
<li><b>Small samples.</b> The bootstrap treats the sample as the population. With n = 10, the sample may poorly represent the population's tails, and bootstrap intervals tend to be too narrow.</li>
<li><b>Statistics at the edges.</b> The bootstrap fails for the maximum or minimum, and works poorly for statistics at a boundary.</li>
<li><b>Dependence.</b> Resampling individuals assumes they're independent. Clustered, repeated or time-series data need specialized schemes.</li>
<li><b>It doesn't fix bias.</b> If the sample is biased (only motivated students responded), every resample inherits the bias.</li>
</ul>

<h3>Rank-based tests</h3>
<p>A related family of classic methods replaces values with ranks. The <b>Wilcoxon rank-sum test</b> (also called Mann–Whitney) compares two groups' ranks, the <b>signed-rank test</b> handles paired data, and <b>Kruskal–Wallis</b> generalizes to several groups. They're robust to outliers and skew, but they test a slightly different hypothesis: whether values in one group tend to be larger than in the other, not whether the means differ. With many ties, as with counselor visits, they lose some of their appeal.</p>
<div class="warn"><b>Common mistake</b>Choosing among a t-test, a permutation test and a Wilcoxon test after seeing which gives the smallest p-value. Choose the method from the data's properties and the question, in advance. Reporting a second method as a robustness check is good practice; picking the best-looking one is not.</div>

<div class="research"><b>In research</b>In CRMHL analyses, the bootstrap is the standard way to get confidence intervals for indirect effects (does the program lower stigma by raising literacy?) and for effect sizes. Permutation tests at the school level, shuffling which schools received the program, give a valid test even with as few as 20 schools, where large-sample formulas may be unreliable. Report the number of resamples, the seed and the interval method.</div>

<div class="summary"><b>Summary</b><ul>
<li>Permutation tests shuffle labels to build the null distribution; validity comes from randomization.</li>
<li>Exchangeability is required: shuffle at the level at which randomization happened.</li>
<li>The bootstrap resamples with replacement to estimate standard errors and confidence intervals.</li>
<li>It's most valuable for statistics without formulas: medians, effect sizes, indirect effects.</li>
<li>Use BCa intervals for published work, and resample clusters when data are clustered.</li>
<li>Small samples, extreme statistics, dependence and biased samples limit the bootstrap.</li>
<li>Rank-based tests are robust alternatives that test a slightly different hypothesis.</li></ul></div>`,
//@@story
story:{title:'Episode 38: No formula needed', panels:[
 {bg:'class', board:'median counselor visits?', chars:[{who:'mateo', x:85, mood:'think', say:'What\'s the confidence interval for a MEDIAN? There\'s no easy formula!'},{who:'linh', x:240, mood:'excited', flip:true, pose:'clipboard'}]},
 {bg:'class', board:'resample with replacement', chars:[{who:'linh', x:85, mood:'happy', pose:'point', say:'Bootstrap: pretend our sample is the population and resample it thousands of times.'},{who:'amara', x:240, mood:'surprised', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'And to test a difference, shuffle the group labels: a permutation test.'},{who:'mateo', x:240, mood:'happy', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Your computer can replace a lot of formulas. Resample, recompute, repeat.'}]}
]},
pictures:[
 {at:'The bootstrap</h3>', tip:'Bootstrap: sample n students FROM your sample, with replacement. Some appear twice, some not at all. The spread of the results estimates uncertainty.'}
],
challenges:[
 {title:'Bootstrap the median', who:'linh', mood:'excited', ask:'A 95% interval for median sleep, no formula.',
  task:'<p>Resample with replacement 2,000 times and take the middle 95% of the medians.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
x <- survey$sleep_hrs
set.seed(66)
boot_med <- replicate(2000, median(sample(x, replace = ___)))
ci <- quantile(boot_med, c(0.025, 0.975))
ci
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
x <- survey$sleep_hrs
set.seed(66)
boot_med <- replicate(2000, median(sample(x, replace = TRUE)))
ci <- quantile(boot_med, c(0.025, 0.975))
ci
`, check:String.raw`
if (!exists("boot_med") || sd(boot_med) == 0) "Resample with replace = TRUE (without it, every median is the same)." else TRUE
`, hint:'Bootstrap samples are drawn with replacement: <code>TRUE</code>.', win:'A 95% interval for the median, straight from resampling.'},
 {title:'Permutation test for visits', who:'mateo', mood:'think', ask:'Did the program change mean counselor visits?',
  task:'<p>Shuffle the condition labels 2,000 times and see how often a gap as large as the real one appears.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
gap <- function(lab) mean(survey$counselor_visits[lab == "CRMHL"]) - mean(survey$counselor_visits[lab == "control"])
obs <- gap(survey$condition)
set.seed(4)
null <- replicate(2000, gap(sample(survey$___)))
p_perm <- mean(abs(null) >= abs(obs))
round(c(observed_gap = obs, p = p_perm), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
gap <- function(lab) mean(survey$counselor_visits[lab == "CRMHL"]) - mean(survey$counselor_visits[lab == "control"])
obs <- gap(survey$condition)
set.seed(4)
null <- replicate(2000, gap(sample(survey$condition)))
p_perm <- mean(abs(null) >= abs(obs))
round(c(observed_gap = obs, p = p_perm), 3)
`, check:String.raw`
if (!exists("p_perm") || !exists("null") || sd(null) == 0) "Shuffle the condition column." else TRUE
`, hint:'Shuffle the labels: <code>condition</code>.', win:'A large p: the visit gap is well within what shuffling produces.'},
 {title:'Bootstrap a difference', who:'rivera', mood:'smile', ask:'Give me a bootstrap interval for the stigma gap between conditions.',
  task:'<p>Resample within each group, then take the difference in means each time.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
a <- na.omit(survey$stigma_post[survey$condition == "CRMHL"])
b <- na.omit(survey$stigma_post[survey$condition == "control"])
set.seed(7)
diffs <- replicate(2000, mean(sample(a, replace = TRUE)) - mean(sample(___, replace = TRUE)))
round(quantile(diffs, c(0.025, 0.975)), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
a <- na.omit(survey$stigma_post[survey$condition == "CRMHL"])
b <- na.omit(survey$stigma_post[survey$condition == "control"])
set.seed(7)
diffs <- replicate(2000, mean(sample(a, replace = TRUE)) - mean(sample(b, replace = TRUE)))
round(quantile(diffs, c(0.025, 0.975)), 3)
`, check:String.raw`
if (!exists("diffs") || abs(mean(diffs) - (-0.422)) > 0.02) "Resample the control group, b, in the second term." else TRUE
`, hint:'The second group is <code>b</code>.', win:'About −0.54 to −0.31, very close to the t-test interval.'}
],
//@@end
//@@comic
comic:[{"cap": "A tiny pilot: 16 students, 8 in a program, 8 not. Absent days are badly skewed.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "pose": "clipboard", "say": "Program: 1.25 days. Comparison: 4.00. Is −2.75 real?", "x": 85}, {"who": "linh", "mood": "smile", "say": "With data this skewed and small, let the computer do the theory.", "x": 240, "flip": true}]}, {"cap": "The permutation test.", "w": 2, "board": "<ol><li>Compute the observed statistic: −2.75.</li><li>Shuffle the labels (same group sizes) and recompute.</li><li>Repeat thousands of times.</li></ol>\n<div class=\"math-box\">$$p = \\frac{\\#\\{|d^{*}| \\ge |d_{\\text{obs}}|\\}}{B}$$</div>", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Why it's valid.", "w": 2, "board": "<p>If the program does nothing to anyone, labels are <b>exchangeable</b>: every one of the C(16, 8) = 12,870 relabelings was equally likely. The observed one is just one draw. No normality needed!\n<div class=\"math-box\">$$\\hat{p} = \\frac{b + 1}{B + 1}$$</div>\nCount the observed labeling too (Phipson & Smyth), so p is never exactly 0.</p>", "bg": "#ffffff"}, {"cap": "Cluster randomized?", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "Schools were randomized, so shuffle SCHOOL labels, not students. That's randomization inference.", "x": 160}]}, {"cap": "Counselor visits.", "bg": "class", "boardText": "1.45 vs 1.28 visits", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Difference 0.17, both medians 0. 10,000 shuffles: about 40% as extreme. p ≈ .40.", "x": 85}, {"who": "mateo", "mood": "think", "say": "So the program doesn't change visit counts, at least in one year.", "x": 240, "flip": true}]}, {"cap": "The bootstrap (Efron, 1979): how precise?", "w": 2, "board": "<ol><li>Draw n observations WITH replacement (about 63% distinct).</li><li>Compute the statistic.</li><li>Repeat B times (1,000 for SEs; 5,000–10,000 for CIs).</li></ol>\nSD of results = SE. 2.5th and 97.5th percentiles = 95% percentile interval.", "bg": "#ffffff"}, {"bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "excited", "say": "Bootstrap CI for the visit difference: [−0.21, 0.58]. Includes 0 comfortably.", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "Shuffling or resampling?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "smile", "say": "Shuffle labels to test H₀. Resample values to measure uncertainty.", "x": 160}]}, {"cap": "Good uses and better intervals.", "w": 2, "board": "<p>Medians, trimmed means, ratios, small-sample correlations, Cohen's d, and indirect effects in mediation. Resample within groups; resample whole schools for clustered data. <b>BCa</b> intervals fix skew and bias: boot.ci(type = \"bca\").</p>", "bg": "#ffffff"}, {"cap": "Limits.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "worried", "say": "With n = 10 the sample may miss the tails, so intervals run narrow. It fails for maximums and boundaries, needs special schemes for dependence, and never fixes a biased sample.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Resampling reuses your data to show how a statistic behaves!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'A permutation test mainly avoids assuming:',o:['Random sampling','Normally distributed data','Independent observations'],a:1,w:'It builds the null distribution from the data, so normality isn\'t needed. Independence and exchangeability still are.'},
 {q:'In 5,000 shuffles, 40 have a gap at least as extreme as observed. p ≈',o:['0.008','0.04','0.4'],a:0,w:'40 / 5,000 = 0.008.'},
 {q:'Bootstrapping resamples:',o:['Group labels, without replacement','Data values, with replacement','New participants from the population'],a:1,w:'The bootstrap treats your sample as a stand-in for the population and resamples it with replacement.'}],
derive:`<p><b>Why the permutation p-value is valid.</b> Under the sharp null hypothesis that the program has no effect on anyone, each student's outcome would have been the same whichever group they were in. The group labels are then <b>exchangeable</b>: every one of the \\(\\binom{16}{8} = 12{,}870\\) ways to assign 8 students to the program was equally likely to produce the observed data.</p>
<p>So the observed statistic is just one draw from the set of all relabeled statistics, and the exact p-value is the proportion of that set at least as extreme:</p>
<div class="math-box" data-say="The exact p-value counts how many of the 12,870 possible relabelings are at least as extreme, divided by 12,870.">$$p_{\\text{exact}} = \\frac{\\#\\{\\text{relabelings with } |d^{*}| \\ge |d_{\\text{obs}}|\\}}{12{,}870}$$</div>
<p>The validity comes from the randomization or exchangeability itself, not from any distributional assumption. That's why it works for skewed counts.</p>
<p><b>Monte Carlo version.</b> With \\(B\\) random shuffles, count \\(b\\) at least as extreme. The recommended estimate includes the observed labeling as one of the possibilities (Phipson &amp; Smyth, 2010):</p>
<div class="math-box" data-say="The Monte Carlo estimate adds one to the count and to the number of shuffles, so it is never exactly zero.">$$\\hat{p} = \\frac{b + 1}{B + 1}$$</div>
<p>This can never be exactly zero, which matches reality: the observed labeling itself is always one possible permutation.</p>
<p><b>Bootstrap logic.</b> The bootstrap uses the <b>plug-in principle</b>: the sample's empirical distribution stands in for the unknown population, so resampling from it mimics drawing new samples. It works well for smooth statistics with moderate n, and poorly with very small samples or for extremes like the maximum.</p>`,
defend:[
{q:`Why did you use a permutation test instead of a t-test?`,a:`The outcome was small, skewed counts in small groups, so the t-test's normality approximation was doubtful. A permutation test is valid under exchangeability of labels, with no distributional assumption, and it can use any statistic, including a difference in medians.`},
{q:`How many permutations did you run, and why?`,a:`Enough that Monte Carlo error is small relative to the decision: with 10,000 shuffles, a p-value near 0.05 has a standard error of about √(0.05 × 0.95 / 10,000) ≈ 0.002. With few enough possible relabelings, I'd enumerate all of them for an exact p-value.`}],
read:'Efron, B., &amp; Tibshirani, R. (1993). <i>An Introduction to the Bootstrap</i>. Chapman &amp; Hall. Good, P. (2005). <i>Permutation, Parametric and Bootstrap Tests of Hypotheses</i> (3rd ed.). Springer.',
next:['11.7 Power and sample size','11-7-power.html']
});
