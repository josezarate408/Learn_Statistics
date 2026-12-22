Lesson({
id:'12.1', level:12, topic:'Multilevel models', title:'Multilevel models',
question:'What changes when students are nested in classrooms and schools?',
intro:`<p>You survey 30 students in each of 10 schools about their sense of belonging. Students in the same school share teachers, climate and neighborhood, so their answers resemble each other. Ordinary regression assumes every student is independent.</p>`,
predict:{q:'if students in the same school are similar, treating all 300 as independent makes the standard error:', options:['Too small','Too large','About right'], answer:0,
 go:'Raise the between-school differences and compare the naive SE with the corrected one.',
 reveal:'When schools differ, 30 students from one school carry less independent information than 30 students from 30 schools. The naive SE treats you as having 300 independent people, so it\'s too small, and p-values come out too optimistic. Multilevel models account for the clustering.'},
lab(el,A){
 const st=A.state; st.tau=st.tau??2;
 const r=A.S.rng(62), u=A.S.rnorms(r,10), e=Array.from({length:10},()=>A.S.rnorms(r,30)), sig=8;
 const svg=A.svg(el,250,'Belonging scores by school');
 const set=A.stats(el,[{id:'icc',label:'ICC',color:'var(--c)'},{id:'naive',label:'Naive SE of the mean'},{id:'ml',label:'Clustered SE',color:'var(--a)'},{id:'neff',label:'Effective sample size'}]);
 const draw=w=>{const x=A.D.scale(20,80,60,w-16);let h=A.D.axis(x,20,80,10,230,w,'belonging score');
  const all=[];e.forEach((ee,j)=>{const y=14+j*21,mu=50+st.tau*u[j];h+=`<text x="4" y="${y+4}" font-size="11" fill="var(--mute)">School ${j+1}</text>`;
   ee.forEach((z,i)=>{const v=mu+sig*z;all.push(v);h+=`<circle cx="${x(Math.max(20,Math.min(80,v)))}" cy="${y}" r="3.5" fill="var(--b)" opacity=".35"/>`});h+=`<line x1="${x(mu)}" y1="${y-8}" x2="${x(mu)}" y2="${y+8}" stroke="var(--c)" stroke-width="3"/>`});
  svg.innerHTML=h;const icc=st.tau**2/(st.tau**2+sig**2),de=1+29*icc,se=A.S.sd(all)/Math.sqrt(300);
  set('icc',icc.toFixed(2));set('naive',se.toFixed(2));set('ml',(se*Math.sqrt(de)).toFixed(2));set('neff',Math.round(300/de));};
 const re=A.resize(svg,draw);
 A.slider(el,{id:'tau',label:'Between-school SD',min:0,max:10,step:0.5,value:st.tau,on:v=>{st.tau=v;A.save();re();if(v>=4)A.done()}});
 el.insertAdjacentHTML('beforeend','<p class="small mute">Within-school SD is fixed at 8. Purple bars mark each school\'s true mean.</p>');
},
mathTitle:'Random intercepts and the ICC',
math:`<p>A <b>random-intercept model</b> lets each school have its own baseline. For student \\(i\\) in school \\(j\\):</p>
<div class="math-box" data-say="Each student's score equals the overall mean, plus their school's deviation, plus their own deviation. School deviations vary with variance tau-squared; student deviations with sigma-squared.">$$y_{ij} = \\gamma_{00} + u_{0j} + \\varepsilon_{ij}, \\qquad u_{0j} \\sim N(0, \\tau^2), \\quad \\varepsilon_{ij} \\sim N(0, \\sigma^2)$$</div>
<p>\\(\\gamma_{00}\\) is the overall mean, \\(u_{0j}\\) is school \\(j\\)'s deviation from it, and \\(\\varepsilon_{ij}\\) is the student's deviation from their school's mean.</p>
<p>The <b>intraclass correlation</b> is the share of variance that lies between schools:</p>
<div class="math-box" data-say="The intraclass correlation is the share of total variance that lies between schools.">$$\\text{ICC} = \\frac{\\tau^2}{\\tau^2 + \\sigma^2}$$</div>
<p>With \\(m\\) students per school, the <b>design effect</b> tells you how much clustering inflates the variance of the mean:</p>
<div class="math-box" data-say="The design effect is 1 plus (students per school minus 1) times the ICC; effective sample size is n divided by the design effect.">$$\\text{DEFF} = 1 + (m - 1)\\,\\text{ICC}, \\qquad n_{\\text{eff}} = \\frac{n}{\\text{DEFF}}$$</div>
<p>Even a small ICC matters: with ICC = 0.05 and 30 students per school, DEFF = 2.45, so 300 students carry the information of about 122 independent ones.</p>
<h3>Adding predictors</h3>
<p>Predictors can sit at either level: student (individual stigma score) or school (whether the school has an on-site counselor). <b>Random slopes</b> let a student-level effect vary by school, for example if a curriculum works better in some schools than others.</p>
<p class="mute">Planning a cluster-randomized trial? Power depends far more on the number of schools than on students per school.</p>`,
r:{code:String.raw`
library(lme4)
set.seed(62)
school    <- factor(rep(1:10, each = 30))
school_fx <- rnorm(10, 0, 4)                     # between-school SD = 4
belonging <- 50 + school_fx[school] + rnorm(300, 0, 8)

# Naive model: ignores schools
round(coef(summary(lm(belonging ~ 1))), 3)

# Random-intercept model
fit <- lmer(belonging ~ 1 + (1 | school))
round(coef(summary(fit)), 3)

# ICC from the variance components
vc <- as.data.frame(VarCorr(fit))$vcov
round(vc[1] / sum(vc), 2)
`, pkgs:['lme4'], expected:""},
rIntro:'This lesson uses the <code>lme4</code> package. On the website, the first run installs it, which can take a minute.',
task:'Compare the standard errors of the intercept in the two models. Then set the between-school SD to 0 and rerun. What happens to the difference?',
symbols:[
[/./,'\\sigma',null],
[/./,'y_i',null],
[/./,'\\bar{y}',null],
[/y_\{ij\}/,'y_{ij}','the score of student i in school j'],
[/\\gamma_\{00\}/,'\\gamma_{00}','gamma-zero-zero: the overall mean across all schools'],
[/u_\{0j\}/,'u_{0j}','school j\'s deviation from the overall mean'],
[/\\tau/,'\\tau^2','tau-squared: the variance between schools'],
[/\\sigma/,'\\sigma^2','sigma-squared: the variance between students within a school'],
[/(?<![A-Za-z\\])m(?![A-Za-z])/,'m','m: the number of students per school'],
[/\\bar\{y\}_j/,'\\bar{y}_j','the mean score of school j'],
[/\\text\{ICC\}/,'\\text{ICC}','intraclass correlation: the share of variance between schools',1],
[/\\text\{DEFF\}/,'\\text{DEFF}','design effect: how much clustering inflates the variance compared with independent students',1],
[/\\text\{eff\}/,'n_{\\text{eff}}','effective sample size: how many independent students the clustered sample is worth',1],
],
terms:[['Nested (clustered) data','Observations grouped within units, like students within schools.'],['Level 1 / Level 2','The lower unit (students) and the higher unit (schools).'],['Random intercept','Letting each cluster have its own baseline.'],['ICC','The share of variance that lies between clusters.'],['Design effect','How much clustering inflates the variance of estimates.'],['Fixed vs. random effects','Effects estimated as constants vs. allowed to vary across clusters.']],
r2:{title:'Students in schools: a multilevel analysis of the CRMHL trial', data:'school_survey.csv', pkgs:['dplyr','ggplot2','lme4'],
intro:`<p>The CRMHL trial randomized 20 schools, not 600 students. You'll measure how much stigma varies between schools (the ICC), compare the program effect and its standard error from an ordinary regression and a multilevel model, see why adjusting for baseline matters at the school level, and plot each school's estimated mean.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
suppressPackageStartupMessages(library(lme4))
survey <- read.csv("school_survey.csv") |>
  mutate(condition = factor(condition, levels = c("control", "CRMHL")))
d <- survey |> filter(!is.na(stigma_post))

# 1. The empty (unconditional) model and the ICC
m0 <- lmer(stigma_post ~ 1 + (1 | school_id), data = d)
vc <- as.data.frame(VarCorr(m0))
round(c(tau2_between = vc$vcov[1], sigma2_within = vc$vcov[2],
        ICC = vc$vcov[1] / sum(vc$vcov)), 3)

# 2. Program effect: ordinary regression vs multilevel model
ols <- lm(stigma_post ~ condition, data = d)
mlm <- lmer(stigma_post ~ condition + (1 | school_id), data = d)
round(rbind(OLS        = summary(ols)$coefficients[2, 1:2],
            multilevel = summary(mlm)$coefficients[2, 1:2]), 3)
# Between-school and within-school variance left after accounting for condition:
round(as.data.frame(VarCorr(mlm))$vcov, 3)

# 3. A school-level analysis gives a similar answer: t-test on 20 school means
school_means <- d |> group_by(school_id, condition) |>
  summarise(stigma_post = mean(stigma_post), .groups = "drop")
tt <- t.test(stigma_post ~ condition, data = school_means)
round(c(diff = unname(diff(tt$estimate)), t = unname(tt$statistic), df = unname(tt$parameter)), 3)

# 4. Adjusting for baseline stigma
mlm_adj <- lmer(stigma_post ~ condition + stigma_pre + (1 | school_id), data = d)
round(summary(mlm_adj)$coefficients, 3)
round(as.data.frame(VarCorr(mlm_adj))$vcov, 3)   # school variance shrinks to ~0

# 5. School means: raw vs model-based (shrunken) estimates
re <- ranef(mlm)$school_id
est <- school_means |>
  mutate(n = as.vector(table(d$school_id)[school_id]),
         model_based = fixef(mlm)[1] + fixef(mlm)[2] * (condition == "CRMHL") + re[school_id, 1])
ggplot(est, aes(y = reorder(school_id, stigma_post))) +
  geom_point(aes(x = stigma_post, colour = "raw mean")) +
  geom_point(aes(x = model_based, colour = "multilevel estimate"), shape = 17, size = 2.5) +
  facet_wrap(~ condition, scales = "free_y") +
  labs(x = "Post-program stigma", y = "School", colour = NULL,
       title = "Multilevel estimates shrink school means toward their condition's mean") +
  theme_minimal() + theme(legend.position = "top")
`, expected2:"", plots:[],
task:'Fit the empty model for <code>help_intent</code> and compute its ICC. Then fit <code>lmer(help_intent ~ condition + (1 | school_id))</code> and compare the standard error of the condition effect with <code>lm()</code>. Is the inflation larger or smaller than for stigma?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const tau=+(R.int(5,60)/100).toFixed(2),sig=+(R.int(100,400)/100).toFixed(2),icc=tau/(tau+sig);return{q:`<p>A multilevel model estimates a between-school variance τ² = ${tau} and a within-school variance σ² = ${sig}. What is the ICC? Give three decimals.</p>`,a:+icc.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${icc.toFixed(3)}.</b> ICC = τ²/(τ² + σ²) = ${tau}/(${tau} + ${sig}) = ${icc.toFixed(3)}. About ${(100*icc).toFixed(1)}% of the variance lies between schools.`}}
 if(t===1){const tau=+(R.int(1,20)/100).toFixed(2),sig=1,nj=R.pick([5,10,20,40]),lam=tau/(tau+sig/nj);return{q:`<p>τ² = ${tau}, σ² = 1, and a school has n = ${nj} students. What is the <b>shrinkage weight</b> λ = τ²/(τ² + σ²/n) given to the school's own mean? Give three decimals.</p>`,a:+lam.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${lam.toFixed(3)}.</b> λ = ${tau}/(${tau} + 1/${nj}) = ${tau}/${(tau+1/nj).toFixed(4)} = ${lam.toFixed(3)}. The school's estimate is ${(100*lam).toFixed(0)}% its own mean and ${(100*(1-lam)).toFixed(0)}% the overall mean; smaller schools are shrunk more.`}}
 if(t===2){const g00=+(R.int(20,35)/10).toFixed(1),g01=-+(R.int(1,6)/10).toFixed(1),u=+(R.pick([-1,1])*R.int(1,30)/100).toFixed(2),w=R.int(0,1),y=g00+g01*w+u;return{q:`<p>A random-intercept model: \\(\\hat{y}_{ij} = ${g00} ${g01<0?'-':'+'} ${Math.abs(g01)}\\,\\text{CRMHL}_j + u_{0j}\\). A ${w?'CRMHL':'control'} school has estimated \\(u_{0j} = ${u}\\). What is that school's predicted mean? Give two decimals.</p>`,a:+y.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${y.toFixed(2)}.</b> ${g00} ${g01<0?'−':'+'} ${Math.abs(g01)} × ${w} ${u<0?'−':'+'} ${Math.abs(u)} = ${y.toFixed(2)}. The fixed effects give the condition's average; \\(u_{0j}\\) is this school's deviation from it.`}}
 const J=R.pick([10,20,30,40]),m=R.pick([15,20,25,30]);return{q:`<p>A cluster-randomized trial has ${J} schools with ${m} students each, and schools are the unit of randomization. For a school-level analysis comparing the two arms (${J/2} schools each), what are the degrees of freedom of a pooled t-test?</p>`,a:J-2,hint:'whole number',sol:`<b>${J-2}.</b> The independent units are schools: ${J} − 2 = ${J-2}, not ${J*m} − 2 = ${J*m-2}. With few clusters, inference must reflect the small number of schools; multilevel models use similar small-sample corrections (such as Kenward–Roger).`};
},
chapterTitle:'Multilevel models: when observations are nested',
chapter:`<p>Students sit in classrooms, classrooms in schools, schools in districts. Repeated measurements sit within students. Data like these are <b>nested</b> (or hierarchical, or clustered), and they break the independence assumption behind nearly every method so far. <b>Multilevel models</b>, also called hierarchical linear models, mixed-effects models or random-effects models, are built for nested data. In school-based prevention research they're not an advanced extra; they're the standard analysis.</p>

<h3>Why nesting matters</h3>
<p>Students in the same school share teachers, peers, neighborhoods, policies and climate, so their outcomes are more alike than those of students in different schools. Ignoring this has two consequences. First, <b>standard errors are too small</b>, because 600 students in 20 schools contain less independent information than 600 unrelated students (Chapter 4.3's design effect). Tests become too optimistic and confidence intervals too narrow, sometimes drastically. Second, effects at different levels get mixed up: a relationship between family support and stigma across students may differ from the relationship across schools (Chapter 7.1's ecological fallacy).</p>

<h3>The random-intercept model</h3>
<p>Write student i in school j. A multilevel model has an equation for each level. At level 1, each student's score is their school's mean plus a student deviation:</p>
<p>\\(y_{ij} = \\beta_{0j} + e_{ij}, \\qquad e_{ij} \\sim N(0, \\sigma^2)\\)</p>
<p>At level 2, each school's mean is the overall mean plus a school deviation:</p>
<p>\\(\\beta_{0j} = \\gamma_{00} + u_{0j}, \\qquad u_{0j} \\sim N(0, \\tau^2)\\)</p>
<p>Combined: \\(y_{ij} = \\gamma_{00} + u_{0j} + e_{ij}\\). The \\(\\gamma\\) terms are <b>fixed effects</b>, the same for everyone. The \\(u_{0j}\\) are <b>random effects</b>: school deviations treated as draws from a distribution with variance τ². The model estimates τ² and σ² rather than a separate parameter for every school. In R's lme4 package this is <code>lmer(y ~ 1 + (1 | school_id))</code>, where <code>(1 | school_id)</code> means "a random intercept for each school".</p>

<h3>The intraclass correlation</h3>
<p>The two variances give the <b>intraclass correlation</b>:</p>
<p>\\(\\rho = \\dfrac{\\tau^2}{\\tau^2 + \\sigma^2}\\)</p>
<p>It's the proportion of the total variance that lies between schools, and also the expected correlation between two students from the same school. For post-program stigma in the case study, τ² ≈ 0.071 and σ² ≈ 0.456, so ρ ≈ .135: about 13.5% of the variation is between schools. Part of that reflects the program itself, since half the schools received it.</p>

<h3>Adding predictors at both levels</h3>
<p>Predictors can enter at either level. A school-level predictor, such as condition in a cluster-randomized trial, explains differences between school intercepts:</p>
<p>\\(\\beta_{0j} = \\gamma_{00} + \\gamma_{01}\\,\\text{CRMHL}_j + u_{0j}\\)</p>
<p>A student-level predictor, such as baseline stigma, explains differences within schools (and, unless centered by school, between them too).</p>
<div class="example"><b>Worked example</b>An ordinary regression estimates the program effect on stigma at −0.42 with a standard error of 0.058. The multilevel model gives almost the same estimate, −0.42, but a standard error of 0.092, about 60% larger, because it recognizes that the effective sample is closer to 20 schools than 564 students. A simple t-test on the 20 school means agrees (t ≈ 4.6 on 17 df). Adding baseline stigma as a student-level predictor shrinks the school variance to essentially zero: in this dataset, schools differed after the program mainly because their students differed before it. The adjusted effect is −0.38.</div>
<div class="note"><b>Singular fits</b>When a variance is estimated at exactly zero, lme4 reports a "singular fit". That's not an error; it means the data show no detectable variation at that level once the predictors are included. Report it, and consider whether the model is more complex than the data support.</div>

<h3>Random slopes and cross-level interactions</h3>
<p>The effect of a student-level predictor can also vary across schools. A <b>random slope</b> lets each school have its own slope: in <code>(1 + family_support | school_id)</code>, the relationship between family support and stigma may be stronger in some schools than others. A school-level predictor can then explain that variation, a <b>cross-level interaction</b>: does family support matter less in CRMHL schools? These models answer questions about context that single-level models can't ask, but they need many clusters to estimate well.</p>

<h3>Shrinkage</h3>
<p>Multilevel models estimate each school's mean as a weighted average of the school's own data and the overall mean, a property called <b>shrinkage</b> or partial pooling. The weight on the school's own mean is</p>
<p>\\(\\lambda_j = \\dfrac{\\tau^2}{\\tau^2 + \\sigma^2/n_j}\\)</p>
<p>Schools with few students, or in a population where schools differ little (small τ²), are pulled strongly toward the mean; large schools keep estimates close to their own data. This gives better estimates of individual schools than their raw means, especially for small schools, whose raw means are noisy. It's why multilevel models are used for school "value-added" estimates and small-area statistics.</p>

<h3>Centering</h3>
<p>For student-level predictors, centering choices change the meaning of coefficients (Chapter 4.4). <b>Group-mean centering</b> (subtracting each school's mean) gives a pure within-school effect; adding the school means as a level-2 predictor gives the between-school effect. Comparing the two tests whether the relationship is the same at both levels (Enders &amp; Tofighi, 2007).</p>

<h3>Practical issues</h3>
<ul class="steps">
<li><b>Number of clusters.</b> Fixed effects need roughly 20 or more clusters for trustworthy inference; variance components and random slopes need more. With few clusters, use small-sample corrections (Kenward–Roger or Satterthwaite degrees of freedom, available through the lmerTest package) or cluster-level analyses.</li>
<li><b>Estimation.</b> Restricted maximum likelihood (REML) is the default for variance estimates; use maximum likelihood (ML) when comparing models with different fixed effects.</li>
<li><b>Alternatives.</b> Cluster-robust standard errors and generalized estimating equations (GEE) handle clustering when the variance components aren't of interest. Fixed effects for schools (school dummies) control for all school characteristics but can't estimate school-level predictors.</li>
<li><b>Other outcomes.</b> Binary and count outcomes use generalized linear mixed models (<code>glmer()</code>), and longitudinal data treat time points as level 1 within students.</li>
</ul>
<div class="warn"><b>Common mistake</b>Analyzing a cluster-randomized trial as if students were randomized. This is the single most common analytic error in school-based trials, and it can turn a non-significant result into a "highly significant" one. The unit of randomization determines the unit of analysis, or at least the model must account for it.</div>

<div class="research"><b>In research</b>The primary CRMHL analysis is a multilevel model: students nested in schools, condition at level 2, baseline stigma at level 1, often with randomization-stratum indicators. Report the ICC, the number of schools and students, the fixed effects with CIs, the variance components, and the estimation method. Equity questions, such as whether the program effect differs for multilingual students or by school composition, become cross-level interactions.</div>

<div class="summary"><b>Summary</b><ul>
<li>Nested data violate independence; ignoring nesting makes standard errors too small.</li>
<li>Random-intercept models split variance into between-cluster (τ²) and within-cluster (σ²) parts.</li>
<li>The ICC = τ²/(τ² + σ²) is the share of variance between clusters.</li>
<li>Predictors can enter at each level; random slopes let effects vary across clusters.</li>
<li>Shrinkage gives better cluster estimates by partial pooling.</li>
<li>Centering choices separate within- and between-cluster effects.</li>
<li>Have enough clusters, use small-sample corrections, and analyze at the level of randomization.</li></ul></div>`,
//@@story
story:{title:'Episode 40: Schools are not just bags of students', panels:[
 {bg:'office', chars:[{who:'rivera', x:85, mood:'think', say:'We randomized SCHOOLS, not students. Students in a school share teachers, friends, culture.'},{who:'linh', x:240, mood:'think', flip:true, pose:'clipboard'}]},
 {bg:'class', board:'600 students, but only 20 schools', chars:[{who:'linh', x:85, mood:'surprised', pose:'point', say:'So we have less information than 600 independent students!'},{who:'mateo', x:240, mood:'surprised', flip:true}]},
 {bg:'class', board:'students within schools', chars:[{who:'amara', x:85, mood:'smile', say:'A multilevel model keeps both levels: students AND schools.'},{who:'mateo', x:240, mood:'happy', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Ignore clustering and your standard errors come out too small, so you look more certain than you are.'}]}
]},
pictures:[
 {at:'The intraclass correlation</h3>', tip:'ICC = the share of the variance that lies between schools. Even an ICC of 0.05 matters when each school has 30 students.'}
],
challenges:[
 {title:'School means', who:'linh', mood:'excited', ask:'How much do schools differ in post-program stigma?',
  task:'<p><code>aggregate()</code> gives one mean per school. Then look at their spread.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
sch <- aggregate(stigma_post ~ school_id + condition, data = survey, FUN = ___)
head(sch)
round(tapply(sch$stigma_post, sch$condition, sd), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
sch <- aggregate(stigma_post ~ school_id + condition, data = survey, FUN = mean)
head(sch)
round(tapply(sch$stigma_post, sch$condition, sd), 3)
`, check:String.raw`
if (!exists("sch") || nrow(sch) != 20) "Use FUN = mean to get 20 school means." else TRUE
`, hint:'One average per school: <code>mean</code>.', win:'Twenty school means, each a small sample of its own.'},
 {title:'The honest school-level test', who:'rivera', mood:'think', ask:'Compare the conditions using schools as the unit.',
  task:'<p>A t-test on the 20 school means respects the design: 10 schools per arm.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
sch <- aggregate(stigma_post ~ school_id + condition, data = survey, FUN = mean)
student_level <- t.test(stigma_post ~ condition, data = survey)$p.value
school_level  <- t.test(stigma_post ~ condition, data = ___)$p.value
c(students_as_units = student_level, schools_as_units = school_level)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
sch <- aggregate(stigma_post ~ school_id + condition, data = survey, FUN = mean)
student_level <- t.test(stigma_post ~ condition, data = survey)$p.value
school_level  <- t.test(stigma_post ~ condition, data = sch)$p.value
c(students_as_units = student_level, schools_as_units = school_level)
`, check:String.raw`
if (!exists("school_level") || school_level < student_level) "Use the school means, sch, as the data." else TRUE
`, hint:'The school-means table is <code>sch</code>.', win:'Still significant, but the p-value is far larger once schools are the unit.'},
 {title:'A random-intercept model', who:'amara', mood:'smile', ask:'Fit a proper multilevel model.',
  task:'<p><code>(1 | school_id)</code> gives each school its own intercept. The first run installs lme4, which takes a minute.</p>',
  starter:String.raw`
library(lme4)
survey <- read.csv("school_survey.csv")
fit <- lmer(stigma_post ~ condition + (1 | ___), data = survey)
summary(fit)$coefficients
vc <- as.data.frame(VarCorr(fit))
icc <- vc$vcov[1] / sum(vc$vcov)
round(icc, 3)
`, solution:String.raw`
library(lme4)
survey <- read.csv("school_survey.csv")
fit <- lmer(stigma_post ~ condition + (1 | school_id), data = survey)
summary(fit)$coefficients
vc <- as.data.frame(VarCorr(fit))
icc <- vc$vcov[1] / sum(vc$vcov)
round(icc, 3)
`, check:String.raw`
if (!exists("fit") || !inherits(fit, "merMod")) "Group by school_id." else TRUE
`, hint:'The grouping variable is <code>school_id</code>.', win:'The condition effect with an honest standard error, plus the ICC: how much of the variance sits between schools.', pkgs:['lme4']}
],
//@@end
//@@comic
comic:[{"cap": "Ms. Rivera reruns the program effect.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "600 students in 20 schools. Classmates share teachers, peers, neighborhoods. Are these really 600 independent pieces of information?", "x": 85}, {"who": "linh", "mood": "worried", "say": "No! Our standard errors are too small.", "x": 240, "flip": true}]}, {"cap": "Why nesting matters.", "w": 2, "board": "<ol><li><b>Standard errors too small</b>: fewer independent units than it looks. Tests too optimistic.</li><li><b>Levels get mixed up</b>: a student-level relationship can differ from the school-level one (ecological fallacy).</li></ol>", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "The random-intercept model.", "w": 2, "board": "<p>Level 1: y<sub>ij</sub> = β<sub>0j</sub> + e<sub>ij</sub>, e<sub>ij</sub> ~ N(0, σ²)<br>Level 2: β<sub>0j</sub> = γ<sub>00</sub> + u<sub>0j</sub>, u<sub>0j</sub> ~ N(0, τ²)\n<div class=\"math-box\">$$y_{ij} = \\gamma_{00} + u_{0j} + e_{ij}$$</div>\nγ: <b>fixed effects</b>. u<sub>0j</sub>: <b>random effects</b>, school deviations drawn from a distribution.</p>", "bg": "#ffffff"}, {"bg": "class", "boardText": "lmer(y ~ 1 + (1 | school_id))", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "\"(1 | school_id)\" means a random intercept for each school. It estimates τ² and σ², not 20 separate parameters.", "x": 160}]}, {"cap": "The intraclass correlation.", "w": 2, "board": "<div class=\"math-box\">$$\\rho = \\frac{\\tau^2}{\\tau^2 + \\sigma^2} = \\frac{0.071}{0.071 + 0.456} \\approx .135$$</div>\nThe share of variance between schools, and the expected correlation of two schoolmates.", "bg": "#ffffff"}, {"cap": "The design effect.", "w": 2, "board": "<div class=\"math-box\">$$\\text{DEFF} = 1 + (m - 1)\\,\\text{ICC}, \\qquad n_{\\text{eff}} = \\frac{n}{\\text{DEFF}}$$</div>\nICC .05, 30 per school: DEFF 2.45, so 300 students ≈ 122 independent ones.", "bg": "#ffffff"}, {"cap": "Predictors at both levels.", "bg": "class", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Condition is a school-level predictor: β<sub>0j</sub> = γ<sub>00</sub> + γ<sub>01</sub>·CRMHL<sub>j</sub> + u<sub>0j</sub>. Baseline stigma is a student-level one.", "x": 160}]}, {"cap": "The program effect, done right.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "Ordinary regression: −0.42, SE 0.058. Multilevel: −0.42, SE 0.092?", "x": 85}, {"who": "rivera", "mood": "smile", "say": "About 60% larger. The effective sample is closer to 20 schools. A t-test on 20 school means agrees: t ≈ 4.6 on 17 df.", "x": 240, "flip": true}]}, {"bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "surprised", "say": "Add baseline stigma and the school variance drops to zero. Schools differed mainly because their students did beforehand! Adjusted effect: −0.38.", "x": 85}, {"who": "linh", "mood": "think", "say": "lme4 says \"singular fit.\" Not an error: no detectable variation at that level.", "x": 240, "flip": true}]}, {"cap": "Random slopes and cross-level interactions.", "w": 2, "board": "<p>(1 + family_support | school_id): each school gets its own slope. A school-level predictor can explain that variation: does family support matter less in CRMHL schools? Needs many clusters.</p>", "bg": "#ffffff"}, {"cap": "Shrinkage (partial pooling).", "w": 2, "board": "<div class=\"math-box\">$$\\lambda_j = \\frac{\\tau^2}{\\tau^2 + \\sigma^2/n_j}$$</div>\nEach school's estimate blends its own mean (weight λ<sub>j</sub>) with the overall mean. Small schools, or small τ², are pulled more toward the overall mean.", "bg": "#ffffff"}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Nested data? Model the nesting. Power comes from the number of schools!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'τ² = 4 and σ² = 36. The ICC is:',o:['0.10','0.11','0.25'],a:0,w:'ICC = 4 / (4 + 36) = 0.10.'},
 {q:'ICC = 0.10 with 21 students per school. The design effect is:',o:['1.1','3.0','21'],a:1,w:'DEFF = 1 + (21 − 1) × 0.10 = 3.0.'},
 {q:'In a cluster-randomized trial, which usually increases power most?',o:['More students per school','More schools','A smaller α'],a:1,w:'Clustering limits the information each school adds, so adding schools helps much more than adding students within them.'}],
derive:`<p><b>Why the ICC is a correlation.</b> In the random-intercept model, two students \\(i\\) and \\(i'\\) in the same school share \\(u_{0j}\\). Their covariance and variances are</p>
<div class="math-box" data-say="Two students in the same school share the school effect, so their covariance is tau-squared; each student's total variance is tau-squared plus sigma-squared.">$$\\text{Cov}(y_{ij}, y_{i'j}) = \\text{Var}(u_{0j}) = \\tau^2, \\qquad \\text{Var}(y_{ij}) = \\tau^2 + \\sigma^2$$</div>
<p>so their correlation is \\(\\tau^2/(\\tau^2 + \\sigma^2)\\), the ICC.</p>
<p><b>Deriving the design effect.</b> The mean of \\(m\\) students in one school is \\(\\bar{y}_j = \\gamma_{00} + u_{0j} + \\bar{\\varepsilon}_j\\), so</p>
<div class="math-box" data-say="A school's mean varies by tau-squared plus sigma-squared over m: averaging more students can't remove the school-level variance.">$$\\text{Var}(\\bar{y}_j) = \\tau^2 + \\frac{\\sigma^2}{m}$$</div>
<p>If those \\(m\\) students were independent, the variance would be \\((\\tau^2 + \\sigma^2)/m\\). The ratio is the design effect:</p>
<div class="math-box" data-say="Dividing the clustered variance by the independent-sample variance simplifies to 1 plus (m − 1) times the ICC.">$$\\text{DEFF} = \\frac{\\tau^2 + \\sigma^2/m}{(\\tau^2 + \\sigma^2)/m} = \\frac{m\\tau^2 + \\sigma^2}{\\tau^2 + \\sigma^2} = 1 + (m-1)\\frac{\\tau^2}{\\tau^2 + \\sigma^2} = 1 + (m-1)\\,\\text{ICC}$$</div>
<p>As \\(m\\) grows with \\(\\tau^2 > 0\\), \\(\\text{Var}(\\bar{y}_j)\\) never drops below \\(\\tau^2\\): adding students to a school can't remove between-school uncertainty. That's the algebra behind "more schools beats more students per school."</p>`,
defend:[
{q:`Why did you use a multilevel model instead of ordinary regression?`,a:`Students were nested in schools, so observations within a school are correlated (ICC > 0). Ordinary regression assumes independence and underestimates standard errors by about √DEFF, inflating false positives. A multilevel model represents that structure, gives correct standard errors and separates within- from between-school variation.`},
{q:`Why random intercepts for schools rather than school fixed effects?`,a:`Random intercepts treat schools as a sample from a population of schools, allow school-level predictors (which fixed effects absorb) and borrow strength across small schools. Fixed effects make sense when I only care about these specific schools, or worry that school effects are correlated with predictors; a Hausman-type comparison can inform the choice.`},
{q:`How many schools do you need?`,a:`It depends on the question, but cluster-level effects need enough clusters: a common rule of thumb is at least 20–30, more for variance components or cross-level interactions. With few clusters I'd use small-sample corrections (Kenward–Roger) or report the limitation. A power analysis by simulation is best.`}],
read:'Roback & Legler, <a href="https://bookdown.org/roback/bookdown-BeyondMLR/index.html">Beyond Multiple Linear Regression</a>, the multilevel model chapters (Chapters 8–10).',
next:['12.2 Missing data and multiple imputation','12-2-missing-data.html']
});
