Lesson({
id:'11.2', level:11, topic:'Assumptions and rank-based tests', title:'Checking normality and rank-based tests',
question:'How do I check whether my data are close enough to normal, and what do I do when they aren\'t?',
intro:`<p>t-tests, ANOVA and regression are built on normal distributions. Before trusting them, researchers look at the shape of their data, usually with a <b>Q-Q plot</b>. When the shape is clearly wrong and the sample is small, <b>rank-based tests</b> such as the Wilcoxon tests are a robust alternative. Here you'll learn to read Q-Q plots by generating data with different shapes.</p>`,
predict:{q:'data are strongly right-skewed (a long tail of high values). On a normal Q-Q plot, the points will:', options:['Fall along the straight line','Bend upward at the right end, curving away from the line','Form a horizontal band'], answer:1,
 go:'Pick a shape and a sample size, then tap "New sample". Compare each Q-Q plot with the histogram above it.',
 reveal:'In right-skewed data the largest values are much larger than a normal distribution would produce, so the right end of the Q-Q plot curves upward, and the whole pattern bows. Heavy tails bend both ends away from the line (an S shape), and light tails bend them toward it. With small samples even normal data wobble around the line.'},
lab(el,A){
 const st=A.state; st.shape=st.shape||'normal'; st.n=st.n||50; let seed=st.seed||1; const seen=st.seen||(st.seen={});
 const svg=A.svg(el,420,'Histogram and normal Q-Q plot');
 const set=A.stats(el,[{id:'sk',label:'Skewness'},{id:'ku',label:'Excess kurtosis'}]);
 const gen=(r,n)=>{const out=[];for(let i=0;i<n;i++){const z=A.S.rnorm(r);let v;
   if(st.shape==='normal')v=z;else if(st.shape==='skewed')v=-Math.log(1-r());else if(st.shape==='heavy'){const w=A.S.rnorm(r)**2+A.S.rnorm(r)**2+A.S.rnorm(r)**2;v=z/Math.sqrt(w/3)}else if(st.shape==='uniform')v=r();else v=Math.round(Math.min(5,Math.max(1,3+1.1*z)));out.push(v)}return out};
 let x=gen(A.S.rng(seed),st.n);
 const draw=w=>{const m=A.S.mean(x),s=A.S.sd(x),z=x.map(v=>(v-m)/s),so=A.S.sorted(z),n=so.length,th=so.map((_,i)=>A.S.qnorm((i+0.5)/n));
  const lo=Math.min(...so),hi=Math.max(...so),h1=A.D.hist(z,{lo:Math.floor(lo),hi:Math.ceil(hi),bins:20,w,h:150,top:12,color:'var(--b)'});
  const lim=Math.max(3,Math.ceil(Math.max(Math.abs(lo),Math.abs(hi)))),sx=A.D.scale(-3.5,3.5,48,w-16),sy=A.D.scale(-lim,lim,392,180);
  let h=h1.svg+`<text x="24" y="12" font-size="12" fill="var(--mute)">Histogram (z-scores)</text>`;
  h+=`<line x1="${sx(-3.5)}" y1="${sy(-3.5)}" x2="${sx(3.5)}" y2="${sy(3.5)}" stroke="var(--a)" stroke-width="2"/>`;
  so.forEach((v,i)=>{h+=`<circle cx="${sx(th[i])}" cy="${sy(v)}" r="3" fill="var(--b)" opacity=".7"/>`});
  h+=A.D.axis(sx,-3,3,1,396,w,'theoretical normal quantiles')+`<text x="24" y="176" font-size="12" fill="var(--mute)">Q-Q plot: sample quantiles (z) vs normal quantiles</text>`;
  svg.innerHTML=h;const sk=A.S.mean(z.map(v=>v**3)),ku=A.S.mean(z.map(v=>v**4))-3;set('sk',sk.toFixed(2));set('ku',ku.toFixed(2));};
 const re=A.resize(svg,draw);
 const b=A.div(el,'btns'),names={normal:'Normal',skewed:'Right-skewed',heavy:'Heavy tails',uniform:'Light tails (uniform)',likert:'1–5 rating'};
 const check=()=>{seen[st.shape]=1;A.save();if(Object.keys(seen).length>=3)A.done();else A.say('Try at least three shapes.')};
 Object.keys(names).forEach(k=>A.button(b,names[k],()=>{st.shape=k;x=gen(A.S.rng(seed),st.n);re();check()}));
 A.slider(el,{id:'n',label:'Sample size',min:10,max:500,step:10,value:st.n,on:v=>{st.n=v;A.save();x=gen(A.S.rng(seed),st.n);re()}});
 const b2=A.div(el,'btns');A.button(b2,'New sample',()=>{seed++;st.seed=seed;A.save();x=gen(A.S.rng(seed),st.n);re();check()},'primary');
 re();
},
mathTitle:'Shape statistics, normality tests and rank-based tests',
math:`<h3>Skewness and kurtosis</h3>
<p>Two numbers summarize shape. <b>Skewness</b> is the average cubed z-score; it's 0 for symmetric data, positive for a long right tail and negative for a long left tail. <b>Excess kurtosis</b> is the average fourth power of z-scores minus 3; it's 0 for the normal, positive for heavy tails and negative for light tails:</p>
<div class="math-box" data-say="Skewness is the mean of the cubed z-scores. Excess kurtosis is the mean of z-scores to the fourth power, minus 3.">$$\\text{skew} = \\frac{1}{n}\\sum z_i^3, \\qquad \\text{excess kurtosis} = \\frac{1}{n}\\sum z_i^4 - 3, \\qquad z_i = \\frac{x_i - \\bar{x}}{s}$$</div>
<p>As rough guides, |skew| above about 1 and |excess kurtosis| above about 2 indicate shapes far enough from normal to matter in small samples.</p>
<h3>Q-Q plots</h3>
<p>A normal <b>quantile-quantile plot</b> sorts the data and plots each value against the value a normal distribution would put at the same rank, \\(\\Phi^{-1}\\big((i - 0.5)/n\\big)\\). Normal data fall along a straight line. Curves show skew; an S shape shows heavy or light tails; steps show discrete values.</p>
<h3>The Shapiro–Wilk test</h3>
<p>Tests H₀: the population is normal. Its statistic W is close to 1 for normal-looking data. It has two problems: in small samples it misses real non-normality, and in large samples it flags trivial departures. Use it alongside plots, never alone.</p>
<h3>The one-sample z-test, and why you'll use t</h3>
<div class="math-box" data-say="The z statistic is the sample mean minus the hypothesized mean, divided by the known population standard deviation over the square root of n.">$$z = \\frac{\\bar{x} - \\mu_0}{\\sigma/\\sqrt{n}}$$</div>
<p>It requires the population SD σ to be <i>known</i>, which almost never happens with real data. With the SD estimated from the sample, use the t-test at every sample size (Chapter 6.4).</p>
<h3>Rank-based (nonparametric) tests</h3>
<ul class="steps"><li><b>Wilcoxon rank-sum (Mann–Whitney) test:</b> two independent groups. Rank all values together; W is the sum of ranks in one group (minus its minimum possible value). Tests whether values in one group tend to be larger.</li>
<li><b>Wilcoxon signed-rank test:</b> paired data or one sample. Rank the absolute differences, then sum the ranks of the positive differences.</li></ul>
<p>Ranks ignore how far apart values are, so extreme values can't dominate. The matching effect size is a <b>location shift</b> (the Hodges–Lehmann estimate) or the probability that a random value from one group exceeds one from the other.</p>`,
r:{code:String.raw`
set.seed(3)
normal_data <- rnorm(40, mean = 50, sd = 10)
skewed_data <- rexp(40, rate = 1/10)

# Shape statistics
skew <- function(x) mean(((x - mean(x)) / sd(x))^3)
exkurt <- function(x) mean(((x - mean(x)) / sd(x))^4) - 3
round(rbind(normal = c(skew = skew(normal_data), kurtosis = exkurt(normal_data)),
            skewed = c(skew = skew(skewed_data), kurtosis = exkurt(skewed_data))), 2)

# Shapiro-Wilk: small vs very large samples
round(c(normal_n40 = shapiro.test(normal_data)$p.value,
        skewed_n40 = shapiro.test(skewed_data)$p.value,
        nearly_normal_n5000 = shapiro.test(rt(5000, df = 10))$p.value), 4)

# One-sample z-test (only if sigma were KNOWN) vs the t-test you'll actually use
z <- (mean(normal_data) - 45) / (10 / sqrt(40))       # pretends sigma = 10 is known
round(c(z = z, p_z = 2 * pnorm(-abs(z)),
        p_t = t.test(normal_data, mu = 45)$p.value), 4)
# (Here p_t is smaller only because this sample's s happens to be below 10; with a known sigma you'd use z,
#  but with real data sigma is unknown, so t is the correct test.)

# One-sided test: only if the direction was specified in advance
t.test(normal_data, mu = 45, alternative = "greater")$p.value |> round(4)

# Wilcoxon signed-rank (one sample) and rank-sum (two groups)
wilcox.test(skewed_data, mu = 5, exact = FALSE)$p.value |> round(4)
group_a <- rexp(25, 1/8); group_b <- rexp(25, 1/14)
round(c(t_test = t.test(group_a, group_b)$p.value,
        wilcoxon = wilcox.test(group_a, group_b, exact = FALSE)$p.value), 4)
`, expected:""},
task:'Change the sample size in <code>skewed_data</code> from 40 to 10. Does the Shapiro–Wilk test still detect the skew? Draw <code>qqnorm(skewed_data); qqline(skewed_data)</code> in RStudio and look.',
terms:[['Skewness','How asymmetric a distribution is; positive means a long right tail.'],['Kurtosis','How heavy the tails are compared with a normal distribution.'],['Q-Q plot','A plot of sorted data against the values a normal distribution predicts at the same ranks.'],['Shapiro–Wilk test','A significance test of the hypothesis that data come from a normal population.'],['Parametric test','A test that assumes a particular distribution, such as the t-test.'],['Rank-based (nonparametric) test','A test based on the ranks of values, needing fewer distributional assumptions.'],['One-sided test','A test that counts extreme results in only one direction, specified in advance.']],
r2:{title:'Checking shape and using rank-based tests in the CRMHL data', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>You'll compute shape statistics for the main variables, draw Q-Q plots of post-program stigma by condition, see why the Shapiro–Wilk test is "significant" for a nearly symmetric scale score, and compare t-tests with Wilcoxon tests for the skewed counselor-visit counts and the paired literacy scores.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")
d <- survey |> filter(!is.na(stigma_post))

# 1. Shape of the main variables
skew <- function(x) { x <- x[!is.na(x)]; mean(((x - mean(x)) / sd(x))^3) }
exkurt <- function(x) { x <- x[!is.na(x)]; mean(((x - mean(x)) / sd(x))^4) - 3 }
vars <- c("stigma_pre", "stigma_post", "mhl_pre", "sleep_hrs", "counselor_visits")
round(rbind(skew = sapply(survey[vars], skew), excess_kurtosis = sapply(survey[vars], exkurt)), 2)

# 2. Q-Q plots of post-program stigma by condition
ggplot(d, aes(sample = stigma_post)) +
  stat_qq(alpha = 0.4, colour = "#2f6fe0") + stat_qq_line(colour = "#e8643c") +
  facet_wrap(~ condition) +
  labs(x = "Theoretical normal quantiles", y = "Post-program stigma",
       title = "Close to the line, with steps from a 1-5 scale") +
  theme_minimal(base_size = 14)

# 3. Shapiro-Wilk flags small departures in samples of about 280
tapply(d$stigma_post, d$condition, function(x) round(shapiro.test(x)$p.value, 4))

# 4. Skewed counts: t-test vs Wilcoxon rank-sum
round(c(t_test = t.test(counselor_visits ~ condition, data = survey)$p.value,
        wilcoxon = wilcox.test(counselor_visits ~ condition, data = survey, exact = FALSE)$p.value), 3)

# 5. Paired data: literacy before and after
signif(c(paired_t = t.test(d$mhl_post, d$mhl_pre, paired = TRUE)$p.value,
         signed_rank = wilcox.test(d$mhl_post, d$mhl_pre, paired = TRUE, exact = FALSE)$p.value), 3)
wilcox.test(stigma_post ~ condition, data = d, exact = FALSE, conf.int = TRUE)$estimate |> round(2)
`, expected2:"", plots:[],
task:'Draw a Q-Q plot of <code>counselor_visits</code> with <code>ggplot(survey, aes(sample = counselor_visits)) + stat_qq() + stat_qq_line()</code>. Describe the shape in words, and explain why a mean-based test is less trustworthy for this variable in small samples.'},
practice(R,S){
 const t=R.int(0,4);
 if(t===0){const z=[R.int(-25,-5)/10,R.int(-10,10)/10,R.int(-10,10)/10,R.int(5,35)/10].map(v=>+v.toFixed(1)),sk=S.mean(z.map(v=>v**3));return{q:`<p>Four values have z-scores ${z.join(', ')}. Using skew = mean of z³, what is the skewness? Give two decimals.</p>`,a:+sk.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${sk.toFixed(2)}.</b> Cubes: ${z.map(v=>(v**3).toFixed(3)).join(', ')}; their mean is ${sk.toFixed(2)}. ${sk>0?'Positive: the right tail dominates.':'Negative: the left tail dominates.'}`}}
 if(t===1){const sc=R.int(0,3),txt=['The points curve upward at the right end and lie above the line there.','The points follow the line closely, with small random wiggles.','Both ends of the points bend away from the line in an S shape, more extreme than the line at both ends.','The points form flat horizontal steps.'],ans=['Right-skewed','Approximately normal','Heavy-tailed','Discrete values (such as a rating scale)'];const opts=['Right-skewed','Approximately normal','Heavy-tailed','Discrete values (such as a rating scale)'];return{q:`<p>What does this Q-Q plot pattern suggest?</p><p>${txt[sc]}</p>`,choices:opts,a:sc,sol:`<b>${ans[sc]}.</b> ${['Large values are larger than a normal would produce.','Departures are small and random.','Extreme values at both ends are more extreme than normal: heavy tails.','Many tied values make steps; this is typical of Likert items and short scales.'][sc]}`}}
 if(t===2){const m=R.int(48,58),mu=50,sg=R.pick([8,10,12,15]),n=R.pick([16,25,36,64,100]),z=(m-mu)/(sg/Math.sqrt(n));return{q:`<p>Suppose (unusually) the population SD is <b>known</b> to be σ = ${sg}. A sample of n = ${n} has mean ${m}. What is the one-sample z statistic for H₀: μ = ${mu}? Give two decimals.</p>`,a:+z.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${z.toFixed(2)}.</b> \\(z = (${m} - ${mu})/(${sg}/\\sqrt{${n}}) = ${m-mu}/${(sg/Math.sqrt(n)).toFixed(3)} = ${z.toFixed(2)}\\). With real data σ isn't known, so you'd use s and a t-test instead.`}}
 if(t===3){const a=R.ints(3,1,30),b=R.ints(3,1,30);const all=[...a.map(v=>({v,g:'A'})),...b.map(v=>({v,g:'B'}))].sort((x,y)=>x.v-y.v);const ranks={};let i=0;while(i<all.length){let j=i;while(j+1<all.length&&all[j+1].v===all[i].v)j++;const r=(i+j)/2+1;for(let k=i;k<=j;k++)all[k].r=r;i=j+1}const ra=S.sum(all.filter(x=>x.g==='A').map(x=>x.r));return{q:`<p>Group A: ${a.join(', ')}. Group B: ${b.join(', ')}. Rank all six values together (ties get the average rank). What is the <b>sum of ranks in group A</b>?</p>`,a:ra,hint:'a number',tol:0.01,sol:`<b>${ra}.</b> Sorted with ranks: ${all.map(x=>`${x.v}${x.g} (${x.r})`).join(', ')}. Group A's ranks sum to ${ra}. R's W statistic subtracts the smallest possible sum, n(n + 1)/2 = 6: W = ${ra-6}.`}}
 const sc=R.int(0,2),txt=['Two independent groups of 12 students each, with heavily skewed scores.','The same 15 students measured before and after, with skewed differences.','One sample of 200 students with a nearly symmetric outcome compared with a fixed value.'];const ans=[0,1,2];return{q:`<p>Which test fits best?</p><p>${txt[sc]}</p>`,choices:['Wilcoxon rank-sum (Mann–Whitney)','Wilcoxon signed-rank','One-sample t-test'],a:ans[sc],sol:`<b>${['Wilcoxon rank-sum','Wilcoxon signed-rank','One-sample t-test'][sc]}.</b> ${['Small independent groups with strong skew suit a rank-based comparison.','Paired skewed differences suit the signed-rank test.','With n = 200 and a symmetric outcome, the t-test is accurate and estimates the mean directly.'][sc]}`};
},
chapterTitle:'Checking assumptions: normality and rank-based alternatives',
chapter:`<p>The t-test, ANOVA and regression were derived assuming normally distributed errors. Real data are never exactly normal: scores are bounded, counts are skewed, rating scales take a few whole values. The practical questions are how far from normal your data are, whether that matters for your analysis, and what to do if it does. This chapter covers the tools for describing shape, the strengths and weaknesses of normality tests, the one-sample z-test and why you'll rarely use it, one-sided tests, and the Wilcoxon family of rank-based tests.</p>

<h3>Which assumption, exactly?</h3>
<p>A common misunderstanding is that a t-test requires the <i>data</i> to be normal. What it requires is that the <b>sampling distribution of the mean</b> (or of the difference in means) be approximately normal. For small samples, that depends heavily on the data's shape. For larger samples, the central limit theorem (Chapter 4.3) makes it approximately true for most shapes, though strong skew and outliers can still slow it down. In regression and ANOVA, the assumption is about the <b>residuals</b>, not the raw outcome: a bimodal outcome can be perfectly fine if the two modes are explained by a predictor. So check residuals, within groups, and pay most attention when samples are small.</p>

<h3>Describing shape: skewness and kurtosis</h3>
<p><b>Skewness</b> measures asymmetry. It's the average cubed z-score: cubing keeps the sign, so a long right tail of large positive z-scores makes it positive. Counselor visits in the case study have a skewness of about 3.1, a strong right skew; post-program stigma has about 0.04, essentially symmetric. <b>Kurtosis</b> describes the tails. Excess kurtosis (the average fourth power of z-scores, minus 3, so that the normal scores 0) is positive for heavy tails with more extreme values than a normal, and negative for light tails. Counselor visits have excess kurtosis above 13, dominated by a few students with many visits. These statistics are useful summaries, but plots tell you more.</p>

<h3>Q-Q plots</h3>
<p>A <b>normal quantile-quantile (Q-Q) plot</b> is the standard visual check. Sort the n values; for the value at rank i, find the value a standard normal distribution would place at the same position, \\(\\Phi^{-1}((i - 0.5)/n)\\); plot one against the other. If the data are normal, the points lie close to a straight line. The patterns are worth learning:</p>
<ul class="steps">
<li><b>Right skew:</b> the points bow, curving upward at the right end, because the largest values are larger than a normal would produce.</li>
<li><b>Left skew:</b> the mirror image, bending downward at the left end.</li>
<li><b>Heavy tails:</b> an S shape, with both ends more extreme than the line.</li>
<li><b>Light tails:</b> a reversed S, with both ends less extreme than the line.</li>
<li><b>Discrete values:</b> horizontal steps, typical of rating scales and short scale scores.</li>
<li><b>Outliers:</b> a few points far from the line at either end.</li>
</ul>
<p>With small samples, even perfectly normal data wander around the line, so judge Q-Q plots with some tolerance, and compare with plots of simulated normal data of the same size, as the simulation in this chapter lets you do.</p>

<h3>Normality tests and their problem</h3>
<p>The <b>Shapiro–Wilk test</b> tests the null hypothesis that the data come from a normal population. It's one of the most powerful normality tests, and it has a basic flaw as a decision tool. In small samples, where non-normality matters most, it has little power and often misses substantial departures. In large samples, where the central limit theorem makes non-normality matter least, it detects trivial departures.</p>
<div class="example"><b>Worked example</b>Post-program stigma in the case study is nearly symmetric (skewness 0.04, excess kurtosis −0.36) and its Q-Q plot follows the line closely. Yet Shapiro–Wilk tests within each condition give p &lt; .01. The reason is that stigma is the mean of four 1-to-5 items, so it takes only 17 distinct values, producing steps the test detects with 280 students per group. With samples this size, a t-test on this outcome is entirely trustworthy. The significant normality test is telling you about the scale's granularity, not about a problem with the analysis.</div>
<p>For these reasons many methodologists advise against choosing an analysis based on a normality test, and especially against the two-step procedure "test normality, then choose t or Wilcoxon", which distorts error rates. Look at plots, consider the sample size and the variable's nature, and choose a method in advance.</p>

<h3>The one-sample z-test</h3>
<p>The simplest test of a mean, and the first in many textbooks, is the <b>one-sample z-test</b>: \\(z = (\\bar{x} - \\mu_0)/(\\sigma/\\sqrt{n})\\), compared with the standard normal. It is correct only when the population standard deviation σ is <b>known</b>, for example a standardized test whose population SD is fixed by design. In research you almost never know σ; you estimate it with s from your sample, and then the statistic follows a t distribution at every sample size. That's why this course uses t-tests throughout. Learn the z-test because it shows the logic in its simplest form, and because large-sample tests for proportions and the Wald tests of logistic regression have the same z form.</p>

<h3>One-sided tests</h3>
<p>A <b>one-sided</b> (directional) test counts only extreme results in the predicted direction, which halves the p-value when the effect goes that way. It's legitimate only when the direction was specified before seeing the data and a result in the opposite direction would be treated the same as no effect. In program evaluation that's rarely true: if a program increased stigma, you would want to know. Most journals therefore expect two-sided tests, and a one-sided test chosen after seeing the data is a form of p-hacking (Chapter 6.5).</p>

<h3>Rank-based tests</h3>
<p>When data are small, strongly skewed or ordinal, <b>rank-based tests</b> are a useful alternative. They replace each value with its rank, so an extreme value counts only as "the largest", not as "very large".</p>
<ul class="steps">
<li>The <b>Wilcoxon rank-sum test</b> (equivalent to the Mann–Whitney U test) compares two independent groups. Rank all observations together, and sum the ranks in one group. If one group tends to have larger values, its rank sum will be unusually large.</li>
<li>The <b>Wilcoxon signed-rank test</b> handles paired data or one sample compared with a fixed value. Compute each difference, rank their absolute values, and sum the ranks of the positive differences.</li>
<li>The <b>Kruskal–Wallis test</b> extends the rank-sum test to several groups, and the <b>Friedman test</b> extends the signed-rank logic to several repeated measures (Chapter 11.5).</li>
</ul>
<p>Rank-based tests are often called <b>nonparametric</b> because they don't assume a particular distribution. They still assume independent observations, and they test a slightly different hypothesis: whether values in one group tend to be larger than in the other, not whether the means differ. With roughly normal data they lose surprisingly little power (about 5%), and with heavy-tailed data they can be much more powerful than t-tests. Their weakness is interpretation: the matching estimate is a shift in location (the Hodges–Lehmann estimate) rather than a difference in means, and many ties, as in counselor visits, complicate them. In the case study, the t-test and the Wilcoxon test agree that counselor visits don't differ by condition (p = .39 and p = .60).</p>
<div class="note"><b>Other options for non-normal data</b>Rank-based tests are one choice among several. Permutation tests and bootstrap intervals (Chapter 11.6) keep the original scale; transformations (Chapter 4.4) can make skewed data more symmetric; and models built for the data's actual distribution, such as Poisson or negative binomial regression for counts (Chapter 8.1), are often the best option.</div>

<div class="research"><b>In research</b>In a methods section, say how you checked assumptions and what you did about them: "Residuals were inspected with Q-Q plots; stigma scores were approximately normal. Counselor visits were strongly right-skewed (skewness = 3.1), so they were analyzed with negative binomial regression, with a Wilcoxon rank-sum test as a sensitivity check." Reviewers increasingly object to normality tests used as gatekeepers, so lead with plots and sample-size reasoning.</div>

<div class="summary"><b>Summary</b><ul>
<li>Tests need an approximately normal sampling distribution or residuals, not normal raw data.</li>
<li>Skewness is the mean cubed z-score; excess kurtosis is the mean fourth-power z-score minus 3.</li>
<li>Q-Q plots show shape: curves for skew, S shapes for tails, steps for discrete values.</li>
<li>Shapiro–Wilk misses problems in small samples and flags trivial ones in large samples; don't use it alone to choose a test.</li>
<li>The z-test needs a known σ; with σ estimated from the sample, use t.</li>
<li>Use one-sided tests only with a direction specified in advance.</li>
<li>Wilcoxon rank-sum (two groups) and signed-rank (paired) tests are robust to skew and outliers and test a location shift.</li></ul></div>`,
//@@story
story:{title:'Episode 34: When the bell doesn\'t fit', panels:[
 {bg:'class', board:'counselor visits: piled at 0', chars:[{who:'mateo', x:85, mood:'worried', say:'Counselor visits are NOT normal. Is the t-test ruined?'},{who:'linh', x:240, mood:'think', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'With 300 per group, the CLT protects the t-test. But there\'s another tool.'},{who:'mateo', x:240, mood:'surprised', flip:true}]},
 {bg:'class', board:'values → ranks', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'Rank-based tests use the ORDER, not the size. Outliers can\'t bully them.'},{who:'amara', x:240, mood:'happy', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Look at a Q-Q plot before trusting a normality test: big samples flag tiny bumps.'}]}
]},
pictures:[
 {at:'Rank-based tests</h3>', tip:'Wilcoxon (Mann–Whitney) asks: if you pick one student from each group, which one tends to be higher?'}
],
challenges:[
 {title:'A normality test', who:'linh', mood:'think', ask:'What does Shapiro–Wilk say about sleep and about visits?',
  task:'<p>Run <code>shapiro.test()</code> on each and compare the p-values.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
p_sleep  <- shapiro.test(survey$sleep_hrs)$p.value
p_visits <- shapiro.test(survey$___)$p.value
c(sleep = p_sleep, visits = p_visits)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
p_sleep  <- shapiro.test(survey$sleep_hrs)$p.value
p_visits <- shapiro.test(survey$counselor_visits)$p.value
c(sleep = p_sleep, visits = p_visits)
`, check:String.raw`
if (!exists("p_visits") || p_visits > 1e-10) "Test counselor_visits." else TRUE
`, hint:'The visits column is <code>counselor_visits</code>.', win:'Visits fail spectacularly. Sleep\'s p tells you less than its Q-Q plot does.'},
 {title:'Wilcoxon rank-sum test', who:'mateo', mood:'think', ask:'Did the program change counselor visits?',
  task:'<p><code>wilcox.test(outcome ~ group)</code> compares ranks instead of means.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
res <- ___(counselor_visits ~ condition, data = survey)
res$p.value
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
res <- wilcox.test(counselor_visits ~ condition, data = survey)
res$p.value
`, check:String.raw`
if (!exists("res") || !grepl("Wilcoxon", res$method)) "Use wilcox.test()." else TRUE
`, hint:'The function is <code>wilcox.test</code>.', win:'p ≈ 0.60: no evidence the program changed how often students visited.'},
 {title:'See ranks in action', who:'amara', mood:'surprised', ask:'Why don\'t outliers matter to ranks?',
  task:'<p>Change the last value to something enormous and watch the ranks.</p>',
  starter:String.raw`
x <- c(0, 0, 1, 2, 3, 20)
rank(x)
x[6] <- ___
rank(x)
`, solution:String.raw`
x <- c(0, 0, 1, 2, 3, 20)
rank(x)
x[6] <- 2000
rank(x)
`, check:String.raw`
if (!exists("x") || x[6] <= 20) "Make the last value much bigger than 20." else TRUE
`, hint:'Try 2000.', win:'The ranks don\'t change at all: the biggest value is still just rank 6.', data:false}
],
//@@end
//@@comic
comic:[{"cap": "Mateo ran a normality test and panicked.", "bg": "office", "w": 2, "chars": [{"who": "mateo", "mood": "worried", "say": "Shapiro–Wilk says stigma is NOT normal, p < .01. Is my t-test ruined?", "x": 85}, {"who": "rivera", "mood": "smile", "say": "Let's look at what the assumption really is.", "x": 240, "flip": true}]}, {"cap": "Which assumption, exactly?", "w": 2, "board": "<p>A t-test needs the <b>sampling distribution of the mean</b> to be roughly normal, not the raw data. Regression and ANOVA need normal <b>residuals</b>. The CLT helps large samples; worry most when samples are small.</p>", "bg": "#ffffff"}, {"cap": "Describing shape.", "w": 2, "board": "<div class=\"math-box\">$$\\text{skew} = \\frac{1}{n}\\sum z_i^3, \\qquad \\text{excess kurtosis} = \\frac{1}{n}\\sum z_i^4 - 3$$</div>\n|skew| > ~1 or |excess kurtosis| > ~2 matter in small samples. Visits: skew 3.1, kurtosis above 13. Post-stigma: 0.04 and −0.36.", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Q-Q plots.", "w": 2, "board": "<p>Sort the data; plot each value against the normal's value at the same rank, Φ⁻¹((i − 0.5)/n). Normal: a straight line.\n<ul><li>Right skew: bows up at the right</li><li>Heavy tails: an S shape</li><li>Light tails: a reversed S</li><li>Discrete values: steps</li></ul></p>", "bg": "#ffffff"}, {"cap": "Why Shapiro–Wilk flagged stigma.", "bg": "class", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Stigma is the mean of four 1–5 items: only 17 possible values. With 280 per group, the test detects the steps!", "x": 85}, {"who": "amara", "mood": "smile", "say": "Nearly symmetric, straight Q-Q plot. The t-test is completely fine.", "x": 240, "flip": true}]}, {"bg": "office", "w": 2, "sfx": "TRAP", "chars": [{"who": "rivera", "mood": "worried", "say": "Shapiro–Wilk misses real problems in small samples and flags trivia in big ones. And \"test normality, then choose t or Wilcoxon\" distorts error rates. Look, think, choose in advance.", "x": 160}]}, {"cap": "The one-sample z-test.", "w": 2, "board": "<div class=\"math-box\">$$z = \\frac{\\bar{x} - \\mu_0}{\\sigma/\\sqrt{n}}$$</div>\nCorrect only when σ is KNOWN (rare). Estimate it with s and you need t, at every n.", "bg": "#ffffff"}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "When the data are really skewed and small?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "smile", "say": "Ranks! Extreme values can't dominate.", "x": 160}]}, {"cap": "Rank-based tests.", "w": 2, "board": "<ul><li><b>Wilcoxon rank-sum (Mann–Whitney)</b>: two independent groups. Rank all values together; W = one group's rank sum minus its minimum. Do values in one group tend to be larger?</li><li><b>Wilcoxon signed-rank</b>: paired or one sample. Rank |differences|, sum the positive ones' ranks.</li></ul>", "bg": "#ffffff"}, {"cap": "Effect sizes for ranks.", "bg": "class", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "A location shift (the Hodges–Lehmann estimate), or the probability a random value from one group beats one from the other.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Plots over tests. Residuals over raw data. Plan your method before you look!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'A Q-Q plot shows points bending upward at the right end. The data are most likely:',o:['Left-skewed','Right-skewed','Normal'],a:1,w:'The largest values are larger than a normal would produce: a long right tail.'},
 {q:'With n = 3,000, the Shapiro–Wilk test gives p = .002 but the Q-Q plot looks nearly straight. You should:',o:['Switch to a nonparametric test','Treat the data as close enough to normal for a t-test','Remove values until p > .05'],a:1,w:'Large samples make trivial departures significant, and the CLT protects mean-based tests.'},
 {q:'When is a one-sample z-test (rather than t) appropriate?',o:['When n is over 30','When the population SD is known','When the data are skewed'],a:1,w:'The z-test needs a known σ. With σ estimated, use t at any sample size.'},
 {q:'The Wilcoxon signed-rank test is used for:',o:['Two independent groups','Paired data or one sample','Three or more groups'],a:1,w:'The signed-rank test works on differences: paired data, or one sample versus a fixed value.'}],
derive:`<p><b>The Wilcoxon rank-sum statistic under H₀.</b> Combine two groups of sizes \\(n_1\\) and \\(n_2\\), \\(N = n_1 + n_2\\), and rank all values 1 to N (no ties). Under H₀ the ranks in group 1 are a random selection of \\(n_1\\) numbers from 1 to N. Each rank has mean \\((N+1)/2\\), so the rank sum \\(R_1\\) has</p>
<div class="math-box" data-say="The expected rank sum is n 1 times N plus 1 over 2.">$$E[R_1] = \\frac{n_1(N+1)}{2}$$</div>
<p>Sampling without replacement from the ranks 1 to N, whose variance is \\((N^2-1)/12\\), gives</p>
<div class="math-box" data-say="The variance of the rank sum is n 1 times n 2 times N plus 1, over 12.">$$\\text{Var}(R_1) = \\frac{n_1 n_2 (N+1)}{12}$$</div>
<p>For moderate samples \\((R_1 - E[R_1])/\\sqrt{\\text{Var}(R_1)}\\) is approximately standard normal, which is how R computes p-values when <code>exact = FALSE</code>. Because only ranks enter, the null distribution is the same whatever the shape of the data: that's what "distribution-free" means.</p>
<p><b>Why the Q-Q plot is a straight line for normal data.</b> If \\(X \\sim N(\\mu, \\sigma^2)\\), its p-th quantile is \\(\\mu + \\sigma\\,\\Phi^{-1}(p)\\). The sorted sample values estimate the quantiles at \\(p = (i - 0.5)/n\\), so plotting them against \\(\\Phi^{-1}(p)\\) gives points near a line with intercept μ and slope σ. Any other shape produces a curve.</p>`,
defend:[
{q:`How did you check the normality assumption, and why didn't you rely on the Shapiro–Wilk test?`,a:`I examined Q-Q plots of residuals within groups and considered the sample size. Shapiro–Wilk has low power in small samples and flags trivial departures in large ones, so its p-value doesn't tell me whether non-normality matters for my analysis. With about 280 students per group and a nearly symmetric outcome, the t-test is trustworthy.`},
{q:`Why did you use a Wilcoxon test for counselor visits?`,a:`The counts were strongly right-skewed with a few extreme values. A rank-based test isn't dominated by extreme values and doesn't rely on a normal sampling distribution. As the primary model I'd use negative binomial regression, which is built for overdispersed counts, with the Wilcoxon test as a sensitivity check.`},
{q:`Why didn't you use a z-test with your large sample?`,a:`The z-test requires the population SD to be known. I estimated it from my sample, so the statistic follows a t distribution at any sample size. With large samples t and z give nearly the same answer, but t is the correct one.`},
{q:`Would a one-sided test have been justified for your program evaluation?`,a:`No. Although I expected the program to reduce stigma, an increase would be important and would not be treated like no effect. One-sided tests are only appropriate when the direction is specified in advance and the opposite direction is genuinely irrelevant.`}],
read:'Navarro, Foxcroft &amp; Faulkenberry, <i>Learning Statistics with JASP</i>, Chapter 11.6 (skew and kurtosis) and Chapter 10, Sections 10.1, 10.6, 10.8–10.9. Wilcox, R. R. (2017). <i>Modern Statistics for the Social and Behavioral Sciences</i> (2nd ed.). CRC Press.',
next:['11.3 ANOVA','11-3-anova.html']
});
