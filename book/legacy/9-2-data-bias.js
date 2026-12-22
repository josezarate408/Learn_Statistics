Lesson({
id:'9.2', level:9, topic:'Statistics done wrong', title:'Data bias and the operating domain',
question:'Is my data a fair picture of the situations where I\'ll use the results?',
intro:`<p>Data bias is about which observations end up in your data, and how the people collecting and reading them think. A model can be fit perfectly and still fail because its data never covered the situations where it's used. In this lab you'll fit a line to students from a narrow range, then use it on a new group of students whose values have drifted outside that range.</p>`,
predict:{q:'a line is fit to students whose family support is between 3 and 4. It\'s then used for students with support between 1 and 2. Its predictions will be:',options:['About as accurate as for the original students','Much less accurate'],answer:1,
 go:'Keep the training range narrow and move the "new students" range away from it. Then widen the training range to cover the new students.',
 reveal:'The true relationship curves, and the narrow range only shows a nearly straight piece of it. Outside its operating domain, the line keeps going straight while the truth bends, so errors grow quickly. Data that cover the situations where you\'ll use the model fix the problem.'},
lab(el,A){
 const st=A.state; st.lo=st.lo??3; st.hi=st.hi??4; st.nlo=st.nlo??1; st.nhi=st.nhi??2; const r0=A.S.rng(29);
 const truth=x=>2+1.9*x-0.27*x*x;
 const pool=Array.from({length:800},()=>{const x=1+4*r0();return[x,truth(x)+A.S.rnorm(r0,0,0.45)]});
 const svg=A.svg(el,260,'Training students, new students, the fitted line and the true curve');
 const set=A.stats(el,[{id:'etr',label:'Average error, training students',color:'var(--b)'},{id:'enw',label:'Average error, new students',color:'var(--bad)'}]);
 const draw=w=>{const x=A.D.scale(1,5,30,w-14),y=v=>240-(v-2)*48;let h=A.D.axis(x,1,5,1,242,w,'Family support');
  const tr=pool.filter(p=>p[0]>=st.lo&&p[0]<=st.hi),nw=pool.filter(p=>p[0]>=st.nlo&&p[0]<=st.nhi);
  h+=`<rect x="${x(st.lo)}" y="8" width="${Math.max(1,x(st.hi)-x(st.lo))}" height="232" fill="var(--b)" opacity=".07"/>`;
  pool.forEach(p=>{const a=p[0]>=st.lo&&p[0]<=st.hi,b=p[0]>=st.nlo&&p[0]<=st.nhi;if(a||b)h+=`<circle cx="${x(p[0])}" cy="${y(p[1])}" r="2.6" fill="${a?'var(--b)':'var(--bad)'}" opacity="${a?.6:.35}"/>`});
  let c='';for(let i=0;i<=80;i++){const v=1+4*i/80;c+=(i?' L':'M')+x(v)+','+y(truth(v))}h+=`<path d="${c}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 4"/>`;
  if(tr.length>2){const f=A.S.lm(tr.map(p=>p[0]),tr.map(p=>p[1]));h+=`<line x1="${x(1)}" y1="${y(f.a+f.b)}" x2="${x(5)}" y2="${y(f.a+5*f.b)}" stroke="var(--b)" stroke-width="3"/>`;
   const err=d=>d.length?A.S.mean(d.map(p=>Math.abs(p[1]-f.a-f.b*p[0]))).toFixed(2):'–';set('etr',err(tr));set('enw',err(nw));}
  svg.innerHTML=h;};
 const re=A.resize(svg,draw);
 const upd=()=>{if(st.hi<st.lo+0.2)st.hi=st.lo+0.2;if(st.nhi<st.nlo+0.2)st.nhi=st.nlo+0.2;re();st.moves=(st.moves||0)+1;if(st.lo<=st.nlo&&st.hi>=st.nhi)st.cov=1;A.save();if(st.cov&&st.moves>=3)A.done();};
 A.slider(el,{id:'lo',label:'Training data from',min:1,max:4.8,step:0.1,value:st.lo,fmt:v=>v.toFixed(1),on:v=>{st.lo=v;upd()}});
 A.slider(el,{id:'hi',label:'Training data to',min:1.2,max:5,step:0.1,value:st.hi,fmt:v=>v.toFixed(1),on:v=>{st.hi=v;upd()}});
 A.slider(el,{id:'nlo',label:'New students from',min:1,max:4.8,step:0.1,value:st.nlo,fmt:v=>v.toFixed(1),on:v=>{st.nlo=v;upd()}});
 A.slider(el,{id:'nhi',label:'New students to',min:1.2,max:5,step:0.1,value:st.nhi,fmt:v=>v.toFixed(1),on:v=>{st.nhi=v;upd()}});
 upd();
},
mathTitle:'Bias as a systematic error',
math:`<p>Every estimate's error has two parts: random error, which averages out over repeated samples and shrinks as \\(n\\) grows, and <b>bias</b>, which doesn't:</p>
<div class="math-box" data-say="An estimate equals the truth plus bias plus random error. More data shrinks the random error, but not the bias.">$$\\text{estimate} = \\text{truth} + \\underbrace{\\text{bias}}_{\\text{doesn't shrink with } n} + \\underbrace{\\text{random error}}_{\\sim 1/\\sqrt{n}}$$</div>
<p>A common summary of total error is the <b>mean squared error</b>, which adds the squared bias to the variance:</p>
<div class="math-box" data-say="Mean squared error equals bias squared plus variance.">$$\\text{MSE} = \\text{bias}^2 + \\text{variance}$$</div>
<p>As \\(n\\) grows the variance term vanishes and the bias term is all that's left. Collecting more of the same kind of biased data makes you more confident, not more correct.</p>
<h3>Extrapolation</h3>
<p>A fitted model is only checked against the range of data it saw: its <b>operating domain</b>. A straight line \\(\\hat{y} = b_0 + b_1 x\\) fit on \\(x\\) between 3 and 4 says nothing reliable about \\(x = 1\\). If the true relationship curves, the gap between line and truth grows roughly with the square of the distance outside the data range.</p>
<h3>Regression to the mean</h3>
<p>When a score is measured twice with test–retest correlation \\(r\\) and equal means and SDs, the expected second score is pulled toward the mean:</p>
<div class="math-box" data-say="The expected second score equals the mean plus r times the first score's distance from the mean.">$$E[x_2 \\mid x_1] = \\bar{x} + r\\,(x_1 - \\bar{x})$$</div>
<p>Students selected for extreme first scores will, on average, look less extreme the second time, with no intervention at all.</p>`,
r:{code:String.raw`
set.seed(92)
# Operating domain: a curved truth, fit with a line on a narrow range
support <- runif(800, 1, 5)
intent  <- 2 + 1.9 * support - 0.27 * support^2 + rnorm(800, sd = 0.45)
d <- data.frame(support, intent)
fit <- lm(intent ~ support, data = subset(d, support >= 3 & support <= 4))
new <- subset(d, support <= 2)
round(c(error_in_domain  = mean(abs(resid(fit))),
        error_out_domain = mean(abs(new$intent - predict(fit, new)))), 2)

# Survivorship: 30 schools try a program with NO effect; only the 5 with the
# biggest score drops are featured as "success stories"
change <- rnorm(30, mean = 0, sd = 0.2)
round(c(all_schools = mean(change), featured_five = mean(sort(change)[1:5])), 3)

# Regression to the mean: pick the 10% highest scorers on a noisy test
true_score <- rnorm(1000, 50, 8)
test1 <- true_score + rnorm(1000, sd = 6); test2 <- true_score + rnorm(1000, sd = 6)
top <- test1 > quantile(test1, 0.9)
round(c(top_group_test1 = mean(test1[top]), top_group_test2 = mean(test2[top])), 1)
`, expected:""},
task:'In the survivorship example, how large a "drop" do the featured five show, even though the program does nothing? What would a fair report include?',
terms:[['Data bias','A systematic difference between the data you have and the situations you want to learn about.'],['Selection bias','Bias from how cases got into the data.'],['Survivorship bias','Looking only at the cases that "survived" a filter, such as successful schools.'],['Recall bias','Errors in what people remember and report, which differ systematically between groups.'],['Anchoring and confirmation bias','Analyst biases: sticking to a first number, or favoring evidence that fits what you already believe.'],['Operating domain','The range of conditions a model\'s data covered, and so where it can be trusted.'],['Data drift','A change over time in the population or conditions, so new data no longer resemble the training data.'],['Regression to the mean','Extreme scores tend to be less extreme on remeasurement, from chance alone.']],
r2:{title:'Survivorship, the operating domain and regression to the mean in the CRMHL data', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>Three data-bias traps, each on the real sample: a newsletter that features only the best-performing schools, a model used outside the range of students it was fit to, and control students who "improve" without any program.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")
d <- survey |> filter(!is.na(stigma_post))

# 1. Survivorship: feature only the three CRMHL schools with the biggest stigma drops
sch <- d |> group_by(school_id, condition) |>
  summarise(change = mean(stigma_post - stigma_pre), .groups = "drop")
crm <- sch |> filter(condition == "CRMHL") |> arrange(change)
round(c(featured_three = mean(crm$change[1:3]), all_crmhl = mean(crm$change),
        all_control = mean(sch$change[sch$condition == "control"])), 3)

# 2. Drift: a model built on control schools, then used after a district adopts the program
h <- survey |> filter(!is.na(help_intent))
fit_ctrl <- lm(help_intent ~ stigma_pre + mhl_pre + family_support, data = subset(h, condition == "control"))
new <- subset(h, condition == "CRMHL")
round(c(avg_error_control = mean(resid(fit_ctrl)),
        avg_error_after_change = mean(new$help_intent - predict(fit_ctrl, new))), 3)

# 3. Regression to the mean among control students (no program at all)
ctrl <- d |> filter(condition == "control") |>
  mutate(baseline_group = cut(stigma_pre, quantile(stigma_pre, c(0, .25, .75, 1)),
                              labels = c("lowest 25%", "middle 50%", "highest 25%"), include.lowest = TRUE))
ctrl |> group_by(baseline_group) |>
  summarise(n = n(), pre = round(mean(stigma_pre), 2), post = round(mean(stigma_post), 2),
            change = round(mean(stigma_post - stigma_pre), 2))

ggplot(ctrl, aes(stigma_pre, stigma_post - stigma_pre)) +
  geom_jitter(alpha = 0.3, width = 0.05) +
  geom_smooth(method = "lm", formula = y ~ x, colour = "#c27400") +
  geom_hline(yintercept = 0, linetype = "dashed") +
  labs(x = "Baseline stigma", y = "Change (post - pre)",
       title = "Control students: high scorers 'improve' and low scorers 'worsen' with no program") +
  theme_minimal()
`, expected2:"", plots:[],
task:'Repeat step 3 for CRMHL students. Why is comparing the two conditions\' changes, not each group\'s change alone, the fair way to judge the program?'},
practice(R,S){
 const t=R.int(0,2);
 if(t===0){const items=[['A school only analyzes surveys from students who attended the full program.','Selection (survivorship) bias'],['Parents of students who had a crisis remember more past warning signs than other parents.','Recall bias'],['An analyst keeps re-running models until one supports the result the principal expected.','Confirmation bias'],['A model built on last year\'s students is used after the district redraws school boundaries.','Data drift'],['A team estimates the new program\'s cost by adjusting from the first quote they heard.','Anchoring bias']];const [s,a]=R.pick(items);const ch=['Selection (survivorship) bias','Recall bias','Confirmation bias','Data drift','Anchoring bias'];return{q:`<p>Which bias is this?</p><p><i>${s}</i></p>`,choices:ch,a:ch.indexOf(a),sol:`<b>${a}.</b>`}}
 if(t===1){const mu=R.int(40,60),r=+(R.int(30,80)/100).toFixed(2),x=mu+R.pick([-1,1])*R.int(8,25),e=mu+r*(x-mu);return{q:`<p>A test has mean ${mu} at both time points and test–retest correlation r = ${r} (equal SDs). A student scores ${x} the first time. What is their expected second score? One decimal.</p>`,a:+e.toFixed(1),tol:0.06,hint:'one decimal',sol:`<b>${e.toFixed(1)}.</b> ${mu} + ${r} × (${x} − ${mu}). The expected score moves toward the mean.`}}
 const b=+(R.int(1,6)/10).toFixed(1),v=+(R.int(1,9)/100).toFixed(2),m=b*b+v;return{q:`<p>An estimator has bias ${b} and variance ${v}. What is its mean squared error? Two decimals.</p>`,a:+m.toFixed(2),tol:0.006,hint:'two decimals',sol:`<b>${m.toFixed(2)}.</b> MSE = bias² + variance = ${(b*b).toFixed(2)} + ${v}. A bigger sample would shrink only the variance.`};
},
chapterTitle:'Data bias, the operating domain and data drift',
chapter:`<p>Chapter 2.2 introduced sampling bias. This chapter widens the lens: bias can enter through which cases survive into the data, through what people remember, through the analyst's own mind, and through the gap between the data you trained on and the world where you use the results.</p>

<h3>Biases in the data</h3>
<ul>
<li><b>Selection bias.</b> The cases in your data differ systematically from those you care about: volunteers, consent-form returners, students who completed every session.</li>
<li><b>Survivorship bias.</b> A special case: you only see what passed a filter. Programs featured in newsletters, schools that renewed a contract, companies still in business. In the R lab, the three CRMHL schools with the biggest stigma drops averaged −0.59, while all CRMHL schools averaged −0.39 and control schools −0.06. A newsletter of success stories would overstate the program by half.</li>
<li><b>Recall bias.</b> People's memories are not neutral recordings. A parent whose child had a crisis may search their memory harder for warning signs than other parents, creating a link between "signs" and crises that partly reflects remembering, not reality.</li></ul>

<h3>Biases in the analyst</h3>
<ul>
<li><b>Anchoring.</b> Estimates drift toward the first number you heard. A team told "programs like this cut stigma by 30%" will read ambiguous results as closer to 30%.</li>
<li><b>Confirmation bias.</b> We look harder for problems in results we dislike than in results we like. Fixing "bugs" only when the answer disappoints is a quiet way to steer findings. The best protection is deciding the analysis before seeing the outcome (Chapter 9.3).</li></ul>

<h3>The operating domain</h3>
<p>A model is only tested on the kinds of cases its data contain. That range is its <b>operating domain</b>. In the simulation, a line fit to students with family support between 3 and 4 was accurate there and badly wrong for students with support of 1 or 2, because the true relationship bends outside the range the line saw. </p>
<p>The lesson scales up. A self-driving car trained on sunny highways meets snow; a screening tool validated in suburban schools is used in a district with different languages and needs. The broader and less controlled the domain, the more data it takes to cover it, and the returns diminish: early data bring big gains, then each further gain costs far more. Defining a narrow, explicit operating domain, "middle school students in districts like these," is often the difference between a model that works and one that almost works.</p>

<h3>Data drift</h3>
<p>Even a well-covered domain changes. Students, curricula, phones and policies change from year to year, so a model built on 2024 data may no longer match 2027 students. This is <b>data drift</b>. Monitor a model's performance on new data over time, and refit when it degrades. In the R lab, a model of help-seeking intention built on control schools is unbiased there, but once schools adopt the program it underpredicts students\' intentions by more than half a point on average: the world the model learned from has changed.</p>

<h3>Regression to the mean</h3>
<p>One more trap hides in before-and-after data. Any score mixes a stable part with day-to-day noise. Students chosen because they scored extremely high at baseline were partly unlucky on that day, so on average they score lower next time, even with no intervention. In the CRMHL control group, students in the highest-stigma quarter "improved" while the lowest quarter "worsened." Comparing against a randomized control group, which regresses by the same amount, is the fix.</p>
<div class="example"><b>Worked example</b>A counselor enrolls the 10% of students with the highest stress scores in a support group. Next term their average drops from 78 to 70. Is the group working? With a test–retest correlation of 0.6 and a school mean of 58, regression to the mean alone predicts \\(58 + 0.6 \\times (78 - 58) = 70\\). The entire "improvement" could be chance. Only a comparison group of similar high scorers who didn't join can tell.</div>
<div class="summary"><b>Key points</b><ul><li>Bias is systematic error; more data doesn't reduce it (MSE = bias² + variance).</li><li>Watch for selection, survivorship and recall bias in the data, and anchoring and confirmation bias in yourself.</li><li>Models are trustworthy only inside their operating domain; extrapolation and data drift break them.</li><li>Extreme scores regress toward the mean; judge change against a control group.</li></ul></div>`,
//@@story
story:{title:'Episode 30: The success stories', panels:[
 {bg:'meeting', board:'Newsletter: our 3 star schools!', chars:[{who:'santos', x:85, mood:'excited', pose:'point', say:'Our three best schools cut stigma by 0.59! Put it in the newsletter!'},{who:'rivera', x:240, mood:'worried', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'think', say:'All ten CRMHL schools averaged 0.39. Showing only the winners is survivorship bias.'},{who:'santos', x:240, mood:'surprised', flip:true}]},
 {bg:'class', board:'trained on control schools', chars:[{who:'linh', x:85, mood:'worried', pose:'clipboard', say:'And my prediction model breaks now that schools use the program.'},{who:'mateo', x:240, mood:'think', flip:true, say:'The world changed under it. Data drift!'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Bias is a systematic miss. More of the same data won\'t fix it.'}]}
]},
pictures:[
 {at:'Biases in the analyst</h3>', tip:'Decide your analysis before you see the outcome. It\'s the best protection against confirmation bias.'},
 {at:'Regression to the mean</h3>', panel:{bg:'class', board:'top stress scorers: 78 → 70', chars:[{who:'amara', x:85, mood:'excited', say:'The support group worked! Their stress dropped!'},{who:'linh', x:240, mood:'think', flip:true, pose:'chin', say:'Extreme scores drift back toward average on their own…'}]}, caption:'Students picked for extreme scores tend to look less extreme next time, with or without help.'}
],
challenges:[
 {title:'Survivorship in the newsletter', who:'rivera', mood:'think', ask:'Compute the "featured three" average and the fair average.',
  task:'<p>Get each CRMHL school\'s mean change, sort them, and average the three biggest drops.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
d <- survey[!is.na(survey$stigma_post) & survey$condition == "CRMHL", ]
change <- tapply(d$stigma_post - d$stigma_pre, d$school_id, mean)
featured <- mean(sort(change)[1:___])
round(c(featured_three = featured, all_crmhl = mean(change)), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
d <- survey[!is.na(survey$stigma_post) & survey$condition == "CRMHL", ]
change <- tapply(d$stigma_post - d$stigma_pre, d$school_id, mean)
featured <- mean(sort(change)[1:3])
round(c(featured_three = featured, all_crmhl = mean(change)), 3)
`, check:String.raw`
if (!exists("featured") || abs(featured - (-0.5875)) > 0.002) "Average the three most negative changes: [1:3]." else TRUE
`, hint:'Three schools: <code>1:3</code>.', win:'−0.59 vs. −0.39. The newsletter would overstate the program by half.'},
 {title:'Drift: a model meets a changed world', who:'linh', mood:'worried', ask:'Fit on control schools, then predict CRMHL students.',
  task:'<p>The average error on the new students shows whether the model is biased for them.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
h <- survey[!is.na(survey$help_intent), ]
fit <- lm(help_intent ~ stigma_pre + mhl_pre + family_support, data = h[h$condition == "control", ])
new <- h[h$condition == ___, ]
avg_error <- mean(new$help_intent - predict(fit, new))
round(avg_error, 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
h <- survey[!is.na(survey$help_intent), ]
fit <- lm(help_intent ~ stigma_pre + mhl_pre + family_support, data = h[h$condition == "control", ])
new <- h[h$condition == "CRMHL", ]
avg_error <- mean(new$help_intent - predict(fit, new))
round(avg_error, 3)
`, check:String.raw`
if (!exists("avg_error") || is.na(avg_error) || avg_error < 0.4) "Predict the \"CRMHL\" students." else TRUE
`, hint:'The new group is <code>"CRMHL"</code>.', win:'The model underpredicts by more than half a point: it learned a world without the program.'},
 {title:'Regression to the mean, with no program', who:'mateo', mood:'surprised', ask:'Do the highest-stigma CONTROL students "improve" anyway?',
  task:'<p>Among control students, compare the change for the top quarter of baseline stigma with everyone else.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
ctrl <- survey[survey$condition == "control" & !is.na(survey$stigma_post), ]
top <- ctrl$stigma_pre >= quantile(ctrl$stigma_pre, ___)
change <- ctrl$stigma_post - ctrl$stigma_pre
round(c(top_quarter = mean(change[top]), everyone_else = mean(change[!top])), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
ctrl <- survey[survey$condition == "control" & !is.na(survey$stigma_post), ]
top <- ctrl$stigma_pre >= quantile(ctrl$stigma_pre, 0.75)
change <- ctrl$stigma_post - ctrl$stigma_pre
round(c(top_quarter = mean(change[top]), everyone_else = mean(change[!top])), 3)
`, check:String.raw`
if (!exists("top") || mean(top) < 0.3 || mean(top) > 0.45) "The top quarter starts at the 0.75 quantile." else TRUE
`, hint:'The top 25% starts at the 75th percentile: 0.75.', win:'The top scorers drop with no program at all. Always compare with a control group.'}
],
//@@end
//@@comic
comic:[{"cap": "The vendor's newsletter features three CRMHL schools.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "excited", "pose": "phone", "say": "Stigma dropped 0.59 points at these schools!", "x": 85}, {"who": "linh", "mood": "think", "say": "All CRMHL schools averaged −0.39. Control −0.06. They picked the winners.", "x": 240, "flip": true}]}, {"cap": "Bias doesn't shrink with n.", "w": 2, "board": "<div class=\"math-box\">$$\\text{estimate} = \\text{truth} + \\text{bias} + \\text{random error}\\ (\\sim 1/\\sqrt{n})$$</div>\n<div class=\"math-box\">$$\\text{MSE} = \\text{bias}^2 + \\text{variance}$$</div>\nAs n grows, variance vanishes. Bias is all that's left. More biased data makes you more confident, not more correct.", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Biases in the data.", "w": 2, "board": "<ul><li><b>Selection</b>: volunteers, consent-form returners</li><li><b>Survivorship</b>: only what passed a filter (success stories, renewed contracts)</li><li><b>Recall</b>: a parent after a crisis searches memory harder for warning signs</li></ul>", "bg": "#ffffff"}, {"cap": "Biases in the analyst.", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "Anchoring: told \"programs cut stigma 30%,\" we read results as closer to 30%.", "x": 85}, {"who": "mateo", "mood": "worried", "say": "Confirmation bias: fixing \"bugs\" only when the answer disappoints. Decide the analysis first!", "x": 240, "flip": true}]}, {"cap": "The operating domain.", "bg": "class", "boardText": "family support 3–4 only", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "A line fit on support between 3 and 4 is accurate there, and badly wrong at 1 or 2, because the true curve bends.", "x": 160}]}, {"cap": "Extrapolation.", "w": 2, "board": "<p>A line ŷ = b₀ + b₁x is checked only on the x range it saw. If the truth curves, the gap grows roughly with the SQUARE of the distance outside that range.</p>", "bg": "#ffffff"}, {"bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "A screener validated in suburban schools, used in a district with different languages and needs. Name a narrow domain: \"middle schoolers in districts like these.\"", "x": 160}]}, {"cap": "Data drift.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "A 2024 model may not fit 2027 students.", "x": 85}, {"who": "linh", "mood": "worried", "say": "A control-school model underpredicts intentions by over half a point once schools adopt the program. Monitor and refit!", "x": 240, "flip": true}]}, {"pic": 1, "w": 2}, {"cap": "Regression to the mean.", "w": 2, "board": "<div class=\"math-box\">$$E[x_2 \\mid x_1] = \\bar{x} + r\\,(x_1 - \\bar{x})$$</div>\nExtreme scorers were partly lucky or unlucky that day, so next time they look less extreme, with no intervention.", "bg": "#ffffff"}, {"cap": "The support group.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "The top 10% stress scorers drop from 78 to 70. Is the group working?", "x": 160}]}, {"bg": "class", "w": 2, "sfx": "70!", "chars": [{"who": "amara", "mood": "surprised", "say": "Mean 58, r = 0.6: 58 + 0.6 × (78 − 58) = 70. Chance alone predicts it!", "x": 85}, {"who": "linh", "mood": "smile", "say": "Only a comparison group of similar high scorers can tell.", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Bias is systematic. Find where your data came from and where your model will be used!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'A newsletter features the five schools with the best results. Averaging them overstates the program because of:',o:['Recall bias','Survivorship bias','Regression to the mean only'],a:1,w:'Only the cases that passed a "success" filter are shown.'},
 {q:'Doubling a biased sample:',o:['Halves the bias','Leaves the bias and shrinks the random error','Removes all error'],a:1,w:'MSE = bias² + variance; only the variance shrinks.'},
 {q:'A model fit to 6th–8th graders is used for 11th graders. The main concern is:',o:['The operating domain','Type I error','Recall bias'],a:0,w:'Its data never covered students like these.'}],
defend:[
{q:'Students who scored highest on stress improved the most after the program. Isn\'t that strong evidence it works?',a:'Not by itself. Students selected for extreme scores regress toward the mean on retest even without any intervention. I\'d compare their change with similar high scorers in the control group; the program effect is the difference between those changes.'},
{q:'Can your model be used in a high school district?',a:'Its operating domain is middle school students in districts like those sampled. High schoolers differ in development, services and outcomes, and the relationships may bend or change outside the range the model saw. I\'d validate it on high school data before using it there.'}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 9: "Data bias" (selection, recall, anchor, confirmation and survivorship bias), "The operating domain," "Data coverage and the S-curve" and "Data drift."',
next:['9.3 P-hacking','9-3-p-hacking.html']
});
