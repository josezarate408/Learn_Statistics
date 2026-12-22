Lesson({
id:'5.2', level:5, topic:'Sample size superpowers', title:'Small samples and the t-distribution',
question:'When the SD itself comes from a small sample, how much wider should the interval be?',
intro:`<p>A confidence interval needs the standard deviation, and you only ever have the sample's \\(s\\). With a small sample, \\(s\\) can easily come out too small, and an interval built with the normal curve's 1.96 will be too narrow too often. The <b>t-distribution</b> fixes this by using a bigger multiplier when the sample is small. In this simulation you'll build thousands of "95%" intervals both ways and count how many actually capture the truth.</p>`,
predict:{q:'with samples of n = 5, you build intervals as x̄ ± 1.96 × s/√n. What share of these "95%" intervals capture the true mean?',options:['About 95%','About 88%','About 70%'],answer:1,
 go:'Set n = 5 and tap "Run 1,000 studies." Compare the two coverage numbers. Then raise n to 30 and 100.',
 reveal:'With n = 5, the 1.96 intervals capture the truth only about 88% of the time, because s is often too small. The t multiplier for 4 degrees of freedom (2.78) restores 95% coverage. As n grows, s gets more reliable, t* approaches 1.96, and the two methods agree.'},
lab(el,A){
 const st=A.state; st.n=st.n||5; let seed=st.seed||1, tot=0, hz=0, ht=0;
 const svg=A.svg(el,220,'Standard normal curve and t curve for the current degrees of freedom');
 const set=A.stats(el,[{id:'z',label:'Coverage using 1.96',color:'var(--bad)'},{id:'t',label:'Coverage using t*',color:'var(--g)'},{id:'tc',label:'t* for 95%'}]);
 const dt=(x,df)=>Math.exp(A.S.lgamma((df+1)/2)-A.S.lgamma(df/2))/Math.sqrt(df*Math.PI)*Math.pow(1+x*x/df,-(df+1)/2);
 const draw=w=>{const x=A.D.scale(-5,5,24,w-14),y=v=>190-400*v,df=st.n-1,tc=A.S.qt(0.975,df);
  let pz='',pt='';for(let i=0;i<=200;i++){const v=-5+10*i/200;pz+=(i?' L':'M')+x(v)+','+y(A.S.dnorm(v));pt+=(i?' L':'M')+x(v)+','+y(dt(v,df))}
  svg.innerHTML=A.D.axis(x,-5,5,1,192,w,'standardized distance from the truth')+`<path d="${pz}" fill="none" stroke="var(--bad)" stroke-width="2.5" stroke-dasharray="6 4"/><path d="${pt}" fill="none" stroke="var(--g)" stroke-width="3"/>`+A.D.vline(x(1.96),40,190,'var(--bad)','1.96',true,34)+A.D.vline(x(tc),60,190,'var(--g)','t*',false,54);};
 const re=A.resize(svg,draw);
 const run=()=>{const r=A.S.rng(seed*71+st.n),tc=A.S.qt(0.975,st.n-1);for(let i=0;i<1000;i++){const s=A.S.rnorms(r,st.n,50,10),m=A.S.mean(s),se=A.S.sd(s)/Math.sqrt(st.n);tot++;if(Math.abs(m-50)<=1.96*se)hz++;if(Math.abs(m-50)<=tc*se)ht++}
  set('z',`${(100*hz/tot).toFixed(1)}%`);set('t',`${(100*ht/tot).toFixed(1)}%`);set('tc',tc.toFixed(3));re();st.runs=(st.runs||0)+1;A.save();if(st.runs>=3)A.done();};
 A.slider(el,{id:'n',label:'Sample size n',min:3,max:100,value:st.n,on:v=>{st.n=v;tot=hz=ht=0;A.save();run()}});
 const b=A.div(el,'btns');A.button(b,'Run 1,000 studies',()=>{seed++;st.seed=seed;run()},'primary');run();
},
mathTitle:'The t statistic and its distribution',
math:`<p>If you knew the true SD, the standardized sample mean would follow the standard normal curve. You don't, so you plug in \\(s\\), and the result follows a <b>t-distribution</b> with \\(df = n - 1\\) degrees of freedom:</p>
<div class="math-box" data-say="t equals the sample mean minus the true mean, divided by s over the square root of n. It follows a t distribution with n minus 1 degrees of freedom.">$$t = \\frac{\\bar{x} - \\mu}{s/\\sqrt{n}} \\;\\sim\\; t_{n-1}$$</div>
<p>The t curve looks like the normal but with heavier tails, so its 95% cutoff \\(t^{*}\\) is larger. The confidence interval for a mean becomes</p>
<div class="math-box" data-say="The confidence interval is x-bar plus or minus t-star with n minus 1 degrees of freedom, times s over root n.">$$\\bar{x} \\pm t^{*}_{n-1}\\,\\frac{s}{\\sqrt{n}}$$</div>
<table><tr><th>n</th><th>df</th><th>\\(t^{*}\\) for 95% (<code>qt(0.975, df)</code>)</th><th>Coverage if you used 1.96</th></tr>
<tr><td>5</td><td>4</td><td>2.776</td><td>87.8%</td></tr><tr><td>10</td><td>9</td><td>2.262</td><td>91.8%</td></tr><tr><td>20</td><td>19</td><td>2.093</td><td>93.5%</td></tr><tr><td>30</td><td>29</td><td>2.045</td><td>94.0%</td></tr><tr><td>100</td><td>99</td><td>1.984</td><td>94.7%</td></tr></table>
<p>There's no magic sample size where t "turns into" z; \\(t^{*}\\) just keeps shrinking toward 1.96. Since you always estimate the SD from the sample, using t is always correct, so on this site you'll use t for every interval and test about means.</p>`,
derive:`<p><b>Why the tails are heavier.</b> Write the t statistic as a ratio:</p>
<div class="math-box" data-say="t equals Z, a standard normal, divided by the square root of s squared over sigma squared.">$$t = \\frac{\\bar{x}-\\mu}{\\sigma/\\sqrt{n}} \\Big/ \\frac{s}{\\sigma} = \\frac{Z}{\\sqrt{s^2/\\sigma^2}}$$</div>
<p>The numerator \\(Z\\) is standard normal. For normal data, \\((n-1)s^2/\\sigma^2\\) follows a chi-square distribution with \\(n-1\\) degrees of freedom, and it's independent of \\(\\bar{x}\\). So</p>
<div class="math-box" data-say="t is a standard normal divided by the square root of a chi-square variable over its degrees of freedom; that ratio is the definition of the t distribution.">$$t = \\frac{Z}{\\sqrt{V/(n-1)}},\\qquad V \\sim \\chi^2_{n-1}$$</div>
<p>which is the definition of a t-distribution with \\(n-1\\) df. The denominator is random: when \\(s\\) happens to come out small, \\(t\\) gets large. Those occasional big values fatten the tails. As \\(n\\) grows, \\(V/(n-1) \\to 1\\), the denominator settles at 1, and \\(t\\) becomes \\(Z\\).</p>`,
r:{code:String.raw`
# t critical values shrink toward 1.96 as df grows
round(qt(0.975, df = c(4, 9, 19, 29, 99, 999)), 3)

# A small sample: five students' stigma scores
x <- c(1.25, 2.25, 2.00, 2.25, 1.50)
n <- length(x); m <- mean(x); s <- sd(x)
tc <- qt(0.975, df = n - 1)
round(c(mean = m, sd = s, t_star = tc), 3)
round(m + c(-1, 1) * tc * s / sqrt(n), 2)      # t interval
round(m + c(-1, 1) * 1.96 * s / sqrt(n), 2)    # too-narrow z interval
round(t.test(x)$conf.int, 2)                   # R's t interval

# Coverage check by simulation (truth known only because we simulate)
set.seed(7)
cover <- replicate(10000, {
  s5 <- rnorm(5, 50, 10); se <- sd(s5) / sqrt(5)
  c(z = abs(mean(s5) - 50) <= 1.96 * se, t = abs(mean(s5) - 50) <= qt(0.975, 4) * se)
})
rowMeans(cover)
`, expected:""},
task:'Repeat the coverage check with samples of 30 instead of 5 (remember to change <code>qt(0.975, 4)</code> to <code>qt(0.975, 29)</code>). How big is the gap now?',
terms:[['t-distribution','A bell-shaped distribution with heavier tails than the normal, used when the SD is estimated from the sample.'],['Degrees of freedom (df)','For one mean, n − 1: the number of independent pieces of information left for estimating spread.'],['Critical value t*','The t value that leaves the chosen tail area, such as 2.5% in each tail for 95%.'],['Coverage','The share of intervals, over repeated samples, that contain the true value.'],['Standard error','s/√n: how much the sample mean varies from sample to sample.']],
r2:{title:'Small samples inside the CRMHL study: one school at a time', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>The whole CRMHL sample is large, but each school is small (about 28 students with a post-test). You'll build t intervals for one school, compare them with too-narrow z intervals, then see how a sample of just 5 students from that school would look.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")
d <- survey |> filter(!is.na(stigma_post))

# 1. One school: S03
x <- d$stigma_post[d$school_id == "S03"]
n <- length(x); m <- mean(x); s <- sd(x)
round(c(n = n, mean = m, sd = s, t_star = qt(0.975, n - 1)), 3)
round(c(t_low = m - qt(0.975, n - 1) * s / sqrt(n), t_high = m + qt(0.975, n - 1) * s / sqrt(n)), 3)
round(t.test(x)$conf.int, 3)

# 2. What if we had only 5 students from S03?
set.seed(1)
x5 <- sample(x, 5)
round(t.test(x5)$conf.int, 3)

# 3. t intervals for every school, by condition
sch <- d |> group_by(school_id, condition) |>
  summarise(n = n(), M = mean(stigma_post), s = sd(stigma_post), .groups = "drop") |>
  mutate(tc = qt(0.975, n - 1), lo = M - tc * s / sqrt(n), hi = M + tc * s / sqrt(n))
sch |> select(school_id, n, M, tc, lo, hi) |> head(4) |> mutate(across(M:hi, ~ round(.x, 2)))

ggplot(sch, aes(M, reorder(school_id, M), colour = condition)) +
  geom_pointrange(aes(xmin = lo, xmax = hi)) +
  labs(x = "Post-program stigma: mean and 95% t interval", y = NULL, colour = NULL,
       title = "Each school is a small sample, so each interval is wide") +
  theme_minimal()
`, expected2:"", plots:[],
task:'Take 5-student samples from S03 several times (change the seed). How much do the intervals move around? Does each one still look plausible next to the full-school interval?'},
practice(R,S){
 const t=R.int(0,2);
 if(t===0){const n=R.pick([4,6,8,10,12,15,20,25]),m=+(R.int(150,400)/100).toFixed(2),s=+(R.int(30,110)/100).toFixed(2),tc=S.qt(0.975,n-1),w=R.int(0,1),v=w?m+tc*s/Math.sqrt(n):m-tc*s/Math.sqrt(n);return{q:`<p>A sample of n = ${n} has x̄ = ${m} and s = ${s}. Using \\(t^{*}_{${n-1}} = ${tc.toFixed(3)}\\), what is the ${w?'upper':'lower'} limit of the 95% CI? Two decimals.</p>`,a:+v.toFixed(2),tol:0.011,hint:'two decimals',sol:`<b>${v.toFixed(2)}.</b> SE = ${s}/√${n} = ${(s/Math.sqrt(n)).toFixed(4)}; margin = ${tc.toFixed(3)} × ${(s/Math.sqrt(n)).toFixed(4)} = ${(tc*s/Math.sqrt(n)).toFixed(3)}.`}}
 if(t===1){const n=R.int(3,60);return{q:`<p>How many degrees of freedom does a one-sample t interval have with n = ${n}?</p>`,a:n-1,hint:'a whole number',sol:`<b>${n-1}.</b> df = n − 1.`}}
 const n=R.pick([5,8,10,15,30]),tc=S.qt(0.975,n-1),r=tc/1.96;return{q:`<p>With n = ${n}, the 95% t interval uses \\(t^{*} = ${tc.toFixed(3)}\\). How many times wider is it than an interval using 1.96? Two decimals.</p>`,a:+r.toFixed(2),tol:0.011,hint:'two decimals',sol:`<b>${r.toFixed(2)}.</b> ${tc.toFixed(3)}/1.96. Both use the same s/√n, so the ratio of multipliers is the ratio of widths.`};
},
chapterTitle:'Smaller samples need the t-distribution',
chapter:`<p>In Chapter 5.1 you built confidence intervals as \\(\\bar{x} \\pm t^{*} \\times s/\\sqrt{n}\\). This chapter explains where \\(t^{*}\\) comes from and why it matters most when samples are small.</p>

<h3>The problem: s is an estimate too</h3>
<p>The central limit theorem says sample means vary around the truth with a standard error of \\(\\sigma/\\sqrt{n}\\), where \\(\\sigma\\) is the population's SD. But you never know \\(\\sigma\\). You substitute the sample's \\(s\\), and with a small sample, \\(s\\) can be well off, sometimes much too small. When \\(s\\) is too small, the interval is too narrow and more likely to miss.</p>
<p>The simulation showed the damage. With samples of 5, intervals built with the normal multiplier 1.96 captured the truth only about 88% of the time, not 95%.</p>

<h3>The fix: a curve with heavier tails</h3>
<p>In 1908 William Sealy Gosset, a chemist at the Guinness brewery in Dublin who worked with tiny samples of barley, worked out the exact distribution of the standardized mean when \\(s\\) replaces \\(\\sigma\\). Guinness didn't allow employees to publish under their own names, so he signed his paper "Student," and the distribution is still called <b>Student's t</b>.</p>
<p>The t-distribution looks like the normal curve with heavier tails. How heavy depends on the <b>degrees of freedom</b>, \\(n - 1\\) for a single mean. With few df, the tails are fat and the 95% multiplier is large (2.78 for n = 5). With more df, the curve slims toward the normal and the multiplier shrinks toward 1.96 (2.09 for n = 20, 1.98 for n = 100).</p>
<div class="example"><b>Worked example</b>Five students from school S03 have post-program stigma scores of 1.25, 2.25, 2.00, 2.25 and 1.50: \\(\\bar{x} = 1.85\\), \\(s = 0.45\\). The standard error is \\(0.45/\\sqrt{5} = 0.20\\). The t interval is \\(1.85 \\pm 2.776 \\times 0.20\\) = [1.29, 2.41]. Using 1.96 would give [1.45, 2.25], about 30% narrower and overconfident. All 27 students in S03 give [1.90, 2.36], and the honest 5-student interval contains that whole range.</div>

<h3>"Use z when n ≥ 30"? Not here</h3>
<p>Many textbooks, including the one these modules follow, switch from t to the normal multiplier once a sample reaches about 30 or 31. With large samples the two give nearly the same answer, so the rule is harmless there. But it's a shortcut, not a principle: at n = 30, using 1.96 still gives about 94% coverage instead of 95%. Since your SD always comes from your sample, <b>t is always the right choice for means</b>, and R's <code>t.test()</code> uses it automatically.</p>

<h3>Assumptions</h3>
<p>The t interval assumes the observations are independent and, for small samples, that the variable is roughly normal. For larger samples, the central limit theorem makes the mean's distribution close to normal even when individual values are skewed, so the t interval works well. For small, strongly skewed samples, consider a bootstrap interval (Chapter 11.6) or a transformation (Chapter 4.4).</p>
<div class="summary"><b>Key points</b><ul><li>Using s instead of the unknown σ adds uncertainty, most of all in small samples.</li><li>The t-distribution has heavier tails; its multiplier t* depends on df = n − 1.</li><li>t* shrinks toward 1.96 as n grows, but t is always the correct choice when s comes from the sample.</li><li>With tiny samples, check for strong skew or outliers before trusting a t interval.</li></ul></div>`,
//@@story
story:{title:'Episode 17: Just five students', panels:[
 {bg:'hall', chars:[{who:'mateo', x:85, mood:'excited', pose:'clipboard', say:'I surveyed five students at my lunch table. Average stigma: 1.85!'},{who:'linh', x:240, mood:'think', flip:true}]},
 {bg:'class', board:'s from 5 students?', chars:[{who:'linh', x:85, mood:'think', pose:'chin', say:'With five people, even your SD is a guess.'},{who:'mateo', x:240, mood:'worried', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'A brewer named Gosset solved this in 1908. The t-distribution: wider for small samples.'},{who:'amara', x:240, mood:'surprised', flip:true, say:'Statistics from beer?!'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Your SD always comes from your sample, so use t for means. Always.'}]}
]},
pictures:[
 {at:'The fix: a curve with heavier tails</h3>', svg:'<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A normal curve and a t curve with heavier tails."><rect width="320" height="170" fill="#f3f7ff"/><path d="M20,150 C95,150 110,22 160,22 C210,22 225,150 300,150" fill="none" stroke="#b3261e" stroke-width="3" stroke-dasharray="6 4"/><path d="M20,146 C80,140 115,40 160,40 C205,40 240,140 300,146" fill="none" stroke="#1d7a4c" stroke-width="3.5"/><line x1="15" y1="150" x2="305" y2="150" stroke="#333" stroke-width="2"/><text x="250" y="60" font-size="11" fill="#b3261e">normal</text><text x="250" y="76" font-size="11" fill="#1d7a4c">t, df = 4</text><text x="40" y="132" font-size="10" fill="#1d7a4c">fatter tail</text><text x="250" y="132" font-size="10" fill="#1d7a4c">fatter tail</text></svg>', caption:'The t curve keeps more area in its tails, so its 95% cutoff sits farther out.'},
 {at:'"Use z when n ≥ 30"? Not here</h3>', tip:'There\'s no magic sample size. t* just keeps creeping toward 1.96 as n grows.'}
],
challenges:[
 {title:'How big is t*?', who:'linh', mood:'excited', ask:'Compare t* for 5, 30 and 100 students with 1.96.',
  task:'<p><code>qt(0.975, df)</code> gives the 95% two-sided multiplier. df = n − 1.</p>',
  starter:String.raw`
n <- c(5, 30, 100)
t_star <- qt(0.975, df = n - ___)
round(rbind(n = n, t_star = t_star, z = 1.96), 3)
`, solution:String.raw`
n <- c(5, 30, 100)
t_star <- qt(0.975, df = n - 1)
round(rbind(n = n, t_star = t_star, z = 1.96), 3)
`, check:String.raw`
if (!exists("t_star") || length(t_star) != 3 || any(abs(t_star - qt(0.975, c(4, 29, 99))) > 1e-9)) "df is n - 1." else TRUE
`, hint:'Subtract 1.', win:'2.78, 2.05, 1.98: shrinking toward 1.96 but never quite there.'},
 {title:'Mateo\'s five students', who:'mateo', mood:'worried', ask:'What\'s the honest interval for my lunch table?',
  task:'<p>Build the t interval and the (too narrow) z interval for the five scores.</p>',
  starter:String.raw`
x <- c(1.25, 2.25, 2.00, 2.25, 1.50)
se <- sd(x) / sqrt(5)
ci_t <- mean(x) + c(-1, 1) * qt(0.975, ___) * se
ci_z <- mean(x) + c(-1, 1) * 1.96 * se
round(rbind(t_interval = ci_t, z_interval = ci_z), 2)
`, solution:String.raw`
x <- c(1.25, 2.25, 2.00, 2.25, 1.50)
se <- sd(x) / sqrt(5)
ci_t <- mean(x) + c(-1, 1) * qt(0.975, 4) * se
ci_z <- mean(x) + c(-1, 1) * 1.96 * se
round(rbind(t_interval = ci_t, z_interval = ci_z), 2)
`, check:String.raw`
if (!exists("ci_t") || abs(ci_t[1] - (1.85 - qt(0.975, 4) * sd(c(1.25, 2.25, 2.00, 2.25, 1.50)) / sqrt(5))) > 1e-9) "Five students means 4 degrees of freedom." else TRUE
`, hint:'n = 5, so df = 4.', win:'[1.29, 2.41] with t, versus an overconfident [1.45, 2.25] with z.'},
 {title:'Does 1.96 really fail with n = 5?', who:'amara', mood:'think', ask:'Prove it with 10,000 fake studies.',
  task:'<p>Draw samples of 5 from a known normal (mean 50), and count how often each interval captures 50.</p>',
  starter:String.raw`
set.seed(7)
covers <- replicate(10000, {
  s <- rnorm(5, 50, 10); se <- sd(s) / sqrt(5)
  c(z = abs(mean(s) - 50) <= 1.96 * se,
    t = abs(mean(s) - 50) <= qt(0.975, ___) * se)
})
coverage <- rowMeans(covers)
round(coverage, 3)
`, solution:String.raw`
set.seed(7)
covers <- replicate(10000, {
  s <- rnorm(5, 50, 10); se <- sd(s) / sqrt(5)
  c(z = abs(mean(s) - 50) <= 1.96 * se,
    t = abs(mean(s) - 50) <= qt(0.975, 4) * se)
})
coverage <- rowMeans(covers)
round(coverage, 3)
`, check:String.raw`
if (!exists("coverage") || length(coverage) != 2 || abs(coverage[["t"]] - 0.95) > 0.01) "Use df = 4 for the t interval." else TRUE
`, hint:'Again: n − 1 = 4.', win:'z covers only about 88%; t delivers its promised 95%.'}
],
//@@end
//@@comic
comic:[{"cap": "Mateo has only five stigma scores from school S03.", "bg": "hall", "w": 2, "chars": [{"who": "mateo", "mood": "worried", "pose": "clipboard", "say": "1.25, 2.25, 2.00, 2.25, 1.50. Is five enough for an interval?", "x": 85}, {"who": "linh", "mood": "think", "say": "Yes, but with five, our SD estimate could be way off.", "x": 240, "flip": true}]}, {"cap": "The problem: s is an estimate too.", "w": 2, "board": "<p>If we knew σ, the standardized mean would be normal. We plug in s instead, and with small samples s can come out too small, making intervals too narrow.</p>", "bg": "#ffffff"}, {"bg": "class", "w": 2, "sfx": "88%?!", "chars": [{"who": "amara", "mood": "surprised", "say": "With n = 5, intervals using 1.96 caught the truth only about 88% of the time, not 95%!", "x": 160}]}, {"pic": 0, "w": 2}, {"cap": "Dublin, 1908.", "bg": "class", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "William Gosset, a chemist at the Guinness brewery, studied tiny barley samples. Guinness wouldn't let him use his name, so he signed his paper \"Student.\"", "x": 160}]}, {"cap": "Student's t.", "w": 2, "board": "<div class=\"math-box\">$$t = \\frac{\\bar{x} - \\mu}{s/\\sqrt{n}} \\;\\sim\\; t_{n-1}$$</div>\nA normal-looking curve with heavier tails. Degrees of freedom: df = n − 1.", "bg": "#ffffff"}, {"cap": "Why the tails are heavier.", "w": 2, "board": "<div class=\"math-box\">$$t = \\frac{Z}{\\sqrt{V/(n-1)}}, \\qquad V = \\frac{(n-1)s^2}{\\sigma^2} \\sim \\chi^2_{n-1}$$</div>\nThe denominator is random. When s comes out small, t gets big. As n grows, V/(n − 1) → 1 and t becomes Z.", "bg": "#ffffff"}, {"cap": "The 95% multiplier shrinks toward 1.96 (qt(0.975, df)).", "w": 2, "board": "<table class=\"mtable\"><tr><th>n</th><th>t*</th><th>coverage with 1.96</th></tr><tr><td>5</td><td>2.776</td><td>87.8%</td></tr><tr><td>10</td><td>2.262</td><td>91.8%</td></tr><tr><td>20</td><td>2.093</td><td>93.5%</td></tr><tr><td>30</td><td>2.045</td><td>94.0%</td></tr><tr><td>100</td><td>1.984</td><td>94.7%</td></tr></table>", "bg": "#ffffff"}, {"cap": "Mateo's five scores.", "bg": "class", "boardText": "x̄ = 1.85, s = 0.45, n = 5", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "SE = 0.45/√5 = 0.20. Interval: 1.85 ± 2.776 × 0.20 = [1.29, 2.41].", "x": 85}, {"who": "amara", "mood": "think", "say": "With 1.96: [1.45, 2.25], 30% narrower and overconfident.", "x": 240, "flip": true}]}, {"bg": "class", "w": 2, "chars": [{"who": "mateo", "mood": "excited", "say": "All 27 students in S03 give [1.90, 2.36], and my honest interval contains it!", "x": 160}]}, {"bg": "class", "w": 1, "boardText": "n ≥ 30 → z?", "chars": [{"who": "mateo", "mood": "think", "say": "My old book says switch to z at 30.", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "smile", "say": "At n = 30, 1.96 gives only 94%. Since s comes from the sample, t is always right.", "x": 160}]}, {"pic": 1, "w": 2}, {"cap": "Assumptions.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "Independent observations and, for small samples, roughly normal data. Small and skewed? Try a bootstrap or a transformation.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "R's t.test() uses t automatically. No magic sample size!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Compared with the normal curve, the t-distribution has:',o:['Thinner tails','Heavier tails','A different center'],a:1,w:'Extra uncertainty from estimating the SD fattens the tails.'},
 {q:'As the sample size grows, t* for 95%:',o:['Grows','Shrinks toward 1.96','Stays at 2'],a:1,w:'With more df, t approaches the normal.'},
 {q:'Why does this site use t even for large samples?',o:['It is always more accurate when the SD comes from the sample','z is never valid','R cannot compute z'],a:0,w:'With large n the difference is tiny, but t is the exact choice when s is estimated.'}],
defend:[
{q:'Your school-level interval is wide. Why not use 1.96 to tighten it?',a:'Because the SD is estimated from about 28 students. Using 1.96 ignores that extra uncertainty and would give intervals that miss the truth more than 5% of the time. The t multiplier is what makes the stated 95% honest.'},
{q:'What are degrees of freedom here?',a:'For one mean, n − 1. Estimating the mean uses up one piece of information, so n − 1 deviations remain free to estimate spread. Fewer df means a less reliable s and a heavier-tailed t-distribution.'}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 5: "Smaller samples with t-distribution."',
next:['5.3 Confidence intervals for proportions','5-3-ci-proportions.html']
});
