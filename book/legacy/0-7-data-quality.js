Lesson({
id:'0.7', level:0, topic:'Data quality', title:'Data quality, outliers and missing data',
question:'Can I trust these numbers before I analyze them?',
intro:`<p>Twenty students did a reaction-time task. Most responded in about half a second. Two values look strange: one student took 880 ms, and another took 1650 ms (maybe they looked away). You need a rule for what counts as an outlier, written down before you see the results.</p>`,
predict:{q:'will the "z-score above 3" rule and the "1.5 × IQR" rule flag the same values?', options:['Yes, both rules agree','No, they flag different values'], answer:1,
 go:'Try each rule and watch which points turn red, and what happens to the mean.',
 reveal:'The IQR rule flags both 880 and 1650. The z-score rule flags only 1650, because the outliers themselves inflate the standard deviation and hide the 880 value. This is called masking.'},
lab(el,A){
 const rt=[410,432,445,451,460,468,470,475,480,488,492,500,505,515,520,530,548,560,880,1650];
 const st=A.state; st.rule=st.rule||'none'; st.tried=st.tried||{};
 const svg=A.svg(el,140,'Dot plot of reaction times');
 const set=A.stats(el,[{id:'f',label:'Values flagged',color:'var(--bad)'},{id:'m',label:'Mean of kept values'},{id:'md',label:'Median of kept values'}]);
 const flags=()=>{if(st.rule==='z'){const m=A.S.mean(rt),s=A.S.sd(rt);return rt.map(v=>Math.abs((v-m)/s)>3)}
  if(st.rule==='iqr'){const q1=A.S.quantile(rt,.25),q3=A.S.quantile(rt,.75),i=q3-q1;return rt.map(v=>v<q1-1.5*i||v>q3+1.5*i)}return rt.map(()=>false)};
 const draw=w=>{const f=flags(),x=A.D.scale(300,1700,24,w-16);let h=A.D.axis(x,300,1700,200,100,w,'reaction time (ms)');const c={};
  rt.forEach((v,i)=>{const k=Math.round(v/40);c[k]=(c[k]||0)+1;h+=`<circle cx="${x(v)}" cy="${100-c[k]*12}" r="5.5" fill="${f[i]?'var(--bad)':'var(--b)'}"/>`});
  if(st.rule==='iqr'){const q3=A.S.quantile(rt,.75),i=q3-A.S.quantile(rt,.25);h+=A.D.vline(x(q3+1.5*i),10,100,'var(--mute)','upper fence',true,8)}
  if(st.rule==='z'){const m=A.S.mean(rt),s=A.S.sd(rt);h+=A.D.vline(x(m+3*s),10,100,'var(--mute)','z = 3',true,8)}
  svg.innerHTML=h;const kept=rt.filter((v,i)=>!f[i]);set('f',f.filter(Boolean).length);set('m',A.S.mean(kept).toFixed(0)+' ms');set('md',A.S.median(kept).toFixed(0)+' ms');};
 const re=A.resize(svg,draw);
 const b=A.div(el,'btns');const bs={};
 const pick=r=>{st.rule=r;st.tried[r]=1;A.save();Object.entries(bs).forEach(([k,v])=>v.setAttribute('aria-pressed',k===r));re();
  if(st.tried.z&&st.tried.iqr)A.done();else if(r!=='none')A.say('Now try the other rule.');};
 [['none','Keep everything'],['z','Flag z > 3'],['iqr','Flag 1.5 × IQR']].forEach(([k,l])=>{bs[k]=A.button(b,l,()=>pick(k))});
 Object.entries(bs).forEach(([k,v])=>v.setAttribute('aria-pressed',k===st.rule));
},
mathTitle:'Two outlier rules, and the problem of missing data',
math:`<p><b>The z-score rule</b> flags values more than 3 standard deviations from the mean:</p>
<div class="math-box" data-say="Flag a value when its z-score, ignoring the sign, is larger than 3.">$$|z_i| = \\left|\\frac{x_i - \\bar{x}}{s}\\right| > 3$$</div>
<p>Its weakness: outliers inflate \\(s\\), which shrinks every z-score. With these data, \\(s \\approx 273\\) ms, so 880 ms gets only \\(z \\approx 1.2\\).</p>
<p><b>The IQR rule (Tukey's fences)</b> uses the quartiles, which outliers barely affect:</p>
<div class="math-box" data-say="Flag a value if it falls more than 1.5 IQRs below the first quartile or more than 1.5 IQRs above the third quartile.">$$\\text{flag if } x < Q_1 - 1.5\\,\\text{IQR} \\quad\\text{or}\\quad x > Q_3 + 1.5\\,\\text{IQR}$$</div>
<p>Here \\(Q_1 = 466\\), \\(Q_3 = 522.5\\) and IQR = 56.5, so the upper fence is \\(522.5 + 1.5 \\times 56.5 \\approx 607\\) ms, and both 880 and 1650 are flagged. These are the same fences a box plot uses to draw its whiskers.</p>
<p><b>Good practice:</b> decide your rule before seeing results, report how many values you removed, and check whether conclusions change with and without them. An outlier can be an error or a real, important observation.</p>
<h3>Missing data</h3>
<p>Deleting incomplete cases is only guaranteed to be unbiased when values are <b>missing completely at random</b> (MCAR). If students with high stress skip the stress items, simply deleting incomplete cases biases your results. Chapter 12.2 covers this in depth.</p>`,
r:{code:String.raw`
rt <- c(410, 432, 445, 451, 460, 468, 470, 475, 480, 488,
        492, 500, 505, 515, 520, 530, 548, 560, 880, 1650)

# z-score rule
z <- (rt - mean(rt)) / sd(rt)
rt[abs(z) > 3]

# IQR rule (Tukey's fences)
q <- quantile(rt, c(0.25, 0.75))
iqr <- IQR(rt)
fences <- c(q[1] - 1.5 * iqr, q[2] + 1.5 * iqr)
fences
rt[rt < fences[1] | rt > fences[2]]

# Missing values: R makes you decide what to do
x <- c(4, 7, NA, 5)
mean(x)               # NA: R won't guess
mean(x, na.rm = TRUE) # drops the missing value
`, expected:""},
task:'Use <code>boxplot.stats(rt)$out</code> to see which points a box plot would mark. Does it match the IQR rule?',
symbols:[
[/(?<![A-Za-z\\])a(?![A-Za-z])/,'a','a: the one extreme value in the worst-case sample (all others are 0)'],
[/z_\{\\max\}/,'z_{\\max}','z-max: the largest z-score possible in a sample of size n'],
],
terms:[['Outlier','A value far from the others; it may be an error or a real extreme.'],['Tukey\'s fences','Cutoffs 1.5 IQRs beyond the quartiles, used to flag outliers.'],['Masking','When outliers inflate the SD so much that they hide themselves from z-score rules.'],['Missing data','Values that weren\'t recorded.'],['MCAR / MAR / MNAR','Missing completely at random, missing at random (explained by observed data) and missing not at random.']],
r2:{title:'Screening the survey for outliers and missing data', data:'school_survey.csv', pkgs:['dplyr','tidyr','ggplot2'],
intro:`<p>Before testing the program effect, you'll screen the data the way a careful analyst would: flag outliers with two rules, count missing values, and check whether students with missing post-test data differ from students without it. That last check decides how much you can trust a complete-case analysis.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(tidyr)
survey <- read.csv("school_survey.csv")

# 1. Range checks: are all values possible?
survey |>
  summarise(across(c(stigma_pre, stigma_post, mhl_pre, sleep_hrs, counselor_visits),
                   list(min = ~ min(.x, na.rm = TRUE), max = ~ max(.x, na.rm = TRUE))))

# 2. Two outlier rules for sleep
sleep <- survey$sleep_hrs
z <- (sleep - mean(sleep)) / sd(sleep)
sum(abs(z) > 3)                                    # z-score rule
q <- quantile(sleep, c(.25, .75)); iqr <- IQR(sleep)
fences <- c(lower = q[[1]] - 1.5 * iqr, upper = q[[2]] + 1.5 * iqr)
round(fences, 2)
sum(sleep < fences["lower"] | sleep > fences["upper"])   # IQR rule

# Skewed counts: the IQR rule flags many "outliers" that are real
v <- survey$counselor_visits
quantile(v, c(.25, .5, .75))
sum(v > quantile(v, .75) + 1.5 * IQR(v))

# 3. How much is missing, and where?
survey |>
  summarise(across(everything(), ~ sum(is.na(.x)))) |>
  pivot_longer(everything(), names_to = "variable", values_to = "n_missing") |>
  filter(n_missing > 0) |>
  mutate(pct = round(100 * n_missing / nrow(survey), 1))

# 4. Is attrition related to condition or baseline scores?
survey <- survey |> mutate(missing_post = is.na(stigma_post))
survey |>
  group_by(condition) |>
  summarise(pct_missing = round(100 * mean(missing_post), 1))
survey |>
  group_by(missing_post) |>
  summarise(n = n(),
            stigma_pre = round(mean(stigma_pre), 2),
            mhl_pre    = round(mean(mhl_pre), 2),
            pct_first_gen = round(100 * mean(first_gen), 1))
t.test(stigma_pre ~ missing_post, data = survey)$p.value |> round(3)

# 5. Listwise deletion: how many students survive a typical model?
nrow(survey)
survey |> drop_na(stigma_post, help_intent, family_support) |> nrow()

# 6. See the outlier rules: a box plot marks points beyond Tukey's fences
library(ggplot2)
ggplot(survey, aes(x = factor(grade), y = counselor_visits)) +
  geom_boxplot(fill = "#7a5af0", alpha = 0.3, outlier.colour = "#e8643c") +
  labs(x = "Grade", y = "Counselor visits",
       title = "Points beyond the fences: real students, not errors") +
  theme_minimal(base_size = 14)
`, expected2:"", plots:[],
task:'Repeat step 4 for <code>help_intent</code>, which has more missing values. Do students missing <code>help_intent</code> differ on baseline literacy (<code>mhl_pre</code>)?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const v=R.ints(7,10,30).sort((a,b)=>a-b);const q1=S.quantile(v,.25),q3=S.quantile(v,.75),iq=q3-q1,u=q3+1.5*iq;return{q:`<p>For the data below, Q1 = ${+q1.toFixed(2)} and Q3 = ${+q3.toFixed(2)}. Using Tukey's rule, what is the <b>upper fence</b>? Give two decimals.</p><pre class="out">${v.join(', ')}</pre>`,a:+u.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${u.toFixed(2)}.</b> IQR = Q3 − Q1 = ${+q3.toFixed(2)} − ${+q1.toFixed(2)} = ${+iq.toFixed(2)}. Upper fence = Q3 + 1.5 × IQR = ${+q3.toFixed(2)} + ${+(1.5*iq).toFixed(3)} = ${u.toFixed(2)}. Values above it would be flagged.`}}
 if(t===1){const m=R.int(400,600),s=R.int(40,90),x=m+R.pick([-1,1])*R.int(1,4)*s+R.int(-20,20),z=(x-m)/s;return{q:`<p>Reaction times have mean ${m} ms and SD ${s} ms. A participant has ${x} ms. Is this an outlier by the |z| &gt; 3 rule?</p>`,choices:['Yes','No'],a:Math.abs(z)>3?0:1,sol:`<b>${Math.abs(z)>3?'Yes':'No'}.</b> z = (${x} − ${m})/${s} = ${z.toFixed(2)}, so |z| ${Math.abs(z)>3?'&gt;':'≤'} 3. Remember that one extreme value inflates the SD, which can hide it from the z rule; the IQR rule is more robust.`}}
 if(t===2){const n=R.pick([200,300,400,500,600]),m=R.int(5,25)*Math.round(n/100);return{q:`<p>A study enrolled ${n} students, and ${m} have no post-test score. What percentage of post-test data is missing? Give one decimal.</p>`,a:+(100*m/n).toFixed(1),hint:'one decimal',tol:0.051,sol:`<b>${(100*m/n).toFixed(1)}%.</b> ${m}/${n} × 100 = ${(100*m/n).toFixed(1)}%. Report this by condition too: attrition that differs between groups threatens a trial's validity.`}}
 const sc=R.pick([0,1,2]);const txt=['Students with high stigma skip the post-test <i>because</i> of their high stigma, even after accounting for their baseline scores.','A random computer glitch deleted some post-test responses.','Students who switched schools missed the post-test, and switching is fully explained by variables you measured, such as grade and first-generation status.'];return{q:`<p>Which missing-data mechanism does this describe?</p><p>${txt[sc]}</p>`,choices:['MCAR','MAR','MNAR'],a:[2,0,1][sc],sol:`<b>${['MNAR','MCAR','MAR'][sc]}.</b> ${['Missingness depends on the unobserved value itself, so it is missing not at random. No method can fully fix this without extra assumptions; sensitivity analyses are needed.','Missingness is unrelated to any variable, observed or not, so it is missing completely at random. Complete-case analysis is unbiased but loses power.','Missingness depends only on observed variables, so it is missing at random. Multiple imputation or full-information maximum likelihood can handle it (Chapter 12.2).'][sc]}`};
},
chapterTitle:'Data quality: outliers, errors and missing values',
chapter:`<p>Every analysis rests on an unspoken assumption: that the numbers are correct. Real datasets contain typing errors, impossible values, unusual but genuine cases, and gaps where responses are missing. None of these announce themselves. A careful analyst <b>screens</b> the data before running any test, because a single error or an unexamined pattern of missing data can change the conclusion of an entire study.</p>

<h3>Three kinds of unusual values</h3>
<p>It helps to separate three situations that are often lumped together as "outliers":</p>
<ul class="steps">
<li><b>Errors</b> are values that can't be true: a sleep duration of 25 hours a day, an age of 3 in a middle-school sample, a 7 on a 1-to-5 scale. They come from typos, coding mistakes or merged files. Errors should be corrected if the true value can be recovered, and otherwise set to missing.</li>
<li><b>Legitimate extreme values</b> are real but unusual: a student who visited the counselor 20 times. They belong in the data. Deleting them would misrepresent the population.</li>
<li><b>Values from a different population</b>: a participant who didn't understand the instructions, or a teacher's response mixed into a student file. These can be excluded, but only with a documented reason that would apply regardless of the result.</li>
</ul>
<p>Statistical rules can <i>flag</i> unusual values. They can't tell you which of these three situations you're in. That takes judgment and knowledge of how the data were collected.</p>

<h3>Range checks come first</h3>
<p>The simplest and most useful screen is a <b>range check</b>: compare each variable's minimum and maximum with what is possible. Scales have fixed limits, hours have a maximum of 24, counts can't be negative. <code>summary()</code> or a table of min and max values catches most errors in seconds. Missing-value codes such as −99 or 999 are a frequent culprit; if R treats them as numbers, a mean can be wildly wrong.</p>

<h3>Flagging outliers: the z-score rule</h3>
<p>One rule flags any value more than three SDs from the mean, \\(|z| \\gt 3\\). For normally distributed data, only about 0.3% of values fall that far out by chance. The rule has a serious weakness: the mean and SD are themselves pulled toward extreme values. A large outlier inflates the SD, which shrinks its own z-score. In fact, in a sample of n values no z-score can exceed \\((n-1)/\\sqrt{n}\\), so in a sample of 10 no value can ever have |z| &gt; 3 (the maximum is about 2.85), however extreme it is. The rule also assumes normality, so it flags many genuine values in skewed data.</p>

<h3>Flagging outliers: Tukey's fences</h3>
<p>A more robust rule uses quartiles, which extreme values barely affect. Compute the interquartile range, IQR = Q3 − Q1, and flag values beyond the <b>fences</b>:</p>
<p>\\(\\text{lower} = Q_1 - 1.5 \\times \\text{IQR}, \\qquad \\text{upper} = Q_3 + 1.5 \\times \\text{IQR}\\)</p>
<p>These are the points a box plot draws individually. Because the fences don't depend on the extreme values themselves, an outlier can't hide itself. But the rule still assumes roughly symmetric data. In the case study, counselor visits have a median of 0 and Q3 of 2, so the upper fence is 5, and dozens of students with real, plausible visit counts are flagged. For skewed variables, a flag means "look at this", not "remove this".</p>
<div class="example"><b>Worked example</b>Reaction times of 410 to 560 ms, plus 880 and 1,650 ms. Q1 is 466 and Q3 is 522.5, so IQR = 56.5 and the upper fence is about 607. Both 880 and 1,650 are flagged. The mean is about 564 and the SD about 273, so the z-score of 1,650 is only about 4.0 and that of 880 is about 1.2; the z rule misses 880 entirely, because the 1,650 has inflated the SD.</div>

<h3>What to do with flagged values</h3>
<p>Investigate first: check the original records, the data-entry process, notes from data collection. Then choose and document a decision. Options include correcting errors, setting impossible values to missing, keeping legitimate values and using robust methods (medians, trimmed means, rank-based tests), or <b>winsorizing</b> (replacing extreme values with the fence value). The most defensible approach is a <b>sensitivity analysis</b>: run the analysis with and without the flagged cases and report both. If the conclusion holds either way, outliers aren't driving it.</p>
<div class="warn"><b>Common mistake</b>Deciding which outliers to remove after seeing which choice gives a significant result. This is one of the most common forms of p-hacking. Write your outlier rules before analyzing outcomes, ideally in a preregistration, and apply them blind to condition.</div>

<h3>Missing data: why it matters</h3>
<p>Missing values are nearly universal in school research: students are absent on test day, skip questions, or move schools. Missing data cause two problems. They reduce the sample size, which costs power. More seriously, if the students with missing data differ from those without, the remaining sample is no longer representative, and estimates are <b>biased</b>.</p>
<p>Rubin (1976) described three <b>missing-data mechanisms</b>, which describe why values are missing:</p>
<ul class="steps">
<li><b>MCAR (missing completely at random):</b> missingness has nothing to do with any variable, measured or not. A random glitch deleting responses is MCAR. Analyzing only complete cases is then unbiased, just less precise.</li>
<li><b>MAR (missing at random):</b> missingness depends only on variables you have measured. If younger students miss the post-test more often, and grade is in your data, the data are MAR. Methods such as multiple imputation and full-information maximum likelihood give unbiased results under MAR.</li>
<li><b>MNAR (missing not at random):</b> missingness depends on the missing value itself, even after accounting for measured variables. If students with the highest post-program stigma avoid the stigma survey <i>because</i> of their stigma, the data are MNAR. No standard method fully fixes this; researchers use sensitivity analyses to see how conclusions change under different assumptions.</li>
</ul>
<p>You can never prove from the data alone that missingness is MAR rather than MNAR, because the evidence would be in the values you don't have. But you can test whether it's plausibly MCAR: compare students with and without missing data on baseline variables. If they differ, the data aren't MCAR, and a complete-case analysis may be biased.</p>

<h3>Listwise deletion and its cost</h3>
<p>R's default in most model functions is <b>listwise deletion</b> (complete-case analysis): any row missing any variable in the model is dropped. With several variables each missing a few percent, the losses add up quickly. In the case study, 36 students (6%) lack post-test stigma and 65 (11%) lack help-seeking intention; a model using both keeps only about 535 of 600 students. Always report how many cases each analysis uses and why cases were excluded. Chapter 12.2 covers modern alternatives.</p>
<div class="note"><b>Attrition in trials</b>In an intervention study, missing outcome data is called <b>attrition</b>. Two numbers matter: overall attrition and <b>differential attrition</b>, the difference between conditions. The What Works Clearinghouse, which reviews education research, sets standards for acceptable combinations of the two. High differential attrition is a red flag, because the program may have changed who stayed in the study.</div>

<div class="research"><b>In research</b>For a CRMHL evaluation, report a flow of participants (enrolled, assigned, completed the post-test, analyzed) for each condition, often as a CONSORT diagram. Compare completers and non-completers on baseline stigma, literacy and demographics. If first-generation or multilingual students drop out more often, that's both a threat to validity and an equity finding: the program may be reaching some students less well.</div>

<div class="summary"><b>Summary</b><ul>
<li>Separate errors, legitimate extreme values and values from another population; rules flag, judgment decides.</li>
<li>Range checks catch impossible values and missing-value codes.</li>
<li>The |z| &gt; 3 rule is weakened by the outliers it looks for; Tukey's fences are more robust.</li>
<li>Decide outlier rules in advance and report sensitivity analyses.</li>
<li>MCAR, MAR and MNAR describe why data are missing, and determine which methods give unbiased results.</li>
<li>Compare cases with and without missing data on baseline variables.</li>
<li>Report the number of cases in every analysis, and overall and differential attrition in trials.</li></ul></div>`,
//@@story
story:{title:'Prologue 7: Too good to be true', panels:[
 {bg:'office', chars:[{who:'mateo', x:85, mood:'surprised', pose:'clipboard', say:'Someone sleeps 0.8 hours? And one kid visited the counselor 20 times?'},{who:'linh', x:240, mood:'think', flip:true}]},
 {bg:'class', board:'impossible? or just unusual?', chars:[{who:'linh', x:85, mood:'think', pose:'point', say:'0.8 hours is probably a typo. 20 visits could be real.'},{who:'amara', x:240, mood:'smile', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'Flag first. Decide with a reason. Write the reason down.'},{who:'mateo', x:240, mood:'happy', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Never delete a value just because it is inconvenient. Unusual is not the same as wrong.'}]}
]},
pictures:[
 {at:'Tukey', svg:'<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A box plot with whiskers and two outlier points beyond the fences."><rect width="320" height="120" fill="#f3f7ff"/><line x1="20" y1="80" x2="300" y2="80" stroke="#ccc"/><line x1="60" y1="60" x2="60" y2="100" stroke="#333" stroke-width="2"/><line x1="60" y1="80" x2="110" y2="80" stroke="#333" stroke-width="2"/><rect x="110" y="60" width="80" height="40" fill="#0f8f7e" opacity=".3" stroke="#0f8f7e" stroke-width="2"/><line x1="150" y1="60" x2="150" y2="100" stroke="#0f8f7e" stroke-width="3"/><line x1="190" y1="80" x2="235" y2="80" stroke="#333" stroke-width="2"/><line x1="235" y1="60" x2="235" y2="100" stroke="#333" stroke-width="2"/><circle cx="270" cy="80" r="6" fill="#b3261e"/><circle cx="290" cy="80" r="6" fill="#b3261e"/><text x="150" y="50" text-anchor="middle" font-size="11">Q1 · median · Q3</text><text x="235" y="114" text-anchor="middle" font-size="10">Q3 + 1.5 IQR</text><text x="280" y="62" text-anchor="middle" font-size="11" fill="#b3261e">flag</text></svg>', caption:'Tukey\'s fences: anything beyond 1.5 IQRs outside the box gets a closer look.'},
 {at:'Missing data: why it matters</h3>', tip:'Before dropping rows with missing values, ask WHO is missing. If they differ from everyone else, dropping them biases the results.'}
],
challenges:[
 {title:'Range check on the raw file', who:'linh', mood:'think', ask:'Are any sleep values impossible in the RAW survey file?',
  task:'<p>Convert the raw sleep text to numbers (text like "10.1 hrs" becomes NA for now), then count values below 3 or above 14 hours.</p>',
  starter:String.raw`
raw <- read.csv("school_survey_raw.csv", colClasses = "character", check.names = FALSE)
raw <- raw[-(1:2), ]
sleep <- suppressWarnings(as.numeric(raw$Sleep))
range(sleep, na.rm = TRUE)
n_bad <- ___(sleep < 3 | sleep > 14, na.rm = TRUE)
n_bad
sleep[which(sleep < 3 | sleep > 14)]
`, solution:String.raw`
raw <- read.csv("school_survey_raw.csv", colClasses = "character", check.names = FALSE)
raw <- raw[-(1:2), ]
sleep <- suppressWarnings(as.numeric(raw$Sleep))
range(sleep, na.rm = TRUE)
n_bad <- sum(sleep < 3 | sleep > 14, na.rm = TRUE)
n_bad
sleep[which(sleep < 3 | sleep > 14)]
`, check:String.raw`
if (!exists("n_bad") || !exists("sleep") || n_bad != sum(sleep < 3 | sleep > 14, na.rm = TRUE) || n_bad == 0) "Count the TRUEs with sum()." else TRUE
`, hint:'Adding up TRUEs counts them: <code>sum()</code>.', win:'A few impossible values, like 0.8 hours. Range checks catch typos before they reach your analysis.', data:'school_survey_raw.csv'},
 {title:'Tukey\'s fences for counselor visits', who:'mateo', mood:'surprised', ask:'Which visit counts are unusually high?',
  task:'<p>Upper fence = Q3 + 1.5 × IQR. Count the students above it.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
v <- survey$counselor_visits
q <- quantile(v, c(0.25, 0.75))
upper <- q[2] + 1.5 * (q[2] - q[___])
n_flag <- sum(v > upper)
c(upper_fence = unname(upper), flagged = n_flag)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
v <- survey$counselor_visits
q <- quantile(v, c(0.25, 0.75))
upper <- q[2] + 1.5 * (q[2] - q[1])
n_flag <- sum(v > upper)
c(upper_fence = unname(upper), flagged = n_flag)
`, check:String.raw`
v0 <- read.csv("school_survey.csv")$counselor_visits; q0 <- quantile(v0, c(.25, .75))
if (!exists("n_flag") || n_flag != sum(v0 > q0[2] + 1.5 * diff(q0))) "IQR = Q3 - Q1, so subtract q[1]." else TRUE
`, hint:'Q1 is the first element: <code>q[1]</code>.', win:'Several students are flagged. They\'re unusual, not wrong: keep them and note it.'},
 {title:'Who is missing?', who:'rivera', mood:'think', ask:'Are students missing help_intent different at baseline?',
  task:'<p>Compare baseline stigma for students with and without a <code>help_intent</code> answer.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
miss <- is.na(survey$___)
sum(miss)
round(tapply(survey$stigma_pre, miss, mean), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
miss <- is.na(survey$help_intent)
sum(miss)
round(tapply(survey$stigma_pre, miss, mean), 3)
`, check:String.raw`
if (!exists("miss") || sum(miss) != sum(is.na(read.csv("school_survey.csv")$help_intent))) "Flag missing help_intent." else TRUE
`, hint:'The column is <code>help_intent</code>.', win:'If the two means differ, the missing students aren\'t a random subset. Chapter 12.2 shows what to do.'}
],
//@@end
//@@comic
comic:[{"cap": "Ms. Rivera runs summary() on the clean file. One line jumps out.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "surprised", "say": "Sleep: maximum 25 hours a day?", "x": 85}, {"who": "mateo", "mood": "think", "say": "Unless a day got longer, that's a typo.", "x": 240, "flip": true}]}, {"cap": "Three kinds of unusual values.", "w": 2, "board": "<ul><li><b>Errors</b>: impossible (25 h sleep, a 7 on a 1–5 scale). Fix or set to NA.</li><li><b>Legitimate extremes</b>: real but rare (20 counselor visits). Keep them.</li><li><b>Different population</b>: didn't understand, or not a student. Exclude only with a documented reason.</li></ul>", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Range checks come first.", "bg": "class", "boardText": "summary(survey)", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Compare every min and max with what's possible. Watch for codes like −99 or 999 that R treats as real numbers!", "x": 160}]}, {"cap": "The z-score rule.", "w": 2, "board": "<div class=\"math-box\">$$|z_i| = \\left|\\frac{x_i - \\bar{x}}{s}\\right| > 3$$</div>\nReaction times 410–560 ms, plus 880 and 1650. Mean ≈ 564, s ≈ 273.", "bg": "#ffffff"}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "surprised", "say": "880 has z ≈ 1.2? It's not flagged?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "think", "say": "The 1650 inflated s, which shrinks every z. Outliers hide themselves!", "x": 160}]}, {"bg": "class", "boardText": "max |z| = (n−1)/√n", "w": 2, "chars": [{"who": "amara", "mood": "surprised", "say": "With n = 10, no value can EVER pass |z| > 3. The max is about 2.85.", "x": 160}]}, {"cap": "Tukey's fences use quartiles, which outliers barely move.", "w": 2, "board": "<div class=\"math-box\">$$\\text{flag if } x < Q_1 - 1.5\\,\\text{IQR} \\ \\text{ or } \\ x > Q_3 + 1.5\\,\\text{IQR}$$</div>\nQ1 = 466, Q3 = 522.5, IQR = 56.5. Upper fence = 522.5 + 1.5 × 56.5 ≈ 607. Both 880 and 1650 are flagged. These are a box plot's whiskers.", "bg": "#ffffff"}, {"bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "But counselor visits: median 0, Q3 2, fence 5. Dozens of real students get flagged. In skewed data, a flag means \"look,\" not \"remove.\"", "x": 160}]}, {"pic": 1, "w": 2}, {"cap": "Deciding what to do.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "Correct, set to NA, keep with robust methods, or winsorize. Best: a sensitivity analysis, with and without.", "x": 85}, {"who": "rivera", "mood": "worried", "say": "And never choose AFTER seeing which gives p < .05. That's p-hacking.", "x": 240, "flip": true}]}, {"cap": "Why are data missing? (Rubin, 1976)", "w": 2, "board": "<ul><li><b>MCAR</b>: unrelated to anything. Complete cases are unbiased, just less precise.</li><li><b>MAR</b>: depends on variables you measured (e.g., grade). Multiple imputation or FIML fixes it.</li><li><b>MNAR</b>: depends on the missing value itself. Only sensitivity analyses help.</li></ul>", "bg": "#ffffff"}, {"bg": "class", "w": 2, "chars": [{"who": "linh", "mood": "think", "say": "R drops any row missing anything: listwise deletion. 36 lack post-stigma, 65 lack help-seeking intention, so a model with both keeps about 535 of 600.", "x": 85}, {"who": "amara", "pose": "point", "say": "In a trial that's attrition. Compare who dropped out by condition!", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Rules flag, judgment decides. Report how many cases every analysis used.", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Why can the z > 3 rule miss real outliers?',o:['It only works on small samples','Outliers inflate the SD, shrinking all z-scores','It ignores the mean'],a:1,w:'Extreme values increase the standard deviation, so even unusual points end up with modest z-scores. This is masking.'},
 {q:'Q1 = 20, Q3 = 30. Where is the upper Tukey fence?',o:['35','45','60'],a:1,w:'IQR = 10, so the upper fence is 30 + 1.5 × 10 = 45.'},
 {q:'Students with the highest anxiety skip the anxiety questions. Deleting incomplete cases will likely:',o:['Have no effect','Underestimate average anxiety','Overestimate average anxiety'],a:1,w:'The missing answers are disproportionately high, so the students left look less anxious than the full group.'}],
derive:`<p><b>Why the z > 3 rule can fail in small samples.</b> How large can a z-score get? Consider the most extreme case: \\(n - 1\\) values are identical (say 0) and one value is \\(a\\). Then the mean is \\(a/n\\), and the extreme value's deviation is \\(a - a/n = a(n-1)/n\\). The sample variance is</p>
<div class="math-box" data-say="When n − 1 values are 0 and one value is a, the sample variance works out to a-squared over n.">$$s^2 = \\frac{1}{n-1}\\left[(n-1)\\left(\\frac{a}{n}\\right)^2 + \\left(\\frac{a(n-1)}{n}\\right)^2\\right] = \\frac{a^2}{n^2}\\cdot\\frac{(n-1) + (n-1)^2}{n-1} = \\frac{a^2}{n}$$</div>
<p>so \\(s = a/\\sqrt{n}\\) and the extreme value's z-score is</p>
<div class="math-box" data-say="In that extreme case the largest possible z-score is n minus 1 divided by the square root of n.">$$z_{\\max} = \\frac{a(n-1)/n}{a/\\sqrt{n}} = \\frac{n-1}{\\sqrt{n}}$$</div>
<p>This configuration gives the largest z-score possible in a sample of size \\(n\\) (Shiffler, 1988). For \\(n = 10\\), \\(z_{\\max} = 9/\\sqrt{10} \\approx 2.85\\): the "|z| > 3" rule <i>cannot</i> flag anything in a sample of 10, however wild the value. For \\(n = 20\\), the ceiling is about 4.25. The outlier inflates \\(s\\) and caps its own z-score, which is the masking you saw.</p>
<p>The quartiles used by Tukey's fences don't have this problem, because a single extreme value barely moves them.</p>`,
defend:[
{q:`Why did you remove (or keep) those outliers?`,a:`I set the rule before seeing results (for example, Tukey's fences, or values outside the possible range), applied it consistently, reported how many values it flagged, and showed results with and without them. I removed values only when they were impossible or clearly errors; unusual but plausible values I kept, or handled with robust methods.`},
{q:`Why the IQR rule rather than a z-score cutoff?`,a:`Z-scores depend on the mean and SD, which outliers inflate, so outliers can mask each other. In small samples a |z| > 3 rule may be mathematically unable to flag anything (the maximum possible z is (n − 1)/√n). Quartiles are robust, so the IQR rule isn't distorted by the values it's trying to detect.`},
{q:`How did you handle missing data, and why?`,a:`I first examined how much was missing and whether missingness related to other variables. Deleting incomplete cases is only unbiased if data are missing completely at random; otherwise I'd use multiple imputation or maximum likelihood under a missing-at-random assumption, and run a sensitivity analysis for missing-not-at-random (Chapter 12.2).`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 2: "What is data?" on where data come from and what they miss. Van der Loo, M., &amp; de Jonge, E. (2018). <i>Statistical Data Cleaning with Applications in R</i>. Wiley.',
next:['1.1 What statistics does','1-1-what-statistics-does.html']
});
