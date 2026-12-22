Lesson({
id:'3.4', level:3, topic:'Probability', title:'Monte Carlo simulation',
question:'What would the data look like if I knew the truth?',
intro:`<p>In real research you never see the whole population. In a simulation you invent the population yourself, so you know the true answer. Then you can watch how well samples recover it. Here, a reading test has a true population mean of 100 and a standard deviation of 15.</p>`,
predict:{q:'you draw two random samples of 10 students from this same population. Will their means match?', options:['Yes, almost exactly','No, they will differ noticeably'], answer:1,
 go:'Tap "Draw a sample" a few times with n = 10. Then try a larger n.',
 reveal:'Each sample of 10 gives a different mean, sometimes several points off the true 100. That wobble is sampling variability. It shrinks as n grows, but it never fully disappears.'},
lab(el,A){
 const st=A.state; st.n=st.n||10; let seed=st.seed||1, draws=[];
 const svg=A.svg(el,220,'Histogram of the current sample');
 const set=A.stats(el,[{id:'m',label:'This sample\'s mean',color:'var(--c)'},{id:'t',label:'True mean'}]);
 const log=A.div(el,'small mute');
 let cur=[];
 const draw=w=>{if(!cur.length)return;const h=A.D.hist(cur,{lo:40,hi:160,bins:24,w,h:220,color:'var(--c)'});
  svg.innerHTML=h.svg+A.D.axis(h.x,40,160,20,h.base,w,'test score')+A.D.vline(h.x(100),18,h.base,'var(--mute)','true mean 100',true,12)+A.D.vline(h.x(A.S.mean(cur)),34,h.base,'var(--a)','sample mean',false,30);};
 const re=A.resize(svg,draw);
 const go=()=>{const r=A.S.rng(seed++*7919);st.seed=seed;A.save();cur=A.S.rnorms(r,st.n,100,15);const m=A.S.mean(cur);draws.push([st.n,m]);
  set('m',m.toFixed(1));set('t','100');re();
  log.textContent='Sample means so far: '+draws.slice(-8).map(([n,m])=>`${m.toFixed(1)} (n=${n})`).join(', ');
  if(draws.length>=3&&draws.some(d=>d[0]>=100))A.done();else if(draws.length>=3)A.say('See how much the means jump around? Now slide n to 100 or more and draw again.');};
 A.slider(el,{id:'n',label:'Sample size n',min:5,max:400,step:5,value:st.n,on:v=>{st.n=v;A.save()}});
 const b=A.div(el,'btns');A.button(b,'Draw a sample',go,'primary');
 go();
},
mathTitle:'Random numbers with a known truth',
math:`<p>A simulation has three ingredients:</p>
<ol class="steps"><li><b>A population model.</b> Here, scores follow a normal distribution with \\(\\mu = 100\\) and \\(\\sigma = 15\\), written \\(X \\sim N(100, 15^2)\\).</li>
<li><b>A sampling step.</b> Draw \\(n\\) values at random from that model.</li>
<li><b>Repetition.</b> Do it many times to see the range of results chance alone produces.</li></ol>
<p>A simulation is the one place where you know the population values (here μ and σ), because you chose them. That's what makes it a learning tool: from each simulated sample you compute ordinary sample statistics (\\(\\bar{x}\\), s), exactly as you would with real data, and check them against the truth. With real data you only ever have the sample.</p>
<p>Computers produce <b>pseudorandom</b> numbers: they look random but come from a formula with a starting value, the <b>seed</b>. Setting the seed makes a simulation reproducible, so you and a reader get the same numbers.</p>
<p>The payoff: when you later run a test on real data, you can ask "how often would chance alone give a result like mine?" Simulation answers that question directly.</p>`,
r:{code:String.raw`
set.seed(2024)          # same seed = same "random" numbers every run
sample1 <- rnorm(10, mean = 100, sd = 15)
sample2 <- rnorm(10, mean = 100, sd = 15)
round(c(mean(sample1), mean(sample2)), 1)

# Repeat the experiment 1000 times with n = 10, then with n = 100
means10  <- replicate(1000, mean(rnorm(10,  100, 15)))
means100 <- replicate(1000, mean(rnorm(100, 100, 15)))
round(range(means10), 1)
round(range(means100), 1)

# A Monte Carlo model of a counselor's afternoon (3 hours = 180 minutes)
# Walk-ins arrive at 0.03 per minute; each visit lasts an exponential 20 minutes on average
one_afternoon <- function() {
  arrivals <- cumsum(rexp(30, rate = 0.03))       # gaps between arrivals are exponential
  arrivals <- arrivals[arrivals < 180]
  free_at <- 0; waits <- c()
  for (t in arrivals) {
    start <- max(t, free_at)                        # wait if the counselor is busy
    waits <- c(waits, start - t)
    free_at <- start + rexp(1, rate = 1 / 20)
  }
  c(students = length(arrivals), max_wait = if (length(waits)) max(waits) else 0)
}
sims <- t(replicate(5000, one_afternoon()))
round(colMeans(sims), 1)                          # average students and longest wait
mean(sims[, "max_wait"] > 30)                     # P(someone waits more than 30 minutes)
`, expected:""},
task:'Remove the <code>set.seed()</code> line and run the code twice. What changes and why?',
terms:[['Simulation','Generating artificial data from a model you specify, so you know the true answer.'],['Population model','The rule the data come from, such as a normal distribution with mean 100 and SD 15.'],['Random seed','A starting value that makes "random" numbers reproducible.'],['Sampling variability','How much a statistic changes from sample to sample by chance alone.'],['Monte Carlo','Answering a question by repeating a random simulation many times.']],
r2:{title:'Simulating the CRMHL trial before you analyze it', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>Researchers often simulate a study before collecting data. You'll write a function that generates a fake CRMHL trial with a <i>known</i> program effect, run it 1,000 times, and see how much the estimated effect bounces around by chance. Then you'll compare one simulated trial with the real (simulated-for-teaching) survey data.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
set.seed(408)

# 1. A function that simulates one trial with a known truth
simulate_trial <- function(n_per_group = 300, true_effect = -0.30, sd = 0.70) {
  data.frame(
    condition   = rep(c("control", "CRMHL"), each = n_per_group),
    stigma_post = c(rnorm(n_per_group, mean = 2.90, sd = sd),
                    rnorm(n_per_group, mean = 2.90 + true_effect, sd = sd))
  )
}

# 2. One fake trial, summarized exactly as you would summarize real data
fake <- simulate_trial()
fake |>
  group_by(condition) |>
  summarise(n = n(), M = round(mean(stigma_post), 2), SD = round(sd(stigma_post), 2))

# 3. Repeat the whole study 1,000 times and keep the estimated effect
estimate_effect <- function(d) {
  mean(d$stigma_post[d$condition == "CRMHL"]) - mean(d$stigma_post[d$condition == "control"])
}
effects <- replicate(1000, estimate_effect(simulate_trial()))
round(c(mean = mean(effects), sd = sd(effects),
        lowest = min(effects), highest = max(effects)), 3)

# 4. Smaller study: 30 students per group
effects_small <- replicate(1000, estimate_effect(simulate_trial(n_per_group = 30)))
round(c(sd_n300 = sd(effects), sd_n30 = sd(effects_small)), 3)
mean(effects_small > 0)   # share of small studies where the program looks harmful

# 5. Picture the two sampling distributions
sims <- data.frame(effect = c(effects, effects_small),
                   n = rep(c("300 per group", "30 per group"), each = 1000))
ggplot(sims, aes(x = effect, fill = n)) +
  geom_histogram(bins = 40, alpha = 0.6, position = "identity") +
  geom_vline(xintercept = -0.30, linetype = "dashed") +
  labs(x = "Estimated program effect on stigma (CRMHL - control)",
       y = "Number of simulated studies", fill = "Sample size",
       title = "Same true effect (-0.30), different sample sizes") +
  theme_minimal()

# 6. Compare with the real survey data
survey <- read.csv("school_survey.csv")
survey |>
  group_by(condition) |>
  summarise(M = round(mean(stigma_post, na.rm = TRUE), 2),
            SD = round(sd(stigma_post, na.rm = TRUE), 2))
`, expected2:"", plots:[],
task:'Change <code>true_effect</code> to 0 (the program does nothing) and rerun steps 3 and 4. How often does a 30-per-group study still show an effect larger than 0.30 in either direction? Use <code>mean(abs(effects_small) > 0.30)</code>.'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const sg=R.pick([6,8,10,12,15,20]),n=R.pick([4,9,16,25,36,64,100]),se=sg/Math.sqrt(n);return{q:`<p>You simulate 1,000 samples of size n = ${n} from a normal population with SD σ = ${sg}, and compute each sample's mean. About what <b>standard deviation</b> will the 1,000 means have? Give two decimals.</p>`,a:+se.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${se.toFixed(2)}.</b> The SD of sample means is the standard error, \\(\\sigma/\\sqrt{n} = ${sg}/\\sqrt{${n}} = ${sg}/${Math.sqrt(n)} = ${se.toFixed(2)}\\). A simulation would give a value close to this, not exactly equal, because 1,000 replications are themselves a sample.`}}
 if(t===1){const k=R.pick([1,2]),mu=R.pick([50,100,3]),sg=R.pick([10,15,0.5]),N=R.pick([1000,2000,5000]),p=k===1?0.6827:0.9545,e=Math.round(N*p);return{q:`<p>You run <code>x &lt;- rnorm(${N}, mean = ${mu}, sd = ${sg})</code>. About how many of the ${N} values will fall within ${k} SD of the mean (between ${+(mu-k*sg).toFixed(2)} and ${+(mu+k*sg).toFixed(2)})? Give a whole number.</p>`,a:e,hint:'whole number; within 2% is fine',tol:N*0.02,sol:`<b>About ${e}.</b> In a normal distribution about ${k===1?'68.3%':'95.4%'} of values lie within ${k} SD of the mean, and ${N} × ${p} ≈ ${e}. Any single simulation will be a little off; that difference is sampling variability.`}}
 if(t===2){const n=R.pick([20,40,50,100,200]),p=R.pick([0.1,0.2,0.25,0.3,0.4,0.5]);return{q:`<p>You simulate whether each of ${n} students seeks help, with <code>rbinom(${n}, size = 1, prob = ${p})</code>. On average across many simulations, how many students will seek help?</p>`,a:+(n*p).toFixed(2),hint:'a number',sol:`<b>${+(n*p).toFixed(2)}.</b> Each student is a 0/1 draw with probability ${p}, so the expected count is \\(np = ${n} \\times ${p} = ${+(n*p).toFixed(2)}\\). Individual simulations will scatter around this value.`}}
 const f=R.pick([4,9,16,25]);return{q:`<p>A simulation shows that the estimated program effect has an SD of 0.12 across replications when n = 100 per group. If you multiply the sample size by ${f}, what SD do you expect? Give two decimals.</p>`,a:+(0.12/Math.sqrt(f)).toFixed(2),hint:'two decimals',tol:0.006,sol:`<b>${(0.12/Math.sqrt(f)).toFixed(3)}.</b> Standard errors shrink with the square root of n. Multiplying n by ${f} divides the SD by \\(\\sqrt{${f}} = ${Math.sqrt(f)}\\): 0.12 / ${Math.sqrt(f)} = ${(0.12/Math.sqrt(f)).toFixed(3)}.`};
},
chapterTitle:'Simulation: learning statistics by knowing the truth',
chapter:`<p>In real research you never know the truth. You collect one sample, compute one estimate, and must infer what the population looks like. That makes it hard to learn statistics from real data alone: when your estimate is 0.27, you can't tell whether the method worked. <b>Simulation</b> solves this by reversing the process. You decide the truth first, generate data from it, and then check whether your methods recover what you put in. It's the closest thing statistics has to a laboratory, and it's the most powerful learning tool in this course.</p>

<h3>The data-generating process</h3>
<p>Every simulation starts with a <b>data-generating process</b> (DGP): a precise rule describing how the data come about. "Stigma scores in the control group are normally distributed with mean 2.9 and standard deviation 0.7, and the program lowers the mean by 0.3" is a DGP. It names a distribution, its parameters, and how they depend on other variables.</p>
<p>Writing down a DGP forces you to make your assumptions explicit, which is valuable in itself. When you analyze real data with a t-test or a regression, you're implicitly assuming a DGP like this one. Simulating from it shows you what data would look like <i>if</i> those assumptions were true, which helps you notice when real data look different.</p>
<div class="note"><b>Parameters and statistics</b>A <b>parameter</b> is a number describing the population, such as the true mean μ or the true effect. A <b>statistic</b> is a number computed from a sample, such as \\(\\bar{x}\\). In a simulation you set the parameters and observe the statistics; in real research you observe the statistics and estimate the parameters. Keeping these two apart is one of the most important habits in statistics.</div>

<h3>Random numbers in R</h3>
<p>R has a family of functions for drawing random numbers from common distributions. Their names start with <code>r</code>:</p>
<ul class="steps">
<li><code>rnorm(n, mean, sd)</code> draws from a normal distribution: continuous, symmetric, bell-shaped. Good for scale scores.</li>
<li><code>runif(n, min, max)</code> draws from a uniform distribution, where every value in the range is equally likely.</li>
<li><code>rbinom(n, size, prob)</code> draws counts of successes. With <code>size = 1</code> it gives 0/1 outcomes, such as whether a student sought help.</li>
<li><code>rpois(n, lambda)</code> and <code>rnbinom()</code> draw counts, such as counselor visits.</li>
<li><code>sample(x, size, replace)</code> draws from a set of values you supply, such as assigning students to conditions.</li>
</ul>
<p>The same letters appear elsewhere: <code>d</code> functions give densities (<code>dnorm</code>), <code>p</code> functions give cumulative probabilities (<code>pnorm</code>), and <code>q</code> functions give quantiles (<code>qnorm</code>). You'll meet all four throughout the course.</p>

<h3>Pseudo-random numbers and seeds</h3>
<p>Computers can't produce truly random numbers. They use an algorithm that generates a long sequence of numbers that <i>behave</i> randomly, starting from a value called the <b>seed</b>. The same seed always produces the same sequence. That's why <code>set.seed(408)</code> at the top of a script makes the results reproducible: anyone who runs it gets exactly your numbers.</p>
<p>Always set a seed in analyses that involve randomness (simulations, bootstrapping, multiple imputation, random assignment) and report it. But don't "seed shop": trying seeds until you get a result you like is a form of p-hacking. The seed should be chosen once, before you look at results.</p>

<h3>Monte Carlo: answering questions by repetition</h3>
<p>One simulated dataset is just another sample. The real power comes from repeating the simulation many times, an approach called <b>Monte Carlo simulation</b> after the casino. The recipe has four steps:</p>
<ol class="steps">
<li>Specify the DGP, including the true parameter values.</li>
<li>Generate one dataset and compute the statistic you care about.</li>
<li>Repeat step 2 many times (often 1,000 to 10,000), storing each result.</li>
<li>Summarize the stored results: their average, their spread, how often something happened.</li>
</ol>
<p>In R, <code>replicate(1000, expression)</code> runs an expression 1,000 times and collects the results. The collection approximates the <b>sampling distribution</b> of your statistic: the distribution of values it would take across all possible samples. This idea is the foundation of statistical inference, and simulation lets you see it directly instead of taking it on faith.</p>
<div class="example"><b>Worked example</b>Suppose the true program effect on stigma is −0.30 and the SD within each group is 0.70. Simulate 1,000 trials with 300 students per group, and the estimated effects average about −0.30 (the method is unbiased) with an SD of about 0.057. Shrink the trials to 30 students per group and the estimates still average −0.30, but their SD rises to about 0.18. Some small trials estimate effects near −0.65; a few even show the program <i>increasing</i> stigma. The truth hasn't changed; only the noise has.</div>

<h3>What simulation tells you that formulas don't</h3>
<p>The SD of 0.057 in the example matches a formula you'll meet in Chapter 4.3, \\(\\sigma\\sqrt{2/n} = 0.70\\sqrt{2/300} \\approx 0.057\\). So why simulate? Because formulas only exist for simple cases, and they rest on assumptions. Simulation handles anything you can describe: students clustered in schools, skewed outcomes, missing data, unequal group sizes. Researchers use it to:</p>
<ul class="steps">
<li><b>Check a method.</b> Does a t-test keep its 5% false-positive rate when outcomes are skewed? Simulate data with no true effect and count how often p &lt; .05.</li>
<li><b>Plan sample size.</b> Power analysis for complex designs is usually done by simulation (Chapter 11.7).</li>
<li><b>Build intuition.</b> How much can a correlation of .30 vary in samples of 50? Simulate and see.</li>
<li><b>Debug an analysis.</b> Fit your planned model to simulated data where you know the answer. If it doesn't recover the truth, the code or the model is wrong.</li>
</ul>

<h3>A Monte Carlo model of a real process</h3>
<p>Simulation also answers questions about processes that are too tangled for a formula. Suppose a counselor holds drop-in hours for 3 hours. Students arrive at random, about 0.03 per minute (Chapter 3.2's Poisson process), so the gaps between arrivals are exponential (Chapter 3.3). Each visit lasts about 20 minutes on average, also exponential. How likely is it that some student waits more than half an hour?</p>
<p>A Poisson distribution alone tells you how many students arrive, but not the timeline of who waits behind whom. A <b>Monte Carlo simulation</b> builds the timeline: draw a gap, place the next arrival, check whether the counselor is free, draw a visit length, and repeat until the afternoon ends. Run 5,000 afternoons and count how often someone waits more than 30 minutes. The R lab does exactly this; the answer is about two afternoons in five (40%). Change the arrival rate or visit length and you can test staffing ideas before trying them on real students.</p>
<p>The recipe is always the same: (1) describe each random piece with a distribution, (2) combine the pieces in code the way they combine in reality, (3) repeat many times, (4) summarize the results as proportions and averages.</p>

<h3>How many replications?</h3>
<p>A simulation is itself an estimate, with its own error. If you estimate a false-positive rate from 1,000 replications, the <b>Monte Carlo standard error</b> is about \\(\\sqrt{p(1-p)/R}\\), where R is the number of replications. For p = .05 and R = 1,000, that's about .007, so a result of .056 is consistent with .05. With R = 10,000 it drops to .002. Use more replications when you need precision, and report R so readers can judge.</p>
<div class="warn"><b>Common mistake</b>Forgetting that a simulation shows what happens <i>under its assumptions</i>. A simulation of normally distributed, independent data says nothing about clustered, skewed data. When you use simulation to justify a choice, the DGP must resemble your real study.</div>

<div class="research"><b>In research</b>Before running a school-based trial like CRMHL, you could simulate the design: 20 schools, students nested within them, a plausible effect and plausible attrition. Running your planned analysis on 1,000 simulated trials tells you the power, whether the estimate is biased, and how wide the confidence interval will be. Methodologists recommend reporting the DGP, the number of replications, the seed, and the Monte Carlo error for any simulation study (Morris et al., 2019).</div>

<div class="summary"><b>Summary</b><ul>
<li>Simulation reverses inference: you set the truth, generate data, and check whether methods recover it.</li>
<li>A data-generating process states the distribution and parameters precisely.</li>
<li>Parameters describe populations; statistics describe samples.</li>
<li>Seeds make pseudo-random numbers reproducible; set one once and report it.</li>
<li>Monte Carlo repetition approximates a statistic's sampling distribution.</li>
<li>Larger samples give estimates that cluster more tightly around the truth.</li>
<li>Simulation results are only as relevant as the data-generating process behind them.</li></ul></div>`,
//@@story
story:{title:'Episode 11: Too tangled for a formula', panels:[
 {bg:'office', chars:[{who:'rivera', x:85, mood:'worried', say:'Students wait outside my door during drop-in hours. How long, worst case?'},{who:'santos', x:240, mood:'think', flip:true}]},
 {bg:'class', board:'arrive? busy? wait?', chars:[{who:'linh', x:85, mood:'think', pose:'chin', say:'Arrivals are random, visit lengths are random… no formula for that.'},{who:'mateo', x:240, mood:'excited', flip:true, say:'So let\'s FAKE 5,000 afternoons!'}]},
 {bg:'office', chars:[{who:'linh', x:85, mood:'excited', pose:'clipboard', say:'In 2 of 5 afternoons, someone waits over 30 minutes.'},{who:'rivera', x:240, mood:'surprised', flip:true, say:'I need a second counselor!'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Can\'t solve it? Simulate it, repeat it, count it.'}]}
]},
pictures:[
 {at:'Pseudo-random numbers and seeds</h3>', tip:'<code>set.seed()</code> makes "random" results repeatable. Same seed, same numbers, every time.'},
 {at:'A Monte Carlo model of a real process</h3>', panel:{bg:'hall', alt:'Students waiting in a line outside the counselor\'s door.', prop:'<rect x="230" y="60" width="70" height="140" rx="4" fill="#bc6c25"/><circle cx="288" cy="132" r="4" fill="#ffd166"/><rect x="238" y="70" width="54" height="22" rx="3" fill="#fff"/><text x="265" y="85" text-anchor="middle" font-size="9">COUNSELOR</text>', chars:[{who:'amara', x:60, mood:'worried', scale:0.8},{who:'mateo', x:130, mood:'think', scale:0.8, think:'How long will this take?'},{who:'linh', x:195, mood:'smile', scale:0.8}]}, caption:'Each simulated afternoon builds a timeline like this, one random arrival and visit at a time.'}
],
challenges:[
 {title:'Roll a die 10,000 times', who:'mateo', mood:'excited', ask:'Is a 6 really 1 in 6?',
  task:'<p><code>sample()</code> draws from a set of values. With <code>replace = TRUE</code> a value can be drawn again.</p>',
  starter:String.raw`
set.seed(1)
rolls <- sample(1:6, 10000, replace = ___)
share_six <- mean(rolls == 6)
round(c(simulated = share_six, exact = 1/6), 4)
`, solution:String.raw`
set.seed(1)
rolls <- sample(1:6, 10000, replace = TRUE)
share_six <- mean(rolls == 6)
round(c(simulated = share_six, exact = 1/6), 4)
`, check:String.raw`
if (!exists("rolls") || length(rolls) != 10000) "Draw 10,000 rolls with replacement." else TRUE
`, hint:'A die can land on 6 more than once, so values must be replaceable.', win:'Close to 0.1667. More rolls, closer answer.'},
 {title:'How much do sample means wobble?', who:'linh', mood:'think', ask:'If we surveyed 30 random students, how far off could their average sleep be?',
  task:'<p>Draw 30 students from the survey 1,000 times, store each mean, and draw the histogram.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
set.seed(4)
means <- replicate(1000, mean(sample(survey$sleep_hrs, ___)))
hist(means, breaks = 30, col = "#7a5af0", main = "1,000 sample means (n = 30)", xlab = "Mean sleep")
round(c(center = mean(means), spread = sd(means)), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
set.seed(4)
means <- replicate(1000, mean(sample(survey$sleep_hrs, 30)))
hist(means, breaks = 30, col = "#7a5af0", main = "1,000 sample means (n = 30)", xlab = "Mean sleep")
round(c(center = mean(means), spread = sd(means)), 3)
`, check:String.raw`
if (!exists("means") || length(means) != 1000 || sd(means) < 0.15 || sd(means) > 0.28) "Each sample should have 30 students." else TRUE
`, hint:'The sample size is 30.', win:'The means cluster near 7.9 with a spread of about 0.2 hours. Try 300 instead of 30.'},
 {title:'Simulate the drop-in afternoon', who:'rivera', mood:'worried', ask:'What if a second counselor halved the visit time to 10 minutes?',
  task:'<p>The simulation from the R lab, compacted. Change the average visit length from 20 to 10 minutes and compare the chance of a 30-minute wait.</p>',
  starter:String.raw`
set.seed(2024)
visit_minutes <- ___
one_afternoon <- function() {
  arrivals <- cumsum(rexp(30, rate = 0.03)); arrivals <- arrivals[arrivals < 180]
  free_at <- 0; waits <- 0
  for (t in arrivals) { start <- max(t, free_at); waits <- c(waits, start - t); free_at <- start + rexp(1, 1 / visit_minutes) }
  max(waits)
}
longest <- replicate(3000, one_afternoon())
p_long_wait <- mean(longest > 30)
round(p_long_wait, 3)
`, solution:String.raw`
set.seed(2024)
visit_minutes <- 10
one_afternoon <- function() {
  arrivals <- cumsum(rexp(30, rate = 0.03)); arrivals <- arrivals[arrivals < 180]
  free_at <- 0; waits <- 0
  for (t in arrivals) { start <- max(t, free_at); waits <- c(waits, start - t); free_at <- start + rexp(1, 1 / visit_minutes) }
  max(waits)
}
longest <- replicate(3000, one_afternoon())
p_long_wait <- mean(longest > 30)
round(p_long_wait, 3)
`, check:String.raw`
if (!exists("visit_minutes") || visit_minutes != 10) "Set visit_minutes to 10." else if (!exists("p_long_wait") || p_long_wait > 0.2) "Something is off: shorter visits should make long waits rare." else TRUE
`, hint:'Put 10 in the blank.', win:'The chance of a 30-minute wait drops from about 2 in 5 to about 1 in 11. Simulation lets you test a staffing idea before trying it on real students.'}
],
//@@end
//@@comic
comic:[{"cap": "Linh's analysis says the program effect is −0.27. Did her method work?", "bg": "office", "w": 2, "chars": [{"who": "linh", "mood": "worried", "say": "With real data I can never check against the truth.", "x": 85}, {"who": "rivera", "mood": "smile", "say": "So build a world where you DO know the truth. Then see if your method finds it.", "x": 240, "flip": true}]}, {"cap": "The data-generating process (DGP).", "w": 2, "board": "<p>A precise rule for how data come about. \"Control stigma ~ Normal(mean 2.9, SD 0.7), and the program lowers the mean by 0.3.\" Writing it forces your assumptions into the open.</p>", "bg": "#ffffff"}, {"cap": "Three ingredients.", "w": 2, "board": "<ol><li>A population model, e.g. X ~ N(100, 15²)</li><li>A sampling step: draw n values</li><li>Repetition: do it many times</li></ol>\nIn a simulation you SET the parameters and OBSERVE the statistics. In research it's the reverse.", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Random numbers in R.", "w": 2, "board": "<ul><li>rnorm(n, mean, sd): scale scores</li><li>runif(n, min, max): equally likely values</li><li>rbinom(n, size, prob): 0/1 or counts</li><li>rpois(), rnbinom(): counts like visits</li><li>sample(x, size, replace): random assignment</li></ul>", "bg": "#ffffff"}, {"bg": "class", "boardText": "set.seed(408)", "w": 2, "chars": [{"who": "mateo", "mood": "think", "say": "If computers just follow formulas, how is it random?", "x": 85}, {"who": "linh", "mood": "smile", "say": "Pseudorandom: a long sequence from a starting seed. Same seed, same numbers. Choose it once, never \"seed shop\"!", "x": 240, "flip": true}]}, {"cap": "Monte Carlo in four steps.", "w": 2, "board": "<ol><li>Specify the DGP and true values.</li><li>Generate one dataset; compute your statistic.</li><li>Repeat 1,000–10,000 times: replicate(1000, ...)</li><li>Summarize: average, spread, how often.</li></ol>\nThe stored results approximate the <b>sampling distribution</b>.", "bg": "#ffffff"}, {"cap": "True effect −0.30, SD 0.70.", "bg": "class", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "300 per group: estimates average −0.30 with SD 0.057.", "x": 85}, {"who": "linh", "mood": "surprised", "say": "30 per group: still −0.30 on average, but SD 0.18. Some say −0.65... a few even say the program INCREASES stigma!", "x": 240, "flip": true}]}, {"cap": "The formula agrees.", "w": 2, "board": "<div class=\"math-box\">$$\\sigma\\sqrt{\\frac{2}{n}} = 0.70\\sqrt{\\frac{2}{300}} \\approx 0.057$$</div>\nFormulas exist only for simple cases. Simulation handles clustering, skew, missing data, unequal groups.", "bg": "#ffffff"}, {"pic": 1, "w": 2}, {"cap": "What researchers use simulation for.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "Check a method: does a t-test keep 5% false positives with skewed data? Plan sample sizes. Build intuition. Debug code on data where the answer is known.", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "excited", "say": "Wait, so I can test my own analysis before trusting it?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "happy", "say": "Exactly! If it can't recover the truth you planted, something's wrong.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Chance alone makes a lot of noise. Simulate it to see how much!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Why set a seed before simulating?',o:['It makes the numbers more random','It makes results reproducible','It makes the sample larger'],a:1,w:'The seed fixes the starting point of the random number generator, so the same code gives the same numbers.'},
 {q:'You simulate 1000 samples of n = 10 and 1000 samples of n = 100. Which set of means varies more?',o:['n = 10','n = 100','They vary equally'],a:0,w:'Smaller samples give noisier estimates, so their means spread out more around the true value.'},
 {q:'The main advantage of simulated data for learning statistics is that:',o:['It is more realistic than real data','You know the true answer','It never has outliers'],a:1,w:'Because you chose the population, you can check whether a method recovers the truth.'}],
defend:[
{q:`Why did you use a simulation instead of a formula?`,a:`Simulation lets me check what a method does when I know the true answer, and it works for designs where no simple formula exists (clustered data, unusual statistics, missing data). It's also a check on formulas: if the simulated result disagrees with the formula, one of my assumptions is wrong.`},
{q:`Why did you set a random seed, and does the seed affect your conclusions?`,a:`The seed makes the simulation reproducible, so anyone running my code gets identical numbers. It shouldn't change conclusions: with enough repetitions, results from different seeds differ only by Monte Carlo error, which I can report or reduce by running more iterations.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 3: "Creating a Monte Carlo simulation."',
next:['4.1 The normal distribution','4-1-normal.html']
});
