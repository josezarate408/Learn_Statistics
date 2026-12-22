Lesson({
id:'12.2', level:12, topic:'Missing data and multiple imputation', title:'Missing data and multiple imputation',
question:'When does dropping incomplete cases bias my results?',
intro:`<p>Two hundred students answered a stress survey, but some skipped the stress items. Whether dropping those students is harmless depends on <i>why</i> the answers are missing. You can choose the reason below, because in a simulation you know the true answers.</p>`,
predict:{q:'students with the highest stress are the ones who skip the stress items. The average of the students who answered will be:', options:['About right','Too low','Too high'], answer:1,
 go:'Try each missingness mechanism and compare the complete-case mean with the true mean.',
 reveal:'When missingness depends on the missing value itself (MNAR), the students left in the data are systematically less stressed, so the complete-case mean is too low. Under MCAR it\'s unbiased, and under MAR it\'s biased but fixable if you use the variable that predicts missingness.'},
lab(el,A){
 const st=A.state; st.m=st.m||'MCAR'; st.f=st.f??30; st.tried=st.tried||{};
 const r=A.S.rng(63), N=200, gpa=A.S.rnorms(r,N), stress=gpa.map(g=>50-6*g+A.S.rnorm(r,0,8)), u=Array.from({length:N},()=>r());
 const svg=A.svg(el,220,'Observed vs. missing stress scores');
 const set=A.stats(el,[{id:'t',label:'True mean (all 200)'},{id:'cc',label:'Complete-case mean',color:'var(--a)'},{id:'bias',label:'Bias',color:'var(--bad)'}]);
 const miss=()=>{const f=st.f/100,rank=v=>{const s=A.S.sorted(v);return v.map(x=>s.indexOf(x)/(N-1))};
  if(st.m==='MCAR')return u.map(x=>x<f);
  const key=st.m==='MAR'?rank(gpa.map(g=>-g)):rank(stress);return key.map((k,i)=>u[i]<Math.min(1,2*f*k*0.9+0.1*f));};
 const draw=w=>{const ms=miss(),h=A.D.hist(stress,{lo:10,hi:90,bins:32,w,h:220,color:'var(--mute)',op:.3}),o=A.D.hist(stress.filter((v,i)=>!ms[i]),{lo:10,hi:90,bins:32,w,h:220,color:'var(--b)',ymax:Math.max(...h.counts)});
  const tm=A.S.mean(stress),cm=A.S.mean(stress.filter((v,i)=>!ms[i]));
  svg.innerHTML=h.svg+o.svg+A.D.axis(h.x,10,90,10,h.base,w,'stress score')+A.D.vline(h.x(tm),18,h.base,'var(--ink)','true',true,14)+A.D.vline(h.x(cm),34,h.base,'var(--a)','observed',false,30);
  set('t',tm.toFixed(1));set('cc',cm.toFixed(1));set('bias',(cm-tm).toFixed(1));};
 const re=A.resize(svg,draw);
 el.insertAdjacentHTML('beforeend','<p class="small mute">Gray: everyone. Blue: students whose answers you have.</p>');
 const b=A.div(el,'btns'),bs={};
 const lab={MCAR:'MCAR: random',MAR:'MAR: low GPA skips',MNAR:'MNAR: high stress skips'};
 Object.keys(lab).forEach(k=>{bs[k]=A.button(b,lab[k],()=>{st.m=k;st.tried[k]=1;A.save();Object.entries(bs).forEach(([kk,v])=>v.setAttribute('aria-pressed',kk===k));re();if(st.tried.MNAR&&Object.keys(st.tried).length>=2)A.done();else A.say('Try another mechanism, including MNAR.')})});
 Object.entries(bs).forEach(([kk,v])=>v.setAttribute('aria-pressed',kk===st.m));
 A.slider(el,{id:'f',label:'Share missing',min:5,max:60,step:5,value:st.f,fmt:v=>v+'%',on:v=>{st.f=v;A.save();re()}});
},
mathTitle:'Three mechanisms, and multiple imputation',
math:`<p>Let \\(R\\) indicate whether a value is missing. The three mechanisms (Rubin's classification) differ in what \\(R\\) depends on:</p>
<ul class="steps"><li><b>MCAR</b> (missing completely at random): \\(P(R)\\) depends on nothing. Complete-case analysis is unbiased, just less precise.</li>
<li><b>MAR</b> (missing at random): \\(P(R)\\) depends only on <i>observed</i> variables, such as GPA. Methods that use those variables can remove the bias.</li>
<li><b>MNAR</b> (missing not at random): \\(P(R)\\) depends on the missing value itself. No method fully fixes this without assumptions you can't test; use sensitivity analyses.</li></ul>
<h3>Multiple imputation</h3>
<ol class="steps"><li>Fill in each missing value \\(m\\) times (say 20) with plausible draws from a model that predicts it from other variables, including random noise.</li>
<li>Analyze each completed dataset the usual way.</li>
<li>Pool the results with <b>Rubin's rules</b>:
<div class="math-box" data-say="Rubin's rules: the pooled estimate is the average of the m imputed estimates; the total variance is the average within-imputation variance plus (1 + 1/m) times the between-imputation variance.">$$\\bar{Q} = \\frac{1}{m}\\sum_{k=1}^{m}\\hat{Q}_k, \\qquad T = \\bar{U} + \\left(1 + \\frac{1}{m}\\right)B$$</div>
where \\(\\bar{U}\\) is the average within-imputation variance and \\(B\\) is the variance of the estimates across imputations. The \\(B\\) term carries your uncertainty about the missing values.</li></ol>
<p>Single mean imputation (replacing NA with the average) shrinks variance and distorts relationships. Avoid it.</p>`,
r:{code:String.raw`
library(mice)
set.seed(63)
n <- 200
gpa    <- rnorm(n)
stress <- 50 - 6 * gpa + rnorm(n, 0, 8)
true_mean <- mean(stress)

# MAR: students with lower GPA are more likely to skip the stress items
stress_obs <- ifelse(runif(n) < plogis(-1 - 1.5 * gpa), NA, stress)
mean(is.na(stress_obs))                       # share missing

dat <- data.frame(gpa, stress = stress_obs)
imp <- mice(dat, m = 20, method = "norm", printFlag = FALSE)
fit <- with(imp, lm(stress ~ 1))

round(c(truth         = true_mean,
        complete_case = mean(stress_obs, na.rm = TRUE),
        imputed       = summary(pool(fit))$estimate), 2)
`, pkgs:['mice'], expected:""},
rIntro:'This lesson uses the <code>mice</code> package. On the website, the first run installs it, which can take a minute.',
task:'Change the missingness to depend on <code>stress</code> itself (MNAR): replace <code>-1.5 * gpa</code> with <code>0.1 * (stress - 50)</code>. Can imputation using GPA fully recover the truth?',
symbols:[
[/(?<![A-Za-z\\])m(?![A-Za-z])/,'m','m: the number of imputed datasets'],
[/\\hat\{Q\}/,'\\hat{Q}_k','the estimate from imputed dataset k'],
[/\\bar\{Q\}/,'\\bar{Q}','the pooled estimate (average across imputations)'],
[/\\bar\{U\}/,'\\bar{U}','the average within-imputation variance (ordinary sampling variance)'],
[/(?<![A-Za-z\\])B(?![A-Za-z])/,'B','B: the between-imputation variance, how much estimates differ across imputations'],
[/(?<![A-Za-z\\])T(?![A-Za-z])/,'T','T: the total variance of the pooled estimate'],
[/Y_\{/,'Y_{\\text{mis}}','the missing values',1],
[/(?<![A-Za-z\\])Q(?![A-Za-z])/,'Q','Q: the quantity you\'re estimating (a mean, a coefficient)'],
],
terms:[['MCAR','Missing completely at random: missingness unrelated to any data.'],['MAR','Missing at random: missingness explained by observed variables.'],['MNAR','Missing not at random: missingness depends on the missing values themselves.'],['Multiple imputation','Filling in missing values several times with plausible draws, then pooling results.'],['FIML','Full information maximum likelihood: estimating models from all available data without imputing.'],['Auxiliary variable','A variable included to make MAR more plausible.']],
r2:{title:'Multiple imputation for the CRMHL help-seeking outcome', data:'school_survey.csv', pkgs:['dplyr','mice','ggplot2'],
intro:`<p>Help-seeking intention is missing for 65 students (11%). You'll study who is missing, run the complete-case analysis R does by default, then impute the missing values 20 times with <b>mice</b>, analyze each completed dataset, and pool the results with Rubin's rules, by hand and with <code>pool()</code>.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
suppressPackageStartupMessages(library(mice))
survey <- read.csv("school_survey.csv") |>
  mutate(condition = factor(condition, levels = c("control", "CRMHL")))
dat <- survey |>
  select(condition, grade, first_gen, family_support, stigma_pre, mhl_pre,
         stigma_post, mhl_post, help_intent)

# 1. How much is missing, and in what patterns?
colSums(is.na(dat))
md.pattern(dat, plot = FALSE)

# 2. Does missingness on help_intent depend on observed variables?
miss_model <- glm(is.na(help_intent) ~ condition + stigma_pre + mhl_pre + first_gen,
                  family = binomial, data = dat)
round(summary(miss_model)$coefficients, 3)

# 3. Complete-case analysis (R's default)
cc <- lm(help_intent ~ condition + stigma_pre, data = dat)
round(summary(cc)$coefficients[2, ], 3)
nobs(cc)

# 4. Multiple imputation: 20 datasets, predictive mean matching
imp <- mice(dat, m = 20, method = "pmm", seed = 408, printFlag = FALSE)
fits <- with(imp, lm(help_intent ~ condition + stigma_pre))
pooled <- summary(pool(fits))
pooled[, c("term", "estimate", "std.error", "p.value")] |>
  mutate(across(where(is.numeric), ~ round(.x, 3)))

# 5. Rubin's rules by hand for the condition effect
est <- sapply(fits$analyses, function(f) coef(f)[["conditionCRMHL"]])
se2 <- sapply(fits$analyses, function(f) vcov(f)["conditionCRMHL", "conditionCRMHL"])
m <- length(est)
W <- mean(se2)                 # within-imputation variance
B <- var(est)                  # between-imputation variance
Tvar <- W + (1 + 1 / m) * B    # total variance
round(c(pooled_estimate = mean(est), W = W, B = B, total_SE = sqrt(Tvar),
        fraction_missing_info = (1 + 1 / m) * B / Tvar), 4)

# 6. Check: imputed values should look plausible next to observed ones
round(rbind(observed = summary(dat$help_intent[!is.na(dat$help_intent)]),
            imputed  = summary(unlist(imp$imp$help_intent))), 2)


# 7. Observed vs imputed values, side by side
library(ggplot2)
plot_df <- data.frame(value = c(dat$help_intent[!is.na(dat$help_intent)], unlist(imp$imp$help_intent)),
                      source = rep(c("observed", "imputed (20 datasets)"),
                                   c(sum(!is.na(dat$help_intent)), length(unlist(imp$imp$help_intent)))))
ggplot(plot_df, aes(x = value, fill = source)) +
  geom_bar(aes(y = after_stat(prop), group = source), position = "dodge") +
  scale_fill_manual(values = c("#c2185b", "grey60")) +
  labs(x = "Help-seeking intention (1-7)", y = "Proportion", fill = NULL,
       title = "Imputed values should look like plausible observed values") +
  theme_minimal(base_size = 14)
`, expected2:"", plots:[],
task:'Re-impute with <code>m = 5</code> and then <code>m = 50</code>. How much does the pooled standard error change? Why do modern guidelines suggest m at least as large as the percentage of incomplete cases?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const ests=[R.int(50,65),R.int(50,65),R.int(50,65),R.int(50,65),R.int(50,65)].map(x=>x/100);return{q:`<p>Five imputed datasets give these estimates of a program effect. What is the pooled estimate under Rubin's rules? Give three decimals.</p><pre class="out">${ests.join(', ')}</pre>`,a:+S.mean(ests).toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${S.mean(ests).toFixed(3)}.</b> The pooled estimate is simply the mean of the m estimates: ${S.sum(ests).toFixed(2)}/5 = ${S.mean(ests).toFixed(3)}.`}}
 if(t===1){const W=+(R.int(80,150)/10000).toFixed(4),B=+(R.int(5,60)/10000).toFixed(4),m=R.pick([5,10,20]),T=W+(1+1/m)*B;return{q:`<p>Within-imputation variance W = ${W}, between-imputation variance B = ${B}, m = ${m}. What is the pooled <b>standard error</b>? Give three decimals.</p>`,a:+Math.sqrt(T).toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${Math.sqrt(T).toFixed(3)}.</b> T = W + (1 + 1/m)B = ${W} + ${(1+1/m).toFixed(3)} × ${B} = ${T.toFixed(5)}; SE = √T = ${Math.sqrt(T).toFixed(3)}. The (1 + 1/m) factor accounts for using a finite number of imputations.`}}
 if(t===2){const W=+(R.int(80,150)/10000).toFixed(4),B=+(R.int(5,60)/10000).toFixed(4),m=20,T=W+(1+1/m)*B,f=(1+1/m)*B/T;return{q:`<p>W = ${W}, B = ${B}, m = ${m}. What is the approximate <b>fraction of missing information</b>, (1 + 1/m)B/T? Give three decimals.</p>`,a:+f.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${f.toFixed(3)}.</b> T = ${W} + 1.05 × ${B} = ${T.toFixed(5)}; (1.05 × ${B})/${T.toFixed(5)} = ${f.toFixed(3)}. About ${(100*f).toFixed(0)}% of the uncertainty about this estimate comes from the missing data.`}}
 const sc=R.int(0,2),txt=['Replace each missing score with the variable\'s mean.','Analyze only students with complete data, when missingness is MAR and depends on baseline stigma.','Impute 20 datasets with a model that includes condition, baseline scores and the outcome, then pool with Rubin\'s rules.'],ans=[1,1,0];return{q:`<p>Under MAR, is this approach generally valid (unbiased with honest standard errors)?</p><p>${txt[sc]}</p>`,choices:['Valid','Not valid'],a:ans[sc],sol:`<b>${['Not valid','Not valid','Valid'][sc]}.</b> ${['Mean imputation shrinks variance and correlations and treats guesses as data, so SEs are too small.','Complete-case analysis can be biased under MAR when missingness relates to the outcome model\'s variables in a way not captured by the covariates; it also wastes data.','Multiple imputation with a rich, compatible imputation model is valid under MAR and propagates the uncertainty of imputation.'][sc]}`};
},
chapterTitle:'Missing data: modern methods that make honest use of incomplete data',
chapter:`<p>Chapter 0.7 introduced missing data: the three mechanisms (MCAR, MAR, MNAR), why missingness can bias results, and how to explore it. This chapter covers what to do about it. For decades the standard responses were to delete incomplete cases or fill in a single best guess. Both are usually wrong. The two modern methods, <b>multiple imputation</b> and <b>full-information maximum likelihood</b>, give unbiased results under MAR with honest standard errors, and they're now expected by journals and reviewers.</p>

<h3>Why the old methods fail</h3>
<ul class="steps">
<li><b>Listwise deletion</b> (complete-case analysis) drops every case missing any variable. It's unbiased under MCAR, but loses power, often substantially when several variables each have some missingness. Under MAR it can be biased: if students with high baseline stigma are more likely to skip the post-test, the completers are a selected group.</li>
<li><b>Pairwise deletion</b> uses different subsets for different statistics, which can produce inconsistent results (such as correlation matrices that are mathematically impossible).</li>
<li><b>Mean imputation</b> replaces each missing value with the variable's mean. It artificially shrinks the variance, weakens correlations, and treats invented values as real data, so standard errors are too small.</li>
<li><b>Single regression imputation</b> fills in predicted values. Better, but the imputed values fall exactly on the regression line, overstating relationships, and the analysis still treats them as known.</li>
<li><b>Last observation carried forward</b>, common in longitudinal studies, assumes nothing changed after dropout, which is rarely plausible.</li>
</ul>
<p>The core problem with single imputation is that it ignores uncertainty: we don't know the missing values, and the analysis should reflect that.</p>

<h3>Multiple imputation</h3>
<p><b>Multiple imputation</b> (MI), developed by Donald Rubin (1987), handles that uncertainty directly. It has three steps:</p>
<ol class="steps">
<li><b>Impute:</b> create m completed datasets. In each, every missing value is replaced by a draw from its predicted distribution given the observed data, including random noise and uncertainty about the imputation model's parameters. The imputed values differ across datasets, reflecting what we don't know.</li>
<li><b>Analyze:</b> run the planned analysis, such as the regression of help-seeking intention on condition, separately in each dataset.</li>
<li><b>Pool:</b> combine the m results with <b>Rubin's rules</b>.</li>
</ol>
<p>Rubin's rules average the estimates and combine two sources of variance. With estimates \\(\\hat{\\theta}_1, \\dots, \\hat{\\theta}_m\\) and their squared standard errors,</p>
<p>\\(\\bar{\\theta} = \\dfrac{1}{m}\\sum \\hat{\\theta}_k, \\qquad W = \\dfrac{1}{m}\\sum SE_k^2, \\qquad B = \\dfrac{1}{m-1}\\sum (\\hat{\\theta}_k - \\bar{\\theta})^2\\)</p>
<p>\\(T = W + \\left(1 + \\dfrac{1}{m}\\right)B\\)</p>
<p>W is the ordinary sampling variance, averaged across datasets. B is the extra variance caused by not knowing the missing values: if imputations differ a lot, B is large. The pooled standard error is √T, and the share of T due to B estimates the <b>fraction of missing information</b> for that parameter.</p>
<div class="example"><b>Worked example</b>In the case study, the complete-case regression of help-seeking intention on condition and baseline stigma uses 535 students and estimates the program effect at 0.57 points (SE 0.107). Multiple imputation with 20 datasets uses all 600 students and estimates 0.59 (SE about 0.108; about 12% of the information about this estimate was lost to missing data). Here the two agree closely, because missingness was only weakly related to the observed variables. That's reassuring, but you only know it by doing the imputation.</div>

<h3>Building a good imputation model</h3>
<ul class="steps">
<li><b>Include the outcome and every variable in the analysis model,</b> including interactions you plan to test. Leaving the outcome out of the imputation model biases its relationships with the predictors toward zero.</li>
<li><b>Add auxiliary variables</b> that predict missingness or the missing values, such as baseline scores and demographics. They make MAR more plausible and recover information.</li>
<li><b>Respect variable types.</b> <b>MICE</b> (multivariate imputation by chained equations) imputes each variable with its own model in turn, cycling until stable. <b>Predictive mean matching</b> (PMM), the default for numbers, fills each gap with an observed value from a student with a similar prediction, so imputations stay realistic (no 7.3 on a 1-to-7 scale).</li>
<li><b>Respect the design.</b> For clustered data, include school indicators or use multilevel imputation, or the imputations will understate school differences.</li>
<li><b>Use enough imputations.</b> Older advice said m = 5. Modern guidance suggests m at least equal to the percentage of incomplete cases (White, Royston &amp; Wood, 2011), so 20 or more is common.</li>
<li><b>Check the imputations:</b> compare the distributions of observed and imputed values, and check convergence with trace plots.</li>
</ul>

<h3>Full-information maximum likelihood</h3>
<p>The alternative, <b>FIML</b>, doesn't fill in values. It estimates the model's parameters using all the observed data for every case, through a likelihood that uses each student's available information. Under MAR it gives unbiased estimates with correct standard errors in a single step. It's the default in structural equation software such as lavaan (<code>missing = "fiml"</code>) and is natural for SEM and growth models. Multilevel models with a missing outcome (but complete predictors) handle it the same way automatically. MI is more flexible for missing predictors, categorical variables and complex analyses; FIML is simpler when the software supports it. Both rest on MAR.</p>

<h3>When MAR is doubtful: sensitivity analysis</h3>
<p>MAR can't be verified from the data. If missingness might depend on the missing values themselves (MNAR), for example if students whose stigma rose avoided the post-test, no standard method is unbiased. <b>Sensitivity analyses</b> ask how much the conclusions would change under plausible MNAR departures. The <b>delta-adjustment</b> approach is simple: shift the imputed values for one group by an amount δ (say, 0.2 or 0.5 points of worse stigma) and see how large δ must be to change the conclusion. If only an implausibly large shift overturns the result, it's robust.</p>
<div class="warn"><b>Common mistake</b>Imputing and then reporting the analysis of a single imputed dataset, or averaging the imputed datasets into one and analyzing that. Both discard the between-imputation variance and make standard errors too small. Always analyze each dataset and pool.</div>

<div class="research"><b>In research</b>For a CRMHL trial, specify the missing-data approach in the preregistration: the primary analysis (often MI or FIML under MAR, with school structure in the imputation model), the auxiliary variables, and a sensitivity analysis for MNAR. Report the amount of missing data by condition and variable, how it was handled, the number of imputations, and whether complete-case results differ. Differential missingness by language group deserves attention as an equity issue in itself.</div>

<div class="summary"><b>Summary</b><ul>
<li>Listwise deletion loses power and can be biased under MAR; mean and single imputation understate uncertainty.</li>
<li>Multiple imputation creates m plausible datasets, analyzes each, and pools with Rubin's rules.</li>
<li>Total variance T = W + (1 + 1/m)B combines sampling and imputation uncertainty.</li>
<li>Imputation models need the outcome, all analysis variables, auxiliary variables and the design structure.</li>
<li>Use 20 or more imputations and check imputed values against observed ones.</li>
<li>FIML gives equivalent results in one step where software supports it.</li>
<li>Both assume MAR; use sensitivity analyses for plausible MNAR scenarios.</li></ul></div>`,
//@@story
story:{title:'Episode 41: The holes in the data', panels:[
 {bg:'office', chars:[{who:'linh', x:85, mood:'worried', pose:'clipboard', say:'36 students have no post-test, and some skipped the intention question.'},{who:'mateo', x:240, mood:'think', flip:true, say:'Just fill in the average!'}]},
 {bg:'class', board:'mean imputation → fake certainty', chars:[{who:'linh', x:85, mood:'think', pose:'point', say:'That shrinks the spread and pretends we know things we don\'t.'},{who:'mateo', x:240, mood:'surprised', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'First ask WHY they\'re missing. Then use multiple imputation.'},{who:'amara', x:240, mood:'smile', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Missing data are information. Who is missing tells you how to handle it.'}]}
]},
pictures:[
 {at:'Multiple imputation</h3>', tip:'Multiple imputation fills each hole several different plausible ways, analyzes each version, and pools the results, so the uncertainty stays honest.'}
],
challenges:[
 {title:'Count the holes', who:'linh', mood:'worried', ask:'How many values are missing in each column?',
  task:'<p><code>is.na()</code> makes TRUE/FALSE; <code>colSums()</code> counts the TRUEs per column.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
n_missing <- colSums(___(survey))
n_missing[n_missing > 0]
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
n_missing <- colSums(is.na(survey))
n_missing[n_missing > 0]
`, check:String.raw`
if (!exists("n_missing") || n_missing[["stigma_post"]] != 36) "Use is.na() inside colSums()." else TRUE
`, hint:'The function that detects NA is <code>is.na</code>.', win:'Now you know where the holes are.'},
 {title:'Why mean imputation lies', who:'mateo', mood:'surprised', ask:'What happens to the SD if I fill holes with the mean?',
  task:'<p>Fill missing intentions with the mean, then compare the SDs.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
x <- survey$help_intent
filled <- ifelse(is.na(x), mean(x, na.rm = TRUE), ___)
round(c(sd_observed = sd(x, na.rm = TRUE), sd_mean_filled = sd(filled)), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
x <- survey$help_intent
filled <- ifelse(is.na(x), mean(x, na.rm = TRUE), x)
round(c(sd_observed = sd(x, na.rm = TRUE), sd_mean_filled = sd(filled)), 3)
`, check:String.raw`
if (!exists("filled") || any(is.na(filled)) || length(filled) != 600) "Keep the observed values: the third argument is x." else TRUE
`, hint:'When a value isn\'t missing, keep it: <code>x</code>.', win:'The SD shrinks: mean imputation fakes certainty.'},
 {title:'Who is missing?', who:'rivera', mood:'think', ask:'Does dropout depend on condition or baseline stigma?',
  task:'<p>Model "is missing" with logistic regression on things we observed for everyone.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
survey$missing_post <- is.na(survey$stigma_post)
fit <- glm(missing_post ~ condition + stigma_pre, family = ___, data = survey)
round(summary(fit)$coefficients, 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
survey$missing_post <- is.na(survey$stigma_post)
fit <- glm(missing_post ~ condition + stigma_pre, family = binomial, data = survey)
round(summary(fit)$coefficients, 3)
`, check:String.raw`
if (!exists("fit") || !inherits(fit, "glm") || fit$family$family != "binomial") "Use family = binomial." else TRUE
`, hint:'Yes/no outcome: <code>binomial</code>.', win:'If baseline variables predict missingness, data are probably not "missing completely at random." Include those variables in the imputation model.'}
],
//@@end
//@@comic
comic:[{"cap": "65 students are missing help-seeking intention.", "bg": "office", "w": 2, "chars": [{"who": "linh", "mood": "think", "say": "Just drop them? Or fill in the average?", "x": 85}, {"who": "rivera", "mood": "worried", "say": "Both are usually wrong. Let's see why, and what works.", "x": 240, "flip": true}]}, {"cap": "Recap: Rubin's mechanisms (R = \"is missing\").", "w": 2, "board": "<ul><li><b>MCAR</b>: P(R) depends on nothing. Complete cases unbiased, just less precise.</li><li><b>MAR</b>: depends only on observed variables. Methods using them remove the bias.</li><li><b>MNAR</b>: depends on the missing value itself. Only sensitivity analyses help.</li></ul>", "bg": "#ffffff"}, {"cap": "Why the old methods fail.", "w": 2, "board": "<ul><li><b>Listwise deletion</b>: loses power; biased under MAR</li><li><b>Pairwise</b>: inconsistent, even impossible correlation matrices</li><li><b>Mean imputation</b>: shrinks variance, weakens correlations, SEs too small</li><li><b>Regression imputation</b>: values sit exactly on the line</li><li><b>Last observation carried forward</b>: assumes nothing changed</li></ul>", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "What's the core problem?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "smile", "say": "Single imputation pretends we KNOW the missing values.", "x": 160}]}, {"cap": "Multiple imputation (Rubin, 1987).", "w": 2, "board": "<ol><li><b>Impute</b> m datasets, each with random draws for every gap.</li><li><b>Analyze</b> each one as planned.</li><li><b>Pool</b> with Rubin's rules.</li></ol>", "bg": "#ffffff"}, {"cap": "Rubin's rules.", "w": 2, "board": "<div class=\"math-box\">$$\\bar{\\theta} = \\frac{1}{m}\\sum \\hat{\\theta}_k, \\quad W = \\frac{1}{m}\\sum SE_k^2, \\quad B = \\frac{1}{m-1}\\sum (\\hat{\\theta}_k - \\bar{\\theta})^2$$</div>\n<div class=\"math-box\">$$T = W + \\left(1 + \\frac{1}{m}\\right)B$$</div>\nW: ordinary sampling variance. B: extra variance from not knowing the missing values (the law of total variance). Pooled SE = √T.", "bg": "#ffffff"}, {"cap": "Our data.", "bg": "class", "boardText": "535 vs 600 students", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "Complete cases: program effect 0.57 (SE 0.107). MI with 20 datasets, all 600: 0.59 (SE about 0.108).", "x": 85}, {"who": "linh", "mood": "think", "say": "About 12% of the information was lost. They agree, but you only know by doing it!", "x": 240, "flip": true}]}, {"cap": "A good imputation model.", "w": 2, "board": "<ul><li>Include the outcome and every analysis variable (and interactions)</li><li>Add auxiliary variables that predict missingness</li><li>MICE with predictive mean matching: realistic values</li><li>Respect clustering (school indicators or multilevel imputation)</li><li>m ≥ % incomplete cases, often 20+; check trace plots</li></ul>", "bg": "#ffffff"}, {"cap": "Full-information maximum likelihood.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "FIML fills in nothing. It uses every student's available data in the likelihood. Unbiased under MAR in one step: lavaan's missing = \"fiml\".", "x": 160}]}, {"cap": "When MAR is doubtful: delta adjustment.", "w": 2, "board": "<p>Shift imputed values for one group by δ (say 0.2 or 0.5 points worse) and see how big δ must be to change the conclusion. Only an implausible δ overturns it? Robust.</p>", "bg": "#ffffff"}, {"bg": "class", "w": 2, "sfx": "NO!", "chars": [{"who": "amara", "mood": "worried", "say": "Analyzing just ONE imputed dataset, or averaging them into one, throws away B. SEs come out too small!", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Don't pretend you know missing values. Impute many times, or use FIML!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'A server error randomly deleted 10% of responses. This is:',o:['MCAR','MAR','MNAR'],a:0,w:'Missingness unrelated to any variable is MCAR.'},
 {q:'Under MAR, complete-case analysis is:',o:['Always unbiased','Potentially biased, but fixable using the observed predictors of missingness','Impossible to correct'],a:1,w:'Multiple imputation or full-information maximum likelihood can use observed variables to correct MAR bias.'},
 {q:'Why is replacing missing values with the mean a poor choice?',o:['It\'s too slow','It understates variability and weakens relationships','It changes the mean'],a:1,w:'Every imputed value sits exactly at the mean, which shrinks the SD and correlations.'}],
derive:`<p><b>Where Rubin's rules come from.</b> The <b>law of total variance</b> splits the uncertainty in an estimate \\(Q\\) into two parts, conditioning on the missing values \\(Y_{\\text{mis}}\\):</p>
<div class="math-box" data-say="The law of total variance: total uncertainty equals ordinary sampling variance plus extra variance from not knowing the missing values.">$$\\text{Var}(Q) = \\underbrace{E\\big[\\text{Var}(Q \\mid Y_{\\text{mis}})\\big]}_{\\text{ordinary sampling variance}} + \\underbrace{\\text{Var}\\big(E[Q \\mid Y_{\\text{mis}}]\\big)}_{\\text{uncertainty about the missing values}}$$</div>
<p>With \\(m\\) imputed datasets, the first term is estimated by the average within-imputation variance \\(\\bar{U}\\), and the second by the between-imputation variance \\(B\\) of the \\(m\\) estimates. Because \\(B\\) is computed from only \\(m\\) draws, it's inflated by \\((1 + 1/m)\\):</p>
<div class="math-box" data-say="Total variance equals the average within-imputation variance plus the between-imputation variance, inflated by 1 + 1/m.">$$T = \\bar{U} + \\left(1 + \\frac{1}{m}\\right)B$$</div>
<p>Single imputation drops the \\(B\\) term entirely, which is why it gives standard errors that are too small.</p>
<p><b>Why complete cases are unbiased under MCAR.</b> If missingness is independent of all data, the students with complete data are a simple random subsample of the full sample, so any estimate from them is unbiased, just based on a smaller n. Under MAR or MNAR, the complete cases are a selected subsample.</p>`,
defend:[
{q:`How did you handle missing data, and why that method?`,a:`I described the amount and pattern of missingness, then used multiple imputation (or full-information maximum likelihood) including variables that predict missingness and the outcome, which gives unbiased estimates under MAR and correct standard errors via Rubin's rules. I didn't use mean imputation, which shrinks variance, or listwise deletion, which is biased unless data are MCAR.`},
{q:`How do you know your data are missing at random?`,a:`I can't know it from the data alone: MAR versus MNAR isn't testable. I can show that missingness relates to observed variables, which makes MAR more plausible once they're included, and I run a sensitivity analysis (for example, shifting imputed values by a plausible amount) to see whether conclusions hold under MNAR departures.`},
{q:`How many imputations did you use?`,a:`Enough that results are stable across runs. A common rule is at least as many imputations as the percentage of incomplete cases (for example, 30 for 30% incomplete), and more for precise p-values or standard errors.`}],
read:'van Buuren, <a href="https://stefvanbuuren.name/fimd/">Flexible Imputation of Missing Data</a> (free online), Chapters 1–2.',
next:['12.3 Measurement, CFA and SEM','12-3-measurement-sem.html']
});
