Lesson({
id:'6.4', level:6, topic:'Hypothesis testing', title:'Independent samples',
question:'Is this group difference real, and does it matter?',
intro:`<p>Students in a peer-mentoring program score slightly higher on a school-belonging scale than students without mentors. You control three things: the size of the true gap, how spread out students are, and how many students are in each group.</p>`,
predict:{q:'keep the gap at 2 points and the SD at 10. As the sample grows to 200 per group, what happens?', options:['p shrinks, and the effect size stays the same','p shrinks, and the effect size grows','Nothing changes'], answer:0,
 go:'Move the sliders. Push n per group to 150 or more while keeping the gap small.',
 reveal:'With enough students, even a tiny gap becomes statistically significant, but Cohen\'s d stays at 0.2, a small effect. Significance tells you whether a difference is detectable; effect size tells you how big it is.'},
lab(el,A){
 const st=A.state; st.g=st.g??2; st.s=st.s||10; st.n=st.n||20;
 const r=A.S.rng(33), za=A.S.rnorms(r,400), zb=A.S.rnorms(r,400);
 const std=z=>{const m=A.S.mean(z),s=A.S.sd(z);return z.map(v=>(v-m)/s)};
 const svg=A.svg(el,200,'Two groups of scores');
 const set=A.stats(el,[{id:'t',label:'t'},{id:'p',label:'p-value',color:'var(--a)'},{id:'d',label:'Cohen\'s d',color:'var(--c)'}]);
 const draw=w=>{const a=std(za.slice(0,st.n)).map(v=>50+st.g+st.s*v),b=std(zb.slice(0,st.n)).map(v=>50+st.s*v);
  const x=A.D.scale(0,100,24,w-16);let h=A.D.axis(x,0,100,10,170,w,'belonging score');
  const row=(v,y,c)=>{v.slice(0,150).forEach((s,i)=>{h+=`<circle cx="${x(Math.max(0,Math.min(100,s)))}" cy="${y+((i*37)%30)-15}" r="3.5" fill="${c}" opacity=".55"/>`})};
  row(a,50,'var(--c)');row(b,125,'var(--mute)');
  h+=A.D.vline(x(50+st.g),20,80,'var(--c)','mentored',false,16)+A.D.vline(x(50),95,155,'var(--ink)','not mentored',false,91);
  svg.innerHTML=h;const t=A.S.welch(a,b);set('t',t.t.toFixed(2));set('p',A.S.fp(t.p));set('d',(st.g/st.s).toFixed(2));};
 const re=A.resize(svg,draw);
 const chk=()=>{if(st.n>=150&&st.g<=3)A.done()};
 A.slider(el,{id:'g',label:'True gap',min:0,max:15,step:0.5,value:st.g,fmt:v=>v+' pts',on:v=>{st.g=v;A.save();re();chk()}});
 A.slider(el,{id:'s',label:'Spread (SD)',min:2,max:25,value:st.s,on:v=>{st.s=v;A.save();re();chk()}});
 A.slider(el,{id:'n',label:'n per group',min:5,max:400,step:5,value:st.n,on:v=>{st.n=v;A.save();re();chk()}});
 el.insertAdjacentHTML('beforeend','<p class="small mute">Dots show up to 150 students per group.</p>');
},
mathTitle:'The t-test family',
math:`<p>Every t statistic has the same shape: <b>signal divided by noise</b>.</p>
<div class="math-box" data-say="Every t statistic is a signal-to-noise ratio: the difference divided by its standard error.">$$t = \\frac{\\text{difference}}{\\text{standard error of the difference}}$$</div>
<p><b>One-sample t-test:</b> is a mean different from a fixed value \\(\\mu_0\\)?</p>
<div class="math-box" data-say="One-sample t: how many standard errors the sample mean is from the hypothesized value mu-zero, with n − 1 degrees of freedom.">$$t = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}, \\qquad df = n - 1$$</div>
<p><b>Paired t-test:</b> the same students measured twice. Compute each student's difference, then run a one-sample t-test on the differences against 0.</p>
<p><b>Two-sample (Welch) t-test:</b> two independent groups, without assuming equal variances. This is R's default:</p>
<div class="math-box" data-say="Welch's t: the difference between two group means divided by the standard error of that difference, using each group's own variance.">$$t = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}$$</div>
<p>Three ways to make t larger: a bigger difference, less noise (smaller SD), or more data (larger n). Only the first is about the effect itself.</p>
<h3>Effect size: Cohen's d</h3>
<div class="math-box" data-say="Cohen's d is the difference in means divided by the pooled SD; the pooled SD is a weighted average of the two group variances.">$$d = \\frac{\\bar{x}_1 - \\bar{x}_2}{s_{\\text{pooled}}}, \\qquad s_{\\text{pooled}} = \\sqrt{\\frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}}$$</div>
<p>d is the gap in standard-deviation units and doesn't depend on n. Cohen's rough benchmarks: 0.2 small, 0.5 medium, 0.8 large. Judge size in context: a d of 0.2 on suicide-prevention outcomes can matter a great deal.</p>
<h3>When assumptions fail</h3>
<p>For skewed data or small samples, the <b>Wilcoxon</b> (Mann–Whitney) test compares ranks instead of means.</p>`,
rTitle:'t-tests in R',
r:{code:String.raw`
set.seed(8)
mentored <- rnorm(200, mean = 52, sd = 10)
control  <- rnorm(200, mean = 50, sd = 10)

t.test(mentored, control)        # Welch two-sample t-test

# Cohen's d by hand
sp <- sqrt(((200 - 1) * var(mentored) + (200 - 1) * var(control)) / (200 + 200 - 2))
d  <- (mean(mentored) - mean(control)) / sp
round(d, 2)

# Paired t-test: same students before and after
before <- c(40, 45, 38, 50, 42, 47, 39, 44)
after  <- c(44, 46, 41, 53, 41, 50, 43, 47)
t.test(after, before, paired = TRUE)$p.value

# Nonparametric alternative
wilcox.test(mentored, control)$p.value
`, expected:""},
task:'Change both sample sizes from 200 to 20 (in <code>rnorm</code> and in the formula for <code>sp</code>). Is the gap still significant? Did d change much?',
symbols:[
[/\(x_1, x_2\)/,'x_1,\\ x_2','a student\'s scores at the two time points (before and after)'],
[/\(x_1, x_2\)/,'x_i',null],
[/(?<![A-Za-z\\])d(?![A-Za-z])/,'d','d: Cohen\'s d, a difference in SD units; in Var(d), d is each student\'s paired difference'],
[/\\text\{pooled\}/,'s_{\\text{pooled}}','pooled SD: one SD combining both groups, weighted by their degrees of freedom',1],
],
terms:[['t-test','A test comparing means relative to their standard error.'],['Independent samples','Two separate groups of people.'],['Paired samples','The same people measured twice (or matched pairs).'],['Welch\'s t-test','A two-group t-test that doesn\'t assume equal variances.'],['Effect size','How large a difference is, independent of sample size.'],['Cohen\'s d','A mean difference divided by the pooled standard deviation.']],
r2:{title:'All three t-tests on the CRMHL data, with effect sizes and an APA write-up', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>You'll run each member of the t-test family on a real question: did stigma fall from pre to post (paired), is the CRMHL group's post-test stigma different from control (independent, Welch and Student), and is the average sleep different from the recommended 9 hours (one-sample)? Each comes with Cohen's d computed by hand and an APA-style sentence.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")
d <- survey |> filter(!is.na(stigma_post))

# 1. One-sample t-test: do students sleep 9 hours on average?
t.test(survey$sleep_hrs, mu = 9)

# 2. Paired t-test: did literacy change from pre to post within students?
pt <- t.test(d$mhl_post, d$mhl_pre, paired = TRUE)
pt
change <- d$mhl_post - d$mhl_pre
round(c(d_z = mean(change) / sd(change)), 2)   # effect size for paired data

# 3. Independent t-tests: CRMHL vs control on post-program stigma
welch   <- t.test(stigma_post ~ condition, data = d)                     # default
student <- t.test(stigma_post ~ condition, data = d, var.equal = TRUE)
signif(rbind(welch   = c(t = unname(welch$statistic),   df = unname(welch$parameter),   p = welch$p.value),
             student = c(t = unname(student$statistic), df = unname(student$parameter), p = student$p.value)), 4)

# Cohen's d by hand, with the pooled SD
stats <- d |> group_by(condition) |>
  summarise(n = n(), M = mean(stigma_post), SD = sd(stigma_post))
stats
sp <- with(stats, sqrt(sum((n - 1) * SD^2) / (sum(n) - 2)))
cohen_d <- (stats$M[stats$condition == "CRMHL"] - stats$M[stats$condition == "control"]) / sp
hedges_g <- cohen_d * (1 - 3 / (4 * sum(stats$n) - 9))   # small-sample correction
round(c(pooled_SD = sp, d = cohen_d, g = hedges_g), 3)

# 4. Plot means with 95% confidence intervals
stats |>
  mutate(se = SD / sqrt(n), lo = M - qt(.975, n - 1) * se, hi = M + qt(.975, n - 1) * se) |>
  ggplot(aes(x = condition, y = M)) +
  geom_jitter(data = d, aes(y = stigma_post), width = 0.15, height = 0.05, alpha = 0.15) +
  geom_pointrange(aes(ymin = lo, ymax = hi), colour = "#e8643c", size = 0.8) +
  labs(x = NULL, y = "Post-program stigma (1-5)",
       title = "Means and 95% CIs, with individual students behind them") +
  theme_minimal()

# 5. APA-style sentence
sprintf("Post-program stigma was lower in CRMHL schools (M = %.2f, SD = %.2f) than in control schools (M = %.2f, SD = %.2f), t(%.1f) = %.2f, p %s, d = %.2f.",
        stats$M[1], stats$SD[1], stats$M[2], stats$SD[2],
        welch$parameter, welch$statistic,
        ifelse(welch$p.value < .001, "< .001", sprintf("= %.3f", welch$p.value)), cohen_d)
`, expected2:"", plots:[],
task:'Run a Welch t-test comparing <code>help_intent</code> between conditions, compute Cohen\'s d with the same code, and write the APA sentence. Is the effect on help-seeking intention larger or smaller than the effect on stigma?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const n=R.pick([16,25,36,49,64]),m=R.int(48,60),s=R.int(6,14),mu=50,tv=(m-mu)/(s/Math.sqrt(n));return{q:`<p>A sample of n = ${n} has mean ${m} and SD ${s}. Compute the one-sample t statistic for H₀: μ = ${mu}. Give two decimals.</p>`,a:+tv.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${tv.toFixed(2)}.</b> SE = s/√n = ${s}/${Math.sqrt(n)} = ${+(s/Math.sqrt(n)).toFixed(3)}. t = (${m} − ${mu})/${+(s/Math.sqrt(n)).toFixed(3)} = ${tv.toFixed(2)}, with df = ${n-1}.`}}
 if(t===1){const m1=+(R.int(20,40)/10).toFixed(1),m2=+(m1+R.pick([-1,1])*R.int(2,9)/10).toFixed(1),s=R.pick([0.5,0.6,0.7,0.8,1.0]);const dd=(m1-m2)/s;return{q:`<p>Group 1 has mean ${m1}, group 2 has mean ${m2}, and the pooled SD is ${s}. What is Cohen's d (group 1 minus group 2)? Give two decimals.</p>`,a:+dd.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${dd.toFixed(2)}.</b> \\(d = (\\bar{x}_1 - \\bar{x}_2)/s_p = (${m1} - ${m2})/${s} = ${dd.toFixed(2)}\\). By Cohen's rough benchmarks, |d| ≈ 0.2 is small, 0.5 medium and 0.8 large.`}}
 if(t===2){const n1=R.int(10,40),n2=R.int(10,40),s1=+(R.int(5,15)/10).toFixed(1),s2=+(R.int(5,15)/10).toFixed(1),sp=Math.sqrt(((n1-1)*s1*s1+(n2-1)*s2*s2)/(n1+n2-2));return{q:`<p>Group 1: n = ${n1}, SD = ${s1}. Group 2: n = ${n2}, SD = ${s2}. What is the <b>pooled SD</b>? Give three decimals.</p>`,a:+sp.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${sp.toFixed(3)}.</b> \\(s_p = \\sqrt{\\dfrac{(${n1}-1)(${s1})^2 + (${n2}-1)(${s2})^2}{${n1}+${n2}-2}} = \\sqrt{\\dfrac{${+((n1-1)*s1*s1).toFixed(3)} + ${+((n2-1)*s2*s2).toFixed(3)}}{${n1+n2-2}}} = ${sp.toFixed(3)}\\).`}}
 const sc=R.int(0,2),txt=['The same 40 students complete a stigma survey before and after the program.','Stigma scores of 40 students in CRMHL schools are compared with 40 different students in control schools.','The average sleep of 40 students is compared with the recommended 9 hours.'];return{q:`<p>Which t-test fits this design?</p><p>${txt[sc]}</p>`,choices:['Paired t-test','Independent-samples t-test','One-sample t-test'],a:sc,sol:`<b>${['Paired','Independent-samples','One-sample'][sc]} t-test.</b> ${['Each student contributes two linked scores, so you analyze the within-student differences.','The two groups contain different students, so their scores are independent. Use Welch\'s version by default.','One group is compared with a fixed reference value, not with another group.'][sc]}`};
},
chapterTitle:'Comparing means: the t-test family',
chapter:`<p>"Is the average different?" is the most common question in applied research. Did stigma fall after the program? Do CRMHL students score lower than control students? Do students sleep less than the recommended amount? The t-test family answers all three. This chapter explains where the t distribution comes from, how the three versions differ, which assumptions matter, and why a t-test should always be reported with an effect size.</p>

<h3>From z to t</h3>
<p>Chapter 4.3 showed that the standard error of the mean is σ/√n in theory, and that in practice you estimate it with s/√n, because you only ever have a sample. A test of a mean therefore divides by the <i>estimated</i> standard error:</p>
<p>\\(t = \\dfrac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}\\)</p>
<p>If σ were known, dividing by σ/√n would give a statistic with an exact standard normal (z) distribution. Because s is itself an estimate that varies from sample to sample, t varies more than z. William Gosset, a statistician at the Guinness brewery who published under the name "Student" in 1908, worked out its exact distribution: the <b>t distribution</b>. It's bell-shaped and centered on zero, like the normal, but with heavier tails, reflecting the extra uncertainty. Its shape depends on the <b>degrees of freedom</b> (df), here n − 1. With few df the tails are noticeably heavier, so larger t values are needed for significance; with df above about 30 it's close to normal, and the critical value for a two-sided test at α = .05 approaches 1.96 (it's 2.23 with 10 df, 2.04 with 30 and 1.98 with 100).</p>
<div class="warn"><b>z or t? Always t for a mean</b>A rule still taught in some classes says to use a z-test when n is over 30 and a t-test below 30. It has no theoretical basis. Whenever the SD comes from your sample, which in real research is always, the test statistic follows a t distribution, at every sample size. With large samples t and z give nearly the same answer, which is why the shortcut once seemed harmless when values were looked up in printed tables (many stopped at 30 df), but software computes exact t probabilities, so there's no reason to switch. You will still see z in some places: tests for proportions, and the Wald tests printed by logistic and other generalized linear models (Chapter 8.1). Those are large-sample approximations for statistics whose SE doesn't come from a separate variance estimate, not a "n &gt; 30" rule.</div>
<div class="note"><b>Degrees of freedom</b>Degrees of freedom count the independent pieces of information left for estimating variability after estimating the means. With n values and one estimated mean, the deviations must sum to zero, so only n − 1 are free to vary (Chapter 2.4).</div>

<h3>One-sample t-test</h3>
<p>The simplest version compares one mean with a fixed value μ₀. In the case study, students average about 7.9 hours of sleep. Is that different from the recommended 9 hours? The one-sample t-test divides the difference by its standard error, with df = n − 1. It's used less often than the other two, but it's the building block for both.</p>

<h3>Paired t-test</h3>
<p>When each person is measured twice, as in pre/post designs, the two sets of scores are linked. The paired t-test works on the <b>differences</b>: compute \\(d_i = \\text{post}_i - \\text{pre}_i\\) for each student, then run a one-sample t-test of whether the mean difference is zero:</p>
<p>\\(t = \\dfrac{\\bar{d}}{s_d/\\sqrt{n}}, \\qquad df = n - 1\\)</p>
<p>Pairing is powerful because each student serves as their own control. Stable differences between students (some always score high, some low) cancel out, so \\(s_d\\) is usually much smaller than the SD of either set of scores. In the case study, literacy rose by an average of 1.45 points from pre to post, t(563) = 14.74.</p>
<div class="warn"><b>Common mistake</b>A significant pre-post change doesn't show the program caused it. Students also mature, learn from other sources, and get used to the survey. That's why CRMHL has a control group: the causal question is answered by comparing <i>changes</i> or post-scores between conditions, not by a pre-post test in the program group alone.</div>

<h3>Independent-samples t-test</h3>
<p>To compare two separate groups, the statistic divides the difference in means by the standard error of that difference. The classic <b>Student's t-test</b> assumes both groups have the same population variance and pools them:</p>
<p>\\(s_p = \\sqrt{\\dfrac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}}, \\qquad t = \\dfrac{\\bar{x}_1 - \\bar{x}_2}{s_p\\sqrt{1/n_1 + 1/n_2}}, \\qquad df = n_1 + n_2 - 2\\)</p>
<p><b>Welch's t-test</b> drops the equal-variance assumption. It uses each group's own variance, \\(SE = \\sqrt{s_1^2/n_1 + s_2^2/n_2}\\), and an adjusted df that is usually not a whole number. When variances and group sizes are similar, the two tests give nearly identical results; when they differ, Student's test can give badly wrong p-values while Welch's stays accurate. That's why Welch's test is R's default and is now widely recommended as the standard choice (Delacre et al., 2017).</p>
<div class="example"><b>Worked example</b>Post-program stigma averaged 2.44 (SD = 0.69, n = 283) in CRMHL schools and 2.86 (SD = 0.69, n = 281) in control schools. The difference is −0.42 and its standard error is about 0.058, so Welch's t(562.0) = −7.24, p &lt; .001. Student's test gives the same t to two decimals, because the SDs and group sizes are almost equal.</div>

<h3>Effect size: Cohen's d</h3>
<p>The t statistic grows with sample size, so it can't tell you how big an effect is. <b>Cohen's d</b> expresses the difference in SD units:</p>
<p>\\(d = \\dfrac{\\bar{x}_1 - \\bar{x}_2}{s_p}\\)</p>
<p>For the CRMHL comparison, d = −0.42/0.69 ≈ −0.61: CRMHL students' stigma was about six-tenths of a standard deviation lower. Cohen's rough benchmarks call 0.2 small, 0.5 medium and 0.8 large, but he intended them only as a last resort. In school-based prevention research, effects of 0.2 to 0.3 are typical and can be meaningful at scale, so compare your effect with similar interventions rather than with generic labels. In small samples d is slightly biased upward; <b>Hedges' g</b> multiplies it by a correction factor close to 1. For paired designs, \\(d_z = \\bar{d}/s_d\\) is common, but because it depends on the pre-post correlation it isn't directly comparable with between-group d, so say which one you report.</p>

<h3>Assumptions, and which ones matter</h3>
<ul class="steps">
<li><b>Independence</b> is the most important assumption and the one no test can check from the data alone. Students clustered in schools violate it, making standard errors too small. With randomization by school, the correct analysis is multilevel (Chapter 12.1).</li>
<li><b>Normality</b> of the sampling distribution of the mean. Thanks to the CLT, this holds approximately with moderate samples even if scores aren't normal. Very small samples with strong skew or outliers are the danger zone; consider a rank-based test (Wilcoxon) or a permutation test (Chapter 11.6).</li>
<li><b>Equal variances</b> for Student's test only. Use Welch's test and you don't need it.</li>
</ul>
<p>Testing assumptions with significance tests (such as a normality test, then choosing the t-test based on its p-value) is discouraged: such tests have little power in small samples, where violations matter, and flag trivial deviations in large ones. Look at the data with plots instead, and choose robust methods in advance.</p>

<div class="research"><b>In research</b>The independent t-test is the right first look at a two-arm trial, and the paired test describes change within groups. But for a cluster-randomized CRMHL trial, the analysis you'd publish is a multilevel model with baseline stigma as a covariate (an ANCOVA-type model, Chapter 7.2), which is more powerful and accounts for schools. The t-test results remain useful as a transparent, easy-to-understand check that should broadly agree.</div>

<div class="summary"><b>Summary</b><ul>
<li>Replacing σ with s turns z into t, which follows a heavier-tailed t distribution with n − 1 df.</li>
<li>One-sample: compare a mean with a fixed value.</li>
<li>Paired: test the mean of within-person differences; each person is their own control.</li>
<li>Independent: compare two separate groups; use Welch's test by default.</li>
<li>Always report an effect size: Cohen's d (or Hedges' g) expresses the difference in SD units.</li>
<li>Independence matters most; the CLT protects against non-normality in moderate samples.</li>
<li>Choose robust methods in advance rather than testing assumptions with significance tests.</li></ul></div>`,
//@@story
story:{title:'Episode 22: Two kinds of comparison', panels:[
 {bg:'class', board:'CRMHL vs control', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'Different students in each group: an independent-samples test.'},{who:'amara', x:240, mood:'smile', flip:true}]},
 {bg:'class', board:'before → after', chars:[{who:'mateo', x:85, mood:'think', say:'But literacy before and after is the SAME students…'},{who:'linh', x:240, mood:'happy', flip:true, say:'Then it\'s paired!'}]},
 {bg:'meeting', board:'d = 0.47', chars:[{who:'santos', x:85, mood:'think', say:'Significant, fine. But is it BIG?'},{who:'rivera', x:240, mood:'smile', flip:true, say:'Cohen\'s d: about half a standard deviation.'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'p-values say "is there a difference?" Effect sizes say "how much?"'}]}
]},
pictures:[
 {at:'Paired t-test</h3>', tip:'Paired data: compute each student\'s change score first. Then it\'s just a one-sample test of the changes against zero.'},
 {at:'Effect size: Cohen', svg:'<svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two overlapping bell curves separated by about half a standard deviation."><rect width="320" height="150" fill="#f3f7ff"/><path d="M20,120 C70,120 85,30 130,30 C175,30 190,120 240,120" fill="#2f6fe0" opacity=".25" stroke="#2f6fe0" stroke-width="2.5"/><path d="M70,120 C120,120 135,30 180,30 C225,30 240,120 290,120" fill="#e8643c" opacity=".25" stroke="#e8643c" stroke-width="2.5"/><line x1="130" y1="26" x2="180" y2="26" stroke="#333" stroke-width="2"/><text x="155" y="20" text-anchor="middle" font-size="12" font-weight="700">d ≈ 0.5</text><text x="90" y="140" font-size="11" fill="#2f6fe0">control</text><text x="205" y="140" font-size="11" fill="#e8643c">CRMHL</text></svg>', caption:'A medium effect: the groups shift apart by about half an SD but still overlap a lot.'}
],
challenges:[
 {title:'Welch\'s t-test for intention', who:'linh', mood:'excited', ask:'Did the program raise help-seeking intention?',
  task:'<p>Formula interface: <code>outcome ~ group</code>.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
res <- t.test(help_intent ~ ___, data = survey)
res
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
res <- t.test(help_intent ~ condition, data = survey)
res
`, check:String.raw`
if (!exists("res") || !grepl("condition", res$data.name)) "Group by condition." else TRUE
`, hint:'The grouping column is <code>condition</code>.', win:'About 0.6 points higher in CRMHL schools, p < 0.001.'},
 {title:'Paired: did literacy grow?', who:'mateo', mood:'think', ask:'Same students, before and after. How much did literacy change?',
  task:'<p>Add <code>paired = TRUE</code> so R compares each student with themselves.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
res <- t.test(survey$mhl_post, survey$mhl_pre, paired = ___)
round(c(mean_change = unname(res$estimate), t = unname(res$statistic)), 3)
round(res$conf.int, 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
res <- t.test(survey$mhl_post, survey$mhl_pre, paired = TRUE)
round(c(mean_change = unname(res$estimate), t = unname(res$statistic)), 3)
round(res$conf.int, 3)
`, check:String.raw`
if (!exists("res") || !grepl("Paired", res$method)) "Set paired = TRUE." else TRUE
`, hint:'paired needs a logical value.', win:'An average gain of about 1.4 points, a very large t, because each student serves as their own control.'},
 {title:'Cohen\'s d', who:'santos', mood:'think', ask:'How big is the intention effect, in plain terms?',
  task:'<p>d = (mean difference) / pooled SD. Fill in the pooled SD\'s denominator: n₁ + n₂ − 2.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
a <- na.omit(survey$help_intent[survey$condition == "CRMHL"])
b <- na.omit(survey$help_intent[survey$condition == "control"])
sp <- sqrt(((length(a) - 1) * var(a) + (length(b) - 1) * var(b)) / (length(a) + length(b) - ___))
d <- (mean(a) - mean(b)) / sp
round(d, 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
a <- na.omit(survey$help_intent[survey$condition == "CRMHL"])
b <- na.omit(survey$help_intent[survey$condition == "control"])
sp <- sqrt(((length(a) - 1) * var(a) + (length(b) - 1) * var(b)) / (length(a) + length(b) - 2))
d <- (mean(a) - mean(b)) / sp
round(d, 3)
`, check:String.raw`
if (!exists("d") || abs(d - 0.471) > 0.001) "Subtract 2: one degree of freedom per group mean." else TRUE
`, hint:'Two groups, two means estimated: subtract 2.', win:'d ≈ 0.47: a medium effect, about half a standard deviation.'}
],
//@@end
//@@comic
comic:[{"cap": "Three questions, one family of tests.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "Did stigma fall after the program? Do CRMHL students score lower than control? Do students sleep less than 9 hours?", "x": 85}, {"who": "linh", "mood": "smile", "say": "All three are t-tests!", "x": 240, "flip": true}]}, {"cap": "Every t is signal over noise.", "w": 2, "board": "<div class=\"math-box\">$$t = \\frac{\\text{difference}}{\\text{standard error of the difference}}$$</div>\nBigger difference, less noise, or more data makes t larger. Only the first is about the effect.", "bg": "#ffffff"}, {"bg": "class", "boardText": "z or t?", "w": 2, "chars": [{"who": "mateo", "mood": "think", "say": "My cousin's class uses z when n > 30.", "x": 85}, {"who": "linh", "pose": "point", "say": "No basis! Whenever s comes from your sample, t is exact at every n. z appears for proportions and logistic models, not because n > 30.", "x": 240, "flip": true}]}, {"cap": "One-sample t-test.", "w": 2, "board": "<div class=\"math-box\">$$t = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}, \\qquad df = n - 1$$</div>\nIs average sleep (7.9 h) different from the recommended 9?", "bg": "#ffffff"}, {"cap": "Paired t-test: the same students twice.", "w": 2, "board": "<div class=\"math-box\">$$d_i = \\text{post}_i - \\text{pre}_i, \\qquad t = \\frac{\\bar{d}}{s_d/\\sqrt{n}}, \\qquad df = n - 1$$</div>\nEach student is their own control, so s<sub>d</sub> is small. Literacy rose 1.45 points: t(563) = 14.74.", "bg": "#ffffff"}, {"bg": "office", "w": 2, "sfx": "CAREFUL", "chars": [{"who": "rivera", "mood": "worried", "say": "A pre-post change doesn't prove the program caused it. Students mature and learn elsewhere. That's why we have a control group.", "x": 160}]}, {"pic": 0, "w": 2}, {"cap": "Independent groups: Student vs Welch.", "w": 2, "board": "<div class=\"math-box\">$$s_p = \\sqrt{\\frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}}$$</div>\nStudent's t pools variances (df = n₁ + n₂ − 2). <b>Welch</b> uses each group's own:\n<div class=\"math-box\">$$t = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}$$</div>\nWelch is R's default and the recommended standard.", "bg": "#ffffff"}, {"bg": "class", "boardText": "2.44 vs 2.86, SD 0.69", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "−0.42 with SE about 0.058: Welch's t(562.0) = −7.24, p < .001.", "x": 85}, {"who": "linh", "mood": "smile", "say": "Student's gives the same t, since SDs and sizes are nearly equal.", "x": 240, "flip": true}]}, {"cap": "Effect size: Cohen's d.", "w": 2, "board": "<div class=\"math-box\">$$d = \\frac{\\bar{x}_1 - \\bar{x}_2}{s_{\\text{pooled}}} = \\frac{-0.42}{0.69} \\approx -0.61$$</div>\nt grows with n; d doesn't. Benchmarks 0.2 / 0.5 / 0.8 are a last resort. Hedges' g corrects small-sample bias. Paired d<sub>z</sub> = d̄/s<sub>d</sub> isn't comparable.", "bg": "#ffffff"}, {"bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "surprised", "say": "Six-tenths of an SD lower!", "x": 85}, {"who": "rivera", "mood": "smile", "say": "In school prevention, 0.2 to 0.3 is typical and can matter at scale. Compare with similar programs.", "x": 240, "flip": true}]}, {"pic": 1, "w": 2}, {"cap": "Assumptions.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "Independence matters most, and no test can check it. Students clustered in schools make SEs too small. Skewed or small? The Wilcoxon (Mann–Whitney) test compares ranks.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Report t, df, p AND an effect size with its CI!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Means differ by 3 points and the pooled SD is 12. Cohen\'s d is:',o:['0.25','0.36','4'],a:0,w:'d = 3 / 12 = 0.25, a small effect.'},
 {q:'You measure the same students before and after a program. Which test fits?',o:['Two-sample t-test','Paired t-test','One-sample t-test against 0 on the raw scores'],a:1,w:'Repeated measures on the same people call for a paired test on each person\'s difference.'},
 {q:'A study of 50,000 students finds p < 0.001 with d = 0.03. The best summary is:',o:['A large, important effect','A reliably detected but tiny effect','A false positive'],a:1,w:'Huge samples make tiny effects significant. d = 0.03 is about three hundredths of a standard deviation.'}],
derive:`<p><b>The standard error of a difference.</b> For two independent groups, the variance of a difference is the <i>sum</i> of the variances (covariance is zero):</p>
<div class="math-box" data-say="The variance of a difference between independent means is the sum of their variances.">$$\\text{Var}(\\bar{x}_1 - \\bar{x}_2) = \\text{Var}(\\bar{x}_1) + \\text{Var}(\\bar{x}_2) = \\frac{\\sigma_1^2}{n_1} + \\frac{\\sigma_2^2}{n_2}$$</div>
<p>using \\(\\text{Var}(\\bar{x}) = \\sigma^2/n\\) from Chapter 4.3. Plugging in sample variances gives the Welch denominator. Welch's degrees of freedom come from the Satterthwaite approximation, which matches the variance of that estimated SE to a chi-square distribution:</p>
<div class="math-box" data-say="The Satterthwaite formula approximates the degrees of freedom for Welch's test from each group's variance and size.">$$df \\approx \\frac{\\left(\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}\\right)^2}{\\frac{(s_1^2/n_1)^2}{n_1 - 1} + \\frac{(s_2^2/n_2)^2}{n_2 - 1}}$$</div>
<p><b>Student's version</b> assumes \\(\\sigma_1 = \\sigma_2\\) and estimates that common variance with the pooled variance, a weighted average of \\(s_1^2\\) and \\(s_2^2\\) weighted by their degrees of freedom, with \\(df = n_1 + n_2 - 2\\).</p>
<p><b>Why pairing helps.</b> With paired data, analyze differences \\(d_i = x_{i,\\text{after}} - x_{i,\\text{before}}\\). Their variance is</p>
<div class="math-box" data-say="The variance of paired differences is the sum of the two variances minus twice their covariance, so correlated scores shrink it.">$$\\text{Var}(d) = \\sigma_1^2 + \\sigma_2^2 - 2\\,\\text{Cov}(x_1, x_2)$$</div>
<p>When the same students' scores are positively correlated, the covariance term shrinks the variance, so the paired test is more powerful than treating the two time points as independent groups. Ignoring the pairing would also be wrong, because the independence assumption is violated.</p>`,
defend:[
{q:`Why did you use Welch's t-test instead of Student's?`,a:`Welch's test doesn't assume equal population variances. When variances are equal it loses almost nothing, and when they differ (especially with unequal group sizes) Student's test can have a badly wrong false-positive rate. Testing for equal variances first and then choosing isn't recommended, so Welch is a sensible default (and R's).`},
{q:`Why did you report Cohen's d as well as the p-value?`,a:`The p-value depends on sample size: a trivial difference becomes significant with a large n. Cohen's d expresses the difference in standard-deviation units, independent of n, so readers can judge practical importance and compare with other studies.`},
{q:`Why a paired test for your pre-post data?`,a:`The same students were measured twice, so the scores are correlated. Analyzing within-student differences removes stable between-student variation, since Var(d) = σ₁² + σ₂² − 2Cov, which increases power. An independent-groups test would also violate the independence assumption.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 6: "Independent samples."',
next:['6.5 Errors and multiple comparisons','6-5-errors.html']
});
