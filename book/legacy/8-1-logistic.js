Lesson({
id:'8.1', level:8, topic:'Logistic regression and classification', title:'Logistic regression',
question:'How do I model a yes/no outcome, such as whether a student seeks help?',
intro:`<p>Two hundred students completed a mental health stigma scale (0 to 10) and reported whether they sought help the last time they struggled (yes or no). A straight line can predict probabilities below 0 or above 1. Logistic regression bends the line into an S-curve that stays between 0 and 1.</p>`,
predict:{q:'in logistic regression, each one-point increase in stigma changes which quantity by a constant amount?', options:['The probability of seeking help','The log-odds of seeking help'], answer:1,
 go:'Adjust the intercept and slope to fit the curve to the dots. Watch the odds ratio. Then tap "Fit by maximum likelihood."',
 reveal:'The model is linear on the log-odds scale. So the effect on probability is largest in the middle of the curve and small near 0 or 1, but every point of stigma multiplies the odds by the same factor, the odds ratio.'},
lab(el,A){
 const st=A.state; st.b0=st.b0??0; st.b1=st.b1??0;
 const r=A.S.rng(61), xs=Array.from({length:200},()=>r()*10), ys=xs.map(x=>r()<1/(1+Math.exp(-(2-0.5*x)))?1:0);
 const ll=(b0,b1)=>A.S.sum(xs.map((x,i)=>{const p=1/(1+Math.exp(-(b0+b1*x)));return ys[i]?Math.log(p):Math.log(1-p)}));
 let fit=[0,0];for(let k=0;k<50;k++){let g0=0,g1=0,h00=0,h01=0,h11=0;xs.forEach((x,i)=>{const p=1/(1+Math.exp(-(fit[0]+fit[1]*x))),w=p*(1-p);g0+=ys[i]-p;g1+=(ys[i]-p)*x;h00+=w;h01+=w*x;h11+=w*x*x});const det=h00*h11-h01*h01;fit=[fit[0]+(h11*g0-h01*g1)/det,fit[1]+(-h01*g0+h00*g1)/det]}
 const svg=A.svg(el,230,'Help-seeking by stigma score with logistic curve');
 const set=A.stats(el,[{id:'or',label:'Odds ratio per point',color:'var(--c)'},{id:'ll',label:'Log-likelihood (higher is better)'},{id:'best',label:'Best possible',color:'var(--a)'}]);
 const draw=w=>{const x=A.D.scale(0,10,30,w-16),y=A.D.scale(0,1,190,16);let h=A.D.axis(x,0,10,1,206,w,'stigma score');
  h+=`<text x="26" y="${y(1)+4}" text-anchor="end" font-size="12" fill="var(--mute)">yes</text><text x="26" y="${y(0)+4}" text-anchor="end" font-size="12" fill="var(--mute)">no</text>`;
  xs.forEach((v,i)=>{h+=`<circle cx="${x(v)}" cy="${y(ys[i])+((i*13)%17-8)*(ys[i]?1:-1)*0.6}" r="3.5" fill="${ys[i]?'var(--b)':'var(--mute)'}" opacity=".5"/>`});
  let p='';for(let i=0;i<=100;i++){const v=i/10;p+=`${i?'L':'M'}${x(v)},${y(1/(1+Math.exp(-(st.b0+st.b1*v))))}`}h+=`<path d="${p}" fill="none" stroke="var(--c)" stroke-width="3"/>`;
  svg.innerHTML=h;set('or',Math.exp(st.b1).toFixed(2));set('ll',ll(st.b0,st.b1).toFixed(1));set('best',ll(fit[0],fit[1]).toFixed(1));};
 const re=A.resize(svg,draw);
 const s0=A.slider(el,{id:'b0',label:'Intercept β₀',min:-4,max:6,step:0.1,value:st.b0,fmt:v=>v.toFixed(1),on:v=>{st.b0=v;A.save();re()}});
 const s1=A.slider(el,{id:'b1',label:'Slope β₁',min:-2,max:1,step:0.05,value:st.b1,fmt:v=>v.toFixed(2),on:v=>{st.b1=v;A.save();re()}});
 const b=A.div(el,'btns');A.button(b,'Fit by maximum likelihood',()=>{st.b0=+fit[0].toFixed(1);st.b1=+fit[1].toFixed(2);s0.set(st.b0);s1.set(st.b1);A.save();re();A.done(`Fitted: β₁ = ${fit[1].toFixed(2)}, so each stigma point multiplies the odds of seeking help by ${Math.exp(fit[1]).toFixed(2)}.`)},'primary');
},
mathTitle:'Odds, log-odds and the logistic model',
math:`<p>If the probability of seeking help is \\(p\\), the <b>odds</b> are \\(p/(1-p)\\). A probability of 0.8 is odds of 4 (4 to 1). The <b>log-odds</b> (logit) can be any number, so it can be modeled with a straight line:</p>
<div class="math-box" data-say="The log of the odds of the outcome is a straight-line function of x.">$$\\log\\!\\left(\\frac{p}{1-p}\\right) = \\beta_0 + \\beta_1 x$$</div>
<p>Solving for \\(p\\) gives the S-shaped logistic function:</p>
<div class="math-box" data-say="The predicted probability is 1 divided by 1 plus e to the minus linear predictor: an S-shaped curve between 0 and 1.">$$p = \\frac{1}{1 + e^{-(\\beta_0 + \\beta_1 x)}}$$</div>
<p><b>Interpreting \\(\\beta_1\\):</b> each one-unit increase in \\(x\\) adds \\(\\beta_1\\) to the log-odds, which multiplies the odds by \\(e^{\\beta_1}\\), the <b>odds ratio</b>. With \\(\\beta_1 = -0.5\\), the odds ratio is \\(e^{-0.5} \\approx 0.61\\): each stigma point cuts the odds of seeking help by about 39%.</p>
<p>The coefficients are found by <b>maximum likelihood</b>: the values that make the observed yes/no answers most probable. There's no closed-form solution, so software iterates.</p>
<h3>Generalized linear models</h3>
<p>Logistic regression is one <b>GLM</b>. Others pair a different outcome distribution with a link function: <b>Poisson</b> regression for counts (absences, counseling visits) uses a log link, and <b>ordinal</b> logistic regression handles Likert outcomes.</p>`,
r:{code:String.raw`
set.seed(61)
stigma <- runif(200, 0, 10)
sought_help <- rbinom(200, 1, plogis(2 - 0.5 * stigma))

fit <- glm(sought_help ~ stigma, family = binomial)
round(coef(summary(fit)), 3)

# Odds ratio and 95% CI
round(exp(coef(fit)), 2)
round(exp(confint.default(fit)), 2)

# Predicted probability at stigma = 2 and stigma = 8
round(predict(fit, newdata = data.frame(stigma = c(2, 8)), type = "response"), 2)

# A Poisson GLM for counts uses the same machinery
visits <- rpois(200, exp(1.2 - 0.1 * stigma))
round(exp(coef(glm(visits ~ stigma, family = poisson))), 2)
`, expected:""},
task:'Add a second predictor, such as <code>grade &lt;- sample(6:8, 200, replace = TRUE)</code>, to the model. Interpret its odds ratio.',
symbols:[
[/(?<![A-Za-z\\])p(?![A-Za-z])|p_i/,'p','p: the probability of the outcome (seeking help); pᵢ is student i\'s predicted probability'],
[/\\eta/,'\\eta','eta: the linear predictor, β₀ + β₁x'],
[/\\ell/,'\\ell','the log-likelihood: how probable the observed 0/1 answers are under the model (larger is better)'],
[/\\partial/,'\\partial','partial derivative'],
[/y_i/,'y_i','yᵢ: student i\'s outcome, 1 = sought help, 0 = did not'],
[/\\text\{odds\}/,'\\text{odds}','odds: p/(1 − p), the probability of yes over the probability of no',1],
],
terms:[['Binary outcome','An outcome with two values, like sought help (yes/no).'],['Odds','The probability of yes divided by the probability of no.'],['Log-odds (logit)','The logarithm of the odds.'],['Odds ratio','How much the odds multiply for a one-unit increase in a predictor.'],['Maximum likelihood','Choosing the parameter values that make the observed data most probable.'],['GLM','Generalized linear model: regression extended to binary, count and other outcomes.']],
r2:{title:'Did CRMHL increase actual help-seeking? A logistic regression', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>Actual help-seeking is a yes/no outcome, so linear regression is the wrong tool. You'll fit a logistic regression of help-seeking on condition and baseline scores, convert coefficients into odds ratios, then into predicted probabilities a principal could understand, and plot how the probability of seeking help changes with baseline stigma in each condition.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv") |>
  mutate(condition = factor(condition, levels = c("control", "CRMHL")))
d <- survey |> filter(!is.na(sought_help))

# 1. Odds and odds ratio by hand from the 2 x 2 table
tab <- table(d$condition, d$sought_help)
tab
odds <- tab[, "1"] / tab[, "0"]
round(c(odds_control = odds[["control"]], odds_CRMHL = odds[["CRMHL"]],
        odds_ratio = odds[["CRMHL"]] / odds[["control"]]), 3)

# 2. The same odds ratio from a logistic regression
m0 <- glm(sought_help ~ condition, family = binomial, data = d)
round(exp(coef(m0)), 3)

# 3. Adjusting for baseline stigma and literacy
m1 <- glm(sought_help ~ condition + stigma_pre + mhl_pre, family = binomial, data = d)
round(summary(m1)$coefficients, 3)
round(exp(cbind(OR = coef(m1), confint.default(m1))), 3)   # odds ratios with 95% Wald CIs

# 4. Predicted probabilities: an average student in each condition
newd <- data.frame(condition = c("control", "CRMHL"),
                   stigma_pre = mean(d$stigma_pre), mhl_pre = mean(d$mhl_pre))
round(predict(m1, newdata = newd, type = "response"), 3)

# Average marginal effect: predict everyone under each condition, then average
p_ctrl <- predict(m1, newdata = mutate(d, condition = "control"), type = "response")
p_crm  <- predict(m1, newdata = mutate(d, condition = "CRMHL"),  type = "response")
round(c(risk_difference = mean(p_crm - p_ctrl)), 3)

# 5. The S-shaped curve across baseline stigma
grid <- expand.grid(stigma_pre = seq(1, 5, by = 0.1), condition = c("control", "CRMHL"),
                    mhl_pre = mean(d$mhl_pre))
grid$p <- predict(m1, newdata = grid, type = "response")
ggplot(grid, aes(x = stigma_pre, y = p, colour = condition)) +
  geom_line(linewidth = 1.2) +
  scale_colour_manual(values = c(control = "grey45", CRMHL = "#c2185b")) +
  scale_y_continuous(labels = function(x) paste0(round(100 * x), "%"), limits = c(0, 0.6)) +
  labs(x = "Baseline stigma (1-5)", y = "Predicted probability of seeking help",
       colour = NULL, title = "Probability of seeking help, by baseline stigma") +
  theme_minimal()

# 6. Classification table at a 0.5 cutoff (a weak use of the model)
table(observed = d$sought_help, predicted = as.integer(fitted(m1) > 0.5))
`, expected2:"", plots:[],
task:'Add an interaction <code>condition * stigma_pre</code> to the model. Is the program\'s effect on the odds of seeking help different for students who started with high stigma? Compare the models with <code>anova(m1, m2, test = "Chisq")</code>.'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const p=R.pick([0.1,0.2,0.25,0.4,0.5,0.6,0.75,0.8]);return{q:`<p>A probability is ${p}. What are the <b>odds</b>? Give three decimals.</p>`,a:+(p/(1-p)).toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${(p/(1-p)).toFixed(3)}.</b> Odds = p/(1 − p) = ${p}/${+(1-p).toFixed(2)} = ${(p/(1-p)).toFixed(3)}. ${p<0.5?'Odds below 1 mean the event is less likely than not.':p===0.5?'Even odds: 1 to 1.':'Odds above 1 mean the event is more likely than not.'}`}}
 if(t===1){const b0=+(R.int(-200,50)/100).toFixed(2),b1=+(R.pick([-1,1])*R.int(10,80)/100).toFixed(2),x=R.int(0,4),eta=b0+b1*x,p=1/(1+Math.exp(-eta));return{q:`<p>A logistic model gives \\(\\text{logit}(p) = ${b0} ${b1<0?'-':'+'} ${Math.abs(b1)}x\\). What is the predicted <b>probability</b> when x = ${x}? Give three decimals.</p>`,a:+p.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${p.toFixed(3)}.</b> Log-odds = ${b0} ${b1<0?'−':'+'} ${Math.abs(b1)} × ${x} = ${eta.toFixed(3)}. Then \\(p = 1/(1 + e^{-(${eta.toFixed(3)})}) = ${p.toFixed(3)}\\). In R: <code>plogis(${eta.toFixed(3)})</code>.`}}
 if(t===2){const b=+(R.pick([-1,1])*R.int(10,120)/100).toFixed(2);return{q:`<p>A logistic regression coefficient is b = ${b}. What is the <b>odds ratio</b> for a one-unit increase in x? Give three decimals.</p>`,a:+Math.exp(b).toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${Math.exp(b).toFixed(3)}.</b> OR = \\(e^{${b}} = ${Math.exp(b).toFixed(3)}\\). Each one-unit increase in x multiplies the odds by ${Math.exp(b).toFixed(3)}, ${b>0?'a '+Math.round(100*(Math.exp(b)-1))+'% increase':'a '+Math.round(100*(1-Math.exp(b)))+'% decrease'} in the odds (not the probability).`}}
 const a=R.int(20,80),b=R.int(80,200),c=R.int(20,80),dd=R.int(80,200),or=(a/b)/(c/dd);return{q:`<p>Program: ${a} sought help, ${b} did not. Comparison: ${c} sought help, ${dd} did not. What is the odds ratio (program vs comparison)? Give two decimals.</p>`,a:+or.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${or.toFixed(2)}.</b> Odds in program = ${a}/${b} = ${(a/b).toFixed(4)}; odds in comparison = ${c}/${dd} = ${(c/dd).toFixed(4)}; OR = ${(a/b).toFixed(4)}/${(c/dd).toFixed(4)} = ${or.toFixed(2)}. (Shortcut: ad/bc = ${a*dd}/${b*c}.)`};
},
chapterTitle:'Logistic regression: modeling yes-or-no outcomes',
chapter:`<p>Many of the outcomes that matter most in school mental health are binary: did a student seek help or not, were they referred, did they screen positive, did they stay in school. Linear regression handles continuous outcomes, but applied to a 0/1 outcome it predicts impossible probabilities below 0 and above 1, and its assumptions of normal, equal-variance errors fail. <b>Logistic regression</b> is the standard model for binary outcomes. It's the first <b>generalized linear model</b> in this course, and understanding odds is the key to it.</p>

<h3>Probability and odds</h3>
<p>If the probability of an event is p, its <b>odds</b> are the ratio of the probability that it happens to the probability that it doesn't:</p>
<p>\\(\\text{odds} = \\dfrac{p}{1-p}\\)</p>
<p>A probability of .20 gives odds of .20/.80 = 0.25 ("1 to 4"); a probability of .50 gives odds of 1; .80 gives 4. Probabilities run from 0 to 1, but odds run from 0 to infinity. Taking the natural log gives the <b>log-odds</b>, or <b>logit</b>, which runs from minus infinity to plus infinity and is 0 when p = .5:</p>
<p>\\(\\text{logit}(p) = \\ln\\!\\left(\\dfrac{p}{1-p}\\right)\\)</p>
<p>That unbounded scale is exactly what a linear model needs.</p>

<h3>The logistic model</h3>
<p>Logistic regression models the log-odds as a linear function of the predictors:</p>
<p>\\(\\text{logit}(p_i) = \\beta_0 + \\beta_1 x_{1i} + \\dots + \\beta_k x_{ki}\\)</p>
<p>Inverting the logit gives the probability, which follows an S-shaped (logistic) curve bounded between 0 and 1:</p>
<p>\\(p_i = \\dfrac{1}{1 + e^{-(\\beta_0 + \\beta_1 x_{1i} + \\dots)}}\\)</p>
<p>In R, <code>glm(y ~ x, family = binomial)</code> fits it, and <code>plogis()</code> converts log-odds to probabilities. The coefficients are estimated by <b>maximum likelihood</b>: the values that make the observed 0s and 1s most probable. There's no closed formula; the computer finds them iteratively.</p>

<h3>Interpreting coefficients: odds ratios</h3>
<p>A coefficient \\(\\beta_1\\) is the change in log-odds for a one-unit increase in x, which few people find intuitive. Exponentiating it gives the <b>odds ratio</b> (OR): the factor by which the odds are multiplied for each one-unit increase.</p>
<ul class="steps">
<li>OR = 1: no association.</li>
<li>OR &gt; 1: higher x, higher odds. OR = 1.5 means 50% higher odds.</li>
<li>OR &lt; 1: higher x, lower odds. OR = 0.72 means 28% lower odds.</li>
</ul>
<p>Confidence intervals are computed on the log-odds scale and exponentiated, so they're asymmetric around the OR. An interval that excludes 1 corresponds to p &lt; .05.</p>
<div class="example"><b>Worked example</b>In the case study, 110 of 283 CRMHL students and 69 of 281 control students sought help. The odds are 110/173 = 0.64 and 69/212 = 0.33, so the odds ratio is 1.95. Adjusting for baseline stigma and literacy, the OR for CRMHL is 1.93, 95% CI [1.34, 2.77]: program students had nearly twice the odds of seeking help. Each additional point of baseline stigma multiplied the odds by 0.72, about 28% lower odds of seeking help.</div>

<h3>Odds ratios are not risk ratios</h3>
<p>An odds ratio of 1.95 does <i>not</i> mean program students were 1.95 times as likely to seek help. The relative risk is 38.9%/24.6% = 1.58. The two are close only when the outcome is rare (under about 10%); for common outcomes the OR is always further from 1 than the relative risk. Misreading ORs as relative risks is one of the most common errors in published research and in the press. Odds ratios also can't be compared directly across models with different covariates, a subtle property called non-collapsibility.</p>

<h3>From odds to probabilities</h3>
<p>For most audiences, predicted probabilities are clearer than odds ratios. Two common summaries:</p>
<ul class="steps">
<li><b>Predictions for typical students:</b> set the covariates to their means and predict for each condition. In the case study, an average student's probability of seeking help is about 24% in control schools and 38% in CRMHL schools.</li>
<li><b>Average marginal effects:</b> predict every student's probability under each condition and average the differences. This gives a risk difference on the probability scale, about 14 percentage points here, that accounts for the whole sample.</li>
</ul>
<p>Because the logistic curve is S-shaped, the effect of a predictor on the probability depends on where you are on the curve. Effects are largest near p = .5 and smaller near 0 or 1, even when the odds ratio is constant. Plotting predicted probabilities across a range of a predictor, as in the R lab, makes this visible.</p>

<h3>Model fit and assumptions</h3>
<p>Logistic regression has no R² in the usual sense. Pseudo-R² measures (McFadden, Nagelkerke) exist but are hard to interpret. Better checks are <b>calibration</b> (do predicted probabilities match observed rates? group students by predicted probability and compare) and <b>discrimination</b> (the area under the ROC curve, AUC: the probability that a randomly chosen help-seeker has a higher predicted probability than a randomly chosen non-seeker). Classification tables with a 0.5 cutoff are a weak summary, especially when the outcome is uncommon: in the case study almost no student has a predicted probability above .5, so the table "predicts" that nearly everyone won't seek help, even though the model is useful.</p>
<p>Assumptions include independent observations (again, schools), a linear relationship between continuous predictors and the log-odds, no extreme multicollinearity, and enough events: a rough guide is at least 10 events (the rarer outcome) per predictor. With very rare outcomes or perfect prediction ("separation"), estimates become unstable and specialized methods (Firth's penalized likelihood) help.</p>
<div class="warn"><b>Common mistake</b>Running a linear regression or t-test on a 0/1 outcome and interpreting it as if it were logistic, or the reverse, reporting an odds ratio as "times more likely". The linear probability model can be a reasonable approximation for risk differences in randomized trials, but say which model you used and interpret its estimates on their own scale.</div>

<h3>Beyond binary outcomes</h3>
<p>Logistic regression is one member of the <b>generalized linear model</b> family, which links a linear predictor to an outcome's mean through a <b>link function</b> and uses an appropriate distribution. Counts such as counselor visits use Poisson or negative binomial regression with a log link, whose exponentiated coefficients are rate ratios. Ordered categories such as Likert responses use ordinal (proportional odds) logistic regression. Unordered categories use multinomial logistic regression. All are fitted and interpreted in the same way you've learned here.</p>

<div class="research"><b>In research</b>Actual help-seeking is the CRMHL framework's ultimate outcome, so logistic models (multilevel ones, with schools as random effects) are central to its evaluation. Report odds ratios with CIs for the technical audience, but lead your discussion with predicted probabilities and risk differences, which are easier to understand and to compare across studies. For equity questions, examine whether the program's effect on the probability scale differs across groups, not only on the odds scale.</div>

<div class="summary"><b>Summary</b><ul>
<li>Odds = p/(1 − p); the logit (log-odds) runs over all real numbers.</li>
<li>Logistic regression models the log-odds linearly; probabilities follow an S-curve.</li>
<li>Coefficients are estimated by maximum likelihood; exponentiate them to get odds ratios.</li>
<li>Odds ratios exaggerate relative risks for common outcomes; don't read them as "times as likely".</li>
<li>Predicted probabilities and average marginal effects communicate results best.</li>
<li>Assess calibration and discrimination (AUC) rather than R² or classification tables.</li>
<li>Logistic regression is part of the generalized linear model family, alongside Poisson and ordinal models.</li></ul></div>`,
//@@story
story:{title:'Episode 27: Yes or no?', panels:[
 {bg:'office', chars:[{who:'rivera', x:85, mood:'think', say:'Help-seeking is yes or no. A straight line could predict 130%!'},{who:'linh', x:240, mood:'surprised', flip:true}]},
 {bg:'class', board:'S-curve: 0 to 1', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'Logistic regression bends the line into an S that stays between 0 and 1.'},{who:'mateo', x:240, mood:'think', flip:true}]},
 {bg:'meeting', board:'odds ratio = 0.51', chars:[{who:'santos', x:85, mood:'think', say:'Control students have about HALF the odds of seeking help?'},{who:'rivera', x:240, mood:'smile', flip:true, say:'Odds, not probability. Careful!'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Coefficients are log-odds. exp() turns them into odds ratios.'}]}
]},
pictures:[
 {at:'The logistic model</h3>', svg:'<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="An S-shaped logistic curve rising from 0 to 1, with a straight line that overshoots."><rect width="320" height="170" fill="#f3f7ff"/><line x1="30" y1="140" x2="300" y2="140" stroke="#333"/><line x1="30" y1="30" x2="300" y2="30" stroke="#999" stroke-dasharray="4 3"/><text x="22" y="144" text-anchor="end" font-size="10">0</text><text x="22" y="34" text-anchor="end" font-size="10">1</text><path d="'+Array.from({length:61},function(_,i){var x=i/60,y=1/(1+Math.exp(-(x-0.5)*12));return (i?'L':'M')+(30+x*270)+','+(140-y*110)}).join(' ')+'" fill="none" stroke="#5f8a1f" stroke-width="3.5"/><line x1="30" y1="170" x2="300" y2="0" stroke="#b3261e" stroke-width="2" stroke-dasharray="6 4"/><text x="250" y="14" font-size="10" fill="#b3261e">straight line overshoots</text><text x="200" y="70" font-size="11" fill="#5f8a1f">logistic S-curve</text></svg>', caption:'Probabilities live between 0 and 1. The S-curve respects that; a straight line doesn\'t.'},
 {at:'Odds ratios are not risk ratios</h3>', tip:'Odds = p / (1 − p). A probability of 0.25 is odds of 1 to 3, about 0.33.'}
],
challenges:[
 {title:'Fit a logistic regression', who:'linh', mood:'excited', ask:'Model help-seeking by condition.',
  task:'<p><code>glm()</code> with <code>family = binomial</code> fits logistic regression.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
fit <- glm(sought_help ~ condition, family = ___, data = survey)
round(coef(fit), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
fit <- glm(sought_help ~ condition, family = binomial, data = survey)
round(coef(fit), 3)
`, check:String.raw`
if (!exists("fit") || !inherits(fit, "glm") || fit$family$family != "binomial") "Use family = binomial." else TRUE
`, hint:'The family for yes/no outcomes is <code>binomial</code>.', win:'The control coefficient is −0.67 on the log-odds scale.'},
 {title:'Turn it into an odds ratio', who:'santos', mood:'think', ask:'Say it in odds, please.',
  task:'<p><code>exp()</code> undoes the log.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
fit <- glm(sought_help ~ condition, family = binomial, data = survey)
or <- ___(coef(fit))
round(or, 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
fit <- glm(sought_help ~ condition, family = binomial, data = survey)
or <- exp(coef(fit))
round(or, 3)
`, check:String.raw`
if (!exists("or") || abs(or[["conditioncontrol"]] - 0.5119) > 0.001) "Exponentiate the coefficients with exp()." else TRUE
`, hint:'The inverse of the natural log is <code>exp()</code>.', win:'Control students have about 0.51 times the odds of seeking help.'},
 {title:'Back to probabilities', who:'amara', mood:'smile', ask:'What is the predicted chance of seeking help in each condition?',
  task:'<p><code>predict(..., type = "response")</code> returns probabilities. Compare with the raw shares.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
fit <- glm(sought_help ~ condition, family = binomial, data = survey)
probs <- predict(fit, newdata = data.frame(condition = c("CRMHL", "control")), type = "___")
round(probs, 3)
round(tapply(survey$sought_help, survey$condition, mean, na.rm = TRUE), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
fit <- glm(sought_help ~ condition, family = binomial, data = survey)
probs <- predict(fit, newdata = data.frame(condition = c("CRMHL", "control")), type = "response")
round(probs, 3)
round(tapply(survey$sought_help, survey$condition, mean, na.rm = TRUE), 3)
`, check:String.raw`
if (!exists("probs") || abs(probs[1] - 110/283) > 1e-4) "Use type = \"response\"." else TRUE
`, hint:'The probability scale is called <code>"response"</code>.', win:'0.389 and 0.246, matching the raw shares exactly for a single-predictor model.'}
],
//@@end
//@@comic
comic:[{"cap": "Linh fits a straight line to \"sought help\" (0 or 1).", "bg": "office", "w": 2, "chars": [{"who": "linh", "mood": "surprised", "say": "It predicts a probability of 1.2 for some students... and −0.1 for others!", "x": 85}, {"who": "rivera", "mood": "smile", "say": "Yes/no outcomes need a different model: logistic regression.", "x": 240, "flip": true}]}, {"cap": "From probability to odds to log-odds.", "w": 2, "board": "<div class=\"math-box\">$$\\text{odds} = \\frac{p}{1-p} \\qquad \\text{logit}(p) = \\ln\\!\\left(\\frac{p}{1-p}\\right)$$</div>\np = .20 → odds 0.25. p = .50 → odds 1. p = .80 → odds 4. Odds run 0 to ∞; log-odds run −∞ to ∞, and are 0 at p = .5.", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "The logistic model.", "w": 2, "board": "<div class=\"math-box\">$$\\text{logit}(p_i) = \\beta_0 + \\beta_1 x_i$$</div>\nSolve for p with η = β₀ + β₁x: p/(1 − p) = e<sup>η</sup>, so\n<div class=\"math-box\">$$p = \\frac{e^{\\eta}}{1 + e^{\\eta}} = \\frac{1}{1 + e^{-\\eta}}$$</div>\nAn S-curve that stays between 0 and 1.", "bg": "#ffffff"}, {"bg": "class", "boardText": "glm(y ~ x, family = binomial)", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "Fit by maximum likelihood: the coefficients that make the observed 0s and 1s most probable. The computer iterates.", "x": 160}]}, {"cap": "Odds ratios.", "w": 2, "board": "<p>Each one-unit increase in x adds β₁ to the log-odds, so it multiplies the odds by e<sup>β₁</sup>, the <b>odds ratio</b>. OR = 1: none. OR = 1.5: 50% higher odds. OR = 0.72: 28% lower odds. CIs are asymmetric; excluding 1 means p < .05.</p>", "bg": "#ffffff"}, {"cap": "Our data.", "bg": "class", "boardText": "110/173 vs 69/212", "w": 2, "chars": [{"who": "linh", "mood": "excited", "pose": "point", "say": "Odds 0.64 vs 0.33: OR = 1.95. Adjusted for baseline: 1.93, 95% CI [1.34, 2.77]!", "x": 85}, {"who": "amara", "mood": "think", "say": "Each baseline stigma point multiplies the odds by 0.72.", "x": 240, "flip": true}]}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "excited", "say": "So CRMHL students were twice as LIKELY to seek help!", "x": 160}]}, {"bg": "class", "w": 1, "sfx": "NO!", "chars": [{"who": "linh", "mood": "worried", "say": "Twice the ODDS. The risk ratio is 38.9/24.6 = 1.58.", "x": 160}]}, {"bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "ORs and risk ratios are close only for rare outcomes (under ~10%). For common ones the OR is further from 1. A very common error in the press!", "x": 160}]}, {"cap": "Probabilities are clearer.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "smile", "say": "An average student: about 24% in control, 38% in CRMHL. Average marginal effect: about 14 points.", "x": 85}, {"who": "linh", "pose": "point", "say": "Effects on probability are biggest near p = .5 and shrink near 0 or 1, even with a constant OR.", "x": 240, "flip": true}]}, {"pic": 1, "w": 2}, {"cap": "Checking fit.", "w": 2, "board": "<p>No usual R² (pseudo-R² are hard to read). Check <b>calibration</b> (do predicted probabilities match observed rates?) and <b>discrimination</b> (AUC). A 0.5-cutoff table is weak: almost nobody here is predicted above .5.</p>", "bg": "#ffffff"}, {"cap": "Generalized linear models.", "w": 2, "board": "<p>Logistic is one GLM: an outcome distribution plus a link. <b>Poisson</b> regression for counts uses a log link. <b>Ordinal logistic</b> handles Likert outcomes.</p>", "bg": "#ffffff"}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Report odds ratios with CIs, and translate them into probabilities!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'A probability of 0.75 corresponds to odds of:',o:['0.75','3','4'],a:1,w:'0.75 / 0.25 = 3, or 3 to 1.'},
 {q:'β₁ = 0.69 for a predictor. The odds ratio is about:',o:['0.69','1.69','2'],a:2,w:'e^0.69 ≈ 2, so each unit doubles the odds.'},
 {q:'Which GLM fits the number of counseling visits per student?',o:['Logistic','Poisson','Linear with a normal outcome'],a:1,w:'Counts are non-negative integers, which suits a Poisson (or negative binomial) model.'}],
derive:`<p><b>From log-odds to the S-curve.</b> Write \\(\\eta = \\beta_0 + \\beta_1 x\\) and solve \\(\\log\\big(p/(1-p)\\big) = \\eta\\) for \\(p\\):</p>
<div class="math-box" data-say="Solving the log-odds equation for p, step by step, gives the logistic function.">$$\\frac{p}{1-p} = e^{\\eta} \\;\\Rightarrow\\; p = e^{\\eta}(1 - p) \\;\\Rightarrow\\; p\\,(1 + e^{\\eta}) = e^{\\eta} \\;\\Rightarrow\\; p = \\frac{e^{\\eta}}{1 + e^{\\eta}} = \\frac{1}{1 + e^{-\\eta}}$$</div>
<p><b>Why \\(e^{\\beta_1}\\) is an odds ratio.</b> Compare the odds at \\(x + 1\\) and at \\(x\\):</p>
<div class="math-box" data-say="The ratio of the odds at x + 1 to the odds at x equals e to the beta-one: the odds ratio.">$$\\frac{\\text{odds}(x+1)}{\\text{odds}(x)} = \\frac{e^{\\beta_0 + \\beta_1(x+1)}}{e^{\\beta_0 + \\beta_1 x}} = e^{\\beta_1}$$</div>
<p>It doesn't depend on \\(x\\), so a one-unit change multiplies the odds by the same factor everywhere, even though the change in probability varies along the curve.</p>
<p><b>Maximum likelihood.</b> Each student contributes \\(p_i\\) if \\(y_i = 1\\) and \\(1 - p_i\\) if \\(y_i = 0\\), so the log-likelihood is</p>
<div class="math-box" data-say="The log-likelihood adds log p for each yes and log(1 − p) for each no; maximum likelihood finds the betas that make it largest.">$$\\ell(\\beta) = \\sum_{i=1}^{n}\\big[y_i \\log p_i + (1 - y_i)\\log(1 - p_i)\\big]$$</div>
<p>Using \\(dp/d\\eta = p(1-p)\\), the derivative with respect to \\(\\beta_1\\) simplifies to</p>
<div class="math-box" data-say="The slope of the log-likelihood with respect to beta-one is the sum of each residual (y minus p) times x.">$$\\frac{\\partial \\ell}{\\partial \\beta_1} = \\sum_{i=1}^{n}(y_i - p_i)\\,x_i$$</div>
<p>Setting this (and the \\(\\beta_0\\) version, \\(\\sum (y_i - p_i) = 0\\)) to zero has no closed-form solution, so software iterates: Newton–Raphson, called iteratively reweighted least squares for GLMs. The "Fit" button in the experiment ran exactly this.</p>`,
defend:[
{q:`Why logistic regression instead of ordinary regression on the 0/1 outcome?`,a:`A linear model can predict probabilities below 0 or above 1, assumes constant error variance (impossible for a binary outcome, whose variance is p(1 − p)), and assumes the effect on probability is the same everywhere. Logistic regression keeps predictions between 0 and 1 and models a constant effect on the log-odds.`},
{q:`Interpret an odds ratio of 0.66 for stigma.`,a:`Each one-point increase in stigma multiplies the odds of seeking help by 0.66, a 34% reduction in the odds, holding other predictors constant. Because odds aren't probabilities, I'd also report predicted probabilities at meaningful stigma values.`},
{q:`Why can an odds ratio be misleading when the outcome is common?`,a:`When the outcome is common (say over 10–20%), the odds ratio is further from 1 than the risk ratio, so reading it as "times as likely" overstates the effect. Reporting predicted probabilities or risk differences avoids that.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 8: "Logistic regression," "Logistic regression intuition" and "Understanding the log-odds."',
next:['8.2 Verifying classification models','8-2-classification.html']
});
