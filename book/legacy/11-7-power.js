Lesson({
id:'11.7', level:11, topic:'Power and sample size', title:'Power and sample size',
question:'How many participants do I need?',
intro:`<p>You're planning a study of a school-based program. Past work suggests a small effect, around d = 0.2. Before recruiting, you want to know: with a given number of students, how likely am I to detect the effect if it's real?</p>`,
predict:{q:'to detect d = 0.2 with 80% power (two groups, α = 0.05), roughly how many students do you need per group?', options:['About 50','About 100','About 400'], answer:2,
 go:'Set d to 0.2, then raise n per group until power reaches 80%.',
 reveal:'You need about 394 students per group. Small effects require large samples, because the standard error shrinks only with the square root of n. Many underpowered studies miss real effects, and the ones that do reach significance tend to overestimate them.'},
lab(el,A){
 const st=A.state; st.d=st.d??0.5; st.n=st.n||30; st.al=st.al||0.05;
 const svg=A.svg(el,220,'Null and alternative sampling distributions');
 const set=A.stats(el,[{id:'pw',label:'Power (approx.)',color:'var(--g)'},{id:'b',label:'Type II error rate β',color:'var(--bad)'}]);
 const pw=()=>{const zc=A.S.qnorm(1-st.al/2),dl=st.d*Math.sqrt(st.n/2);return 1-A.S.pnorm(zc-dl)+A.S.pnorm(-zc-dl)};
 const draw=w=>{const dl=st.d*Math.sqrt(st.n/2),zc=A.S.qnorm(1-st.al/2),hi=Math.max(6,dl+4),x=A.D.scale(-4,hi,24,w-16),y=v=>190-v*350;
  let h=A.D.axis(x,-4,Math.floor(hi),1,190,w,'test statistic (z)');
  let p0='',p1='',sh='';for(let i=0;i<=200;i++){const v=-4+i*(hi+4)/200;p0+=`${i?'L':'M'}${x(v)},${y(A.S.dnorm(v))}`;p1+=`${i?'L':'M'}${x(v)},${y(A.S.dnorm(v,dl))}`;if(v>=zc)sh+=`L${x(v)},${y(A.S.dnorm(v,dl))}`}
  h+=`<path d="M${x(zc)},190${sh}L${x(hi)},190Z" fill="color-mix(in srgb,var(--g) 30%,transparent)"/>`;
  h+=`<path d="${p0}" fill="none" stroke="var(--mute)" stroke-width="2.5"/><path d="${p1}" fill="none" stroke="var(--g)" stroke-width="2.5"/>`+A.D.vline(x(zc),20,190,'var(--a)','',true)+`<text x="${x(zc)+5}" y="16" font-size="12" font-weight="600" fill="var(--a)">critical value</text>`;
  const near=dl<3;h+=`<text x="${x(0)-(near?6:0)}" y="${y(0.4)-6}" text-anchor="${near?'end':'middle'}" font-size="12" fill="var(--mute)">if H₀ true</text><text x="${x(dl)+(near?6:0)}" y="${y(0.4)-6}" text-anchor="${near?'start':'middle'}" font-size="12" fill="var(--g)">if effect real</text>`;
  svg.innerHTML=h;const p=pw();set('pw',(100*p).toFixed(0)+'%');set('b',(100*(1-p)).toFixed(0)+'%');
  if(p>=0.8&&st.d<=0.3)A.done();};
 const re=A.resize(svg,draw);
 A.slider(el,{id:'d',label:'Effect size d',min:0.1,max:1.2,step:0.05,value:st.d,fmt:v=>v.toFixed(2),on:v=>{st.d=v;A.save();re()}});
 A.slider(el,{id:'n',label:'n per group',min:5,max:600,step:5,value:st.n,on:v=>{st.n=v;A.save();re()}});
 A.slider(el,{id:'al',label:'α',min:0.01,max:0.10,step:0.01,value:st.al,fmt:v=>v.toFixed(2),on:v=>{st.al=v;A.save();re()}});
 el.insertAdjacentHTML('beforeend','<p class="small mute">This uses a normal approximation. R\'s power.t.test() uses the exact t distribution and gives slightly larger sample sizes.</p>');
},
mathTitle:'What determines power',
math:`<p><b>Power</b> is the probability of rejecting \\(H_0\\) when a real effect of a given size exists: \\(1 - \\beta\\). Four quantities are linked, so fixing any three determines the fourth:</p>
<ul class="steps"><li>Effect size (\\(d\\))</li><li>Sample size (\\(n\\))</li><li>Significance level (\\(\\alpha\\))</li><li>Power (\\(1-\\beta\\))</li></ul>
<p>For two groups of \\(n\\), the test statistic is centered at about \\(d\\sqrt{n/2}\\) when the effect is real. Power is the share of that distribution beyond the critical value:</p>
<div class="math-box" data-say="Power is approximately the standard normal probability below d times the square root of n over 2, minus the critical z value.">$$1 - \\beta \\approx \\Phi\\!\\left(d\\sqrt{n/2} - z_{1-\\alpha/2}\\right)$$</div>
<p>Solving for \\(n\\) gives a planning formula:</p>
<div class="math-box" data-say="Required n per group is about 2 times the squared sum of the two z values, divided by d-squared. For d = 0.2 that is about 392.">$$n \\approx \\frac{2\\,(z_{1-\\alpha/2} + z_{1-\\beta})^2}{d^2} = \\frac{2\\,(1.96 + 0.84)^2}{0.2^2} \\approx 392$$</div>
<p>Because \\(n\\) depends on \\(1/d^2\\), halving the effect size quadruples the sample you need.</p>
<h3>Practice</h3>
<ul class="steps"><li>Run power analyses <b>before</b> collecting data (a priori). "Post-hoc power" computed from your own observed effect adds nothing beyond the p-value.</li>
<li>Base \\(d\\) on prior studies or the smallest effect that would matter in practice, and be skeptical of large effects from small pilot studies.</li>
<li>The formula above uses z values as a convenient approximation. Because your analysis will use a t-test with an SD estimated from the sample, exact planning uses the t distribution, which is what <code>power.t.test()</code> does; it gives a slightly larger n.</li>
<li>For complex designs (clustered students, multilevel models), simulate: generate fake data under your assumptions many times and count how often your analysis detects the effect.</li></ul>`,
r:{code:String.raw`
# Exact sample size for d = 0.2, 80% power, alpha = 0.05
power.t.test(delta = 0.2, sd = 1, power = 0.80, sig.level = 0.05)

# Power for a fixed sample of 50 per group
power.t.test(n = 50, delta = 0.2, sd = 1)$power

# Power by simulation (the method that works for any design)
set.seed(44)
detected <- replicate(2000, t.test(rnorm(394, 0.2, 1), rnorm(394, 0, 1))$p.value < 0.05)
mean(detected)
`, expected:""},
task:'Find the n per group needed for d = 0.5 with 90% power. Then try d = 0.8.',
symbols:[
[/\\beta/,'\\beta','beta: the Type II error rate (missing a real effect); 1 − β is power'],
[/(?<![A-Za-z\\])d(?![A-Za-z])/,'d','d: Cohen\'s d, the true difference in SD units'],
[/\\delta/,'\\delta','delta: the true difference between the population means'],
[/z_\{1-/,'z_{1-\\alpha/2},\\ z_{1-\\beta}','critical z values: 1.96 for α = .05 (two-sided) and 0.84 for 80% power'],
],
terms:[['Power','The probability of detecting an effect that really exists.'],['Effect size','The magnitude of the effect you expect, often as Cohen\'s d.'],['A priori power analysis','Choosing a sample size before collecting data.'],['Minimum detectable effect','The smallest effect your design can reliably detect.'],['Underpowered','A study too small to reliably detect plausible effects.']],
r2:{title:'Planning the next CRMHL trial: power for students and for schools', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>Suppose you're planning a new CRMHL trial. You'll compute power and sample size with <code>power.t.test()</code>, draw a power curve, estimate the intraclass correlation from the case-study data, and then simulate a school-randomized trial to see how much clustering reduces power compared with randomizing students.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
set.seed(408)
survey <- read.csv("school_survey.csv")

# 1. Classic calculations (students randomized individually)
power.t.test(delta = 0.3, sd = 1, power = 0.80)$n |> ceiling()   # n per group for d = 0.3
power.t.test(delta = 0.6, sd = 1, power = 0.80)$n |> ceiling()   # d = 0.6
power.t.test(n = 50, delta = 0.3, sd = 1)$power |> round(3)        # power with 50 per group

# 2. A power curve
curve_df <- expand.grid(n = seq(10, 400, by = 10), d = c(0.2, 0.3, 0.5)) |>
  rowwise() |>
  mutate(power = power.t.test(n = n, delta = d, sd = 1)$power) |>
  ungroup()
ggplot(curve_df, aes(x = n, y = power, colour = factor(d))) +
  geom_line(linewidth = 1) +
  geom_hline(yintercept = 0.8, linetype = "dashed") +
  labs(x = "Students per group", y = "Power", colour = "Effect size d",
       title = "Power rises with n, and much faster for larger effects") +
  theme_minimal()

# 3. How alike are students in the same school? The ICC of baseline stigma
a <- anova(lm(stigma_pre ~ school_id, data = survey))
m <- nrow(survey) / n_distinct(survey$school_id)                 # students per school
icc <- (a[["Mean Sq"]][1] - a[["Mean Sq"]][2]) / (a[["Mean Sq"]][1] + (m - 1) * a[["Mean Sq"]][2])
icc <- max(icc, 0)
round(c(students_per_school = m, ICC = icc, design_effect_if_ICC_.05 = 1 + (m - 1) * 0.05), 3)

# 4. Simulate a school-randomized trial and analyze school means
sim_cluster <- function(schools = 20, m = 30, d = 0.3, icc = 0.05) {
  school_effect <- rnorm(schools, 0, sqrt(icc))
  arm <- rep(0:1, each = schools / 2)
  school_means <- sapply(1:schools, function(j)
    mean(school_effect[j] + d * arm[j] + rnorm(m, 0, sqrt(1 - icc))))
  t.test(school_means ~ arm)$p.value < 0.05
}
sim_individual <- function(n = 300, d = 0.3) t.test(rnorm(n, d), rnorm(n, 0))$p.value < 0.05

round(c(individual_600 = mean(replicate(1000, sim_individual())),
        schools_20_icc05 = mean(replicate(1000, sim_cluster())),
        schools_40_icc05 = mean(replicate(1000, sim_cluster(schools = 40, m = 15))),
        schools_20_icc15 = mean(replicate(1000, sim_cluster(icc = 0.15)))), 3)
`, expected2:"", plots:[],
task:'With 600 students in total, compare 10 schools of 60, 20 schools of 30 and 60 schools of 10 (ICC = .05, d = 0.3). Which design has the most power, and why?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const m=R.pick([10,20,25,30,40,50]),icc=R.pick([0.02,0.05,0.1,0.15,0.2]),de=1+(m-1)*icc;return{q:`<p>Schools have ${m} students each and the ICC is ${icc}. What is the design effect? Give two decimals.</p>`,a:+de.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${de.toFixed(2)}.</b> DEFF = 1 + (m − 1) × ICC = 1 + ${m-1} × ${icc} = ${de.toFixed(2)}. A clustered sample needs about ${de.toFixed(2)} times as many students as an individually randomized one for the same precision.`}}
 if(t===1){const N=R.pick([400,600,800,1000,1200]),m=R.pick([20,25,40]),icc=R.pick([0.05,0.1]),de=1+(m-1)*icc;return{q:`<p>A trial has ${N} students in schools of ${m}, with ICC = ${icc}. What is the <b>effective sample size</b>? Give a whole number.</p>`,a:Math.round(N/de),hint:'whole number',tol:1.01,sol:`<b>${Math.round(N/de)}.</b> DEFF = 1 + ${m-1} × ${icc} = ${de.toFixed(2)}, so N<sub>eff</sub> = ${N}/${de.toFixed(2)} ≈ ${Math.round(N/de)}.`}}
 if(t===2){const d=R.pick([0.2,0.25,0.3,0.4,0.5,0.6,0.8]),n=Math.ceil(2*Math.pow((1.96+0.8416)/d,2));return{q:`<p>Using the normal approximation \\(n \\approx 2(z_{1-\\alpha/2} + z_{1-\\beta})^2/d^2\\) with α = .05 (1.96) and 80% power (0.8416), about how many students per group are needed to detect d = ${d}? Round up.</p>`,a:n,hint:'whole number; within 2',tol:2.01,sol:`<b>${n}.</b> 2 × (1.96 + 0.8416)² / ${d}² = 2 × ${(Math.pow(2.8016,2)).toFixed(3)} / ${(d*d).toFixed(4)} = ${(2*Math.pow(2.8016,2)/(d*d)).toFixed(1)}, rounded up to ${n}. The exact t-based answer (<code>power.t.test</code>) is one or two higher.`}}
 const f=R.pick([0.5,2]);return{q:`<p>A study needs n = 200 per group to detect d = 0.4. Roughly how many per group would it need to detect an effect ${f===0.5?'half as large (d = 0.2)':'twice as large (d = 0.8)'}?</p>`,a:f===0.5?800:50,hint:'whole number',tol:f===0.5?20:3,sol:`<b>About ${f===0.5?800:50}.</b> Required n is proportional to \\(1/d^2\\). ${f===0.5?'Halving d multiplies n by 4: 200 × 4 = 800.':'Doubling d divides n by 4: 200 / 4 = 50.'}`};
},
chapterTitle:'Statistical power and planning a study',
chapter:`<p>Before collecting data, every researcher faces the question: how many participants do I need? Too few, and a real effect will probably be missed, wasting time, money and participants' goodwill. Far too many, and resources are spent that could have gone elsewhere. <b>Power analysis</b> answers the question by connecting sample size to the effect you hope to detect. Funders and ethics boards require it, and it's one of the most practical skills a researcher can have.</p>

<h3>What power is</h3>
<p><b>Statistical power</b> is the probability that a study detects an effect of a given size when that effect truly exists: the probability of rejecting H₀ when it's false, 1 − β (Chapter 6.5). A study with 80% power for d = 0.3 will produce a significant result in 80% of replications if the true effect is 0.3, and will miss it in 20%. Power is a property of a design and an assumed effect, not of a result: once a study is done, its "observed power" adds nothing to the p-value.</p>

<h3>The four linked quantities</h3>
<p>For a given test, four quantities are linked so that fixing any three determines the fourth:</p>
<ul class="steps">
<li><b>Effect size</b> (such as d): larger effects are easier to detect.</li>
<li><b>Sample size</b> n: more data, more power.</li>
<li><b>Significance level</b> α: a stricter α (.01) lowers power.</li>
<li><b>Power</b> 1 − β: conventionally at least .80, increasingly .90.</li>
</ul>
<p>A useful approximation for comparing two means shows how they fit together:</p>
<p>\\(n \\text{ per group} \\approx \\dfrac{2\\,(z_{1-\\alpha/2} + z_{1-\\beta})^2}{d^2}\\)</p>
<p>With α = .05 (z = 1.96) and 80% power (z = 0.84), the numerator is about 15.7. For d = 0.5 that gives about 63 per group; for d = 0.3, 175; for d = 0.2, 393 (392.4, rounded up). Because n depends on \\(1/d^2\\), halving the effect size quadruples the required sample. This is the most important fact in study planning: small effects are expensive.</p>
<div class="example"><b>Worked example</b>A team expects the CRMHL program to lower stigma by d = 0.3. <code>power.t.test(delta = 0.3, sd = 1, power = 0.80)</code> gives 176 students per group if students were randomized individually. With only 50 per group, power would be about 32%: the study would more likely miss a real effect than find it.</div>

<h3>Choosing the effect size</h3>
<p>The hardest and most important input is the effect size, and it's often chosen badly. Options, from best to worst:</p>
<ul class="steps">
<li><b>The smallest effect of interest:</b> the smallest effect that would matter practically, such as the effect that would justify the program's cost. Powering for it ensures you won't miss anything worth finding.</li>
<li><b>Meta-analytic estimates</b> from similar interventions, ideally adjusted for publication bias, which inflates published effects.</li>
<li><b>A pilot study:</b> tempting, but pilot effect sizes are very imprecise and, if only promising pilots proceed, biased upward. Use pilots to check feasibility and estimate variances, not effect sizes.</li>
<li><b>Cohen's benchmarks</b> (0.2, 0.5, 0.8): a last resort, since they have no connection to your field.</li>
</ul>

<h3>Why underpowered studies are a problem</h3>
<p>Low power doesn't only mean missed effects. When an underpowered study does reach significance, its estimate is likely to be exaggerated, because only the lucky overestimates cross the threshold. Gelman and Carlin (2014) call this a Type M (magnitude) error, and with very low power even the sign can be wrong (Type S). Fields full of small studies therefore report inflated effects that later fail to replicate (Chapter 9.2). Button et al. (2013) estimated the median power of neuroscience studies at about 20%.</p>

<h3>Power for clustered designs</h3>
<p>When schools rather than students are randomized, students in the same school resemble each other. The <b>intraclass correlation</b> (ICC, ρ) is the proportion of outcome variance that lies between schools. Even a small ICC matters, because it multiplies by the cluster size in the <b>design effect</b>:</p>
<p>\\(\\text{DEFF} = 1 + (m - 1)\\rho\\)</p>
<p>where m is the number of students per school. The <b>effective sample size</b> is N/DEFF. With 30 students per school and ρ = .05, DEFF = 2.45, so 600 students carry the information of about 245 independent students. With ρ = .15, DEFF = 5.35 and the effective size falls to about 112.</p>
<p>Two consequences shape cluster trial design. First, the number of schools matters far more than the number of students per school: adding students to existing schools quickly stops helping, while adding schools always does. Second, ICCs for school-based outcomes are typically between .01 and .20, so a realistic estimate, from earlier studies or published ICC compilations, is essential. In the case-study data, baseline stigma has an estimated ICC of about .15, at the high end of that range: with 20 schools, the simulated power for d = 0.3 drops to about 30%. In the R lab, the simulated trial with 20 schools has far less power than 600 individually randomized students, and doubling the number of schools (keeping 600 students) recovers much of it.</p>
<div class="note"><b>Covariates boost power</b>Adjusting for a baseline measure that correlates r with the outcome reduces the residual variance by a factor of \\(1 - r^2\\), which is like multiplying the sample size by \\(1/(1 - r^2)\\). In the case study, pre- and post-program stigma correlate at about .55, so adjusting for baseline is worth about 43% more students. In cluster trials, school-level baseline means can reduce the between-school variance too.</div>

<h3>Power by simulation</h3>
<p>Formulas exist for simple designs. For anything else (multilevel models, attrition, unequal clusters, interactions, mediation), the most flexible approach is <b>simulation</b>, as in Chapter 3.4: write down a data-generating process with your assumed effect, ICC and sample sizes; simulate a thousand datasets; analyze each exactly as you plan to analyze the real data; and count how often the result is significant. That proportion is the power. Simulation also forces you to make every assumption explicit, which reviewers appreciate.</p>
<div class="warn"><b>Common mistake</b>Computing power for an individually randomized design when schools will be randomized. This can overstate power several-fold. For cluster trials, use the design effect, specialized software (such as the PowerUpR package or Optimal Design), or simulation.</div>

<div class="research"><b>In research</b>A grant proposal for a CRMHL trial needs a power paragraph like: "With 40 schools (20 per arm), an average of 25 students per school, an ICC of .05, a baseline covariate explaining 30% of outcome variance, and α = .05, the study has 80% power to detect an effect of d = 0.25 (minimum detectable effect size)." The <b>minimum detectable effect size</b> (MDES) framing, common in education research, states the smallest effect the design can reliably detect.</div>

<div class="summary"><b>Summary</b><ul>
<li>Power is the probability of detecting a true effect of a given size, 1 − β.</li>
<li>Effect size, n, α and power are linked; required n is proportional to 1/d².</li>
<li>Base the effect size on the smallest effect of interest or bias-adjusted meta-analyses, not pilots.</li>
<li>Underpowered studies miss effects and exaggerate the ones they find.</li>
<li>Clustering inflates variance by DEFF = 1 + (m − 1)ρ; the number of clusters matters most.</li>
<li>Baseline covariates increase power substantially.</li>
<li>Simulation gives power for any design you can describe.</li></ul></div>`,
//@@story
story:{title:'Episode 39: Planning next year', panels:[
 {bg:'meeting', board:'Next year: new study', chars:[{who:'santos', x:85, mood:'think', say:'We want to test a shorter version of the program. How many students do we need?'},{who:'rivera', x:240, mood:'smile', flip:true}]},
 {bg:'class', board:'effect · n · α · power', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'Four numbers are linked. Fix three, and R solves for the fourth.'},{who:'mateo', x:240, mood:'think', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'think', say:'And students in the same school are alike, so we need even more.'},{who:'santos', x:240, mood:'surprised', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'An underpowered study usually misses real effects, and exaggerates the ones it finds.'}]}
]},
pictures:[
 {at:'The four linked quantities</h3>', tip:'Power is the chance of detecting an effect that really exists. 80% is the usual target.'}
],
challenges:[
 {title:'Students needed per group', who:'santos', mood:'think', ask:'How many per group to detect d = 0.3 with 80% power?',
  task:'<p><code>power.t.test()</code> solves for whichever quantity you leave out.</p>',
  starter:String.raw`
res <- power.t.test(delta = 0.3, sd = 1, sig.level = 0.05, power = ___)
n_per_group <- ceiling(res$n)
n_per_group
`, solution:String.raw`
res <- power.t.test(delta = 0.3, sd = 1, sig.level = 0.05, power = 0.80)
n_per_group <- ceiling(res$n)
n_per_group
`, check:String.raw`
if (!exists("n_per_group") || n_per_group != 176) "Target power is 0.80." else TRUE
`, hint:'80% as a proportion.', win:'176 per group, 352 students in all, before accounting for clustering.', data:false},
 {title:'Power of a small study', who:'mateo', mood:'worried', ask:'What power do we have with only 30 per group?',
  task:'<p>Give <code>n</code> and leave out <code>power</code>.</p>',
  starter:String.raw`
res <- power.t.test(n = ___, delta = 0.3, sd = 1, sig.level = 0.05)
round(res$power, 3)
`, solution:String.raw`
res <- power.t.test(n = 30, delta = 0.3, sd = 1, sig.level = 0.05)
round(res$power, 3)
`, check:String.raw`
if (!exists("res") || res$n != 30) "Use n = 30." else TRUE
`, hint:'30 students per group.', win:'About 21%: the study would miss a real effect four times out of five.', data:false},
 {title:'Clustered design: the design effect', who:'rivera', mood:'think', ask:'Students cluster in schools. How much should we inflate n?',
  task:'<p>Design effect = 1 + (m − 1) × ICC, where m is students per school. Multiply the simple n by it.</p>',
  starter:String.raw`
n_simple <- 176
m <- 30
icc <- 0.05
deff <- 1 + (m - ___) * icc
n_cluster <- ceiling(n_simple * deff)
c(design_effect = deff, n_per_group = n_cluster)
`, solution:String.raw`
n_simple <- 176
m <- 30
icc <- 0.05
deff <- 1 + (m - 1) * icc
n_cluster <- ceiling(n_simple * deff)
c(design_effect = deff, n_per_group = n_cluster)
`, check:String.raw`
if (!exists("deff") || abs(deff - 2.45) > 1e-9) "The formula uses m - 1." else TRUE
`, hint:'m − 1.', win:'A design effect of 2.45: about 432 students per group, because students in a school are alike.', data:false}
],
//@@end
//@@comic
comic:[{"cap": "Planning next year's study.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "The grant asks: how many students do we need?", "x": 85}, {"who": "linh", "mood": "smile", "say": "Power analysis connects sample size to the effect we hope to detect.", "x": 240, "flip": true}]}, {"cap": "Power = 1 − β.", "w": 2, "board": "<p>The probability a study detects an effect of a given size when it truly exists. 80% power for d = 0.3: significant in 80% of replications. It describes a design, not a result: \"observed power\" adds nothing to p.</p>", "bg": "#ffffff"}, {"cap": "Four linked quantities. Fix three, get the fourth.", "w": 2, "board": "<ul><li>Effect size d</li><li>Sample size n</li><li>Significance level α</li><li>Power 1 − β (≥ .80, increasingly .90)</li></ul>", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Where the formula comes from.", "w": 2, "board": "<div class=\"math-box\">$$Z = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sigma\\sqrt{2/n}} \\text{ is centered at } d\\sqrt{\\tfrac{n}{2}} \\text{ when the effect is real}$$</div>\n<div class=\"math-box\">$$1 - \\beta \\approx \\Phi\\!\\left(d\\sqrt{n/2} - z_{1-\\alpha/2}\\right)$$</div>", "bg": "#ffffff"}, {"cap": "Solve for n.", "w": 2, "board": "<div class=\"math-box\">$$n \\approx \\frac{2\\,(z_{1-\\alpha/2} + z_{1-\\beta})^2}{d^2} = \\frac{2\\,(1.96 + 0.84)^2}{0.2^2} \\approx 392$$</div>\nd = 0.5: about 63 per group. d = 0.3: 175. d = 0.2: 393.", "bg": "#ffffff"}, {"bg": "class", "w": 2, "sfx": "×4!", "chars": [{"who": "mateo", "mood": "surprised", "say": "Halve the effect and you need FOUR times the students?", "x": 85}, {"who": "linh", "mood": "think", "say": "n depends on 1/d². Small effects are expensive!", "x": 240, "flip": true}]}, {"bg": "class", "boardText": "power.t.test(delta = 0.3, sd = 1, power = 0.80)", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "176 per group (t gives a bit more than z). With only 50 per group, power is about 32%.", "x": 160}]}, {"cap": "Choosing the effect size, best to worst.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "The smallest effect that would matter in practice. Bias-adjusted meta-analyses. Pilots? Too imprecise and biased upward. Cohen's 0.2/0.5/0.8 only as a last resort.", "x": 160}]}, {"cap": "Underpowered studies exaggerate.", "w": 2, "board": "<p>When a low-power study IS significant, only the lucky overestimates made it: a <b>Type M</b> (magnitude) error, and sometimes even the wrong sign (<b>Type S</b>). Median neuroscience power was about 20%.</p>", "bg": "#ffffff"}, {"cap": "Clustered designs: the design effect.", "w": 2, "board": "<div class=\"math-box\">$$\\text{DEFF} = 1 + (m - 1)\\rho, \\qquad n_{\\text{eff}} = \\frac{N}{\\text{DEFF}}$$</div>\n30 per school, ρ = .05: DEFF = 2.45, so 600 students ≈ 245 independent ones. ρ = .15: DEFF = 5.35, ≈ 112.", "bg": "#ffffff"}, {"bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "surprised", "say": "Our baseline stigma ICC is about .15. With 20 schools, power for d = 0.3 is about 30%?!", "x": 85}, {"who": "linh", "pose": "point", "say": "Adding SCHOOLS helps far more than adding students per school. For complex designs, simulate!", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Plan power BEFORE collecting data, for the smallest effect that matters.", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Power is the probability of:',o:['Rejecting H₀ when it\'s true','Detecting an effect that really exists','Getting p < 0.05 in any study'],a:1,w:'Power = 1 − β, the chance of a true positive for a given effect size.'},
 {q:'If the effect size is halved, the sample needed for the same power is about:',o:['Twice as large','Four times as large','The same'],a:1,w:'n scales with 1/d², so halving d multiplies n by 4.'},
 {q:'A study with 20 per group reports d = 1.1 with p = 0.01. A reasonable concern is:',o:['The effect is probably larger','The effect size is probably overestimated','Nothing, it\'s significant'],a:1,w:'In small samples, only large estimates reach significance, so published effects from small studies tend to be inflated.'}],
derive:`<p><b>Deriving the sample-size formula.</b> Take two groups of \\(n\\), known \\(\\sigma\\), and a true difference \\(\\delta\\). The test statistic is</p>
<div class="math-box" data-say="Z is the difference in means divided by its standard error when sigma is known.">$$Z = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sigma\\sqrt{2/n}}$$</div>
<p>Under \\(H_0\\) it's \\(N(0,1)\\). Under the alternative, its mean shifts to</p>
<div class="math-box" data-say="When the effect is real, the test statistic is centered at d times the square root of n over 2, where d is the true difference over sigma.">$$\\frac{\\delta}{\\sigma\\sqrt{2/n}} = d\\sqrt{\\frac{n}{2}}, \\qquad d = \\frac{\\delta}{\\sigma}$$</div>
<p>so \\(Z \\sim N(d\\sqrt{n/2},\\, 1)\\). We reject when \\(|Z| > z_{1-\\alpha/2}\\). Ignoring the negligible chance of rejecting in the wrong tail, power is</p>
<div class="math-box" data-say="Power is the probability that Z exceeds the critical value, which equals Phi of the shifted center minus the critical value.">$$1 - \\beta = P\\left(Z > z_{1-\\alpha/2}\\right) = \\Phi\\left(d\\sqrt{\\frac{n}{2}} - z_{1-\\alpha/2}\\right)$$</div>
<p>Set power equal to \\(1 - \\beta\\). Since \\(\\Phi^{-1}(1 - \\beta) = z_{1-\\beta}\\):</p>
<div class="math-box" data-say="Setting that equal to the desired power and solving for n gives the sample-size formula.">$$d\\sqrt{\\frac{n}{2}} - z_{1-\\alpha/2} = z_{1-\\beta} \\;\\Rightarrow\\; n = \\frac{2\\,(z_{1-\\alpha/2} + z_{1-\\beta})^2}{d^2}$$</div>
<p>With \\(\\alpha = 0.05\\) and 80% power, \\(z\\)-values 1.96 and 0.84 give \\(n \\approx 15.7/d^2\\) per group: about 392 for \\(d = 0.2\\), 63 for \\(d = 0.5\\) and 25 for \\(d = 0.8\\). The exact t-based answer (power.t.test) is slightly larger because \\(\\sigma\\) must be estimated.</p>`,
defend:[
{q:`How did you determine your sample size?`,a:`With an a priori power analysis: I set α = 0.05, power at 80% (or 90%), and an effect size based on prior studies or the smallest effect that would matter in practice, then computed the required n, with clustering or attrition adjustments where relevant. I'd report all these inputs so readers can judge them.`},
{q:`Your study wasn't significant. Why not just compute observed power?`,a:`Post-hoc ("observed") power is a direct function of the p-value, so it adds no information: a non-significant result always has low observed power. To interpret a null result, I report the confidence interval, which shows which effect sizes the data rule out.`},
{q:`Why does halving the effect size quadruple the sample size?`,a:`From n = 2(z₁₋α/₂ + z₁₋β)²/d², n is proportional to 1/d². Halving d multiplies 1/d² by 4.`}],
read:'Lakens, D. (2022). Sample size justification. <i>Collabra: Psychology, 8</i>(1), 33267. Champely, S., the <code>pwr</code> package documentation for R.',
next:['12.1 Multilevel models','12-1-multilevel.html']
});
