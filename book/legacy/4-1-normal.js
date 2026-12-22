Lesson({
id:'4.1', level:4, topic:'The normal distribution', title:'The normal distribution',
question:'Why do so many measurements pile up in a bell shape, and how do I use that shape?',
intro:`<p>Add up many small, independent influences and the total tends to fall in a symmetric bell shape: the <b>normal distribution</b>. Sleep hours, test scores and measurement errors often look roughly like it. Once a normal curve fits a sample well, areas under the curve answer questions like "what share of students sleep less than 6 hours?" In this lab you'll fit a curve to a sample of 600 students and compare its answers with the actual counts.</p>`,
predict:{q:'a normal curve fitted to the sample (x̄ = 7.9 hours, s = 1.2) is used to estimate the share of students sleeping under 6 hours. It will say about:',options:['1%','5%','20%'],answer:1,
 go:'Set the range to 0–6 hours and compare the curve\'s area with the actual share of the sample. Then try other ranges, and switch to the skewed variable.',
 reveal:'6 hours is about 1.6 standard deviations below the mean, and the curve puts about 5% of its area there. The sample actually has about 4%. For a bell-shaped variable the curve is a good summary; for a skewed one like counselor visits it fails badly.'},
lab(el,A){
 const st=A.state; st.v=st.v??0; st.a=st.a??0; st.b=st.b??6; const r=A.S.rng(41);
 const sleep=Array.from({length:600},()=>Math.round(Math.max(4.5,Math.min(12,A.S.rnorm(r,7.91,1.19)))*10)/10);
 const visits=Array.from({length:600},()=>{const g=r()<0.55?0:Math.floor(-Math.log(1-r())*2.6)+1;return Math.min(20,g)});
 const chips=A.div(el,'chips');const svg=A.svg(el,250,'Histogram of the sample with a fitted normal curve and shaded range');
 const set=A.stats(el,[{id:'curve',label:'Normal curve\'s area',color:'var(--a)'},{id:'act',label:'Actual share of the sample',color:'var(--b)'},{id:'ms',label:'x̄ and s'}]);
 const data=()=>st.v===0?{x:sleep,lo:3,hi:13,lab:'Hours of sleep',bins:40}:{x:visits,lo:-3,hi:14,lab:'Counselor visits',bins:17};
 const draw=w=>{const d=data(),m=A.S.mean(d.x),s=A.S.sd(d.x),H=A.D.hist(d.x,{lo:d.lo,hi:d.hi,bins:d.bins,w,h:250,color:'var(--b)',op:.35});
  const bw=(d.hi-d.lo)/d.bins,scale=v=>A.S.dnorm(v,m,s)*d.x.length*bw,ym=Math.max(...H.counts,scale(m))*1.05;
  const H2=A.D.hist(d.x,{lo:d.lo,hi:d.hi,bins:d.bins,w,h:250,color:'var(--b)',op:.35,ymax:ym}),x=H2.x,y=c=>H2.base-(H2.base-H2.top)*c/ym;
  let path='',area=`M${x(Math.max(d.lo,st.a))},${H2.base}`;for(let i=0;i<=200;i++){const v=d.lo+(d.hi-d.lo)*i/200;path+=(i?' L':'M')+x(v)+','+y(scale(v));if(v>=st.a&&v<=st.b)area+=` L${x(v)},${y(scale(v))}`}
  area+=` L${x(Math.min(d.hi,st.b))},${H2.base} Z`;
  svg.innerHTML=H2.svg+`<path d="${area}" fill="var(--a)" opacity=".35"/><path d="${path}" fill="none" stroke="var(--a)" stroke-width="3"/>`+A.D.axis(x,d.lo,d.hi,st.v===0?1:2,H2.base,w,d.lab);};
 const re=A.resize(svg,draw);
 const upd=()=>{const d=data(),m=A.S.mean(d.x),s=A.S.sd(d.x);if(st.b<st.a)st.b=st.a;
  set('curve',(A.S.pnorm((st.b-m)/s)-A.S.pnorm((st.a-m)/s)).toFixed(3));set('act',(d.x.filter(v=>v>=st.a&&v<=st.b).length/d.x.length).toFixed(3));set('ms',`${m.toFixed(2)}, ${s.toFixed(2)}`);
  chips.innerHTML=['Sleep hours (bell-shaped)','Counselor visits (skewed)'].map((n,i)=>`<button data-v="${i}" class="${i===st.v?'ok':''}">${n}</button>`).join('');
  chips.querySelectorAll('button').forEach(b=>b.onclick=()=>{st.v=+b.dataset.v;upd()});re();st.seen=st.seen||{};st.seen[st.v]=1;st.moves=(st.moves||0)+1;A.save();if(Object.keys(st.seen).length>=2&&st.moves>=4)A.done();};
 A.slider(el,{id:'a',label:'Range from',min:-3,max:13,step:0.5,value:st.a,fmt:v=>v.toFixed(1),on:v=>{st.a=v;upd()}});
 A.slider(el,{id:'b',label:'Range to',min:-3,max:13,step:0.5,value:st.b,fmt:v=>v.toFixed(1),on:v=>{st.b=v;upd()}});
 upd();
},
mathTitle:'The normal curve and how to get areas from it',
math:`<p>A normal distribution is fully described by two numbers: its mean (center) and standard deviation (spread). With a sample you estimate them with \\(\\bar{x}\\) and \\(s\\) and use the curve</p>
<div class="math-box" data-say="The normal density at x equals one over s times the square root of 2 pi, times e raised to minus one half times the squared distance of x from x-bar in standard-deviation units.">$$f(x) = \\frac{1}{s\\sqrt{2\\pi}}\\,\\exp\\!\\left(-\\frac{1}{2}\\left(\\frac{x - \\bar{x}}{s}\\right)^{2}\\right)$$</div>
<p>Read it from the inside out. \\((x-\\bar{x})/s\\) measures how many SDs \\(x\\) is from the center. Squaring makes the curve symmetric. The negative exponent makes the height fall off quickly as you move away from the center. The constant \\(1/(s\\sqrt{2\\pi})\\) makes the total area exactly 1.</p>
<h3>Areas in R</h3>
<ul class="steps"><li><code>pnorm(q, mean, sd)</code>: area to the left of \\(q\\), \\(P(X \\le q)\\).</li>
<li><code>pnorm(b, m, s) - pnorm(a, m, s)</code>: area between \\(a\\) and \\(b\\).</li>
<li><code>1 - pnorm(q, m, s)</code> or <code>pnorm(q, m, s, lower.tail = FALSE)</code>: area to the right.</li>
<li><code>qnorm(p, m, s)</code>: the inverse, the value with area \\(p\\) to its left (a percentile).</li>
<li><code>dnorm(x, m, s)</code>: the curve's height, a density, not a probability.</li></ul>
<p>Worked example with \\(\\bar{x} = 7.91\\), \\(s = 1.19\\): <code>pnorm(6, 7.91, 1.19)</code> = 0.053, so the model says about 5% of students sleep under 6 hours. <code>qnorm(0.9, 7.91, 1.19)</code> = 9.43: the model's 90th percentile.</p>
<p class="mute">Textbooks write the curve with \\(\\mu\\) and \\(\\sigma\\). Those are the unknown population values; in practice you always plug in \\(\\bar{x}\\) and \\(s\\), which is why the model's answers are estimates.</p>`,
derive:`<p><b>Why sums of many small effects become normal.</b> Suppose a student's sleep is a baseline plus many small independent nudges (a late assignment, a loud sibling, caffeine), each adding or subtracting a little. Model each nudge as \\(\\pm 1\\) with equal chance. After \\(n\\) nudges the total is \\(2K - n\\), where \\(K\\), the number of \\(+1\\)s, is binomial with \\(p = 1/2\\):</p>
<div class="math-box" data-say="The probability that exactly k of n nudges are positive is n choose k over 2 to the n.">$$P(K = k) = \\binom{n}{k}\\frac{1}{2^n}$$</div>
<p>Using Stirling's approximation \\(m! \\approx \\sqrt{2\\pi m}\\,(m/e)^m\\) and writing \\(k = n/2 + z\\sqrt{n}/2\\), the binomial bars approach</p>
<div class="math-box" data-say="For large n, the binomial probability approaches a normal curve in z: proportional to e to the minus z squared over 2.">$$P(K = k) \\approx \\frac{2}{\\sqrt{2\\pi n}}\\,e^{-z^2/2}$$</div>
<p>which is the normal curve. This is the Galton board on the home page: each peg is a nudge, and the pile at the bottom is bell-shaped. The general version, for sums and averages of almost any kind of independent pieces, is the <b>central limit theorem</b> (Chapter 4.3).</p>`,
r:{code:String.raw`
# A normal model for sleep, using the sample's mean and SD
m <- 7.91; s <- 1.19
pnorm(6, m, s)                         # P(sleep < 6)
pnorm(9, m, s) - pnorm(7, m, s)        # P(7 < sleep < 9)
pnorm(10, m, s, lower.tail = FALSE)    # P(sleep > 10)
qnorm(0.90, m, s)                      # 90th percentile
dnorm(m, m, s)                         # height at the peak (a density, not a probability)

# Discovering the bell: add up 12 small random nudges, 10,000 times
set.seed(4)
totals <- replicate(10000, sum(runif(12, -0.5, 0.5)))
round(c(mean = mean(totals), sd = sd(totals)), 3)
hist(totals, breaks = 40, main = "Sums of 12 small nudges", xlab = "Total")
`, expected:""},
task:'Use <code>qnorm()</code> to find the sleep times that bracket the middle 50% of students under the model. Compare them with the sample quartiles from Chapter 2.3 (7.1 and 8.8).',
terms:[['Normal distribution','A symmetric, bell-shaped continuous distribution described by a mean and an SD.'],['Density curve','A curve whose area over a range is a probability.'],['pnorm()','R\'s function for the area to the left of a value under a normal curve.'],['qnorm()','R\'s inverse function: the value with a given area to its left.'],['Model fit','How well a distribution\'s predictions match what the sample shows.']],
r2:{title:'Does a normal model describe CRMHL sleep?', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>You'll fit a normal curve to sleep hours using the sample's own mean and SD, then check its predictions against the actual shares in several ranges and with a Q-Q plot. Then you'll see what happens when you force a normal curve onto a skewed variable.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")
sl <- survey$sleep_hrs
m <- mean(sl); s <- sd(sl)
round(c(mean = m, sd = s), 3)

# Model predictions versus the sample
check <- data.frame(range = c("< 6", "7 to 9", "> 10"),
  model  = c(pnorm(6, m, s), pnorm(9, m, s) - pnorm(7, m, s), pnorm(10, m, s, lower.tail = FALSE)),
  sample = c(mean(sl < 6), mean(sl >= 7 & sl <= 9), mean(sl > 10)))
check$model <- round(check$model, 3); check$sample <- round(check$sample, 3)
check

ggplot(survey, aes(sleep_hrs)) +
  geom_histogram(aes(y = after_stat(density)), binwidth = 0.25, fill = "grey75", colour = "white") +
  stat_function(fun = dnorm, args = list(mean = m, sd = s), colour = "#5b6ee1", linewidth = 1.2) +
  labs(x = "Hours of sleep", y = "Density", title = "Sleep with a normal curve fitted from the sample") +
  theme_minimal()

# Q-Q plot: points near the line mean the normal model fits
ggplot(survey, aes(sample = sleep_hrs)) +
  stat_qq(alpha = 0.4) + stat_qq_line(colour = "#5b6ee1") +
  labs(x = "Normal quantiles", y = "Sample quantiles", title = "Q-Q plot for sleep hours") +
  theme_minimal()

# A skewed variable: the normal model predicts impossible negative visits
v <- survey$counselor_visits
round(c(model_below_zero = pnorm(0, mean(v), sd(v)), sample_below_zero = mean(v < 0)), 3)
`, expected2:"", plots:[],
task:'Make the same Q-Q plot for <code>counselor_visits</code>. What pattern do the points make, and what does it tell you?'},
practice(R,S){
 const t=R.int(0,3);const m=+(R.int(60,90)/10).toFixed(1),s=+(R.int(6,15)/10).toFixed(1);
 if(t===0){const q=+(m-R.int(5,20)/10).toFixed(1),v=S.pnorm((q-m)/s);return{q:`<p>A normal model for sleep uses x̄ = ${m} and s = ${s}. What share of students does it predict sleep less than ${q} hours? Give three decimals.</p>`,a:+v.toFixed(3),tol:0.002,hint:'three decimals',sol:`<b>${v.toFixed(3)}.</b> <code>pnorm(${q}, ${m}, ${s})</code>. ${q} is ${((q-m)/s).toFixed(2)} SDs from the mean.`}}
 if(t===1){const a=+(m-R.int(2,10)/10).toFixed(1),b=+(m+R.int(2,10)/10).toFixed(1),v=S.pnorm((b-m)/s)-S.pnorm((a-m)/s);return{q:`<p>With x̄ = ${m} and s = ${s}, what share does the normal model put between ${a} and ${b}? Give three decimals.</p>`,a:+v.toFixed(3),tol:0.002,hint:'three decimals',sol:`<b>${v.toFixed(3)}.</b> <code>pnorm(${b}, ${m}, ${s}) - pnorm(${a}, ${m}, ${s})</code>.`}}
 if(t===2){const p=R.pick([0.1,0.25,0.75,0.9,0.95]),v=m+s*S.qnorm(p);return{q:`<p>With x̄ = ${m} and s = ${s}, what is the model's ${p*100}th percentile? Give two decimals.</p>`,a:+v.toFixed(2),tol:0.011,hint:'two decimals',sol:`<b>${v.toFixed(2)}.</b> <code>qnorm(${p}, ${m}, ${s})</code> = ${m} + ${S.qnorm(p).toFixed(3)} × ${s}.`}}
 const q=+(m+R.int(5,20)/10).toFixed(1),v=1-S.pnorm((q-m)/s);return{q:`<p>With x̄ = ${m} and s = ${s}, what share does the model predict sleeps more than ${q} hours? Give three decimals.</p>`,a:+v.toFixed(3),tol:0.002,hint:'three decimals',sol:`<b>${v.toFixed(3)}.</b> <code>pnorm(${q}, ${m}, ${s}, lower.tail = FALSE)</code>.`};
},
chapterTitle:'The grand exhibit of normality',
chapter:`<p>The <b>normal distribution</b> is the most famous curve in statistics. Measure many students' heights, sleep times or reading scores, draw a histogram, and you'll often see a symmetric hump with thin tails: a bell. When a variable looks like that, the normal curve becomes a compact and powerful summary of it.</p>

<h3>Properties of the normal distribution</h3>
<ul><li><b>Symmetric</b> around its center, so the mean, median and mode coincide.</li>
<li><b>Described by two numbers</b>: the mean sets the center and the SD sets the width. Every normal curve is the same shape, stretched and shifted.</li>
<li><b>Most values are near the center</b>, and values far away are rare but never impossible: the tails go on forever, getting thinner.</li>
<li><b>Total area is 1</b>, and areas are probabilities.</li></ul>

<h3>Where it comes from</h3>
<p>Why should so many things be bell-shaped? Because many measurements are the sum of lots of small, independent influences. A student's sleep on a given night depends on homework, family routines, screens, sports, noise, mood and more. When many small pushes up and down add together, extreme totals require almost all the pushes to go the same way, which is rare, while middling totals can happen in many ways. The result piles up in the middle. You can watch this on the Galton board on the home page, and in the R lab, where adding 12 small random nudges 10,000 times produces a bell.</p>

<h3>Using the curve to calculate probabilities</h3>
<p>Once a normal curve fits a sample well, areas under it estimate shares of the population. With the CRMHL sample's \\(\\bar{x} = 7.91\\) and \\(s = 1.19\\) hours:</p>
<div class="example"><b>Worked example</b>The model says 5.3% of students sleep less than 6 hours (<code>pnorm(6, 7.91, 1.19)</code>); the sample has 3.8%. Between 7 and 9 hours, the model says 60.0% and the sample has 61.5%. Above 10 hours, the model says 3.9% and the sample 4.2%. The 90th percentile is 9.43 by the model and 9.4 in the sample. For a bell-shaped variable, the model's answers are close to the sample's own.</div>
<p>Why use the model at all, if you can count the sample? Because the curve smooths over the sample's random bumps, works for any range you ask about (including tails where the sample has few students), and connects to the theory of Modules 5 and 6.</p>

<h3>When the normal model fails</h3>
<p>The normal is a model, not a law. Counselor visits are piled up at zero with a long right tail. A normal curve with their mean (1.37) and SD (2.44) predicts that 29% of students made <i>fewer than zero</i> visits, which is impossible. Always look at the histogram and a <b>Q-Q plot</b> (the sample's percentiles against the normal's; a straight line means a good fit) before trusting a normal model. Chapter 4.2 gives a tool for non-normal data, and Chapter 4.4 shows how a log transformation can make skewed data bell-shaped.</p>
<div class="note"><b>Samples, not populations.</b> The curve is drawn with the sample's \\(\\bar{x}\\) and \\(s\\). A different sample would give a slightly different curve. So every answer the model gives is an estimate; Module 5 shows how to put error bars on estimates like these.</div>
<div class="summary"><b>Key points</b><ul><li>The normal is symmetric and bell-shaped, set by its mean and SD (estimated by x̄ and s).</li><li>Sums of many small independent influences tend to be normal.</li><li>Areas under the curve are probabilities: use pnorm() for areas and qnorm() for percentiles.</li><li>Check the fit with a histogram and Q-Q plot; skewed variables need other tools.</li></ul></div>`,
//@@story
story:{title:'Episode 12: The bell in the data', panels:[
 {bg:'class', board:'Hours of sleep', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'Look! Sleep makes a bell shape. Most kids near 8, fewer at the edges.'},{who:'amara', x:240, mood:'smile', flip:true}]},
 {bg:'office', chars:[{who:'santos', x:85, mood:'worried', say:'How many students sleep under 6 hours? I need a number for the parents\' night.'},{who:'rivera', x:240, mood:'think', flip:true}]},
 {bg:'class', board:'pnorm(6, 7.91, 1.19) = 0.053', chars:[{who:'linh', x:85, mood:'happy', pose:'clipboard', say:'The normal curve says about 5%.'},{who:'mateo', x:240, mood:'think', flip:true, say:'And the real sample?'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'About 4%. Close! A good model matches the data it describes.'}]}
]},
pictures:[
 {at:'Where it comes from</h3>', svg:'<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A Galton board: balls bounce off pegs and pile into a bell shape."><rect width="320" height="210" fill="#f3f7ff"/>'+Array.from({length:6},function(_,r){return Array.from({length:r+1},function(_,k){return '<circle cx="'+(160-r*16+k*32)+'" cy="'+(22+r*18)+'" r="4" fill="#5b6ee1"/>'}).join('')}).join('')+[1,4,9,13,9,4,1].map(function(h,i){return Array.from({length:h},function(_,j){return '<circle cx="'+(64+i*32)+'" cy="'+(196-j*7)+'" r="3.4" fill="#e8643c"/>'}).join('')}).join('')+'<line x1="40" y1="200" x2="280" y2="200" stroke="#333" stroke-width="2"/><text x="250" y="40" font-size="11" fill="#333">each peg:</text><text x="250" y="54" font-size="11" fill="#333">left or right</text></svg>', caption:'Each peg nudges a ball left or right. Many small random nudges add up to a bell.'},
 {at:'When the normal model fails</h3>', tip:'Before trusting a normal curve, look: a histogram and a Q-Q plot. Points hugging the line mean the bell fits.'}
],
challenges:[
 {title:'Under 6 hours, by the normal model', who:'santos', mood:'worried', ask:'Give me the normal model\'s answer and the real share.',
  task:'<p>Use the sample\'s own mean and SD inside <code>pnorm()</code>.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
m <- mean(survey$sleep_hrs); s <- sd(survey$sleep_hrs)
model_share  <- pnorm(___, mean = m, sd = s)
sample_share <- mean(survey$sleep_hrs < 6)
round(c(model = model_share, sample = sample_share), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
m <- mean(survey$sleep_hrs); s <- sd(survey$sleep_hrs)
model_share  <- pnorm(6, mean = m, sd = s)
sample_share <- mean(survey$sleep_hrs < 6)
round(c(model = model_share, sample = sample_share), 3)
`, check:String.raw`
s0 <- read.csv("school_survey.csv")$sleep_hrs
if (!exists("model_share") || abs(model_share - pnorm(6, mean(s0), sd(s0))) > 1e-9) "Ask pnorm() about 6 hours." else TRUE
`, hint:'The cutoff is 6 hours.', win:'Model 5.3%, sample 3.8%: close enough to trust the curve for this variable.'},
 {title:'The model\'s 90th percentile', who:'amara', mood:'smile', ask:'How many hours puts me in the top 10%?',
  task:'<p><code>qnorm()</code> runs <code>pnorm()</code> backwards: give it an area, get a value.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
m <- mean(survey$sleep_hrs); s <- sd(survey$sleep_hrs)
top10 <- qnorm(___, mean = m, sd = s)
round(c(model = top10, sample = unname(quantile(survey$sleep_hrs, 0.9))), 2)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
m <- mean(survey$sleep_hrs); s <- sd(survey$sleep_hrs)
top10 <- qnorm(0.90, mean = m, sd = s)
round(c(model = top10, sample = unname(quantile(survey$sleep_hrs, 0.9))), 2)
`, check:String.raw`
s0 <- read.csv("school_survey.csv")$sleep_hrs
if (!exists("top10") || abs(top10 - qnorm(0.9, mean(s0), sd(s0))) > 1e-9) "The top 10% starts at the 90th percentile: 0.90." else TRUE
`, hint:'Top 10% means 90% of the area is to the left.', win:'About 9.4 hours, by both the model and the sample.'},
 {title:'A Q-Q plot: does the bell fit?', who:'linh', mood:'think', ask:'Let\'s test the fit with a picture, for sleep AND counselor visits.',
  task:'<p>Draw a Q-Q plot for one variable, then switch to <code>counselor_visits</code> and compare.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
q <- qqnorm(survey$___, main = "Q-Q plot")
qqline(survey$sleep_hrs, col = "red", lwd = 2)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
q <- qqnorm(survey$sleep_hrs, main = "Q-Q plot")
qqline(survey$sleep_hrs, col = "red", lwd = 2)
`, check:String.raw`
if (!exists("q") || length(q$y) != 600) "Draw the Q-Q plot of a survey column, such as sleep_hrs." else TRUE
`, hint:'Start with <code>sleep_hrs</code>. Later, change both lines to <code>counselor_visits</code>.', win:'Sleep hugs the line. Counselor visits bend away sharply: not normal.'}
],
//@@end
//@@comic
comic:[{"cap": "Mateo draws a histogram of everyone's sleep hours.", "bg": "class", "w": 2, "chars": [{"who": "mateo", "mood": "surprised", "say": "It's a hump in the middle with thin tails. A bell!", "x": 85}, {"who": "linh", "mood": "excited", "say": "That's the normal distribution, the most famous curve in statistics.", "x": 240, "flip": true}]}, {"cap": "Properties.", "w": 2, "board": "<ul><li>Symmetric: mean = median = mode</li><li>Set by two numbers: mean (center) and SD (width)</li><li>Most values near the center; tails thin but never reach zero</li><li>Total area 1; areas are probabilities</li></ul>", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Why so many things are bell-shaped.", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "Sleep is pushed by homework, screens, sports, noise, mood... lots of small nudges adding up.", "x": 85}, {"who": "linh", "pose": "point", "say": "Extreme totals need nearly all nudges to go one way. Rare! Middle totals can happen many ways.", "x": 240, "flip": true}]}, {"cap": "The math behind the Galton board.", "w": 2, "board": "<p>Each nudge is ±1. The number of +1s, K, is binomial with p = ½. Using Stirling's approximation, the bars approach a bell:\n<div class=\"math-box\">$$P(K = k) \\approx \\frac{2}{\\sqrt{2\\pi n}}\\,e^{-z^2/2}$$</div></p>", "bg": "#ffffff"}, {"cap": "The normal curve (with sample estimates plugged in).", "w": 2, "board": "<div class=\"math-box\">$$f(x) = \\frac{1}{s\\sqrt{2\\pi}}\\,\\exp\\!\\left(-\\frac{1}{2}\\left(\\frac{x - \\bar{x}}{s}\\right)^{2}\\right)$$</div>\nInside out: (x − x̄)/s is how many SDs away. Squaring makes it symmetric. The negative exponent makes it drop fast. The constant makes the area 1.", "bg": "#ffffff"}, {"cap": "Areas in R.", "w": 2, "board": "<ul><li>pnorm(q, m, s): area left of q</li><li>pnorm(b, m, s) − pnorm(a, m, s): area between</li><li>pnorm(q, m, s, lower.tail = FALSE): area right</li><li>qnorm(p, m, s): the percentile</li><li>dnorm(): height, NOT a probability</li></ul>", "bg": "#ffffff"}, {"cap": "Using it on our sleep data.", "bg": "class", "boardText": "x̄ = 7.91, s = 1.19", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "pnorm(6, 7.91, 1.19) = 0.053: the model says 5.3% sleep under 6 hours. The sample has 3.8%.", "x": 85}, {"who": "amara", "mood": "smile", "say": "7 to 9 hours: model 60.0%, sample 61.5%. 90th percentile: qnorm(0.9, 7.91, 1.19) = 9.43, sample 9.4!", "x": 240, "flip": true}]}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "Why use the model if we can just count?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "smile", "say": "It smooths random bumps and works in the tails where we have few students.", "x": 160}]}, {"bg": "office", "w": 2, "sfx": "−29%?!", "chars": [{"who": "rivera", "mood": "surprised", "say": "Counselor visits: mean 1.37, SD 2.44. The normal model says 29% made fewer than ZERO visits!", "x": 160}]}, {"bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "The normal is a model, not a law. Check the histogram and a Q-Q plot first: a straight line means a good fit.", "x": 160}]}, {"pic": 1, "w": 2}, {"bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "And since it's drawn with x̄ and s, another sample gives a slightly different curve. Every answer is an estimate.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "pnorm for areas, qnorm for percentiles, and always look before you assume!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'In a normal distribution, the mean and median are:',o:['Equal','Different, the mean is larger','Unrelated'],a:0,w:'Symmetry puts the mean, median and mode at the same point.'},
 {q:'pnorm(8, 7.9, 1.2) returns:',o:['The height of the curve at 8','The share of the model below 8','The 8th percentile'],a:1,w:'pnorm gives the area to the left.'},
 {q:'Which variable is least suited to a normal model?',o:['Sleep hours','Reading scores','Counselor visits (mostly zeros)'],a:2,w:'Skewed counts piled at zero aren\'t bell-shaped.'}],
defend:[
{q:'You used a normal model to estimate the share of students who sleep under 6 hours. Why trust it?',a:'Sleep in the sample is roughly symmetric and the Q-Q plot is close to a straight line, and the model\'s predictions for several ranges match the sample\'s shares closely. The model uses the sample\'s mean and SD, so the estimate carries sampling uncertainty too.'},
{q:'Why is the normal distribution so common?',a:'Many measurements are sums of many small, independent influences, and such sums tend to be normal: the central limit theorem. Variables driven by a few large influences, or bounded at zero with long tails, often aren\'t normal.'}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 4: "The normal distribution," "Properties of the normal distribution," "Discovering the normal distribution" and "The normal distribution formula."',
next:['4.2 The empirical rule and Chebyshev’s theorem','4-2-empirical-chebyshev.html']
});
