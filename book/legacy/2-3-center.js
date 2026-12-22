Lesson({
id:'2.3', level:2, topic:'Meet your data', title:'Mean, median, percentiles and mode',
question:'What single number best represents a typical student, and where does any one student stand?',
intro:`<p>Seven students report how many hours they slept last night. Six give ordinary answers. The seventh pulled an all-nighter, then slept most of the next day, and reports a very large number.</p>`,
predict:{q:'as the seventh student\'s hours climb, which summary moves more?', options:['The mean','The median'], answer:0,
 go:'Drag the purple dot (or the slider) toward 20 hours and watch both lines.',
 reveal:'The mean chased the extreme value, but the median stayed at 6. The median depends only on which value sits in the middle position.'},
lab(el,A){
 const base=[4,5,6,6,7,7], st=A.state; st.x=st.x||8;
 const svg=A.svg(el,190,'Dot plot of hours slept');
 const set=A.stats(el,[{id:'mean',label:'Mean',color:'var(--a)'},{id:'med',label:'Median',color:'var(--b)'}]);
 let sl;
 const X=w=>A.D.scale(2,24,24,w-24);
 const draw=w=>{const x=X(w),d=[...base,st.x].sort((a,b)=>a-b),m=A.S.mean(d),md=d[3];
  let h=A.D.axis(x,2,24,2,130,w,'hours slept');const c={};
  base.forEach(v=>{c[v]=(c[v]||0)+1;h+=`<circle cx="${x(v)}" cy="${132-c[v]*16}" r="7" fill="var(--mute)"/>`});
  c[st.x]=(c[st.x]||0)+1;
  h+=A.D.vline(x(m),22,130,'var(--a)','mean',false,14)+A.D.vline(x(md),40,130,'var(--b)','median',true,34);
  h+=`<circle cx="${x(st.x)}" cy="${132-c[st.x]*16}" r="11" fill="var(--c)" style="cursor:grab"/>`;
  svg.innerHTML=h; set('mean',m.toFixed(2)); set('med',md);
  svg.setAttribute('aria-label',`Student 7 slept ${st.x} hours. Mean ${m.toFixed(2)}, median ${md}.`);
  if(st.x>=14)A.done();};
 const re=A.resize(svg,draw);
 const upd=v=>{st.x=v;A.save();sl.set(v);re()};
 sl=A.slider(el,{id:'x',label:'Student 7 (hours)',min:4,max:24,value:st.x,on:upd});
 let drag=false;const mv=e=>{const r=svg.getBoundingClientRect(),w=r.width;let v=Math.round(2+(e.clientX-r.left-24)*22/(w-48));v=Math.max(4,Math.min(24,v));if(v!==st.x)upd(v)};
 svg.addEventListener('pointerdown',e=>{drag=true;svg.setPointerCapture(e.pointerId);mv(e)});
 svg.addEventListener('pointermove',e=>{if(drag)mv(e)});svg.addEventListener('pointerup',()=>drag=false);
},
mathTitle:'Mean, weighted mean, median, percentiles and mode',
math:`<p><b style="color:var(--a)">The mean</b> adds every value and divides by how many there are. For a sample:</p>
<div class="math-box" data-say="The mean x-bar is one over n times the sum of all the values: add every value, then divide by how many there are.">$$\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i = \\frac{x_1 + x_2 + \\dots + x_n}{n}$$</div>
<p>The symbol \\(\\Sigma\\) just means "add them all up." Picture the values as equal weights on a seesaw; the mean is where the seesaw balances. With student 7 at 8 hours: \\((4+5+6+6+7+7+8)/7 = 43/7 \\approx 6.14\\). Change 8 to 20 and the sum becomes 55, so the mean jumps to \\(55/7 \\approx 7.86\\).</p>
<p><b>The weighted mean</b> lets some values count more than others:</p>
<div class="math-box" data-say="The weighted mean is the sum of each value times its weight, divided by the sum of the weights.">$$\\bar{x}_w = \\frac{\\sum w_i x_i}{\\sum w_i}$$</div>
<p>A course grade with homework weighted 0.2, a midterm 0.3 and a final 0.5 is a weighted mean. So is a district average built from school means weighted by school size.</p>
<p><b style="color:var(--b)">The median</b> sorts the values and takes the middle one: position \\((n+1)/2\\) for odd \\(n\\), the average of the two middle values for even \\(n\\). Student 7 stays last whether they report 8 or 200 hours, so the median stays 6. The median is <b>robust</b> to extreme values.</p>
<p><b>Percentiles</b> generalize the median: the \\(p\\)th percentile is the value below which about \\(p\\%\\) of the data fall. The median is the 50th percentile; the 25th and 75th are the <b>quartiles</b>. R's default (<code>quantile()</code>, "type 7") finds the position</p>
<div class="math-box" data-say="The position of the p-th quantile in the sorted data is one plus p times n minus one; if it falls between two values, interpolate.">$$h = 1 + p\\,(n - 1)$$</div>
<p>in the sorted data and interpolates between neighbors if \\(h\\) isn't a whole number.</p>
<p><b>The mode</b> is the most frequent value, here 6 and 7 (a tie). It's most useful for counts and categories, and it's the only one of these that works for nominal data.</p>`,
r:{code:String.raw`
# Hours slept by seven students
sleep <- c(4, 5, 6, 6, 7, 7, 8)
mean(sleep)
median(sleep)

# Student 7 reports 20 hours instead
sleep[7] <- 20
mean(sleep)
median(sleep)
`, expected:""},
task:'Make a vector of your own with one extreme value. Predict the mean and median before you run it.',
r2:{title:'Central tendency in the study', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>Counselor visits are a classic skewed variable: most students have none, and a few have many. Here you'll compare the mean, median, trimmed mean and mode, check several variables for skew at once, and write the APA sentence a skewed variable calls for.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
survey <- read.csv("school_survey.csv")
v <- survey$counselor_visits

table(v)
c(mean = mean(v), median = median(v))
mean(v, trim = 0.1)        # trimmed mean: drops the top and bottom 10% first

# R has no built-in mode function, so write one
mode_of <- function(x) { tab <- table(x); names(tab)[tab == max(tab)] }
mode_of(v)
mode_of(survey$home_language)

# Percentiles: where does a value stand?
quantile(survey$sleep_hrs, c(0.10, 0.25, 0.50, 0.75, 0.90))
mean(survey$sleep_hrs <= 9.2)    # share of students at or below 9.2 hours

# A weighted mean: post-test stigma, where schools lost different numbers of students
post <- survey |> filter(!is.na(stigma_post))
sch <- post |> group_by(school_id) |> summarise(n = n(), m = mean(stigma_post))
range(sch$n)
round(c(unweighted = mean(sch$m), weighted = weighted.mean(sch$m, sch$n),
        all_students = mean(post$stigma_post)), 4)

# Group summaries
survey |>
  group_by(condition) |>
  summarise(mean_visits = mean(counselor_visits), median_visits = median(counselor_visits),
            mean_stigma = mean(stigma_post, na.rm = TRUE), median_stigma = median(stigma_post, na.rm = TRUE))

# Mean minus median: a quick skew check (positive suggests a long right tail)
gap <- function(x) round(mean(x, na.rm = TRUE) - median(x, na.rm = TRUE), 2)
sapply(survey[, c("counselor_visits", "sleep_hrs", "stigma_post", "mhl_pre")], gap)

# APA style: median and IQR for skewed variables, M and SD otherwise
sprintf("The median number of counselor visits was %g (IQR = %g; M = %.2f), reflecting a right-skewed distribution.",
        median(v), IQR(v), mean(v))

# Where the mean and median fall in a skewed distribution
library(ggplot2)
ggplot(survey, aes(x = counselor_visits)) +
  geom_histogram(binwidth = 1, fill = "grey75", colour = "white") +
  geom_vline(xintercept = mean(v), colour = "#e8643c", linewidth = 1.2) +
  geom_vline(xintercept = median(v), colour = "#2f6fe0", linewidth = 1.2, linetype = "dashed") +
  annotate("text", x = mean(v) + 0.3, y = 300, label = "mean", colour = "#e8643c", hjust = 0) +
  annotate("text", x = median(v) + 0.3, y = 250, label = "median", colour = "#2f6fe0", hjust = 0) +
  labs(x = "Counselor visits", y = "Students",
       title = "Skewed counts: the mean is pulled right of the median") +
  theme_minimal(base_size = 14)
`, expected2:"", plots:[],
task:'Compute the mean and median of <code>counselor_visits</code> separately for students who did and didn\'t seek help (<code>sought_help</code>). Which summary would you report, and why?'},
practice(R,S){
 const n=R.int(5,8),v=R.ints(n,1,20);if(R.r()<.4)v[R.int(0,n-1)]=R.int(40,90);
 const s=S.sorted(v),med=S.median(v),m=S.mean(v);
 if(R.r()<.5)return{q:`<p>Find the <b>mean</b>. Give two decimals.</p><pre class="out">${v.join(', ')}</pre>`,a:+m.toFixed(2),hint:'two decimals',sol:`<b>${m.toFixed(2)}.</b> Sum = ${S.sum(v)}; divide by n = ${n}: ${S.sum(v)}/${n} = ${m.toFixed(2)}.${Math.abs(m-med)>3?` Compare with the median (${med}): the gap shows how an extreme value pulls the mean.`:''}`};
 return{q:`<p>Find the <b>median</b>.</p><pre class="out">${v.join(', ')}</pre>`,a:med,sol:`<b>${med}.</b> Sorted: ${s.join(', ')}. ${n%2?`With n = ${n} (odd), take position ${(n+1)/2}.`:`With n = ${n} (even), average positions ${n/2} and ${n/2+1}: (${s[n/2-1]} + ${s[n/2]})/2.`}`};
},
symbols:[
[/(?<![A-Za-z\\])c(?![A-Za-z])/,'c','c: any candidate value for the center of the data'],
[/f\(c\)|f'\(c\)/,'f(c),\\ f\'(c)','f(c): the total squared distance from c to all points; f′(c) is its slope (derivative)'],
[/g'\(c\)/,'g\'(c)','g′(c): the slope of the total absolute distance from c'],
[/\\#/,'\\#\\{\\cdot\\}','"the number of": counts the values that satisfy the condition inside the braces'],
],
terms:[['Central tendency','A single value describing the "typical" case.'],['Mean','The sum of values divided by their number.'],['Median','The middle value when sorted.'],['Mode','The most common value.'],['Outlier','A value far from the rest of the data.'],['Robust','Little affected by extreme values; the median is robust, the mean is not.'],['Trimmed mean','The mean after removing a set percentage from each end.']],
chapterTitle:'Describing the center: mean, median, percentiles and mode',
chapter:`<p>A spreadsheet with 600 rows is too much to take in. <b>Descriptive statistics</b> condense it into a few numbers. The first question is usually "what's typical?" Measures of <b>central tendency</b> answer it, and they answer it differently.</p>

<h3>The mean: the balance point</h3>
<p>The mean adds the values and divides by how many there are. Picture each value as an equal weight on a seesaw; the mean is the spot where the seesaw balances. You write the sample mean as \\(\\bar{x}\\) ("x-bar") and the unknown population mean as \\(\\mu\\) ("mu"). The arithmetic is identical; the symbol tells the reader which one you mean, and on this site you'll always be computing \\(\\bar{x}\\).</p>
<p>Because it uses every value's size, the mean is pulled toward extreme values. In the simulation, one student reporting 20 hours of sleep dragged the mean of seven students from 6.1 to 7.9 hours, a value that describes nobody.</p>
<h3>The weighted mean</h3>
<p>By default, every value gets equal weight. Sometimes that's wrong. If you average the 20 school means in the CRMHL study, a school with 25 respondents counts as much as one with 30. Weighting each school mean by its number of students gives the same answer as averaging all students directly. Grades, survey weights and pooled estimates are all weighted means.</p>
<h3>The median and percentiles</h3>
<p>The median is the middle value of the sorted data: half the values are at or below it. It ignores how far the extreme values are, so it's a better "typical value" for skewed variables like counselor visits, income or reaction time.</p>
<p>The median is one <b>percentile</b>, the 50th. Percentiles answer "where does this value stand?" A student who sleeps 9.2 hours is at about the 87th percentile of the CRMHL sample: about 87% of students sleep that much or less. The 25th and 75th percentiles (the <b>quartiles</b>) bracket the middle half of the data. Growth charts, test score reports and "top 10%" claims all use percentiles.</p>
<div class="example"><b>Worked example</b>In the CRMHL sample, counselor visits have a mean of 1.37 and a median of 0. Most students never visited, and a few visited many times. The median says the typical student made no visits; the mean says the visits average more than one per student. Both are true, and reporting both tells the reader the variable is skewed. For sleep, which is roughly symmetric, the mean (7.91) and median (7.9) agree.</div>
<h3>The mode</h3>
<p>The mode is the most common value. It's the natural summary for categories ("the most common home language is English") and useful for counts ("the most common number of visits is 0"). For continuous measurements, where values rarely repeat exactly, it's less useful.</p>
<h3>Which one to report?</h3>
<ul><li>Roughly symmetric numeric data: the mean (with the SD from Chapter 2.4).</li><li>Skewed data or extreme values: the median (with the quartiles), or both.</li><li>Categories: the mode and percentages.</li></ul>
<p>When the mean and median disagree a lot, that gap is itself information: it signals skew.</p>
<!--exp-->
<h3>Two ways to define "the middle"</h3>
<p>The mean and the median aren't arbitrary rivals; each is the best answer to a different question. The <b>mean</b> is the single number that makes the sum of <i>squared</i> distances to all the data as small as possible. The <b>median</b> is the number that makes the sum of <i>absolute</i> distances as small as possible. Squaring punishes big misses heavily, so the mean leans toward far-out values to avoid them; absolute distance treats a miss of 10 as just ten misses of 1, so the median doesn't bother chasing outliers. That's the real reason the median is robust.</p>

<h3>The mean of a 0/1 variable is a proportion</h3>
<p>Code "sought help" as 1 and "didn't" as 0, and the mean is the share of 1s. If 179 of 564 students sought help, the mean is 179/564 = 0.317, which is the proportion 31.7%. This tiny fact powers much of the course: confidence intervals for proportions (Chapter 5.3), tests of proportions (Chapter 6.3) and logistic regression (Chapter 8.1) all treat a proportion as a mean.</p>

<h3>Trimmed means: a compromise</h3>
<p>A <b>trimmed mean</b> drops a fixed percentage of the smallest and largest values, then averages the rest. It keeps most of the mean's precision while resisting outliers. Olympic judging works this way: the highest and lowest scores are thrown out before averaging.</p>

<div class="example"><b>Worked example: a 10% trimmed mean</b> Ten students report weekly hours of homework: 2, 3, 3, 4, 4, 5, 5, 6, 7, 31. The mean is 70/10 = 7.0 hours, pulled up by the student who reported 31 (a typo for 3.1? a very busy week?). The median is the average of the 5th and 6th values, (4 + 5)/2 = 4.5. A 10% trimmed mean drops one value from each end (the 2 and the 31) and averages the remaining eight: 37/8 = 4.6 hours. In R: <code>mean(x, trim = 0.1)</code>.</div>

<h3>Which center should you report?</h3>
<table class="mtable"><tr><th>Situation</th><th>Report</th></tr><tr><td>Roughly symmetric, no extreme values (sleep hours)</td><td>Mean (with SD)</td></tr><tr><td>Skewed or with outliers (counselor visits, income)</td><td>Median (with IQR), often the mean too</td></tr><tr><td>Categories (home language)</td><td>Mode, with percentages</td></tr><tr><td>A yes/no outcome</td><td>The proportion (the mean of 0/1)</td></tr><tr><td>Totals matter (budgets, total visits)</td><td>Mean, because mean × n = total</td></tr></table>
<p>That last row is easy to miss. If a district wants to budget counselor time, the mean (1.37 visits per student × 600 students ≈ 822 visits) is the right number, even though the "typical" student made none.</p>

<div class="warn"><b>Common mistake</b> Averaging averages. If School A's 50 students average 3.0 on stigma and School B's 450 students average 2.0, the overall mean is not (3.0 + 2.0)/2 = 2.5. Weighted by size it's (50 × 3.0 + 450 × 2.0)/500 = 2.1. Unequal group sizes call for a weighted mean.</div>

<div class="summary"><b>Key points</b><ul><li>The mean balances the data and uses every value, so extreme values pull it.</li><li>A weighted mean gives some values more influence, such as larger schools.</li><li>The median and other percentiles depend on order, not size, so they resist outliers.</li><li>The mode is the most frequent value and the only center for nominal data.</li><li>The mean minimizes squared distances, the median absolute distances; that is why the median resists outliers.</li><li>The mean of a 0/1 variable is a proportion.</li><li>A trimmed mean drops the extremes and averages the rest: <code>mean(x, trim = 0.1)</code>.</li><li>Never average averages from groups of different sizes; weight them.</li></ul></div>`,
//@@story
story:{title:'Episode 5: The newsletter number', panels:[
 {bg:'hall', chars:[{who:'amara', x:85, mood:'smile', pose:'phone', say:'The newsletter says students visit the counselor 1.4 times a year on average.'},{who:'mateo', x:240, mood:'surprised', flip:true, say:'I\'ve never been once!'}]},
 {bg:'office', chars:[{who:'linh', x:85, mood:'think', pose:'clipboard', say:'Most of us have 0 visits. A few students went 10 or even 20 times.'},{who:'rivera', x:240, mood:'smile', flip:true}]},
 {bg:'class', board:'mean = 1.37   median = 0', chars:[{who:'rivera', x:85, mood:'smile', pose:'point', say:'Both numbers are true. They answer different questions.'},{who:'mateo', x:240, mood:'think', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'When data are skewed, report the median too!'}]}
]},
pictures:[
 {at:'doesn\'t bother chasing outliers.', panel:{bg:'office', chars:[{who:'santos', x:85, mood:'surprised', say:'A billionaire just walked into the staff room.'},{who:'rivera', x:240, mood:'smile', flip:true, say:'Our mean salary is now enormous. The median didn\'t move an inch.'}]}, caption:'One extreme value drags the mean. The median shrugs.'},
 {at:'the right number, even though', tip:'The average family has 2.5 kids, and no family has 2.5 kids. A mean describes the group, not any one person in it.', mood:'happy'},
 {at:'The mean adds the values and divides by how many there are.', svg:'<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A seesaw with blocks at 4, 5, 6, 6, 7, 7 and 20 balancing on a triangle at the mean, 7.9."><rect width="320" height="200" fill="#f3f7ff"/><line x1="20" y1="120" x2="300" y2="120" stroke="#6b4f3a" stroke-width="8" stroke-linecap="round"/><path d="M123,124 L111,170 L135,170 Z" fill="#e8643c"/><text x="123" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="#e8643c">mean ≈ 7.9</text><g fill="#2f6fe0"><rect x="70" y="100" width="12" height="16" rx="2"/><rect x="83" y="100" width="12" height="16" rx="2"/><rect x="96" y="100" width="12" height="16" rx="2"/><rect x="96" y="83" width="12" height="16" rx="2"/><rect x="109" y="100" width="12" height="16" rx="2"/><rect x="109" y="83" width="12" height="16" rx="2"/><rect x="278" y="100" width="12" height="16" rx="2"/></g><text x="102" y="76" text-anchor="middle" font-size="11" fill="#333">students at 4–7 h</text><text x="284" y="92" text-anchor="middle" font-size="11" fill="#333">20 h!</text><text x="160" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#15171c">One far-away value moves the balance point</text></svg>', caption:'The mean is the seesaw\'s balance point. A single student far out on the plank pulls it toward them.'},
 {at:'The median is one <b>percentile</b>', tip:'Mean and median far apart? That gap is a clue: your data are skewed.'}
],
challenges:[
 {title:'Mean vs. median of counselor visits', who:'linh', mood:'excited', ask:'Compute both and see why the newsletter and Mateo disagree.',
  task:'<p>Fill in the two functions. Predict first: which will be bigger?</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
v <- survey$counselor_visits
visit_mean <- ___(v)
visit_median <- ___(v)
c(mean = visit_mean, median = visit_median)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
v <- survey$counselor_visits
visit_mean <- mean(v)
visit_median <- median(v)
c(mean = visit_mean, median = visit_median)
`, check:String.raw`
v0 <- read.csv("school_survey.csv")$counselor_visits
if (!exists("visit_mean") || abs(visit_mean - mean(v0)) > 1e-9) "visit_mean should use mean()." else if (!exists("visit_median") || visit_median != median(v0)) "visit_median should use median()." else TRUE
`, hint:'The functions are named exactly like the statistics.', win:'Mean 1.37, median 0. A few frequent visitors pull the mean up; the typical student never went.'},
 {title:'Break the mean with one value', who:'mateo', mood:'think', ask:'What if one student said they slept 200 hours?',
  task:'<p>Change the last value to 200 and compare. Which statistic barely moves?</p>',
  starter:String.raw`
x <- c(4, 5, 6, 6, 7, 7, 8)
c(mean = mean(x), median = median(x))
x[7] <- ___
c(mean = mean(x), median = median(x))
`, solution:String.raw`
x <- c(4, 5, 6, 6, 7, 7, 8)
c(mean = mean(x), median = median(x))
x[7] <- 200
c(mean = mean(x), median = median(x))
`, check:String.raw`
if (!exists("x") || length(x) != 7 || x[7] < 50) "Set the 7th value to something huge, like 200." else TRUE
`, hint:'<code>x[7]</code> is the seventh value. Put 200 there.', win:'The mean jumps from 6.1 to over 33; the median stays 6. That is what "robust" means.'},
 {title:'Where does 9.2 hours stand?', who:'amara', mood:'smile', ask:'I sleep 9.2 hours. What percentile is that?',
  task:'<p>The share of students at or below a value is its percentile rank. Also find the 90th percentile with <code>quantile()</code>.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
pct_rank <- mean(survey$sleep_hrs <= ___)
round(pct_rank, 3)
q90 <- quantile(survey$sleep_hrs, 0.90)
q90
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
pct_rank <- mean(survey$sleep_hrs <= 9.2)
round(pct_rank, 3)
q90 <- quantile(survey$sleep_hrs, 0.90)
q90
`, check:String.raw`
s0 <- read.csv("school_survey.csv")$sleep_hrs
if (!exists("pct_rank") || abs(pct_rank - mean(s0 <= 9.2)) > 1e-9) "Compare sleep_hrs with 9.2." else TRUE
`, hint:'Put Amara\'s 9.2 in the blank.', win:'About 87% of students sleep 9.2 hours or less: Amara is near the 87th percentile.'}
],
//@@end
//@@comic
comic:[{"cap": "Back in Ms. Rivera's office, Linh has spread the survey printouts across the desk.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "Mateo, the newsletter's 1.4 and your \"zero visits\" are BOTH true. They're different kinds of \"typical.\"", "x": 85}, {"who": "mateo", "mood": "think", "say": "How can two different numbers both be typical?", "x": 240, "flip": true}]}, {"bg": "class", "boardText": "mean · median · mode", "w": 2, "chars": [{"who": "rivera", "pose": "point", "say": "Statisticians call this central tendency. There are three main ways to measure it: the mean, the median and the mode.", "x": 160}]}, {"cap": "The mean: add them all up, divide by how many.", "w": 2, "chars": [{"who": "linh", "mood": "excited", "pose": "point", "say": "Seven students sleep 4, 5, 6, 6, 7, 7 and 8 hours. That's 43 hours over 7 students: x̄ = 43/7 ≈ 6.14.", "x": 60}], "board": "<div class=\"math-box\">$$\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i = \\frac{x_1 + x_2 + \\dots + x_n}{n}$$</div>\n<b>x̄</b> (\"x-bar\") is the <i>sample</i> mean. <b>Σ</b> means \"add them all up.\" <b>n</b> is how many values you have.", "bg": "#ffffff"}, {"cap": "The mean is a seesaw's balance point.", "pic": 0, "w": 2}, {"bg": "class", "w": 1, "sfx": "WHAT?!", "chars": [{"who": "amara", "mood": "surprised", "say": "What if the last student typed 20 instead of 8?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "worried", "pose": "clipboard", "say": "Then the sum is 55 and the mean jumps to 55/7 ≈ 7.86 hours, a number that describes NOBODY.", "x": 160}]}, {"bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "Because the mean uses every value's SIZE, one extreme value drags it. Remember: you always compute x̄ from a sample. The unknown population mean is μ (\"mu\").", "x": 160}]}, {"cap": "The weighted mean: when some values should count more.", "w": 2, "chars": [{"who": "santos", "mood": "smile", "say": "So if I average our 20 school means, bigger schools should count more?", "x": 60}], "board": "<div class=\"math-box\">$$\\bar{x}_w = \\frac{\\sum w_i x_i}{\\sum w_i}$$</div>\nEach value <b>xᵢ</b> gets a weight <b>wᵢ</b>. A grade with homework 20%, midterm 30% and final 50% is a weighted mean.", "bg": "#ffffff"}, {"bg": "meeting", "boardText": "weight = students per school", "w": 2, "chars": [{"who": "linh", "mood": "happy", "pose": "clipboard", "say": "Yes! Weighting each school's mean by its number of students gives exactly the same answer as averaging all students directly: 2.652 for post-program stigma.", "x": 160}]}, {"cap": "The median: line them up and take the middle.", "bg": "class", "boardText": "4 5 6 [6] 7 7 8", "w": 2, "chars": [{"who": "amara", "mood": "happy", "pose": "point", "say": "Sort the values. With an odd n, the median sits at position (n + 1)/2. Here that's position 4: a 6.", "x": 85}, {"who": "mateo", "mood": "excited", "say": "And if the last student said 200 hours?", "x": 240, "flip": true}]}, {"bg": "class", "w": 1, "chars": [{"who": "amara", "mood": "smile", "say": "They're still last in line! The median stays 6.", "x": 160}]}, {"bg": "#ffffff", "w": 1, "chars": [{"who": "sigma", "mood": "happy", "pose": "wave", "say": "That's called ROBUST: the median ignores how far away the extreme values are.", "x": 160}]}, {"cap": "Percentiles: where does one student stand?", "w": 2, "chars": [{"who": "amara", "mood": "excited", "say": "I sleep 9.2 hours. About 87% of students sleep that much or less, so I'm at about the 87th percentile!", "x": 60}], "board": "<div class=\"math-box\">$$h = 1 + p\\,(n - 1)$$</div>\nThe <b>p</b>th percentile is the value below which about p% of the data fall. R's <code>quantile()</code> finds position <b>h</b> in the sorted data and interpolates between neighbors. The median is the 50th percentile; the 25th and 75th are the <b>quartiles</b>.", "bg": "#ffffff"}, {"bg": "class", "boardText": "mode = most common value", "w": 2, "chars": [{"who": "mateo", "mood": "happy", "say": "And the mode is just the most frequent value? For home language, that's English!", "x": 85}, {"who": "rivera", "mood": "smile", "say": "Right. The mode is the only center that works for categories like language. For counselor visits, the mode is 0.", "x": 240, "flip": true}]}, {"cap": "The answer to Mateo's question.", "bg": "meeting", "boardText": "visits: mean 1.37 · median 0", "w": 2, "chars": [{"who": "linh", "mood": "excited", "pose": "point", "say": "Counselor visits: most students made 0, a few made 10 or 20. The median says the typical student never went. The mean says visits average 1.37 per student.", "x": 60}, {"who": "santos", "mood": "think", "say": "And sleep?", "x": 160}, {"who": "linh", "mood": "smile", "say": "Sleep is symmetric, so the mean (7.91) and median (7.9) agree.", "x": 262, "flip": true}]}, {"cap": "Which one should you report?", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "A big gap between mean and median is a clue: the data are skewed!", "x": 60}], "board": "<ul><li><b>Roughly symmetric numbers</b> (sleep): the mean, with the SD (Chapter 2.4).</li><li><b>Skewed data or outliers</b> (visits, income): the median with the quartiles, or both.</li><li><b>Categories</b> (language): the mode and percentages.</li></ul>", "bg": "#ffffff"}, {"pic": 1, "w": 2}],
//@@endcomic
quiz:[
 {q:'Five incomes: 30k, 32k, 35k, 38k and 900k. Which best describes a typical income?',o:['The mean','The median','They\'re equally good'],a:1,w:'The 900k value pulls the mean far above what most people earn. The median (35k) sits with the typical values.'},
 {q:'You change the smallest value in a dataset of 9 values from 10 to 1. What happens?',o:['Only the mean changes','Only the median changes','Both change'],a:0,w:'The value stays in the first position, so the middle value doesn\'t move. The sum drops, so the mean does.'},
 {q:'Six values: 2, 3, 5, 8, 9, 12. What is the median?',o:['5','6.5','8'],a:1,w:'With an even count, average the two middle values: (5 + 8) ÷ 2 = 6.5.'}],
derive:`<p><b>The mean is the value that minimizes squared distances.</b> Find the number \\(c\\) that makes the total squared distance to all data points as small as possible:</p>
<div class="math-box" data-say="f of c is the total squared distance from a candidate center c to every data point.">$$f(c) = \\sum_{i=1}^{n}(x_i - c)^2$$</div>
<p>Take the derivative with respect to \\(c\\) and set it to zero:</p>
<div class="math-box" data-say="The derivative of f is zero exactly when the deviations from c sum to zero, which happens only when c equals the mean.">$$f'(c) = -2\\sum_{i=1}^{n}(x_i - c) = 0 \\;\\Rightarrow\\; \\sum x_i = nc \\;\\Rightarrow\\; c = \\frac{1}{n}\\sum x_i = \\bar{x}$$</div>
<p>The second derivative is \\(f''(c) = 2n > 0\\), so this is a minimum. A by-product: deviations from the mean always sum to zero, \\(\\sum (x_i - \\bar{x}) = 0\\).</p>
<p><b>The median minimizes absolute distances.</b> Now minimize \\(g(c) = \\sum |x_i - c|\\). Moving \\(c\\) up by a tiny amount increases the distance to every point below \\(c\\) and decreases the distance to every point above it, so</p>
<div class="math-box" data-say="The slope of the total absolute distance equals the number of points below c minus the number above c, so it is zero at the median.">$$g'(c) = \\#\\{x_i < c\\} - \\#\\{x_i > c\\}$$</div>
<p>This is zero when as many points sit below \\(c\\) as above it, which is the definition of the median.</p>
<p><b>Why this explains robustness.</b> Squaring makes a far-away point's pull grow with its distance squared, so one extreme value moves the mean a lot. The absolute-value criterion only counts how many points are on each side, not how far, so the median doesn't move.</p>`,
defend:[
{q:`Why did you report the median rather than the mean for this variable?`,a:`The distribution was skewed (or had extreme values), and the mean minimizes squared error, so it's pulled toward the tail and no longer represents a typical case. The median minimizes absolute error and depends only on order, so it's robust. I can report both so readers see the skew.`},
{q:`If the mean is so sensitive, why do t-tests and regression use it?`,a:`For roughly symmetric data the mean is the most efficient estimator: it uses every value and has the smallest standard error. Its sampling distribution is also well understood (it's approximately normal by the central limit theorem), which is what makes t-tests and confidence intervals work. With heavy skew or outliers, robust or rank-based methods are the better choice.`},
{q:`Prove that deviations from the mean sum to zero.`,a:`\\(\\sum (x_i - \\bar{x}) = \\sum x_i - n\\bar{x} = n\\bar{x} - n\\bar{x} = 0\\). This is the same condition you get from setting the derivative of the squared-error criterion to zero.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 2: "Mean, median, percentile, and mode."',
next:['2.4 Variance and standard deviation','2-4-spread.html']
});
