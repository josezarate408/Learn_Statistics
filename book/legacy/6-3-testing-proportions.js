Lesson({
id:'6.3', level:6, topic:'Hypothesis testing', title:'Testing proportions',
question:'Did more CRMHL students seek help, or could the gap be chance?',
intro:`<p>In the CRMHL sample, 38.9% of program students sought help, compared with 24.6% of control students. Hypothesis tests for proportions ask whether a gap like that is bigger than sampling noise would produce. In this lab you'll set the two groups' sample rates and sizes and watch the test statistic and p-value respond.</p>`,
predict:{q:'38.9% vs. 24.6%, with about 280 students per group. If the program did nothing, how often would a gap this large appear by chance?',options:['Often: p > 0.05','Rarely: p < 0.001'],answer:1,
 go:'Start with 38.9% vs. 24.6% and 280 per group. Then shrink the groups to 30 each (about one school per group) with the same rates.',
 reveal:'With 280 per group the gap is about 3.7 standard errors, p ≈ 0.0003. With 30 per group the same percentages give p ≈ 0.23: a school-sized sample can\'t distinguish a 14-point gap from chance.'},
lab(el,A){
 const st=A.state; st.p1=st.p1??0.389; st.p2=st.p2??0.246; st.n=st.n||280;
 const svg=A.svg(el,230,'Standard normal curve under the null with the observed z and two-tailed p-value shaded');
 const set=A.stats(el,[{id:'d',label:'Gap (p̂₁ − p̂₂)'},{id:'se',label:'Pooled SE'},{id:'z',label:'z'},{id:'p',label:'Two-tailed p',color:'var(--a)'}]);
 const calc=()=>{const pp=(st.p1+st.p2)/2,se=Math.sqrt(pp*(1-pp)*(2/st.n)),z=(st.p1-st.p2)/se;return{se,z,p:2*(1-A.S.pnorm(Math.abs(z)))}};
 const draw=w=>{const {z}=calc(),x=A.D.scale(-5,5,24,w-14),y=v=>190-380*v,az=Math.min(5,Math.abs(z));
  const sh=(a,b)=>{let d=`M${x(a)},190`;for(let i=0;i<=60;i++){const v=a+(b-a)*i/60;d+=` L${x(v)},${y(A.S.dnorm(v))}`}return`<path d="${d} L${x(b)},190 Z" fill="var(--a)" opacity=".5"/>`};
  let p='';for(let i=0;i<=160;i++){const v=-5+10*i/160;p+=(i?' L':'M')+x(v)+','+y(A.S.dnorm(v))}
  svg.innerHTML=A.D.axis(x,-5,5,1,192,w,'z if the program had no effect')+sh(-5,-az)+sh(az,5)+`<path d="${p}" fill="none" stroke="var(--b)" stroke-width="3"/>`+A.D.vline(x(Math.max(-5,Math.min(5,z))),30,190,'var(--ink)','observed z',false,24);};
 const re=A.resize(svg,draw);
 const upd=()=>{const {se,z,p}=calc();set('d',(100*(st.p1-st.p2)).toFixed(1)+' points');set('se',se.toFixed(4));set('z',z.toFixed(2));set('p',p<0.0001?'< 0.0001':p.toFixed(4));re();st.moves=(st.moves||0)+1;if(st.n<=40)st.small=1;A.save();if(st.small&&st.moves>=3)A.done();};
 A.slider(el,{id:'p1',label:'CRMHL share who sought help',min:0.05,max:0.8,step:0.005,value:st.p1,fmt:v=>(100*v).toFixed(1)+'%',on:v=>{st.p1=v;upd()}});
 A.slider(el,{id:'p2',label:'Control share who sought help',min:0.05,max:0.8,step:0.005,value:st.p2,fmt:v=>(100*v).toFixed(1)+'%',on:v=>{st.p2=v;upd()}});
 A.slider(el,{id:'n',label:'Students per group',min:10,max:1000,step:5,value:st.n,on:v=>{st.n=v;upd()}});
 upd();
},
mathTitle:'z-tests for one and two proportions',
math:`<p><b>One proportion against a target.</b> Suppose past district records suggest 25% of students seek help. Test \\(H_0: p = 0.25\\). Under \\(H_0\\), the standard error uses the hypothesized value \\(p_0\\):</p>
<div class="math-box" data-say="z equals p-hat minus p-zero, divided by the square root of p-zero times 1 minus p-zero over n.">$$z = \\frac{\\hat{p} - p_0}{\\sqrt{p_0(1-p_0)/n}}$$</div>
<p>With \\(\\hat{p} = 179/564 = 0.317\\): \\(z = (0.317 - 0.25)/\\sqrt{0.25 \\times 0.75/564} = 3.70\\), two-tailed \\(p = 0.0002\\).</p>
<p><b>Two proportions.</b> Test \\(H_0: p_1 = p_2\\). If the null is true, both groups share one rate, estimated by pooling:</p>
<div class="math-box" data-say="The pooled proportion is the total successes over the total sample size.">$$\\hat{p} = \\frac{x_1 + x_2}{n_1 + n_2}$$</div>
<div class="math-box" data-say="z equals the difference in sample proportions divided by the pooled standard error.">$$z = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}(1-\\hat{p})\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}$$</div>
<p>CRMHL: 110/283 = 0.389; control: 69/281 = 0.246; pooled \\(\\hat{p} = 179/564 = 0.317\\). SE = \\(\\sqrt{0.317 \\times 0.683 \\times (1/283 + 1/281)} = 0.0392\\), so \\(z = 0.143/0.0392 = 3.65\\) and \\(p = 0.0003\\).</p>
<p>As with intervals (Chapter 5.3), proportions use the normal curve rather than t: under \\(H_0\\) the spread is determined by the proportion. The approximation needs roughly 10 or more successes and failures in each group; otherwise use an exact test (<code>binom.test()</code> or <code>fisher.test()</code>).</p>`,
derive:`<p><b>Why the z-test and the chi-square test agree.</b> R's <code>prop.test()</code> reports a chi-square statistic, not z. For two groups they're the same test: \\(\\chi^2 = z^2\\). Here \\(3.65^2 = 13.3\\), which is the X-squared that <code>prop.test(c(110, 69), c(283, 281), correct = FALSE)</code> prints.</p>
<p>To see why, write the 2×2 table's expected counts under \\(H_0\\): \\(E_{1} = n_1\\hat{p}\\) successes in group 1, and so on. Pearson's statistic sums \\((O - E)^2/E\\) over the four cells. Each successes cell deviates from its expectation by the same amount, \\(\\pm\\frac{n_1 n_2}{n_1+n_2}(\\hat{p}_1 - \\hat{p}_2)\\), and the same is true for the failure cells. Adding the four terms and simplifying gives</p>
<div class="math-box" data-say="The chi-square statistic for a 2 by 2 table equals the squared difference in proportions divided by the pooled variance times the sum of 1 over n1 and 1 over n2, which is z squared.">$$\\chi^2 = \\frac{(\\hat{p}_1 - \\hat{p}_2)^2}{\\hat{p}(1-\\hat{p})\\left(\\frac{1}{n_1}+\\frac{1}{n_2}\\right)} = z^2$$</div>
<p>A chi-square with 1 df is the square of a standard normal, so the p-values are identical. Chapter 11.1 extends the chi-square test to tables larger than 2×2.</p>`,
r:{code:String.raw`
# One proportion: 179 of 564 sought help. Does the rate differ from 25%?
x <- 179; n <- 564; p0 <- 0.25
p_hat <- x / n
z <- (p_hat - p0) / sqrt(p0 * (1 - p0) / n)
round(c(p_hat = p_hat, z = z, p = 2 * pnorm(-abs(z))), 4)
prop.test(x, n, p = p0, correct = FALSE)$p.value   # same test
binom.test(x, n, p = p0)$p.value                   # exact test

# Two proportions: CRMHL 110/283 vs control 69/281
x1 <- 110; n1 <- 283; x2 <- 69; n2 <- 281
pool <- (x1 + x2) / (n1 + n2)
se <- sqrt(pool * (1 - pool) * (1 / n1 + 1 / n2))
z2 <- (x1 / n1 - x2 / n2) / se
round(c(diff = x1 / n1 - x2 / n2, se = se, z = z2, p = 2 * pnorm(-abs(z2))), 4)
prop.test(c(x1, x2), c(n1, n2), correct = FALSE)
`, expected:""},
task:'Check that the X-squared value printed by <code>prop.test()</code> equals <code>z2^2</code>.',
terms:[['One-proportion test','Compares a sample proportion with a target value p₀.'],['Two-proportion test','Tests whether two groups share the same underlying rate.'],['Pooled proportion','All successes divided by all students, the common rate assumed under H₀.'],['Exact test','A test computed from the binomial (or hypergeometric) distribution instead of the normal approximation.'],['Continuity correction','A small adjustment some software applies to the z-test; correct = FALSE turns it off.']],
r2:{title:'Help-seeking: program vs. control, overall and by subgroup', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>You'll run the two-proportion test for the program effect on actual help-seeking, check it against a chi-square test on the 2×2 table, test the overall rate against a 25% benchmark, and look at the effect within each grade, where samples are smaller.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")
d <- survey |> filter(!is.na(sought_help))

# 1. The 2x2 table
tab <- table(condition = d$condition, sought_help = d$sought_help)
tab
prop.table(tab, 1) |> round(3)

# 2. Two-proportion test and the equivalent chi-square test
prop.test(tab[, "1"], rowSums(tab), correct = FALSE)
chisq.test(tab, correct = FALSE)$statistic

# 3. One-proportion test against a 25% benchmark
binom.test(sum(d$sought_help), nrow(d), p = 0.25)$p.value

# 4. Within each grade (smaller samples)
by_grade <- d |> group_by(grade, condition) |>
  summarise(x = sum(sought_help), n = n(), .groups = "drop")
by_grade |> group_by(grade) |>
  summarise(crmhl = x[condition == "CRMHL"] / n[condition == "CRMHL"],
            control = x[condition == "control"] / n[condition == "control"],
            p = prop.test(x, n, correct = FALSE)$p.value) |>
  mutate(across(crmhl:p, ~ round(.x, 3)))

ggplot(by_grade, aes(factor(grade), x / n, fill = condition)) +
  geom_col(position = "dodge") +
  geom_text(aes(label = paste0(x, "/", n)), position = position_dodge(0.9), vjust = -0.3, size = 3) +
  labs(x = "Grade", y = "Share who sought help", fill = NULL,
       title = "Help-seeking by grade and condition") +
  theme_minimal()
`, expected2:"", plots:[],
task:'Run the two-proportion test separately for first-generation and continuing-generation students. Is the program effect significant in both?'},
practice(R,S){
 const t=R.int(0,2);
 if(t===0){const n=R.pick([100,200,400,564]),p0=R.pick([0.2,0.25,0.3]),x=Math.round(n*(p0+R.int(-6,8)/100)),ph=x/n,z=(ph-p0)/Math.sqrt(p0*(1-p0)/n);return{q:`<p>${x} of ${n} students sought help. Test \\(H_0: p = ${p0}\\). What is z? Two decimals.</p>`,a:+z.toFixed(2),tol:0.011,hint:'can be negative',sol:`<b>${z.toFixed(2)}.</b> p̂ = ${ph.toFixed(4)}; SE = √(${p0} × ${1-p0}/${n}) = ${Math.sqrt(p0*(1-p0)/n).toFixed(4)}; z = (${ph.toFixed(4)} − ${p0})/SE.`}}
 if(t===1){const n1=R.pick([50,100,150,200]),n2=n1,x1=R.int(Math.round(n1*.2),Math.round(n1*.5)),x2=R.int(Math.round(n2*.15),Math.round(n2*.4)),pp=(x1+x2)/(n1+n2),se=Math.sqrt(pp*(1-pp)*(1/n1+1/n2)),z=(x1/n1-x2/n2)/se;return{q:`<p>Group 1: ${x1}/${n1}; group 2: ${x2}/${n2}. What is the pooled z statistic? Two decimals.</p>`,a:+z.toFixed(2),tol:0.011,hint:'can be negative',sol:`<b>${z.toFixed(2)}.</b> Pooled p̂ = ${x1+x2}/${n1+n2} = ${pp.toFixed(4)}; SE = ${se.toFixed(4)}; z = (${(x1/n1).toFixed(4)} − ${(x2/n2).toFixed(4)})/SE.`}}
 const z=+(R.int(150,380)/100).toFixed(2);return{q:`<p>A two-proportion test gives z = ${z}. What chi-square value will <code>prop.test()</code> report? Two decimals.</p>`,a:+(z*z).toFixed(2),tol:0.011,hint:'two decimals',sol:`<b>${(z*z).toFixed(2)}.</b> For a 2×2 table, χ² = z².`};
},
chapterTitle:'Hypothesis testing with proportions',
chapter:`<p>Many of the most important outcomes are yes/no. Did the student seek help? Did the patient recover? Did the user click? The hypothesis-testing logic from Chapters 6.1 and 6.2 applies directly; only the standard error changes.</p>

<h3>One proportion against a benchmark</h3>
<p>Suppose district records from earlier years suggest about 25% of students seek help in a school year. In the CRMHL sample, 179 of 564 (31.7%) did. Is that higher than 25%, or could a sample of 564 from a 25% population land at 31.7% by chance?</p>
<p>Assume \\(H_0: p = 0.25\\). Under that assumption, sample proportions from 564 students vary with a standard error of \\(\\sqrt{0.25 \\times 0.75/564} = 0.018\\). The observed 0.317 is 3.7 standard errors above 0.25, giving p = 0.0002. This sample's help-seeking rate is very unlikely to come from a 25% population. (Whether the benchmark itself is trustworthy is a separate question.)</p>

<h3>Comparing two groups</h3>
<p>The question that matters for the study is whether the program changed help-seeking. Under the null hypothesis, both conditions share one rate, so you estimate it by <b>pooling</b> all students: 179/564 = 0.317. The standard error of the difference uses that pooled rate.</p>
<div class="example"><b>Worked example</b>CRMHL: 110 of 283 sought help (38.9%). Control: 69 of 281 (24.6%). The 14.3-point gap divided by its pooled standard error (0.039) gives z = 3.65, p = 0.0003. The 95% confidence interval for the difference is 6.7 to 21.9 percentage points. If the program had no effect, a gap this large would almost never appear by chance.</div>
<p>That supports a program effect, but remember the design: schools, not students, were assigned to conditions, so students within a school aren't independent. The z-test treats all 564 students as independent and overstates the precision. Chapter 12.1 shows how multilevel models handle this. For now, treat the p-value as optimistic.</p>

<h3>Small samples</h3>
<p>The normal approximation works when each group has at least about 10 successes and 10 failures. In smaller samples, use an exact test: <code>binom.test()</code> for one proportion, <code>fisher.test()</code> for two. And expect little power: in the simulation, the same 14-point gap with 30 students per group gave p ≈ 0.23. Within each grade of the CRMHL sample (about 90 students per group), the gap is significant in grades 7 and 8 but not in grade 6, where it is only 6 points.</p>

<h3>Proportions and chi-square</h3>
<p>R's <code>prop.test()</code> reports "X-squared" instead of z. For two groups, \\(\\chi^2 = z^2\\) and the p-values match exactly. The chi-square version generalizes to more than two groups or outcomes (Chapter 11.1).</p>
<div class="summary"><b>Key points</b><ul><li>One proportion: z = (p̂ − p₀)/√(p₀(1 − p₀)/n).</li><li>Two proportions: pool the groups under H₀ and divide the gap by the pooled SE.</li><li>Use exact tests when successes or failures are few.</li><li>For two groups, prop.test()'s χ² is z²; same test, same p-value.</li><li>Clustered designs make simple tests overconfident.</li></ul></div>`,
//@@story
story:{title:'Episode 21: Did more students reach out?', panels:[
 {bg:'office', board:'', chars:[{who:'rivera', x:85, mood:'excited', pose:'clipboard', say:'39% of CRMHL students sought help, versus 25% in control schools.'},{who:'santos', x:240, mood:'happy', flip:true}]},
 {bg:'class', board:'110/283 vs 69/281', chars:[{who:'mateo', x:85, mood:'think', say:'Could a 14-point gap happen by chance?'},{who:'linh', x:240, mood:'excited', flip:true, pose:'point', say:'Two-proportion test!'}]},
 {bg:'class', board:'z = 3.65, p = 0.0003', chars:[{who:'linh', x:85, mood:'happy', say:'Almost never, if the program did nothing.'},{who:'amara', x:240, mood:'excited', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Under H₀ both groups share one rate, so pool them for the standard error.'}]}
]},
pictures:[
 {at:'Comparing two groups</h3>', svg:'<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two groups of 20 stick figures: about 8 highlighted in the CRMHL group, about 5 in the control group."><rect width="320" height="170" fill="#f3f7ff"/>'+[0,1].map(function(g){return Array.from({length:20},function(_,i){var x=(g?175:20)+(i%5)*26,y=30+Math.floor(i/5)*30,on=i<(g?5:8);return '<circle cx="'+x+'" cy="'+y+'" r="7" fill="'+(on?(g?'#2f6fe0':'#e8643c'):'#cfd8dc')+'"/><rect x="'+(x-6)+'" y="'+(y+8)+'" width="12" height="12" rx="3" fill="'+(on?(g?'#2f6fe0':'#e8643c'):'#cfd8dc')+'"/>'}).join('')}).join('')+'<text x="72" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#e8643c">CRMHL: 39%</text><text x="227" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#2f6fe0">control: 25%</text></svg>', caption:'About 8 in 20 CRMHL students sought help, versus about 5 in 20 in control schools.'},
 {at:'Small samples</h3>', tip:'Fewer than about 10 yeses or 10 noes in a group? Switch to an exact test: binom.test() or fisher.test().'}
],
challenges:[
 {title:'Two-proportion test', who:'linh', mood:'excited', ask:'Run the test for the program effect on help-seeking.',
  task:'<p><code>prop.test()</code> takes the counts of yeses and the group sizes.</p>',
  starter:String.raw`
res <- prop.test(x = c(110, 69), n = c(283, ___), correct = FALSE)
res
p_two <- res$p.value
`, solution:String.raw`
res <- prop.test(x = c(110, 69), n = c(283, 281), correct = FALSE)
res
p_two <- res$p.value
`, check:String.raw`
if (!exists("p_two") || abs(p_two - prop.test(c(110, 69), c(283, 281), correct = FALSE)$p.value) > 1e-12) "The control group had 281 students." else TRUE
`, hint:'281 control students answered.', win:'p ≈ 0.0003, with a 95% CI for the gap of about 7 to 22 points.'},
 {title:'The pooled z by hand', who:'mateo', mood:'think', ask:'Where does that number come from?',
  task:'<p>Pool the groups for the SE, then divide the gap by it. Check that z² matches X-squared.</p>',
  starter:String.raw`
x1 <- 110; n1 <- 283; x2 <- 69; n2 <- 281
pool <- (x1 + x2) / (n1 + ___)
se <- sqrt(pool * (1 - pool) * (1 / n1 + 1 / n2))
z <- (x1 / n1 - x2 / n2) / se
round(c(z = z, z_squared = z^2), 3)
`, solution:String.raw`
x1 <- 110; n1 <- 283; x2 <- 69; n2 <- 281
pool <- (x1 + x2) / (n1 + n2)
se <- sqrt(pool * (1 - pool) * (1 / n1 + 1 / n2))
z <- (x1 / n1 - x2 / n2) / se
round(c(z = z, z_squared = z^2), 3)
`, check:String.raw`
if (!exists("pool") || abs(pool - 179/564) > 1e-12) "Pool: all successes over all students, n1 + n2." else TRUE
`, hint:'All students: <code>n1 + n2</code>.', win:'z = 3.65 and z² = 13.3, the same X-squared prop.test reported.'},
 {title:'Against the 25% benchmark', who:'santos', mood:'think', ask:'Is our overall 32% higher than the old 25% district rate?',
  task:'<p><code>binom.test()</code> gives an exact test of one proportion against a target.</p>',
  starter:String.raw`
res <- binom.test(179, 564, p = ___)
round(c(p_hat = unname(res$estimate), p_value = res$p.value), 4)
round(res$conf.int, 3)
`, solution:String.raw`
res <- binom.test(179, 564, p = 0.25)
round(c(p_hat = unname(res$estimate), p_value = res$p.value), 4)
round(res$conf.int, 3)
`, check:String.raw`
if (!exists("res") || res$null.value != 0.25) "Test against p = 0.25." else TRUE
`, hint:'25% as a proportion.', win:'p < 0.001: this sample\'s rate is clearly above 25%.'}
],
//@@end
//@@comic
comic:[{"cap": "District records say about 25% of students seek help in a year.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "pose": "clipboard", "say": "Our sample: 179 of 564, or 31.7%. Higher than usual, or just chance?", "x": 85}, {"who": "linh", "mood": "smile", "say": "Same test logic as means. Only the standard error changes.", "x": 240, "flip": true}]}, {"cap": "One proportion against a target.", "w": 2, "board": "<div class=\"math-box\">$$z = \\frac{\\hat{p} - p_0}{\\sqrt{p_0(1-p_0)/n}}$$</div>\nUnder H₀ the SE uses the hypothesized p₀.", "bg": "#ffffff"}, {"bg": "class", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "SE = √(0.25 × 0.75/564) = 0.018. z = (0.317 − 0.25)/0.018 = 3.70!", "x": 85}, {"who": "linh", "mood": "think", "say": "Two-tailed p = 0.0002. Very unlikely from a 25% population. Whether the benchmark is trustworthy is a separate question.", "x": 240, "flip": true}]}, {"pic": 0, "w": 2}, {"cap": "Two proportions: pool under H₀.", "w": 2, "board": "<div class=\"math-box\">$$\\hat{p} = \\frac{x_1 + x_2}{n_1 + n_2}$$</div>\n<div class=\"math-box\">$$z = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}(1-\\hat{p})\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}$$</div>\nIf H₀ is true, both groups share one rate.", "bg": "#ffffff"}, {"cap": "Did the program change help-seeking?", "bg": "class", "boardText": "110/283 vs 69/281", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "CRMHL 0.389, control 0.246. Pooled 179/564 = 0.317.", "x": 85}, {"who": "amara", "mood": "excited", "say": "SE = √(0.317 × 0.683 × (1/283 + 1/281)) = 0.0392. z = 0.143/0.0392 = 3.65, p = 0.0003!", "x": 240, "flip": true}]}, {"bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "smile", "say": "And the 95% CI for the difference: 6.7 to 21.9 percentage points.", "x": 160}]}, {"bg": "office", "w": 2, "sfx": "BUT...", "chars": [{"who": "rivera", "mood": "worried", "say": "Schools were assigned, not students. Classmates aren't independent, so this z-test is overconfident. Treat the p-value as optimistic (Chapter 12.1).", "x": 160}]}, {"cap": "Why prop.test() says χ² instead of z.", "w": 2, "board": "<p>For a 2×2 table, Pearson's χ² simplifies to:\n<div class=\"math-box\">$$\\chi^2 = \\frac{(\\hat{p}_1 - \\hat{p}_2)^2}{\\hat{p}(1-\\hat{p})\\left(\\frac{1}{n_1}+\\frac{1}{n_2}\\right)} = z^2$$</div>\n3.65² = 13.3. Same test, same p-value.</p>", "bg": "#ffffff"}, {"pic": 1, "w": 2}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "What if a group is tiny?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "smile", "say": "Fewer than ~10 successes or failures? binom.test() or fisher.test().", "x": 160}]}, {"cap": "Small samples, little power.", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "worried", "say": "The same 14-point gap with 30 per group: p ≈ 0.23. In grade 6, the gap is just 6 points and not significant.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Proportions use z, because the SD comes from p itself!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Under H₀: p₁ = p₂, the standard error uses:',o:['Each group\'s own p̂','The pooled proportion','0.5'],a:1,w:'If the null is true, both groups share one rate, best estimated by pooling.'},
 {q:'A two-proportion z-test gives z = 2. prop.test() reports X-squared =',o:['2','4','1.41'],a:1,w:'χ² = z².'},
 {q:'Group sizes of 12 with 2 and 7 successes. Which test?',o:['z-test','fisher.test()','t-test'],a:1,w:'Too few successes for the normal approximation; use an exact test.'}],
defend:[
{q:'Report the program\'s effect on help-seeking.',a:'38.9% of CRMHL students (110/283) and 24.6% of control students (69/281) sought help, a difference of 14.3 percentage points, 95% CI [6.7, 21.9], z = 3.65, p < .001. Because schools were randomized, this student-level test overstates precision; a multilevel model is the appropriate confirmatory analysis.'},
{q:'Why does the test use the pooled proportion but the confidence interval doesn\'t?',a:'The test asks what would happen if H₀ were true, and under H₀ the groups share one rate, so pooling estimates it best. The interval estimates the actual difference without assuming H₀, so it uses each group\'s own proportion for the SE.'}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 6: "Hypothesis testing with proportions."',
next:['6.4 Independent samples','6-4-independent-samples.html']
});
