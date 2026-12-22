Lesson({
id:'3.2', level:3, topic:'Probability', title:'Discrete distributions: Bernoulli, binomial, Poisson',
question:'If each student has a 32% chance of seeking help, how many in a class of 10 will?',
intro:`<p>A <b>probability distribution</b> lists every possible outcome and how likely each one is. For counts, three distributions cover a lot of ground: the <b>Bernoulli</b> (one yes/no trial), the <b>binomial</b> (the number of yeses in n trials) and the <b>Poisson</b> (the number of events in a stretch of time). In this lab you'll build each one and find probabilities by adding up bars.</p>`,
predict:{q:'each of 10 students independently has a 0.32 chance of seeking help. Is it unusual for 6 or more of them to seek help?',options:['Yes, it happens less than 10% of the time','No, it happens about a third of the time'],answer:0,
 go:'Choose Binomial, set n = 10 and p = 0.32, then move "Shade k or more" to 6. Then explore the Bernoulli and Poisson.',
 reveal:'The binomial gives P(X ≥ 6) ≈ 0.064. Three is the most likely count; six or more happens in only about 1 class in 16. A classroom where 6 of 10 sought help would hint that something about that class is different.'},
lab(el,A){
 const st=A.state; st.d=st.d??1; st.n=st.n||10; st.p=st.p??0.32; st.lam=st.lam??1.4; st.k=st.k??6;
 const chips=A.div(el,'chips'); const svg=A.svg(el,250,'Bar chart of the probability of each count, with the shaded tail');
 const set=A.stats(el,[{id:'tail',label:'P(X ≥ k)',color:'var(--a)'},{id:'mean',label:'Mean'},{id:'var',label:'Variance'}]);
 const names=['Bernoulli','Binomial','Poisson'];
 const pmf=()=>{if(st.d===0)return[1-st.p,st.p];if(st.d===1)return Array.from({length:st.n+1},(_,k)=>A.S.dbinom(k,st.n,st.p));
  const K=Math.max(10,Math.ceil(st.lam+4*Math.sqrt(st.lam)));const out=[];let f=Math.exp(-st.lam);for(let k=0;k<=K;k++){out.push(f);f*=st.lam/(k+1)}return out;};
 const draw=w=>{const P=pmf(),K=P.length,x=A.D.scale(-0.5,K-0.5,24,w-14),bw=Math.max(2,(x(1)-x(0))*0.8),ym=Math.max(...P);
  let h=`<line x1="24" y1="210" x2="${w-14}" y2="210" stroke="var(--line)" stroke-width="2"/>`;
  P.forEach((p,k)=>{const y=210-180*p/ym;h+=`<rect x="${x(k)-bw/2}" y="${y}" width="${bw}" height="${210-y}" rx="2" fill="${k>=st.k?'var(--a)':'var(--b)'}" opacity="${k>=st.k?1:.55}"/>`;
   if(K<=26||k%2===0)h+=`<text x="${x(k)}" y="228" text-anchor="middle" font-size="11" fill="var(--mute)">${k}</text>`;
   if(K<=12&&p>=0.01&&bw>=22)h+=`<text x="${x(k)}" y="${y-4}" text-anchor="middle" font-size="10" fill="var(--mute)">${p.toFixed(3)}</text>`});
  h+=`<text x="${w-16}" y="246" text-anchor="end" font-size="12" fill="var(--mute)">${st.d===2?'walk-ins per afternoon':'number who seek help'}</text>`;svg.innerHTML=h;};
 const re=A.resize(svg,draw);
 let sn,sp,sl;
 const upd=()=>{const P=pmf();const t=P.slice(st.k).reduce((a,b)=>a+b,0);set('tail',t.toFixed(3));
  const m=st.d===0?st.p:st.d===1?st.n*st.p:st.lam,v=st.d===0?st.p*(1-st.p):st.d===1?st.n*st.p*(1-st.p):st.lam;set('mean',m.toFixed(2));set('var',v.toFixed(2));
  chips.innerHTML=names.map((n,i)=>`<button data-d="${i}" class="${i===st.d?'ok':''}">${n}</button>`).join('');
  chips.querySelectorAll('button').forEach(b=>b.onclick=()=>{st.d=+b.dataset.d;upd()});
  sn.el.parentElement.style.display=st.d===1?'':'none';sp.el.parentElement.style.display=st.d===2?'none':'';sl.el.parentElement.style.display=st.d===2?'':'none';
  re();st.seen=st.seen||{};st.seen[st.d]=1;A.save();if(Object.keys(st.seen).length>=3)A.done();};
 sn=A.slider(el,{id:'n',label:'Trials n',min:1,max:40,value:st.n,on:v=>{st.n=v;upd()}});
 sp=A.slider(el,{id:'p',label:'Probability p',min:0.02,max:0.98,step:0.02,value:st.p,fmt:v=>v.toFixed(2),on:v=>{st.p=v;upd()}});
 sl=A.slider(el,{id:'lam',label:'Rate λ (average per afternoon)',min:0.2,max:12,step:0.2,value:st.lam,fmt:v=>v.toFixed(1),on:v=>{st.lam=v;upd()}});
 A.slider(el,{id:'k',label:'Shade k or more',min:0,max:40,value:st.k,on:v=>{st.k=v;upd()}});
 upd();
},
mathTitle:'Three distributions for counts',
math:`<p><b>Bernoulli.</b> One trial with two outcomes: success (1) with probability \\(p\\) and failure (0) with probability \\(1-p\\). Did this student seek help?</p>
<div class="math-box" data-say="A Bernoulli variable equals 1 with probability p and 0 with probability 1 minus p. Its mean is p and its variance is p times 1 minus p.">$$P(X=1)=p,\\quad P(X=0)=1-p,\\qquad E[X]=p,\\quad \\text{Var}(X)=p(1-p)$$</div>
<p><b>Binomial.</b> The number of successes in \\(n\\) independent Bernoulli trials with the same \\(p\\):</p>
<div class="math-box" data-say="The probability of exactly k successes in n trials is n choose k, times p to the k, times 1 minus p to the n minus k.">$$P(X=k)=\\binom{n}{k}p^{k}(1-p)^{n-k},\\qquad E[X]=np,\\quad \\text{Var}(X)=np(1-p)$$</div>
<p>\\(\\binom{n}{k} = \\frac{n!}{k!(n-k)!}\\) counts the ways to choose which \\(k\\) of the \\(n\\) trials succeed; \\(p^k(1-p)^{n-k}\\) is the probability of any one such arrangement.</p>
<p><b>Poisson.</b> The number of events in a fixed interval when events happen independently at an average rate \\(\\lambda\\) ("lambda"):</p>
<div class="math-box" data-say="The probability of exactly k events is lambda to the k, times e to the minus lambda, divided by k factorial. Its mean and its variance both equal lambda.">$$P(X=k)=\\frac{\\lambda^{k}e^{-\\lambda}}{k!},\\qquad E[X]=\\text{Var}(X)=\\lambda$$</div>
<p><b>Cumulative probabilities</b> add up bars: \\(P(X \\le k) = \\sum_{j=0}^{k}P(X=j)\\), and \\(P(X \\ge k) = 1 - P(X \\le k-1)\\). In R: <code>dbinom()</code> gives one bar, <code>pbinom()</code> the cumulative sum, <code>rbinom()</code> random draws. The Poisson versions are <code>dpois()</code>, <code>ppois()</code> and <code>rpois()</code>.</p>`,
derive:`<p><b>Mean and variance of the binomial.</b> Write the count as a sum of \\(n\\) independent Bernoulli variables, \\(X = X_1 + \\dots + X_n\\). Each has \\(E[X_i] = 1\\cdot p + 0\\cdot(1-p) = p\\). Since \\(X_i^2 = X_i\\) for 0/1 variables, \\(E[X_i^2] = p\\), so</p>
<div class="math-box" data-say="The variance of one Bernoulli trial is p minus p squared, which is p times 1 minus p.">$$\\text{Var}(X_i) = E[X_i^2] - (E[X_i])^2 = p - p^2 = p(1-p)$$</div>
<p>Means always add, and for independent variables variances add too:</p>
<div class="math-box" data-say="So the binomial mean is n p and its variance is n p times 1 minus p.">$$E[X] = np, \\qquad \\text{Var}(X) = np(1-p)$$</div>
<p><b>The Poisson as a limit of the binomial.</b> Split an afternoon into \\(n\\) tiny slices, each with a small chance \\(p = \\lambda/n\\) of a walk-in. The count is binomial. As \\(n \\to \\infty\\),</p>
<div class="math-box" data-say="As n grows with n p held at lambda, the binomial probability approaches lambda to the k times e to the minus lambda over k factorial.">$$\\binom{n}{k}\\Big(\\frac{\\lambda}{n}\\Big)^{k}\\Big(1-\\frac{\\lambda}{n}\\Big)^{n-k} \\;\\longrightarrow\\; \\frac{\\lambda^k}{k!}e^{-\\lambda}$$</div>
<p>because \\(\\binom{n}{k}/n^k \\to 1/k!\\) and \\((1-\\lambda/n)^n \\to e^{-\\lambda}\\). The variance \\(np(1-p) = \\lambda(1-\\lambda/n) \\to \\lambda\\), which is why a Poisson's variance equals its mean.</p>`,
r:{code:String.raw`
# Binomial: 10 students, each with a 0.32 chance of seeking help
dbinom(3, size = 10, prob = 0.32)                 # P(exactly 3)
round(dbinom(0:10, size = 10, prob = 0.32), 3)    # the whole distribution
1 - pbinom(5, size = 10, prob = 0.32)             # P(6 or more)
pbinom(5, 10, 0.32, lower.tail = FALSE)           # the same thing

# Simulate 10,000 classes and compare with the formulas
set.seed(3)
classes <- rbinom(10000, size = 10, prob = 0.32)
mean(classes >= 6)
c(mean = mean(classes), var = var(classes), np = 10 * 0.32, npq = 10 * 0.32 * 0.68)

# Poisson: a counselor sees on average 1.4 walk-ins per afternoon
round(dpois(0:5, lambda = 1.4), 3)
ppois(3, lambda = 1.4, lower.tail = FALSE)        # P(4 or more)
`, expected:""},
task:'What is the probability that <i>none</i> of the 10 students seeks help? Predict it with \\((1-p)^{10}\\), then check with <code>dbinom(0, 10, 0.32)</code>.',
terms:[['Random variable','A number determined by chance, like the count of students who seek help.'],['Probability distribution','A list or formula giving the probability of every possible value.'],['Probability mass function (PMF)','For a discrete variable, the probability of each exact value.'],['Cumulative probability','The probability of being at or below a value: the sum of the bars up to it.'],['Bernoulli trial','A single yes/no event with success probability p.'],['Overdispersion','Variation in counts larger than the model (binomial or Poisson) predicts.']],
r2:{title:'Do binomial and Poisson models fit the CRMHL counts?', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>Distributions are models you can check against data. If every student in a condition had the same chance of seeking help, school-level counts would vary like a binomial. Counselor visits might follow a Poisson. You'll compare each model's predictions with what the sample shows; where they disagree, the mismatch is informative.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")

# 1. Bernoulli: the sample proportion estimates p
p_hat <- mean(survey$sought_help, na.rm = TRUE)
round(p_hat, 3)

# 2. Binomial: school counts of students who sought help, within each condition
by_school <- survey |> filter(!is.na(sought_help)) |>
  group_by(school_id, condition) |> summarise(n = n(), k = sum(sought_help), .groups = "drop")
by_school |> group_by(condition) |>
  summarise(p = sum(k) / sum(n), mean_k = mean(k), observed_var = var(k),
            binomial_var = mean(n) * p * (1 - p)) |>
  mutate(across(where(is.numeric), ~ round(.x, 2)))

# How surprising is the CRMHL school with the most help-seekers?
crm <- by_school |> filter(condition == "CRMHL")
top <- crm[which.max(crm$k), ]
p_crm <- sum(crm$k) / sum(crm$n)
top
pbinom(top$k - 1, top$n, p_crm, lower.tail = FALSE)   # P(X >= observed) under the binomial

# 3. Poisson: counselor visits
v <- survey$counselor_visits
round(c(mean = mean(v), variance = var(v)), 2)
obs <- prop.table(table(factor(pmin(v, 6), levels = 0:6)))
pois <- c(dpois(0:5, mean(v)), ppois(5, mean(v), lower.tail = FALSE))
round(rbind(observed = obs, poisson = pois), 3)

fit <- data.frame(visits = rep(0:6, 2), share = c(as.numeric(obs), pois),
                  source = rep(c("Observed", "Poisson model"), each = 7))
ggplot(fit, aes(factor(visits), share, fill = source)) +
  geom_col(position = "dodge") +
  scale_x_discrete(labels = c(0:5, "6+")) +
  labs(x = "Counselor visits", y = "Share of students", fill = NULL,
       title = "Counselor visits: more zeros and more high counts than a Poisson predicts") +
  theme_minimal()
`, expected2:"", plots:[],
task:'Try a negative binomial, which allows extra spread: <code>round(dnbinom(0:5, size = 0.5, mu = mean(v)), 3)</code>. Does it match the observed shares better than the Poisson?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const n=R.int(5,12),p=R.pick([0.2,0.25,0.3,0.32,0.4,0.5]),k=R.int(0,Math.min(n,5)),v=S.dbinom(k,n,p);return{q:`<p>${n} students each have probability ${p} of seeking help, independently. What is P(exactly ${k} seek help)? Give three decimals.</p>`,a:+v.toFixed(3),tol:0.0015,hint:'three decimals',sol:`<b>${v.toFixed(3)}.</b> \\(\\binom{${n}}{${k}}(${p})^{${k}}(${+(1-p).toFixed(2)})^{${n-k}}\\) = ${S.choose(n,k)} × ${Math.pow(p,k).toPrecision(4)} × ${Math.pow(1-p,n-k).toPrecision(4)}. In R: <code>dbinom(${k}, ${n}, ${p})</code>.`}}
 if(t===1){const n=R.int(10,60),p=R.pick([0.1,0.2,0.3,0.32,0.5]),w=R.int(0,1),v=w?n*p*(1-p):n*p;return{q:`<p>A binomial has n = ${n} and p = ${p}. What is its ${w?'variance':'mean'}? Give two decimals.</p>`,a:+v.toFixed(2),tol:0.006,hint:'two decimals',sol:`<b>${v.toFixed(2)}.</b> ${w?`np(1 − p) = ${n} × ${p} × ${+(1-p).toFixed(2)}`:`np = ${n} × ${p}`}.`}}
 if(t===2){const l=R.pick([0.5,1,1.4,2,3]),k=R.int(0,4),v=Math.pow(l,k)*Math.exp(-l)/[1,1,2,6,24][k];return{q:`<p>Walk-ins to a counselor follow a Poisson with λ = ${l} per afternoon. What is P(exactly ${k} walk-ins)? Give three decimals.</p>`,a:+v.toFixed(3),tol:0.0015,hint:'three decimals',sol:`<b>${v.toFixed(3)}.</b> \\(\\lambda^k e^{-\\lambda}/k! = ${l}^{${k}} e^{-${l}}/${k}!\\). In R: <code>dpois(${k}, ${l})</code>.`}}
 const n=R.int(4,10),p=R.pick([0.1,0.2,0.3,0.32]),v=1-Math.pow(1-p,n);return{q:`<p>${n} students each have probability ${p} of seeking help. What is P(at least one seeks help)? Give three decimals.</p>`,a:+v.toFixed(3),tol:0.0015,hint:'three decimals',sol:`<b>${v.toFixed(3)}.</b> Use the complement: 1 − P(none) = 1 − ${+(1-p).toFixed(2)}<sup>${n}</sup>.`};
},
chapterTitle:'Probability distributions for counts',
chapter:`<p>Chapter 3.1 found probabilities for single events. A <b>probability distribution</b> does it for every possible outcome at once. Once you know which distribution describes a process, you can answer any probability question about it, simulate it, and judge whether an observation is surprising.</p>

<h3>Random variables</h3>
<p>A <b>random variable</b> turns an uncertain outcome into a number: 1 if a student seeks help and 0 if not; the number of students in a class who seek help; the number of walk-ins a counselor gets on a Tuesday afternoon. Random variables are <b>discrete</b> when they take separate values you can list (0, 1, 2, …) and <b>continuous</b> when they can take any value in a range (Chapter 3.3). A discrete distribution is drawn as bars, one per value, and the bars add up to 1.</p>

<h3>The Bernoulli distribution: one yes or no</h3>
<p>The simplest distribution has two outcomes. A student seeks help (1) with probability \\(p\\) or doesn't (0) with probability \\(1 - p\\). Its mean is \\(p\\), which is why the mean of a 0/1 column is a proportion. From a sample you estimate \\(p\\) with \\(\\hat{p}\\), the share of 1s: 179 of 564 CRMHL students sought help, so \\(\\hat{p} = 0.32\\).</p>

<h3>The binomial distribution: how many out of n</h3>
<p>Repeat a Bernoulli trial \\(n\\) times, independently and with the same \\(p\\), and count the successes. That count follows a <b>binomial distribution</b>. The formula multiplies the probability of one particular arrangement of \\(k\\) successes, \\(p^k(1-p)^{n-k}\\), by the number of arrangements, \\(\\binom{n}{k}\\).</p>
<div class="example"><b>Worked example</b>In a class of 10 where each student has a 0.32 chance of seeking help, the most likely count is 3 (probability 0.26). The chance that 6 or more seek help is <code>pbinom(5, 10, 0.32, lower.tail = FALSE)</code> = 0.064. If a counselor saw 6 of 10 students seek help, she'd have reason to think this class differs from the average.</div>
<p>That reasoning, "how likely is a result this extreme if nothing special is going on?", is the core of hypothesis testing in Module 6.</p>
<p>The binomial's two assumptions matter. <b>Independence</b>: one student's choice doesn't affect another's. <b>Constant p</b>: every student has the same chance. In real schools neither holds exactly; friends influence each other and schools differ. When counts vary more than \\(np(1-p)\\) predicts, that extra variation is called <b>overdispersion</b>, and it's one reason Chapter 12.1 introduces multilevel models.</p>

<h3>The Poisson distribution: events in an interval</h3>
<p>Sometimes there's no fixed number of trials, just events happening over time: walk-ins per afternoon, emails per hour, website visits per minute. If events occur independently at a steady average rate \\(\\lambda\\), the count per interval follows a <b>Poisson distribution</b>. Its signature is that the mean and variance are equal, both \\(\\lambda\\).</p>
<p>Counselor visits look like a Poisson candidate, but in the sample the mean is 1.37 and the variance is about 6. The Poisson underpredicts both zero visits and high counts, because students differ in need: most have none, and a few have a lot. A distribution is a model, and checking its fit tells you something real about the students.</p>

<h3>Distributions in R</h3>
<p>R uses a consistent naming scheme. For a distribution called <code>binom</code> (or <code>pois</code>, <code>norm</code>, <code>t</code>…):</p>
<ul><li><code>d</code>: the probability of an exact value (the bar height): <code>dbinom(3, 10, 0.32)</code></li>
<li><code>p</code>: the cumulative probability up to a value: <code>pbinom(5, 10, 0.32)</code></li>
<li><code>q</code>: the value at a given cumulative probability (the inverse of <code>p</code>)</li>
<li><code>r</code>: random draws, for simulation: <code>rbinom(1000, 10, 0.32)</code></li></ul>
<div class="summary"><b>Key points</b><ul><li>A distribution gives the probability of every outcome; discrete distributions are bars that sum to 1.</li><li>Bernoulli: one trial, mean p. Binomial: successes in n trials, mean np, variance np(1 − p).</li><li>Poisson: events in an interval, mean = variance = λ.</li><li>Check a model against the sample; extra spread (overdispersion) means the simple model's assumptions fail.</li></ul></div>`,
//@@story
story:{title:'Episode 9: Six hands in the air', panels:[
 {bg:'class', board:'Who talked to a counselor this year?', chars:[{who:'amara', x:85, mood:'surprised', say:'Six of the ten kids in my advisory raised their hands!'},{who:'mateo', x:240, mood:'surprised', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'think', say:'If each student has a 32% chance, is six out of ten unusual?'},{who:'linh', x:240, mood:'excited', pose:'clipboard', flip:true, say:'That\'s a binomial question!'}]},
 {bg:'class', board:'P(X ≥ 6) = 0.064', chars:[{who:'linh', x:85, mood:'happy', pose:'point', say:'It happens in only about 1 class in 16.'},{who:'amara', x:240, mood:'excited', flip:true, say:'So my advisory might be special!'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', say:'d gives one bar, p adds up bars, q goes backwards, r simulates.'}]}
]},
pictures:[
 {at:'The Poisson distribution: events in an interval</h3>', tip:'Bernoulli: one coin. Binomial: count heads in n coins. Poisson: count events in a stretch of time.'},
 {at:'Distributions in R</h3>', panel:{bg:'office', alt:'Ms. Rivera\'s calendar with walk-in counts per afternoon.', prop:'<rect x="150" y="30" width="150" height="120" rx="6" fill="#fff" stroke="#999" stroke-width="2"/><rect x="150" y="30" width="150" height="22" rx="6" fill="#e8643c"/><text x="225" y="46" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">Walk-ins</text><text x="225" y="82" text-anchor="middle" font-size="16">2  0  1  3  1</text><text x="225" y="112" text-anchor="middle" font-size="16">1  2  0  1  2</text><text x="225" y="140" text-anchor="middle" font-size="11" fill="#666">average 1.3 per afternoon</text>', chars:[{who:'rivera', x:70, mood:'smile', say:'Walk-ins per afternoon: a Poisson count.', bx:100}]}, caption:'Counts of events in equal time windows are the Poisson\'s home turf.'}
],
challenges:[
 {title:'Exactly 3 out of 10', who:'linh', mood:'excited', ask:'What\'s the chance exactly 3 of 10 students sought help?',
  task:'<p><code>dbinom(k, size, prob)</code> gives the probability of exactly k successes.</p>',
  starter:String.raw`
p3 <- dbinom(___, size = 10, prob = 0.32)
round(p3, 3)
`, solution:String.raw`
p3 <- dbinom(3, size = 10, prob = 0.32)
round(p3, 3)
`, check:String.raw`
if (!exists("p3") || abs(p3 - dbinom(3, 10, 0.32)) > 1e-12) "Ask dbinom() for k = 3." else TRUE
`, hint:'k is the number of successes you want: 3.', win:'About 0.26, the most likely single count.'},
 {title:'Six or more', who:'amara', mood:'surprised', ask:'And six or more, like my advisory?',
  task:'<p><code>pbinom(q, size, prob)</code> adds up bars from 0 to q. Six or more is everything <i>above</i> 5.</p>',
  starter:String.raw`
p6plus <- 1 - pbinom(___, size = 10, prob = 0.32)
round(p6plus, 3)
`, solution:String.raw`
p6plus <- 1 - pbinom(5, size = 10, prob = 0.32)
round(p6plus, 3)
`, check:String.raw`
if (!exists("p6plus") || abs(p6plus - (1 - pbinom(5, 10, 0.32))) > 1e-12) "1 minus P(X ≤ 5) gives P(X ≥ 6)." else TRUE
`, hint:'P(X ≥ 6) = 1 − P(X ≤ 5).', win:'0.064: about 1 advisory in 16.'},
 {title:'Simulate 10,000 advisories', who:'mateo', mood:'think', ask:'Show me a picture of all the possible classes.',
  task:'<p>Simulate 10,000 classes of 10 with <code>rbinom()</code>, draw the bar chart, and check the share with 6 or more.</p>',
  starter:String.raw`
set.seed(3)
classes <- rbinom(10000, size = 10, prob = ___)
barplot(table(classes), col = "#7a5af0", main = "10,000 simulated advisories",
        xlab = "Students who sought help")
mean(classes >= 6)
`, solution:String.raw`
set.seed(3)
classes <- rbinom(10000, size = 10, prob = 0.32)
barplot(table(classes), col = "#7a5af0", main = "10,000 simulated advisories",
        xlab = "Students who sought help")
mean(classes >= 6)
`, check:String.raw`
if (!exists("classes") || length(classes) != 10000 || abs(mean(classes) - 3.2) > 0.1) "Use prob = 0.32." else TRUE
`, hint:'Each student\'s chance is 0.32.', win:'The simulated share of 6+ is close to 0.064. Simulation and formula agree.'}
],
//@@end
//@@comic
comic:[{"cap": "In Mr. Lee's class, 6 of 10 students sought help this semester.", "bg": "class", "w": 2, "chars": [{"who": "mateo", "mood": "surprised", "say": "The school rate is only 0.32. Is this class special, or just lucky?", "x": 85}, {"who": "linh", "mood": "think", "say": "A probability distribution can tell us how surprising 6 of 10 is.", "x": 240, "flip": true}]}, {"cap": "Random variables.", "w": 2, "board": "<p>A <b>random variable</b> turns an uncertain outcome into a number. <b>Discrete</b>: separate values you can list (0, 1, 2...). Its distribution is bars that sum to 1.</p>", "bg": "#ffffff"}, {"cap": "Bernoulli: one yes or no.", "w": 2, "board": "<div class=\"math-box\">$$P(X=1)=p,\\quad P(X=0)=1-p,\\qquad E[X]=p,\\quad \\text{Var}(X)=p(1-p)$$</div>\n179 of 564 CRMHL students sought help: p̂ = 0.32.", "bg": "#ffffff"}, {"cap": "Binomial: how many successes in n trials.", "w": 2, "board": "<div class=\"math-box\">$$P(X=k)=\\binom{n}{k}p^{k}(1-p)^{n-k}$$</div>\n<div class=\"math-box\">$$E[X]=np,\\qquad \\text{Var}(X)=np(1-p)$$</div>", "bg": "#ffffff"}, {"bg": "class", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "p<sup>k</sup>(1−p)<sup>n−k</sup> is the chance of ONE arrangement. The binomial coefficient n!/(k!(n−k)!) counts how many arrangements there are.", "x": 160}]}, {"pic": 0, "w": 2}, {"bg": "class", "boardText": "pbinom(5, 10, 0.32, lower.tail = FALSE)", "w": 2, "sfx": "0.064", "chars": [{"who": "linh", "mood": "excited", "pose": "point", "say": "The most likely count is 3 (probability 0.26). Six or more? Only 0.064!", "x": 85}, {"who": "mateo", "mood": "smile", "say": "So 6 of 10 is pretty unusual. That's the logic of hypothesis testing!", "x": 240, "flip": true}]}, {"cap": "Why np and np(1 − p)?", "w": 2, "board": "<p>X = X₁ + ... + X<sub>n</sub>, each Bernoulli. Since X<sub>i</sub>² = X<sub>i</sub>, Var(X<sub>i</sub>) = p − p² = p(1 − p). Means add; for independent trials, variances add too.</p>", "bg": "#ffffff"}, {"bg": "class", "w": 1, "chars": [{"who": "amara", "mood": "think", "say": "But friends influence each other...", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "worried", "say": "Then counts vary more than np(1−p). That's overdispersion.", "x": 160}]}, {"cap": "Poisson: events in an interval.", "w": 2, "board": "<div class=\"math-box\">$$P(X=k)=\\frac{\\lambda^{k}e^{-\\lambda}}{k!},\\qquad E[X]=\\text{Var}(X)=\\lambda$$</div>\nWalk-ins per afternoon at average rate λ. It's the limit of a binomial with many tiny slices, p = λ/n.", "bg": "#ffffff"}, {"bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "Counselor visits: mean 1.37 but variance about 6. The Poisson underpredicts zeros AND big counts, because students differ in need.", "x": 160}]}, {"pic": 1, "w": 2}, {"cap": "R's naming scheme.", "w": 2, "board": "<ul><li><b>d</b>: one bar, dbinom(3, 10, 0.32)</li><li><b>p</b>: cumulative, pbinom(5, 10, 0.32)</li><li><b>q</b>: the value at a probability</li><li><b>r</b>: random draws, rbinom(1000, 10, 0.32)</li></ul>\nSame for pois, norm, t... P(X ≥ k) = 1 − P(X ≤ k − 1).", "bg": "#ffffff"}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Pick a distribution, then check it against your sample!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Which distribution describes the number of students, out of 25, who return a consent form?',o:['Bernoulli','Binomial','Poisson'],a:1,w:'A fixed number of yes/no trials.'},
 {q:'A Poisson distribution has mean 4. Its variance is:',o:['2','4','16'],a:1,w:'For a Poisson, variance equals the mean.'},
 {q:'pbinom(5, 10, 0.32) gives:',o:['P(X = 5)','P(X ≤ 5)','P(X ≥ 5)'],a:1,w:'The p functions are cumulative: everything up to and including 5.'}],
defend:[
{q:'Why didn\'t you model counselor visits as Poisson?',a:'The sample variance (about 6) is far above the mean (1.37), and the Poisson underpredicts zeros and high counts. That overdispersion means students differ in their underlying rate, so a negative binomial or a model with student-level predictors fits better.'},
{q:'What assumptions does the binomial make, and do they hold for help-seeking within a school?',a:'Independent trials with a constant probability. Students in a school influence each other and differ in need, so both are violated to some degree. The sign is that school counts vary more than np(1 − p), which is why clustered data need multilevel methods.'}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 3: "Probability distributions" (Bernoulli, discrete, binomial and Poisson distributions).',
next:['3.3 Continuous distributions: beta and exponential','3-3-beta-exponential.html']
});
