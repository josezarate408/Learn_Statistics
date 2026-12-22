Lesson({
id:'4.2', level:4, topic:'The normal distribution', title:'The empirical rule and Chebyshev\u2019s theorem',
question:'Knowing only the mean and SD, what share of students lie close to the mean?',
intro:`<p>Two quick rules turn a mean and standard deviation into statements about where the data lie. For bell-shaped data, the <b>empirical rule</b> says about 68%, 95% and 99.7% lie within 1, 2 and 3 SDs of the mean. For data of <i>any</i> shape, <b>Chebyshev's theorem</b> gives a guaranteed minimum. In this lab you'll test both on a bell-shaped variable and on the badly skewed counselor-visits variable from the CRMHL sample.</p>`,
predict:{q:'counselor visits are strongly skewed. What share of the 600 students lie within 3 SDs of the mean?',options:['At least 99.7%, as the empirical rule says','Less than 99.7%, but at least 88.9%, as Chebyshev guarantees'],answer:1,
 go:'Choose "Counselor visits" and move k to 3. Compare the actual share with the two rules. Then try k = 1 and 2, and switch to sleep.',
 reveal:'For counselor visits, 97.5% lie within 3 SDs: fewer than the empirical rule\'s 99.7%, because the long right tail holds a few extreme students. Chebyshev\'s guarantee (at least 88.9%) still holds, as it always must. For bell-shaped sleep, the empirical rule is close at every k.'},
lab(el,A){
 const st=A.state; st.v=st.v??1; st.k=st.k??3; const r=A.S.rng(42);
 const sleep=Array.from({length:600},()=>Math.round(Math.max(4.5,Math.min(12,A.S.rnorm(r,7.91,1.19)))*10)/10);
 const tab=[326,105,58,35,30,10,9,7,5,2,5,1,2,2,0,1,0,1,0,0,1],visits=[];tab.forEach((c,v)=>{for(let i=0;i<c;i++)visits.push(v)});
 const chips=A.div(el,'chips');const svg=A.svg(el,240,'Bar chart of the sample with the band of k standard deviations around the mean');
 const set=A.stats(el,[{id:'act',label:'Actual share within k SDs',color:'var(--b)'},{id:'emp',label:'Empirical rule (bell-shaped only)',color:'var(--a)'},{id:'che',label:'Chebyshev minimum (any shape)',color:'var(--bad)'}]);
 const data=()=>st.v===0?{x:sleep,lab:'Hours of sleep'}:{x:visits,lab:'Counselor visits'};
 const draw=w=>{const d=data(),m=A.S.mean(d.x),s=A.S.sd(d.x),lo=Math.min(...d.x,m-4*s),hi=Math.max(...d.x,m+4*s),x=A.D.scale(lo,hi,24,w-14);
  let h=`<rect x="${x(m-st.k*s)}" y="20" width="${x(m+st.k*s)-x(m-st.k*s)}" height="170" fill="var(--a)" opacity=".12"/>`+A.D.vline(x(m),20,190,'var(--ink)','x̄',false,14);
  const bw=st.v===0?0.25:1,cnt={};d.x.forEach(v=>{const k=Math.round(v/bw)*bw;cnt[k]=(cnt[k]||0)+1});const cm=Math.max(...Object.values(cnt)),pw=Math.max(2,x(bw)-x(0)-1);
  Object.entries(cnt).forEach(([v,c])=>{const inside=Math.abs(v-m)<=st.k*s,hh=165*c/cm;h+=`<rect x="${x(+v)-pw/2}" y="${188-hh}" width="${pw}" height="${hh}" rx="1.5" fill="${inside?'var(--b)':'var(--bad)'}" opacity=".85"/>`;if(!inside)h+=`<text x="${x(+v)}" y="${184-hh}" font-size="10" text-anchor="middle" fill="var(--bad)">${c}</text>`});
  h+=A.D.axis(x,Math.ceil(lo),Math.floor(hi),st.v===0?1:Math.max(1,Math.round((hi-lo)/10)),192,w,d.lab);svg.innerHTML=h;};
 const re=A.resize(svg,draw);
 const upd=()=>{const d=data(),m=A.S.mean(d.x),s=A.S.sd(d.x),a=d.x.filter(v=>Math.abs(v-m)<=st.k*s).length/d.x.length;
  set('act',(100*a).toFixed(1)+'%');set('emp',(100*(2*A.S.pnorm(st.k)-1)).toFixed(1)+'%');set('che',st.k>1?'at least '+(100*(1-1/(st.k*st.k))).toFixed(1)+'%':'no guarantee (k ≤ 1)');
  chips.innerHTML=['Sleep hours','Counselor visits'].map((n,i)=>`<button data-v="${i}" class="${i===st.v?'ok':''}">${n}</button>`).join('');
  chips.querySelectorAll('button').forEach(b=>b.onclick=()=>{st.v=+b.dataset.v;upd()});re();st.seen=st.seen||{};st.seen[st.v+'-'+st.k]=1;A.save();if(Object.keys(st.seen).length>=4)A.done();};
 A.slider(el,{id:'k',label:'k (number of SDs)',min:1,max:4,step:0.5,value:st.k,fmt:v=>v.toFixed(1),on:v=>{st.k=v;upd()}});
 upd();
},
mathTitle:'Two rules for "how much is near the mean"',
math:`<p><b>The empirical rule</b> (also called the 68–95–99.7 rule) holds for normal distributions. Using the sample's \\(\\bar{x}\\) and \\(s\\):</p>
<div class="math-box" data-say="For bell-shaped data, about 68% lie within one SD of the mean, about 95% within two, and about 99.7% within three.">$$\\bar{x} \\pm 1s:\\ \\approx 68\\% \\qquad \\bar{x} \\pm 2s:\\ \\approx 95\\% \\qquad \\bar{x} \\pm 3s:\\ \\approx 99.7\\%$$</div>
<p>These are areas under the normal curve: <code>pnorm(1) - pnorm(-1)</code> = 0.683, and so on. (The exact 95% multiplier is 1.96.)</p>
<p><b>Chebyshev's theorem</b> holds for <i>any</i> distribution with a finite SD. For any \\(k > 1\\), the share within \\(k\\) SDs of the mean is at least</p>
<div class="math-box" data-say="At least one minus one over k squared of the data lie within k standard deviations of the mean.">$$1 - \\frac{1}{k^{2}}$$</div>
<p>So at least 75% lie within 2 SDs (\\(1 - 1/4\\)) and at least 88.9% within 3 SDs (\\(1 - 1/9\\)), whatever the shape. The bound is a floor: real data usually do much better, but it can't be beaten in the worst case.</p>
<table class="tbl"><tr><th>k</th><th>Empirical rule (normal)</th><th>Chebyshev (any shape)</th></tr><tr><td>1</td><td>68.3%</td><td>no guarantee</td></tr><tr><td>1.5</td><td>86.6%</td><td>at least 55.6%</td></tr><tr><td>2</td><td>95.4%</td><td>at least 75.0%</td></tr><tr><td>3</td><td>99.7%</td><td>at least 88.9%</td></tr></table>`,
derive:`<p><b>Proof of Chebyshev's theorem.</b> Let \\(d_i = x_i - \\bar{x}\\) and consider the \\(m\\) values that lie <i>more</i> than \\(k s\\) from the mean, so \\(d_i^2 > k^2 s^2\\) for each of them. The total sum of squared deviations is at least the part contributed by those \\(m\\) values:</p>
<div class="math-box" data-say="The total sum of squared deviations is at least the sum over the far values, which is more than m times k squared s squared.">$$\\sum_{i=1}^{n} d_i^2 \\;\\ge\\; \\sum_{\\text{far}} d_i^2 \\;>\\; m\\,k^2 s^2$$</div>
<p>Using the divide-by-\\(n\\) version of the variance for simplicity, \\(\\sum d_i^2 = n s^2\\), so</p>
<div class="math-box" data-say="Dividing, n s squared is greater than m k squared s squared, so the share of far values m over n is less than 1 over k squared.">$$n s^2 > m k^2 s^2 \\;\\Rightarrow\\; \\frac{m}{n} < \\frac{1}{k^2}$$</div>
<p>At most \\(1/k^2\\) of the data are far away, so at least \\(1 - 1/k^2\\) are within \\(k\\) SDs. The proof never used the shape of the data, which is why the bound holds for any distribution. (With the \\(n-1\\) version of \\(s\\), the bound holds with slightly more room.)</p>`,
r:{code:String.raw`
# Empirical rule: areas under the normal curve
round(pnorm(1:3) - pnorm(-(1:3)), 4)

# Chebyshev's minimum for k = 1.5, 2, 3
k <- c(1.5, 2, 3)
round(1 - 1 / k^2, 3)

# A skewed sample: most values small, a few large
set.seed(9)
x <- rexp(1000, rate = 0.5)
within <- function(x, k) mean(abs(x - mean(x)) <= k * sd(x))
round(sapply(c(1, 2, 3), function(k) within(x, k)), 3)

# A computer chip lasts 7 years on average, SD 1.5, shape unknown:
# at least what share last between 2.5 and 11.5 years (3 SDs)?
1 - 1 / 3^2
`, expected:""},
task:'Change <code>rexp</code> to <code>rnorm(1000)</code>. Do the shares now match the empirical rule?',
terms:[['Empirical rule','For bell-shaped data, about 68%, 95% and 99.7% lie within 1, 2 and 3 SDs of the mean.'],['Chebyshev\'s theorem','For any distribution, at least 1 − 1/k² of values lie within k SDs of the mean (k > 1).'],['Bound','A guaranteed limit; the true value can be better but not worse.'],['Tail','The far ends of a distribution, where unusual values live.']],
r2:{title:'Which rule fits each CRMHL variable?', data:'school_survey.csv', pkgs:['dplyr','tidyr','ggplot2'],
intro:`<p>You'll compute the share of students within 1, 2 and 3 SDs of the mean for four variables and compare each with the empirical rule and Chebyshev's bound. Bell-shaped variables should match the empirical rule; skewed ones won't, but none can fall below Chebyshev.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(tidyr)
library(ggplot2)
survey <- read.csv("school_survey.csv")

within <- function(x, k) { x <- x[!is.na(x)]; mean(abs(x - mean(x)) <= k * sd(x)) }
vars <- c("sleep_hrs", "stigma_pre", "mhl_pre", "counselor_visits")
res <- expand.grid(variable = vars, k = 1:3, stringsAsFactors = FALSE)
res$actual <- mapply(function(v, k) within(survey[[v]], k), res$variable, res$k)
res$empirical <- pnorm(res$k) - pnorm(-res$k)
res$chebyshev <- ifelse(res$k > 1, 1 - 1 / res$k^2, NA)
res |> mutate(across(actual:chebyshev, ~ round(.x, 3))) |> arrange(variable, k)

ggplot(res, aes(k, actual, colour = variable)) +
  geom_line(aes(y = empirical), colour = "black", linetype = 2) +
  geom_line(aes(y = chebyshev), colour = "firebrick", linetype = 3, na.rm = TRUE) +
  geom_point(size = 3) + geom_line() +
  scale_y_continuous(labels = scales::percent) +
  labs(x = "k (SDs from the mean)", y = "Share within k SDs", colour = NULL,
       title = "Actual shares vs. the empirical rule (dashed) and Chebyshev (dotted)") +
  theme_minimal()

# Which students are more than 3 SDs from the mean on counselor visits?
v <- survey$counselor_visits
sort(v[abs(v - mean(v)) > 3 * sd(v)])
`, expected2:"", plots:[],
task:'Add <code>"family_support"</code> and <code>"help_intent"</code> to <code>vars</code>. Which rule describes them better?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const k=R.pick([1.5,2,2.5,3,4]),v=1-1/(k*k);return{q:`<p>By Chebyshev's theorem, at least what share of any dataset lies within ${k} SDs of the mean? Give a percentage with one decimal.</p>`,a:+(100*v).toFixed(1),tol:0.06,hint:'percent',sol:`<b>${(100*v).toFixed(1)}%.</b> \\(1 - 1/k^2 = 1 - 1/${k*k}\\).`}}
 if(t===1){const m=+(R.int(60,90)/10).toFixed(1),s=+(R.int(6,15)/10).toFixed(1),k=R.pick([1,2,3]),w=R.int(0,1),v=w?m+k*s:m-k*s;return{q:`<p>Sleep is bell-shaped with x̄ = ${m} and s = ${s}. About ${['68%','95%','99.7%'][k-1]} of students fall between two values. What is the ${w?'upper':'lower'} one?</p>`,a:+v.toFixed(2),tol:0.011,hint:'hours',sol:`<b>${v.toFixed(2)}.</b> ${['68%','95%','99.7%'][k-1]} is within ${k} SD: ${m} ${w?'+':'−'} ${k} × ${s}.`}}
 if(t===2){const k=R.pick([1,2,3]),v=[68,95,99.7][k-1];return{q:`<p>By the empirical rule, about what percentage of bell-shaped data lies <b>more</b> than ${k} SD from the mean?</p>`,a:+(100-v).toFixed(1),tol:0.6,hint:'percent',sol:`<b>${(100-v).toFixed(1)}%.</b> About ${v}% lie within ${k} SD, so ${(100-v).toFixed(1)}% lie outside, split equally between the two tails.`}}
 const mu=R.int(5,12),sd=+(R.int(10,30)/10).toFixed(1),k=R.pick([2,3]),lo=+(mu-k*sd).toFixed(1),hi=+(mu+k*sd).toFixed(1);return{q:`<p>Laptop batteries last ${mu} years on average with SD ${sd}; the shape is unknown. At least what percentage last between ${lo} and ${hi} years? One decimal.</p>`,a:+(100*(1-1/(k*k))).toFixed(1),tol:0.06,hint:'percent',sol:`<b>${(100*(1-1/(k*k))).toFixed(1)}%.</b> That range is ${k} SDs either side of the mean; with unknown shape use Chebyshev, \\(1 - 1/${k*k}\\).`};
},
chapterTitle:'Rules of thumb for spread: the empirical rule and Chebyshev',
chapter:`<p>A mean and a standard deviation are two numbers, but with the right rule they tell you a lot about where individual students fall. This chapter gives two such rules: a precise one for bell-shaped data and a guaranteed one for any data.</p>

<h3>The empirical rule</h3>
<p>For data that follow a normal distribution, the share within a given number of SDs of the mean is fixed:</p>
<ul><li>about <b>68%</b> within 1 SD,</li><li>about <b>95%</b> within 2 SDs,</li><li>about <b>99.7%</b> within 3 SDs.</li></ul>
<div class="example"><b>Worked example</b>CRMHL sleep has \\(\\bar{x} = 7.91\\) and \\(s = 1.19\\). The empirical rule predicts about 68% of students sleep between 6.72 and 9.10 hours, and about 95% between 5.53 and 10.29. In the sample the actual shares are 65.2% and 95.8%. Close, because sleep is roughly bell-shaped.</div>
<p>The rule is a fast way to judge whether a value is unusual. A student who sleeps 4.5 hours is almost 3 SDs below the mean, rarer than about 1 in 300 if sleep is normal. That's worth a second look. You'll formalize "how many SDs from the mean" as a <b>z-score</b> in Chapter 4.4.</p>

<h3>When the data aren't bell-shaped</h3>
<p>The empirical rule only works for normal-ish data. Counselor visits have a mean of 1.37 and an SD of 2.44, so "within 1 SD" means 0 to 3.8 visits. That includes 87% of students, not 68%, because the big pile at zero sits inside the band. Within 3 SDs (up to 8.7 visits) there are 97.5%, not 99.7%: the long tail holds 15 students with 9 or more visits. The rule gives wrong answers in both directions.</p>

<h3>Chebyshev's theorem</h3>
<p>When you don't know the shape, or know it isn't normal, <b>Chebyshev's theorem</b> still gives a guarantee: for any \\(k > 1\\), <b>at least</b> \\(1 - 1/k^2\\) of the values lie within \\(k\\) SDs of the mean. That's at least 75% within 2 SDs and at least 88.9% within 3 SDs, for any dataset whatsoever.</p>
<p>The key words are "at least." Chebyshev is a floor, not an estimate. It's usually conservative (counselor visits have 95.5% within 2 SDs, well above 75%), but it can never be violated. That makes it useful when you need a statement that holds no matter what.</p>
<div class="example"><b>Worked example</b>Computer chips are expected to last 7 years with an SD of 1.5 years, and lifetimes aren't normally distributed. What share last between 2.5 and 11.5 years? That's 3 SDs either side of the mean, so Chebyshev guarantees at least \\(1 - 1/9\\) = 88.9%.</div>

<h3>Which to use</h3>
<ul><li>Bell-shaped data (check the histogram or Q-Q plot): the empirical rule.</li><li>Unknown or clearly non-normal shape: Chebyshev's bound.</li><li>You have the data itself: just count! Rules are for quick reasoning and for situations where you only have summary numbers.</li></ul>
<p>Both rules use the sample's \\(\\bar{x}\\) and \\(s\\), so they describe your data and, approximately, the population it represents. And there's a twist coming: even when individual values aren't normal, <i>averages</i> of samples are close to normal. That's the central limit theorem in Chapter 4.3, and it's why the normal distribution matters even for skewed data.</p>
<div class="summary"><b>Key points</b><ul><li>Empirical rule (normal data): about 68%, 95% and 99.7% within 1, 2 and 3 SDs.</li><li>Chebyshev (any data, k > 1): at least 1 − 1/k² within k SDs: 75% at k = 2, 88.9% at k = 3.</li><li>Skewed data break the empirical rule; Chebyshev always holds.</li><li>With the data in hand, counting beats any rule.</li></ul></div>`,
//@@story
story:{title:'Episode 13: A rule of thumb', panels:[
 {bg:'meeting', board:'mean 7.9 h, SD 1.2 h', chars:[{who:'santos', x:85, mood:'think', say:'All I have is a mean and an SD. What can I say about individual students?'},{who:'linh', x:240, mood:'excited', pose:'clipboard', flip:true}]},
 {bg:'class', board:'68 – 95 – 99.7', chars:[{who:'linh', x:85, mood:'happy', pose:'point', say:'For a bell: 68% within 1 SD, 95% within 2, 99.7% within 3.'},{who:'mateo', x:240, mood:'think', flip:true, say:'And for counselor visits? Not a bell.'}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'Then use Chebyshev. It works for ANY shape.'},{who:'mateo', x:240, mood:'surprised', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Empirical rule: precise, but bells only. Chebyshev: always true, but only a minimum.'}]}
]},
pictures:[
 {at:'The empirical rule</h3>', svg:'<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A bell curve with bands at 1, 2 and 3 standard deviations labeled 68, 95 and 99.7 percent."><rect width="320" height="180" fill="#f3f7ff"/><path d="M40,150 C100,150 110,30 160,30 C210,30 220,150 280,150 Z" fill="#5b6ee1" opacity=".12"/><path d="M127,150 L127,62 C140,38 150,30 160,30 C170,30 180,38 193,62 L193,150 Z" fill="#5b6ee1" opacity=".35"/><path d="M40,150 C100,150 110,30 160,30 C210,30 220,150 280,150" fill="none" stroke="#5b6ee1" stroke-width="3"/><line x1="20" y1="150" x2="300" y2="150" stroke="#333" stroke-width="2"/>'+[[127,193,'68%',112],[94,226,'95%',134],[61,259,'99.7%',158]].map(function(b){return '<line x1="'+b[0]+'" y1="'+(b[3]-6)+'" x2="'+b[1]+'" y2="'+(b[3]-6)+'" stroke="#e8643c" stroke-width="2"/><text x="160" y="'+(b[3]-10)+'" text-anchor="middle" font-size="11" font-weight="700" fill="#e8643c">'+b[2]+'</text>'}).join('')+'<text x="160" y="172" text-anchor="middle" font-size="11">x̄</text><text x="127" y="172" text-anchor="middle" font-size="10">−1s</text><text x="193" y="172" text-anchor="middle" font-size="10">+1s</text></svg>', caption:'The 68–95–99.7 rule: bands of 1, 2 and 3 SDs around the mean of a bell-shaped variable.'},
 {at:'Which to use</h3>', tip:'Got the actual data? Just count. Rules of thumb are for when you only have the summary numbers.'}
],
challenges:[
 {title:'Within 2 SDs, for real', who:'linh', mood:'excited', ask:'Does the 95% rule hold for our sleep data?',
  task:'<p>Count the share of students whose distance from the mean is at most k SDs.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
x <- survey$sleep_hrs
k <- ___
within_k <- mean(abs(x - mean(x)) <= k * sd(x))
round(within_k, 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
x <- survey$sleep_hrs
k <- 2
within_k <- mean(abs(x - mean(x)) <= k * sd(x))
round(within_k, 3)
`, check:String.raw`
if (!exists("k") || k != 2) "Use k = 2 for the 95% band." else TRUE
`, hint:'The 95% band is 2 SDs wide on each side.', win:'95.8%, right on the empirical rule. Try k = 1 and k = 3.'},
 {title:'Chebyshev\'s guarantee', who:'rivera', mood:'smile', ask:'What does Chebyshev promise for k = 1.5, 2 and 3?',
  task:'<p>Compute 1 − 1/k² for several k at once (R does math on whole vectors).</p>',
  starter:String.raw`
k <- c(1.5, 2, 3)
cheb <- 1 - 1 / k^___
round(cheb, 3)
`, solution:String.raw`
k <- c(1.5, 2, 3)
cheb <- 1 - 1 / k^2
round(cheb, 3)
`, check:String.raw`
if (!exists("cheb") || length(cheb) != 3 || any(abs(cheb - (1 - 1 / c(1.5, 2, 3)^2)) > 1e-9)) "Square k: k^2." else TRUE
`, hint:'The formula squares k.', win:'At least 55.6%, 75% and 88.9%, for any data at all.'},
 {title:'Counselor visits break the bell', who:'mateo', mood:'surprised', ask:'Does the 99.7% rule work for counselor visits?',
  task:'<p>Same counting, now for the skewed variable at k = 3. Compare with 99.7% and with Chebyshev\'s 88.9%.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
v <- survey$___
within3 <- mean(abs(v - mean(v)) <= 3 * sd(v))
round(c(actual = within3, empirical_rule = 0.997, chebyshev_min = 1 - 1/9), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
v <- survey$counselor_visits
within3 <- mean(abs(v - mean(v)) <= 3 * sd(v))
round(c(actual = within3, empirical_rule = 0.997, chebyshev_min = 1 - 1/9), 3)
`, check:String.raw`
if (!exists("within3") || abs(within3 - 0.975) > 0.001) "Use the counselor_visits column." else TRUE
`, hint:'The column is <code>counselor_visits</code>.', win:'97.5%: below the bell\'s 99.7%, above Chebyshev\'s 88.9%. Chebyshev never breaks.'}
],
//@@end
//@@comic
comic:[{"cap": "A student reports sleeping 4.5 hours a night. Ms. Rivera wonders how unusual that is.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "All I have is the mean and the SD. Is that enough?", "x": 85}, {"who": "linh", "mood": "smile", "say": "With the right rule, two numbers say a lot!", "x": 240, "flip": true}]}, {"cap": "The empirical rule (68–95–99.7), for normal data.", "w": 2, "board": "<div class=\"math-box\">$$\\bar{x} \\pm 1s:\\ \\approx 68\\% \\qquad \\bar{x} \\pm 2s:\\ \\approx 95\\% \\qquad \\bar{x} \\pm 3s:\\ \\approx 99.7\\%$$</div>\nThey're areas: pnorm(1) − pnorm(−1) = 0.683. The exact 95% multiplier is 1.96.", "bg": "#ffffff"}, {"bg": "class", "boardText": "x̄ = 7.91, s = 1.19", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "68% between 6.72 and 9.10 h, 95% between 5.53 and 10.29 h. The sample has 65.2% and 95.8%. Close!", "x": 85}, {"who": "linh", "mood": "think", "say": "4.5 h is almost 3 SDs below: rarer than 1 in 300 if sleep is normal. Worth a second look.", "x": 240, "flip": true}]}, {"pic": 0, "w": 2}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "Try visits: mean 1.37, SD 2.44.", "x": 160}]}, {"bg": "class", "w": 1, "sfx": "87%?", "chars": [{"who": "mateo", "mood": "surprised", "say": "Within 1 SD there's 87%, not 68%!", "x": 160}]}, {"bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "The pile at zero sits inside the band. And within 3 SDs only 97.5%, because 15 students have 9 or more visits. Wrong in both directions.", "x": 160}]}, {"cap": "Chebyshev's theorem: any shape, any k > 1.", "w": 2, "board": "<div class=\"math-box\">$$\\text{at least } 1 - \\frac{1}{k^{2}} \\text{ lie within } k \\text{ SDs}$$</div>\nk = 2: at least 75%. k = 3: at least 88.9%. A floor, never an estimate.", "bg": "#ffffff"}, {"cap": "The two rules side by side.", "w": 2, "board": "<table class=\"mtable\"><tr><th>k</th><th>Normal</th><th>Any shape</th></tr><tr><td>1</td><td>68.3%</td><td>no guarantee</td></tr><tr><td>1.5</td><td>86.6%</td><td>≥ 55.6%</td></tr><tr><td>2</td><td>95.4%</td><td>≥ 75.0%</td></tr><tr><td>3</td><td>99.7%</td><td>≥ 88.9%</td></tr></table>", "bg": "#ffffff"}, {"cap": "Why Chebyshev can never fail.", "w": 2, "board": "<p>Say m values are more than ks from the mean. Each adds more than k²s² to the sum of squared deviations, which equals ns²:\n<div class=\"math-box\">$$ns^2 > m\\,k^2 s^2 \\;\\Rightarrow\\; \\frac{m}{n} < \\frac{1}{k^2}$$</div>\nThe proof never used the shape.</p>", "bg": "#ffffff"}, {"cap": "Chips last 7 years on average, SD 1.5, not normal.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "What share last 2.5 to 11.5 years?", "x": 85}, {"who": "amara", "mood": "excited", "say": "That's 3 SDs each side. At least 1 − 1/9 = 88.9%, guaranteed!", "x": 240, "flip": true}]}, {"pic": 1, "w": 2}, {"cap": "Which to use?", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "Bell-shaped: empirical rule. Unknown or skewed: Chebyshev. Have the data? Just count! Rules are for quick reasoning from summaries.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "excited", "say": "And coming next: even when data aren't normal, AVERAGES are close to normal!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Chebyshev guarantees at least what share within 2 SDs?',o:['50%','75%','95%'],a:1,w:'1 − 1/2² = 0.75.'},
 {q:'For bell-shaped data, the share more than 2 SDs above the mean is about:',o:['2.5%','5%','16%'],a:0,w:'5% lie outside ±2 SD, half in each tail.'},
 {q:'For skewed data, the empirical rule:',o:['Always holds','Can give wrong shares','Gives a minimum'],a:1,w:'It assumes a normal shape; Chebyshev is the shape-free rule.'}],
defend:[
{q:'Why not use the empirical rule for counselor visits?',a:'Visits are piled at zero with a long right tail, so they aren\'t normal. In the sample, 87% are within 1 SD rather than 68%, and only 97.5% within 3 SDs. For a shape-free statement I\'d use Chebyshev\'s bound, or simply report percentiles.'},
{q:'Chebyshev says at least 75% within 2 SDs, but your data have 95%. Is the theorem wrong?',a:'No. It\'s a minimum that must hold for every possible distribution, including worst cases. Most real data beat it comfortably; it can never be violated.'}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 4: "Empirical rule" and "Chebyshev\u2019s theorem."',
next:['4.3 The central limit theorem','4-3-clt.html']
});
