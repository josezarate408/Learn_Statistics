Lesson({
id:'12.5', level:12, topic:'Bayesian thinking', title:'Bayesian thinking',
question:'How should new data update what I already believe?',
intro:`<p>Across past schools, about 30% of students who struggled sought help. A new school pilots a program, and 6 of the first 10 students who struggled sought help. Bayesian analysis combines what you knew before (the prior) with the new data to give an updated belief (the posterior).</p>`,
predict:{q:'your prior is strong, worth about 100 students\' worth of past data. After seeing 6 of 10, the posterior mean will be near:', options:['30–35%','About 45%','About 60%'], answer:0,
 go:'Move the sliders. Weaken the prior, then increase the new data (keeping 60% success) to 200 or more students.',
 reveal:'With a strong prior and only 10 new students, the posterior barely moves from 30%, to about 33%. As data accumulate, they outweigh the prior and the posterior moves toward 60%. A weak prior lets even small samples move your belief a lot.'},
lab(el,A){
 const st=A.state; st.s=st.s??100; st.n=st.n??10;
 const lb=(x,a,b)=>(a-1)*Math.log(x)+(b-1)*Math.log(1-x)-(A.S.lgamma(a)+A.S.lgamma(b)-A.S.lgamma(a+b));
 const qb=(p,a,b)=>{let lo=0,hi=1;for(let i=0;i<60;i++){const m=(lo+hi)/2;A.S.ibeta(m,a,b)<p?lo=m:hi=m}return(lo+hi)/2};
 const svg=A.svg(el,230,'Prior, likelihood and posterior');
 const set=A.stats(el,[{id:'pm',label:'Posterior mean',color:'var(--c)'},{id:'ci',label:'95% credible interval'}]);
 const draw=w=>{const a=0.3*st.s,b=0.7*st.s,k=Math.round(0.6*st.n),pa=a+k,pb=b+st.n-k,x=A.D.scale(0,1,24,w-16);
  const curve=(f,c,dash)=>{const pts=[];for(let i=1;i<200;i++){const v=i/200;pts.push([v,f(v)])}const m=Math.max(...pts.map(p=>p[1]));return`<path d="${pts.map(([v,d],i)=>`${i?'L':'M'}${x(v)},${190-170*d/m}`).join('')}" fill="none" stroke="${c}" stroke-width="3"${dash?' stroke-dasharray="7 5"':''}/>`};
  let h=A.D.axis(x,0,1,0.1,190,w,'share of students who seek help',v=>Math.round(v*100)+'%');
  h+=curve(v=>Math.exp(lb(v,a,b)),'var(--mute)',true)+curve(v=>Math.exp(lb(v,k+1,st.n-k+1)),'var(--b)',true)+curve(v=>Math.exp(lb(v,pa,pb)),'var(--c)',false);
  h+=`<text x="${w-16}" y="14" text-anchor="end" font-size="12"><tspan fill="var(--mute)">prior</tspan> · <tspan fill="var(--b)">data</tspan> · <tspan fill="var(--c)">posterior</tspan></text>`;
  svg.innerHTML=h;set('pm',(100*pa/(pa+pb)).toFixed(1)+'%');set('ci',`${(100*qb(.025,pa,pb)).toFixed(0)}% – ${(100*qb(.975,pa,pb)).toFixed(0)}%`);};
 const re=A.resize(svg,draw);
 A.slider(el,{id:'s',label:'Prior strength (students)',min:2,max:200,step:2,value:st.s,on:v=>{st.s=v;A.save();re()}});
 A.slider(el,{id:'n',label:'New students observed',min:10,max:500,step:10,value:st.n,fmt:v=>`${Math.round(0.6*v)} of ${v}`,on:v=>{st.n=v;A.save();re();if(v>=200)A.done()}});
 el.insertAdjacentHTML('beforeend','<p class="small mute">Prior mean fixed at 30%. New data always show 60% seeking help. Curves are scaled to the same height.</p>');
},
mathTitle:'Bayes\' theorem for parameters',
math:`<p>Chapter 3.1 used Bayes' theorem for events. Bayesian statistics applies it to an unknown quantity \\(\\theta\\), here the true share of students who seek help:</p>
<div class="math-box" data-say="The posterior is proportional to the likelihood times the prior.">$$\\underbrace{p(\\theta \\mid \\text{data})}_{\\text{posterior}} \\;\\propto\\; \\underbrace{p(\\text{data} \\mid \\theta)}_{\\text{likelihood}} \\times \\underbrace{p(\\theta)}_{\\text{prior}}$$</div>
<p>For a proportion, a <b>Beta</b> prior is convenient. A prior of \\(\\text{Beta}(a, b)\\) acts like \\(a\\) past successes and \\(b\\) past failures. After \\(k\\) successes in \\(n\\) new trials:</p>
<div class="math-box" data-say="After seeing the data, theta follows a Beta distribution with a + k and b + n − k.">$$\\theta \\mid \\text{data} \\sim \\text{Beta}(a + k,\\; b + n - k)$$</div>
<p>With prior \\(\\text{Beta}(30, 70)\\) and 6 of 10: posterior \\(\\text{Beta}(36, 74)\\), with mean \\(36/110 \\approx 0.33\\).</p>
<p>The posterior mean is a weighted average of the prior mean and the data, weighted by their "sample sizes":</p>
<div class="math-box" data-say="The posterior mean is a weighted average of the prior mean and the observed proportion.">$$E[\\theta \\mid \\text{data}] = \\frac{a + b}{a + b + n}\\cdot\\frac{a}{a+b} + \\frac{n}{a + b + n}\\cdot\\frac{k}{n}$$</div>
<h3>Credible vs. confidence intervals</h3>
<p>A 95% <b>credible interval</b> means: given the model and prior, there's a 95% probability \\(\\theta\\) lies in it. That's the statement people often wrongly make about confidence intervals (Chapter 5.1).</p>
<p class="mute">Priors should be justified and reported, and checked with a sensitivity analysis. With lots of data, reasonable priors lead to similar posteriors.</p>`,
r:{code:String.raw`
# Prior: Beta(30, 70), mean 30%, worth about 100 students
a <- 30; b <- 70
k <- 6; n <- 10              # new data: 6 of 10 sought help

post_a <- a + k; post_b <- b + n - k
round(post_a / (post_a + post_b), 3)                  # posterior mean
round(qbeta(c(0.025, 0.975), post_a, post_b), 3)     # 95% credible interval

# Same model by grid approximation (works for any prior)
theta <- seq(0.001, 0.999, length.out = 999)
posterior <- dbeta(theta, a, b) * dbinom(k, n, theta)
posterior <- posterior / sum(posterior)
round(sum(theta * posterior), 3)

# Probability the new school's rate is above the old 30%
round(1 - pbeta(0.30, post_a, post_b), 3)
`, expected:""},
task:'Use a weak prior, <code>a &lt;- 1; b &lt;- 1</code> (flat). How do the posterior mean and interval change?',
symbols:[
[/\\theta/,'\\theta','theta: the unknown share of students who seek help'],
[/p\(/,'p(\\cdot)','a probability density: how plausible each value of θ is'],
[/./,'p',null],
[/(?<![A-Za-z\\])a(?![A-Za-z])/,'a,\\ b','a and b: the prior\'s parameters, like a earlier successes and b earlier failures'],
[/(?<![A-Za-z\\])k(?![A-Za-z])/,'k','k: the number of new students who sought help'],
[/(?<![A-Za-z\\])n(?![A-Za-z])/,'n','n: the number of new students observed'],
[/\\text\{Beta\}/,'\\text{Beta}(\\cdot,\\cdot)','the Beta distribution, a distribution for proportions between 0 and 1',1],
],
terms:[['Prior','What you believe about a parameter before seeing the new data.'],['Likelihood','How probable the observed data are for each possible parameter value.'],['Posterior','Your updated belief after combining prior and data.'],['Credible interval','A range containing the parameter with a stated probability, given the model and prior.'],['Conjugate prior','A prior that gives a posterior in the same family, making the math simple.']],
r2:{title:'A Bayesian look at the CRMHL effects', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>You'll analyze help-seeking with a beta-binomial model, get the posterior probability that CRMHL students seek help more than control students, and see how much the conclusion depends on the prior. Then you'll update a skeptical prior about the stigma effect with the trial's data using the normal–normal model, the Bayesian version of the estimate ± SE you've used all course.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
set.seed(408)
survey <- read.csv("school_survey.csv")
h <- survey |> filter(!is.na(sought_help)) |> group_by(condition) |>
  summarise(k = sum(sought_help), n = n())
h

# 1. Beta-binomial: a flat Beta(1, 1) prior for each group's help-seeking rate
post <- h |> mutate(a = 1 + k, b = 1 + n - k,
                    mean = a / (a + b),
                    lo = qbeta(.025, a, b), hi = qbeta(.975, a, b))
post |> mutate(across(mean:hi, ~ round(.x, 3)))

# 2. The difference, by simulating from both posteriors
draws_c <- rbeta(20000, post$a[post$condition == "CRMHL"],   post$b[post$condition == "CRMHL"])
draws_k <- rbeta(20000, post$a[post$condition == "control"], post$b[post$condition == "control"])
diff <- draws_c - draws_k
round(c(mean = mean(diff), quantile(diff, c(.025, .975)),
        P_CRMHL_higher = mean(diff > 0), P_diff_over_10pts = mean(diff > 0.10)), 3)

# 3. Prior sensitivity: a strong prior centered on 25% for BOTH groups ("no effect"),
#    worth 200 students each: Beta(50, 150)
diff_strong <- rbeta(20000, 50 + h$k[1], 150 + h$n[1] - h$k[1]) -
               rbeta(20000, 50 + h$k[2], 150 + h$n[2] - h$k[2])
round(c(mean = mean(diff_strong), quantile(diff_strong, c(.025, .975)),
        P_CRMHL_higher = mean(diff_strong > 0)), 3)

# 4. Normal-normal model for the stigma effect
est <- -0.424; se <- 0.092                 # multilevel estimate and SE (Chapter 12.1)
prior_mean <- 0; prior_sd <- 0.15          # skeptical prior: most programs do little
w_data <- 1 / se^2; w_prior <- 1 / prior_sd^2
post_mean <- (w_data * est + w_prior * prior_mean) / (w_data + w_prior)
post_sd   <- sqrt(1 / (w_data + w_prior))
round(c(post_mean = post_mean, post_sd = post_sd,
        lo = post_mean - 1.96 * post_sd, hi = post_mean + 1.96 * post_sd,
        P_effect_below_minus_0.2 = pnorm(-0.2, post_mean, post_sd)), 3)

# 5. Prior, likelihood and posterior in one picture
x <- seq(-0.9, 0.4, length.out = 400)
curves <- data.frame(effect = rep(x, 3),
                     density = c(dnorm(x, prior_mean, prior_sd), dnorm(x, est, se),
                                 dnorm(x, post_mean, post_sd)),
                     curve = rep(c("prior", "likelihood", "posterior"), each = 400))
ggplot(curves, aes(x = effect, y = density, colour = curve)) +
  geom_line(linewidth = 1.1) +
  scale_colour_manual(values = c(prior = "grey55", likelihood = "#2f6fe0", posterior = "#c2185b")) +
  labs(x = "Program effect on stigma (scale points)", y = "Density", colour = NULL,
       title = "A skeptical prior pulls the estimate toward 0; the data still carry it") +
  theme_minimal()
`, expected2:"", plots:[],
task:'Make the stigma prior even more skeptical (<code>prior_sd &lt;- 0.05</code>), then very vague (<code>prior_sd &lt;- 10</code>). How do the posterior mean and the probability that the effect is below −0.2 change?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const a=R.int(1,10),b=R.int(1,10),n=R.int(10,40),k=R.int(0,n);return{q:`<p>Prior: Beta(${a}, ${b}). Data: ${k} of ${n} students sought help. What is the <b>posterior mean</b> help-seeking rate? Give three decimals.</p>`,a:+((a+k)/(a+b+n)).toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${((a+k)/(a+b+n)).toFixed(3)}.</b> The posterior is Beta(${a} + ${k}, ${b} + ${n-k}) = Beta(${a+k}, ${b+n-k}); its mean is ${a+k}/(${a+k} + ${b+n-k}) = ${((a+k)/(a+b+n)).toFixed(3)}. The prior acts like ${a+b} extra students, ${a} of whom sought help.`}}
 if(t===1){const m0=0,s0=R.pick([0.1,0.2,0.3]),est=+(R.pick([-1,1])*R.int(20,60)/100).toFixed(2),se=R.pick([0.1,0.15,0.2]),w1=1/(se*se),w0=1/(s0*s0),pm=(w1*est+w0*m0)/(w1+w0);return{q:`<p>Prior: Normal(0, SD = ${s0}). Data: estimate ${est}, SE ${se}. What is the posterior mean? Give three decimals.</p>`,a:+pm.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${pm.toFixed(3)}.</b> Precisions: prior 1/${s0}² = ${w0.toFixed(2)}, data 1/${se}² = ${w1.toFixed(2)}. Posterior mean = (${w1.toFixed(2)} × ${est} + ${w0.toFixed(2)} × 0)/(${(w1+w0).toFixed(2)}) = ${pm.toFixed(3)}: a precision-weighted average.`}}
 if(t===2){const s0=R.pick([0.1,0.2,0.5]),se=R.pick([0.1,0.15,0.2]),ps=Math.sqrt(1/(1/(s0*s0)+1/(se*se)));return{q:`<p>Prior SD ${s0}, data SE ${se} (normal–normal model). What is the posterior SD? Give three decimals.</p>`,a:+ps.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${ps.toFixed(3)}.</b> Precisions add: 1/${s0}² + 1/${se}² = ${(1/(s0*s0)+1/(se*se)).toFixed(2)}, so the posterior SD is \\(1/\\sqrt{${(1/(s0*s0)+1/(se*se)).toFixed(2)}} = ${ps.toFixed(3)}\\), smaller than either source alone.`}}
 const k=R.int(0,3),st=['There is a 95% probability that the parameter lies in this interval, given the model and prior.','95% of intervals constructed this way would contain the parameter.','The parameter is 95% likely to be the posterior mean.','95% of the data lie in this interval.'];const r=R.int(0,3),ch=[0,1,2,3].slice(r).concat([0,1,2,3].slice(0,r));return{q:`<p>Which is the correct interpretation of a 95% Bayesian <b>credible</b> interval?</p>`,choices:ch.map(i=>st[i]),a:ch.indexOf(0),sol:`<b>${st[0]}</b> A credible interval is a direct probability statement about the parameter, conditional on the model and prior. The long-run "95% of intervals" statement describes a frequentist confidence interval.`};
},
chapterTitle:'Bayesian inference: updating beliefs with data',
chapter:`<p>Everything so far has used <b>frequentist</b> inference: probabilities describe long-run frequencies of data under hypothetical repetitions, parameters are fixed unknowns, and we ask how surprising the data would be if a hypothesis were true. <b>Bayesian</b> inference takes a different view. Probability describes uncertainty about anything, including parameters, and the data update that uncertainty. It answers the question researchers usually want answered, "given these data, how likely is it that the program works?", at the price of stating prior beliefs explicitly. Bayesian methods are now widely used in education, psychology and clinical trials, and you'll increasingly meet them in the literature.</p>

<h3>Bayes' theorem for parameters</h3>
<p>Chapter 3.1 used Bayes' theorem for events. Applied to a parameter θ and data y, it becomes</p>
<p>\\(p(\\theta \\mid y) = \\dfrac{p(y \\mid \\theta)\\,p(\\theta)}{p(y)} \\propto p(y \\mid \\theta)\\,p(\\theta)\\)</p>
<p>In words, <b>posterior ∝ likelihood × prior</b>:</p>
<ul class="steps">
<li>The <b>prior</b> \\(p(\\theta)\\) describes what is known or believed about θ before seeing the data.</li>
<li>The <b>likelihood</b> \\(p(y \\mid \\theta)\\) describes how probable the observed data are for each possible value of θ. It's the same likelihood used in maximum likelihood estimation.</li>
<li>The <b>posterior</b> \\(p(\\theta \\mid y)\\) combines the two: the updated distribution of plausible values for θ.</li>
</ul>
<p>The denominator p(y) just makes the posterior integrate to 1. The posterior is the complete answer: every summary (a best estimate, an interval, the probability that the effect exceeds a meaningful threshold) comes from it.</p>

<h3>A worked model: the beta-binomial</h3>
<p>For a proportion, such as the rate of help-seeking, a convenient prior is the <b>beta distribution</b>, Beta(a, b), with mean a/(a + b). It acts like a + b imaginary prior observations, a of them "successes". With k successes in n trials, the posterior is also a beta distribution:</p>
<p>\\(\\text{Beta}(a, b) \\;\\longrightarrow\\; \\text{Beta}(a + k,\\; b + n - k)\\)</p>
<p>When prior and posterior belong to the same family, the prior is called <b>conjugate</b>. With a flat Beta(1, 1) prior and 110 of 283 CRMHL students seeking help, the posterior is Beta(111, 174), with mean .389 and a 95% <b>credible interval</b> of about [.33, .45].</p>
<div class="example"><b>Worked example</b>Drawing 20,000 values from each condition's posterior and subtracting gives the posterior distribution of the difference in help-seeking rates: a mean of about 14 percentage points, a 95% credible interval of about [7, 22] points, and a posterior probability of essentially 1 that CRMHL students seek help more often. The probability that the difference exceeds 10 points, a threshold a district might care about, is about 86%. That last number is the kind of direct, decision-relevant statement a p-value can't give.</div>

<h3>Credible intervals versus confidence intervals</h3>
<p>A 95% <b>credible interval</b> contains the parameter with 95% probability, given the model and prior. That's the interpretation people often wrongly give to confidence intervals (Chapter 5.1). With flat priors and moderate samples, the two intervals are often numerically similar, but they answer different questions: the confidence interval describes a procedure's long-run performance; the credible interval describes current uncertainty about this parameter.</p>

<h3>The normal–normal model</h3>
<p>For a mean or an effect estimate with a roughly normal likelihood (estimate \\(\\hat{\\theta}\\), standard error SE) and a normal prior (mean \\(\\mu_0\\), SD \\(\\sigma_0\\)), the posterior is normal with</p>
<p>\\(\\mu_{\\text{post}} = \\dfrac{\\hat{\\theta}/SE^2 + \\mu_0/\\sigma_0^2}{1/SE^2 + 1/\\sigma_0^2}, \\qquad \\sigma_{\\text{post}} = \\left(\\dfrac{1}{SE^2} + \\dfrac{1}{\\sigma_0^2}\\right)^{-1/2}\\)</p>
<p>The inverse of a variance is called <b>precision</b>. The posterior mean is a precision-weighted average of the data and the prior, and the posterior precision is the sum of the two precisions. Precise data dominate a vague prior; a strong prior dominates noisy data. This is the same logic as shrinkage in multilevel models (Chapter 12.1), which are, in fact, a kind of Bayesian model.</p>

<h3>Choosing priors</h3>
<p>Priors are the most debated part of Bayesian analysis. Common choices:</p>
<ul class="steps">
<li><b>Vague or flat priors</b> express little prior information and give results close to frequentist ones.</li>
<li><b>Weakly informative priors</b> rule out implausible values (an effect of 3 SDs from a classroom program) while letting the data speak. They're the default recommendation in modern practice (Gelman et al., 2013).</li>
<li><b>Informative priors</b> encode real evidence, such as a meta-analysis of earlier school-based programs.</li>
<li><b>Skeptical priors</b>, centered on no effect, show how strong the evidence must be to convince a doubter. In the R lab, a skeptical prior with SD 0.15 pulls the stigma effect from −0.42 to about −0.31, yet the posterior probability that the program lowers stigma by more than 0.2 points is still about 92%.</li>
</ul>
<p>Priors must be chosen and justified before seeing the data, and a <b>sensitivity analysis</b> should show how conclusions change under reasonable alternatives. If they change a lot, the data aren't strong enough to settle the question, which is worth knowing.</p>
<div class="warn"><b>Common mistake</b>Thinking Bayesian analysis is "subjective" and frequentist analysis "objective". Both make assumptions: frequentist analysis chooses a model, a test, α and stopping rules. Bayesian analysis makes its prior assumptions visible and testable through sensitivity analysis.</div>

<h3>Computation and model comparison</h3>
<p>Conjugate models have formulas, but most real models (multilevel logistic models, SEMs) don't. Modern Bayesian analysis uses <b>Markov chain Monte Carlo</b> (MCMC), which draws thousands of samples from the posterior. In R, the <b>brms</b> and <b>rstanarm</b> packages fit Bayesian versions of <code>lm()</code>, <code>glmer()</code> and more with familiar formula syntax, using the Stan engine. Check that chains have converged (R-hat close to 1, enough effective samples). For comparing hypotheses, <b>Bayes factors</b> give the ratio of how well two models predict the data, and the posterior probability of a <b>region of practical equivalence</b> (ROPE) asks whether an effect is too small to matter.</p>

<div class="research"><b>In research</b>Bayesian methods suit school mental health research well. With few schools, multilevel variance estimates are unstable, and weakly informative priors stabilize them. Informative priors from earlier CRMHL studies let evidence accumulate across studies. And posterior probabilities answer stakeholders' real questions: "How likely is it that this program raises help-seeking by at least 5 points?" Report the prior, its justification, a sensitivity analysis, convergence diagnostics, and posterior summaries with credible intervals.</div>

<div class="summary"><b>Summary</b><ul>
<li>Bayesian inference treats parameters as uncertain: posterior ∝ likelihood × prior.</li>
<li>Beta priors for proportions are conjugate: Beta(a, b) becomes Beta(a + k, b + n − k).</li>
<li>Credible intervals are direct probability statements about parameters, given the model and prior.</li>
<li>In the normal–normal model the posterior mean is a precision-weighted average of data and prior.</li>
<li>Prefer weakly informative or evidence-based priors, justify them in advance, and test sensitivity.</li>
<li>MCMC (brms, rstanarm) fits complex Bayesian models; check convergence.</li>
<li>Posterior probabilities answer decision-relevant questions that p-values can't.</li></ul></div>`,
//@@story
story:{title:'Finale: Updating our beliefs', panels:[
 {bg:'office', chars:[{who:'rivera', x:85, mood:'think', say:'Before the study, I thought about 25% of students seek help.'},{who:'linh', x:240, mood:'excited', flip:true, pose:'clipboard', say:'Then the data arrived!'}]},
 {bg:'class', board:'prior × data → posterior', chars:[{who:'linh', x:85, mood:'happy', pose:'point', say:'Bayes combines what we believed with what we saw.'},{who:'mateo', x:240, mood:'surprised', flip:true}]},
 {bg:'meeting', board:'P(CRMHL rate > control) = 0.9999', chars:[{who:'santos', x:85, mood:'excited', say:'Finally, a number I can actually explain!'},{who:'amara', x:240, mood:'happy', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'You did it! From your first line of R to Bayesian updating. Hoot hoot!'}]}
]},
pictures:[
 {at:'A worked model: the beta-binomial</h3>', tip:'With a Beta(a, b) prior and x successes in n, the posterior is Beta(a + x, b + n − x). Just add!'}
],
challenges:[
 {title:'Update a prior', who:'rivera', mood:'think', ask:'Start from a flat prior and add the CRMHL data: 110 yes, 173 no.',
  task:'<p>Posterior = Beta(1 + successes, 1 + failures). Find its mean.</p>',
  starter:String.raw`
a_post <- 1 + 110
b_post <- 1 + ___
post_mean <- a_post / (a_post + b_post)
round(post_mean, 3)
`, solution:String.raw`
a_post <- 1 + 110
b_post <- 1 + 173
post_mean <- a_post / (a_post + b_post)
round(post_mean, 3)
`, check:String.raw`
if (!exists("post_mean") || abs(post_mean - 111/285) > 1e-9) "Failures: 173." else TRUE
`, hint:'283 students, 110 sought help: 173 did not.', win:'0.389: with a flat prior the posterior centers on the data.', data:false},
 {title:'A 95% credible interval', who:'linh', mood:'excited', ask:'Where does the rate probably lie?',
  task:'<p>The middle 95% of the posterior.</p>',
  starter:String.raw`
cri <- qbeta(c(0.025, ___), 111, 174)
round(cri, 3)
`, solution:String.raw`
cri <- qbeta(c(0.025, 0.975), 111, 174)
round(cri, 3)
`, check:String.raw`
if (!exists("cri") || length(cri) != 2 || abs(cri[2] - qbeta(0.975, 111, 174)) > 1e-9) "The upper cut is 0.975." else TRUE
`, hint:'2.5% in each tail: 0.025 and 0.975.', win:'About 0.33 to 0.45: "there\'s a 95% probability the rate is in here," given the model and prior.', data:false},
 {title:'Is CRMHL really higher?', who:'santos', mood:'excited', ask:'What\'s the probability the CRMHL rate beats the control rate?',
  task:'<p>Draw 100,000 rates from each posterior and count how often CRMHL wins. Then try a skeptical prior, Beta(25, 75), for both.</p>',
  starter:String.raw`
set.seed(55)
a0 <- 1; b0 <- 1
crm <- rbeta(1e5, a0 + 110, b0 + 173)
ctl <- rbeta(1e5, a0 + 69, b0 + ___)
p_better <- mean(crm > ctl)
round(p_better, 4)
`, solution:String.raw`
set.seed(55)
a0 <- 1; b0 <- 1
crm <- rbeta(1e5, a0 + 110, b0 + 173)
ctl <- rbeta(1e5, a0 + 69, b0 + 212)
p_better <- mean(crm > ctl)
round(p_better, 4)
`, check:String.raw`
if (!exists("p_better") || p_better < 0.99) "Control failures: 281 - 69 = 212." else TRUE
`, hint:'281 control students, 69 sought help.', win:'Almost certainly higher. Even a skeptical prior barely moves it: the data are strong.', data:false}
],
//@@end
//@@comic
comic:[{"cap": "Principal Santos wants a straight answer.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "What's the probability the program raises help-seeking by more than 10 points?", "x": 85}, {"who": "linh", "mood": "think", "say": "A p-value can't say that. Bayesian inference can, if we state our prior beliefs.", "x": 240, "flip": true}]}, {"cap": "Two views of probability.", "w": 2, "board": "<b>Frequentist</b>: long-run frequencies of data; parameters are fixed unknowns. <b>Bayesian</b>: probability describes uncertainty about anything, including parameters; data update it.", "bg": "#ffffff"}, {"cap": "Bayes' theorem for a parameter.", "w": 2, "board": "<div class=\"math-box\">$$p(\\theta \\mid y) = \\frac{p(y \\mid \\theta)\\,p(\\theta)}{p(y)} \\;\\propto\\; \\underbrace{p(y \\mid \\theta)}_{\\text{likelihood}} \\times \\underbrace{p(\\theta)}_{\\text{prior}}$$</div>\nThe posterior is the complete answer. p(y) just makes it integrate to 1.", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "The beta-binomial.", "w": 2, "board": "<p>Beta(a, b) acts like a past successes and b past failures. Multiply θ<sup>a−1</sup>(1 − θ)<sup>b−1</sup> by θ<sup>k</sup>(1 − θ)<sup>n−k</sup>:\n<div class=\"math-box\">$$\\theta \\mid \\text{data} \\sim \\text{Beta}(a + k,\\; b + n - k)$$</div>\nSame family before and after: a <b>conjugate</b> prior.</p>", "bg": "#ffffff"}, {"bg": "class", "boardText": "Beta(30, 70) + 6 of 10", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "Posterior Beta(36, 74), mean 36/110 ≈ 0.33.", "x": 85}, {"who": "linh", "mood": "think", "say": "A weighted average of the prior mean 0.30 and the data 0.60, weighted by their \"sample sizes\": 100 vs 10.", "x": 240, "flip": true}]}, {"w": 2, "board": "<div class=\"math-box\">$$E[\\theta \\mid \\text{data}] = \\frac{a + b}{a + b + n}\\cdot\\frac{a}{a+b} + \\frac{n}{a + b + n}\\cdot\\frac{k}{n}$$</div>", "bg": "#ffffff"}, {"cap": "Our CRMHL data.", "bg": "class", "boardText": "110 of 283, flat prior", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Beta(1, 1) → Beta(111, 174): mean .389, 95% credible interval about [.33, .45].", "x": 160}]}, {"bg": "meeting", "w": 2, "sfx": "86%", "chars": [{"who": "amara", "mood": "excited", "say": "20,000 draws per condition: difference about 14 points, [7, 22], and P(difference > 10 points) ≈ 86%!", "x": 85}, {"who": "santos", "mood": "smile", "say": "THAT'S the number I wanted!", "x": 240, "flip": true}]}, {"cap": "Credible vs confidence intervals.", "w": 2, "board": "<p>A 95% <b>credible</b> interval: 95% probability θ is inside, given the model and prior. A <b>confidence</b> interval describes a procedure's long-run success. Often numerically similar with flat priors; different questions.</p>", "bg": "#ffffff"}, {"cap": "The normal–normal model.", "w": 2, "board": "<div class=\"math-box\">$$\\mu_{\\text{post}} = \\frac{\\hat{\\theta}/SE^2 + \\mu_0/\\sigma_0^2}{1/SE^2 + 1/\\sigma_0^2}, \\qquad \\sigma_{\\text{post}} = \\left(\\frac{1}{SE^2} + \\frac{1}{\\sigma_0^2}\\right)^{-1/2}$$</div>\nA precision-weighted average. Precise data beat a vague prior. It's the same logic as multilevel shrinkage.", "bg": "#ffffff"}, {"cap": "Choosing priors.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "Vague or flat. Weakly informative (rule out a 3-SD classroom effect), today's default. Informative (a meta-analysis). Skeptical, centered on zero.", "x": 160}]}, {"bg": "class", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "A skeptical prior (SD 0.15) pulls the stigma effect from −0.42 to about −0.31, and P(lowers stigma by > 0.2) is still about 92%.", "x": 85}, {"who": "mateo", "mood": "smile", "say": "Choose and justify the prior BEFORE the data, and show a sensitivity analysis!", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Prior × likelihood = posterior. With lots of data, reasonable priors agree!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Prior Beta(2, 8), then 3 successes in 10 trials. The posterior is:',o:['Beta(5, 15)','Beta(3, 7)','Beta(5, 18)'],a:0,w:'Add successes to a and failures to b: Beta(2 + 3, 8 + 7) = Beta(5, 15).'},
 {q:'As the amount of new data grows, the posterior is dominated by:',o:['The prior','The data','Neither'],a:1,w:'The data\'s weight, n / (a + b + n), approaches 1.'},
 {q:'A 95% credible interval for θ is [0.25, 0.41]. A correct reading is:',o:['95% of intervals built this way contain θ','Given the model and prior, θ is between 0.25 and 0.41 with 95% probability','95% of students are in this range'],a:1,w:'Credible intervals make a direct probability statement about the parameter.'}],
derive:`<p><b>Why a Beta prior gives a Beta posterior.</b> The Beta(\\(a, b\\)) density is proportional to \\(\\theta^{a-1}(1-\\theta)^{b-1}\\), and the binomial likelihood of \\(k\\) successes in \\(n\\) trials is proportional to \\(\\theta^k(1-\\theta)^{n-k}\\). Multiply them, as Bayes' theorem says:</p>
<div class="math-box" data-say="Multiplying the binomial likelihood by the Beta prior adds the exponents, which gives the kernel of a new Beta distribution.">$$p(\\theta \\mid k) \\propto \\theta^{k}(1-\\theta)^{n-k}\\cdot\\theta^{a-1}(1-\\theta)^{b-1} = \\theta^{(a+k)-1}(1-\\theta)^{(b+n-k)-1}$$</div>
<p>That is the kernel of a Beta(\\(a + k,\\ b + n - k\\)) density. Because the posterior is in the same family as the prior, the Beta is called <b>conjugate</b> to the binomial.</p>
<p><b>The posterior mean as a weighted average.</b> The mean of Beta(\\(\\alpha, \\beta\\)) is \\(\\alpha/(\\alpha + \\beta)\\), so</p>
<div class="math-box" data-say="The posterior mean a + k over a + b + n gives the prior weight (a + b) over (a + b + n) and the data weight n over (a + b + n).">$$E[\\theta \\mid k] = \\frac{a + k}{a + b + n} = \\underbrace{\\frac{a + b}{a + b + n}}_{\\text{prior weight}}\\cdot\\frac{a}{a + b} + \\underbrace{\\frac{n}{a + b + n}}_{\\text{data weight}}\\cdot\\frac{k}{n}$$</div>
<p>The prior acts like \\(a + b\\) earlier observations. With Beta(30, 70) and 10 new students, the data get weight 10/110 ≈ 0.09, which is why the posterior barely moved. With 500 students, the data weight is about 0.83.</p>`,
defend:[
{q:`How did you choose your prior, and how sensitive are your results to it?`,a:`I based it on previous studies (or used a weakly informative prior if little was known), stated it explicitly and explained what it implies in terms of equivalent prior observations. I then reran the analysis with alternative reasonable priors; if conclusions changed, I report that the data alone aren't decisive.`},
{q:`What's the difference between your credible interval and a confidence interval?`,a:`A 95% credible interval says that, given the model and prior, the parameter lies in the interval with 95% probability. A 95% confidence interval describes the long-run behavior of the method: 95% of intervals built that way cover the true value. With weak priors and large samples the two are often numerically similar, but they answer different questions.`},
{q:`Why use a Bayesian analysis here at all?`,a:`It let me combine prior evidence with a small new sample in a principled way, and it gives direct probability statements, such as the probability that the new school's rate exceeds 30%, which stakeholders often want and frequentist p-values can't provide.`}],
read:'McElreath, <a href="https://github.com/rmcelreath/stat_rethinking_2025">Statistical Rethinking</a> (free lecture course), early chapters on Bayesian updating. Nield, <i>Grokking Statistics</i>, Chapter 3: "Quantifying beliefs" and the beta distribution.',
next:null
});
