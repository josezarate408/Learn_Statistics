Lesson({
id:'3.3', level:3, topic:'Probability', title:'Continuous distributions: beta and exponential',
question:'Seven of ten students said the program helped. What does that say about the true rate?',
intro:`<p>Some quantities aren't counts: a success rate between 0 and 1, the waiting time until the next walk-in. These are <b>continuous</b>, and their distributions are smooth curves. For a curve, probability is <b>area</b>. In this lab you'll use the <b>beta distribution</b> to ask which success rates are plausible after 7 successes and 3 failures, and the <b>exponential distribution</b> to model waiting times.</p>`,
predict:{q:'7 of 10 pilot students said the program helped. A vendor claims the true rate is 90% or higher. How plausible is that, given only these 10 students?',options:['Quite plausible: over a 25% chance','Unlikely: around a 5% chance'],answer:1,
 go:'In Beta mode, set successes to 7 and failures to 3, then set the shaded range to 0.90–1.00. Then increase both counts tenfold (70 and 30) and watch the curve narrow.',
 reveal:'The beta curve for 7 successes and 3 failures puts only about 5% of its area above 0.90. Rates from about 0.40 to 0.93 are all reasonably plausible with so little data. With 70 and 30, the same 70% rate is pinned down much more tightly.'},
lab(el,A){
 const st=A.state; st.m=st.m??0; st.a=st.a||7; st.b=st.b||3; st.lo=st.lo??0.9; st.hi=st.hi??1; st.lam=st.lam??0.5; st.t1=st.t1??0; st.t2=st.t2??2;
 const chips=A.div(el,'chips'); const svg=A.svg(el,240,'Density curve with the shaded area showing a probability');
 const set=A.stats(el,[{id:'area',label:'Shaded area (probability)',color:'var(--a)'},{id:'peak',label:'Peak of the curve'},{id:'mean',label:'Mean'}]);
 const dbeta=(x,a,b)=>Math.exp(A.S.lgamma(a+b)-A.S.lgamma(a)-A.S.lgamma(b)+(a-1)*Math.log(x)+(b-1)*Math.log(1-x));
 const dist=()=>st.m===0?{lo:0,hi:1,f:x=>dbeta(Math.min(.999,Math.max(.001,x)),st.a,st.b),cdf:x=>A.S.ibeta(x,st.a,st.b),lab:'Success rate p'}:{lo:0,hi:Math.max(4,10/st.lam),f:x=>st.lam*Math.exp(-st.lam*x),cdf:x=>1-Math.exp(-st.lam*x),lab:'Hours until the next walk-in'};
 const draw=w=>{const d=dist(),x=A.D.scale(d.lo,d.hi,24,w-14),N=160,xs=Array.from({length:N+1},(_,i)=>d.lo+(d.hi-d.lo)*i/N),ys=xs.map(d.f),ym=Math.max(...ys.filter(isFinite))*1.05,y=v=>200-175*Math.min(v,ym)/ym;
  const L=st.m===0?st.lo:st.t1,H=st.m===0?st.hi:st.t2;let area=`M${x(Math.max(d.lo,L))},200`;xs.forEach((v,i)=>{if(v>=L&&v<=H)area+=` L${x(v)},${y(ys[i])}`});area+=` L${x(Math.min(d.hi,H))},200 Z`;
  let h=A.D.axis(x,d.lo,d.hi,st.m===0?0.1:Math.max(1,Math.round((d.hi-d.lo)/8)),202,w,d.lab,v=>st.m===0?v.toFixed(1):v)+`<path d="${area}" fill="var(--a)" opacity=".35"/>`;
  h+=`<path d="M${xs.map((v,i)=>x(v)+','+y(ys[i])).join(' L')}" fill="none" stroke="var(--b)" stroke-width="3"/>`;svg.innerHTML=h;};
 const re=A.resize(svg,draw);
 const ctl=[];
 const upd=()=>{const d=dist();if(st.m===0){if(st.hi<st.lo)st.hi=st.lo;set('area',(d.cdf(st.hi)-d.cdf(st.lo)).toFixed(3));set('peak',st.a+st.b>2?((st.a-1)/(st.a+st.b-2)).toFixed(3):'–');set('mean',(st.a/(st.a+st.b)).toFixed(3));}
  else{if(st.t2<st.t1)st.t2=st.t1;set('area',(d.cdf(st.t2)-d.cdf(st.t1)).toFixed(3));set('peak','0');set('mean',(1/st.lam).toFixed(2)+' h');}
  chips.innerHTML=['Beta: plausible rates','Exponential: waiting times'].map((n,i)=>`<button data-m="${i}" class="${i===st.m?'ok':''}">${n}</button>`).join('');
  chips.querySelectorAll('button').forEach(b=>b.onclick=()=>{st.m=+b.dataset.m;upd()});
  ctl.forEach(([s,m])=>s.el.parentElement.style.display=m===st.m?'':'none');re();
  st.seen=st.seen||{};st.seen[st.m]=1;if(st.m===0&&st.a>=50)st.big=1;A.save();if(Object.keys(st.seen).length>=2&&st.big)A.done();};
 ctl.push([A.slider(el,{id:'a',label:'Successes (α)',min:1,max:100,value:st.a,on:v=>{st.a=v;upd()}}),0]);
 ctl.push([A.slider(el,{id:'b',label:'Failures (β)',min:1,max:100,value:st.b,on:v=>{st.b=v;upd()}}),0]);
 ctl.push([A.slider(el,{id:'lo',label:'Shade from',min:0,max:1,step:0.01,value:st.lo,fmt:v=>v.toFixed(2),on:v=>{st.lo=v;upd()}}),0]);
 ctl.push([A.slider(el,{id:'hi',label:'Shade to',min:0,max:1,step:0.01,value:st.hi,fmt:v=>v.toFixed(2),on:v=>{st.hi=v;upd()}}),0]);
 ctl.push([A.slider(el,{id:'lam',label:'Rate λ (walk-ins per hour)',min:0.1,max:3,step:0.1,value:st.lam,fmt:v=>v.toFixed(1),on:v=>{st.lam=v;upd()}}),1]);
 ctl.push([A.slider(el,{id:'t1',label:'Shade from (hours)',min:0,max:10,step:0.1,value:st.t1,fmt:v=>v.toFixed(1),on:v=>{st.t1=v;upd()}}),1]);
 ctl.push([A.slider(el,{id:'t2',label:'Shade to (hours)',min:0,max:10,step:0.1,value:st.t2,fmt:v=>v.toFixed(1),on:v=>{st.t2=v;upd()}}),1]);
 upd();
},
mathTitle:'Densities, areas, and two useful curves',
math:`<p>For a continuous variable, the probability of any single exact value is 0 (what's the chance a rate is <i>exactly</i> 0.700000…?). Instead, a <b>probability density function</b> (PDF) \\(f(x)\\) gives a curve whose <b>area</b> over a range is the probability of landing in that range:</p>
<div class="math-box" data-say="The probability that X lies between a and b is the area under the density curve f from a to b. The whole area under the curve is 1.">$$P(a \\le X \\le b) = \\int_a^b f(x)\\,dx, \\qquad \\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$$</div>
<p>The integral sign is just "area under the curve." You'll never compute one by hand here; R's <code>p</code> functions return areas: \\(P(a \\le X \\le b) = F(b) - F(a)\\), where \\(F\\) is the cumulative distribution function (CDF).</p>
<h3>The beta distribution</h3>
<p>The beta describes uncertainty about a rate \\(p\\) between 0 and 1. After \\(\\alpha\\) successes and \\(\\beta\\) failures (with no strong prior opinion),</p>
<div class="math-box" data-say="The beta density is proportional to p to the alpha minus 1 times 1 minus p to the beta minus 1. Its mean is alpha over alpha plus beta.">$$f(p) \\propto p^{\\alpha-1}(1-p)^{\\beta-1}, \\qquad \\text{mean} = \\frac{\\alpha}{\\alpha+\\beta}$$</div>
<p>In R: <code>dbeta(p, a, b)</code> for the curve, <code>pbeta(p, a, b)</code> for areas. The curve's height is a density, not a probability; only areas are probabilities.</p>
<h3>The exponential distribution</h3>
<p>If events happen at an average rate \\(\\lambda\\) per hour (a Poisson process, Chapter 3.2), the waiting time \\(T\\) until the next one is exponential:</p>
<div class="math-box" data-say="The exponential density is lambda times e to the minus lambda t. The chance of waiting longer than t is e to the minus lambda t, and the mean wait is 1 over lambda.">$$f(t) = \\lambda e^{-\\lambda t}, \\qquad P(T > t) = e^{-\\lambda t}, \\qquad E[T] = \\frac{1}{\\lambda}$$</div>
<p>In R: <code>pexp(t, rate)</code> and <code>rexp(n, rate)</code>.</p>`,
derive:`<p><b>Where the exponential comes from.</b> Walk-ins arrive as a Poisson process with rate \\(\\lambda\\) per hour, so the number in \\(t\\) hours is Poisson with mean \\(\\lambda t\\). Waiting longer than \\(t\\) for the first walk-in means zero walk-ins in \\(t\\) hours:</p>
<div class="math-box" data-say="The chance of waiting longer than t equals the Poisson probability of zero events in time t, which is e to the minus lambda t.">$$P(T > t) = P(\\text{0 events in } t) = \\frac{(\\lambda t)^0 e^{-\\lambda t}}{0!} = e^{-\\lambda t}$$</div>
<p>So the CDF is \\(F(t) = 1 - e^{-\\lambda t}\\), and the density is its slope, \\(f(t) = \\lambda e^{-\\lambda t}\\).</p>
<p><b>Why the beta's peak is at the observed rate (likelihood).</b> The probability of 7 successes in 10 trials, as a function of the unknown rate, is the <b>likelihood</b> \\(L(p) = \\binom{10}{7}p^7(1-p)^3\\). Take logs and set the slope to zero:</p>
<div class="math-box" data-say="The log-likelihood's derivative, 7 over p minus 3 over 1 minus p, is zero when p equals 0.7.">$$\\frac{d}{dp}\\big[7\\ln p + 3\\ln(1-p)\\big] = \\frac{7}{p} - \\frac{3}{1-p} = 0 \\;\\Rightarrow\\; p = \\frac{7}{10}$$</div>
<p>The rate that makes the observed data most likely is the sample proportion, \\(\\hat{p} = 0.7\\): the <b>maximum likelihood estimate</b>. The beta curve with \\(\\alpha = 7, \\beta = 3\\) has the same shape as \\(p^6(1-p)^2\\), peaking at \\((\\alpha-1)/(\\alpha+\\beta-2) = 0.75\\); with larger counts the peak and \\(\\hat{p}\\) become indistinguishable.</p>`,
r:{code:String.raw`
# Beta: plausible success rates after 7 successes and 3 failures
a <- 7; b <- 3
1 - pbeta(0.90, a, b)                 # P(rate >= 0.90)
pbeta(0.90, a, b) - pbeta(0.50, a, b) # P(0.50 <= rate <= 0.90)
qbeta(c(0.025, 0.975), a, b)          # middle 95% of plausible rates

# Same 70% rate, ten times the data
qbeta(c(0.025, 0.975), 70, 30)

# Likelihood: which rate makes 7 of 10 most probable?
p_grid <- seq(0.01, 0.99, by = 0.01)
lik <- dbinom(7, 10, p_grid)
p_grid[which.max(lik)]

# Exponential: walk-ins average 0.5 per hour
1 - pexp(2, rate = 0.5)               # P(waiting more than 2 hours)
set.seed(8)
waits <- rexp(10000, rate = 0.5)
c(mean_wait = mean(waits), share_over_2h = mean(waits > 2))
`, expected:""},
task:'Change the beta to 1 success and 1 failure (<code>a &lt;- 1; b &lt;- 1</code>). What shape is the curve, and what does that say about what you know?',
terms:[['Continuous random variable','A variable that can take any value in a range, like a rate or a time.'],['Probability density function (PDF)','A curve whose area over a range gives the probability of that range.'],['Cumulative distribution function (CDF)','The probability of a value at or below x: the area to the left.'],['Beta distribution','A distribution of plausible rates between 0 and 1, given successes and failures.'],['Exponential distribution','The distribution of waiting times between events that occur at a steady rate.'],['Likelihood','How probable the observed data are for each possible parameter value.']],
r2:{title:'Plausible help-seeking rates in each condition', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>The sample gives each condition a number of students who sought help (successes) and who didn't (failures). A beta curve for each turns those counts into a range of plausible underlying rates. You'll draw both curves, read off the middle 95%, and estimate how often the CRMHL rate exceeds the control rate by drawing from the two curves.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")

counts <- survey |> filter(!is.na(sought_help)) |>
  group_by(condition) |> summarise(yes = sum(sought_help), no = sum(sought_help == 0))
counts

# Middle 95% of plausible rates for each condition
counts |> mutate(lower = qbeta(0.025, yes, no), upper = qbeta(0.975, yes, no)) |>
  mutate(across(lower:upper, ~ round(.x, 3)))

# Draw the two beta curves
grid <- expand.grid(p = seq(0.15, 0.55, by = 0.002), condition = counts$condition)
grid <- grid |> left_join(counts, by = "condition") |> mutate(density = dbeta(p, yes, no))
ggplot(grid, aes(p, density, colour = condition, fill = condition)) +
  geom_area(alpha = 0.3, position = "identity") +
  labs(x = "Underlying rate of seeking help", y = "Density", colour = NULL, fill = NULL,
       title = "Plausible help-seeking rates, from each condition's sample") +
  theme_minimal()

# How often is the CRMHL rate higher? Draw 10,000 rates from each curve
set.seed(33)
crm <- rbeta(10000, counts$yes[1], counts$no[1])
ctl <- rbeta(10000, counts$yes[2], counts$no[2])
mean(crm > ctl)
round(quantile(crm - ctl, c(0.025, 0.5, 0.975)), 3)
`, expected2:"", plots:[],
task:'Repeat the analysis for a single school, such as S10 (16 of 30 sought help). How much wider is its 95% range than the whole CRMHL condition\'s?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const a=R.int(2,40),b=R.int(2,40),m=a/(a+b);return{q:`<p>A beta distribution has α = ${a} successes and β = ${b} failures. What is its mean? Give three decimals.</p>`,a:+m.toFixed(3),tol:0.0015,hint:'three decimals',sol:`<b>${m.toFixed(3)}.</b> \\(\\alpha/(\\alpha+\\beta) = ${a}/${a+b}\\).`}}
 if(t===1){const l=R.pick([0.25,0.5,1,1.5,2]),tt=R.pick([0.5,1,2,3]),v=Math.exp(-l*tt);return{q:`<p>Walk-ins arrive at λ = ${l} per hour. What is the probability of waiting more than ${tt} hours for the next one? Give three decimals.</p>`,a:+v.toFixed(3),tol:0.0015,hint:'three decimals',sol:`<b>${v.toFixed(3)}.</b> \\(P(T > t) = e^{-\\lambda t} = e^{-${(l*tt).toFixed(2)}}\\). In R: <code>1 - pexp(${tt}, ${l})</code>.`}}
 if(t===2){const l=R.pick([0.2,0.25,0.5,2,4]),m=1/l;return{q:`<p>Events occur at a rate of ${l} per hour. What is the average waiting time between events, in hours?</p>`,a:+m.toFixed(2),tol:0.006,hint:'hours',sol:`<b>${+m.toFixed(2)}.</b> The mean of an exponential is \\(1/\\lambda\\).`}}
 const k=R.int(3,18),n=k+R.int(2,15),p=k/n;return{q:`<p>${k} of ${n} students in a pilot reported benefit. What rate maximizes the likelihood of that result? Give three decimals.</p>`,a:+p.toFixed(3),tol:0.0015,hint:'three decimals',sol:`<b>${p.toFixed(3)}.</b> The maximum likelihood estimate of a rate is the sample proportion, ${k}/${n}.`};
},
chapterTitle:'Continuous distributions: rates and waiting times',
chapter:`<p>The binomial and Poisson describe counts, which jump from one whole number to the next. Many quantities don't jump: a success rate can be 0.7 or 0.7134, and a waiting time can be any positive number. These are <b>continuous</b>, and their distributions are smooth curves called <b>densities</b>.</p>

<h3>Probability is area</h3>
<p>With a continuous variable, the chance of hitting one exact value is zero, so the height of the curve isn't a probability. Instead, the <b>area under the curve</b> over a range is the probability of landing in that range, and the total area is 1. To find a probability, you find an area. R's <code>p</code> functions return the area to the left of a value, so the area between two values is a subtraction: \\(F(b) - F(a)\\).</p>

<h3>Flipping the question: the beta distribution</h3>
<p>In Chapter 3.2, the binomial answered: <i>if</i> the rate is 0.9, how likely are 7 successes in 10? But usually you don't know the rate. A pilot of a program finds 7 of 10 students say it helped. A vendor claims the true rate is 90%. Rather than assume a rate, flip the question: <b>which rates are plausible, given 7 successes and 3 failures?</b></p>
<p>The <b>beta distribution</b> answers that. With \\(\\alpha = 7\\) successes and \\(\\beta = 3\\) failures, its curve rises around 0.7 and spreads widely. Areas under it give probabilities for ranges of the rate.</p>
<div class="example"><b>Worked example</b>With 7 successes and 3 failures, the area above 0.90 is 0.053, so a rate of 90% or more is possible but not well supported. The middle 95% of the curve runs from 0.40 to 0.93. Ten students simply can't pin down a rate. With 70 successes and 30 failures (the same 70%), the middle 95% narrows to about 0.61–0.78.</div>
<p>This reasoning is the heart of <b>Bayesian statistics</b> (Chapter 12.5): start from what the sample shows and describe the plausible values of the unknown rate with a distribution. It fits this site's rule well: you never know the true rate; you describe what your sample makes plausible.</p>

<h3>Likelihood</h3>
<p>The binomial probability of 7 successes in 10, treated as a function of the unknown rate, is called the <b>likelihood</b>. It's highest at \\(p = 0.7\\), the sample proportion. "Pick the parameter value that makes the observed data most probable" is the principle of <b>maximum likelihood</b>, and it's how logistic regression (Module 8) and many other models are fit.</p>

<h3>The exponential distribution: time between events</h3>
<p>The Poisson counts events in an interval. The <b>exponential</b> describes the gaps between them. If walk-ins to a counselor average 0.5 per hour, the average wait between walk-ins is \\(1/0.5 = 2\\) hours, and the chance of waiting more than 2 hours is \\(e^{-1} = 0.37\\). Most gaps are short, a few are long, so the curve starts high and decays. Areas between two times are again subtractions: the chance the next walk-in comes between 30 minutes and 2 hours is <code>pexp(2, 0.5) - pexp(0.5, 0.5)</code> = 0.41.</p>
<p>The Poisson and exponential are two views of the same process: one counts events per interval, the other times the gaps. In Chapter 3.4 you'll combine them in a simulation.</p>

<h3>Applying it to the CRMHL sample</h3>
<p>In the R lab, each condition's help-seeking counts produce a beta curve of plausible rates. The CRMHL curve sits to the right of the control curve with little overlap, and draws from the two curves put the CRMHL rate higher almost every time. That's the same question Module 6 answers with a hypothesis test, approached from a different direction.</p>
<div class="summary"><b>Key points</b><ul><li>For continuous variables, probabilities are areas under a density curve.</li><li>The beta distribution describes plausible rates after α successes and β failures; more data make it narrower.</li><li>The likelihood is highest at the sample proportion (maximum likelihood).</li><li>The exponential models waiting times between events at rate λ; mean wait 1/λ.</li></ul></div>`,
//@@story
story:{title:'Episode 10: Seven out of ten', panels:[
 {bg:'meeting', board:'Pilot: 7 of 10 said it helped', chars:[{who:'santos', x:85, mood:'excited', pose:'point', say:'The vendor says 90% of students benefit!'},{who:'rivera', x:240, mood:'think', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'think', pose:'chin', say:'We only asked ten students. Which rates are plausible from that?'},{who:'linh', x:240, mood:'excited', pose:'clipboard', flip:true, say:'A beta curve!'}]},
 {bg:'class', board:'Beta(7, 3): 40% to 93%', chars:[{who:'mateo', x:85, mood:'surprised', say:'So it could be anywhere from 40% to 93%?!'},{who:'linh', x:240, mood:'smile', flip:true, say:'Ten students can\'t pin it down.'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'For smooth curves, probability is AREA, not height.'}]}
]},
pictures:[
 {at:'Probability is area</h3>', svg:'<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A smooth curve with the area between two points shaded."><rect width="320" height="170" fill="#f3f7ff"/><path d="M20,150 C70,150 90,30 160,30 C230,30 250,150 300,150" fill="none" stroke="#7a5af0" stroke-width="4"/><path d="M120,150 L120,58 C135,40 150,30 160,30 C175,30 190,38 205,56 L205,150 Z" fill="#7a5af0" opacity=".3"/><line x1="15" y1="150" x2="305" y2="150" stroke="#333" stroke-width="2"/><text x="162" y="110" text-anchor="middle" font-size="16" font-weight="700" fill="#4b2fb0">area = probability</text><text x="160" y="20" text-anchor="middle" font-size="11" fill="#555">height is NOT a probability</text></svg>', caption:'Shade between two values; the shaded area is the chance of landing there.'},
 {at:'The exponential distribution: time between events</h3>', tip:'Poisson counts walk-ins per afternoon. Exponential times the gaps between them. Same process, two views.'}
],
challenges:[
 {title:'How plausible is 90%?', who:'santos', mood:'think', ask:'Given 7 successes and 3 failures, what\'s the chance the true rate is above 0.90?',
  task:'<p><code>pbeta(x, a, b)</code> gives the area to the left of x. The area to the right is 1 minus that.</p>',
  starter:String.raw`
p_above_90 <- 1 - pbeta(___, 7, 3)
round(p_above_90, 3)
`, solution:String.raw`
p_above_90 <- 1 - pbeta(0.90, 7, 3)
round(p_above_90, 3)
`, check:String.raw`
if (!exists("p_above_90") || abs(p_above_90 - (1 - pbeta(0.9, 7, 3))) > 1e-9) "Use 0.90 as the cutoff." else TRUE
`, hint:'The cutoff is 90%, written as a proportion.', win:'About 0.05. Possible, but the vendor\'s claim isn\'t well supported by ten students.'},
 {title:'More data, narrower curve', who:'linh', mood:'excited', ask:'What if we had 70 successes and 30 failures instead?',
  task:'<p><code>qbeta()</code> finds the values that cut off 2.5% and 97.5%: the middle 95% of plausible rates. Compare 7/3 with 70/30.</p>',
  starter:String.raw`
small <- qbeta(c(0.025, 0.975), 7, 3)
big   <- qbeta(c(0.025, 0.975), ___, 30)
round(rbind(small, big), 3)
`, solution:String.raw`
small <- qbeta(c(0.025, 0.975), 7, 3)
big   <- qbeta(c(0.025, 0.975), 70, 30)
round(rbind(small, big), 3)
`, check:String.raw`
if (!exists("big") || abs(big[1] - qbeta(0.025, 70, 30)) > 1e-9) "Use 70 successes." else TRUE
`, hint:'Successes come first: 70.', win:'Same 70% rate, but the plausible range shrinks from about 0.40–0.93 to 0.61–0.78.'},
 {title:'Waiting for a walk-in', who:'rivera', mood:'smile', ask:'Walk-ins average 0.5 per hour. How often do I wait more than 2 hours?',
  task:'<p><code>pexp(t, rate)</code> is the chance the wait is at most t. Then simulate 10,000 waits with <code>rexp()</code> to check.</p>',
  starter:String.raw`
p_long <- 1 - pexp(2, rate = ___)
round(p_long, 3)
set.seed(8)
waits <- rexp(10000, rate = 0.5)
hist(waits, breaks = 40, col = "#2a9d8f", main = "Hours until the next walk-in", xlab = "Hours")
mean(waits > 2)
`, solution:String.raw`
p_long <- 1 - pexp(2, rate = 0.5)
round(p_long, 3)
set.seed(8)
waits <- rexp(10000, rate = 0.5)
hist(waits, breaks = 40, col = "#2a9d8f", main = "Hours until the next walk-in", xlab = "Hours")
mean(waits > 2)
`, check:String.raw`
if (!exists("p_long") || abs(p_long - exp(-1)) > 1e-9) "The rate is 0.5 walk-ins per hour." else TRUE
`, hint:'Rate = 0.5.', win:'e⁻¹ ≈ 0.37, and the simulation agrees. Most gaps are short; a few are long.'}
],
//@@end
//@@comic
comic:[{"cap": "A vendor pitches a new program to Principal Santos.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "pose": "phone", "say": "They claim 90% of students say it helps. Our pilot: 7 of 10 said it helped.", "x": 85}, {"who": "linh", "mood": "think", "say": "Which true rates are plausible, given 7 of 10?", "x": 240, "flip": true}]}, {"cap": "Continuous variables: probability is AREA.", "w": 2, "board": "<div class=\"math-box\">$$P(a \\le X \\le b) = \\int_a^b f(x)\\,dx = F(b) - F(a)$$</div>\nThe chance of any exact value is 0. The curve's height is a density; only areas are probabilities. Total area = 1.", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "The beta distribution: plausible rates.", "w": 2, "board": "<div class=\"math-box\">$$f(p) \\propto p^{\\alpha-1}(1-p)^{\\beta-1}, \\qquad \\text{mean} = \\frac{\\alpha}{\\alpha+\\beta}$$</div>\nα = 7 successes, β = 3 failures.", "bg": "#ffffff"}, {"bg": "class", "boardText": "1 - pbeta(0.90, 7, 3)", "w": 2, "sfx": "0.053", "chars": [{"who": "amara", "pose": "point", "say": "Area above 0.90 is only 0.053. Possible, but not well supported!", "x": 85}, {"who": "linh", "mood": "think", "say": "The middle 95% runs from 0.40 to 0.93. Ten students can't pin down a rate.", "x": 240, "flip": true}]}, {"bg": "class", "w": 2, "chars": [{"who": "mateo", "mood": "smile", "say": "With 70 of 100, the same 70%, the middle 95% narrows to about 0.61–0.78.", "x": 160}]}, {"cap": "Likelihood: which rate makes the data most probable?", "w": 2, "board": "<div class=\"math-box\">$$L(p) = \\binom{10}{7}p^7(1-p)^3$$</div>\n<div class=\"math-box\">$$\\frac{d}{dp}\\big[7\\ln p + 3\\ln(1-p)\\big] = \\frac{7}{p} - \\frac{3}{1-p} = 0 \\Rightarrow p = 0.7$$</div>\nThe maximum likelihood estimate is the sample proportion.", "bg": "#ffffff"}, {"cap": "The exponential: waiting between events.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "Walk-ins average 0.5 per hour. How long until the next one?", "x": 160}]}, {"w": 2, "board": "<div class=\"math-box\">$$f(t) = \\lambda e^{-\\lambda t}, \\qquad P(T > t) = e^{-\\lambda t}, \\qquad E[T] = \\frac{1}{\\lambda}$$</div>\nAverage wait 1/0.5 = 2 hours. P(wait > 2 h) = e<sup>−1</sup> = 0.37.", "bg": "#ffffff"}, {"bg": "office", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Waiting more than t means ZERO events in t hours: Poisson with mean λt gives e<sup>−λt</sup>. Two views of one process!", "x": 85}, {"who": "rivera", "mood": "smile", "say": "And between 30 minutes and 2 hours: pexp(2, 0.5) − pexp(0.5, 0.5) = 0.41.", "x": 240, "flip": true}]}, {"pic": 1, "w": 2}, {"cap": "Back to our sample.", "bg": "meeting", "w": 2, "chars": [{"who": "amara", "mood": "excited", "say": "Beta curves for each condition: the CRMHL curve sits right of control with little overlap.", "x": 85}, {"who": "santos", "mood": "smile", "say": "Same question as a hypothesis test, from a different direction.", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "You never know the true rate. Describe which rates your sample makes plausible!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'For a continuous variable, a probability is:',o:['The height of the density curve','An area under the density curve','Always 0'],a:1,w:'Heights are densities; areas over ranges are probabilities.'},
 {q:'Beta curves for 7/3 and 70/30 successes/failures both center near 0.7. The 70/30 curve is:',o:['Wider','Narrower','The same'],a:1,w:'More data make the plausible range of rates narrower.'},
 {q:'Walk-ins average 2 per hour. The average wait between walk-ins is:',o:['2 hours','30 minutes','1 hour'],a:1,w:'Mean wait = 1/λ = 0.5 hours.'}],
defend:[
{q:'A pilot found 7 of 10 students benefited. Can you say the program works for 70% of students?',a:'70% is the best single estimate, but with only 10 students the plausible rates range from about 40% to 93%. I\'d report the estimate with that range and collect more data before making a claim about the rate.'},
{q:'What is a likelihood, and how is it different from a probability?',a:'A probability treats the parameter as fixed and asks how likely different data are. A likelihood fixes the observed data and asks how well each parameter value explains them. The maximum likelihood estimate is the parameter value under which the observed data are most probable.'}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 3: "Probability distributions" (beta distribution, exponential distribution, likelihood).',
next:['3.4 Monte Carlo simulation','3-4-monte-carlo.html']
});
