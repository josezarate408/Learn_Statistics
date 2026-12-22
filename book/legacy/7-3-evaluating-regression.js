Lesson({
id:'7.3', level:7, topic:'Correlation and linear regression', title:'Evaluating regression models',
question:'Can I trust this regression, and which predictors belong in it?',
intro:`<p>Fitting a regression is easy; trusting it takes checking. Single points can pull a line around, predictors can be so correlated that their coefficients become unstable, and choosing predictors by trial and error can produce models that look good and mean little. Here you'll move one student's data point around and watch how much it changes the fitted line.</p>`,
predict:{q:'one student has an extreme value on x (far to the right of everyone else), but their y value sits exactly where the line predicts. How much does that point change the slope?', options:['A lot, because it\'s so far from the others','Hardly at all, because it lies on the line','It always makes the slope steeper'], answer:1,
 go:'Use the sliders to move the orange point. Watch leverage, the residual and Cook\'s distance, and compare the line with (orange) and without (grey) the point.',
 reveal:'A point far out on x has high <b>leverage</b>: it has the potential to move the line. It only becomes <b>influential</b> when it also sits far from the line (a large residual). Cook\'s distance combines the two. A high-leverage point that follows the trend actually makes the slope more precise.'},
lab(el,A){
 const st=A.state; st.px=st.px??9; st.py=st.py??0; const seen=st.seen||(st.seen={});
 const r=A.S.rng(42),xs=[],ys=[];for(let i=0;i<30;i++){const x=1+r()*5;xs.push(x);ys.push(2+0.6*x+A.S.rnorm(r,0,0.7))}
 const base=A.S.lm(xs,ys);
 const svg=A.svg(el,300,'Scatterplot with a movable point');
 const set=A.stats(el,[{id:'lev',label:'Leverage h'},{id:'res',label:'Residual'},{id:'cd',label:'Cook\'s distance',color:'var(--a)'},{id:'sl',label:'Slope with / without',color:'var(--b)'}]);
 const fit=()=>{const X=[...xs,st.px],yhat0=base.a+base.b*st.px,Y=[...ys,yhat0+st.py],f=A.S.lm(X,Y),n=X.length,mx=A.S.mean(X),sxx=A.S.sum(X.map(v=>(v-mx)**2)),h=1/n+(st.px-mx)**2/sxx;
  const res=Y.map((v,i)=>v-(f.a+f.b*X[i])),s2=A.S.sum(res.map(e=>e*e))/(n-2),e=res[n-1],cd=e*e/(2*s2)*h/((1-h)**2);return{X,Y,f,h,e,cd}};
 const draw=w=>{const o=fit(),x=A.D.scale(0,12,36,w-16),y=A.D.scale(-1,14,280,10);let s='';
  s+=`<line x1="${x(0)}" y1="${y(base.a)}" x2="${x(12)}" y2="${y(base.a+12*base.b)}" stroke="var(--mute)" stroke-width="2" stroke-dasharray="6 4"/>`;
  s+=`<line x1="${x(0)}" y1="${y(o.f.a)}" x2="${x(12)}" y2="${y(o.f.a+12*o.f.b)}" stroke="var(--a)" stroke-width="3"/>`;
  xs.forEach((v,i)=>{s+=`<circle cx="${x(v)}" cy="${y(ys[i])}" r="5" fill="var(--b)" opacity=".7"/>`});
  s+=`<circle cx="${x(st.px)}" cy="${y(o.Y[o.Y.length-1])}" r="8" fill="var(--a)"/>`+A.D.axis(x,0,12,2,284,w,'x');
  svg.innerHTML=s;set('lev',o.h.toFixed(3));set('res',o.e.toFixed(2));set('cd',o.cd.toFixed(2));set('sl',o.f.b.toFixed(2)+' / '+base.b.toFixed(2));};
 const re=A.resize(svg,draw);
 const chk=()=>{const o=fit();if(o.h>0.3&&Math.abs(st.py)<0.6)seen.lev=1;if(o.cd>1)seen.inf=1;A.save();if(seen.lev&&seen.inf)A.done();else A.say(seen.lev?'Now make the point influential: move it far from the line.':'First keep the point on the line and move it far to the right.')};
 A.slider(el,{id:'px',label:'Point\'s x value',min:0,max:12,step:0.5,value:st.px,on:v=>{st.px=v;A.save();re();chk()}});
 A.slider(el,{id:'py',label:'Distance above/below the line',min:-6,max:6,step:0.5,value:st.py,on:v=>{st.py=v;A.save();re();chk()}});
 re();
},
mathTitle:'Diagnostics and comparing models',
math:`<h3>Three kinds of unusual points</h3>
<ul class="steps"><li><b>Outliers</b> have large residuals. Studentized residuals beyond about ±3 deserve a look.</li>
<li><b>High-leverage points</b> have unusual predictor values. Leverage \\(h_i\\) ranges from 1/n to 1 and averages \\((p+1)/n\\); values above about twice that average are high.</li>
<li><b>Influential points</b> change the results when removed. <b>Cook's distance</b> combines residual and leverage:</li></ul>
<div class="math-box" data-say="Cook's distance equals the squared residual divided by p plus 1 times the residual variance, times leverage over 1 minus leverage squared.">$$D_i = \\frac{e_i^2}{(p+1)\\,s^2}\\cdot\\frac{h_i}{(1-h_i)^2}$$</div>
<p>Here \\(e_i\\) is the residual, \\(s^2\\) the residual variance and p the number of predictors. Common flags are \\(D_i > 1\\) or \\(D_i > 4/n\\).</p>
<h3>Multicollinearity</h3>
<p>When predictors are highly correlated, their individual coefficients become unstable. The <b>variance inflation factor</b> for predictor j is</p>
<div class="math-box" data-say="The variance inflation factor for predictor j is 1 over 1 minus R squared j, where R squared j comes from regressing predictor j on the other predictors.">$$\\text{VIF}_j = \\frac{1}{1 - R_j^2}$$</div>
<p>where \\(R_j^2\\) comes from regressing predictor j on the others. It says how many times larger the coefficient's variance is because of overlap; values above 5–10 are a concern.</p>
<h3>Comparing nested models</h3>
<p>In <b>hierarchical regression</b>, predictors enter in planned blocks. The F test for the change in \\(R^2\\) when adding q predictors to a model with \\(p_1\\) predictors is</p>
<div class="math-box" data-say="The F for the change is the change in R squared over q, divided by 1 minus the larger model's R squared over n minus p 2 minus 1.">$$F = \\frac{(R^2_2 - R^2_1)/q}{(1 - R^2_2)/(n - p_2 - 1)}$$</div>
<h3>Information criteria</h3>
<p>For comparing any models fitted to the same data, smaller is better:</p>
<div class="math-box" data-say="AIC equals 2 k minus 2 log likelihood. BIC equals k times log n minus 2 log likelihood.">$$\\text{AIC} = 2k - 2\\ln L, \\qquad \\text{BIC} = k\\ln n - 2\\ln L$$</div>
<p>where k is the number of estimated parameters and L the maximized likelihood. Both reward fit and penalize complexity; BIC penalizes complexity more in samples above about 8.</p>`,
r:{code:String.raw`
set.seed(42)
x <- runif(30, 1, 6); y <- 2 + 0.6 * x + rnorm(30, 0, 0.7)
x <- c(x, 10); y <- c(y, 2)              # add one high-leverage point far below the line

fit <- lm(y ~ x)
fit_without <- lm(y ~ x, subset = -31)
round(c(slope_with = coef(fit)[[2]], slope_without = coef(fit_without)[[2]]), 3)

# Diagnostics for the added point (observation 31)
round(c(leverage = hatvalues(fit)[[31]], average_leverage = 2 / 31,
        studentized_residual = rstudent(fit)[[31]], cooks_d = cooks.distance(fit)[[31]]), 3)

# The four standard diagnostic plots (draw them in RStudio):
# par(mfrow = c(2, 2)); plot(fit)

# Multicollinearity: VIF by hand
set.seed(1)
a <- rnorm(100); b <- a + rnorm(100, 0, 0.3); c <- rnorm(100)
vif <- function(v, others) 1 / (1 - summary(lm(v ~ ., data = others))$r.squared)
round(c(a = vif(a, data.frame(b, c)), b = vif(b, data.frame(a, c)), c = vif(c, data.frame(a, b))), 2)

# Nested models: R-squared change and AIC
yy <- 1 + 0.5 * a + 0.4 * c + rnorm(100)
m1 <- lm(yy ~ a); m2 <- lm(yy ~ a + c)
anova(m1, m2)
round(c(AIC_m1 = AIC(m1), AIC_m2 = AIC(m2), BIC_m1 = BIC(m1), BIC_m2 = BIC(m2)), 1)
`, expected:""},
task:'Move the added point onto the line by changing <code>y &lt;- c(y, 2)</code> to <code>y &lt;- c(y, 8)</code>. What happens to Cook\'s distance and to the slope?',
terms:[['Residual','The difference between an observed value and the model\'s prediction.'],['Leverage','How unusual a case\'s predictor values are; high leverage gives a point the potential to move the line.'],['Influence','How much a case changes the results when it\'s removed.'],['Cook\'s distance','A measure of influence combining a case\'s residual and leverage.'],['Multicollinearity','Strong correlation among predictors, which makes individual coefficients unstable.'],['VIF','Variance inflation factor: how many times a coefficient\'s variance is inflated by overlap with other predictors.'],['Hierarchical regression','Entering predictors in planned blocks and testing what each block adds.'],['AIC / BIC','Information criteria that balance fit against complexity; lower is better.']],
r2:{title:'Building and checking a model of help-seeking intention', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>You'll build a hierarchical regression of help-seeking intention in planned blocks (demographics, baseline measures, condition, post-program mediators), test what each block adds, compare models with AIC and BIC, check multicollinearity and influential cases, and see how automatic stepwise selection can throw away the very effect a trial was designed to test.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv") |>
  mutate(condition = factor(condition, levels = c("control", "CRMHL")), grade = factor(grade))
d <- survey |> select(help_intent, grade, gender, first_gen, stigma_pre, mhl_pre,
                      family_support, condition, stigma_post, mhl_post) |> na.omit()
nrow(d)        # use the same cases for every model, or comparisons are invalid

# 1. Hierarchical regression in planned blocks
m1 <- lm(help_intent ~ grade + gender + first_gen, data = d)
m2 <- update(m1, . ~ . + stigma_pre + mhl_pre + family_support)
m3 <- update(m2, . ~ . + condition)
m4 <- update(m3, . ~ . + stigma_post + mhl_post)
fits <- list(demographics = m1, baseline = m2, condition = m3, mediators = m4)
round(t(sapply(fits, function(m) c(R2 = summary(m)$r.squared, adj_R2 = summary(m)$adj.r.squared,
                                   AIC = AIC(m), BIC = BIC(m)))), 3)
anova(m1, m2, m3, m4)                          # F test for each block's R-squared change

# 2. Multicollinearity: VIF for the continuous predictors in the full model
X <- d |> select(stigma_pre, mhl_pre, family_support, stigma_post, mhl_post)
round(sapply(names(X), function(v)
  1 / (1 - summary(lm(reformulate(setdiff(names(X), v), v), data = X))$r.squared)), 2)

# 3. Influence: leverage, studentized residuals and Cook's distance
diag <- data.frame(fitted = fitted(m4), stud = rstudent(m4),
                   lev = hatvalues(m4), cook = cooks.distance(m4))
round(c(max_cook = max(diag$cook), n_cook_over_4_over_n = sum(diag$cook > 4 / nrow(d)),
        n_high_leverage = sum(diag$lev > 2 * mean(diag$lev)), n_abs_stud_over_3 = sum(abs(diag$stud) > 3)), 3)
ggplot(diag, aes(x = lev, y = stud, size = cook)) +
  geom_point(alpha = 0.4, colour = "#1d7a4c") +
  geom_hline(yintercept = c(-3, 3), linetype = "dashed") +
  geom_vline(xintercept = 2 * mean(diag$lev), linetype = "dashed") +
  labs(x = "Leverage", y = "Studentized residual", size = "Cook's D",
       title = "Influence plot: no single student dominates the model") +
  theme_minimal(base_size = 14)

# 4. Does dropping the most influential cases change the condition effect?
keep <- diag$cook <= 4 / nrow(d)
round(c(all_cases = coef(m3)[["conditionCRMHL"]],
        without_influential = coef(update(m3, data = d[keep, ]))[["conditionCRMHL"]]), 3)

# 5. Automatic stepwise selection, and what it does to the trial's question
step_model <- step(lm(help_intent ~ ., data = d), trace = 0)
formula(step_model)     # condition is gone: its effect runs through the post-test mediators

# 6. Prediction intervals vs confidence intervals for a new student
new_student <- data.frame(condition = "CRMHL", family_support = 4, stigma_pre = 3,
                          mhl_pre = 10, grade = 7, gender = "girl", first_gen = TRUE)
m_simple <- lm(help_intent ~ condition + family_support + stigma_pre, data = d)
round(predict(m_simple, new_student, interval = "confidence"), 2)
round(predict(m_simple, new_student, interval = "prediction"), 2)
round(summary(m_simple)$sigma, 3)       # residual standard error: a typical prediction error

# 7. Train/test split: does the model predict students it never saw?
set.seed(7)
train_rows <- sample(nrow(d), round(2 / 3 * nrow(d)))
fit_train <- lm(help_intent ~ condition + family_support + stigma_pre, data = d[train_rows, ])
rmse <- function(obs, pred) sqrt(mean((obs - pred)^2))
round(c(train_rmse = rmse(d$help_intent[train_rows], fitted(fit_train)),
        test_rmse  = rmse(d$help_intent[-train_rows], predict(fit_train, d[-train_rows, ]))), 3)
`, expected2:"", plots:[],
task:'Fit <code>m3</code> with and without <code>family_support</code>. Does the condition coefficient change? Explain why it shouldn\'t change much in a randomized trial.'},
practice(R,S){
 const t=R.int(0,4);
 if(t===0){const r2=+(R.int(10,95)/100).toFixed(2),v=1/(1-r2);return{q:`<p>Regressing predictor j on the other predictors gives R² = ${r2}. What is its VIF? Give two decimals.</p>`,a:+v.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${v.toFixed(2)}.</b> VIF = 1/(1 − ${r2}) = 1/${(1-r2).toFixed(2)} = ${v.toFixed(2)}. ${v>5?'Above 5: this predictor overlaps heavily with the others.':'Below 5: overlap is modest.'} Its SE is inflated by √VIF = ${Math.sqrt(v).toFixed(2)}.`}}
 if(t===1){const n=R.pick([100,150,200,300]),p1=R.int(2,4),q=R.int(1,3),r1=+(R.int(5,30)/100).toFixed(2),r2=+(r1+R.int(2,12)/100).toFixed(2),p2=p1+q,F=((r2-r1)/q)/((1-r2)/(n-p2-1));return{q:`<p>A model with ${p1} predictors has R² = ${r1}. Adding ${q} predictor${q>1?'s':''} raises R² to ${r2} (n = ${n}). What is the F statistic for the change? Give two decimals.</p>`,a:+F.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${F.toFixed(2)}.</b> \\(F = \\dfrac{(${r2} - ${r1})/${q}}{(1 - ${r2})/(${n} - ${p2} - 1)} = \\dfrac{${((r2-r1)/q).toFixed(4)}}{${((1-r2)/(n-p2-1)).toFixed(5)}} = ${F.toFixed(2)}\\), on (${q}, ${n-p2-1}) df.`}}
 if(t===2){const n=R.pick([50,100,200,400]),p=R.int(1,5),avg=(p+1)/n;return{q:`<p>A regression has n = ${n} cases and ${p} predictor${p>1?'s':''}. What is the average leverage, (p + 1)/n? Give four decimals.</p>`,a:+avg.toFixed(4),hint:'four decimals',tol:0.00006,sol:`<b>${avg.toFixed(4)}.</b> (${p} + 1)/${n} = ${avg.toFixed(4)}. Leverage above about twice this, ${(2*avg).toFixed(4)}, is considered high.`}}
 if(t===3){const k1=R.int(3,6),k2=k1+R.int(1,3),ll1=-R.int(800,900),ll2=ll1+R.pick([1,2,3,6,10,15]),a1=2*k1-2*ll1,a2=2*k2-2*ll2;return{q:`<p>Model A has ${k1} parameters and log-likelihood ${ll1}. Model B has ${k2} parameters and log-likelihood ${ll2}. Which has the lower AIC?</p>`,choices:['Model A','Model B','They are equal'],a:a1<a2?0:a1>a2?1:2,sol:`<b>${a1<a2?'Model A':a1>a2?'Model B':'Equal'}.</b> AIC = 2k − 2 ln L: A = ${a1}, B = ${a2}. ${a2<a1?'B\'s better fit outweighs its extra parameters.':'B\'s improvement in fit doesn\'t justify its extra parameters.'}`}}
 const e=+(R.pick([-1,1])*R.int(5,30)/10).toFixed(1),h=+(R.int(2,40)/100).toFixed(2),s2=+(R.int(5,20)/10).toFixed(1),p=1,D=e*e/((p+1)*s2)*h/((1-h)**2);return{q:`<p>In a simple regression (p = 1), a case has residual ${e}, leverage ${h}, and the residual variance is ${s2}. What is its Cook's distance? Give three decimals.</p>`,a:+D.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${D.toFixed(3)}.</b> \\(D = \\dfrac{${e}^2}{2 \\times ${s2}}\\cdot\\dfrac{${h}}{(1-${h})^2} = ${(e*e/(2*s2)).toFixed(4)} \\times ${(h/((1-h)**2)).toFixed(4)} = ${D.toFixed(3)}\\).`};
},
chapterTitle:'Checking and choosing regression models',
chapter:`<p>Chapter 7.2 showed how to fit a regression and interpret its coefficients. This chapter is about the two questions that come next. First, <b>can I trust this model?</b> A regression summarizes hundreds of cases with a few numbers, and those numbers can be distorted by a handful of unusual cases, by overlapping predictors, or by a relationship that isn't linear. Second, <b>which predictors belong in the model?</b> That question is more subtle than it looks, and the answer depends on whether your goal is to test a theory, estimate a causal effect, or predict.</p>

<h3>Evaluating fit: R², the standard error of the estimate and prediction intervals</h3>
<p>Every fitted line leaves <b>residuals</b>, the vertical gaps \\(y_i - \\hat{y}_i\\) between each student's actual value and the line's prediction. Squaring and adding them gives the <b>sum of squared errors</b> (SSE), the quantity least squares makes as small as possible. Two summaries come from it:</p>
<ul><li><b>R²</b> = 1 − SSE/SST, the share of the outcome's variance the model explains (SST is the total sum of squares around the mean). It's unitless and between 0 and 1.</li>
<li>The <b>standard error of the estimate</b> (R calls it "residual standard error"), \\(\\sqrt{SSE/(n-k-1)}\\) for \\(k\\) predictors: a typical prediction error, in the outcome's own units. An R² of 0.10 sounds bad; a standard error of 1.2 points on a 7-point scale tells you exactly how bad.</li></ul>
<p>When you use the model to predict a <i>new</i> student, there are two kinds of uncertainty. A <b>confidence interval</b> for the line says where the <i>average</i> outcome for students with those predictor values probably lies. A <b>prediction interval</b> says where <i>one new student's</i> outcome probably lies, and it's much wider because it adds the student-to-student scatter. In R: <code>predict(model, newdata, interval = "confidence")</code> or <code>interval = "prediction"</code>.</p>
<h3>Testing on data the model hasn't seen</h3>
<p>All of those numbers are computed on the same sample the model was fit to, so they flatter it (Chapter 1.1). A machine-learning habit fixes that: a <b>train/test split</b>. Fit the model on a random portion of the data (say two-thirds), then compute its prediction error on the held-out third. If the test error is much worse than the training error, the model is overfitting. <b>Cross-validation</b> repeats the split several times (for example, 5 folds, each held out once) and averages the test errors, which uses the data more efficiently. In the R lab, a model of help-seeking intention has nearly the same error on held-out students as on training students: with 500 students and a few predictors, overfitting isn't a problem. With many predictors and few students, it would be.</p>

<h3>Residual plots: checking the model's shape</h3>
<p>The assumptions of linear regression (Chapter 7.2) are about the residuals, so check them with residual plots. In R, <code>plot(model)</code> draws four:</p>
<ul class="steps">
<li><b>Residuals vs fitted values</b> should show a structureless band around zero. A curve means a nonlinear relationship you haven't modeled; a funnel (spread growing with the fitted value) means heteroscedasticity.</li>
<li><b>Normal Q-Q plot</b> of residuals checks their distribution (Chapter 11.2).</li>
<li><b>Scale-location</b> plots the square root of absolute residuals against fitted values, making unequal variance easier to see.</li>
<li><b>Residuals vs leverage</b>, with Cook's distance contours, shows influential cases.</li>
</ul>
<p>Plotting residuals against each predictor, including ones not yet in the model, can also reveal curvature or a missing variable.</p>

<h3>Outliers, leverage and influence</h3>
<p>Three ideas are easily confused. An <b>outlier</b> in regression is a case with a large residual: the model predicts it badly. <b>Studentized residuals</b>, each residual divided by an estimate of its SD computed without that case, put residuals on a common scale; values beyond about ±3 are unusual. <b>Leverage</b> measures how unusual a case's predictor values are. In simple regression, \\(h_i = 1/n + (x_i - \\bar{x})^2/\\sum(x_j - \\bar{x})^2\\): a case far from the mean of x has high leverage. Leverage averages (p + 1)/n, and values above about twice the average are high.</p>
<p>A case is <b>influential</b> if removing it changes the results noticeably. Influence requires both: a large residual alone in the middle of the x range barely moves the line, and high leverage alone, on the line, barely moves it either, as the simulation shows. <b>Cook's distance</b> combines them: it's proportional to the squared residual times a leverage factor \\(h/(1-h)^2\\). It measures how much all the fitted values would change if the case were dropped.</p>
<div class="example"><b>Worked example</b>In the R lab, the full model of help-seeking intention (535 students, 12 coefficients) has a largest Cook's distance of about 0.02, far below the common flag of 1. Sixteen students exceed the stricter 4/n guideline, but refitting without them changes the CRMHL coefficient only slightly. No single student drives the conclusions.</div>
<p>What should you do with an influential case? The same as with any outlier (Chapter 0.7): check it for errors first, never delete it just because it's influential, and report results with and without it. Influence is information: a case that changes the conclusion tells you the conclusion is fragile.</p>

<h3>Multicollinearity</h3>
<p>When predictors are strongly correlated with each other, the model struggles to separate their effects: many combinations of coefficients fit almost equally well. Coefficients then have large standard errors, can change sign when a predictor is added or removed, and may be non-significant individually even when the predictors are jointly important. The <b>variance inflation factor</b>, \\(\\text{VIF}_j = 1/(1 - R_j^2)\\), measures this for each predictor; \\(\\sqrt{\\text{VIF}}\\) is the factor by which its standard error is inflated. A VIF of 4 doubles the SE. Values above 5 or 10 are common flags. In the case study, pre- and post-program literacy overlap enough to give VIFs around 2.5, a modest amount.</p>
<p>Multicollinearity isn't a violation of an assumption: estimates remain unbiased, and predictions are fine. It only makes individual coefficients imprecise. Remedies depend on the goal: combine highly overlapping predictors into one scale, drop a redundant one if theory allows, or accept wide intervals and interpret the predictors jointly. Interaction and polynomial terms create collinearity with their components; centering the predictors (Chapter 4.4) reduces it without changing the model's fit.</p>

<h3>Choosing predictors: start from the goal</h3>
<p>Which predictors belong in a model depends on why you're fitting it:</p>
<ul class="steps">
<li><b>Testing a theory or estimating an effect:</b> the model is specified in advance from theory and design. For a causal effect, include confounders and exclude mediators and colliders (Chapter 12.4). Statistical significance is not a criterion for inclusion.</li>
<li><b>Describing how much a set of variables adds:</b> use <b>hierarchical regression</b>, entering predictors in planned blocks and testing each block's \\(R^2\\) change.</li>
<li><b>Prediction:</b> choose the model that predicts new cases best, judged by cross-validation or information criteria.</li>
</ul>

<h3>Hierarchical regression</h3>
<p>In hierarchical (sequential) regression, the researcher decides the order of entry. Each step adds a block of predictors, and the F test for the change in \\(R^2\\) asks whether the block explains variance beyond what's already in the model. Models must be <b>nested</b> (each contains the previous one) and fitted to the <b>same cases</b>; if a later block has more missing data, the comparison is invalid unless you restrict all models to the complete cases first.</p>
<p>In the case study, demographics alone explain about 1.5% of the variance in help-seeking intention. Baseline stigma, literacy and family support add about 15 percentage points, condition adds 4.6 more, F(1, 525) = 37.4, and post-program stigma and literacy add another 15. The order expresses a logic: what does the program add beyond who the students were at baseline?</p>
<div class="warn"><b>Common mistake</b>Confusing hierarchical regression with hierarchical (multilevel) models. They share a word and nothing else. Hierarchical regression is about the order predictors enter one ordinary regression; multilevel models are about nested data (Chapter 12.1).</div>

<h3>Information criteria</h3>
<p>Adding a predictor never lowers \\(R^2\\), so \\(R^2\\) can't choose between models. <b>AIC</b> (Akaike information criterion) and <b>BIC</b> (Bayesian information criterion) balance fit against complexity, using the model's likelihood and number of parameters; lower values are better. AIC aims for the best predictions; BIC, which penalizes extra parameters more heavily, tends to favor smaller models. Differences matter more than absolute values: a difference of less than about 2 means the models are similarly supported, and differences above 10 are strong evidence for the lower one. Unlike F tests, information criteria can compare models that aren't nested, as long as they use the same outcome and the same cases.</p>

<h3>Why automatic selection is risky</h3>
<p><b>Stepwise selection</b> adds or removes predictors automatically based on p-values or AIC. It's widely criticized (Harrell, 2015). The selected model capitalizes on chance: its coefficients are biased away from zero, its standard errors and p-values are too small because they ignore the selection process, and the chosen predictors often change from sample to sample. Most importantly, it knows nothing about your research question. In the R lab, stepwise selection drops condition entirely, because once post-program stigma and literacy are in the model, they carry the program's effect. A researcher who trusted the algorithm would conclude that the randomized program doesn't matter, when the opposite is true: it works <i>through</i> those variables. For prediction, penalized methods such as the lasso and cross-validation are much better tools; for explanation, specify the model from theory.</p>

<div class="research"><b>In research</b>For a CRMHL paper, report the diagnostics briefly but explicitly: "Residual plots showed no nonlinearity or heteroscedasticity; VIFs were below 3; no case had Cook's distance above 0.05, and excluding the 16 cases above 4/n did not change the conclusions." Use hierarchical regression to show what the program adds beyond baseline characteristics, and keep mediators out of the model that estimates the total program effect.</div>

<div class="summary"><b>Summary</b><ul>
<li>Check residual plots for nonlinearity, unequal variance and non-normality.</li>
<li>Outliers have large residuals; high-leverage cases have unusual predictor values; influential cases change results.</li>
<li>Cook's distance combines residual and leverage; report results with and without influential cases.</li>
<li>VIF = 1/(1 − R²ⱼ) measures multicollinearity, which inflates standard errors but not bias.</li>
<li>Choose predictors from the goal: theory and design for explanation, prediction accuracy for prediction.</li>
<li>Hierarchical regression tests planned blocks with the R² change F test on the same cases.</li>
<li>AIC and BIC compare models by fit and complexity; lower is better.</li>
<li>Stepwise selection overfits, distorts inference and can discard the effect you care about.</li></ul></div>`,
//@@story
story:{title:'Episode 26: Is the model any good?', panels:[
 {bg:'meeting', board:'R² = 0.09', chars:[{who:'santos', x:85, mood:'worried', say:'Nine percent explained? Is that terrible?'},{who:'rivera', x:240, mood:'think', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'For human behavior, that\'s normal. What matters is how big the typical miss is.'},{who:'linh', x:240, mood:'excited', flip:true, pose:'clipboard', say:'About 1.2 points!'}]},
 {bg:'class', board:'residuals vs fitted', chars:[{who:'mateo', x:85, mood:'think', pose:'point', say:'And no weird pattern in the leftovers?'},{who:'linh', x:240, mood:'happy', flip:true, say:'A shapeless cloud. Good sign!'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Predicting ONE student? Use a prediction interval. It\'s much wider.'}]}
]},
pictures:[
 {at:'Testing on data the model hasn', tip:'Train on part of the data, test on the rest. Good on training but bad on test = overfitting.'},
 {at:'Residual plots: checking the model', svg:'<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two residual plots: a shapeless cloud labeled good, and a curved funnel labeled problem."><rect width="320" height="140" fill="#f3f7ff"/><rect x="12" y="10" width="140" height="100" fill="#fff" stroke="#ccc"/><line x1="12" y1="60" x2="152" y2="60" stroke="#999" stroke-dasharray="4 3"/>'+Array.from({length:26},function(_,i){return '<circle cx="'+(20+(i*29)%126)+'" cy="'+(60+((i*41)%50-25))+'" r="3" fill="#1d7a4c"/>'}).join('')+'<rect x="168" y="10" width="140" height="100" fill="#fff" stroke="#ccc"/><line x1="168" y1="60" x2="308" y2="60" stroke="#999" stroke-dasharray="4 3"/>'+Array.from({length:26},function(_,i){var x=i/25;return '<circle cx="'+(176+x*126)+'" cy="'+(60-60*(x-0.5)*(x-0.5)*3+30+((i*37)%9-4)*x*3)+'" r="3" fill="#b3261e"/>'}).join('')+'<text x="82" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#1d7a4c">good: no pattern</text><text x="238" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#b3261e">problem: a curve</text></svg>', caption:'Residuals should look like noise. A curve or funnel means the model is missing something.'}
],
challenges:[
 {title:'R² and the typical miss', who:'santos', mood:'worried', ask:'Give me R² and the residual standard error.',
  task:'<p><code>summary(fit)</code> stores both: <code>$r.squared</code> and <code>$sigma</code>.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
fit <- lm(help_intent ~ family_support + stigma_pre + condition, data = survey)
s <- summary(fit)
miss <- s$___
round(c(R2 = s$r.squared, typical_miss = miss), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
fit <- lm(help_intent ~ family_support + stigma_pre + condition, data = survey)
s <- summary(fit)
miss <- s$sigma
round(c(R2 = s$r.squared, typical_miss = miss), 3)
`, check:String.raw`
if (!exists("miss") || !exists("fit") || !is.numeric(miss) || abs(miss - summary(fit)$sigma) > 1e-12) "Pull out sigma from the summary." else TRUE
`, hint:'The residual standard error is called <code>sigma</code>.', win:'R² ≈ 0.09 and a typical miss of about 1.2 points on a 1–7 scale.'},
 {title:'Residual plot', who:'mateo', mood:'think', ask:'Do the leftovers have a pattern?',
  task:'<p>Plot residuals against fitted values. You want a shapeless cloud around zero.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
fit <- lm(help_intent ~ family_support + stigma_pre + condition, data = survey)
r <- ___(fit)
plot(fitted(fit), r, pch = 16, col = "#1d7a4c66",
     xlab = "Fitted values", ylab = "Residuals")
abline(h = 0, lty = 2)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
fit <- lm(help_intent ~ family_support + stigma_pre + condition, data = survey)
r <- resid(fit)
plot(fitted(fit), r, pch = 16, col = "#1d7a4c66",
     xlab = "Fitted values", ylab = "Residuals")
abline(h = 0, lty = 2)
`, check:String.raw`
if (!exists("r") || !exists("fit") || !isTRUE(all.equal(r, resid(fit)))) "Use resid() to get the residuals." else TRUE
`, hint:'The function for residuals is <code>resid()</code>.', win:'Diagonal stripes come from the 1–7 scale\'s whole numbers; otherwise no clear curve.'},
 {title:'Confidence vs. prediction interval', who:'linh', mood:'excited', ask:'For a new CRMHL student with support 4 and stigma 3: how sure are we?',
  task:'<p>Compare <code>interval = "confidence"</code> (the average student like this) with <code>"prediction"</code> (one student).</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
fit <- lm(help_intent ~ family_support + stigma_pre + condition, data = survey)
new <- data.frame(family_support = 4, stigma_pre = 3, condition = "CRMHL")
ci <- predict(fit, new, interval = "confidence")
pi <- predict(fit, new, interval = "___")
round(rbind(confidence = ci, prediction = pi), 2)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
fit <- lm(help_intent ~ family_support + stigma_pre + condition, data = survey)
new <- data.frame(family_support = 4, stigma_pre = 3, condition = "CRMHL")
ci <- predict(fit, new, interval = "confidence")
pi <- predict(fit, new, interval = "prediction")
round(rbind(confidence = ci, prediction = pi), 2)
`, check:String.raw`
if (!exists("pi") || !is.matrix(pi) || (pi[1, "upr"] - pi[1, "lwr"]) < 3) "Ask for interval = \"prediction\"." else TRUE
`, hint:'The word is <code>"prediction"</code>.', win:'The average is pinned down to a few tenths; one student could land anywhere in a range almost 5 points wide.'}
],
//@@end
//@@comic
comic:[{"cap": "Linh's regression runs without errors.", "bg": "office", "w": 2, "chars": [{"who": "linh", "mood": "happy", "say": "Done!", "x": 85}, {"who": "rivera", "mood": "think", "say": "Two more questions: can we trust it? And which predictors belong?", "x": 240, "flip": true}]}, {"cap": "Fit summaries.", "w": 2, "board": "<ul><li><b>R²</b> = 1 − SSE/SST: share of variance explained</li><li><b>Standard error of the estimate</b> √(SSE/(n − k − 1)): a typical prediction error in the outcome's units</li></ul>\nAn R² of 0.10 sounds bad; an error of 1.2 points on a 7-point scale says exactly how bad.", "bg": "#ffffff"}, {"cap": "Two intervals for prediction.", "bg": "class", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "Confidence interval: where the AVERAGE student with those values lies. Prediction interval: where ONE new student lies, much wider.", "x": 85}, {"who": "linh", "mood": "think", "say": "predict(model, newdata, interval = \"prediction\").", "x": 240, "flip": true}]}, {"cap": "Test on unseen data.", "bg": "class", "boardText": "train | test", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Fit on two-thirds, check the error on the held-out third. Cross-validation repeats it, e.g., 5 folds.", "x": 85}, {"who": "mateo", "mood": "smile", "say": "With 500 students and few predictors, train and test errors match. No overfitting!", "x": 240, "flip": true}]}, {"pic": 0, "w": 2}, {"cap": "Residual plots: plot(model).", "w": 2, "board": "<ul><li>Residuals vs fitted: a flat band (a curve = nonlinearity; a funnel = unequal variance)</li><li>Normal Q-Q of residuals</li><li>Scale-location</li><li>Residuals vs leverage, with Cook's distance</li></ul>", "bg": "#ffffff"}, {"cap": "Outlier, leverage, influence.", "w": 2, "board": "<b>Outlier</b>: large residual (studentized beyond ±3). <b>Leverage</b>: unusual x values:\n<div class=\"math-box\">$$h_i = \\frac{1}{n} + \\frac{(x_i - \\bar{x})^2}{\\sum (x_j - \\bar{x})^2}$$</div>\nAverage (p + 1)/n; above twice that is high. <b>Influential</b>: removing it changes results.", "bg": "#ffffff"}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "A big residual in the middle?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "smile", "say": "Barely moves the line. Influence needs both!", "x": 160}]}, {"cap": "Cook's distance combines them.", "w": 2, "board": "<div class=\"math-box\">$$D_i = \\frac{e_i^2}{(p+1)\\,s^2}\\cdot\\frac{h_i}{(1-h_i)^2}$$</div>\nFlags: D > 1 or D > 4/n. Our largest is about 0.02. Sixteen pass 4/n, but dropping them barely moves the CRMHL effect.", "bg": "#ffffff"}, {"cap": "Multicollinearity.", "w": 2, "board": "<div class=\"math-box\">$$\\text{VIF}_j = \\frac{1}{1 - R_j^2}$$</div>\nHow many times a coefficient's variance is inflated by overlapping predictors. Above 5–10 is a concern.", "bg": "#ffffff"}, {"pic": 1, "w": 2}, {"cap": "Comparing nested models (hierarchical regression).", "w": 2, "board": "<div class=\"math-box\">$$F = \\frac{(R^2_2 - R^2_1)/q}{(1 - R^2_2)/(n - p_2 - 1)}$$</div>\nAdd q predictors in planned blocks and test the change in R².", "bg": "#ffffff"}, {"cap": "Information criteria (smaller is better).", "w": 2, "board": "<div class=\"math-box\">$$\\text{AIC} = 2k - 2\\ln L, \\qquad \\text{BIC} = k\\ln n - 2\\ln L$$</div>\nBoth reward fit and penalize complexity; BIC penalizes more once n is above about 8.", "bg": "#ffffff"}, {"cap": "Which predictors belong?", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "Depends on the goal: testing a theory, estimating a causal effect, or predicting. Choose by theory and design, not by chasing p-values.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Check influential cases for errors, never delete them just for being influential, and report both ways!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'A case has very high leverage but lies right on the regression line. Its Cook\'s distance will be:',o:['Large','Small','Exactly 1'],a:1,w:'Cook\'s distance needs a large residual as well as leverage. On the line, the residual is near zero.'},
 {q:'A predictor has VIF = 9. Its standard error is inflated by a factor of about:',o:['3','9','81'],a:0,w:'The SE is inflated by √VIF = 3.'},
 {q:'Model A has AIC 1715.6 and model B has AIC 1687.4. Which is preferred?',o:['A','B','Can\'t tell without p-values'],a:1,w:'Lower AIC is better, and a difference of 28 is large.'},
 {q:'Why is stepwise selection risky for testing a program\'s effect?',o:['It\'s too slow','It ignores the research question and can drop the effect of interest, with distorted p-values','It always includes too many predictors'],a:1,w:'Selection by p-values capitalizes on chance and knows nothing about causal structure.'}],
derive:`<p><b>Leverage in simple regression.</b> The fitted value is \\(\\hat{y}_i = \\bar{y} + b_1(x_i - \\bar{x})\\) with \\(b_1 = \\sum_j (x_j - \\bar{x})y_j / S_{xx}\\), where \\(S_{xx} = \\sum (x_j - \\bar{x})^2\\). The coefficient on \\(y_i\\) in \\(\\hat{y}_i\\) is its leverage:</p>
<div class="math-box" data-say="Leverage h i equals 1 over n plus x i minus x bar, squared, divided by S x x.">$$h_i = \\frac{\\partial \\hat{y}_i}{\\partial y_i} = \\frac{1}{n} + \\frac{(x_i - \\bar{x})^2}{S_{xx}}$$</div>
<p>So leverage literally measures how much a case's own y value pulls its fitted value, and it grows with the case's distance from \\(\\bar{x}\\). Summing over cases gives \\(\\sum h_i = 1 + 1 = 2 = p + 1\\), so the average is \\((p+1)/n\\).</p>
<p><b>Why VIF is 1/(1 − R²ⱼ).</b> In multiple regression, the sampling variance of coefficient \\(b_j\\) is</p>
<div class="math-box" data-say="The variance of b j equals sigma squared over n minus 1 times the variance of x j, times 1 over 1 minus R squared j.">$$\\text{Var}(b_j) = \\frac{\\sigma^2}{(n-1)\\,s_{x_j}^2}\\cdot\\frac{1}{1 - R_j^2}$$</div>
<p>The first factor is the variance the coefficient would have if \\(x_j\\) were uncorrelated with the other predictors. The second is the VIF: only the part of \\(x_j\\) not explained by the others, a fraction \\(1 - R_j^2\\) of its variance, carries information about its unique effect.</p>
<p><b>The R² change F test.</b> With residual sums of squares \\(RSS_1\\) and \\(RSS_2\\), \\(F = \\frac{(RSS_1 - RSS_2)/q}{RSS_2/(n - p_2 - 1)}\\). Dividing numerator and denominator by the total sum of squares and using \\(R^2 = 1 - RSS/SS_{\\text{total}}\\) gives the R² form in the formulas section.</p>`,
defend:[
{q:`How did you check your regression model?`,a:`I inspected residuals against fitted values for nonlinearity and unequal variance, a Q-Q plot of residuals, and influence diagnostics: leverage, studentized residuals and Cook's distance. No case had a Cook's distance near 1, and refitting without cases above 4/n didn't change the conclusions. VIFs were below 3, so multicollinearity wasn't a concern.`},
{q:`Why didn't you use stepwise selection to choose predictors?`,a:`My goal was to estimate the program effect, which requires a model specified from the design and causal reasoning: condition plus baseline covariates, without post-treatment mediators. Stepwise selection capitalizes on chance, gives biased coefficients and invalid p-values, and in these data it even drops condition because its effect runs through the mediators.`},
{q:`Why did you enter predictors in blocks?`,a:`Hierarchical entry answers a planned question: does condition explain help-seeking intention beyond students' demographics and baseline scores? Testing the R² change for each block, on the same cases, shows what each set of variables adds in the order my theory specifies.`},
{q:`One student was highly influential. What did you do?`,a:`I checked the record for errors, kept the case because the values were plausible, and reported the main result with and without it. If the conclusion had depended on one student, I'd have said so, since that would mean the finding is fragile.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 7: "Evaluating a simple linear regression" and "A real-world example."',
next:['8.1 Logistic regression','8-1-logistic.html']
});
