Lesson({
id:'6.2', level:6, topic:'Hypothesis testing', title:'Two-tailed and one-tailed tests',
question:'Do students average 8 hours of sleep, and does it matter which direction I ask about?',
intro:`<p>A district wellness plan sets a goal: students should average 8 hours of sleep. The CRMHL sample averages 7.91. Is that evidence the district falls short, or just sampling noise? A <b>one-sample t-test</b> answers that. You'll also face a choice: test for a difference in <i>either</i> direction (two-tailed) or only in one direction (one-tailed). In this lab you'll see how that choice changes the p-value, and why it must be made before looking at the data.</p>`,
predict:{q:'a two-tailed test gives p = 0.075. The one-tailed test in the direction the data point gives:',options:['About the same p','Half of it, p ≈ 0.038','Double it, p ≈ 0.15'],answer:1,
 go:'Pick each tail type and watch the shaded area. Move the sample mean and n to see when the result crosses α = 0.05.',
 reveal:'A one-tailed test puts the whole 5% rejection region on one side, so when the data fall on that side, the p-value is half the two-tailed one. Here that flips the decision from "not significant" to "significant." That\'s exactly why you must choose the direction before seeing the data.'},
lab(el,A){
 const st=A.state; st.tail=st.tail??0; st.m=st.m??7.91; st.n=st.n||600; const s=1.19, mu0=8;
 const chips=A.div(el,'chips'); const svg=A.svg(el,240,'t distribution under the null hypothesis with the p-value area shaded');
 const set=A.stats(el,[{id:'t',label:'t statistic'},{id:'p',label:'p-value',color:'var(--a)'},{id:'dec',label:'Decision at α = 0.05'}]);
 const names=['Two-tailed: ≠ 8','One-tailed: < 8','One-tailed: > 8'];
 const dt=(x,df)=>Math.exp(A.S.lgamma((df+1)/2)-A.S.lgamma(df/2))/Math.sqrt(df*Math.PI)*Math.pow(1+x*x/df,-(df+1)/2);
 const calc=()=>{const df=st.n-1,t=(st.m-mu0)/(s/Math.sqrt(st.n)),pl=A.S.pt(t,df),p=st.tail===0?2*Math.min(pl,1-pl):st.tail===1?pl:1-pl;return{df,t,p}};
 const draw=w=>{const {df,t}=calc(),x=A.D.scale(-4.5,4.5,24,w-14),y=v=>200-420*v,crit=st.tail===0?A.S.qt(0.975,df):A.S.qt(0.95,df);
  const shade=(a,b,col,op)=>{let d=`M${x(a)},200`;for(let i=0;i<=80;i++){const v=a+(b-a)*i/80;d+=` L${x(v)},${y(dt(v,df))}`}return`<path d="${d} L${x(b)},200 Z" fill="${col}" opacity="${op}"/>`};
  let h=A.D.axis(x,-4,4,1,202,w,'t under H₀ (true mean = 8)');
  const tt=Math.max(-4.5,Math.min(4.5,t)),at=Math.abs(tt);
  if(st.tail===0){h+=shade(-4.5,-crit,'var(--bad)',.15)+shade(crit,4.5,'var(--bad)',.15)+shade(-4.5,-at,'var(--a)',.5)+shade(at,4.5,'var(--a)',.5)}
  else if(st.tail===1){h+=shade(-4.5,-crit,'var(--bad)',.15)+shade(-4.5,tt,'var(--a)',.5)}else{h+=shade(crit,4.5,'var(--bad)',.15)+shade(tt,4.5,'var(--a)',.5)}
  let p='';for(let i=0;i<=160;i++){const v=-4.5+9*i/160;p+=(i?' L':'M')+x(v)+','+y(dt(v,df))}
  h+=`<path d="${p}" fill="none" stroke="var(--b)" stroke-width="3"/>`+A.D.vline(x(tt),30,200,'var(--ink)','observed t',false,24);svg.innerHTML=h;};
 const re=A.resize(svg,draw);
 const upd=()=>{const {t,p}=calc();set('t',t.toFixed(2));set('p',p<0.0001?'< 0.0001':p.toFixed(4));set('dec',p<0.05?'Reject H₀':'Don\'t reject H₀');
  chips.innerHTML=names.map((n,i)=>`<button data-t="${i}" class="${i===st.tail?'ok':''}">${n}</button>`).join('');
  chips.querySelectorAll('button').forEach(b=>b.onclick=()=>{st.tail=+b.dataset.t;upd()});re();st.seen=st.seen||{};st.seen[st.tail]=1;A.save();if(Object.keys(st.seen).length>=3)A.done();};
 A.slider(el,{id:'m',label:'Sample mean (hours)',min:7.5,max:8.5,step:0.01,value:st.m,fmt:v=>v.toFixed(2),on:v=>{st.m=v;upd()}});
 A.slider(el,{id:'n',label:'Sample size n (s = 1.19)',min:5,max:1000,step:5,value:st.n,on:v=>{st.n=v;upd()}});
 upd();
},
mathTitle:'The one-sample t-test, two ways',
math:`<p>The hypotheses compare the unknown population mean \\(\\mu\\) with a target value \\(\\mu_0\\) (here 8 hours):</p>
<ul class="steps"><li><b>Two-tailed:</b> \\(H_0: \\mu = 8\\) vs. \\(H_1: \\mu \\ne 8\\). Any difference counts.</li>
<li><b>One-tailed (left):</b> \\(H_0: \\mu \\ge 8\\) vs. \\(H_1: \\mu < 8\\). Only a shortfall counts.</li>
<li><b>One-tailed (right):</b> \\(H_0: \\mu \\le 8\\) vs. \\(H_1: \\mu > 8\\).</li></ul>
<p>The test statistic is the same in every case: how many standard errors the sample mean is from \\(\\mu_0\\).</p>
<div class="math-box" data-say="t equals x-bar minus mu-zero, divided by s over root n, with n minus 1 degrees of freedom.">$$t = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}, \\qquad df = n - 1$$</div>
<p>Only the p-value changes. With \\(T\\) a t-distributed variable with \\(n-1\\) df:</p>
<div class="math-box" data-say="Two-tailed p is twice the area beyond the absolute value of t. Left-tailed p is the area below t. Right-tailed p is the area above t.">$$p_{\\text{two}} = 2P(T \\ge |t|), \\qquad p_{\\text{left}} = P(T \\le t), \\qquad p_{\\text{right}} = P(T \\ge t)$$</div>
<p>In R: <code>2 * pt(-abs(t), df)</code>, <code>pt(t, df)</code> and <code>pt(t, df, lower.tail = FALSE)</code>; or <code>t.test(x, mu = 8, alternative = "two.sided")</code>, <code>"less"</code> or <code>"greater"</code>.</p>
<p><b>Critical values</b> at \\(\\alpha = 0.05\\): two-tailed tests reject when \\(|t| > t_{.975}\\) (about 1.96 for large df); one-tailed tests reject when \\(t\\) passes \\(t_{.95}\\) (about 1.645) on the chosen side.</p>
<p>Worked example: \\(\\bar{x} = 7.914\\), \\(s = 1.185\\), \\(n = 600\\). SE = \\(1.185/\\sqrt{600} = 0.0484\\), so \\(t = (7.914 - 8)/0.0484 = -1.78\\) with 599 df. Two-tailed \\(p = 0.075\\); left-tailed \\(p = 0.038\\).</p>`,
derive:`<p><b>Why the one-tailed p is half the two-tailed p.</b> The t-distribution is symmetric around 0, so the area beyond \\(-|t|\\) equals the area beyond \\(+|t|\\):</p>
<div class="math-box" data-say="By symmetry, the two-tailed p-value is twice the area in one tail.">$$P(T \\le -|t|) = P(T \\ge |t|) \\;\\Rightarrow\\; p_{\\text{two}} = 2\\,P(T \\le -|t|)$$</div>
<p>If the data fall on the side named by \\(H_1\\), the one-tailed p is that single tail, \\(p_{\\text{one}} = p_{\\text{two}}/2\\). If they fall on the <i>other</i> side, the one-tailed p is \\(1 - p_{\\text{two}}/2\\), which is large: a one-tailed test can never detect an effect in the unexpected direction.</p>
<p><b>Why choosing after seeing the data breaks α.</b> Suppose you look first and then pick the tail the data point toward, testing at 0.05. You'll reject whenever either tail exceeds the one-sided cutoff, so the false-positive rate is</p>
<div class="math-box" data-say="Picking the tail after looking doubles the false-positive rate to 10 percent.">$$P(T > t_{.95}) + P(T < -t_{.95}) = 0.05 + 0.05 = 0.10$$</div>
<p>double the 5% you claimed. A one-tailed test is only valid when the direction was fixed in advance, ideally written in a preregistration.</p>`,
r:{code:String.raw`
# Do students average 8 hours? A small sample of 12
sleep <- c(7.1, 8.4, 6.9, 7.6, 8.0, 7.2, 6.5, 8.8, 7.4, 7.9, 6.8, 7.7)
n <- length(sleep); m <- mean(sleep); s <- sd(sleep)
t_stat <- (m - 8) / (s / sqrt(n))
round(c(mean = m, sd = s, t = t_stat, df = n - 1), 3)

# p-values by hand
round(c(two_tailed = 2 * pt(-abs(t_stat), n - 1),
        less       = pt(t_stat, n - 1),
        greater    = pt(t_stat, n - 1, lower.tail = FALSE)), 4)

# The same with t.test()
t.test(sleep, mu = 8)$p.value
t.test(sleep, mu = 8, alternative = "less")$p.value

# Critical values at alpha = 0.05 with 11 df
round(c(two_tailed = qt(0.975, 11), one_tailed = qt(0.95, 11)), 3)
`, expected:""},
task:'Run <code>t.test(sleep, mu = 8, alternative = "greater")</code>. Why is that p-value so large?',
terms:[['Null hypothesis H₀','The default claim being tested, such as "the mean is 8 hours."'],['Alternative hypothesis H₁','What you conclude if the data are surprising under H₀.'],['Two-tailed test','Counts surprising results in either direction.'],['One-tailed test','Counts surprising results in only one, pre-specified direction.'],['Critical value','The cutoff for the test statistic beyond which you reject H₀.'],['Significance level α','The false-positive rate you accept, usually 0.05.']],
r2:{title:'Testing the 8-hour sleep goal in the CRMHL sample', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>You'll test the whole sample against the 8-hour goal both ways, then run the test in each school, where samples are small. You'll see one decision flip with the choice of tail, and many schools where a small sample simply can't tell.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")
x <- survey$sleep_hrs

# 1. Whole sample, by hand and with t.test()
n <- length(x); se <- sd(x) / sqrt(n); t_stat <- (mean(x) - 8) / se
round(c(mean = mean(x), se = se, t = t_stat), 4)
round(c(two_tailed = t.test(x, mu = 8)$p.value,
        one_tailed_less = t.test(x, mu = 8, alternative = "less")$p.value), 4)
round(t.test(x, mu = 8)$conf.int, 3)

# 2. School by school: small samples
by_school <- survey |> group_by(school_id) |>
  summarise(n = n(), mean = mean(sleep_hrs),
            t = (mean - 8) / (sd(sleep_hrs) / sqrt(n)),
            p_two = t.test(sleep_hrs, mu = 8)$p.value, .groups = "drop")
by_school |> arrange(p_two) |> head(5) |> mutate(across(mean:p_two, ~ round(.x, 3)))
sum(by_school$p_two < 0.05)

# 3. Where does the whole-sample t fall on the null distribution?
grid <- data.frame(t = seq(-4, 4, by = 0.01))
grid$density <- dt(grid$t, df = n - 1)
ggplot(grid, aes(t, density)) +
  geom_area(data = subset(grid, t <= t_stat), fill = "#0b7fab", alpha = 0.5) +
  geom_area(data = subset(grid, t >= -t_stat), fill = "#0b7fab", alpha = 0.2) +
  geom_line(linewidth = 1) +
  geom_vline(xintercept = t_stat, linetype = 2) +
  labs(x = "t under H0: mean sleep = 8 hours", y = "Density",
       title = "Dark area: one-tailed p; both areas: two-tailed p") +
  theme_minimal()
`, expected2:"", plots:[],
task:'Test whether students sleep more than 7.5 hours on average (<code>mu = 7.5, alternative = "greater"</code>). Write one sentence reporting it.'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const n=R.int(10,60),m=+(R.int(700,860)/100).toFixed(2),s=+(R.int(80,150)/100).toFixed(2),tv=(m-8)/(s/Math.sqrt(n));return{q:`<p>n = ${n}, x̄ = ${m}, s = ${s}. Test against \\(\\mu_0 = 8\\). What is the t statistic? Two decimals.</p>`,a:+tv.toFixed(2),tol:0.011,hint:'can be negative',sol:`<b>${tv.toFixed(2)}.</b> SE = ${s}/√${n} = ${(s/Math.sqrt(n)).toFixed(4)}; t = (${m} − 8)/${(s/Math.sqrt(n)).toFixed(4)}.`}}
 if(t===1){const p=+(R.int(10,180)/1000).toFixed(3);return{q:`<p>A two-tailed test gives p = ${p}. The data fall in the direction predicted in advance. What is the one-tailed p-value? Four decimals.</p>`,a:+(p/2).toFixed(4),tol:0.00006,hint:'four decimals',sol:`<b>${(p/2).toFixed(4)}.</b> By symmetry, one tail is half of the two-tailed p.`}}
 if(t===2){const df=R.pick([5,9,14,24,59]),tv=+(R.pick([-1,1])*R.int(150,320)/100).toFixed(2),p=2*(1-S.pt(Math.abs(tv),df));return{q:`<p>t = ${tv} with ${df} df. What is the two-tailed p-value? Three decimals.</p>`,a:+p.toFixed(3),tol:0.0015,hint:'three decimals',sol:`<b>${p.toFixed(3)}.</b> <code>2 * pt(-abs(${tv}), ${df})</code>.`}}
 const df=R.pick([9,19,29,99]),w=R.int(0,1),v=w?S.qt(0.95,df):S.qt(0.975,df);return{q:`<p>With ${df} df and α = 0.05, what is the critical t for a ${w?'one':'two'}-tailed test? Three decimals.</p>`,a:+v.toFixed(3),tol:0.0015,hint:'three decimals',sol:`<b>${v.toFixed(3)}.</b> <code>qt(${w?'0.95':'0.975'}, ${df})</code>: ${w?'all 5% in one tail':'2.5% in each tail'}.`};
},
chapterTitle:'Two tails or one? Testing a mean against a target',
chapter:`<p>A hypothesis is a claim you can test: "this soda can holds 305 mL," "students average 8 hours of sleep." Chapter 6.1 built the logic: assume the claim (the null hypothesis), see how surprising your sample would be, and report that surprise as a p-value. This chapter applies it to the simplest case, one mean against a target, and confronts the question of direction.</p>

<h3>The one-sample t-test</h3>
<p>The test statistic counts how many standard errors your sample mean is from the target: \\(t = (\\bar{x} - \\mu_0)/(s/\\sqrt{n})\\). If the null is true, \\(t\\) follows a t-distribution with \\(n - 1\\) df (Chapter 5.2), so you can find how unusual your \\(t\\) is.</p>
<div class="example"><b>Worked example</b>The CRMHL sample averages 7.914 hours with s = 1.185 and n = 600. The standard error is 0.0484, so \\(t = -1.78\\). Two-tailed: p = 0.075. The 95% CI, [7.82, 8.01], includes 8. Not enough evidence to say the mean differs from 8.</div>

<h3>Two-tailed tests</h3>
<p>A <b>two-tailed</b> test asks whether the mean differs from the target in either direction. The 5% of results you'd call surprising is split: 2.5% in the low tail and 2.5% in the high tail. That's the default, and almost always the right choice, because surprising results in the "wrong" direction matter too. A sleep program that made students sleep <i>less</i> would be important to detect.</p>

<h3>One-tailed tests</h3>
<p>A <b>one-tailed</b> test only looks in one direction, with all 5% in that tail. It's appropriate when only one direction matters for the decision and the direction was fixed before seeing data. A district checking only whether students fall <i>short</i> of 8 hours might pre-specify \\(H_1: \\mu < 8\\).</p>
<p>Because all the rejection area sits on one side, a result in that direction gets half the two-tailed p-value. For the sleep data, the one-tailed p is 0.038, which crosses 0.05. Same data, opposite conclusion. That's the danger: an analyst who switches to one-tailed <i>after</i> seeing p = 0.075 doubles the real false-positive rate to 10% (see the derivation). Many journals treat unplanned one-tailed tests as a red flag for p-hacking (Chapter 9.3).</p>

<h3>Smaller samples</h3>
<p>The same test works for small samples, with two cautions. First, the t-distribution's heavier tails demand a bigger t to reach significance (2.20 for a two-tailed test with 11 df, versus 1.96 for large samples). Second, small samples have little <b>power</b>: they often miss real differences. In the R lab, school means range from 7.2 to 8.5 hours, yet only 4 of the 20 schools differ significantly from 8; with 30 students each, differences of a quarter of an hour mostly go undetected. "Not significant" in a sample of 30 usually means "can't tell," not "no difference."</p>
<div class="summary"><b>Key points</b><ul><li>The one-sample t-test compares a sample mean with a target value: t = (x̄ − μ₀)/(s/√n).</li><li>Two-tailed tests split α across both tails and detect differences in either direction; use them by default.</li><li>One-tailed tests put all of α in one tail; the p-value halves, but only for the pre-specified direction.</li><li>Choosing the tail after seeing the data doubles the false-positive rate.</li><li>Small samples need larger t values and often can't detect real differences.</li></ul></div>`,
//@@story
story:{title:'Episode 20: The 8-hour goal', panels:[
 {bg:'meeting', board:'District goal: 8 h of sleep', chars:[{who:'santos', x:85, mood:'worried', say:'Our students average 7.91 hours. Are we below the goal?'},{who:'linh', x:240, mood:'think', flip:true, pose:'clipboard'}]},
 {bg:'class', board:'two-tailed p = 0.075', chars:[{who:'linh', x:85, mood:'think', say:'Two-tailed test: not significant.'},{who:'mateo', x:240, mood:'excited', flip:true, say:'Just do a one-tailed test! Then p = 0.038!'}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'angry', say:'Choosing the tail AFTER seeing the data doubles our false alarms.'},{who:'mateo', x:240, mood:'worried', flip:true, say:'Oops.'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Pick the direction BEFORE you look. Default to two tails.'}]}
]},
pictures:[
 {at:'Two-tailed tests</h3>', svg:'<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two bell curves: one with both tails shaded at 2.5 percent, one with a single tail shaded at 5 percent."><rect width="320" height="160" fill="#f3f7ff"/><g><path d="M10,120 C45,120 55,40 80,40 C105,40 115,120 150,120" fill="none" stroke="#0b7fab" stroke-width="3"/><path d="M10,120 C20,120 24,114 30,108 L30,120Z M130,108 C136,114 140,120 150,120 L130,120Z" fill="#e8643c"/><text x="80" y="140" text-anchor="middle" font-size="11">two-tailed</text><text x="80" y="154" text-anchor="middle" font-size="10" fill="#e8643c">2.5% + 2.5%</text></g><g transform="translate(160,0)"><path d="M10,120 C45,120 55,40 80,40 C105,40 115,120 150,120" fill="none" stroke="#0b7fab" stroke-width="3"/><path d="M10,120 C20,120 28,110 38,98 L38,120Z" fill="#e8643c"/><text x="80" y="140" text-anchor="middle" font-size="11">one-tailed (less than)</text><text x="80" y="154" text-anchor="middle" font-size="10" fill="#e8643c">all 5% on one side</text></g></svg>', caption:'Same 5% of surprise, spent differently.'},
 {at:'Smaller samples</h3>', tip:'"Not significant" in a small sample usually means "can\'t tell," not "no difference."'}
],
challenges:[
 {title:'Two-tailed test against 8 hours', who:'santos', mood:'worried', ask:'Is average sleep different from 8 hours?',
  task:'<p><code>t.test(x, mu = target)</code> tests a mean against a target value.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
res <- t.test(survey$sleep_hrs, mu = ___)
round(c(t = unname(res$statistic), p = res$p.value), 4)
round(res$conf.int, 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
res <- t.test(survey$sleep_hrs, mu = 8)
round(c(t = unname(res$statistic), p = res$p.value), 4)
round(res$conf.int, 3)
`, check:String.raw`
if (!exists("res") || res$null.value != 8) "Test against mu = 8." else TRUE
`, hint:'The district goal is 8 hours.', win:'t = −1.78, p = 0.075, and the 95% CI [7.82, 8.01] includes 8. Can\'t tell.'},
 {title:'The pre-registered one-tailed test', who:'rivera', mood:'smile', ask:'Suppose we had planned, in advance, to test only "less than 8."',
  task:'<p>Add <code>alternative = "less"</code>. Compare with the two-tailed p.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
p_two  <- t.test(survey$sleep_hrs, mu = 8)$p.value
p_less <- t.test(survey$sleep_hrs, mu = 8, alternative = "___")$p.value
round(c(two_tailed = p_two, one_tailed = p_less, ratio = p_two / p_less), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
p_two  <- t.test(survey$sleep_hrs, mu = 8)$p.value
p_less <- t.test(survey$sleep_hrs, mu = 8, alternative = "less")$p.value
round(c(two_tailed = p_two, one_tailed = p_less, ratio = p_two / p_less), 3)
`, check:String.raw`
if (!exists("p_less") || abs(p_less - p_two / 2) > 1e-9) "Use alternative = \"less\"." else TRUE
`, hint:'The direction you care about is "less" than 8.', win:'Exactly half. Legitimate only if you chose "less" before seeing the data.'},
 {title:'One school, small sample', who:'amara', mood:'think', ask:'My school, S05, seems to sleep less. Can we tell with 30 students?',
  task:'<p>Run the two-tailed test for S05 alone.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
s05 <- survey$sleep_hrs[survey$school_id == ___]
length(s05)
mean(s05)
p_s05 <- t.test(s05, mu = 8)$p.value
round(p_s05, 4)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
s05 <- survey$sleep_hrs[survey$school_id == "S05"]
length(s05)
mean(s05)
p_s05 <- t.test(s05, mu = 8)$p.value
round(p_s05, 4)
`, check:String.raw`
if (!exists("s05") || length(s05) != 30) "Select school \"S05\" (with quotes)." else TRUE
`, hint:'School IDs are text: <code>"S05"</code>.', win:'p ≈ 0.019: this school does fall short. Try other schools: most can\'t be told apart from 8 with only 30 students.'}
],
//@@end
//@@comic
comic:[{"cap": "The district claims students average 8 hours of sleep.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "Our sample: 7.914 hours. Is the district wrong?", "x": 85}, {"who": "linh", "mood": "think", "say": "Test one mean against a target: the one-sample t-test.", "x": 240, "flip": true}]}, {"cap": "Three ways to state the hypotheses.", "w": 2, "board": "<ul><li><b>Two-tailed</b>: H₀: μ = 8 vs H₁: μ ≠ 8</li><li><b>Left</b>: H₀: μ ≥ 8 vs H₁: μ &lt; 8</li><li><b>Right</b>: H₀: μ ≤ 8 vs H₁: μ &gt; 8</li></ul>", "bg": "#ffffff"}, {"cap": "Same statistic every time.", "w": 2, "board": "<div class=\"math-box\">$$t = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}, \\qquad df = n - 1$$</div>\n<div class=\"math-box\">$$p_{\\text{two}} = 2P(T \\ge |t|), \\quad p_{\\text{left}} = P(T \\le t), \\quad p_{\\text{right}} = P(T \\ge t)$$</div>", "bg": "#ffffff"}, {"bg": "class", "boardText": "x̄ = 7.914, s = 1.185, n = 600", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "SE = 1.185/√600 = 0.0484. t = (7.914 − 8)/0.0484 = −1.78.", "x": 85}, {"who": "linh", "mood": "think", "say": "Two-tailed p = 0.075. The 95% CI [7.82, 8.01] includes 8. Not enough evidence.", "x": 240, "flip": true}]}, {"pic": 0, "w": 2}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "excited", "say": "Left-tailed p = 0.038. Significant!", "x": 160}]}, {"bg": "class", "w": 1, "sfx": "?!", "chars": [{"who": "linh", "mood": "worried", "say": "Same data, opposite conclusion?", "x": 160}]}, {"cap": "Why one-tailed p is half.", "w": 2, "board": "<p>The t curve is symmetric: P(T ≤ −|t|) = P(T ≥ |t|), so p<sub>one</sub> = p<sub>two</sub>/2 on the named side. On the other side, p<sub>one</sub> = 1 − p<sub>two</sub>/2: it can never detect the unexpected direction.</p>", "bg": "#ffffff"}, {"cap": "Choosing the tail AFTER looking.", "w": 2, "board": "<div class=\"math-box\">$$P(T > t_{.95}) + P(T < -t_{.95}) = 0.05 + 0.05 = 0.10$$</div>\nDouble the false-positive rate you claimed.", "bg": "#ffffff"}, {"bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "One-tailed is fine only if one direction matters for the decision AND it was fixed before the data, ideally preregistered. Two-tailed by default.", "x": 160}]}, {"cap": "Critical values at α = .05.", "w": 2, "board": "<p>Two-tailed: reject if |t| > t<sub>.975</sub> (≈ 1.96 for large df). One-tailed: t past t<sub>.95</sub> (≈ 1.645) on the chosen side. In R: t.test(x, mu = 8, alternative = \"less\").</p>", "bg": "#ffffff"}, {"pic": 1, "w": 2}, {"cap": "Small samples.", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "With 11 df you need |t| > 2.20. School means range 7.2 to 8.5 h, yet only 4 of 20 schools differ significantly from 8.", "x": 85}, {"who": "linh", "mood": "smile", "say": "With 30 students, \"not significant\" usually means \"can't tell.\"", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Pick your tail before you see your data!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Two-tailed p = 0.08, data in the predicted direction. The one-tailed p is:',o:['0.04','0.08','0.16'],a:0,w:'One tail is half of the two-tailed p.'},
 {q:'Switching to a one-tailed test after seeing the data makes the real false-positive rate:',o:['5%','10%','2.5%'],a:1,w:'You can reject in either tail at the one-sided cutoff: 5% + 5%.'},
 {q:'With 11 df, the two-tailed 5% critical t is:',o:['1.64','1.96','2.20'],a:2,w:'qt(0.975, 11) = 2.20; small samples need bigger t values.'}],
defend:[
{q:'Why did you use a two-tailed test?',a:'I had no pre-registered directional hypothesis, and a difference in either direction would matter. A two-tailed test controls the false-positive rate at 5% regardless of direction; switching to one-tailed after looking would double it.'},
{q:'Your test against 8 hours wasn\'t significant. Can you say students meet the goal?',a:'No. Not rejecting H₀ means the data are compatible with 8 hours, but the 95% CI [7.82, 8.01] also includes values below the goal. The right statement is that the mean is close to 8 and that I can\'t tell whether it falls slightly short.'}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 6: "Two-tailed tests," "One-tailed tests" and "Hypothesis testing with smaller samples."',
next:['6.3 Testing proportions','6-3-testing-proportions.html']
});
