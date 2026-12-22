Lesson({
id:'7.1', level:7, topic:'Correlation and linear regression', title:'Correlation',
question:'Do these two things move together, and why?',
intro:`<p>Across a district, students who had more counseling sessions report <i>higher</i> wellbeing. A tempting conclusion: more counseling, more wellbeing. But students come from three schools with very different resources.</p>`,
predict:{q:'the overall correlation is positive. Could the relationship be negative inside every single school?', options:['Yes, that\'s possible','No, the direction must match'], answer:0,
 go:'First drag the correlation slider to see what r looks like. Then tap "Color by school."',
 reveal:'Within each school, students who need more support get more sessions and report lower wellbeing, so r is negative. Better-resourced schools offer more sessions and also have higher wellbeing overall, which creates a positive correlation across schools. This reversal is called Simpson\'s paradox.'},
lab(el,A){
 const st=A.state; st.r=st.r??0.5; st.col=!!st.col;
 const r1=A.S.rng(4), z1=A.S.rnorms(r1,60), z2=A.S.rnorms(r1,60);
 const svg1=A.svg(el,200,'Scatterplot with adjustable correlation');
 const draw1=w=>{const x=A.D.scale(-3,3,24,w-16),y=A.D.scale(-3,3,180,10);let h='';
  const ys=z1.map((a,i)=>st.r*a+Math.sqrt(1-st.r*st.r)*z2[i]);z1.forEach((a,i)=>{h+=`<circle cx="${x(a)}" cy="${y(Math.max(-3,Math.min(3,ys[i])))}" r="4.5" fill="var(--b)" opacity=".7"/>`});
  h+=`<text x="24" y="14" font-size="13" fill="var(--mute)">sample r = ${A.S.cor(z1,ys).toFixed(2)}</text>`;svg1.innerHTML=h;};
 const re1=A.resize(svg1,draw1);
 A.slider(el,{id:'r',label:'Target correlation',min:-0.95,max:0.95,step:0.05,value:st.r,fmt:v=>v.toFixed(2),on:v=>{st.r=v;A.save();re1()}});
 el.insertAdjacentHTML('beforeend','<h3 style="margin-top:1rem">Counseling sessions and wellbeing, three schools</h3>');
 const r2=A.S.rng(12),pts=[];[[2,40],[6,55],[10,70]].forEach(([cx,cy],k)=>{for(let i=0;i<20;i++){const xx=cx+A.S.rnorm(r2,0,1.6);pts.push([xx,cy-2.2*(xx-cx)+A.S.rnorm(r2,0,3),k])}});
 const svg2=A.svg(el,230,'Scatterplot of sessions and wellbeing');
 const set=A.stats(el,[{id:'all',label:'r, all students'},{id:'w',label:'r within each school',color:'var(--c)'}]);
 const cols=['var(--a)','var(--b)','var(--c)'];
 const draw2=w=>{const x=A.D.scale(-2,15,24,w-16),y=A.D.scale(20,90,190,10);let h=A.D.axis(x,0,14,2,190,w,'counseling sessions');
  pts.forEach(([a,b,k])=>{h+=`<circle cx="${x(a)}" cy="${y(b)}" r="5" fill="${st.col?cols[k]:'var(--mute)'}"/>`});
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),f=A.S.lm(xs,ys);h+=`<line x1="${x(-1)}" y1="${y(f.a-f.b)}" x2="${x(14)}" y2="${y(f.a+14*f.b)}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 4"/>`;
  if(st.col)[0,1,2].forEach(k=>{const g=pts.filter(p=>p[2]===k),gx=g.map(p=>p[0]),gy=g.map(p=>p[1]),ff=A.S.lm(gx,gy),lo=Math.min(...gx),hi=Math.max(...gx);h+=`<line x1="${x(lo)}" y1="${y(ff.a+ff.b*lo)}" x2="${x(hi)}" y2="${y(ff.a+ff.b*hi)}" stroke="${cols[k]}" stroke-width="3"/>`});
  h+=`<text x="${w-16}" y="16" text-anchor="end" font-size="12" fill="var(--mute)">wellbeing ↑</text>`;svg2.innerHTML=h;
  set('all',A.S.cor(xs,ys).toFixed(2));set('w',[0,1,2].map(k=>{const g=pts.filter(p=>p[2]===k);return A.S.cor(g.map(p=>p[0]),g.map(p=>p[1])).toFixed(2)}).join(', '));};
 const re2=A.resize(svg2,draw2);
 const b=A.div(el,'btns');const bt=A.button(b,st.col?'Hide schools':'Color by school',()=>{st.col=!st.col;A.save();bt.textContent=st.col?'Hide schools':'Color by school';re2();if(st.col)A.done()},'primary');
 el.insertAdjacentHTML('beforeend','<p class="small mute">Illustrative data constructed to show the paradox.</p>');
},
mathTitle:'Covariance, correlation and its traps',
math:`<p><b>Covariance</b> measures whether two variables move together:</p>
<div class="math-box" data-say="Covariance averages the products of each person's deviations from the mean of x and the mean of y.">$$\\text{cov}(x, y) = \\frac{1}{n-1}\\sum_{i=1}^{n}(x_i - \\bar{x})(y_i - \\bar{y})$$</div>
<p>Each term is positive when a student is above (or below) average on both variables. But covariance depends on units. <b>Pearson's correlation</b> rescales it to run from −1 to 1:</p>
<div class="math-box" data-say="Pearson's r is the covariance divided by the product of the two standard deviations, so it runs from −1 to 1.">$$r = \\frac{\\text{cov}(x, y)}{s_x\\, s_y}$$</div>
<p>\\(r^2\\) is the share of variance in one variable that's linearly associated with the other. An \\(r\\) of 0.3 means \\(r^2 = 0.09\\), or 9%.</p>
<p>To test \\(H_0: \\rho = 0\\):</p>
<div class="math-box" data-say="To test whether r differs from zero, convert it to a t statistic with n − 2 degrees of freedom.">$$t = \\frac{r\\sqrt{n-2}}{\\sqrt{1-r^2}}, \\qquad df = n-2$$</div>
<h3>Traps</h3>
<ul class="steps"><li><b>Correlation is not causation.</b> A third variable (here, school resources) can drive both.</li>
<li><b>Simpson's paradox.</b> Pooling groups can reverse a relationship. Always ask what groups are hiding in your data.</li>
<li><b>Only linear.</b> A perfect U-shaped relationship can have \\(r = 0\\). Always plot first.</li>
<li><b>Outliers.</b> One extreme point can create or destroy a correlation. Spearman's rank correlation is more robust.</li></ul>`,
r:{code:String.raw`
set.seed(12)
school   <- rep(c("A", "B", "C"), each = 20)
center_x <- c(A = 2, B = 6, C = 10)[school]
center_y <- c(A = 40, B = 55, C = 70)[school]
sessions  <- center_x + rnorm(60, 0, 1.6)
wellbeing <- center_y - 2.2 * (sessions - center_x) + rnorm(60, 0, 3)

cor(sessions, wellbeing)                     # all students: positive
sapply(split(data.frame(sessions, wellbeing), school),
       function(d) round(cor(d$sessions, d$wellbeing), 2))  # each school: negative

cor.test(sessions, wellbeing)$p.value
cor(sessions, wellbeing, method = "spearman")
`, expected:""},
task:'Fit <code>lm(wellbeing ~ sessions + school)</code>. Is the coefficient for sessions positive or negative once school is in the model? This previews Chapter 7.2.',
symbols:[
[/a_i|b_i/,'a_i,\\ b_i','each person\'s deviation from the mean of x and of y'],
[/z_\{x/,'z_{x,i},\\ z_{y,i}','person i\'s z-score on x and on y'],
],
terms:[['Covariance','Whether two variables move together, in their original units.'],['Correlation (r)','Covariance rescaled to run from −1 to 1.'],['Spearman\'s rho','Correlation computed on ranks; it measures monotonic association.'],['Confounder','A third variable that influences both variables.'],['Simpson\'s paradox','When a relationship reverses after splitting data into groups.'],['Ecological fallacy','Assuming a group-level relationship holds for individuals.']],
r2:{title:'Correlations in the CRMHL survey: literacy, stigma and help-seeking', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>Is mental health literacy related to help-seeking intention? You'll build a correlation matrix, test one correlation with a confidence interval (and check it by hand with Fisher's z), compare Pearson and Spearman, and see two traps in action: restriction of range and the difference between student-level and school-level correlations.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")

# 1. A correlation matrix (pairwise complete cases)
vars <- c("family_support", "stigma_pre", "mhl_pre", "mhl_post", "help_intent")
round(cor(survey[vars], use = "pairwise.complete.obs"), 2)

# 2. Test one correlation
ct <- cor.test(survey$mhl_post, survey$help_intent)
ct
round(c(r = unname(ct$estimate), r_squared = unname(ct$estimate)^2), 3)

# The CI by hand, with Fisher's z transformation
r <- unname(ct$estimate); n <- sum(complete.cases(survey$mhl_post, survey$help_intent))
z <- atanh(r); se <- 1 / sqrt(n - 3)
round(tanh(z + c(-1, 1) * qnorm(.975) * se), 3)

# 3. Pearson vs Spearman (ranks)
round(c(pearson  = cor(survey$mhl_post, survey$help_intent, use = "complete.obs"),
        spearman = cor(survey$mhl_post, survey$help_intent, use = "complete.obs",
                       method = "spearman")), 3)

# 4. Always plot it
ggplot(filter(survey, !is.na(help_intent)), aes(x = mhl_post, y = help_intent)) +
  geom_jitter(width = 0.25, height = 0.25, alpha = 0.3) +
  geom_smooth(method = "lm", formula = y ~ x, colour = "#2f6fe0") +
  labs(x = "Mental health literacy (post)", y = "Help-seeking intention (1-7)",
       title = sprintf("r = %.2f", r)) +
  theme_minimal()

# 5. Restriction of range: only students with high literacy
high <- survey |> filter(mhl_post >= 12)
round(c(full_range = r,
        restricted = cor(high$mhl_post, high$help_intent, use = "complete.obs")), 3)

# 6. Student-level vs school-level correlation of family support and stigma
schools <- survey |> group_by(school_id) |>
  summarise(family_support = mean(family_support), stigma_pre = mean(stigma_pre))
round(c(students = cor(survey$family_support, survey$stigma_pre),
        schools  = cor(schools$family_support, schools$stigma_pre)), 3)
`, expected2:"", plots:[],
task:'Compute the correlation between <code>stigma_post</code> and <code>help_intent</code> separately for each condition (use <code>group_by(condition) |&gt; summarise(r = cor(stigma_post, help_intent, use = "complete.obs"))</code>). Is the relationship similar in both groups?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const sx=+(R.int(5,30)/10).toFixed(1),sy=+(R.int(5,30)/10).toFixed(1),r=+(R.int(-80,80)/100).toFixed(2),cv=+(r*sx*sy).toFixed(3);return{q:`<p>The covariance of X and Y is ${cv}. The SD of X is ${sx} and the SD of Y is ${sy}. What is the correlation r? Give two decimals.</p>`,a:+(cv/(sx*sy)).toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${(cv/(sx*sy)).toFixed(2)}.</b> \\(r = \\dfrac{\\text{cov}(X,Y)}{s_X s_Y} = \\dfrac{${cv}}{${sx} \\times ${sy}} = ${(cv/(sx*sy)).toFixed(2)}\\). Dividing by the SDs removes the units, which is why r always lies between −1 and 1.`}}
 if(t===1){const r=+(R.pick([-1,1])*R.int(10,90)/100).toFixed(2);return{q:`<p>r = ${r}. What proportion of the variance in Y is shared with X (r²)? Give three decimals.</p>`,a:+(r*r).toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${(r*r).toFixed(3)}.</b> r² = (${r})² = ${(r*r).toFixed(3)}, so ${(100*r*r).toFixed(1)}% of the variance is shared. The sign doesn't matter for r²: r = ${r} and r = ${-r} share the same amount.`}}
 if(t===2){const r=+(R.int(10,60)/100).toFixed(2),n=R.pick([20,30,50,80,100,200]),tv=r*Math.sqrt(n-2)/Math.sqrt(1-r*r);return{q:`<p>In a sample of n = ${n}, r = ${r}. What is the t statistic for testing H₀: ρ = 0? Give two decimals.</p>`,a:+tv.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${tv.toFixed(2)}.</b> \\(t = \\dfrac{r\\sqrt{n-2}}{\\sqrt{1-r^2}} = \\dfrac{${r}\\sqrt{${n-2}}}{\\sqrt{1-${+(r*r).toFixed(4)}}} = ${tv.toFixed(2)}\\), with df = ${n-2}. Two-sided p = ${(2*(1-S.pt(tv,n-2))).toFixed(4)}.`}}
 const r=+(R.int(10,80)/100).toFixed(2),z=Math.atanh(r);return{q:`<p>Fisher's z transformation: what is \\(z = \\tanh^{-1}(r) = \\tfrac{1}{2}\\ln\\dfrac{1+r}{1-r}\\) for r = ${r}? Give three decimals.</p>`,a:+z.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${z.toFixed(3)}.</b> \\(\\tfrac{1}{2}\\ln(${+(1+r).toFixed(2)}/${+(1-r).toFixed(2)}) = \\tfrac{1}{2}\\ln(${((1+r)/(1-r)).toFixed(4)}) = ${z.toFixed(3)}\\). In R: <code>atanh(${r})</code>. On the z scale the SE is \\(1/\\sqrt{n-3}\\), which makes confidence intervals for r easy.`};
},
chapterTitle:'Correlation: measuring how two variables move together',
chapter:`<p>Do students with more mental health knowledge also say they're more willing to seek help? Questions about whether two variables are related, and how strongly, are among the most common in social science. The <b>correlation coefficient</b> answers them with a single number between −1 and 1. It's simple to compute and easy to misread, so this chapter covers both what it measures and the traps that catch even experienced researchers.</p>

<h3>Seeing a relationship</h3>
<p>Always start with a <b>scatterplot</b>: one variable on each axis, one point per student. Look for the <b>direction</b> (do points rise or fall from left to right?), the <b>form</b> (a straight line, a curve, clusters?), the <b>strength</b> (how tightly do points follow the pattern?) and <b>unusual points</b>. A correlation summarizes only the first and third of these, and only for straight-line patterns. Anscombe's quartet (Chapter 2.5) showed four very different scatterplots with the same correlation of .82.</p>

<h3>Covariance: the raw ingredient</h3>
<p>For each student, take the deviation of X from its mean and the deviation of Y from its mean, and multiply them. If a student is above average on both, or below average on both, the product is positive. If they're above on one and below on the other, it's negative. Averaging these products gives the <b>covariance</b>:</p>
<p>\\(\\text{cov}(X, Y) = \\dfrac{1}{n-1}\\sum (x_i - \\bar{x})(y_i - \\bar{y})\\)</p>
<p>A positive covariance means the variables tend to move together; a negative one means they move in opposite directions. But its size depends on the units: measure literacy on a 0-to-100 scale instead of 0-to-20 and the covariance becomes five times larger, though nothing about the relationship has changed.</p>

<h3>Pearson's correlation</h3>
<p>Dividing the covariance by both SDs removes the units:</p>
<p>\\(r = \\dfrac{\\text{cov}(X, Y)}{s_X\\, s_Y} = \\dfrac{1}{n-1}\\sum z_{x_i} z_{y_i}\\)</p>
<p>The second form shows that r is the average product of z-scores (Chapter 4.4). <b>Pearson's r</b> always lies between −1 and 1. A value of 1 means all points lie exactly on a rising straight line, −1 means a falling straight line, and 0 means no <i>linear</i> relationship. The square, r², is the proportion of variance in one variable that is shared with the other: with r = .43, the two variables share about 19% of their variance.</p>
<div class="example"><b>Worked example</b>In the case study, post-program literacy and help-seeking intention correlate at r = .43, 95% CI [.36, .50], t(533) = 11.07, p &lt; .001, using the 535 students with both scores. Students who know more about mental health say they're more willing to seek help. The relationship is moderate: r² ≈ .19, so literacy accounts for about a fifth of the variation in intentions, and many other factors matter.</div>
<p>Cohen's rough benchmarks call r = .10 small, .30 medium and .50 large. In practice, correlations of .10 to .30 are typical in psychology and education, and Funder and Ozer (2019) argue that even r = .10 can matter when its effects accumulate across many people or over time.</p>

<h3>Testing and estimating a correlation</h3>
<p>To test H₀: ρ = 0 (ρ, the Greek rho, is the population correlation), convert r to a t statistic with n − 2 df:</p>
<p>\\(t = \\dfrac{r\\sqrt{n - 2}}{\\sqrt{1 - r^2}}\\)</p>
<p>A confidence interval is more informative, but the sampling distribution of r is skewed when ρ is far from 0, because r can't exceed 1. <b>Fisher's z transformation</b>, \\(z = \\tanh^{-1}(r)\\), makes it approximately normal with standard error \\(1/\\sqrt{n - 3}\\). Build the interval on the z scale and transform the ends back with tanh. That's exactly what <code>cor.test()</code> does, and the R lab reproduces it by hand.</p>

<h3>Spearman's rank correlation</h3>
<p><b>Spearman's ρ</b> (written \\(r_s\\)) is Pearson's r computed on the ranks of the data instead of the values. It measures whether the relationship is <b>monotonic</b>, consistently rising or falling, even if not a straight line, and it's much less sensitive to outliers. It suits ordinal data such as Likert items and skewed variables. If Pearson and Spearman correlations differ a lot, look at the scatterplot: outliers or a curved pattern are likely.</p>

<h3>Traps</h3>
<ul class="steps">
<li><b>Correlation is not causation.</b> Literacy and help-seeking may both be caused by a third variable, such as a supportive family or a mental health class. Or the direction may be reversed: students who've sought help learn more about mental health. Only design, especially randomization, can separate these (Chapter 12.4).</li>
<li><b>r measures only linear relationships.</b> A perfect U-shaped relationship can have r = 0. Plot first.</li>
<li><b>Outliers can create or destroy a correlation.</b> One extreme point can turn r = .05 into r = .60. Check influence by recomputing without it, and compare with Spearman.</li>
<li><b>Restriction of range weakens correlations.</b> If you study only students with high literacy, there's less variation in literacy, and its correlation with anything shrinks. In the R lab, restricting to students scoring 12 or more cuts the correlation substantially. This is why admissions tests correlate weakly with performance among admitted students.</li>
<li><b>Aggregation changes correlations.</b> A correlation computed across school averages (an <b>ecological correlation</b>) can differ in size and even sign from the correlation across students. Inferring individual relationships from group data is the <b>ecological fallacy</b>.</li>
<li><b>Unreliable measures attenuate correlations.</b> Measurement error in either variable pulls r toward 0. Spearman's correction estimates the correlation between true scores by dividing r by the square root of the product of the two reliabilities (Chapter 12.3).</li>
</ul>
<div class="warn"><b>Common mistake</b>Saying "the correlation is not significant, so the variables are unrelated." With n = 30, a correlation needs to be about .36 to reach p &lt; .05, so modest real correlations are routinely missed. Report r with its confidence interval: [−.05, .62] says "we don't know much", which is honest.</div>

<div class="research"><b>In research</b>Correlation tables are a standard part of the results section: means, SDs and correlations among all study variables, often with reliabilities on the diagonal. In the CRMHL framework, correlations among literacy, stigma and help-seeking support the theory linking them, but because they're observational, the causal claims rest on the randomized comparison. Checking whether correlations differ across language groups is a simple first look at whether the theory holds equally for all students.</div>

<div class="summary"><b>Summary</b><ul>
<li>Plot first: direction, form, strength and unusual points.</li>
<li>Covariance averages products of deviations; it depends on units.</li>
<li>Pearson's r = cov/(s_X s_Y), the average product of z-scores, ranges from −1 to 1.</li>
<li>r² is the proportion of shared variance.</li>
<li>Test r with t on n − 2 df; build CIs with Fisher's z.</li>
<li>Spearman's correlation uses ranks: robust and suited to monotonic or ordinal data.</li>
<li>Beware causation claims, nonlinearity, outliers, restricted range, aggregation and unreliability.</li></ul></div>`,
//@@story
story:{title:'Episode 24: Do they move together?', panels:[
 {bg:'class', board:'family support vs. intention', chars:[{who:'amara', x:85, mood:'think', say:'Do kids with more family support plan to seek help more?'},{who:'linh', x:240, mood:'excited', flip:true, pose:'clipboard'}]},
 {bg:'class', board:'r = 0.12', chars:[{who:'linh', x:85, mood:'happy', pose:'point', say:'A little. The correlation is 0.12: weak, but real.'},{who:'mateo', x:240, mood:'surprised', flip:true, say:'So support CAUSES help-seeking?'}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'think', say:'Correlation alone can\'t tell us that. Something else might drive both.'},{who:'mateo', x:240, mood:'think', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Always plot first. One number can hide curves, clusters and outliers.'}]}
]},
pictures:[
 {at:'Pearson', svg:'<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three small scatter plots showing r near minus 0.8, near 0, and near plus 0.8."><rect width="320" height="120" fill="#f3f7ff"/>'+[[-0.8,15],[0,115],[0.8,215]].map(function(c){var s='<rect x="'+c[1]+'" y="10" width="90" height="80" fill="#fff" stroke="#ccc"/>';for(var i=0;i<22;i++){var x=(i*37%90)/90,n=((i*53)%17)/17-0.5,y=0.5+c[0]*(x-0.5)+n*(1-Math.abs(c[0]))*0.9;s+='<circle cx="'+(c[1]+6+x*78)+'" cy="'+(86-Math.max(0.05,Math.min(0.95,y))*72)+'" r="3" fill="#1d7a4c"/>'}return s+'<text x="'+(c[1]+45)+'" y="108" text-anchor="middle" font-size="12" font-weight="700">r ≈ '+c[0]+'</text>'}).join('')+'</svg>', caption:'Negative, none, positive. The closer the dots hug a line, the closer r is to ±1.'},
 {at:'Traps</h3>', tip:'Correlation measures straight-line togetherness. A perfect U-shape can have r = 0.'}
],
challenges:[
 {title:'Compute r', who:'linh', mood:'excited', ask:'What\'s the correlation between family support and help-seeking intention?',
  task:'<p><code>cor(x, y)</code>. Some intentions are missing, so add <code>use = "complete.obs"</code>.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
r <- cor(survey$family_support, survey$___, use = "complete.obs")
round(r, 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
r <- cor(survey$family_support, survey$help_intent, use = "complete.obs")
round(r, 3)
`, check:String.raw`
if (!exists("r") || abs(r - 0.1173) > 0.001) "Correlate family_support with help_intent." else TRUE
`, hint:'The intention column is <code>help_intent</code>.', win:'r = 0.12: positive but weak.'},
 {title:'Is it more than noise?', who:'mateo', mood:'think', ask:'Could r = 0.12 be chance?',
  task:'<p><code>cor.test()</code> gives a p-value and a 95% CI for r.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
ct <- ___(survey$family_support, survey$help_intent)
round(c(r = unname(ct$estimate), p = ct$p.value), 4)
round(ct$conf.int, 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
ct <- cor.test(survey$family_support, survey$help_intent)
round(c(r = unname(ct$estimate), p = ct$p.value), 4)
round(ct$conf.int, 3)
`, check:String.raw`
if (!exists("ct") || !inherits(ct, "htest")) "Use cor.test()." else TRUE
`, hint:'Same name as cor, plus <code>.test</code>.', win:'p ≈ 0.007, CI about 0.03 to 0.20: real, and small.'},
 {title:'Plot it', who:'amara', mood:'smile', ask:'Show me the cloud of dots!',
  task:'<p>Scatter plot with a little jitter (the scales have only a few values), plus the fitted line.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
plot(jitter(survey$family_support), jitter(survey$___), pch = 16, col = "#1d7a4c55",
     xlab = "Family support", ylab = "Help-seeking intention")
fit <- lm(help_intent ~ family_support, data = survey)
abline(fit, col = "red", lwd = 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
plot(jitter(survey$family_support), jitter(survey$help_intent), pch = 16, col = "#1d7a4c55",
     xlab = "Family support", ylab = "Help-seeking intention")
fit <- lm(help_intent ~ family_support, data = survey)
abline(fit, col = "red", lwd = 3)
`, check:String.raw`
if (!exists("fit") || !inherits(fit, "lm")) "Run all the lines, including the lm() fit." else TRUE
`, hint:'The y-axis is <code>help_intent</code>.', win:'A gentle upward tilt in a big cloud: that is what r = 0.12 looks like.'}
],
//@@end
//@@comic
comic:[{"cap": "Amara has a hunch.", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "Do students who know more about mental health say they'd seek help more?", "x": 85}, {"who": "linh", "mood": "smile", "say": "Two numeric variables? Start with a scatterplot!", "x": 240, "flip": true}]}, {"cap": "Read a scatterplot.", "w": 2, "board": "<b>Direction</b> (rising or falling?), <b>form</b> (line, curve, clusters?), <b>strength</b> (how tight?), and <b>unusual points</b>. A correlation summarizes only direction and strength, and only for straight lines.", "bg": "#ffffff"}, {"cap": "Covariance: do they move together?", "w": 2, "board": "<div class=\"math-box\">$$\\text{cov}(x, y) = \\frac{1}{n-1}\\sum_{i=1}^{n}(x_i - \\bar{x})(y_i - \\bar{y})$$</div>\nAbove average on both (or below on both): positive product. Mixed: negative.", "bg": "#ffffff"}, {"bg": "class", "w": 2, "chars": [{"who": "mateo", "mood": "surprised", "say": "But rescale literacy from 0–20 to 0–100 and the covariance gets five times bigger?", "x": 85}, {"who": "linh", "pose": "point", "say": "Covariance depends on units. Divide by both SDs.", "x": 240, "flip": true}]}, {"cap": "Pearson's r.", "w": 2, "board": "<div class=\"math-box\">$$r = \\frac{\\text{cov}(x, y)}{s_x\\, s_y} = \\frac{1}{n-1}\\sum z_{x,i}\\, z_{y,i}$$</div>\nThe average product of z-scores. By the Cauchy–Schwarz inequality, |r| ≤ 1; ±1 only when all points sit on a line.", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Our data.", "bg": "class", "boardText": "r = .43, n = 535", "w": 2, "chars": [{"who": "linh", "mood": "excited", "pose": "point", "say": "Post literacy and help-seeking intention: r = .43, 95% CI [.36, .50], t(533) = 11.07, p < .001.", "x": 85}, {"who": "amara", "mood": "think", "say": "r² ≈ .19: literacy shares about a fifth of the variation. Many other things matter too.", "x": 240, "flip": true}]}, {"cap": "Testing and estimating.", "w": 2, "board": "<div class=\"math-box\">$$t = \\frac{r\\sqrt{n-2}}{\\sqrt{1-r^2}}, \\qquad df = n - 2$$</div>\nFor a CI, Fisher's z = tanh⁻¹(r) is roughly normal with SE 1/√(n − 3). Build the interval there and transform back with tanh. That's what cor.test() does.", "bg": "#ffffff"}, {"cap": "Size.", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "smile", "say": "Cohen: .10 small, .30 medium, .50 large. In psychology .10 to .30 is typical, and even .10 can add up across many people.", "x": 160}]}, {"cap": "Spearman's rank correlation.", "w": 2, "board": "<p>Pearson's r on the RANKS. Measures monotonic (consistently rising or falling) relationships, resists outliers, suits Likert items. If Pearson and Spearman differ a lot, look at the plot!</p>", "bg": "#ffffff"}, {"cap": "The traps.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "worried", "say": "Correlation isn't causation: a supportive family could drive both, or seeking help could teach you more.", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "surprised", "say": "A perfect U-shape can have r = 0?!", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "think", "say": "r is only linear. And one outlier can turn .05 into .60.", "x": 160}]}, {"bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "Restriction of range: only students scoring 12+? Less variation, weaker correlation. Like admissions tests among admitted students.", "x": 160}]}, {"pic": 1, "w": 2}, {"cap": "Simpson's paradox and regression.", "w": 2, "board": "<p>Pooling groups can reverse a relationship. And the least-squares slope is b₁ = r s<sub>y</sub>/s<sub>x</sub>: someone 2 SD above on x is predicted only 2r SD above on y. That's regression to the mean.</p>", "bg": "#ffffff"}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Plot first, then compute r, then ask what else could explain it.", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'r = −0.6 between screen time and sleep. This means:',o:['Screen time causes less sleep','Students with more screen time tend to sleep less','60% of students sleep less'],a:1,w:'r describes an association. Causation needs a design that rules out other explanations.'},
 {q:'r = 0.5. What share of variance is shared?',o:['5%','25%','50%'],a:1,w:'r² = 0.5² = 0.25, or 25%.'},
 {q:'A scatterplot shows a clear U shape, and r ≈ 0. The right conclusion is:',o:['The variables are unrelated','There\'s a strong nonlinear relationship r can\'t capture','The data contain errors'],a:1,w:'Pearson\'s r only measures straight-line association.'}],
derive:`<p><b>Correlation is the average product of z-scores.</b> Substitute the definitions of covariance and SD:</p>
<div class="math-box" data-say="r is the average product of each person's z-score on x and z-score on y.">$$r = \\frac{\\frac{1}{n-1}\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{s_x s_y} = \\frac{1}{n-1}\\sum \\left(\\frac{x_i - \\bar{x}}{s_x}\\right)\\left(\\frac{y_i - \\bar{y}}{s_y}\\right) = \\frac{1}{n-1}\\sum z_{x,i}\\, z_{y,i}$$</div>
<p>A student above average on both (or below on both) contributes a positive product; mixed cases contribute negative products.</p>
<p><b>Why r is always between −1 and 1.</b> Let \\(a_i = x_i - \\bar{x}\\) and \\(b_i = y_i - \\bar{y}\\). The <b>Cauchy–Schwarz inequality</b> says</p>
<div class="math-box" data-say="The Cauchy–Schwarz inequality: the absolute value of a sum of products is never larger than the product of the square roots of the sums of squares. That is why r stays between −1 and 1.">$$\\left|\\sum a_i b_i\\right| \\le \\sqrt{\\sum a_i^2}\\,\\sqrt{\\sum b_i^2}$$</div>
<p>and \\(r\\) is exactly the left side divided by the right side, so \\(|r| \\le 1\\). Equality holds only when \\(b_i = c\\,a_i\\) for some constant \\(c\\): all points on a straight line.</p>
<p><b>Link to regression:</b> the least-squares slope is \\(b_1 = r\\,s_y/s_x\\) (Chapter 7.2). With standardized variables, the slope <i>is</i> \\(r\\), which explains "regression to the mean": a student 2 SD above average on x is predicted to be only \\(2r\\) SD above average on y.</p>`,
defend:[
{q:`Why did you use Spearman's rather than Pearson's correlation?`,a:`The relationship looked monotonic but not linear, or the data had outliers or were ordinal. Spearman's correlation is Pearson's r computed on ranks, so it measures monotonic association and is robust to extreme values.`},
{q:`Your correlation is r = 0.45. Can you say sessions cause wellbeing?`,a:`No. Correlation shows association. Confounders (school resources, family support) could drive both, and the direction could run either way. Causal claims need a design that addresses these, such as randomization or careful adjustment for measured confounders (Chapter 12.4).`},
{q:`Why did you analyze within schools as well as overall?`,a:`Pooling groups that differ in their means can create, hide or reverse relationships (Simpson's paradox). Looking within groups, or modeling group as a factor or random effect, separates the within-school relationship from between-school differences.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 7: "Correlation," including "Hypothesis testing the correlation coefficient," "Assumptions of Pearson correlation" and "Correlation is not causation."',
next:['7.2 Linear regression','7-2-linear-regression.html']
});
