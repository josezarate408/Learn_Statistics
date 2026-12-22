Lesson({
id:'4.4', level:4, topic:'The normal distribution', title:'Z-scores and the log-normal distribution',
question:'How do I compare scores on different scales?',
intro:`<p>Ana scored 82 on Test A, where the class averaged 70 with a standard deviation of 6. Ben scored 90 on Test B, where the class averaged 80 with a standard deviation of 10. Ben's number is higher, but the tests are different.</p>`,
predict:{q:'who did better relative to their own class?', options:['Ana','Ben','They did equally well'], answer:0,
 go:'Tap "Show as z-scores" to put both tests on the same scale. Then move the sliders to change Ben\'s situation.',
 reveal:'Ana is 2 standard deviations above her class mean (z = 2). Ben is 1 standard deviation above his (z = 1). Relative to their classmates, Ana did better.'},
lab(el,A){
 const st=A.state; st.b=st.b||90; st.sd=st.sd||10; st.z=!!st.z;
 const svg=A.svg(el,230,'Two test distributions');
 const set=A.stats(el,[{id:'za',label:'Ana\'s z-score',color:'var(--a)'},{id:'zb',label:'Ben\'s z-score',color:'var(--b)'}]);
 const draw=w=>{const za=(82-70)/6,zb=(st.b-80)/st.sd;set('za',za.toFixed(2));set('zb',zb.toFixed(2));
  let h='';const curve=(m,s,c,y0,x)=>{let p='';for(let i=0;i<=120;i++){const v=m-4*s+i*8*s/120,d=A.S.dnorm(v,m,s)*s;p+=`${i?'L':'M'}${x(v)},${y0-d*170}`}return`<path d="${p}" fill="none" stroke="${c}" stroke-width="2.5"/>`};
  if(!st.z){const x=A.D.scale(30,130,24,w-16);h+=A.D.axis(x,30,130,10,190,w,'raw score');h+=curve(70,6,'var(--a)',190,x)+curve(80,st.sd,'var(--b)',190,x);
   h+=A.D.vline(x(82),40,190,'var(--a)','Ana 82',false,34)+A.D.vline(x(st.b),70,190,'var(--b)','Ben '+st.b,false,64);}
  else{const x=A.D.scale(-4,4,24,w-16);h+=A.D.axis(x,-4,4,1,190,w,'z-score (SDs from the mean)');h+=curve(0,1,'var(--mute)',190,x);
   h+=A.D.vline(x(Math.max(-4,Math.min(4,za))),40,190,'var(--a)','Ana',false,34)+A.D.vline(x(Math.max(-4,Math.min(4,zb))),70,190,'var(--b)','Ben',false,64);}
  svg.innerHTML=h;};
 const re=A.resize(svg,draw);
 const b=A.div(el,'btns');const bt=A.button(b,st.z?'Show raw scores':'Show as z-scores',()=>{st.z=!st.z;A.save();bt.textContent=st.z?'Show raw scores':'Show as z-scores';re();if(st.z)A.done()},'primary');
 A.slider(el,{id:'b',label:'Ben\'s score',min:60,max:110,value:st.b,on:v=>{st.b=v;A.save();re()}});
 A.slider(el,{id:'sd',label:'Test B\'s SD',min:2,max:20,value:st.sd,on:v=>{st.sd=v;A.save();re()}});
},
mathTitle:'The z-score: distance in standard deviations',
math:`<p>A z-score re-expresses a value as how many standard deviations it sits from the mean:</p>
<div class="math-box" data-say="A z-score is a value's distance from the mean, measured in standard deviations.">$$z = \\frac{x - \\bar{x}}{s}$$</div>
<p>Ana: \\(z = (82 - 70)/6 = 2\\). Ben: \\(z = (90 - 80)/10 = 1\\).</p>
<p>After z-scoring, any variable has mean 0 and standard deviation 1. The shape of the distribution does not change; only the units do. That's why z-scores let you compare apples and oranges, as long as both are measured relative to a sensible group.</p>
<p>In a normal distribution, about 68% of values fall within \\(z = \\pm 1\\), about 95% within \\(\\pm 1.96\\), and about 99.7% within \\(\\pm 3\\). Because your z-scores use the sample's \\(\\bar{x}\\) and s, not the unknown population values, these percentages are approximate, and they only apply if the data are roughly normal.</p>
<h3>Other transformations</h3>
<p>A <b>log transform</b>, \\(\\log(x)\\), pulls in a long right tail (income, reaction times) and turns multiplicative differences into additive ones. A <b>rank transform</b> replaces values with their order, which underlies many nonparametric tests.</p>`,
r:{code:String.raw`
# z-scores by hand
(82 - 70) / 6    # Ana
(90 - 80) / 10   # Ben

# z-scores for a whole variable with scale()
scores <- c(55, 62, 70, 71, 78, 84, 90)
z <- as.vector(scale(scores))
round(z, 2)
round(c(mean(z), sd(z)), 2)   # always 0 and 1

# Proportion of a normal distribution within 1.96 SDs
pnorm(1.96) - pnorm(-1.96)

# A log-normal variable: skewed, but its log is bell-shaped
set.seed(12)
width <- 10^rnorm(2000, mean = 2, sd = 0.5)     # e.g. tornado path widths in yards
round(c(mean = mean(width), median = median(width)), 1)
round(c(mean_log = mean(log10(width)), median_log = median(log10(width))), 2)
10^mean(log10(width))                           # geometric mean: close to the median
`, expected:""},
task:'Ben\'s class standard deviation was 4 instead of 10. Compute his new z-score. Who did better now?',
symbols:[
[/(?<![A-Za-z\\])a(?![A-Za-z])/,'a','a: a constant added to every value (a shift)'],
[/(?<![A-Za-z\\])b(?![A-Za-z])/,'b','b: a constant every value is multiplied by (a stretch)'],
[/\\bar\{z\}/,'\\bar{z}','z-bar: the mean of the z-scores'],
],
terms:[['Transformation','Applying the same function to every value, such as a log or a z-score.'],['z-score','A value expressed as standard deviations from the mean.'],['Standardization','Converting a variable to z-scores (mean 0, SD 1).'],['Linear transformation','Adding or multiplying by constants; it changes units but not shape.'],['Log transformation','Taking logarithms, which pulls in a long right tail.']],
r2:{title:'Standardizing, centering and log-transforming the survey', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>You'll put stigma and literacy on a common z-score scale, see why a log transform suits the skewed counselor-visit counts, and create the grand-mean-centered and school-mean-centered versions of family support used in multilevel models (Chapter 12.1).</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")

# 1. z-scores: different scales, one common unit
survey <- survey |>
  mutate(z_stigma = as.vector(scale(stigma_pre)),
         z_mhl    = as.vector(scale(mhl_pre)))
survey |>
  summarise(across(c(stigma_pre, mhl_pre, z_stigma, z_mhl),
                   list(M = mean, SD = sd))) |>
  round(2)

# A student with stigma 4.0 and literacy 15: who is more unusual?
c(stigma = (4.0 - mean(survey$stigma_pre)) / sd(survey$stigma_pre),
  mhl    = (15  - mean(survey$mhl_pre))    / sd(survey$mhl_pre)) |> round(2)

# 2. A linear transformation changes units, not shape or correlations
survey <- survey |> mutate(stigma_100 = (stigma_pre - 1) / 4 * 100)  # 0-100 scale
round(c(r_original = cor(survey$stigma_pre, survey$mhl_pre),
        r_rescaled = cor(survey$stigma_100, survey$mhl_pre)), 3)

# 3. log(x + 1) for skewed counts
skew <- function(x) mean((x - mean(x))^3) / sd(x)^3
survey <- survey |> mutate(log_visits = log(counselor_visits + 1))
round(c(skew_raw = skew(survey$counselor_visits),
        skew_log = skew(survey$log_visits)), 2)

ggplot(survey, aes(x = log_visits)) +
  geom_histogram(bins = 15, fill = "#2f6fe0", colour = "white") +
  labs(x = "log(counselor visits + 1)", y = "Students",
       title = "Counselor visits after a log transformation") +
  theme_minimal()

# 4. Centering family support two ways
survey <- survey |>
  mutate(fs_grand = family_support - mean(family_support)) |>
  group_by(school_id) |>
  mutate(fs_school_mean = mean(family_support),
         fs_within      = family_support - fs_school_mean) |>
  ungroup()
survey |>
  select(school_id, family_support, fs_grand, fs_school_mean, fs_within) |>
  head(4) |>
  mutate(across(where(is.numeric), ~ round(.x, 2)))
`, expected2:"", plots:[],
task:'Compute z-scores for <code>sleep_hrs</code>. How many students are more than 2 SD from the mean? Try <code>sum(abs(scale(survey$sleep_hrs)) &gt; 2)</code>.'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const m=R.int(40,80),s=R.int(4,15),x=m+R.int(-25,25);return{q:`<p>A test has mean ${m} and SD ${s}. What is the <b>z-score</b> of a student who scored ${x}? Give two decimals.</p>`,a:+((x-m)/s).toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${((x-m)/s).toFixed(2)}.</b> \\(z = (x - \\bar{x})/s = (${x} - ${m})/${s} = ${x-m}/${s} = ${((x-m)/s).toFixed(2)}\\). The student is ${Math.abs((x-m)/s).toFixed(2)} SD ${x>=m?'above':'below'} the mean.`}}
 if(t===1){const m=R.int(50,110),s=R.int(5,16),z=R.pick([-2,-1.5,-1,-0.5,0.5,1,1.5,2,2.5]);return{q:`<p>Scores have mean ${m} and SD ${s}. What raw score corresponds to \\(z = ${z}\\)? Give one decimal.</p>`,a:+(m+z*s).toFixed(1),hint:'one decimal',tol:0.051,sol:`<b>${(m+z*s).toFixed(1)}.</b> Rearrange \\(z = (x-\\bar{x})/s\\) to \\(x = \\bar{x} + zs = ${m} + (${z})(${s}) = ${(m+z*s).toFixed(1)}\\).`}}
 if(t===2){const m=R.int(2,8),s=R.int(1,4),a=R.int(-10,20),b=R.pick([2,3,4,5,10]),w=R.int(0,1);return{q:`<p>A variable has mean ${m} and SD ${s}. Every value is transformed to \\(y = ${a} + ${b}x\\). What is the <b>${w?'SD':'mean'}</b> of y?</p>`,a:w?b*s:a+b*m,hint:'a number',sol:`<b>${w?b*s:a+b*m}.</b> ${w?`Adding a constant doesn't change spread; multiplying by ${b} multiplies the SD by ${b}: ${b} × ${s} = ${b*s}.`:`The mean shifts and stretches with the data: ${a} + ${b} × ${m} = ${a+b*m}.`}`}}
 const x=R.pick([0,1,3,7,9,19,24,49,99]);return{q:`<p>A count of ${x} is transformed with \\(\\log(x + 1)\\) using the natural log. What is the result? Give two decimals.</p>`,a:+Math.log(x+1).toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${Math.log(x+1).toFixed(2)}.</b> \\(\\ln(${x} + 1) = \\ln(${x+1}) = ${Math.log(x+1).toFixed(3)}\\). Adding 1 first lets zeros stay at 0, since \\(\\ln(1) = 0\\). In R: <code>log(${x} + 1)</code>.`};
},
chapterTitle:'Transformations: changing the scale without changing the data',
chapter:`<p>A middle-school student scores 4.0 on a 1-to-5 stigma scale and 15 on a 0-to-20 literacy test. Which score is more unusual? The numbers can't be compared directly because they're on different scales. A <b>transformation</b> applies the same mathematical function to every value of a variable, so that the values become easier to compare, interpret or model. This chapter covers the transformations you'll use most: linear rescaling, z-scores, centering and logarithms.</p>

<h3>Linear transformations</h3>
<p>A <b>linear transformation</b> multiplies every value by a constant b and adds a constant a: \\(y = a + bx\\). Converting Celsius to Fahrenheit (\\(F = 32 + 1.8C\\)) is one. So is converting a 1-to-5 scale to 0-to-100 by subtracting 1, dividing by 4 and multiplying by 100. Linear transformations follow simple rules:</p>
<ul class="steps">
<li>The mean is transformed the same way: \\(\\bar{y} = a + b\\bar{x}\\).</li>
<li>The SD is multiplied by \\(|b|\\) and is unaffected by a: \\(s_y = |b|s_x\\). Adding a constant moves every value equally, so the distances between them don't change.</li>
<li>The shape of the distribution, its skew and the correlations with other variables stay exactly the same (a negative b flips the sign of correlations).</li>
</ul>
<p>That last point matters: a linear transformation never changes your statistical conclusions. A t-test on Fahrenheit temperatures gives exactly the same p-value as one on Celsius temperatures. Linear transformations are about interpretation, not about fixing data.</p>

<h3>z-scores: the universal unit</h3>
<p>The most useful linear transformation is the <b>z-score</b>, which expresses each value as its distance from the mean in standard deviations:</p>
<p>\\(z_i = \\dfrac{x_i - \\bar{x}}{s}\\)</p>
<p>Subtracting the mean makes the new mean 0; dividing by the SD makes the new SD 1. A z of 1.5 means "one and a half SDs above average"; a z of −2 means "two SDs below". Because every z-score variable has mean 0 and SD 1, z-scores put variables measured in completely different units onto a single common scale. Converting a whole variable is called <b>standardization</b>; in R, <code>scale(x)</code> does it.</p>
<div class="example"><b>Worked example</b>In the case-study data, pre-program stigma has mean 2.88 and SD 0.73, and literacy has mean 9.82 and SD 2.91. The student's stigma z-score is (4.0 − 2.88)/0.73 ≈ 1.53, and their literacy z-score is (15 − 9.82)/2.91 ≈ 1.78. Both scores are above average, and the literacy score is slightly more unusual relative to classmates.</div>
<p>If the distribution is roughly normal, z-scores also connect to probabilities: about 68% of values lie between z = −1 and 1, about 95% between −1.96 and 1.96, and about 99.7% between −3 and 3. Those percentages hold only for normal-shaped data. A z-score of 2 on a heavily skewed variable is not "rare" in the same way.</p>
<div class="warn"><b>Common mistake</b>Believing that standardizing makes data normal. A z-score is a linear transformation, so it keeps the original shape. A right-skewed variable is still right-skewed after standardization, just with mean 0 and SD 1.</div>

<h3>Standardized coefficients and effect sizes</h3>
<p>z-scores reappear throughout statistics under other names. <b>Cohen's d</b> (Chapter 6.4) is a mean difference divided by an SD, so it says how many SDs apart two groups are. A <b>standardized regression coefficient</b> (Chapter 7.2) is the slope you get when both variables are z-scored. The correlation coefficient (Chapter 7.1) is the average product of two variables' z-scores. Once you understand z-scores, all of these become the same idea: measuring in SD units so results can be compared across studies and scales.</p>

<h3>Centering</h3>
<p><b>Centering</b> subtracts a constant, usually the mean, without dividing by the SD: \\(x_i - \\bar{x}\\). The values keep their original units, but 0 now means "average". This matters in regression, where the intercept is the predicted outcome when the predictors are 0. If a predictor is family support on a 1-to-5 scale, 0 is impossible, so the intercept is meaningless; after centering, the intercept is the predicted outcome for a student with average support.</p>
<p>When students are nested in schools, there are two kinds of centering:</p>
<ul class="steps">
<li><b>Grand-mean centering</b> subtracts the overall mean, so a value describes a student relative to all students.</li>
<li><b>Group-mean (cluster-mean) centering</b> subtracts the student's own school mean, so a value describes a student relative to their schoolmates. The school means themselves can then be added as a separate, school-level predictor.</li>
</ul>
<p>The two answer different questions. Group-mean centering separates the <i>within-school</i> effect (do students with more support than their classmates have less stigma?) from the <i>between-school</i> effect (do schools with more supportive families have less stigma?). Chapter 12.1 builds on this distinction.</p>

<h3>Nonlinear transformations: logs and square roots</h3>
<p>Some variables are strongly right-skewed: income, reaction times, counts such as counselor visits. A <b>nonlinear transformation</b> changes the shape of the distribution. The <b>logarithm</b> is the most common. It compresses large values much more than small ones: going from 1 to 10 adds about 2.3 on the natural-log scale, and so does going from 10 to 100. A long right tail gets pulled in, and the distribution often becomes roughly symmetric.</p>
<p>Logs are undefined for 0, so for counts researchers often use \\(\\log(x + 1)\\). In the case study, counselor visits have a skew of about 3.1; after \\(\\log(x + 1)\\) the skew falls to about 1.05. Many students have zero visits, so no transformation can make this variable fully symmetric. The square root (\\(\\sqrt{x}\\)) is a milder option for counts.</p>
<p>Nonlinear transformations have costs. Results are now on the transformed scale, so a mean difference of 0.4 in log visits isn't a difference in visits. On the log scale, differences correspond to <i>ratios</i> on the original scale: a difference of 0.4 means about \\(e^{0.4} \\approx 1.49\\) times as many visits (roughly, since the +1 complicates it). And they change what "mean" means: the back-transformed mean of logs is a geometric mean, not the arithmetic mean.</p>
<div class="note"><b>When should you transform?</b>Transform when there's a substantive reason (the process is multiplicative, as with growth or income), or when a model's assumptions clearly fail and a transformation fixes them. Today, there's often a better option: models built for the data's real distribution, such as Poisson or negative binomial regression for counts and logistic regression for 0/1 outcomes (Chapter 8.1). Never try several transformations and keep the one with the smallest p-value.</div>

<h3>The log-normal distribution</h3>
<p>Some right-skewed variables become bell-shaped after a log transformation. Such a variable follows a <b>log-normal distribution</b>: its logarithm is normal. Things that grow by multiplying rather than adding tend to look like this: incomes, city populations, the widths of tornado paths, follower counts, reaction times. A tornado-width variable that's wildly skewed on the original scale can look like a tidy bell after <code>log10()</code>, with its mean and median nearly equal.</p>
<p>That's useful because everything you know about the normal distribution (the empirical rule, <code>pnorm()</code>, z-scores) then applies on the log scale. Just remember to translate back: the mean of the logs, transformed back with \\(10^{\\bar{y}}\\) or \\(e^{\\bar{y}}\\), is the <b>geometric mean</b>, which sits near the median of the original data rather than its mean. Logs need positive values; for counts with zeros, analysts use \\(\\log(x + 1)\\), which only approximately normalizes data piled at zero, such as counselor visits.</p>

<h3>Transforming in a reproducible way</h3>
<p>Always keep the original variable and create the transformed one as a new column (<code>mutate(log_visits = log(counselor_visits + 1))</code>), so you can check and undo your work. Record in your write-up exactly what you did: "Counselor visits were log-transformed, log(x + 1), to reduce positive skew" or "Predictors were grand-mean centered."</p>

<div class="research"><b>In research</b>In a CRMHL evaluation, z-scoring outcomes lets you report program effects on stigma, literacy and help-seeking in the same SD units and compare them with published school-based interventions. Group-mean centering student-level predictors such as family support separates student differences from school differences, which matters when schools serve very different communities. Reviewers will ask why you transformed and whether results change without the transformation; a short robustness check answers both questions.</div>

<div class="summary"><b>Summary</b><ul>
<li>A linear transformation \\(y = a + bx\\) changes the mean to \\(a + b\\bar{x}\\) and the SD to \\(|b|s\\), but not the shape or the conclusions.</li>
<li>z-scores measure distance from the mean in SDs, giving mean 0 and SD 1.</li>
<li>Standardizing doesn't make data normal.</li>
<li>Effect sizes, standardized coefficients and correlations are all built on z-scores.</li>
<li>Centering makes 0 meaningful; grand-mean and group-mean centering answer different questions.</li>
<li>Logs pull in right tails and turn ratios into differences, but change the scale of interpretation.</li>
<li>Keep originals, transform for a reason, and report exactly what you did.</li></ul></div>`,
//@@story
story:{title:'Episode 15: Apples and oranges', panels:[
 {bg:'class', board:'stigma 1–5   literacy 0–20', chars:[{who:'amara', x:85, mood:'think', say:'I scored 2 on stigma and 14 on literacy. Which is more unusual?'},{who:'mateo', x:240, mood:'surprised', flip:true, say:'Different scales! You can\'t compare them.'}]},
 {bg:'class', board:'z = (x − x̄) / s', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'Yes you can: count how many SDs from the mean!'},{who:'amara', x:240, mood:'happy', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'think', say:'And counselor visits? Take the log first. Skewed counts get tamer.'},{who:'linh', x:240, mood:'smile', flip:true, pose:'clipboard'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', say:'z-scores are a universal unit: "how unusual," on any scale.'}]}
]},
pictures:[
 {at:'z-scores: the universal unit</h3>', tip:'A z of +2 means two standard deviations above the mean, whether you measured hours, points or dollars.'},
 {at:'The log-normal distribution</h3>', panel:{bg:'class', board:'log(visits + 1)', chars:[{who:'mateo', x:85, mood:'surprised', say:'The log squished the long tail!'},{who:'linh', x:240, mood:'excited', flip:true, pose:'clipboard', say:'Multiplying turns into adding.'}]}, caption:'Logs pull in long right tails, which often makes skewed data look more like a bell.'}
],
challenges:[
 {title:'Amara\'s z-scores', who:'amara', mood:'think', ask:'Is my stigma of 2 or my literacy of 14 more unusual?',
  task:'<p>z = (value − mean) / SD. Compute both using the pre-program columns.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
z_stigma <- (2 - mean(survey$stigma_pre)) / sd(survey$stigma_pre)
z_mhl    <- (14 - mean(survey$mhl_pre)) / ___(survey$mhl_pre)
round(c(stigma = z_stigma, literacy = z_mhl), 2)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
z_stigma <- (2 - mean(survey$stigma_pre)) / sd(survey$stigma_pre)
z_mhl    <- (14 - mean(survey$mhl_pre)) / sd(survey$mhl_pre)
round(c(stigma = z_stigma, literacy = z_mhl), 2)
`, check:String.raw`
s0 <- read.csv("school_survey.csv")
if (!exists("z_mhl") || abs(z_mhl - (14 - mean(s0$mhl_pre)) / sd(s0$mhl_pre)) > 1e-9) "Divide by the SD of mhl_pre." else TRUE
`, hint:'Divide by the standard deviation.', win:'Now both are on the same scale: the larger absolute z is the more unusual score.'},
 {title:'Standardize a whole column', who:'linh', mood:'excited', ask:'Can R do that for every student at once?',
  task:'<p><code>scale()</code> turns a column into z-scores. Check that the result has mean 0 and SD 1.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
z_sleep <- as.numeric(___(survey$sleep_hrs))
round(c(mean = mean(z_sleep), sd = sd(z_sleep)), 3)
range(z_sleep)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
z_sleep <- as.numeric(scale(survey$sleep_hrs))
round(c(mean = mean(z_sleep), sd = sd(z_sleep)), 3)
range(z_sleep)
`, check:String.raw`
if (!exists("z_sleep") || abs(mean(z_sleep)) > 1e-9 || abs(sd(z_sleep) - 1) > 1e-9) "Use scale() to standardize." else TRUE
`, hint:'The function is <code>scale()</code>.', win:'Mean 0, SD 1. The shortest sleeper is about 2.9 SDs below average.'},
 {title:'Tame the tail with a log', who:'rivera', mood:'think', ask:'Show me counselor visits before and after a log.',
  task:'<p>Visits include zeros, and log(0) is −Inf, so add 1 first. Draw both histograms side by side.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
v <- survey$counselor_visits
log_v <- log(v + ___)
par(mfrow = c(1, 2))
hist(v, breaks = 20, col = "#e8643c", main = "Visits", xlab = "visits")
hist(log_v, breaks = 20, col = "#5b6ee1", main = "log(visits + 1)", xlab = "log scale")
par(mfrow = c(1, 1))
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
v <- survey$counselor_visits
log_v <- log(v + 1)
par(mfrow = c(1, 2))
hist(v, breaks = 20, col = "#e8643c", main = "Visits", xlab = "visits")
hist(log_v, breaks = 20, col = "#5b6ee1", main = "log(visits + 1)", xlab = "log scale")
par(mfrow = c(1, 1))
`, check:String.raw`
if (!exists("log_v") || any(!is.finite(log_v)) || abs(max(log_v) - log(21)) > 1e-9) "Add 1 before taking the log." else TRUE
`, hint:'Add 1 so that zero visits becomes log(1) = 0.', win:'The tail is pulled in. Still piled at zero, though: a log helps, but it can\'t fix everything.'}
],
//@@end
//@@comic
comic:[{"cap": "Amara scored 4.0 on the 1–5 stigma scale and 15 on the 0–20 literacy test.", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "Which score is more unusual? They're on different scales!", "x": 85}, {"who": "linh", "mood": "smile", "say": "Transform them so they speak the same language.", "x": 240, "flip": true}]}, {"cap": "Linear transformations: y = a + bx.", "w": 2, "board": "<div class=\"math-box\">$$\\bar{y} = a + b\\bar{x} \\qquad s_y = |b|\\,s_x$$</div>\nCelsius to Fahrenheit: F = 32 + 1.8C. Shape, skew and correlations stay the same, so conclusions never change. It's about interpretation.", "bg": "#ffffff"}, {"cap": "The z-score: distance from the mean in SDs.", "w": 2, "board": "<div class=\"math-box\">$$z_i = \\frac{x_i - \\bar{x}}{s}$$</div>\nNew mean 0, new SD 1. In R: scale(x).", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Back to Amara.", "bg": "class", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Stigma: (4.0 − 2.88)/0.73 ≈ 1.53. Literacy: (15 − 9.82)/2.91 ≈ 1.78.", "x": 85}, {"who": "amara", "mood": "excited", "say": "Both above average, and literacy is a bit MORE unusual!", "x": 240, "flip": true}]}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "Ana: (82 − 70)/6 = 2. Ben: (90 − 80)/10 = 1.", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "happy", "say": "Ana stands out more, even with the lower score!", "x": 160}]}, {"bg": "office", "w": 2, "sfx": "NOPE", "chars": [{"who": "rivera", "mood": "worried", "say": "Common mistake: z-scores do NOT make data normal. A skewed variable stays skewed, just with mean 0 and SD 1. The 68–95–99.7 percentages need normal shape.", "x": 160}]}, {"cap": "z-scores in disguise.", "w": 2, "board": "<ul><li><b>Cohen's d</b>: mean difference ÷ SD</li><li><b>Standardized slope</b>: regression with both variables z-scored</li><li><b>Correlation r</b>: average product of two z-scores</li></ul>\nAll of them measure in SD units.", "bg": "#ffffff"}, {"cap": "Centering: x − x̄ (no dividing).", "w": 2, "board": "<p>Units stay; 0 now means \"average.\" Then a regression intercept is the prediction for an average student, not an impossible 0.<br><b>Grand-mean centering</b>: relative to all students. <b>Group-mean centering</b>: relative to schoolmates, separating within-school from between-school effects.</p>", "bg": "#ffffff"}, {"pic": 1, "w": 2}, {"cap": "Logs pull in a long right tail.", "w": 2, "board": "<p>1 → 10 adds about 2.3 on the natural-log scale, and so does 10 → 100. Multiplication becomes addition. Use log(x + 1) for counts with zeros.</p>", "bg": "#ffffff"}, {"bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "surprised", "say": "Visits: skew about 3.1 drops to about 1.05 with log(x + 1)!", "x": 85}, {"who": "linh", "mood": "think", "say": "But so many zeros means nothing makes it fully symmetric. Square roots are milder; ranks underlie nonparametric tests.", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Linear transformations change units. Nonlinear ones change shape!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'A student scores 65 on a test with mean 75 and SD 5. Their z-score is:',o:['−2','−0.5','2'],a:0,w:'(65 − 75) / 5 = −2. Negative means below the mean.'},
 {q:'After converting a skewed variable to z-scores, the distribution is:',o:['Normal','Still skewed, with mean 0 and SD 1','Uniform'],a:1,w:'A z-transform shifts and rescales values. It can\'t change the shape.'},
 {q:'In a normal distribution, roughly what share of values fall within 1 SD of the mean?',o:['50%','68%','95%'],a:1,w:'About 68% fall within ±1 SD, and about 95% within ±1.96 SD.'}],
derive:`<p><b>Why z-scores always have mean 0 and SD 1.</b> Define \\(z_i = (x_i - \\bar{x})/s\\). The mean of the z-scores is</p>
<div class="math-box" data-say="The mean of the z-scores is zero, because deviations from the mean always sum to zero.">$$\\bar{z} = \\frac{1}{n}\\sum \\frac{x_i - \\bar{x}}{s} = \\frac{1}{ns}\\sum (x_i - \\bar{x}) = 0$$</div>
<p>because deviations from the mean sum to zero (Chapter 2.3). Their variance is</p>
<div class="math-box" data-say="The variance of the z-scores is one, because dividing every deviation by s divides the variance by s-squared.">$$s_z^2 = \\frac{1}{n-1}\\sum (z_i - 0)^2 = \\frac{1}{s^2}\\cdot\\frac{1}{n-1}\\sum (x_i - \\bar{x})^2 = \\frac{s^2}{s^2} = 1$$</div>
<p><b>The general rule for linear transformations.</b> For any constants \\(a\\) and \\(b\\), if \\(y = a + bx\\):</p>
<div class="math-box" data-say="If you transform x into a + b·x, the new mean is a + b times the old mean, and the new SD is the absolute value of b times the old SD.">$$\\bar{y} = a + b\\bar{x}, \\qquad s_y = |b|\\,s_x$$</div>
<p>Adding a constant shifts the center but not the spread; multiplying stretches both. The z-score is the special case \\(a = -\\bar{x}/s\\), \\(b = 1/s\\). Because the transformation is linear, it cannot change the shape of the distribution.</p>`,
defend:[
{q:`Why did you standardize your predictors?`,a:`To put variables measured in different units on a common scale, so coefficients represent the change in the outcome per one-SD change in each predictor. That makes them comparable, and it can also help numerical stability. Standardizing doesn't change significance tests or the model's fit.`},
{q:`Does converting to z-scores make the data normal?`,a:`No. A z-score is a linear transformation, which changes only the location and scale. A skewed variable stays exactly as skewed. To reduce skew you'd need a nonlinear transformation, such as a log.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 4: "Standard normal distributions and Z-scores" and "The log-normal distribution."',
next:['5.1 Confidence intervals for means','5-1-ci-means.html']
});
