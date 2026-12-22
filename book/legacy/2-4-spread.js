Lesson({
id:'2.4', level:2, topic:'Meet your data', title:'Variance and standard deviation',
question:'How much do individuals differ from typical?',
intro:`<p>Two classes both average 75 on a midterm. In one, almost everyone scored in the 70s. In the other, scores ranged from the 40s to 100. Same mean, very different classrooms. Measures of spread capture that difference.</p>`,
predict:{q:'if one student in Class B scores 0 (they missed the exam), which measure of spread jumps more?', options:['Standard deviation','Interquartile range (IQR)'], answer:0,
 go:'First, slide Class B\'s spread to see the standard deviation change. Then tap "Add a score of 0".',
 reveal:'The standard deviation squares each distance from the mean, so one far-away value has a big effect. The IQR only looks at the middle 50% of scores, so it barely moves.'},
lab(el,A){
 const r=A.S.rng(11), za=A.S.rnorms(r,30), zb=A.S.rnorms(r,30);
 const norm=z=>{const m=A.S.mean(z),s=A.S.sd(z);return z.map(v=>(v-m)/s)};
 const na=norm(za), nb=norm(zb), st=A.state; st.s=st.s||12; st.out=!!st.out;
 const svg=A.svg(el,230,'Dot plots of two classes');
 const set=A.stats(el,[{id:'sda',label:'SD, class A'},{id:'sdb',label:'SD, class B',color:'var(--c)'},{id:'iqra',label:'IQR, class A'},{id:'iqrb',label:'IQR, class B',color:'var(--c)'}]);
 const data=()=>{const a=na.map(v=>75+4*v),b=nb.map(v=>Math.max(0,Math.min(100,75+st.s*v)));if(st.out)b.push(0);return[a,b]};
 const draw=w=>{const[a,b]=data(),x=A.D.scale(0,100,24,w-16);let h=A.D.axis(x,0,100,10,200,w,'score');
  const row=(v,y,c)=>{const cnt={};v.forEach(s=>{const k=Math.round(s/2);cnt[k]=(cnt[k]||0)+1;h+=`<circle cx="${x(s)}" cy="${y-cnt[k]*9}" r="4.5" fill="${c}"/>`})};
  row(a,95,'var(--mute)');row(b,185,'var(--c)');
  h+=`<text x="24" y="20" font-size="13" fill="var(--mute)">Class A</text><text x="24" y="112" font-size="13" fill="var(--c)">Class B</text>`;
  svg.innerHTML=h;set('sda',A.S.sd(a).toFixed(1));set('sdb',A.S.sd(b).toFixed(1));
  const iq=v=>A.S.quantile(v,.75)-A.S.quantile(v,.25);set('iqra',iq(a).toFixed(1));set('iqrb',iq(b).toFixed(1));};
 const re=A.resize(svg,draw);
 A.slider(el,{id:'s',label:'Class B spread',min:2,max:20,value:st.s,on:v=>{st.s=v;A.save();re();if(!st.out)A.say('Notice how SD and IQR both grow as scores spread out. Now add the score of 0.')}});
 const bs=A.div(el,'btns');
 const btn=A.button(bs,st.out?'Remove the 0':'Add a score of 0',()=>{st.out=!st.out;A.save();btn.textContent=st.out?'Remove the 0':'Add a score of 0';re();if(st.out)A.done()});
},
mathTitle:'Variance, standard deviation and IQR',
math:`<p>The <b>variance</b> averages the squared distance of each value from the mean:</p>
<div class="math-box" data-say="The sample variance s-squared is the sum of squared deviations from the mean, divided by n minus 1.">$$s^2 = \\frac{1}{n-1}\\sum_{i=1}^{n}(x_i - \\bar{x})^2$$</div>
<p>The <b>standard deviation</b> is its square root, which puts spread back in the original units (points, hours):</p>
<div class="math-box" data-say="The standard deviation s is the square root of the variance, which puts spread back in the original units.">$$s = \\sqrt{s^2}$$</div>
<p>Worked example with scores 70, 75, 80: the mean is 75, the deviations are −5, 0 and 5, and the squared deviations sum to 50. So \\(s^2 = 50/2 = 25\\) and \\(s = 5\\).</p>
<p><b>Why \\(n - 1\\)?</b> Your sample's values sit closer to their own mean than to the true population mean, so dividing by \\(n\\) would underestimate spread. Dividing by \\(n-1\\) corrects that bias.</p>
<p>Squaring is why one far-away value matters so much: a value 75 points from the mean adds \\(75^2 = 5625\\) to the sum.</p>
<p>The <b>interquartile range</b> is the distance between the 75th and 25th percentiles:</p>
<div class="math-box" data-say="The interquartile range is the third quartile minus the first quartile: the width of the middle half of the data.">$$\\text{IQR} = Q_3 - Q_1$$</div>
<p>It describes the middle half of the data and ignores the tails, which makes it robust, like the median.</p>
<h3>Shape: skewness and kurtosis</h3>
<p>Center and spread don't describe <b>shape</b>. <b>Skewness</b>, the average cubed z-score, is 0 for symmetric data and positive for a long right tail; <b>excess kurtosis</b>, the average fourth-power z-score minus 3, is positive when tails are heavier than a normal distribution's. Counselor visits have a skewness of about 3, a strong right skew. Chapter 11.2 shows how to check shape with Q-Q plots.</p>`,
r:{code:String.raw`
scores <- c(70, 75, 80)
var(scores)    # 25
sd(scores)     # 5

set.seed(11)
class_b <- round(rnorm(30, mean = 75, sd = 12))
sd(class_b)
IQR(class_b)

# Add one student who scored 0
class_b0 <- c(class_b, 0)
sd(class_b0)    # jumps a lot
IQR(class_b0)   # barely moves
`, expected:""},
task:'Compute the standard deviation of <code>c(2, 4, 4, 4, 5, 5, 7, 9)</code> by hand with the formula, then check it with <code>sd()</code>.',
r2:{title:'Spread and your first descriptive statistics table', data:'school_survey.csv', pkgs:['dplyr','tidyr','ggplot2'],
intro:`<p>Nearly every paper has a "Table 1" of descriptive statistics. You'll build one for the main study variables in a single pipeline, compare spread across conditions with three different measures, and check the variance formula against <code>var()</code>.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(tidyr)
survey <- read.csv("school_survey.csv")
vars <- c("stigma_pre", "stigma_post", "mhl_pre", "mhl_post", "help_intent", "sleep_hrs")

# Table 1: descriptive statistics for the main variables
desc_table <- survey |>
  select(all_of(vars)) |>
  pivot_longer(everything(), names_to = "variable") |>
  group_by(variable) |>
  summarise(n = sum(!is.na(value)),
            M = mean(value, na.rm = TRUE), SD = sd(value, na.rm = TRUE),
            Mdn = median(value, na.rm = TRUE), IQR = IQR(value, na.rm = TRUE),
            Min = min(value, na.rm = TRUE), Max = max(value, na.rm = TRUE)) |>
  mutate(across(M:Max, ~ round(.x, 2)))
desc_table

# Three measures of spread, by condition
survey |>
  group_by(condition) |>
  summarise(SD  = sd(stigma_post, na.rm = TRUE),
            IQR = IQR(stigma_post, na.rm = TRUE),
            MAD = mad(stigma_post, na.rm = TRUE))

# Coefficient of variation: SD relative to the mean (ratio-scale variables only)
cv <- function(x) sd(x, na.rm = TRUE) / mean(x, na.rm = TRUE)
round(c(sleep = cv(survey$sleep_hrs), visits = cv(survey$counselor_visits)), 2)

# The variance formula by hand matches var()
x <- survey$sleep_hrs
c(by_hand = sum((x - mean(x))^2) / (length(x) - 1), var = var(x))

# APA style
s <- survey$stigma_post
sprintf("Post-program stigma averaged %.2f (SD = %.2f) on a 1-5 scale.",
        mean(s, na.rm = TRUE), sd(s, na.rm = TRUE))

# Spread you can see: box plots by condition
library(ggplot2)
ggplot(subset(survey, !is.na(stigma_post)), aes(x = condition, y = stigma_post)) +
  geom_boxplot(fill = "#e8643c", alpha = 0.3, width = 0.5, outlier.colour = "#e8643c") +
  geom_jitter(width = 0.12, alpha = 0.15) +
  labs(x = NULL, y = "Post-program stigma (1-5)",
       title = "Median, quartiles and spread of stigma by condition") +
  theme_minimal(base_size = 14)
`, expected2:"", plots:[],
task:'Add <code>"counselor_visits"</code> to <code>vars</code>. Looking at the table, which variables would you describe with M and SD, and which with Mdn and IQR?'},
practice(R,S){
 const n=R.int(4,5),v=R.ints(n,1,12),m=S.mean(v),d=v.map(x=>x-m),ss=S.sum(d.map(x=>x*x)),va=ss/(n-1),sd=Math.sqrt(va),t=R.int(0,2);
 const steps=`Mean = ${S.sum(v)}/${n} = ${+m.toFixed(3)}. Deviations: ${d.map(x=>+x.toFixed(2)).join(', ')}. Squared deviations sum to ${+ss.toFixed(3)}.`;
 if(t===0)return{q:`<p>Find the <b>sample variance</b> \\(s^2\\). Give two decimals.</p><pre class="out">${v.join(', ')}</pre>`,a:+va.toFixed(2),hint:'two decimals',sol:`<b>${va.toFixed(2)}.</b> ${steps} Divide by n − 1 = ${n-1}: ${+ss.toFixed(3)}/${n-1} = ${va.toFixed(2)}.`};
 if(t===1)return{q:`<p>Find the <b>sample standard deviation</b> \\(s\\). Give two decimals.</p><pre class="out">${v.join(', ')}</pre>`,a:+sd.toFixed(2),hint:'two decimals',sol:`<b>${sd.toFixed(2)}.</b> ${steps} Variance = ${+ss.toFixed(3)}/${n-1} = ${va.toFixed(3)}; SD = √${va.toFixed(3)} = ${sd.toFixed(2)}.`};
 const z=R.pick(v);return{q:`<p>The values below have mean ${+m.toFixed(2)} and SD ${sd.toFixed(2)}. What is the <b>z-score</b> of ${z}? Give two decimals.</p><pre class="out">${v.join(', ')}</pre>`,a:+((z-m)/sd).toFixed(2),hint:'two decimals',tol:0.021,sol:`<b>${((z-m)/sd).toFixed(2)}.</b> \\(z = (${z} - ${+m.toFixed(2)})/${sd.toFixed(2)}\\). (z-scores are covered fully in Chapter 4.4.)`};
},
terms:[['Spread (dispersion)','How much values differ from each other.'],['Deviation','A value\'s distance from the mean.'],['Variance','The average squared deviation (using n − 1 for samples).'],['Standard deviation (SD)','The square root of the variance, in the original units.'],['Interquartile range (IQR)','The range of the middle 50% of values.'],['Degrees of freedom','How many values are free to vary after estimating something from the data.']],
chapterTitle:'Spread: how much individuals differ',
chapter:`<p>Knowing that the average stigma score is 2.6 tells you little until you know whether nearly everyone scored around 2.6, or whether scores ranged from 1 to 5. <b>Spread</b> (also called dispersion or variability) describes how much individuals differ from each other and from the center. It's central to everything that follows: standard errors, test statistics, effect sizes and confidence intervals are all built from measures of spread.</p>

<h3>The simplest measure: the range</h3>
<p>The <b>range</b> is the maximum minus the minimum. It's easy to compute and explain, but it depends on just two values, the most extreme ones, so a single unusual observation determines it. It also tends to grow with sample size, because larger samples are more likely to include extreme cases. Report the minimum and maximum (they're useful for spotting impossible values), but rarely rely on the range as your main measure of spread.</p>

<h3>Deviations and the variance</h3>
<p>A better idea is to measure how far each value lies from the mean. These distances are <b>deviations</b>, \\(x_i - \\bar{x}\\). We can't simply average them, because they always sum to zero; positive and negative deviations cancel exactly. The solution is to square them first, which makes every deviation positive and gives the <b>variance</b>:</p>
<p>\\(s^2 = \\frac{1}{n-1}\\sum (x_i - \\bar{x})^2\\)</p>
<div class="example"><b>Worked example</b>Take the scores 2, 4, 4, 4, 5, 5, 7 and 9. Their mean is 40 ÷ 8 = 5. The deviations are −3, −1, −1, −1, 0, 0, 2 and 4, and the squared deviations are 9, 1, 1, 1, 0, 0, 4 and 16, summing to 32. Dividing by n − 1 = 7 gives a variance of about 4.57, and the standard deviation is √4.57 ≈ 2.14.</div>

<h3>Why divide by n − 1?</h3>
<p>Dividing by n would give the average squared deviation, 32 ÷ 8 = 4 in the example, so why use 7? Because the deviations are measured from the <i>sample</i> mean, which is calculated from these same data. The sample mean sits, by construction, as close as possible to the data (it minimizes squared distances), so deviations from it are systematically a bit smaller than deviations from the true population mean would be. Dividing by n − 1 instead of n corrects this, making \\(s^2\\) an <b>unbiased</b> estimate of the population variance. The derivation section gives the full proof.</p>
<p>Another way to see it: once you know the mean and n − 1 of the deviations, the last deviation is determined, because they must sum to zero. Only n − 1 deviations are free to vary, so the sample has n − 1 <b>degrees of freedom</b> for estimating spread. Degrees of freedom reappear in nearly every test you'll learn.</p>

<h3>The standard deviation</h3>
<p>The variance is in squared units (squared hours, squared points), which are hard to interpret. Taking the square root gives the <b>standard deviation</b> (SD), back in the original units. Roughly, the SD is a typical distance of values from the mean. For bell-shaped data, about 68% of values fall within one SD of the mean and about 95% within two, a pattern formalized in Chapter 4.2 (the empirical rule).</p>
<p>Because it squares deviations, the SD inherits the mean's sensitivity to extreme values. In the experiment, adding a single score of 0 to a class of 30 raised the SD by about half, from about 12 to 18 points, while the IQR barely moved.</p>

<h3>Quartiles and the interquartile range</h3>
<p>The <b>quartiles</b> divide sorted data into four equal parts: Q1 (the 25th percentile), the median (50th) and Q3 (75th). The <b>interquartile range</b>, IQR = Q3 − Q1, is the width of the middle half of the data. It ignores the tails entirely, which makes it robust in the same way the median is robust. That's why the median and IQR are the natural pair for skewed data, and why box plots are built from them.</p>
<div class="note"><b>Software can disagree on quartiles</b>With small samples, there are several reasonable ways to locate the 25th percentile between two data points. R alone offers nine (the <code>type</code> argument of <code>quantile()</code>), and SPSS and Excel use different defaults. Differences are small and shrink as n grows, but they explain why hand calculations sometimes don't match software exactly.</div>
<p>Another robust measure is the <b>median absolute deviation</b> (MAD): the median of the distances from the median. R's <code>mad()</code> rescales it so that, for normal data, it estimates the SD.</p>

<h3>Comparing spread across variables</h3>
<p>An SD of 1.2 hours of sleep and an SD of 2.4 counselor visits can't be compared directly, because the units differ. The <b>coefficient of variation</b>, SD ÷ mean, expresses spread relative to the mean, making it unit-free. It only makes sense for ratio-scale variables with a true zero; it's meaningless for interval scales or variables that can be negative.</p>

<h3>Why spread matters for inference</h3>
<p>Spread is the noise against which every signal is judged. A 2-point difference between groups is impressive if students within each group vary by only 1 point, and unremarkable if they vary by 15. That intuition becomes the structure of nearly every test statistic in Modules 5 and 6: a difference divided by a measure of variability. Effect sizes such as Cohen's d also express differences in SD units. Understanding spread is understanding the denominator of statistics.</p>

<div class="research"><b>In research</b>Spread can be a finding in itself. If a program lowers average stigma but makes students' responses more variable, it may work well for some groups and poorly for others. Comparing SDs across conditions, and examining who benefits, is part of studying the heterogeneity of intervention effects, an active area in prevention science and especially important for equity-focused research.</div>

<div class="summary"><b>Summary</b><ul>
<li>The range depends on two extreme values and grows with n; report min and max, but don't rely on the range.</li>
<li>The variance averages squared deviations from the mean, dividing by n − 1 to be unbiased.</li>
<li>The SD is the square root of the variance, in original units, and is sensitive to extreme values.</li>
<li>The IQR (Q3 − Q1) and MAD are robust; pair them with the median for skewed data.</li>
<li>The coefficient of variation compares spread across ratio-scale variables.</li>
<li>Spread is the denominator of statistical inference: signals are always judged against noise.</li></ul></div>`,
//@@story
story:{title:'Episode 6: Same average, different schools', panels:[
 {bg:'hall', chars:[{who:'amara', x:85, mood:'smile', say:'Two schools both average about 8 hours of sleep. Same thing, right?'},{who:'linh', x:240, mood:'think', flip:true, pose:'clipboard'}]},
 {bg:'class', board:'School A: 7–9 h   School B: 4–12 h', chars:[{who:'linh', x:85, mood:'surprised', pose:'point', say:'Look how spread out School B is!'},{who:'mateo', x:240, mood:'surprised', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'The average hides the spread. School B has students who badly need sleep.'},{who:'santos', x:240, mood:'worried', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', say:'Always report a spread with a center. And for a sample, divide by n − 1!'}]}
]},
pictures:[
 {at:'Why divide by n − 1?</h3>', tip:'Why n − 1? Your sample mean sits a little too close to your own data, so squared distances from it come out a little too small. Dividing by n − 1 makes up for it.'},
 {at:'The standard deviation</h3>', svg:'<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two dot strips with the same center: school A tightly clustered, school B widely spread."><rect width="320" height="170" fill="#f3f7ff"/><text x="12" y="48" font-size="13" font-weight="700">A</text><text x="12" y="118" font-size="13" font-weight="700">B</text><line x1="30" y1="60" x2="305" y2="60" stroke="#ccc"/><line x1="30" y1="130" x2="305" y2="130" stroke="#ccc"/><line x1="168" y1="20" x2="168" y2="150" stroke="#e8643c" stroke-dasharray="4 3"/><g fill="#2f6fe0">'+[150,158,162,166,168,170,172,176,180,186].map(function(x,i){return '<circle cx="'+x+'" cy="'+(48-(i%2)*10)+'" r="5"/>'}).join('')+'</g><g fill="#7a5af0">'+[50,80,110,140,165,172,200,230,260,295].map(function(x,i){return '<circle cx="'+x+'" cy="'+(118-(i%2)*10)+'" r="5"/>'}).join('')+'</g><text x="168" y="164" text-anchor="middle" font-size="11" fill="#e8643c">same mean</text><text x="300" y="24" text-anchor="end" font-size="11">SD small</text><text x="300" y="96" text-anchor="end" font-size="11">SD large</text></svg>', caption:'Same mean, very different stories. The standard deviation measures the typical distance from the mean.'}
],
challenges:[
 {title:'SD and variance of sleep', who:'linh', mood:'excited', ask:'How spread out is sleep in our sample?',
  task:'<p>Compute the standard deviation, then check that squaring it gives the variance.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
s <- ___(survey$sleep_hrs)
v <- var(survey$sleep_hrs)
c(sd = s, sd_squared = s^2, var = v)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
s <- sd(survey$sleep_hrs)
v <- var(survey$sleep_hrs)
c(sd = s, sd_squared = s^2, var = v)
`, check:String.raw`
if (!exists("s") || abs(s - sd(read.csv("school_survey.csv")$sleep_hrs)) > 1e-9) "s should be the standard deviation of sleep_hrs." else TRUE
`, hint:'The function is two letters: standard deviation.', win:'About 1.19 hours. Most students sleep within about 1.2 hours of the 7.9-hour average.'},
 {title:'Build the SD by hand', who:'mateo', mood:'think', ask:'I don\'t trust black boxes. Can we compute it step by step?',
  task:'<p>Deviations from the mean, squared, summed, divided by n − 1, square-rooted. Fill in the divisor.</p>',
  starter:String.raw`
x <- c(6.5, 7.0, 7.5, 8.0, 9.0, 10.5)
dev <- x - mean(x)
s_hand <- sqrt(sum(dev^2) / (length(x) - ___))
c(by_hand = s_hand, sd_function = sd(x))
`, solution:String.raw`
x <- c(6.5, 7.0, 7.5, 8.0, 9.0, 10.5)
dev <- x - mean(x)
s_hand <- sqrt(sum(dev^2) / (length(x) - 1))
c(by_hand = s_hand, sd_function = sd(x))
`, check:String.raw`
if (!exists("s_hand") || abs(s_hand - sd(c(6.5, 7.0, 7.5, 8.0, 9.0, 10.5))) > 1e-9) "Divide by n minus 1." else TRUE
`, hint:'For a sample, subtract one from n.', win:'Your hand-built SD matches sd() exactly. Try changing the 1 to 0 and see the answer shrink.'},
 {title:'Which school is most spread out?', who:'rivera', mood:'think', ask:'Find the school whose students\' sleep varies the most.',
  task:'<p><code>tapply()</code> applies a function within each group. Use it to get every school\'s SD, then find the largest.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
sds <- tapply(survey$sleep_hrs, survey$school_id, ___)
round(sort(sds, decreasing = TRUE), 2)
most_spread <- names(which.max(sds))
most_spread
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
sds <- tapply(survey$sleep_hrs, survey$school_id, sd)
round(sort(sds, decreasing = TRUE), 2)
most_spread <- names(which.max(sds))
most_spread
`, check:String.raw`
s0 <- read.csv("school_survey.csv")
if (!exists("most_spread") || most_spread != names(which.max(tapply(s0$sleep_hrs, s0$school_id, sd)))) "Use sd inside tapply()." else TRUE
`, hint:'The third argument is the function to apply in each school: the one from Challenge 1.', win:'Now Ms. Rivera knows which school to visit first.'}
],
//@@end
//@@comic
comic:[{"cap": "Two classes both average 2.6 on stigma.", "bg": "class", "w": 2, "chars": [{"who": "mateo", "mood": "think", "say": "Same mean, so they're the same?", "x": 85}, {"who": "amara", "pose": "point", "say": "In one class everyone scored about 2.6. In the other, scores ran from 1 to 5!", "x": 240, "flip": true}]}, {"cap": "Spread: how much individuals differ.", "w": 2, "board": "<p>The <b>range</b> = max − min. Easy, but it depends on just two extreme values and grows with n. Report min and max (great for spotting errors), but don't lean on the range.</p>", "bg": "#ffffff"}, {"cap": "Deviations always sum to zero, so square them.", "w": 2, "board": "<div class=\"math-box\">$$s^2 = \\frac{1}{n-1}\\sum_{i=1}^{n}(x_i - \\bar{x})^2 \\qquad s = \\sqrt{s^2}$$</div>", "bg": "#ffffff"}, {"cap": "Work it by hand.", "bg": "class", "boardText": "2 4 4 4 5 5 7 9", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Mean 40/8 = 5. Deviations −3, −1, −1, −1, 0, 0, 2, 4. Squared: 9, 1, 1, 1, 0, 0, 4, 16. Sum 32.", "x": 85}, {"who": "amara", "mood": "excited", "say": "32/7 ≈ 4.57, so s = √4.57 ≈ 2.14!", "x": 240, "flip": true}]}, {"pic": 0, "w": 2}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "Why divide by 7 and not 8?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "smile", "say": "The data hug their OWN mean, so dividing by n underestimates spread.", "x": 160}]}, {"cap": "The proof that n − 1 is unbiased.", "w": 2, "board": "<div class=\"math-box\">$$\\sum (x_i - \\bar{x})^2 = \\sum (x_i - \\mu)^2 - n(\\bar{x} - \\mu)^2$$</div>\nTake expectations: nσ² − n·σ²/n = (n − 1)σ². Divide by n − 1 and E[s²] = σ². One degree of freedom went into estimating the mean.", "bg": "#ffffff"}, {"cap": "Quartiles and the IQR.", "w": 2, "board": "<div class=\"math-box\">$$\\text{IQR} = Q_3 - Q_1$$</div>\nThe width of the middle half. It ignores the tails, so it's robust like the median. MAD, the median distance from the median, is robust too.", "bg": "#ffffff"}, {"bg": "class", "w": 2, "sfx": "WHOA", "chars": [{"who": "mateo", "mood": "surprised", "say": "One score of 0 in a class of 30 pushed the SD from about 12 to 18!", "x": 85}, {"who": "linh", "mood": "think", "say": "Squaring makes far values count a lot. The IQR barely moved.", "x": 240, "flip": true}]}, {"cap": "Shape and comparing spreads.", "w": 2, "board": "<ul><li><b>Skewness</b>: average cubed z-score; counselor visits ≈ 3 (strong right tail)</li><li><b>Excess kurtosis</b>: heavier tails than normal</li><li><b>Coefficient of variation</b> = SD ÷ mean, unit-free, for ratio scales only</li></ul>", "bg": "#ffffff"}, {"pic": 1, "w": 2}, {"cap": "Spread is the denominator of statistics.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "A 2-point gap is huge if students vary by 1, and tiny if they vary by 15. Tests divide a difference by variability.", "x": 160}]}, {"bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "And if the program makes responses MORE variable, it may help some groups and not others. That's an equity question.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Mean and SD for symmetric data, median and IQR for skewed data!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Class A has SD = 4 and Class B has SD = 15, with the same mean. What does that tell you?',o:['Class B scored higher','Class B\'s scores are more spread out','Class B is larger'],a:1,w:'SD measures spread around the mean. It says nothing about the mean itself or sample size.'},
 {q:'Which measure is least affected by one extreme value?',o:['Variance','Standard deviation','IQR'],a:2,w:'The IQR only uses the 25th and 75th percentiles, so extreme values in the tails don\'t change it.'},
 {q:'Scores of 4, 6 and 8 have a mean of 6. What is the sample variance?',o:['2.67','4','8'],a:1,w:'Squared deviations: 4 + 0 + 4 = 8. Divide by n − 1 = 2 to get 4.'}],
derive:`<p><b>Why divide by \\(n - 1\\)?</b> We want an estimator whose average value, across all possible samples, equals the population variance \\(\\sigma^2\\). Start by splitting each deviation from the sample mean into two parts, using the population mean \\(\\mu\\):</p>
<div class="math-box" data-say="Each deviation from the sample mean equals the deviation from the true mean, minus how far the sample mean itself is from the true mean.">$$x_i - \\bar{x} = (x_i - \\mu) - (\\bar{x} - \\mu)$$</div>
<p>Square and sum over all \\(n\\) values:</p>
<div class="math-box" data-say="Squaring and summing that split gives three pieces: squared distances to the true mean, a cross term, and n times the squared error of the sample mean.">$$\\sum (x_i - \\bar{x})^2 = \\sum (x_i - \\mu)^2 - 2(\\bar{x} - \\mu)\\sum (x_i - \\mu) + n(\\bar{x} - \\mu)^2$$</div>
<p>Because \\(\\sum (x_i - \\mu) = n(\\bar{x} - \\mu)\\), the middle term equals \\(-2n(\\bar{x}-\\mu)^2\\), so</p>
<div class="math-box" data-say="After simplifying the cross term, the sum of squares around x-bar equals the sum of squares around mu minus n times the squared error of x-bar.">$$\\sum (x_i - \\bar{x})^2 = \\sum (x_i - \\mu)^2 - n(\\bar{x} - \\mu)^2$$</div>
<p>Now take expectations. Each \\(E[(x_i - \\mu)^2] = \\sigma^2\\), and \\(E[(\\bar{x} - \\mu)^2] = \\text{Var}(\\bar{x}) = \\sigma^2/n\\) (derived in Chapter 4.3). So</p>
<div class="math-box" data-say="On average across samples, the sum of squared deviations from x-bar equals n minus 1 times the population variance.">$$E\\left[\\sum (x_i - \\bar{x})^2\\right] = n\\sigma^2 - n\\cdot\\frac{\\sigma^2}{n} = (n - 1)\\,\\sigma^2$$</div>
<p>Dividing by \\(n - 1\\) gives an estimator whose expected value is exactly \\(\\sigma^2\\):</p>
<div class="math-box" data-say="So dividing by n minus 1 makes the sample variance equal the population variance on average: it is unbiased.">$$E[s^2] = E\\left[\\frac{1}{n-1}\\sum (x_i - \\bar{x})^2\\right] = \\sigma^2$$</div>
<p><b>Intuition:</b> the sample mean is fitted to the data, so the data sit closer to \\(\\bar{x}\\) than to \\(\\mu\\). The deviations are also constrained to sum to zero, so only \\(n - 1\\) of them are free to vary: one degree of freedom was used up estimating the mean.</p>
<p class="mute">A subtle exam point: \\(s^2\\) is unbiased for \\(\\sigma^2\\), but \\(s\\) is slightly biased low for \\(\\sigma\\), because the square root is a concave function (Jensen's inequality). The bias is small and usually ignored.</p>`,
defend:[
{q:`Why does the sample variance divide by n − 1 instead of n?`,a:`Because deviations are measured from the sample mean, which is fitted to the data, the sum of squared deviations is on average \\((n-1)\\sigma^2\\), not \\(n\\sigma^2\\). Dividing by \\(n - 1\\) makes \\(s^2\\) an unbiased estimator of \\(\\sigma^2\\). Equivalently, one degree of freedom is spent estimating the mean.`},
{q:`Why report the SD rather than the variance?`,a:`The SD is in the original units (points, hours), so readers can interpret it directly. The variance is in squared units, which is useful for the math (variances of independent quantities add) but hard to interpret.`},
{q:`When would you report the IQR instead of the SD?`,a:`When the data are skewed or have outliers. The SD squares deviations, so extreme values dominate it; the IQR uses only the quartiles and describes the middle half of the data. I'd pair the IQR with the median.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 2: "Variance and standard deviation."',
next:['2.5 Describing a real dataset','2-5-describing-data.html']
});
