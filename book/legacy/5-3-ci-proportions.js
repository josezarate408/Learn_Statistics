Lesson({
id:'5.3', level:5, topic:'Sample size superpowers', title:'Confidence intervals for proportions',
question:'32% of the sample sought help. What range of rates is plausible for students like them?',
intro:`<p>Many outcomes are yes/no: sought help or not, passed or not, clicked or not. The summary is a <b>sample proportion</b>, \\(\\hat{p}\\) ("p-hat"). The central limit theorem applies to proportions too, because a proportion is just the mean of 0s and 1s. In this lab you'll watch the sampling distribution of \\(\\hat{p}\\) take shape and test two ways of building a 95% interval.</p>`,
predict:{q:'with n = 20 and a true rate of 0.10, you build the simple interval p̂ ± 1.96 × √(p̂(1 − p̂)/n). What share of these "95%" intervals capture the truth?',options:['About 95%','About 88%','Under 50%'],answer:1,
 go:'Set n = 20 and the true rate to 0.10, then tap "Draw 1,000 samples." Compare the two coverage numbers. Then try n = 200 and a rate near 0.5.',
 reveal:'The simple (Wald) interval captures the truth only about 88% of the time here: with few students and a rate near 0, p̂ is often 0 or 0.05 and the formula\'s SE collapses. The Wilson interval, which R\'s prop.test() uses, stays close to 95%. With large n and rates away from 0 and 1, the two agree.'},
lab(el,A){
 const st=A.state; st.n=st.n||20; st.p=st.p??0.1; let seed=st.seed||2, ph=[], tot=0, cw=0, cv=0;
 const svg=A.svg(el,230,'Histogram of 1,000 sample proportions with a normal curve');
 const set=A.stats(el,[{id:'w',label:'Wald coverage',color:'var(--bad)'},{id:'v',label:'Wilson coverage',color:'var(--g)'},{id:'se',label:'SD of the p̂ values'}]);
 const draw=w=>{const H=A.D.hist(ph,{lo:0,hi:1,bins:Math.min(50,st.n+1),w,h:230,color:'var(--b)'}),x=H.x;const se=Math.sqrt(st.p*(1-st.p)/st.n),bw=1/Math.min(50,st.n+1),ym=Math.max(...H.counts);
  let path='';for(let i=0;i<=200;i++){const v=i/200,y=H.base-(H.base-H.top)*Math.min(1.3,A.S.dnorm(v,st.p,se)*1000*bw/ym);path+=(i?' L':'M')+x(v)+','+y}
  svg.innerHTML=H.svg+`<path d="${path}" fill="none" stroke="var(--a)" stroke-width="2.5"/>`+A.D.axis(x,0,1,0.1,H.base,w,'Sample proportion p̂',v=>v.toFixed(1))+A.D.vline(x(st.p),20,H.base,'var(--ink)','true rate',true,14);};
 const re=A.resize(svg,draw);
 const run=()=>{const r=A.S.rng(seed*37+st.n+Math.round(st.p*100)),z=1.96;ph=[];
  for(let i=0;i<1000;i++){let k=0;for(let j=0;j<st.n;j++)if(r()<st.p)k++;const p=k/st.n;ph.push(p);tot++;
   if(Math.abs(p-st.p)<=z*Math.sqrt(p*(1-p)/st.n))cw++;
   const c=(p+z*z/(2*st.n))/(1+z*z/st.n),h=z*Math.sqrt(p*(1-p)/st.n+z*z/(4*st.n*st.n))/(1+z*z/st.n);if(Math.abs(c-st.p)<=h)cv++;}
  set('w',(100*cw/tot).toFixed(1)+'%');set('v',(100*cv/tot).toFixed(1)+'%');set('se',A.S.sd(ph).toFixed(3)+` (formula ${Math.sqrt(st.p*(1-st.p)/st.n).toFixed(3)})`);re();st.runs=(st.runs||0)+1;A.save();if(st.runs>=3)A.done();};
 const reset=()=>{tot=cw=cv=0;run()};
 A.slider(el,{id:'n',label:'Sample size n',min:5,max:600,step:5,value:st.n,on:v=>{st.n=v;A.save();reset()}});
 A.slider(el,{id:'p',label:'True rate (known only in a simulation)',min:0.02,max:0.98,step:0.02,value:st.p,fmt:v=>v.toFixed(2),on:v=>{st.p=v;A.save();reset()}});
 const b=A.div(el,'btns');A.button(b,'Draw 1,000 samples',()=>{seed++;st.seed=seed;run()},'primary');run();
},
mathTitle:'The sample proportion and its interval',
math:`<p>Code each student 1 (sought help) or 0 (didn't). The sample proportion is the mean of those 0s and 1s:</p>
<div class="math-box" data-say="p-hat is the number of successes x divided by the sample size n.">$$\\hat{p} = \\frac{x}{n}$$</div>
<p>By the central limit theorem, \\(\\hat{p}\\) varies from sample to sample approximately normally, with standard error estimated from the sample:</p>
<div class="math-box" data-say="The standard error of p-hat is the square root of p-hat times 1 minus p-hat, over n.">$$SE(\\hat{p}) = \\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$$</div>
<p>The simple (<b>Wald</b>) 95% interval is</p>
<div class="math-box" data-say="The Wald interval is p-hat plus or minus 1.96 times its standard error.">$$\\hat{p} \\pm 1.96\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$$</div>
<p>For proportions, the multiplier is the normal's 1.96 rather than a t value: there's no separate SD to estimate, because the spread is determined by \\(\\hat{p}\\) itself. The approximation is reasonable when there are at least about 10 successes and 10 failures.</p>
<p>The <b>Wilson</b> interval, used by <code>prop.test()</code>, centers on a slightly adjusted proportion and works much better for small samples or rates near 0 or 1:</p>
<div class="math-box" data-say="The Wilson interval's center is p-hat plus z squared over 2n, divided by 1 plus z squared over n.">$$\\text{center} = \\frac{\\hat{p} + \\frac{z^2}{2n}}{1 + \\frac{z^2}{n}},\\qquad \\text{half-width} = \\frac{z\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n} + \\frac{z^2}{4n^2}}}{1 + \\frac{z^2}{n}}$$</div>`,
derive:`<p><b>Why the SE of a proportion is \\(\\sqrt{p(1-p)/n}\\).</b> Each student's outcome \\(X_i\\) is Bernoulli with mean \\(p\\) and variance \\(p(1-p)\\) (Chapter 3.2). The proportion is their average, \\(\\hat{p} = \\frac{1}{n}\\sum X_i\\). For independent observations, the variance of an average is the variance of one observation divided by \\(n\\):</p>
<div class="math-box" data-say="The variance of p-hat is p times 1 minus p over n, so its standard deviation is the square root of that.">$$\\text{Var}(\\hat{p}) = \\frac{1}{n^2}\\sum \\text{Var}(X_i) = \\frac{n\\,p(1-p)}{n^2} = \\frac{p(1-p)}{n}$$</div>
<p>The unknown \\(p\\) is replaced by \\(\\hat{p}\\) to get the usable SE. That substitution is the Wald interval's weak point: when \\(\\hat{p}\\) is 0 (no successes in a small sample), the estimated SE is 0 and the interval shrinks to a single point. The Wilson interval instead solves \\(|\\hat{p} - p| \\le z\\sqrt{p(1-p)/n}\\) for \\(p\\) directly, a quadratic whose two roots are the interval's ends. It never uses \\(\\hat{p}\\) as a stand-in for \\(p\\) inside the SE, which is why it behaves well at the edges.</p>`,
r:{code:String.raw`
# 179 of 564 students sought help
x <- 179; n <- 564
p_hat <- x / n
se <- sqrt(p_hat * (1 - p_hat) / n)
round(c(p_hat = p_hat, se = se), 4)
round(p_hat + c(-1, 1) * 1.96 * se, 3)            # Wald interval
round(prop.test(x, n, correct = FALSE)$conf.int, 3)   # Wilson interval

# A small sample: 2 of 20
round(2/20 + c(-1, 1) * 1.96 * sqrt(0.1 * 0.9 / 20), 3)   # Wald goes below 0!
round(prop.test(2, 20, correct = FALSE)$conf.int, 3)

# Sample size needed for a margin of error of 0.03 (using p = 0.5 as the worst case)
ceiling(1.96^2 * 0.5 * 0.5 / 0.03^2)
`, expected:""},
task:'How large a sample would you need for a margin of error of 0.05? Of 0.01? Notice how the required n grows as the margin shrinks.',
terms:[['Sample proportion p̂','The share of the sample with the outcome: successes divided by n.'],['Standard error of a proportion','√(p̂(1 − p̂)/n): how much p̂ varies across samples.'],['Wald interval','p̂ ± 1.96 × SE; simple, but unreliable for small n or rates near 0 or 1.'],['Wilson interval','A better-behaved interval for proportions, used by prop.test().'],['Margin of error','Half the width of the interval.']],
r2:{title:'Help-seeking rates in the CRMHL sample, with intervals', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>You'll compute the help-seeking proportion with Wald and Wilson intervals for the whole sample, for each condition, and for each school, and draw them. Small groups show why the interval method matters.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")
d <- survey |> filter(!is.na(sought_help))

wilson <- function(x, n) prop.test(x, n, correct = FALSE)$conf.int

# 1. Whole sample and by condition
d |> group_by(condition) |>
  summarise(x = sum(sought_help), n = n(), p = x / n,
            wald_lo = p - 1.96 * sqrt(p * (1 - p) / n), wald_hi = p + 1.96 * sqrt(p * (1 - p) / n),
            wil_lo = wilson(x, n)[1], wil_hi = wilson(x, n)[2]) |>
  mutate(across(p:wil_hi, ~ round(.x, 3)))

# 2. Each school: small samples
sch <- d |> group_by(school_id, condition) |>
  summarise(x = sum(sought_help), n = n(), .groups = "drop") |>
  rowwise() |> mutate(p = x / n, lo = wilson(x, n)[1], hi = wilson(x, n)[2]) |> ungroup()
sch |> arrange(p) |> head(3) |> mutate(across(p:hi, ~ round(.x, 3)))

ggplot(sch, aes(p, reorder(school_id, p), colour = condition)) +
  geom_pointrange(aes(xmin = lo, xmax = hi)) +
  geom_vline(xintercept = mean(d$sought_help), linetype = 2) +
  labs(x = "Share who sought help (95% Wilson interval)", y = NULL, colour = NULL,
       title = "Help-seeking by school: about 28 students each, so intervals are wide") +
  theme_minimal()

# 3. Sample size for a margin of error of 0.05 around a rate near 0.32
ceiling(1.96^2 * 0.32 * 0.68 / 0.05^2)
`, expected2:"", plots:[],
task:'Compute the interval for first-generation students only (<code>filter(first_gen)</code>) and compare it with continuing-generation students. Do the intervals overlap?'},
practice(R,S){
 const t=R.int(0,2);
 if(t===0){const n=R.pick([100,200,300,400,564,800]),x=R.int(Math.round(n*0.1),Math.round(n*0.6)),p=x/n,me=1.96*Math.sqrt(p*(1-p)/n);return{q:`<p>${x} of ${n} students sought help. What is the margin of error of the Wald 95% interval? Three decimals.</p>`,a:+me.toFixed(3),tol:0.0015,hint:'three decimals',sol:`<b>${me.toFixed(3)}.</b> p̂ = ${p.toFixed(4)}; SE = √(${p.toFixed(4)} × ${(1-p).toFixed(4)}/${n}) = ${Math.sqrt(p*(1-p)/n).toFixed(4)}; × 1.96.`}}
 if(t===1){const m=R.pick([0.02,0.03,0.04,0.05]),p=R.pick([0.5,0.3,0.2]),n=Math.ceil(1.96*1.96*p*(1-p)/(m*m));return{q:`<p>You expect a rate near ${p}. How many students do you need for a 95% margin of error of ${m}? (Round up.)</p>`,a:n,tol:1,hint:'a whole number',sol:`<b>${n}.</b> \\(n = 1.96^2 \\, p(1-p)/m^2 = 3.8416 \\times ${(p*(1-p)).toFixed(2)}/${m*m}\\), rounded up.`}}
 const n=R.pick([100,200,400,800]),f=R.pick([2,4]);return{q:`<p>A survey of ${n} students has a margin of error of about 0.04. To cut the margin to ${0.04/Math.sqrt(f)===0.02?'0.02':(0.04/Math.sqrt(f)).toFixed(3)}, how many students are needed?</p>`,a:n*f,tol:1,hint:'a whole number',sol:`<b>${n*f}.</b> The margin shrinks like 1/√n, so dividing it by ${Math.sqrt(f)} needs ${f} times as many students.`};
},
chapterTitle:'Proportions: the central limit theorem for yes/no data',
chapter:`<p>A yes/no outcome looks nothing like a bell curve: every student is either 0 or 1. Yet the <b>proportion</b> of 1s in a sample behaves like a mean, and the central limit theorem says sample means are approximately normal. So the confidence-interval machinery from Chapter 5.1 carries over almost unchanged.</p>

<h3>The sampling distribution of p̂</h3>
<p>Imagine drawing sample after sample of 564 students and recording the share who sought help each time. Those \\(\\hat{p}\\) values pile up in a bell shape around the true rate, with a spread of \\(\\sqrt{p(1-p)/n}\\). The simulation showed this: with n = 200 the histogram of \\(\\hat{p}\\) is smooth and symmetric; with n = 20 and a rate of 0.10 it's lumpy and skewed, because \\(\\hat{p}\\) can only take values like 0, 0.05 and 0.10 and can't go below 0.</p>

<h3>Building the interval</h3>
<div class="example"><b>Worked example</b>In the CRMHL sample, 179 of 564 students sought help: \\(\\hat{p} = 0.317\\). The standard error is \\(\\sqrt{0.317 \\times 0.683/564} = 0.0196\\), so the Wald 95% interval is \\(0.317 \\pm 1.96 \\times 0.0196\\) = [0.279, 0.356]. The Wilson interval from <code>prop.test()</code> is [0.280, 0.357], almost identical because the sample is large and the rate isn't extreme. For students like those surveyed, help-seeking rates between about 28% and 36% are compatible with the data.</div>
<p>Notice that the proportion's interval uses 1.96, not a t value. For a mean you estimate two separate things (the mean and the SD), and t accounts for the uncertainty in the SD. For a proportion the SD is \\(\\sqrt{p(1-p)}\\), fixed by the proportion itself, so the normal approximation applies directly when the sample is large enough.</p>

<h3>When the simple interval breaks down</h3>
<p>The Wald interval relies on the normal approximation, which fails when there are few successes or few failures. With 2 of 20 students, the Wald interval is [−0.03, 0.23], which includes impossible negative rates, and in the simulation such intervals captured the truth only about 88% of the time. The <b>Wilson interval</b> fixes both problems: [0.03, 0.30] for 2 of 20, with coverage near 95%. A good habit is to use <code>prop.test(x, n, correct = FALSE)</code> (Wilson) by default; it matches Wald when samples are big and protects you when they aren't.</p>

<h3>How many students do you need?</h3>
<p>Because the margin of error is \\(1.96\\sqrt{p(1-p)/n}\\), you can solve for \\(n\\) before collecting data: \\(n = 1.96^2 p(1-p)/m^2\\) for a desired margin \\(m\\). Not knowing \\(p\\), use 0.5, which gives the largest (safest) answer: a ±3-point margin needs 1,068 respondents, which is why national polls often survey about a thousand people. Halving the margin requires four times the sample: precision gets expensive.</p>
<div class="summary"><b>Key points</b><ul><li>A proportion is the mean of 0/1 data, so the central limit theorem applies.</li><li>SE(p̂) = √(p̂(1 − p̂)/n); the Wald interval is p̂ ± 1.96 × SE.</li><li>For small samples or rates near 0 or 1, use the Wilson interval (prop.test()).</li><li>Required sample size: n = 1.96² p(1 − p)/m²; halving the margin quadruples n.</li></ul></div>`,
//@@story
story:{title:'Episode 18: The poll', panels:[
 {bg:'hall', chars:[{who:'amara', x:85, mood:'excited', pose:'phone', say:'Student council poll: 32% of us sought help this year!'},{who:'mateo', x:240, mood:'think', flip:true, say:'Give or take how much?'}]},
 {bg:'class', board:'p̂ = 179 / 564', chars:[{who:'linh', x:85, mood:'happy', pose:'point', say:'A proportion is just the mean of 0s and 1s, so the CLT works here too.'},{who:'amara', x:240, mood:'smile', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'28% to 36%. That\'s our honest range.'},{who:'santos', x:240, mood:'think', flip:true, say:'How many students for ±3 points?'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Small samples or rates near 0 or 1? Use the Wilson interval: prop.test().'}]}
]},
pictures:[
 {at:'The sampling distribution of p̂</h3>', tip:'Code yes as 1 and no as 0. The proportion is the average, so its standard error is √(p̂(1 − p̂)/n).'},
 {at:'How many students do you need?</h3>', panel:{bg:'meeting', board:'±3 points → 1,068 people', chars:[{who:'santos', x:85, mood:'surprised', say:'So THAT\'S why national polls ask about a thousand people!'},{who:'linh', x:240, mood:'happy', flip:true, pose:'clipboard'}]}, caption:'Halving the margin of error takes four times the sample.'}
],
challenges:[
 {title:'The Wald interval by hand', who:'linh', mood:'excited', ask:'Compute the 95% interval for the help-seeking rate.',
  task:'<p>p̂ ± 1.96 × √(p̂(1 − p̂)/n). Fill in the standard error formula.</p>',
  starter:String.raw`
x <- 179; n <- 564
p_hat <- x / n
se <- sqrt(p_hat * (1 - p_hat) / ___)
wald <- p_hat + c(-1, 1) * 1.96 * se
round(wald, 3)
`, solution:String.raw`
x <- 179; n <- 564
p_hat <- x / n
se <- sqrt(p_hat * (1 - p_hat) / n)
wald <- p_hat + c(-1, 1) * 1.96 * se
round(wald, 3)
`, check:String.raw`
if (!exists("se") || abs(se - sqrt((179/564) * (1 - 179/564) / 564)) > 1e-12) "Divide by n inside the square root." else TRUE
`, hint:'Divide by the sample size.', win:'[0.279, 0.356]: about 28% to 36%.'},
 {title:'Wilson: the safer interval', who:'mateo', mood:'surprised', ask:'What about a tiny club: 2 of 20 sought help?',
  task:'<p>Compare the Wald interval (it goes below zero!) with <code>prop.test()</code>\'s Wilson interval.</p>',
  starter:String.raw`
x <- 2; n <- 20
p_hat <- x / n
wald <- p_hat + c(-1, 1) * 1.96 * sqrt(p_hat * (1 - p_hat) / n)
wilson <- prop.test(x, n, correct = FALSE)$___
round(rbind(wald = wald, wilson = as.numeric(wilson)), 3)
`, solution:String.raw`
x <- 2; n <- 20
p_hat <- x / n
wald <- p_hat + c(-1, 1) * 1.96 * sqrt(p_hat * (1 - p_hat) / n)
wilson <- prop.test(x, n, correct = FALSE)$conf.int
round(rbind(wald = wald, wilson = as.numeric(wilson)), 3)
`, check:String.raw`
if (!exists("wilson") || length(wilson) != 2 || min(wilson) < 0) "Extract conf.int from prop.test()." else TRUE
`, hint:'Same name as for t.test: <code>conf.int</code>.', win:'Wald says −3% to 23% (impossible!). Wilson says 3% to 30%.'},
 {title:'Plan the next survey', who:'santos', mood:'think', ask:'How many students do we need for a margin of ±3 points?',
  task:'<p>n = 1.96² × p(1 − p) / m². Use p = 0.5 for the safest answer, and round up.</p>',
  starter:String.raw`
m <- ___
p <- 0.5
n_needed <- ceiling(1.96^2 * p * (1 - p) / m^2)
n_needed
`, solution:String.raw`
m <- 0.03
p <- 0.5
n_needed <- ceiling(1.96^2 * p * (1 - p) / m^2)
n_needed
`, check:String.raw`
if (!exists("n_needed") || n_needed != 1068) "The margin is 3 points: 0.03." else TRUE
`, hint:'3 percentage points as a proportion is 0.03.', win:'1,068 students. Try m = 0.05 and m = 0.015.'}
],
//@@end
//@@comic
comic:[{"cap": "The board asks what share of students seek help.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "179 of 564 sought help. That's 32%. How sure are we?", "x": 85}, {"who": "linh", "mood": "smile", "say": "A yes/no outcome isn't bell-shaped, but a proportion is a mean of 0s and 1s!", "x": 240, "flip": true}]}, {"cap": "The sample proportion.", "w": 2, "board": "<div class=\"math-box\">$$\\hat{p} = \\frac{x}{n} = \\frac{179}{564} = 0.317$$</div>\nBy the CLT, p̂ varies approximately normally across samples.", "bg": "#ffffff"}, {"cap": "Its standard error.", "w": 2, "board": "<p>Each X<sub>i</sub> is Bernoulli: variance p(1 − p). Average n of them:\n<div class=\"math-box\">$$\\text{Var}(\\hat{p}) = \\frac{n\\,p(1-p)}{n^2} = \\frac{p(1-p)}{n} \\qquad SE = \\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$$</div></p>", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "The Wald interval.", "w": 2, "board": "<div class=\"math-box\">$$\\hat{p} \\pm 1.96\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$$</div>\nSE = √(0.317 × 0.683/564) = 0.0196. Interval: 0.317 ± 1.96 × 0.0196 = [0.279, 0.356].", "bg": "#ffffff"}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "Why 1.96 and not t?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "smile", "say": "The SD √(p(1−p)) comes from p itself. No separate SD to estimate.", "x": 160}]}, {"bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "smile", "say": "So rates between about 28% and 36% fit our data. prop.test() gives [0.280, 0.357], nearly the same.", "x": 160}]}, {"bg": "class", "w": 2, "sfx": "−0.03?!", "chars": [{"who": "amara", "mood": "surprised", "say": "2 of 20 students: Wald gives [−0.03, 0.23]. A negative rate is impossible!", "x": 85}, {"who": "linh", "mood": "worried", "say": "And it caught the truth only about 88% of the time. Fewer than about 10 successes or failures breaks it.", "x": 240, "flip": true}]}, {"cap": "The Wilson interval fixes the edges.", "w": 2, "board": "<div class=\"math-box\">$$\\text{center} = \\frac{\\hat{p} + \\frac{z^2}{2n}}{1 + \\frac{z^2}{n}}, \\qquad \\text{half-width} = \\frac{z\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n} + \\frac{z^2}{4n^2}}}{1 + \\frac{z^2}{n}}$$</div>\nIt solves |p̂ − p| ≤ z√(p(1 − p)/n) for p directly. 2 of 20: [0.03, 0.30], coverage near 95%.", "bg": "#ffffff"}, {"bg": "class", "boardText": "prop.test(x, n, correct = FALSE)", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Use Wilson by default. Matches Wald when n is big, protects you when it isn't.", "x": 160}]}, {"pic": 1, "w": 2}, {"cap": "How many students do you need?", "w": 2, "board": "<div class=\"math-box\">$$n = \\frac{1.96^2\\,p(1-p)}{m^2}$$</div>\nDon't know p? Use 0.5, the safest. A ±3-point margin needs 1,068 people, which is why polls survey about 1,000.", "bg": "#ffffff"}, {"bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "surprised", "say": "And halving the margin needs four times the sample?", "x": 85}, {"who": "rivera", "mood": "smile", "say": "Precision gets expensive!", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Proportion = mean of 0/1. Use Wilson when samples are small or rates are extreme.", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Why does a proportion\'s interval use 1.96 rather than t*?',o:['Proportions are always large','Its SD is determined by p̂ itself, so there is no separate SD to estimate','t cannot be used with 0/1 data'],a:1,w:'The spread √(p(1 − p)) depends only on p.'},
 {q:'With 0 successes in 15 students, the Wald interval is:',o:['Reasonable','Collapsed to the single point 0','Too wide'],a:1,w:'p̂ = 0 makes the estimated SE 0. Use Wilson.'},
 {q:'To halve a survey\'s margin of error, you need:',o:['Twice the sample','Four times the sample','Half the sample'],a:1,w:'The margin scales with 1/√n.'}],
defend:[
{q:'Report the help-seeking rate with appropriate uncertainty.',a:'179 of 564 students (31.7%) sought help, 95% CI [28.0%, 35.7%] using the Wilson interval. Students like those sampled plausibly seek help at rates between about 28% and 36%.'},
{q:'Why did you use the Wilson interval for individual schools?',a:'Each school has only about 28 students, and some have few help-seekers. The Wald interval can extend below 0 and undercovers in that situation; the Wilson interval keeps close to its stated 95% coverage.'}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 5: "CLT and CI for proportions."',
next:['6.1 Hypotheses and p-values','6-1-p-values.html']
});
