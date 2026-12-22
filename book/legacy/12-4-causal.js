Lesson({
id:'12.4', level:12, topic:'Causal inference', title:'Causal inference',
question:'When can a correlation in observational data support a causal claim?',
intro:`<p>You want to know whether school counseling improves student wellbeing, but you can't randomize. Students with less family support tend to use counseling more, and family support also affects wellbeing directly. A causal diagram makes those assumptions explicit.</p>`,
predict:{q:'without adjusting for family support, the estimated effect of counseling on wellbeing will be:', options:['About right','Biased'], answer:1,
 go:'Set a true effect, then compare the three analyses. Watch what each one estimates.',
 reveal:'Family support is a confounder: it opens a "backdoor" path from counseling to wellbeing. Ignoring it makes counseling look worse than it is, even harmful. Adjusting for it closes the path and recovers the true effect. But adjusting for a collider (a variable caused by both) opens a new, spurious path.'},
lab(el,A){
 const st=A.state; st.b=st.b??0.3; st.adj=st.adj||'none';
 const r=A.S.rng(65), N=2000, C=A.S.rnorms(r,N), ex=A.S.rnorms(r,N), ey=A.S.rnorms(r,N), es=A.S.rnorms(r,N);
 const X=C.map((c,i)=>-0.7*c+0.7*ex[i]);
 const ols2=(y,x1,x2)=>{const m=a=>A.S.mean(a),c=(a,b)=>{const ma=m(a),mb=m(b);return A.S.sum(a.map((v,i)=>(v-ma)*(b[i]-mb)))};const s11=c(x1,x1),s22=c(x2,x2),s12=c(x1,x2),s1y=c(x1,y),s2y=c(x2,y);return(s1y*s22-s2y*s12)/(s11*s22-s12*s12)};
 const svg=A.svg(el,170,'Causal diagram');
 const set=A.stats(el,[{id:'t',label:'True effect'},{id:'e',label:'Estimated effect',color:'var(--a)'}]);
 const draw=w=>{const Y=X.map((x,i)=>st.b*x+1.0*C[i]+0.7*ey[i]),S=X.map((x,i)=>x+Y[i]+0.5*es[i]);
  const est=st.adj==='C'?ols2(Y,X,C):st.adj==='S'?ols2(Y,X,S):A.S.lm(X,Y).b;set('t',st.b.toFixed(2));set('e',est.toFixed(2));
  const P={C:[w/2,26],X:[Math.max(66,w*0.18),100],Y:[Math.min(w-66,w*0.82),100],S:[w/2,150]};
  const node=(k,l,on)=>`<rect x="${P[k][0]-62}" y="${P[k][1]-15}" width="124" height="30" rx="15" fill="${on?'color-mix(in srgb,var(--a) 20%,var(--bg))':'var(--bg)'}" stroke="${on?'var(--a)':'var(--line)'}" stroke-width="2"/><text x="${P[k][0]}" y="${P[k][1]+5}" text-anchor="middle" font-size="12" fill="var(--ink)">${l}</text>`;
  const arr=(a,b,c)=>{const[x1,y1]=P[a],[x2,y2]=P[b],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,sx=x1+ux*40,sy=y1+uy*16,ex2=x2-ux*64,ey2=y2-uy*16;return`<line x1="${sx}" y1="${sy}" x2="${ex2}" y2="${ey2}" stroke="${c}" stroke-width="2.5" marker-end="url(#ah)"/>`};
  svg.innerHTML=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--mute)"/></marker></defs>`+arr('C','X','var(--mute)')+arr('C','Y','var(--mute)')+arr('X','Y','var(--b)')+arr('X','S','var(--line)')+arr('Y','S','var(--line)')
   +node('C','Family support',st.adj==='C')+node('X','Counseling',false)+node('Y','Wellbeing',false)+node('S','Referred (collider)',st.adj==='S');};
 const re=A.resize(svg,draw);
 A.slider(el,{id:'b',label:'True effect of counseling',min:-0.5,max:0.8,step:0.05,value:st.b,fmt:v=>v.toFixed(2),on:v=>{st.b=v;A.save();re()}});
 const bb=A.div(el,'btns'),bs={};
 [['none','No adjustment'],['C','Adjust for family support'],['S','Adjust for referral']].forEach(([k,l])=>{bs[k]=A.button(bb,l,()=>{st.adj=k;A.save();Object.entries(bs).forEach(([kk,v])=>v.setAttribute('aria-pressed',kk===k));re();if(k==='C')A.done()})});
 Object.entries(bs).forEach(([kk,v])=>v.setAttribute('aria-pressed',kk===st.adj));
},
mathTitle:'Potential outcomes and causal diagrams',
math:`<p>The <b>causal effect</b> of counseling for student \\(i\\) compares two potential outcomes: wellbeing with counseling, \\(Y_i(1)\\), and without it, \\(Y_i(0)\\). We only ever see one of them. The <b>average causal effect</b> is:</p>
<div class="math-box" data-say="The average causal effect is the average outcome if everyone got the exposure, minus the average if no one did.">$$\\text{ACE} = E[Y(1)] - E[Y(0)]$$</div>
<p>A simple comparison of users and non-users estimates it only if the groups are <b>exchangeable</b>: they would have had the same outcomes had they made the same choice. Randomization guarantees that. In observational data, you have to argue for it.</p>
<h3>Reading a causal diagram (DAG)</h3>
<ul class="steps"><li><b>Confounder</b> (family support): causes both exposure and outcome. Adjust for it to close the backdoor path.</li>
<li><b>Mediator</b> (on the path from exposure to outcome): don't adjust if you want the total effect.</li>
<li><b>Collider</b> (caused by both, like referral): adjusting for it <i>creates</i> bias. Studying only referred students is a hidden form of collider adjustment.</li></ul>
<p>In the simulation, the naive slope mixes the causal path with the backdoor path:</p>
<div class="math-box" data-say="The naive slope equals the true causal effect plus the confounder's effect scaled by how strongly the confounder relates to the exposure.">$$\\hat{\\beta}_{\\text{naive}} = \\beta_{X \\to Y} + \\frac{\\text{cov}(X, C)}{\\text{var}(X)}\\,\\beta_{C \\to Y}$$</div>
<p>With \\(\\text{cov}(X,C) = -0.7\\), \\(\\text{var}(X) = 0.98\\) and \\(\\beta_{C \\to Y} = 1\\), the bias is about \\(-0.71\\).</p>
<p class="mute">Adjustment only works for confounders you measured. Sensitivity analyses ask how strong an unmeasured confounder would need to be to explain away your result.</p>`,
r:{code:String.raw`
set.seed(65)
n <- 2000
support    <- rnorm(n)                                      # confounder
counseling <- -0.7 * support + rnorm(n, 0, 0.7)
wellbeing  <- 0.3 * counseling + 1.0 * support + rnorm(n, 0, 0.7)   # true effect = 0.3
referred   <- counseling + wellbeing + rnorm(n, 0, 0.5)    # collider

round(coef(lm(wellbeing ~ counseling))["counseling"], 2)             # biased
round(coef(lm(wellbeing ~ counseling + support))["counseling"], 2)   # adjusted
round(coef(lm(wellbeing ~ counseling + referred))["counseling"], 2)  # collider bias
`, expected:""},
task:'Set the true effect to 0 (change <code>0.3</code> to <code>0</code>). Which analysis would wrongly suggest that counseling harms wellbeing?',
symbols:[
[/Y\(1\)|Y\(0\)/,'Y(1),\\ Y(0)','potential outcomes: wellbeing with counseling and without it'],
[/(?<![A-Za-z\\])X(?![A-Za-z])/,'X','X: the exposure (counseling use)'],
[/(?<![A-Za-z\\])Y(?![A-Za-z(])/,'Y','Y: the outcome (wellbeing)'],
[/(?<![A-Za-z\\])C(?![A-Za-z])/,'C','C: the confounder (family support)'],
[/\\gamma/,'\\gamma','gamma: the confounder\'s effect on the outcome'],
[/\\beta/,'\\beta','beta: the causal effect of the exposure on the outcome'],
[/\\text\{ACE\}/,'\\text{ACE}','average causal effect',1],
[/\\text\{naive\}/,'\\hat{\\beta}_{\\text{naive}}','the slope from regressing Y on X without adjusting for C',1],
],
terms:[['Causal effect','The difference in an outcome caused by changing an exposure.'],['Potential outcomes','What would happen to the same person with and without the exposure.'],['DAG','Directed acyclic graph: a diagram of assumed causal relationships.'],['Confounder','A common cause of exposure and outcome.'],['Mediator','A variable on the causal path between exposure and outcome.'],['Collider','A variable caused by both exposure and outcome; adjusting for it creates bias.']],
r2:{title:'Randomized versus self-selected: estimating a causal effect in the CRMHL data', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>Randomization makes the CRMHL comparison causal. But what about questions you can't randomize? You'll add a simulated optional after-school workshop to the real survey, with a <i>known</i> effect of +0.50 on help-seeking intention, that students choose to attend based on their baseline stigma and family support. Then you'll compare the naive estimate with regression adjustment, propensity-score weighting, and a "bad control" that introduces bias.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
set.seed(5)
d <- read.csv("school_survey.csv") |>
  filter(!is.na(help_intent)) |>
  mutate(crmhl = as.integer(condition == "CRMHL"))

# 1. Randomization balances baseline covariates
d |> group_by(condition) |>
  summarise(across(c(stigma_pre, mhl_pre, family_support), ~ round(mean(.x), 2)))
# ...so adjusting barely changes the randomized estimate
round(c(unadjusted = coef(lm(help_intent ~ crmhl, d))[["crmhl"]],
        adjusted   = coef(lm(help_intent ~ crmhl + stigma_pre + mhl_pre + family_support, d))[["crmhl"]]), 3)

# 2. A self-selected workshop with a KNOWN effect of +0.50
d <- d |>
  mutate(p_attend = plogis(-0.5 - 1.6 * (stigma_pre - 3) + 1.2 * (family_support - 3.5)),
         workshop = rbinom(n(), 1, p_attend),
         intent_w = help_intent + 0.50 * workshop)          # the truth: +0.50
d |> group_by(workshop) |>
  summarise(n = n(), stigma_pre = round(mean(stigma_pre), 2),
            family_support = round(mean(family_support), 2))   # attendees differ!

# 3. Four estimates of the workshop effect
naive    <- coef(lm(intent_w ~ workshop, d))[["workshop"]]
adjusted <- coef(lm(intent_w ~ workshop + stigma_pre + family_support, d))[["workshop"]]

# Propensity scores and inverse probability weighting
ps <- fitted(glm(workshop ~ stigma_pre + family_support, family = binomial, data = d))
w  <- ifelse(d$workshop == 1, 1 / ps, 1 / (1 - ps))
ipw <- coef(lm(intent_w ~ workshop, data = d, weights = w))[["workshop"]]

# A "bad control": a counselor referral caused by BOTH the workshop and intentions (a collider)
d <- d |> mutate(referred = rbinom(n(), 1, plogis(-1 + 1.5 * workshop + 1.2 * (intent_w - 5))))
bad <- coef(lm(intent_w ~ workshop + stigma_pre + family_support + referred, d))[["workshop"]]

round(c(truth = 0.50, naive = naive, regression = adjusted, IPW = ipw, bad_control = bad), 3)
# (Each estimate also has sampling error of roughly +/- 0.1; rerun with other seeds to see it.)

# 4. Check overlap of propensity scores
ggplot(data.frame(ps = ps, workshop = factor(d$workshop, labels = c("did not attend", "attended"))),
       aes(x = ps, fill = workshop)) +
  geom_histogram(bins = 30, alpha = 0.6, position = "identity") +
  labs(x = "Propensity score: estimated probability of attending", y = "Students", fill = NULL,
       title = "Overlap: attendees and non-attendees share a range of propensity") +
  theme_minimal()
`, expected2:"", plots:[],
task:'Leave <code>family_support</code> out of both the regression adjustment and the propensity model, as if it were unmeasured. How far from 0.50 do the estimates move? This is omitted-variable (unmeasured confounding) bias.'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const y1=[R.int(4,7),R.int(4,7),R.int(4,7),R.int(4,7)],y0=y1.map(v=>v-R.int(-1,3));const ate=S.mean(y1.map((v,i)=>v-y0[i]));return{q:`<p>Imagine we could see both potential outcomes for four students (help-seeking intention with and without the program). What is the <b>average treatment effect</b>?</p><pre class="out">student  Y(1)  Y(0)\n${y1.map((v,i)=>`  ${i+1}       ${v}     ${y0[i]}`).join('\n')}</pre>`,a:+ate.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${ate.toFixed(2)}.</b> Individual effects: ${y1.map((v,i)=>v-y0[i]).join(', ')}. Their mean is ${ate.toFixed(2)}. In reality we only ever see one of the two columns for each student: the fundamental problem of causal inference.`}}
 if(t===1){const p=+(R.int(10,90)/100).toFixed(2),tr=R.int(0,1);return{q:`<p>A ${tr?'treated':'untreated'} student has propensity score ${p}. What is their inverse-probability weight? Give two decimals.</p>`,a:+(tr?1/p:1/(1-p)).toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${(tr?1/p:1/(1-p)).toFixed(2)}.</b> ${tr?`Treated students get 1/e = 1/${p}`:`Untreated students get 1/(1 − e) = 1/${(1-p).toFixed(2)}`} = ${(tr?1/p:1/(1-p)).toFixed(2)}. Students who received the treatment they were unlikely to receive count more, because they represent many similar students in the other group.`}}
 if(t===2){const sc=R.int(0,3),txt=['Family support affects both attending counseling and wellbeing.','Counseling improves coping skills, which improve wellbeing.','Both counseling use and wellbeing affect whether a student is referred to a specialist.','Grade level affects wellbeing but has nothing to do with counseling use.'],ans=[0,1,2,3];const lab=['Confounder','Mediator','Collider','Outcome predictor only'];return{q:`<p>We want the total effect of counseling on wellbeing. What role does the third variable play?</p><p>${txt[sc]}</p>`,choices:lab,a:ans[sc],sol:`<b>${lab[sc]}.</b> ${['Adjust for it: it opens a backdoor path counseling ← support → wellbeing.','Don\'t adjust for it when estimating the total effect; that would remove part of the effect you want to measure.','Never adjust for it: conditioning on a common effect opens a spurious path between its causes.','Adjusting is optional; it doesn\'t bias the estimate and can improve precision.'][sc]}`}}
 const pt=+(R.int(30,60)/100).toFixed(2),pc=+(R.int(10,30)/100).toFixed(2),c=R.pick([0.5,0.6,0.7,0.8,0.9]),late=(pt-pc)/c;return{q:`<p>In a trial, ${(c*100).toFixed(0)}% of students offered a program actually attended (no control students could attend). The help-seeking rate was ${pt} in the offered group and ${pc} in the control group. What is the effect among those who attended (the complier average causal effect)? Give three decimals.</p>`,a:+late.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${late.toFixed(3)}.</b> The intention-to-treat effect is ${pt} − ${pc} = ${(pt-pc).toFixed(2)}. Dividing by the compliance rate gives ${(pt-pc).toFixed(2)}/${c} = ${late.toFixed(3)} (the Wald/IV estimator, assuming offering the program only matters through attending).`};
},
chapterTitle:'Causal inference: from association to effect',
chapter:`<p>Most research questions are causal at heart. Does CRMHL reduce stigma? Does seeing a counselor improve wellbeing? Would expanding mental health literacy classes increase help-seeking? Statistics alone can't answer causal questions: the same correlation can arise from causation, confounding or selection. <b>Causal inference</b> is the framework that makes causal questions precise and spells out the assumptions under which data can answer them. It has transformed methods across the social and health sciences over the past three decades.</p>

<h3>Potential outcomes</h3>
<p>The <b>potential outcomes</b> framework (Neyman, Rubin) defines a causal effect as a comparison of what would happen to the same person under different conditions. For each student, \\(Y_i(1)\\) is the outcome if they receive the program and \\(Y_i(0)\\) the outcome if they don't. The individual causal effect is \\(Y_i(1) - Y_i(0)\\), and the <b>average treatment effect</b> (ATE) is its population mean:</p>
<p>\\(\\text{ATE} = E[Y(1) - Y(0)]\\)</p>
<p>The <b>fundamental problem of causal inference</b> (Holland, 1986) is that we only ever observe one potential outcome per person. The other is a <b>counterfactual</b>. Causal inference is therefore a missing-data problem: we must estimate the missing potential outcomes from other people, and the question is when that comparison is fair.</p>

<h3>Why randomization works</h3>
<p>Comparing treated and untreated groups estimates the ATE only if the groups would have had the same outcomes without treatment. In general,</p>
<p>\\(E[Y \\mid T=1] - E[Y \\mid T=0] = \\text{ATT} + \\underbrace{\\left(E[Y(0) \\mid T=1] - E[Y(0) \\mid T=0]\\right)}_{\\text{selection bias}}\\)</p>
<p>where ATT is the effect on the treated. Randomization makes treatment independent of the potential outcomes, so the selection-bias term is zero on average, and the simple difference in means is unbiased. That's why randomized trials like CRMHL are the strongest design: their causal claims don't depend on measuring every confounder. The R lab confirms that randomization balanced baseline covariates, and adjusting for them hardly changes the estimate.</p>

<h3>Causal diagrams</h3>
<p>When treatment isn't randomized, we need assumptions about how variables cause each other. <b>Directed acyclic graphs</b> (DAGs), developed by Judea Pearl, draw them: each arrow is a direct causal effect. DAGs show which variables to adjust for, using three building blocks:</p>
<ul class="steps">
<li><b>Confounder</b> (fork): A ← C → B. C causes both treatment and outcome, creating a non-causal association. Adjusting for C blocks this <b>backdoor path</b>.</li>
<li><b>Mediator</b> (chain): A → M → B. M carries part of the effect. Adjusting for M removes that part, which is wrong if you want the total effect.</li>
<li><b>Collider</b>: A → K ← B. K is caused by both. The path is blocked naturally, but adjusting for K (or selecting on it) <i>opens</i> it, creating a spurious association. This is <b>collider bias</b>, and it's behind many paradoxes, such as associations that appear only among hospitalized patients or admitted students.</li>
</ul>
<p>The <b>backdoor criterion</b> says: to estimate the effect of A on B, adjust for a set of variables that blocks every backdoor path from A to B and contains no descendants of A. "Control for everything" is wrong; control for the right things.</p>
<div class="warn"><b>Common mistake</b>Adjusting for variables measured after the treatment, such as post-program literacy when estimating the program's total effect on help-seeking, or "controlling for" a variable that's a consequence of both treatment and outcome. These <b>bad controls</b> can introduce bias where there was none.</div>

<h3>Methods for observational data</h3>
<p>If all confounders are measured (the assumption of <b>no unmeasured confounding</b>, also called conditional exchangeability or ignorability) and treated and untreated students overlap in their characteristics (<b>positivity</b>), several methods estimate causal effects:</p>
<ul class="steps">
<li><b>Regression adjustment:</b> include the confounders as covariates. Works if the outcome model is correctly specified.</li>
<li><b>Propensity scores:</b> the <b>propensity score</b> \\(e(x) = P(T = 1 \\mid X = x)\\) is each student's probability of treatment given their covariates (Rosenbaum &amp; Rubin, 1983). Students with the same propensity score are, on average, balanced on the covariates used to estimate it. You can <b>match</b> treated and untreated students with similar scores, or <b>weight</b> them by inverse probability: \\(1/e\\) for treated and \\(1/(1-e)\\) for untreated students, creating a pseudo-population in which treatment is unrelated to the confounders.</li>
<li><b>Doubly robust methods</b> combine an outcome model and a propensity model and are consistent if either is correct.</li>
</ul>
<div class="example"><b>Worked example</b>In the R lab, a simulated workshop raises help-seeking intention by exactly 0.50, but students with low stigma and supportive families are more likely to attend. Because those students already had higher intentions, the naive comparison overstates the effect (0.78). Adjusting for the two confounders brings the estimate back close to the truth: 0.47 by regression and 0.49 by inverse probability weighting. Adding a "bad control", a referral caused by both the workshop and intentions, drags the estimate to about 0, hiding a real effect.</div>
<p>All these methods share one fatal weakness: they can't adjust for confounders that weren't measured. <b>Sensitivity analyses</b>, such as the E-value (VanderWeele &amp; Ding, 2017), quantify how strong an unmeasured confounder would have to be to explain away an observed effect.</p>

<h3>Quasi-experimental designs</h3>
<p>Some designs approach randomization's strength without it, by exploiting features of how treatment was assigned:</p>
<ul class="steps">
<li><b>Difference-in-differences:</b> compare the change over time in schools that adopted a program with the change in schools that didn't. Assumes parallel trends without the program.</li>
<li><b>Regression discontinuity:</b> when treatment is assigned by a cutoff (students scoring above 15 on a screener get services), compare students just above and just below it.</li>
<li><b>Instrumental variables:</b> use a variable that affects treatment but affects the outcome only through treatment. Random assignment is the classic instrument: in a trial where not everyone offered the program attends, dividing the intention-to-treat effect by the attendance rate estimates the effect among those who attend because they were offered it (the complier average causal effect).</li>
<li><b>Interrupted time series</b> and <b>synthetic control</b> methods compare trends before and after a policy change.</li>
</ul>

<h3>Effects in randomized trials</h3>
<p>Even trials need care. The <b>intention-to-treat</b> (ITT) effect compares groups as randomized, whatever students actually received; it's unbiased and answers "what happens if we offer the program?" Analyzing only students who completed the program (per-protocol) reintroduces selection bias. Mediation analysis in trials (Chapter 12.3) is observational in its mediator–outcome part, because the mediator isn't randomized.</p>

<div class="research"><b>In research</b>A CRMHL paper should state the causal estimand plainly ("the effect of offering CRMHL to a school on students' post-program stigma, compared with usual practice"), report the ITT effect as primary, and draw a DAG to justify covariates in any observational secondary analyses, such as the effect of the number of sessions attended. Questions about why the program works, and for whom, are causal questions too, and they need the same explicit assumptions.</div>

<div class="summary"><b>Summary</b><ul>
<li>A causal effect compares potential outcomes, Y(1) − Y(0); only one is ever observed.</li>
<li>Randomization removes selection bias, making the difference in means unbiased.</li>
<li>DAGs show confounders (adjust), mediators (don't, for total effects) and colliders (never).</li>
<li>Observational methods (regression, propensity scores, doubly robust) need no unmeasured confounding and overlap.</li>
<li>Sensitivity analyses quantify how strong unmeasured confounding would need to be.</li>
<li>Quasi-experiments (difference-in-differences, regression discontinuity, IV) exploit assignment rules.</li>
<li>In trials, intention-to-treat is primary; per-protocol analyses reintroduce selection.</li></ul></div>`,
//@@story
story:{title:'Episode 43: What caused what?', panels:[
 {bg:'meeting', board:'cause?', chars:[{who:'santos', x:85, mood:'think', say:'Can we say the program CAUSED lower stigma?'},{who:'rivera', x:240, mood:'smile', flip:true, say:'Yes, because we randomized.'}]},
 {bg:'class', board:'randomize → fair comparison', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'A coin flip decided which schools got it, so nothing else lines up with the program.'},{who:'mateo', x:240, mood:'think', flip:true}]},
 {bg:'class', board:'don\'t adjust for colliders!', chars:[{who:'amara', x:85, mood:'surprised', say:'Adjusting for the WRONG variable can create a fake effect?'},{who:'linh', x:240, mood:'think', flip:true, say:'If both things cause it: a collider.'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Draw the causal diagram first. Then decide what to adjust for.'}]}
]},
pictures:[
 {at:'Causal diagrams</h3>', tip:'Adjust for confounders (common causes). Never adjust for colliders (common effects) or mediators if you want the total effect.'}
],
challenges:[
 {title:'The randomized effect', who:'rivera', mood:'smile', ask:'Estimate the program\'s effect on stigma change.',
  task:'<p>With randomization, a simple difference in mean change estimates the causal effect.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
d <- survey[!is.na(survey$stigma_post), ]
d$change <- d$stigma_post - d$___
effect <- mean(d$change[d$condition == "CRMHL"]) - mean(d$change[d$condition == "control"])
round(effect, 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
d <- survey[!is.na(survey$stigma_post), ]
d$change <- d$stigma_post - d$stigma_pre
effect <- mean(d$change[d$condition == "CRMHL"]) - mean(d$change[d$condition == "control"])
round(effect, 3)
`, check:String.raw`
if (!exists("effect") || effect > -0.2) "Change = post minus stigma_pre." else TRUE
`, hint:'The baseline column is <code>stigma_pre</code>.', win:'The program lowered stigma by roughly a third of a point more than control.'},
 {title:'ANCOVA: adjust for baseline', who:'linh', mood:'excited', ask:'Adjusting for the pre-test should sharpen the estimate.',
  task:'<p>Add the baseline score as a covariate and compare the standard error with the unadjusted model.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
m0 <- lm(stigma_post ~ condition, data = survey)
m1 <- lm(stigma_post ~ condition + ___, data = survey)
rbind(unadjusted = summary(m0)$coefficients["conditioncontrol", 1:2],
      adjusted   = summary(m1)$coefficients["conditioncontrol", 1:2])
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
m0 <- lm(stigma_post ~ condition, data = survey)
m1 <- lm(stigma_post ~ condition + stigma_pre, data = survey)
rbind(unadjusted = summary(m0)$coefficients["conditioncontrol", 1:2],
      adjusted   = summary(m1)$coefficients["conditioncontrol", 1:2])
`, check:String.raw`
if (!exists("m1") || !("stigma_pre" %in% names(coef(m1)))) "Add stigma_pre." else TRUE
`, hint:'The pre-test is <code>stigma_pre</code>.', win:'A smaller standard error: adjusting for baseline makes the randomized estimate more precise.'},
 {title:'Collider bias in action', who:'amara', mood:'surprised', ask:'Show me how selecting on a common effect fakes a relationship.',
  task:'<p>Two unrelated traits both raise the chance of being referred. Look at the correlation among referred students only.</p>',
  starter:String.raw`
set.seed(12)
anxiety <- rnorm(5000); grades <- rnorm(5000)
referred <- (anxiety + grades + rnorm(5000)) > 1.5
r_all <- cor(anxiety, grades)
r_referred <- cor(anxiety[___], grades[referred])
round(c(everyone = r_all, referred_only = r_referred), 3)
`, solution:String.raw`
set.seed(12)
anxiety <- rnorm(5000); grades <- rnorm(5000)
referred <- (anxiety + grades + rnorm(5000)) > 1.5
r_all <- cor(anxiety, grades)
r_referred <- cor(anxiety[referred], grades[referred])
round(c(everyone = r_all, referred_only = r_referred), 3)
`, check:String.raw`
if (!exists("r_referred") || r_referred > -0.2) "Select referred students in both vectors." else TRUE
`, hint:'Index both by <code>referred</code>.', win:'Unrelated overall, negatively related among the referred: a fake relationship created by selection.', data:false}
],
//@@end
//@@comic
comic:[{"cap": "The big question behind every study.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "Does CRMHL REDUCE stigma? Does seeing a counselor IMPROVE wellbeing? Those are causal questions.", "x": 85}, {"who": "linh", "mood": "think", "say": "And the same correlation can come from causation, confounding or selection.", "x": 240, "flip": true}]}, {"cap": "Potential outcomes (Neyman, Rubin).", "w": 2, "board": "<p>For each student: Y<sub>i</sub>(1) with the program, Y<sub>i</sub>(0) without. Individual effect: Y<sub>i</sub>(1) − Y<sub>i</sub>(0).\n<div class=\"math-box\">$$\\text{ATE} = E[Y(1) - Y(0)]$$</div></p>", "bg": "#ffffff"}, {"bg": "class", "w": 2, "sfx": "?!", "chars": [{"who": "mateo", "mood": "surprised", "say": "But each student only lives one version!", "x": 85}, {"who": "amara", "mood": "think", "say": "The fundamental problem of causal inference. The other outcome is a counterfactual: a missing-data problem.", "x": 240, "flip": true}]}, {"pic": 0, "w": 2}, {"cap": "Why simple comparisons can fail.", "w": 2, "board": "<div class=\"math-box\">$$E[Y \\mid T{=}1] - E[Y \\mid T{=}0] = \\text{ATT} + \\underbrace{E[Y(0) \\mid T{=}1] - E[Y(0) \\mid T{=}0]}_{\\text{selection bias}}$$</div>\nRandomization makes treatment independent of potential outcomes: selection bias = 0 on average. Groups are <b>exchangeable</b>.", "bg": "#ffffff"}, {"cap": "Causal diagrams (DAGs, Pearl): three building blocks.", "w": 2, "board": "<ul><li><b>Confounder</b> (fork) A ← C → B: adjust for C to block the backdoor path</li><li><b>Mediator</b> (chain) A → M → B: don't adjust if you want the total effect</li><li><b>Collider</b> A → K ← B: adjusting or selecting on K OPENS a fake path</li></ul>", "bg": "#ffffff"}, {"cap": "Collider bias in the wild.", "bg": "class", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Studying only REFERRED students is hidden collider adjustment. Same with patterns that appear only among hospitalized patients or admitted students.", "x": 160}]}, {"cap": "The backdoor criterion.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "Adjust for a set that blocks every backdoor path and contains no descendants of the treatment. Not \"control for everything.\" Control for the right things.", "x": 160}]}, {"cap": "How big the bias gets.", "w": 2, "board": "<div class=\"math-box\">$$\\hat{\\beta}_{\\text{naive}} = \\beta_{X \\to Y} + \\frac{\\text{cov}(X, C)}{\\text{var}(X)}\\,\\beta_{C \\to Y}$$</div>\ncov(X, C) = −0.7, var(X) = 0.98, β<sub>C→Y</sub> = 1: bias ≈ −0.71.", "bg": "#ffffff"}, {"cap": "Observational data: assumptions and methods.", "w": 2, "board": "<p>Need <b>no unmeasured confounding</b> and <b>positivity</b> (overlap). Then: regression adjustment; <b>propensity scores</b> e(x) = P(T = 1 | X), matched or weighted by 1/e (treated) and 1/(1 − e) (untreated); <b>doubly robust</b> methods, right if either model is.</p>", "bg": "#ffffff"}, {"cap": "The R lab.", "bg": "class", "boardText": "true workshop effect = 0.50", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "Low-stigma, supported students attend more. Naive comparison: 0.78!", "x": 85}, {"who": "linh", "mood": "happy", "say": "Adjusted by regression: 0.47. Inverse probability weighting: 0.49. Close to the truth!", "x": 240, "flip": true}]}, {"bg": "office", "w": 2, "sfx": "BAD", "chars": [{"who": "rivera", "mood": "worried", "say": "Adjusting for something measured after treatment, like post-program literacy, or a consequence of both, can create bias where there was none.", "x": 160}]}, {"bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "And confounders nobody measured?", "x": 85}, {"who": "linh", "mood": "think", "say": "Sensitivity analysis: how strong would one have to be to explain the result away?", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Draw the arrows first. Randomize when you can. Adjust for the right things when you can't.", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Neighborhood income affects both tutoring use and test scores. Neighborhood income is a:',o:['Mediator','Confounder','Collider'],a:1,w:'It causes both the exposure and the outcome, opening a backdoor path.'},
 {q:'You study only students who were referred to the counselor, and referral depends on both stress and grades. This risks:',o:['Confounding','Collider bias','Measurement error'],a:1,w:'Selecting on a common effect induces a spurious association between its causes.'},
 {q:'Why does randomization support causal claims?',o:['It increases n','It makes treatment independent of all potential outcomes','It removes measurement error'],a:1,w:'Random assignment makes the groups exchangeable, measured traits and unmeasured ones alike.'}],
derive:`<p><b>Deriving omitted-variable bias.</b> Suppose the true model is</p>
<div class="math-box" data-say="The true model: the outcome depends on the exposure with effect beta and on the confounder with effect gamma, plus an error unrelated to the exposure.">$$Y = \\beta X + \\gamma C + \\varepsilon, \\qquad \\text{Cov}(X, \\varepsilon) = 0$$</div>
<p>but we regress \\(Y\\) on \\(X\\) alone. The fitted slope estimates \\(\\text{Cov}(X, Y)/\\text{Var}(X)\\) (Chapter 7.2). Substitute the true model and use bilinearity of covariance:</p>
<div class="math-box" data-say="Regressing Y on X alone estimates beta plus gamma times the covariance of X and C over the variance of X: the omitted-variable bias.">$$\\frac{\\text{Cov}(X, \\beta X + \\gamma C + \\varepsilon)}{\\text{Var}(X)} = \\frac{\\beta\\,\\text{Var}(X) + \\gamma\\,\\text{Cov}(X, C)}{\\text{Var}(X)} = \\beta + \\gamma\\,\\frac{\\text{Cov}(X, C)}{\\text{Var}(X)}$$</div>
<p>The bias is the confounder's effect on the outcome (\\(\\gamma\\)) times the slope from regressing the confounder on the exposure. It vanishes only if \\(C\\) doesn't affect \\(Y\\) or isn't related to \\(X\\). It can even flip the sign: in the simulation, \\(\\beta = 0.3\\), \\(\\gamma = 1\\) and \\(\\text{Cov}(X,C)/\\text{Var}(X) = -0.7/0.98\\), so the naive slope is about \\(0.3 - 0.71 = -0.41\\).</p>
<p><b>Why adjusting for a collider hurts.</b> Referral depends on both counseling and wellbeing. Among students with the same referral status, high counseling implies lower wellbeing (and vice versa) to "explain" that status, creating an association that isn't causal. In regression, including the collider induces a correlation between \\(X\\) and the error term, violating the condition the derivation above relies on.</p>`,
defend:[
{q:`Why did you adjust for family support?`,a:`It plausibly affects both counseling use and wellbeing, so it's a confounder that opens a backdoor path. By the omitted-variable bias formula, leaving it out biases the estimate by γ·Cov(X,C)/Var(X). I chose the adjustment set from a causal diagram drawn before analysis.`},
{q:`Why not adjust for every variable you measured?`,a:`Adjusting for mediators removes part of the effect I'm trying to estimate, and adjusting for colliders (or their descendants) creates bias. The adjustment set should block backdoor paths without conditioning on consequences of the exposure.`},
{q:`Your study is observational. Can you use causal language?`,a:`Only with explicit assumptions: no unmeasured confounding given my adjustment set, correct model specification and positivity. I'd state those assumptions, use cautious language ("consistent with an effect of…"), and report a sensitivity analysis such as an E-value for how strong unmeasured confounding would need to be to explain the result.`}],
read:'Hernán & Robins, <a href="https://miguelhernan.org/whatifbook">Causal Inference: What If</a>, Part I (Chapters 1–10).',
next:['12.5 Bayesian thinking','12-5-bayesian.html']
});
