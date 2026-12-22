Lesson({
id:'4.3', level:4, topic:'The normal distribution', title:'The central limit theorem',
question:'Why do bigger samples give steadier answers?',
intro:`<p>Weekly hours that students spend on homework are very skewed: most do a few hours, and a few do a lot. The population below has a mean of 3 hours and a standard deviation of 3 hours. You'll draw many samples and look at the distribution of their means.</p>`,
predict:{q:'with samples of 30 students, what shape will the distribution of sample means have?', options:['Skewed, like the population','Roughly bell-shaped'], answer:1,
 go:'Set n, then tap "Draw 2,000 samples." Start with n = 1, then try 5 and 30.',
 reveal:'Even though each student\'s hours are skewed, averages of 30 students form a nearly normal, bell-shaped distribution centered on the true mean. That is the central limit theorem, and it\'s why so many tests can assume normality.'},
lab(el,A){
 const st=A.state; st.n=st.n||1; let seed=3;
 const svg=A.svg(el,260,'Population and sampling distribution');
 const set=A.stats(el,[{id:'mm',label:'Mean of sample means'},{id:'se',label:'SD of sample means (observed SE)',color:'var(--c)'},{id:'th',label:'σ / √n (predicted SE)',color:'var(--a)'}]);
 let means=null;
 const expo=r=>-3*Math.log(1-r());
 const pop=(()=>{const r=A.S.rng(99);return Array.from({length:4000},()=>expo(r))})();
 const draw=w=>{const top=A.D.hist(pop,{lo:0,hi:15,bins:30,w,h:110,top:16,color:'var(--mute)',op:.6});
  let h=top.svg+`<text x="24" y="12" font-size="12" fill="var(--mute)">Population: hours of homework per student</text>`+`<line x1="${top.x(0)}" y1="${top.base}" x2="${top.x(15)}" y2="${top.base}" stroke="var(--line)"/>`;
  if(means){const b=A.D.hist(means,{lo:0,hi:15,bins:60,w,h:260,top:140,color:'var(--c)'});h+=b.svg+A.D.axis(b.x,0,15,1,b.base,w,'hours')+`<text x="24" y="136" font-size="12" fill="var(--c)">Means of 2,000 samples, n = ${st.n}</text>`}
  svg.innerHTML=h;};
 const re=A.resize(svg,draw);
 A.slider(el,{id:'n',label:'Sample size n',min:1,max:100,value:st.n,on:v=>{st.n=v;A.save()}});
 const b=A.div(el,'btns');
 A.button(b,'Draw 2,000 samples',()=>{const r=A.S.rng(seed++*131);means=Array.from({length:2000},()=>{let s=0;for(let i=0;i<st.n;i++)s+=expo(r);return s/st.n});
  set('mm',A.S.mean(means).toFixed(2));set('se',A.S.sd(means).toFixed(2));set('th',(3/Math.sqrt(st.n)).toFixed(2));re();
  if(st.n>=30)A.done();else A.say(st.n<5?'With n = '+st.n+', the means are as skewed as the population. Try n = 30.':'Getting more symmetric. Keep raising n: the skew fades gradually, with no magic cutoff.');},'primary');
},
mathTitle:'Standard error, the law of large numbers and the CLT',
math:`<p>The distribution of a statistic across many possible samples is its <b>sampling distribution</b>. Its standard deviation is called the <b>standard error</b> (SE). In research you have one sample and never know the population SD, so you <b>estimate</b> the standard error of the mean from your sample's SD, s:</p>
<div class="math-box" data-say="The estimated standard error of the mean is the sample standard deviation divided by the square root of n.">$$\\widehat{SE}_{\\bar{x}} = \\frac{s}{\\sqrt{n}}$$</div>
<p>With \\(s = 3\\) hours and \\(n = 36\\): \\(\\widehat{SE} = 3/6 = 0.5\\) hours. To halve the standard error you need four times as many people, because of the square root. (The hat on SE means "estimated from the data". The quantity it estimates is \\(\\sigma/\\sqrt{n}\\), which uses the population SD σ that you can't see.)</p>
<p><b>Law of large numbers:</b> as \\(n\\) grows, \\(\\bar{x}\\) gets closer to the population mean \\(\\mu\\).</p>
<p><b>Central limit theorem:</b> as \\(n\\) grows, the sampling distribution of the mean becomes approximately normal, whatever the shape of the population (as long as its variance is finite):</p>
<div class="math-box" data-say="For large n, the sample mean is approximately normally distributed, centered on mu, with variance sigma-squared over n.">$$\\bar{x} \\;\\dot\\sim\\; N\\!\\left(\\mu,\\; \\frac{\\sigma^2}{n}\\right)$$</div>
<p>There is no magic sample size. The common "n ≥ 30" rule has no theoretical basis: nearly symmetric data are well approximated with far fewer, and very skewed data can need far more. Look at your data, and simulate or bootstrap when in doubt.</p>
<p><b>From the CLT to the t-test:</b> because you standardize with s instead of σ, the statistic \\((\\bar{x} - \\mu)/(s/\\sqrt{n})\\) follows a <b>t distribution</b>, not the normal. So with a sample, you use t at <i>every</i> sample size (Chapter 6.4).</p>
<p><b>Random vs. representative sampling:</b> the SE only describes chance error. If your sample is biased (only students who return consent forms, say), a large \\(n\\) gives you a precise estimate of the wrong number.</p>`,
r:{code:String.raw`
set.seed(5)
# Population: skewed hours of homework, mean 3, SD 3
means_n1  <- replicate(2000, mean(rexp(1,  rate = 1/3)))
means_n30 <- replicate(2000, mean(rexp(30, rate = 1/3)))

# In a simulation we KNOW the population SD (3), so we can check the theory:
round(c(observed = sd(means_n30), theory = 3 / sqrt(30)), 3)

# In real research you have ONE sample, so you estimate the SE from it:
one_sample <- rexp(30, rate = 1/3)
round(c(xbar = mean(one_sample), s = sd(one_sample),
        estimated_SE = sd(one_sample) / sqrt(30)), 3)

# Skew shrinks toward 0 (symmetric) as n grows
skew <- function(x) mean((x - mean(x))^3) / sd(x)^3
round(c(n1 = skew(means_n1), n30 = skew(means_n30)), 2)
`, expected:""},
task:'Change 30 to 120. Does the observed SE drop by half, as the formula predicts?',
symbols:[
[/\\text\{Var\}/,'\\text{Var}(\\cdot)','variance of what\'s in the parentheses; for independent values, variances add',1],
],
terms:[['Sampling distribution','The distribution of a statistic across all possible samples.'],['Standard error (SE)','The SD of a sampling distribution: how much an estimate varies by chance.'],['Law of large numbers','Sample means get closer to the population mean as n grows.'],['Central limit theorem','For large n, sample means are approximately normally distributed whatever the population\'s shape.'],['Bias','Systematic error that doesn\'t shrink as n grows.']],
r2:{title:'Sampling distributions from the CRMHL population', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>Here's a trick for seeing sampling distributions: treat the 600 students as an entire population, so you know the true values. You'll draw thousands of random samples, watch the standard error shrink as n grows, and see the central limit theorem turn the heavily skewed counselor-visit counts into a bell-shaped distribution of means.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
set.seed(408)
pop <- read.csv("school_survey.csv")

# Treat the 600 students as the whole population
mu    <- mean(pop$counselor_visits)
sigma <- sqrt(mean((pop$counselor_visits - mu)^2))   # population SD (divide by N)
round(c(mu = mu, sigma = sigma), 3)

# 1. Sampling distribution of the mean at three sample sizes
draw_means <- function(n, reps = 2000) {
  replicate(reps, mean(sample(pop$counselor_visits, n)))
}
sims <- data.frame(n = rep(c(5, 30, 100), each = 2000),
                   xbar = c(draw_means(5), draw_means(30), draw_means(100)))

# 2. Observed SE vs the formula sigma / sqrt(n)
#    (observed is slightly smaller: we sample without replacement from only 600)
skew <- function(x) mean((x - mean(x))^3) / sd(x)^3
sims |>
  group_by(n) |>
  summarise(mean_of_means = round(mean(xbar), 3),
            observed_SE   = round(sd(xbar), 3),
            formula_SE    = round(sigma / sqrt(first(n)), 3),
            skew          = round(skew(xbar), 2))

# 3. The CLT in a picture: skewed data, increasingly normal means
ggplot(sims, aes(x = xbar)) +
  geom_histogram(bins = 40, fill = "#7a5af0", colour = "white") +
  facet_wrap(~ n, scales = "free", labeller = label_both) +
  labs(x = "Sample mean of counselor visits", y = "Number of samples",
       title = "Sampling distribution of the mean at n = 5, 30 and 100") +
  theme_minimal()

# 4. In real research you have ONE sample: estimate the SE from it
one <- sample(pop$counselor_visits, 100)
round(c(xbar = mean(one), est_SE = sd(one) / sqrt(100)), 3)

# 5. The bootstrap: resample your one sample to approximate the SE
boot_means <- replicate(2000, mean(sample(one, replace = TRUE)))
round(sd(boot_means), 3)
`, expected2:"", plots:[],
task:'Change the sample sizes to 10, 50 and 200. For which n does the skew of the means drop below 0.2?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const sg=R.pick([5,8,10,12,15,20,0.7,2.4]),n=R.pick([16,25,36,49,64,100,144]),se=sg/Math.sqrt(n);return{q:`<p>Your sample of n = ${n} students has SD s = ${sg}. What is the <b>estimated standard error of the mean</b>? Give three decimals.</p>`,a:+se.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${se.toFixed(3)}.</b> \\(\\widehat{SE} = s/\\sqrt{n} = ${sg}/\\sqrt{${n}} = ${sg}/${Math.sqrt(n)} = ${se.toFixed(3)}\\).`}}
 if(t===1){const sg=R.pick([10,12,15,20]),e=R.pick([1,1.5,2,2.5,3]),n=Math.pow(sg/e,2);return{q:`<p>A pilot sample suggests the SD is about s = ${sg}. Roughly how large must n be for the estimated standard error of the mean to be ${e}?</p>`,a:+n.toFixed(2),hint:'a number',tol:0.51,sol:`<b>${+n.toFixed(2)}.</b> Solve \\(${e} = ${sg}/\\sqrt{n}\\): \\(\\sqrt{n} = ${sg}/${e} = ${+(sg/e).toFixed(3)}\\), so \\(n = ${+(sg/e).toFixed(3)}^2 = ${+n.toFixed(2)}\\). In practice you'd round up.`}}
 if(t===2){const xb=+(R.int(200,400)/100).toFixed(2),sg=+(R.int(50,120)/100).toFixed(2),n=R.pick([16,25,36,64,100]),se=sg/Math.sqrt(n),k=R.int(0,1);return{q:`<p>Your sample: n = ${n}, mean = ${xb}, SD s = ${sg}. Give the <b>${k?'upper':'lower'}</b> end of the range "mean ± 2 estimated standard errors". Give two decimals.</p>`,a:+(k?xb+2*se:xb-2*se).toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${(k?xb+2*se:xb-2*se).toFixed(2)}.</b> \\(\\widehat{SE} = ${sg}/\\sqrt{${n}} = ${se.toFixed(3)}\\), and ${xb} ${k?'+':'−'} 2 × ${se.toFixed(3)} = ${(k?xb+2*se:xb-2*se).toFixed(2)}. This is a rough interval; Chapter 5.1 replaces the 2 with the exact t critical value for your df.`}}
 const f=R.pick([2,3,4,9]);return{q:`<p>You multiply the sample size by ${f}. By what factor does the standard error of the mean change? Give three decimals (for example, 0.500 means "halves").</p>`,a:+(1/Math.sqrt(f)).toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${(1/Math.sqrt(f)).toFixed(3)}.</b> SE is proportional to \\(1/\\sqrt{n}\\), so multiplying n by ${f} multiplies the SE by \\(1/\\sqrt{${f}} = ${(1/Math.sqrt(f)).toFixed(3)}\\). Precision improves with the square root of n, which is why each extra gain costs more data.`};
},
chapterTitle:'Sampling distributions and the central limit theorem',
chapter:`<p>You surveyed 600 students and found an average stigma score of 2.88. If another research team surveyed a different 600 students from the same population, they'd get a slightly different number. How different? This chapter answers that question. The answer, the <b>standard error</b>, is the bridge from describing a sample to making claims about a population, and it underlies every confidence interval and p-value you'll ever compute.</p>

<h3>Populations, samples and the sampling distribution</h3>
<p>A <b>population</b> is the whole group you want to learn about: all middle-school students in a district, say. A <b>sample</b> is the subset you actually measure. A population has fixed but unknown parameters, such as its mean μ and SD σ. Each sample gives statistics, such as \\(\\bar{x}\\) and s, that estimate those parameters and vary from sample to sample.</p>
<p>Imagine drawing every possible sample of size n from the population and computing the mean of each. The distribution of all those means is the <b>sampling distribution</b> of the mean. It isn't the distribution of the data; it's the distribution of a <i>statistic</i>. You never see it in real research, because you have only one sample. But you can reason about its shape, center and spread mathematically, and you can see it directly in a simulation, as the R lab does by treating the 600 case-study students as a population.</p>

<h3>The center: unbiasedness</h3>
<p>The sampling distribution of \\(\\bar{x}\\) is centered on μ: on average across samples, the sample mean equals the population mean. An estimator with this property is <b>unbiased</b>. Unbiased doesn't mean any one sample is right, only that there's no systematic tendency to over- or underestimate. Random sampling is what guarantees it. A biased sampling method, such as surveying only students who stay after school, produces estimates centered on the wrong value, and no sample size fixes that.</p>

<h3>The spread: the standard error</h3>
<p>The SD of the sampling distribution is called the <b>standard error</b> (SE). For the mean of n independent observations,</p>
<p>\\(SE(\\bar{x}) = \\dfrac{\\sigma}{\\sqrt{n}}\\)</p>
<p>The derivation is short. The variance of a sum of independent values is the sum of their variances, so \\(\\text{Var}(x_1 + \\dots + x_n) = n\\sigma^2\\). Dividing the sum by n divides the variance by \\(n^2\\), giving \\(\\text{Var}(\\bar{x}) = \\sigma^2/n\\), and the square root gives σ/√n.</p>
<p>Two features of this formula drive research design. First, the SE grows with σ: noisy outcomes make imprecise estimates. Second, it shrinks with the <i>square root</i> of n. Quadrupling the sample size only halves the SE. Going from 100 to 400 students buys the same precision gain as going from 25 to 100.</p>
<p>In practice σ is never known: you have one sample. So you always estimate the SE with the sample SD: \\(\\widehat{SE} = s/\\sqrt{n}\\). This is what every R function reports. The substitution adds extra uncertainty, because s itself varies from sample to sample, which is why tests and intervals for means use the t distribution rather than the normal, at every sample size (Chapter 6.4).</p>
<div class="note"><b>Everything you compute comes from your sample</b>Throughout this course, σ and μ appear only as the unknown population values you are trying to learn about, and in simulations, where you choose them. Every number you calculate from real data uses sample statistics: \\(\\bar{x}\\), s, and estimated standard errors such as \\(s/\\sqrt{n}\\).</div>
<div class="note"><b>SD or SE?</b>The SD describes how much <i>individuals</i> vary. The SE describes how much an <i>estimate</i> varies across samples. In a descriptive table, report the SD; when describing the precision of an estimate, report the SE or, better, a confidence interval. A common error in published papers is reporting "M ± SE" where readers expect the SD, making the data look far less variable than they are.</div>

<h3>The law of large numbers</h3>
<p>As n grows, the SE shrinks toward 0, so \\(\\bar{x}\\) gets ever closer to μ. This is the <b>law of large numbers</b>. It's why large samples give stable estimates and small samples give erratic ones. Small samples aren't just less precise; they produce more extreme results, which is why the smallest studies in a literature often report the largest effects.</p>

<h3>The shape: the central limit theorem</h3>
<p>The third property is the most surprising. The <b>central limit theorem</b> (CLT) says that for large enough n, the sampling distribution of the mean is approximately <i>normal</i>, whatever the shape of the population, as long as observations are independent and the population SD is finite:</p>
<p>\\(\\bar{x} \\;\\dot\\sim\\; N\\!\\left(\\mu, \\dfrac{\\sigma^2}{n}\\right)\\)</p>
<p>The dotted tilde means "is approximately distributed as". The CLT is why normal-based methods work for so many kinds of data. Means of 0/1 outcomes, of skewed counts and of Likert items all become approximately normal with enough observations.</p>
<div class="example"><b>Worked example</b>Counselor visits in the case study are extremely skewed: more than half the students have zero visits, the mean is 1.37 and the SD is 2.44. Treat the 600 students as a population and draw samples. With n = 5, the sample means are still clearly right-skewed. With n = 30 they are much closer to symmetric, and with n = 100 the histogram looks like a bell curve centered at 1.37 with an SD of about 0.22. The formula gives 2.44/√100 ≈ 0.24; the simulated value is a little smaller because each sample of 100 is drawn without replacement from only 600 students, which removes some variability (the finite population correction, \\(\\sqrt{(N-n)/(N-1)} \\approx 0.91\\)). With a large population the two would match.</div>

<h3>How large is "large enough"?</h3>
<p>Many textbooks say n ≥ 30 is enough. That rule has no theoretical basis; nothing special happens at 30. How fast the sampling distribution becomes normal depends on the shape of the data. For symmetric data the approximation is good with very small samples. For heavily skewed data, like counselor visits, it can take 100 or more, as the R lab shows. Outliers and heavy tails slow the convergence further. When in doubt, look at your data, simulate, or use a method that doesn't depend on the approximation, such as the bootstrap (Chapter 11.6).</p>
<div class="warn"><b>A related myth</b>"Use a z-test when n is over 30, and a t-test when it's under 30" is also wrong. Whenever the SD is estimated from the sample, which is always in practice, the t-test is the correct test at every sample size. With large n the t and z critical values are nearly identical, so the old shortcut did little harm when people looked up values in printed tables, but there's no reason to use it with software.</div>
<div class="warn"><b>Common mistake</b>Thinking the CLT makes the <i>data</i> normal. It doesn't: a large sample from a skewed population is still skewed. The CLT is about the distribution of the sample mean (and of other statistics built from sums, such as regression coefficients).</div>

<h3>The bootstrap</h3>
<p>What if you want the SE of a statistic without a formula, such as a median or a ratio of two means? The <b>bootstrap</b> (Efron, 1979) uses your one sample as a stand-in for the population. You draw many resamples of size n <i>with replacement</i> from your data, compute the statistic in each, and use the SD of those values as the SE. It works because, if the sample is representative, sampling from it mimics sampling from the population. The bootstrap is used everywhere: confidence intervals for indirect effects in mediation, for medians, and for any statistic without a simple formula.</p>

<h3>When the formula fails: clustered data</h3>
<p>The SE formula assumes independent observations. Students in the same school are more similar than students in different schools, so 600 students in 20 schools carry less information than 600 independent students. The real SE is larger than σ/√n by a factor related to the <b>design effect</b>, \\(1 + (m - 1)\\rho\\), where m is the average cluster size and ρ is the intraclass correlation. With 30 students per school and ρ = .05, the design effect is 2.45, so the effective sample size is about 600/2.45 ≈ 245. Ignoring clustering makes SEs too small and p-values too optimistic. Chapter 12.1 covers multilevel models, which handle this properly.</p>

<div class="research"><b>In research</b>When you report a mean, its SE or confidence interval tells readers how much to trust it. In CRMHL trials, the design effect from randomizing schools rather than students is often the single largest influence on power, more important than the number of students. Reviewers will ask how your analysis accounts for clustering; the answer starts with understanding why σ/√n is too optimistic for nested data.</div>

<div class="summary"><b>Summary</b><ul>
<li>The sampling distribution is the distribution of a statistic across all possible samples.</li>
<li>With random sampling, \\(\\bar{x}\\) is unbiased: its sampling distribution is centered on μ.</li>
<li>The standard error σ/√n measures the precision of the mean; it shrinks with the square root of n.</li>
<li>The SD describes individuals; the SE describes an estimate.</li>
<li>The CLT says sample means are approximately normal for large n, whatever the population's shape.</li>
<li>Skewed populations need larger samples for the approximation to hold; the bootstrap is an alternative.</li>
<li>Clustered observations inflate the true SE by the design effect.</li></ul></div>`,
//@@story
story:{title:'Episode 14: The magic of averages', panels:[
 {bg:'class', board:'counselor visits: very skewed', chars:[{who:'mateo', x:85, mood:'worried', say:'Counselor visits are totally lopsided. Can we even use bell-curve math?'},{who:'linh', x:240, mood:'think', flip:true}]},
 {bg:'class', board:'mean of 50 students, 1,000 times', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'Watch: average 50 students, repeat 1,000 times…'},{who:'amara', x:240, mood:'surprised', flip:true, say:'The AVERAGES make a bell!'}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'That\'s the central limit theorem. Averages are well-behaved even when people aren\'t.'},{who:'santos', x:240, mood:'happy', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Standard error = s / √n. Four times the students, half the wobble.'}]}
]},
pictures:[
 {at:'The spread: the standard error</h3>', tip:'The SD describes students. The standard error describes <i>sample means</i>: how much your average would wobble from sample to sample.'},
 {at:'The shape: the central limit theorem</h3>', svg:'<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left: a skewed histogram of counselor visits. Right: a bell-shaped histogram of sample means."><rect width="320" height="170" fill="#f3f7ff"/>'+[110,36,20,12,10,4,3,2,2,1].map(function(h,i){return '<rect x="'+(14+i*13)+'" y="'+(140-h)+'" width="11" height="'+h+'" fill="#e8643c"/>'}).join('')+[3,9,22,44,70,84,70,44,22,9,3].map(function(h,i){return '<rect x="'+(180+i*12)+'" y="'+(140-h)+'" width="10" height="'+h+'" fill="#5b6ee1"/>'}).join('')+'<text x="78" y="160" text-anchor="middle" font-size="11">students: skewed</text><text x="246" y="160" text-anchor="middle" font-size="11">means of 50: bell</text><path d="M150,80 L172,80" stroke="#333" stroke-width="2"/><path d="M168,75 L174,80 L168,85" fill="none" stroke="#333" stroke-width="2"/></svg>', caption:'Individual values can be lopsided; their averages still pile up in a bell.'}
],
challenges:[
 {title:'Averages of a skewed variable', who:'linh', mood:'excited', ask:'Let\'s watch the bell appear from counselor visits.',
  task:'<p>Take 1,000 samples of n students, store each mean, and draw them. Try n = 2, then n = 50.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
set.seed(5)
n <- ___
means <- replicate(1000, mean(sample(survey$counselor_visits, n)))
hist(means, breaks = 30, col = "#5b6ee1", main = paste("Means of", n, "students"), xlab = "Mean visits")
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
set.seed(5)
n <- 50
means <- replicate(1000, mean(sample(survey$counselor_visits, n)))
hist(means, breaks = 30, col = "#5b6ee1", main = paste("Means of", n, "students"), xlab = "Mean visits")
`, check:String.raw`
if (!exists("means") || length(means) != 1000 || !exists("n") || n < 2) "Pick a sample size n of 2 or more." else TRUE
`, hint:'Any whole number works. Compare 2 with 50.', win:'Small n: still skewed. n = 50: a bell. That is the central limit theorem in action.'},
 {title:'The standard error formula vs. reality', who:'mateo', mood:'think', ask:'Does s / √n really predict the wobble?',
  task:'<p>Compare the SD of 1,000 simulated means of 50 students with the formula <code>sd(x) / sqrt(n)</code>.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
x <- survey$counselor_visits
set.seed(6)
means <- replicate(1000, mean(sample(x, 50)))
se_formula <- sd(x) / sqrt(___)
round(c(simulated = sd(means), formula = se_formula), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
x <- survey$counselor_visits
set.seed(6)
means <- replicate(1000, mean(sample(x, 50)))
se_formula <- sd(x) / sqrt(50)
round(c(simulated = sd(means), formula = se_formula), 3)
`, check:String.raw`
if (!exists("se_formula") || abs(se_formula - sd(read.csv("school_survey.csv")$counselor_visits) / sqrt(50)) > 1e-9) "n is 50." else TRUE
`, hint:'The square root of the sample size, 50.', win:'Almost identical. (Slightly smaller in the simulation, because we sample from a finite group of 600.)'},
 {title:'The law of large numbers', who:'amara', mood:'smile', ask:'Does the running average settle down as we add students?',
  task:'<p>Shuffle the sleep values, then compute the running mean after 1, 2, 3, … students and plot it.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
set.seed(7)
x <- sample(survey$sleep_hrs)
running <- cumsum(x) / seq_along(___)
plot(running, type = "l", col = "#5b6ee1", lwd = 2, xlab = "Students so far", ylab = "Running mean")
abline(h = mean(x), lty = 2)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
set.seed(7)
x <- sample(survey$sleep_hrs)
running <- cumsum(x) / seq_along(x)
plot(running, type = "l", col = "#5b6ee1", lwd = 2, xlab = "Students so far", ylab = "Running mean")
abline(h = mean(x), lty = 2)
`, check:String.raw`
if (!exists("running") || length(running) != 600 || abs(running[600] - mean(read.csv("school_survey.csv")$sleep_hrs)) > 1e-9) "Divide the running sum by 1, 2, 3, ... using seq_along(x)." else TRUE
`, hint:'<code>seq_along(x)</code> gives 1, 2, 3, … up to the length of <code>x</code>.', win:'Wild at first, then it settles: more data, more stable averages.'}
],
//@@end
//@@comic
comic:[{"cap": "The survey says average stigma is 2.88.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "If another team surveyed a different 600 students, would they get 2.88 too?", "x": 85}, {"who": "linh", "mood": "think", "say": "Slightly different. The question is HOW different.", "x": 240, "flip": true}]}, {"cap": "The sampling distribution.", "w": 2, "board": "<p>Imagine every possible sample of size n, and the mean of each. The distribution of those means is the <b>sampling distribution</b>. It's the distribution of a statistic, not of the data.</p>", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Its center: unbiased.", "bg": "class", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "With random sampling, the means center on μ. No systematic over- or underestimate.", "x": 85}, {"who": "mateo", "mood": "worried", "say": "But survey only kids who stay after school, and no sample size fixes it.", "x": 240, "flip": true}]}, {"cap": "Its spread: the standard error.", "w": 2, "board": "<div class=\"math-box\">$$\\text{Var}(x_1 + \\dots + x_n) = n\\sigma^2 \\;\\Rightarrow\\; \\text{Var}(\\bar{x}) = \\frac{n\\sigma^2}{n^2} = \\frac{\\sigma^2}{n}$$</div>\n<div class=\"math-box\">$$SE(\\bar{x}) = \\frac{\\sigma}{\\sqrt{n}} \\qquad \\widehat{SE} = \\frac{s}{\\sqrt{n}}$$</div>", "bg": "#ffffff"}, {"bg": "class", "boardText": "s = 3, n = 36", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "σ is never known, so we use s: SE = 3/√36 = 3/6 = 0.5 hours.", "x": 85}, {"who": "mateo", "mood": "surprised", "say": "And to HALVE the SE I need four times as many people?", "x": 240, "flip": true}]}, {"cap": "SD or SE?", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "SD: how much individuals vary. SE: how much an estimate varies across samples. Reporting \"M ± SE\" where readers expect SD makes data look far less variable!", "x": 160}]}, {"cap": "Law of large numbers.", "w": 2, "board": "<p>As n grows, SE → 0 and x̄ → μ. Small samples give erratic, more extreme results, which is why the smallest studies often report the biggest effects.</p>", "bg": "#ffffff"}, {"cap": "The central limit theorem.", "w": 2, "board": "<div class=\"math-box\">$$\\bar{x} \\;\\dot\\sim\\; N\\!\\left(\\mu,\\ \\frac{\\sigma^2}{n}\\right)$$</div>\nFor large enough n, means are approximately normal, WHATEVER the population's shape (independent observations, finite variance).", "bg": "#ffffff"}, {"cap": "Counselor visits: very skewed (mean 1.37, SD 2.44).", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "surprised", "say": "Samples of 5: means still skewed. 30: nearly symmetric. 100: a bell centered at 1.37 with SD about 0.22!", "x": 85}, {"who": "linh", "mood": "think", "say": "Formula: 2.44/√100 ≈ 0.24. A bit smaller in simulation because we drew from only 600 students (finite population correction ≈ 0.91).", "x": 240, "flip": true}]}, {"pic": 1, "w": 2}, {"bg": "class", "w": 1, "boardText": "n ≥ 30?", "chars": [{"who": "mateo", "mood": "think", "say": "So n ≥ 30 is the magic number?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "smile", "say": "No magic! Symmetric data need fewer; very skewed data need more. Look and simulate.", "x": 160}]}, {"cap": "From the CLT to t.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "Standardizing with s instead of σ adds uncertainty, so (x̄ − μ)/(s/√n) follows a t distribution, at every sample size.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "SE measures chance error only. A biased sample gives a precise wrong answer!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Your sample has s = 10 and n = 25. What is the estimated standard error of the mean?',o:['0.4','2','10'],a:1,w:'SE = s / √n = 10 / √25 = 10 / 5 = 2.'},
 {q:'The central limit theorem says that, for large n:',o:['The data become normal','The sample means are approximately normal','The SD shrinks to 0'],a:1,w:'The CLT is about the distribution of the sample mean, not the raw data.'},
 {q:'A survey only reaches students whose parents answer email. Doubling the sample size will:',o:['Fix the bias','Make the biased estimate more precise','Make the estimate less precise'],a:1,w:'More data reduces random error, not systematic bias. You get a sharper estimate of the wrong population.'}],
derive:`<p><b>Deriving the standard error of the mean.</b> Let \\(x_1, \\dots, x_n\\) be independent draws, each with mean \\(\\mu\\) and variance \\(\\sigma^2\\). First, the mean of \\(\\bar{x}\\):</p>
<div class="math-box" data-say="The expected value of the sample mean is the population mean: x-bar is unbiased.">$$E[\\bar{x}] = E\\left[\\frac{1}{n}\\sum x_i\\right] = \\frac{1}{n}\\sum E[x_i] = \\frac{1}{n}\\cdot n\\mu = \\mu$$</div>
<p>So \\(\\bar{x}\\) is unbiased. Now its variance, using two rules: constants come out squared, \\(\\text{Var}(cX) = c^2\\text{Var}(X)\\), and variances of <i>independent</i> variables add:</p>
<div class="math-box" data-say="The variance of the sample mean is the population variance divided by n, when observations are independent.">$$\\text{Var}(\\bar{x}) = \\frac{1}{n^2}\\,\\text{Var}\\left(\\sum x_i\\right) = \\frac{1}{n^2}\\sum \\text{Var}(x_i) = \\frac{1}{n^2}\\cdot n\\sigma^2 = \\frac{\\sigma^2}{n}$$</div>
<p>Taking the square root gives the standard error, \\(\\sigma/\\sqrt{n}\\). Independence is doing real work here: if observations are correlated (students in the same school), the covariance terms don't vanish and the variance is larger. That's the design effect in Chapter 12.1.</p>
<p><b>The central limit theorem</b> goes further: it says the <i>shape</i> of the distribution of \\((\\bar{x} - \\mu)/(\\sigma/\\sqrt{n})\\) approaches the standard normal as \\(n\\) grows, for any population with finite variance. Its proof uses characteristic (or moment-generating) functions and belongs to a mathematical statistics course; what you should be able to state precisely is its conditions: independent, identically distributed observations with finite variance.</p>`,
defend:[
{q:`Your outcome is skewed. Why is a t-test still reasonable?`,a:`The t-test is about the sampling distribution of the mean, not the raw data. By the central limit theorem that distribution is approximately normal for large enough n. How large n must be depends on how skewed the data are, not on a fixed cutoff such as 30. I'd look at the distribution, and with heavy skew or small samples I'd check the result with a permutation test or bootstrap.`},
{q:`Derive the standard error of the mean.`,a:`For independent observations with variance σ², Var(x̄) = Var(Σxᵢ)/n² = nσ²/n² = σ²/n, so SE = σ/√n. The key assumption is independence; correlated observations make the true SE larger.`},
{q:`Why doesn't a larger sample fix a biased sample?`,a:`The standard error shrinks with √n, which reduces random error. Bias is systematic: a non-representative sample estimates the wrong quantity, and more data just makes that wrong estimate more precise.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 4: "Central limit theorem," and Chapter 5: "Applying the central limit theorem."',
next:['4.4 Z-scores and the log-normal distribution','4-4-z-scores-log-normal.html']
});
