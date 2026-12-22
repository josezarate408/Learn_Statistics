Lesson({
id:'7.2', level:7, topic:'Correlation and linear regression', title:'Linear regression',
question:'How much does each predictor matter, holding the others constant?',
intro:`<p>Thirty students report their hours of sleep and complete an attention task. You want a line that predicts attention from sleep. Try fitting it yourself first.</p>`,
predict:{q:'the "best" line in ordinary regression is the one that minimizes:', options:['The sum of the vertical distances to the points','The sum of the squared vertical distances','The perpendicular distances to the points'], answer:1,
 go:'Adjust the intercept and slope to make the total squared error as small as you can. Then compare with the least-squares line.',
 reveal:'Least squares minimizes the sum of squared residuals, the vertical gaps between each point and the line. Squaring stops positive and negative errors from cancelling and penalizes big misses more.'},
lab(el,A){
 const st=A.state; st.a=st.a??40; st.b=st.b??2; st.show=!!st.show;
 const r=A.S.rng(52), xs=Array.from({length:30},()=>4+r()*5), ys=xs.map(v=>20+5*v+A.S.rnorm(r,0,6));
 const fit=A.S.lm(xs,ys), sse=(a,b)=>A.S.sum(xs.map((v,i)=>(ys[i]-a-b*v)**2)), best=sse(fit.a,fit.b);
 const svg=A.svg(el,240,'Scatterplot with your line');
 const set=A.stats(el,[{id:'you',label:'Your squared error',color:'var(--c)'},{id:'best',label:'Least-squares error',color:'var(--a)'},{id:'eq',label:'Least-squares line'}]);
 const draw=w=>{const x=A.D.scale(3,10,36,w-16),y=A.D.scale(20,90,210,10);let h=A.D.axis(x,3,10,1,210,w,'hours of sleep');
  xs.forEach((v,i)=>{const p=st.a+st.b*v;h+=`<line x1="${x(v)}" y1="${y(ys[i])}" x2="${x(v)}" y2="${y(p)}" stroke="var(--c)" stroke-width="1.5" opacity=".6"/><circle cx="${x(v)}" cy="${y(ys[i])}" r="4.5" fill="var(--ink)" opacity=".75"/>`});
  h+=`<line x1="${x(3)}" y1="${y(st.a+3*st.b)}" x2="${x(10)}" y2="${y(st.a+10*st.b)}" stroke="var(--c)" stroke-width="3"/>`;
  if(st.show)h+=`<line x1="${x(3)}" y1="${y(fit.a+3*fit.b)}" x2="${x(10)}" y2="${y(fit.a+10*fit.b)}" stroke="var(--a)" stroke-width="3" stroke-dasharray="7 5"/>`;
  h+=`<text x="36" y="14" font-size="12" fill="var(--mute)">attention score ↑</text>`;svg.innerHTML=h;
  const e=sse(st.a,st.b);set('you',e.toFixed(0));set('best',st.show?best.toFixed(0):'hidden');set('eq',st.show?`ŷ = ${fit.a.toFixed(1)} + ${fit.b.toFixed(2)}x`:'hidden');
  if(e<=best*1.05&&!st.show)A.done('You got within 5% of the minimum by hand.');};
 const re=A.resize(svg,draw);
 A.slider(el,{id:'a',label:'Intercept',min:0,max:80,step:0.5,value:st.a,on:v=>{st.a=v;A.save();re()}});
 A.slider(el,{id:'b',label:'Slope',min:-4,max:10,step:0.1,value:st.b,fmt:v=>v.toFixed(1),on:v=>{st.b=v;A.save();re()}});
 const b=A.div(el,'btns');A.button(b,'Show least-squares line',()=>{st.show=true;A.save();re();A.done()},'primary');
},
mathTitle:'The general linear model',
math:`<p>Simple linear regression models an outcome \\(y\\) as a straight-line function of a predictor \\(x\\), plus error:</p>
<div class="math-box" data-say="Each outcome equals an intercept, plus a slope times the predictor, plus an error.">$$y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$$</div>
<p>Least squares chooses \\(\\hat{\\beta}_0, \\hat{\\beta}_1\\) to minimize \\(\\sum (y_i - \\hat{y}_i)^2\\). The solution is:</p>
<div class="math-box" data-say="The estimated slope is the sum of cross-products divided by the sum of squared x deviations, which equals r times the ratio of SDs. The intercept makes the line pass through the two means.">$$\\hat{\\beta}_1 = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum (x_i - \\bar{x})^2} = r\\,\\frac{s_y}{s_x}, \\qquad \\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$$</div>
<p><b>Reading the slope:</b> each extra hour of sleep goes with \\(\\hat{\\beta}_1\\) more attention points, on average.</p>
<p><b>\\(R^2\\)</b> is the share of variance in \\(y\\) explained by the model: \\(R^2 = 1 - SS_{\\text{residual}}/SS_{\\text{total}}\\).</p>
<h3>Multiple regression</h3>
<div class="math-box" data-say="Multiple regression: the outcome equals an intercept plus a coefficient times each predictor, plus error.">$$y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\dots + \\varepsilon$$</div>
<p>Each \\(\\beta\\) is the expected change in \\(y\\) for a one-unit change in that predictor, <b>holding the other predictors constant</b>. That's how regression adjusts for confounders. In matrix form, \\(\\hat{\\boldsymbol\\beta} = (X^\\top X)^{-1}X^\\top y\\).</p>
<p>t-tests, ANOVA and correlation are all special cases of this one model.</p>
<h3>Assumptions</h3>
<p>Linearity, independent errors, constant error variance and roughly normal residuals. Check them by plotting residuals against fitted values.</p>`,
r:{code:String.raw`
set.seed(52)
sleep     <- runif(30, 4, 9)
attention <- 20 + 5 * sleep + rnorm(30, 0, 6)

fit <- lm(attention ~ sleep)
round(coef(fit), 2)
round(summary(fit)$r.squared, 2)

# Slope by hand
round(cor(sleep, attention) * sd(attention) / sd(sleep), 2)

# Multiple regression: adding a second predictor
screen <- 10 - 0.8 * sleep + rnorm(30, 0, 1)        # screen time relates to sleep
attention2 <- attention - 1.5 * screen               # true effects: sleep +5, screen -1.5
round(coef(lm(attention2 ~ sleep)), 2)              # sleep alone
round(coef(lm(attention2 ~ sleep + screen)), 2)     # holding screen time constant
`, expected:""},
task:'Run <code>plot(fit, which = 1)</code> in RStudio to see residuals against fitted values. Is there any curve or funnel shape?',
symbols:[
[/\\hat\{\\beta\}/,'\\hat{\\beta}','beta-hat: an estimated coefficient (the hat means "estimated from data")'],
[/b_0|b_1/,'b_0,\\ b_1','candidate intercept and slope while searching for the best line'],
[/(?<![A-Za-z\\])S\(/,'S(b_0, b_1)','S: the sum of squared residuals for a given intercept and slope'],
[/\\partial/,'\\partial','partial derivative: the slope with respect to one quantity, holding the others fixed'],
[/X\^\\top/,'X,\\ X^{\\top}','X: the matrix of predictor values (one row per person); ⊤ means transpose, rows become columns; ⁻¹ means matrix inverse'],
],
terms:[['Outcome (dependent variable)','The variable you\'re trying to explain or predict.'],['Predictor','A variable used to explain the outcome.'],['Coefficient (slope)','The expected change in the outcome for a one-unit change in a predictor.'],['Intercept','The predicted outcome when all predictors are 0.'],['Residual','The difference between an observed and a predicted value.'],['R²','The share of outcome variance the model explains.']],
r2:{title:'Regression models for the CRMHL trial', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>Regression is the workhorse of the course. You'll fit a simple regression, then the model a trial analyst would actually report, post-test stigma on condition <i>adjusting for</i> pre-test stigma (ANCOVA), then a multiple regression of help-seeking intention, an interaction model for equity, and residual diagnostics.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv") |>
  mutate(condition = factor(condition, levels = c("control", "CRMHL")))
d <- survey |> filter(!is.na(stigma_post))

# 1. Simple regression: help-seeking intention on literacy
m1 <- lm(help_intent ~ mhl_post, data = survey)
round(coef(m1), 3)
round(summary(m1)$r.squared, 3)

# The slope is r * (sd_y / sd_x)
cc <- survey |> filter(!is.na(help_intent))
round(cor(cc$mhl_post, cc$help_intent) * sd(cc$help_intent) / sd(cc$mhl_post), 3)

# 2. The trial model: condition, unadjusted and adjusted for baseline
m_unadj <- lm(stigma_post ~ condition, data = d)
m_ancova <- lm(stigma_post ~ condition + stigma_pre, data = d)
summary(m_ancova)
round(rbind(unadjusted = c(coef(m_unadj)[2],  confint(m_unadj)[2, ]),
            adjusted   = c(coef(m_ancova)[2], confint(m_ancova)[2, ])), 3)

# 3. Multiple regression: what predicts help-seeking intention?
m3 <- lm(help_intent ~ mhl_post + stigma_post + family_support, data = survey)
round(summary(m3)$coefficients, 3)
# Standardized coefficients: refit with z-scored variables
m3z <- lm(scale(help_intent) ~ scale(mhl_post) + scale(stigma_post) + scale(family_support),
          data = survey)
round(coef(m3z)[-1], 3)

# 4. An equity question as an interaction: is the effect different for first-gen students?
m4 <- lm(stigma_post ~ condition * first_gen + stigma_pre, data = d)
round(summary(m4)$coefficients, 3)

# 5. Diagnostics: residuals vs fitted values
diag <- data.frame(fitted = fitted(m_ancova), resid = resid(m_ancova))
ggplot(diag, aes(x = fitted, y = resid)) +
  geom_point(alpha = 0.3) +
  geom_hline(yintercept = 0, linetype = "dashed") +
  geom_smooth(method = "loess", formula = y ~ x, se = FALSE, colour = "#e8643c") +
  labs(x = "Fitted values", y = "Residuals",
       title = "No pattern and even spread: the linear model fits reasonably") +
  theme_minimal()
`, expected2:"", plots:[],
task:'Add <code>home_language</code> to the ANCOVA model. Does the condition coefficient change much? Then test the interaction <code>condition * home_language</code> with <code>anova(m_ancova_lang, m_interaction)</code>.'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const b0=+(R.int(10,60)/10).toFixed(1),b1=+(R.pick([-1,1])*R.int(5,40)/100).toFixed(2),x=R.int(2,18);return{q:`<p>A fitted model is \\(\\hat{y} = ${b0} ${b1<0?'-':'+'} ${Math.abs(b1)}x\\). What is the predicted value when x = ${x}? Give two decimals.</p>`,a:+(b0+b1*x).toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${(b0+b1*x).toFixed(2)}.</b> ${b0} ${b1<0?'−':'+'} ${Math.abs(b1)} × ${x} = ${b0} ${b1<0?'−':'+'} ${Math.abs(+(b1*x).toFixed(2))} = ${(b0+b1*x).toFixed(2)}.`}}
 if(t===1){const r=+(R.int(20,80)/100).toFixed(2),sx=R.int(2,6),sy=+(R.int(8,20)/10).toFixed(1),b=r*sy/sx;return{q:`<p>r = ${r}, SD of x = ${sx}, SD of y = ${sy}. What is the least-squares slope of y on x? Give three decimals.</p>`,a:+b.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${b.toFixed(3)}.</b> \\(b_1 = r\\,s_y/s_x = ${r} \\times ${sy}/${sx} = ${b.toFixed(3)}\\). The slope is the correlation rescaled into the units of y per unit of x.`}}
 if(t===2){const b0=+(R.int(20,35)/10).toFixed(2),b1=-+(R.int(20,50)/100).toFixed(2),b2=+(R.int(30,70)/100).toFixed(2),pre=+(R.int(10,45)/10).toFixed(1),g=R.int(0,1);const y=b0+b1*g+b2*pre;return{q:`<p>The model is \\(\\widehat{\\text{stigma}}_{post} = ${b0} ${b1<0?'-':'+'} ${Math.abs(b1)}\\,\\text{CRMHL} + ${b2}\\,\\text{stigma}_{pre}\\), where CRMHL = 1 for program students and 0 for control. Predict post-program stigma for a <b>${g?'CRMHL':'control'}</b> student with pre-test stigma ${pre}. Give two decimals.</p>`,a:+y.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${y.toFixed(2)}.</b> ${b0} ${b1<0?'−':'+'} ${Math.abs(b1)} × ${g} + ${b2} × ${pre} = ${y.toFixed(2)}. The CRMHL coefficient (${b1}) is the adjusted program effect: the difference between two students with the same pre-test score.`}}
 const sse=R.int(100,400),sst=sse+R.int(50,400);return{q:`<p>SS<sub>residual</sub> = ${sse} and SS<sub>total</sub> = ${sst}. What is R²? Give three decimals.</p>`,a:+(1-sse/sst).toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${(1-sse/sst).toFixed(3)}.</b> R² = 1 − SS<sub>residual</sub>/SS<sub>total</sub> = 1 − ${sse}/${sst} = ${(1-sse/sst).toFixed(3)}. The model explains ${(100*(1-sse/sst)).toFixed(1)}% of the variance in y.`};
},
chapterTitle:'Linear regression: the general linear model',
chapter:`<p>If you learn one statistical method deeply, make it regression. The t-test, ANOVA and correlation are all special cases of it, and almost every advanced method in this course, including logistic regression, multilevel models, structural equation models and causal inference, extends it. This chapter builds linear regression from a single predictor to the adjusted models that trial analysts actually report.</p>

<h3>The model</h3>
<p>Simple linear regression describes the outcome y as a straight-line function of a predictor x, plus error:</p>
<p>\\(y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i\\)</p>
<p>The <b>intercept</b> \\(\\beta_0\\) is the expected value of y when x = 0. The <b>slope</b> \\(\\beta_1\\) is the expected change in y for a one-unit increase in x. The <b>error</b> (or residual) \\(\\varepsilon_i\\) is everything about student i that the line doesn't capture. Greek letters denote population values; their sample estimates are written \\(b_0, b_1\\) or \\(\\hat{\\beta}_0, \\hat{\\beta}_1\\), and the fitted value is \\(\\hat{y}_i = b_0 + b_1 x_i\\).</p>

<h3>Least squares</h3>
<p>Which line fits best? The standard answer, <b>ordinary least squares</b> (OLS), chooses the line that makes the sum of squared residuals, \\(\\sum (y_i - \\hat{y}_i)^2\\), as small as possible. Calculus gives closed-form solutions:</p>
<p>\\(b_1 = \\dfrac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum (x_i - \\bar{x})^2} = r\\,\\dfrac{s_y}{s_x}, \\qquad b_0 = \\bar{y} - b_1\\bar{x}\\)</p>
<p>The slope is the correlation rescaled into units of y per unit of x, and the line always passes through the point of means \\((\\bar{x}, \\bar{y})\\). If both variables are z-scored, the slope equals r.</p>
<div class="example"><b>Worked example</b>Regressing help-seeking intention (1–7) on post-program literacy (0–20) gives \\(\\hat{y} = 3.04 + 0.15x\\). Each additional literacy point predicts about 0.15 points more intention; a student with literacy 15 is predicted to score 3.04 + 0.154 × 15 ≈ 5.4. R² = .19, the square of the correlation of .43 from Chapter 7.1.</div>

<h3>R²: how much is explained</h3>
<p>Regression partitions variability just as ANOVA does: \\(SS_{\\text{total}} = SS_{\\text{model}} + SS_{\\text{residual}}\\). The <b>coefficient of determination</b>,</p>
<p>\\(R^2 = 1 - \\dfrac{SS_{\\text{residual}}}{SS_{\\text{total}}}\\)</p>
<p>is the proportion of variance in y explained by the model. Adding predictors can never lower R², even useless ones, so <b>adjusted R²</b> penalizes model size. A low R² doesn't make a model useless: a program effect can be real and important while explaining only a few percent of the variance in individual outcomes.</p>

<h3>Inference for coefficients</h3>
<p>Each coefficient has a standard error, computed from the residual variance and the spread of the predictor. The t statistic \\(b_1/SE(b_1)\\) tests H₀: β₁ = 0 with n − p − 1 degrees of freedom (p is the number of predictors), and \\(b_1 \\pm t_{.975} \\times SE\\) gives the CI. The overall F test asks whether the model as a whole explains more than an intercept alone.</p>

<h3>Multiple regression: holding other variables constant</h3>
<p>With several predictors,</p>
<p>\\(y_i = \\beta_0 + \\beta_1 x_{1i} + \\beta_2 x_{2i} + \\dots + \\beta_p x_{pi} + \\varepsilon_i\\)</p>
<p>each slope is a <b>partial</b> effect: the expected change in y for a one-unit change in that predictor, <i>holding the other predictors constant</i>. This is regression's most powerful and most misunderstood feature. In the case study, literacy (b = 0.14) and stigma (b = −0.72) both predict help-seeking intention when entered together, while family support adds little once they're included (b = 0.09, p = .15). "Holding constant" is statistical, not experimental: it compares students who happen to have the same values on the other predictors, and it only adjusts for variables in the model, measured without error.</p>

<h3>Categorical predictors</h3>
<p>A categorical predictor enters as <b>dummy variables</b>: for condition, a variable equal to 1 for CRMHL and 0 for control (the reference group). Its coefficient is the difference in means between the groups. A factor with k levels needs k − 1 dummies. A regression with only dummies is an ANOVA; with only one dummy, it's a t-test.</p>

<h3>Adjusting for baseline: the ANCOVA model</h3>
<p>In a pre-post trial, the recommended analysis regresses the post-test on condition and the pre-test:</p>
<p>\\(\\text{stigma}_{post} = \\beta_0 + \\beta_1\\,\\text{CRMHL} + \\beta_2\\,\\text{stigma}_{pre} + \\varepsilon\\)</p>
<p>\\(\\beta_1\\) is the program effect comparing students with the same baseline stigma. Because randomization balances baseline scores on average, the adjustment doesn't change what's estimated, but it removes the large part of post-test variation that baseline explains, so the estimate is more precise. In the case study, the unadjusted effect is −0.42 (95% CI [−0.54, −0.31]) and the adjusted effect is −0.38 (95% CI [−0.47, −0.28]): a narrower interval, and a slightly different estimate because of chance baseline imbalance. This model is generally preferred over analyzing change scores (Vickers &amp; Altman, 2001).</p>

<h3>Interactions</h3>
<p>To ask whether the program's effect depends on another variable, add a product term:</p>
<p>\\(y = \\beta_0 + \\beta_1\\,\\text{CRMHL} + \\beta_2\\,\\text{FirstGen} + \\beta_3\\,(\\text{CRMHL} \\times \\text{FirstGen}) + \\dots\\)</p>
<p>Now \\(\\beta_1\\) is the program effect for continuing-generation students (when FirstGen = 0), and \\(\\beta_3\\) is how much larger or smaller it is for first-generation students. In the case study, \\(\\beta_3\\) is small and its CI includes 0. With an interaction in the model, main-effect coefficients are conditional effects, so interpret them at specific values, and center continuous moderators so 0 is meaningful (Chapter 4.4).</p>

<h3>Assumptions and diagnostics</h3>
<p>The acronym LINE helps: <b>L</b>inearity (the mean of y is a straight-line function of the predictors), <b>I</b>ndependence of errors, <b>N</b>ormality of errors (mostly matters for small samples and prediction intervals) and <b>E</b>qual variance of errors (homoscedasticity). Check them with residual plots: residuals against fitted values should show no curve and an even band. Also look for <b>influential points</b> with Cook's distance, and for <b>multicollinearity</b>, highly correlated predictors that make individual coefficients unstable (check variance inflation factors). When variances are unequal, heteroscedasticity-robust standard errors fix the inference; when observations are clustered, use multilevel models (Chapter 12.1).</p>
<div class="warn"><b>Common mistake</b>Reading regression coefficients from observational data as causal effects. "Students with higher literacy have higher intentions, holding stigma constant" is a description. A causal claim needs randomization or the careful assumptions of Chapter 12.4. Adding more control variables doesn't automatically help, and controlling for a variable caused by the predictor can introduce bias.</div>

<div class="research"><b>In research</b>For a CRMHL trial, the primary analysis is typically an ANCOVA-type model of the post-test on condition and baseline, extended to a multilevel model for schools, with planned interactions for equity questions. Report unstandardized coefficients with CIs in the outcome's units, plus a standardized effect size. In APA tables, give b, SE, 95% CI and p for each predictor, and R² for the model.</div>

<div class="summary"><b>Summary</b><ul>
<li>y = β₀ + β₁x + ε: intercept, slope, error.</li>
<li>OLS minimizes squared residuals; b₁ = r s_y/s_x and the line passes through the means.</li>
<li>R² is the proportion of variance explained; adjusted R² penalizes extra predictors.</li>
<li>In multiple regression, each slope holds the other predictors constant, statistically.</li>
<li>Dummy variables make t-tests and ANOVA special cases of regression.</li>
<li>Adjusting for baseline (ANCOVA) gives more precise trial estimates.</li>
<li>Product terms test whether effects differ across groups.</li>
<li>Check linearity, independence, normality and equal variance with residual plots.</li></ul></div>`,
//@@story
story:{title:'Episode 25: Drawing the best line', panels:[
 {bg:'meeting', board:'intention = ? + ? × support', chars:[{who:'santos', x:85, mood:'think', say:'If a student\'s family support goes up one point, how much does intention change?'},{who:'linh', x:240, mood:'excited', flip:true, pose:'clipboard'}]},
 {bg:'class', board:'ŷ = 4.00 + 0.21 x', chars:[{who:'linh', x:85, mood:'happy', pose:'point', say:'The slope says: about 0.21 points more per point of support.'},{who:'amara', x:240, mood:'smile', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'Add the program and baseline stigma, and we compare like with like.'},{who:'mateo', x:240, mood:'think', flip:true, say:'Holding the others constant!'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Least squares picks the line with the smallest total squared miss.'}]}
]},
pictures:[
 {at:'Least squares</h3>', svg:'<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Points around a fitted line with vertical residual lines drawn from each point to the line."><rect width="320" height="180" fill="#f3f7ff"/><line x1="20" y1="150" x2="300" y2="40" stroke="#1d7a4c" stroke-width="3"/>'+[[40,120],[70,140],[100,95],[130,120],[160,70],[190,100],[220,60],[250,80],[280,35]].map(function(p){var ly=150-(p[0]-20)*110/280;return '<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+p[0]+'" y2="'+ly+'" stroke="#e8643c" stroke-width="2"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="#2f6fe0"/>'}).join('')+'<text x="300" y="170" text-anchor="end" font-size="11" fill="#e8643c">residuals: the misses</text></svg>', caption:'The best line makes the sum of the squared orange misses as small as possible.'},
 {at:'Multiple regression: holding other variables constant</h3>', tip:'Each coefficient in a multiple regression is the effect of that variable <i>for students who are the same on the other predictors</i>.'}
],
challenges:[
 {title:'Fit the line', who:'linh', mood:'excited', ask:'Fit intention on family support and read the slope.',
  task:'<p><code>lm(outcome ~ predictor, data)</code>, then <code>coef()</code>.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
fit <- lm(help_intent ~ ___, data = survey)
round(coef(fit), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
fit <- lm(help_intent ~ family_support, data = survey)
round(coef(fit), 3)
`, check:String.raw`
if (!exists("fit") || !("family_support" %in% names(coef(fit)))) "Use family_support as the predictor." else TRUE
`, hint:'The predictor goes after the <code>~</code>.', win:'Intercept 4.00, slope 0.21.'},
 {title:'Predict a student', who:'amara', mood:'smile', ask:'What does the model predict for a student with support = 5?',
  task:'<p><code>predict()</code> needs a data frame with the predictor column.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
fit <- lm(help_intent ~ family_support, data = survey)
pred5 <- predict(fit, newdata = data.frame(family_support = ___))
round(pred5, 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
fit <- lm(help_intent ~ family_support, data = survey)
pred5 <- predict(fit, newdata = data.frame(family_support = 5))
round(pred5, 3)
`, check:String.raw`
if (!exists("pred5") || abs(pred5 - (4.00102 + 5 * 0.213999)) > 0.001) "Predict for family_support = 5." else TRUE
`, hint:'Put 5 in the blank.', win:'About 5.07: 4.00 + 5 × 0.21.'},
 {title:'Holding things constant', who:'rivera', mood:'think', ask:'Add the program and baseline stigma. What happens to the support slope?',
  task:'<p>Add predictors with <code>+</code>. Compare the family_support coefficient with Challenge 1.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
fit2 <- lm(help_intent ~ family_support + stigma_pre + ___, data = survey)
round(coef(fit2), 3)
round(summary(fit2)$r.squared, 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
fit2 <- lm(help_intent ~ family_support + stigma_pre + condition, data = survey)
round(coef(fit2), 3)
round(summary(fit2)$r.squared, 3)
`, check:String.raw`
if (!exists("fit2") || !("conditioncontrol" %in% names(coef(fit2)))) "Add condition as the third predictor." else TRUE
`, hint:'The program variable is <code>condition</code>.', win:'The support slope drops to 0.12, and R² rises from 0.01 to 0.09. Control schools score 0.56 lower, holding the rest constant.'}
],
//@@end
//@@comic
comic:[{"cap": "Linh wants to PREDICT help-seeking from literacy, not just correlate them.", "bg": "office", "w": 2, "chars": [{"who": "linh", "mood": "think", "say": "If a student scores 15 on literacy, what intention should we expect?", "x": 85}, {"who": "rivera", "mood": "smile", "say": "Then learn the one method almost everything else extends: regression.", "x": 240, "flip": true}]}, {"cap": "The model.", "w": 2, "board": "<div class=\"math-box\">$$y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$$</div>\nβ₀: expected y when x = 0. β₁: expected change in y per one-unit increase in x. ε<sub>i</sub>: everything the line misses. Estimates: b₀, b₁, and ŷ<sub>i</sub> = b₀ + b₁x<sub>i</sub>.", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Least squares: minimize the squared residuals.", "w": 2, "board": "<div class=\"math-box\">$$b_1 = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum (x_i - \\bar{x})^2} = r\\,\\frac{s_y}{s_x}, \\qquad b_0 = \\bar{y} - b_1\\bar{x}$$</div>\nThe line always passes through (x̄, ȳ). With z-scores, the slope is r.", "bg": "#ffffff"}, {"bg": "class", "boardText": "ŷ = 3.04 + 0.15x", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "Each literacy point predicts about 0.15 more intention. Literacy 15: 3.04 + 0.154 × 15 ≈ 5.4.", "x": 85}, {"who": "linh", "mood": "excited", "say": "And R² = .19, which is .43 squared!", "x": 240, "flip": true}]}, {"cap": "R²: how much is explained.", "w": 2, "board": "<div class=\"math-box\">$$SS_{\\text{total}} = SS_{\\text{model}} + SS_{\\text{residual}} \\qquad R^2 = 1 - \\frac{SS_{\\text{residual}}}{SS_{\\text{total}}}$$</div>\nUseless predictors never lower R², so adjusted R² penalizes size. A low R² doesn't mean a useless effect.", "bg": "#ffffff"}, {"cap": "Inference.", "bg": "class", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "t = b₁/SE(b₁) with n − p − 1 df tests β₁ = 0. b₁ ± t* × SE is the CI. The F test asks if the whole model beats an intercept alone.", "x": 160}]}, {"cap": "Multiple regression.", "w": 2, "board": "<div class=\"math-box\">$$y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\dots + \\varepsilon \\qquad \\hat{\\boldsymbol\\beta} = (X^\\top X)^{-1}X^\\top y$$</div>\nEach slope is the change in y holding the OTHER predictors constant.", "bg": "#ffffff"}, {"bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "Literacy b = 0.14 and stigma b = −0.72 both predict intention together. Family support adds little: b = 0.09, p = .15.", "x": 85}, {"who": "mateo", "mood": "worried", "say": "\"Holding constant\" is only statistical, and only for variables in the model.", "x": 240, "flip": true}]}, {"cap": "Categorical predictors: dummy variables.", "w": 2, "board": "<p>CRMHL = 1, control = 0 (reference). The coefficient is the difference in means. k levels need k − 1 dummies. Only dummies = ANOVA; one dummy = t-test.</p>", "bg": "#ffffff"}, {"cap": "The ANCOVA model for our trial.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "stigma_post = β₀ + β₁·CRMHL + β₂·stigma_pre + ε. β₁ compares students with the same baseline.", "x": 85}, {"who": "linh", "mood": "happy", "say": "Unadjusted: −0.42 [−0.54, −0.31]. Adjusted: −0.38 [−0.47, −0.28]. Narrower! Preferred over change scores.", "x": 240, "flip": true}]}, {"pic": 1, "w": 2}, {"cap": "Interactions: does the effect depend on something?", "w": 2, "board": "<div class=\"math-box\">$$y = \\beta_0 + \\beta_1\\text{CRMHL} + \\beta_2\\text{FirstGen} + \\beta_3(\\text{CRMHL} \\times \\text{FirstGen})$$</div>\nβ₁: effect for continuing-generation students. β₃: how much it differs for first-gen. Ours is small, CI includes 0. Center continuous moderators.", "bg": "#ffffff"}, {"cap": "Assumptions: LINE.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "Linearity, Independent errors, Normal errors, Equal variance. Plot residuals against fitted values: no curve, an even band.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "t-tests, ANOVA and correlation are all regression in disguise!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'ŷ = 20 + 5x. Predict y when x = 7.',o:['27','55','140'],a:1,w:'20 + 5 × 7 = 55.'},
 {q:'In a multiple regression, the coefficient for sleep means:',o:['The correlation between sleep and attention','The change in attention per hour of sleep, holding other predictors constant','The share of variance sleep explains'],a:1,w:'Each coefficient is a partial effect, with the other predictors held fixed.'},
 {q:'R² = 0.36 means:',o:['36% of points are on the line','The model explains 36% of the variance in y','r = 0.36'],a:1,w:'R² is the share of outcome variance explained. In simple regression, r = ±0.6 here.'}],
derive:`<p><b>Deriving the least-squares estimates with calculus.</b> Minimize the sum of squared residuals:</p>
<div class="math-box" data-say="S is the sum of squared residuals for a candidate intercept and slope.">$$S(b_0, b_1) = \\sum_{i=1}^{n}(y_i - b_0 - b_1 x_i)^2$$</div>
<p>Set the partial derivative with respect to \\(b_0\\) to zero:</p>
<div class="math-box" data-say="Setting the derivative with respect to the intercept to zero gives b-zero equals y-bar minus b-one times x-bar.">$$\\frac{\\partial S}{\\partial b_0} = -2\\sum (y_i - b_0 - b_1 x_i) = 0 \\;\\Rightarrow\\; b_0 = \\bar{y} - b_1\\bar{x}$$</div>
<p>So the line always passes through \\((\\bar{x}, \\bar{y})\\). Now the derivative with respect to \\(b_1\\), substituting \\(b_0\\):</p>
<div class="math-box" data-say="Setting the derivative with respect to the slope to zero and substituting gives b-one as a ratio of sums.">$$\\frac{\\partial S}{\\partial b_1} = -2\\sum x_i\\big[(y_i - \\bar{y}) - b_1(x_i - \\bar{x})\\big] = 0 \\;\\Rightarrow\\; b_1 = \\frac{\\sum x_i(y_i - \\bar{y})}{\\sum x_i(x_i - \\bar{x})}$$</div>
<p>Because \\(\\sum \\bar{x}(y_i - \\bar{y}) = 0\\) and \\(\\sum \\bar{x}(x_i - \\bar{x}) = 0\\), you can replace \\(x_i\\) with \\(x_i - \\bar{x}\\) in both sums:</p>
<div class="math-box" data-say="Centering the sums gives the familiar formula: slope equals covariance over the variance of x, or r times s-y over s-x.">$$b_1 = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum (x_i - \\bar{x})^2} = \\frac{\\text{cov}(x, y)}{s_x^2} = r\\frac{s_y}{s_x}$$</div>
<p><b>Consequences you can quote:</b> the two "normal equations" above say the residuals sum to zero and are uncorrelated with \\(x\\). In matrix form, for any number of predictors, the same conditions are \\(X^\\top(y - Xb) = 0\\), giving</p>
<div class="math-box" data-say="In matrix form, the normal equations X-transpose-X times b equal X-transpose-y, so beta-hat equals (X-transpose-X) inverse times X-transpose-y.">$$X^\\top X\\, b = X^\\top y \\;\\Rightarrow\\; \\hat{\\beta} = (X^\\top X)^{-1} X^\\top y$$</div>
<p>In simple regression, \\(R^2 = r^2\\).</p>`,
defend:[
{q:`Why did you include those covariates in your regression?`,a:`To estimate the association between my predictor and the outcome holding them constant. I chose covariates on substantive grounds, as plausible confounders that affect both predictor and outcome, specified in advance, not because they were significant. I avoided adjusting for variables that are consequences of the predictor (mediators or colliders).`},
{q:`How did you check the model's assumptions?`,a:`I plotted residuals against fitted values (for nonlinearity and unequal variance), checked a Q-Q plot of residuals, looked for influential points with Cook's distance, and considered whether observations were independent. Where variance was unequal I'd use robust standard errors; for clustered data, a multilevel model.`},
{q:`Derive the least-squares slope.`,a:`Minimize Σ(yᵢ − b₀ − b₁xᵢ)². Setting ∂/∂b₀ = 0 gives b₀ = ȳ − b₁x̄; setting ∂/∂b₁ = 0 and substituting gives b₁ = Σ(xᵢ − x̄)(yᵢ − ȳ) / Σ(xᵢ − x̄)², which equals r·s_y/s_x.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 7: "Linear regression," "Residuals and sum of squares" and "Multiple linear regression and beta coefficients."',
next:['7.3 Evaluating regression models','7-3-evaluating-regression.html']
});
