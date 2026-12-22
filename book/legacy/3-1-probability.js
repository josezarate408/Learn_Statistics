Lesson({
id:'3.1', level:3, topic:'Probability', title:'A probability crash course',
question:'How likely is this, really?',
intro:`<p>A school uses a depression screening questionnaire. It correctly flags 90% of students who have depression (sensitivity) and correctly clears 90% of students who don't (specificity). About 5% of students in the school have depression.</p>`,
predict:{q:'a student screens positive. What is the chance they actually have depression?', options:['About 90%','About 50%','About 32%'], answer:2,
 go:'Each square is one of 1,000 students. Move the sliders and watch how the share of true positives changes.',
 reveal:'Only about 32% of positive screens are true cases. Because 95% of students don\'t have depression, even a 10% false-positive rate produces 95 false alarms, compared with 45 true cases. The base rate matters as much as the test\'s accuracy.'},
lab(el,A){
 const st=A.state; st.p=st.p||5; st.se=st.se||90; st.sp=st.sp||90;
 const svg=A.svg(el,190,'Icon array of 1000 students');
 const set=A.stats(el,[{id:'tp',label:'True positives',color:'var(--a)'},{id:'fp',label:'False positives',color:'var(--b)'},{id:'ppv',label:'P(depression | positive)',color:'var(--a)'}]);
 const draw=w=>{const N=1000,d=Math.round(N*st.p/100),tp=Math.round(d*st.se/100),fp=Math.round((N-d)*(1-st.sp/100));
  const cols=40,sz=(w-8)/cols;let h='';
  for(let i=0;i<N;i++){const r=Math.floor(i/cols),c=i%cols;let col='var(--line)';
   if(i<tp)col='var(--a)';else if(i<d)col='color-mix(in srgb,var(--a) 35%,transparent)';else if(i<d+fp)col='var(--b)';
   h+=`<rect x="${4+c*sz}" y="${r*sz*1.05}" width="${sz*.82}" height="${sz*.82}" rx="1" fill="${col}"/>`}
  svg.style.height=(25*sz*1.05+4)+'px';svg.innerHTML=h;set('tp',tp);set('fp',fp);set('ppv',(tp+fp?100*tp/(tp+fp):0).toFixed(0)+'%');};
 const re=A.resize(svg,draw);
 el.insertAdjacentHTML('beforeend','<p class="small mute">Orange: depression, screened positive. Pale orange: depression, missed. Blue: no depression, false alarm. Gray: no depression, cleared.</p>');
 const on=k=>v=>{st[k]=v;A.save();re();A.done()};
 A.slider(el,{id:'p',label:'Base rate',min:1,max:40,value:st.p,fmt:v=>v+'%',on:on('p')});
 A.slider(el,{id:'se',label:'Sensitivity',min:50,max:99,value:st.se,fmt:v=>v+'%',on:on('se')});
 A.slider(el,{id:'sp',label:'Specificity',min:50,max:99,value:st.sp,fmt:v=>v+'%',on:on('sp')});
},
mathTitle:'Conditional probability and Bayes\' theorem',
math:`<p>\\(P(A \\mid B)\\) means "the probability of A, given that B happened." The key insight is that \\(P(\\text{positive} \\mid \\text{depression})\\) and \\(P(\\text{depression} \\mid \\text{positive})\\) are different numbers. Confusing them is the most common probability mistake in research and clinical practice.</p>
<p><b>Bayes' theorem</b> connects them:</p>
<div class="math-box" data-say="The probability of depression given a positive screen equals true positives divided by all positives: true positives plus false positives.">$$P(D \\mid +) = \\frac{P(+ \\mid D)\\,P(D)}{P(+ \\mid D)\\,P(D) + P(+ \\mid \\text{not } D)\\,P(\\text{not } D)}$$</div>
<p>With these numbers:</p>
<div class="math-box" data-say="With 5% prevalence, 90% sensitivity and 90% specificity, true positives are 0.045 of everyone and all positives are 0.140, so about 32% of positives are real.">$$P(D \\mid +) = \\frac{0.90 \\times 0.05}{0.90 \\times 0.05 + 0.10 \\times 0.95} = \\frac{0.045}{0.140} \\approx 0.32$$</div>
<p>Counting people is often easier than the formula: of 1,000 students, 50 have depression and 45 of them screen positive; 950 don't, and 95 of them screen positive anyway. So 45 of 140 positives are real.</p>
<h3>Basic rules</h3>
<ul class="steps"><li>Probabilities run from 0 to 1, and all possible outcomes sum to 1.</li><li>Independent events: \\(P(A \\text{ and } B) = P(A)\\,P(B)\\).</li><li>Either of two events: \\(P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)\\).</li></ul>`,
r:{code:String.raw`
prev <- 0.05; sens <- 0.90; spec <- 0.90

# Bayes' theorem
ppv <- (sens * prev) / (sens * prev + (1 - spec) * (1 - prev))
round(ppv, 3)

# Check it by simulating 100,000 students
set.seed(1)
n <- 100000
has_dep  <- runif(n) < prev
positive <- ifelse(has_dep, runif(n) < sens, runif(n) > spec)
round(mean(has_dep[positive]), 3)   # share of positives who truly have depression
`, expected:""},
task:'Screen only students a teacher has already referred, where the base rate is 30%. Change <code>prev</code> and rerun. How much does a positive screen mean now?',
symbols:[
[/(?<![A-Za-z\\])D(?![A-Za-z])/,'D','D: the student has depression'],
[/\+ \\mid|\\mid \+/,'+','+: the screening test is positive'],
[/(?<![A-Za-z\\])A(?![A-Za-z])/,'A','A: an event, such as "has the condition"'],
[/(?<![A-Za-z\\])B(?![A-Za-z])/,'B','B: another event, such as "tests positive"'],
],
terms:[['Probability','A number from 0 to 1 describing how likely an event is.'],['Conditional probability','The probability of A given that B happened, written P(A | B).'],['Base rate (prevalence)','How common a condition is in the group being considered.'],['Sensitivity','P(positive test | condition): how often a test catches true cases.'],['Specificity','P(negative test | no condition): how often a test clears people without the condition.'],['Positive predictive value','P(condition | positive test).']],
r2:{title:'Probabilities from the CRMHL survey: joint, marginal and conditional', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>Probabilities in research usually come from tables of counts. You'll turn condition × help-seeking into joint, marginal and conditional probabilities, check whether help-seeking is independent of condition, and then apply Bayes' theorem to a universal screening scenario in a school of 600 students.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
survey <- read.csv("school_survey.csv")
d <- survey |> filter(!is.na(sought_help))

# 1. A two-way table of counts
tab <- table(condition = d$condition, sought_help = d$sought_help)
addmargins(tab)

# 2. Joint probabilities: each cell divided by the total
round(prop.table(tab), 3)

# 3. Conditional probabilities: P(sought help | condition), row by row
round(prop.table(tab, margin = 1), 3)

# 4. Independence check: does P(A and B) equal P(A) x P(B)?
p_crmhl <- mean(d$condition == "CRMHL")
p_help  <- mean(d$sought_help == 1)
round(c(joint = mean(d$condition == "CRMHL" & d$sought_help == 1),
        if_independent = p_crmhl * p_help), 3)

# 5. Conditioning on a continuous variable: high vs low baseline stigma
d |>
  mutate(high_stigma = stigma_pre >= 3.5) |>
  group_by(high_stigma) |>
  summarise(n = n(), p_help = round(mean(sought_help), 3))

# 6. Bayes' theorem for a screener in a school of 600
screen <- function(prev, sens = 0.85, spec = 0.90, N = 600) {
  true_pos  <- N * prev * sens
  false_pos <- N * (1 - prev) * (1 - spec)
  c(prev = prev, true_pos = round(true_pos), false_pos = round(false_pos),
    PPV = round(true_pos / (true_pos + false_pos), 2))
}
rbind(screen(0.05), screen(0.15), screen(0.30))

# 7. Picture the conditional probabilities
library(ggplot2)
d |> group_by(condition) |>
  summarise(p = mean(sought_help), n = n(), se = sqrt(p * (1 - p) / n)) |>
  ggplot(aes(x = condition, y = p)) +
  geom_col(fill = "#7a5af0", width = 0.55) +
  geom_errorbar(aes(ymin = p - 1.96 * se, ymax = p + 1.96 * se), width = 0.12) +
  scale_y_continuous(labels = function(x) paste0(round(100 * x), "%"), limits = c(0, 0.5)) +
  labs(x = NULL, y = "P(sought help | condition)",
       title = "Conditional probability of seeking help, with 95% CIs") +
  theme_minimal(base_size = 14)
`, expected2:"", plots:[],
task:'Compute P(sought help | first-generation) and P(sought help | not first-generation) with <code>prop.table(table(d$first_gen, d$sought_help), 1)</code>. Is help-seeking independent of first-generation status?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const pr=R.pick([0.02,0.05,0.1,0.2,0.3]),se=R.pick([0.8,0.85,0.9,0.95]),sp=R.pick([0.8,0.85,0.9,0.95]),ppv=se*pr/(se*pr+(1-sp)*(1-pr));return{q:`<p>A depression screener has sensitivity ${se} and specificity ${sp}. In a school where ${Math.round(pr*100)}% of students have depression, what is the probability that a student who screens positive actually has depression (the PPV)? Give two decimals.</p>`,a:+ppv.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${ppv.toFixed(2)}.</b> \\(P(D\\mid +) = \\dfrac{${se} \\times ${pr}}{${se} \\times ${pr} + ${+(1-sp).toFixed(2)} \\times ${+(1-pr).toFixed(2)}} = \\dfrac{${+(se*pr).toFixed(4)}}{${+(se*pr).toFixed(4)} + ${+((1-sp)*(1-pr)).toFixed(4)}} = ${ppv.toFixed(2)}\\). With 1,000 students: ${Math.round(1000*pr*se)} true positives and ${Math.round(1000*(1-pr)*(1-sp))} false positives.`}}
 if(t===1){const a=R.int(20,80),b=R.int(100,200),c=R.int(30,90),dd=R.int(100,200),w=R.int(0,1);const p=w?a/(a+b):a/(a+c);return{q:`<p>Counts from a survey:</p><pre class="out">           sought help   did not
CRMHL           ${a}         ${b}
control         ${c}         ${dd}</pre><p>What is ${w?'P(sought help | CRMHL)':'P(CRMHL | sought help)'}? Give three decimals.</p>`,a:+p.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${p.toFixed(3)}.</b> ${w?`Condition on the CRMHL row: ${a}/(${a} + ${b}) = ${a}/${a+b}.`:`Condition on the "sought help" column: ${a}/(${a} + ${c}) = ${a}/${a+c}.`} The order of conditioning matters: P(A | B) and P(B | A) usually differ.`}}
 if(t===2){const pa=R.pick([0.2,0.3,0.4,0.5]),pb=R.pick([0.1,0.25,0.5,0.6]);return{q:`<p>Events A and B are <b>independent</b>, with P(A) = ${pa} and P(B) = ${pb}. What is P(A and B)?</p>`,a:+(pa*pb).toFixed(4),hint:'a decimal',tol:0.0006,sol:`<b>${+(pa*pb).toFixed(4)}.</b> For independent events, \\(P(A \\cap B) = P(A)P(B) = ${pa} \\times ${pb} = ${+(pa*pb).toFixed(4)}\\).`}}
 const pa=R.pick([0.3,0.4,0.5,0.6]),pb=R.pick([0.2,0.3,0.4]),pab=+(R.pick([0.5,0.8,1,1.2])*pa*pb).toFixed(3);return{q:`<p>P(A) = ${pa}, P(B) = ${pb} and P(A and B) = ${pab}. What is P(A or B)? Give three decimals.</p>`,a:+(pa+pb-pab).toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${(pa+pb-pab).toFixed(3)}.</b> The addition rule subtracts the overlap so it isn't counted twice: \\(P(A \\cup B) = ${pa} + ${pb} - ${pab} = ${(pa+pb-pab).toFixed(3)}\\).`};
},
chapterTitle:'Probability: the language of uncertainty',
chapter:`<p>Statistics is reasoning under uncertainty, and probability is its language. A p-value is a probability. A confidence level is a probability. When a screening tool flags a student, the question "how likely is it that this student is actually depressed?" is a probability question, and one that experts routinely get wrong. This chapter builds the rules you need from the ground up and ends with the most practically important of them, Bayes' theorem.</p>

<h3>What a probability is</h3>
<p>A <b>probability</b> is a number between 0 and 1 describing how likely an event is: 0 means impossible, 1 means certain. There are two main ways to interpret it. In the <b>frequentist</b> view, the probability of an event is the long-run proportion of times it happens if you repeat a process many times: a fair coin lands heads with probability 0.5 because, over thousands of flips, about half are heads. In the <b>Bayesian</b> view, a probability measures a degree of belief, which can apply to one-off events ("the probability that this program works"). Most of this course uses the frequentist view; Chapter 12.5 returns to the Bayesian one. The rules of probability are the same under both.</p>
<p>When outcomes are equally likely, a probability is a count: P(event) = (outcomes in the event) ÷ (all possible outcomes). In data, an estimated probability is a proportion: if 179 of 564 students sought help, the estimated probability is 179/564 ≈ 0.32.</p>

<p>Probabilities can come from <b>data</b> (179 of 564 students sought help), from <b>beliefs</b> (a counselor's judgment that a student is at risk), or from both. A clean way to pin down a belief is a bet. If someone will risk $50 to win $200 that a program fails, they're saying failure is four times as likely as success: the <b>odds</b> are 4 to 1. Odds convert to a probability with \\(P = O/(1+O)\\), so 4/(1 + 4) = 0.80. Markets and betting lines quantify beliefs this way every day, but a belief is only as good as the information behind it; crowds get carried away by hype.</p>

<h3>The basic rules</h3>
<ul class="steps">
<li><b>Complement rule:</b> the probability that A does <i>not</i> happen is \\(P(\\text{not } A) = 1 - P(A)\\).</li>
<li><b>Addition rule:</b> the probability that A <i>or</i> B happens (or both) is \\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\). The overlap is subtracted because adding P(A) and P(B) counts it twice. If A and B can't both happen (they're <b>mutually exclusive</b>), the overlap is 0.</li>
<li><b>Multiplication rule:</b> the probability that A <i>and</i> B both happen is \\(P(A \\cap B) = P(A) \\times P(B \\mid A)\\).</li>
</ul>

<h3>Conditional probability</h3>
<p>The vertical bar in \\(P(B \\mid A)\\) is read "given". A <b>conditional probability</b> is the probability of B when we restrict attention to cases where A is true:</p>
<p>\\(P(B \\mid A) = \\dfrac{P(A \\cap B)}{P(A)}\\)</p>
<p>In a table of counts, conditioning means looking at only one row or one column. If you want P(sought help | CRMHL), you take the CRMHL row and ask what fraction of it sought help. In R, <code>prop.table(tab, margin = 1)</code> computes row-conditional proportions and <code>margin = 2</code> computes column-conditional ones.</p>
<p>Almost every research question is a question about conditional probabilities or conditional means. "Does the program increase help-seeking?" asks whether P(help | CRMHL) is larger than P(help | control).</p>

<h3>The order matters</h3>
<p>The most common probability error is confusing \\(P(A \\mid B)\\) with \\(P(B \\mid A)\\). The probability that a student who has depression screens positive is not the probability that a student who screens positive has depression. The probability that a person is a basketball player given they're over 2 meters tall is very different from the probability that a basketball player is over 2 meters tall. This confusion, sometimes called the <b>prosecutor's fallacy</b>, also explains the most common misreading of p-values: a p-value is P(data this extreme | no effect), not P(no effect | data) (Chapter 6.1).</p>

<h3>Independence</h3>
<p>Events A and B are <b>independent</b> if knowing one tells you nothing about the other: \\(P(B \\mid A) = P(B)\\). Equivalently, \\(P(A \\cap B) = P(A)P(B)\\). If help-seeking were independent of condition, the proportion seeking help would be the same in both conditions, and the joint probability of "CRMHL and sought help" would equal the product of the two marginal probabilities. Comparing observed joint proportions with those expected under independence is exactly what the chi-square test does.</p>
<div class="warn"><b>Common mistake</b>Assuming independence when observations are clustered. Students in the same school share teachers, norms and neighborhoods, so their outcomes aren't independent. Many standard formulas assume independent observations; Chapter 12.1 shows what happens, and what to do, when they aren't.</div>

<h3>Bayes' theorem</h3>
<p>Combining the definition of conditional probability with the multiplication rule gives <b>Bayes' theorem</b>, which reverses a conditional probability:</p>
<p>\\(P(A \\mid B) = \\dfrac{P(B \\mid A)\\,P(A)}{P(B)}\\)</p>
<p>Its most important application in school mental health is universal screening. A screener has a <b>sensitivity</b>, P(positive | condition), and a <b>specificity</b>, P(negative | no condition). What a school counselor needs is the <b>positive predictive value</b> (PPV), P(condition | positive). Writing D for "has depression" and + for "screens positive", Bayes' theorem gives</p>
<p>\\(P(D \\mid +) = \\dfrac{P(+ \\mid D)\\,P(D)}{P(+ \\mid D)\\,P(D) + P(+ \\mid \\text{not } D)\\,P(\\text{not } D)}\\)</p>
<p>The denominator is the overall probability of a positive screen: true positives plus false positives.</p>
<div class="example"><b>Worked example</b>A screener has sensitivity 0.85 and specificity 0.90. In a school of 600 where 5% of students (30) have depression, it catches 0.85 × 30 ≈ 26 of them. It also incorrectly flags 10% of the 570 students without depression, 57 students. So 83 students screen positive and only 26 of them, about 31%, actually have depression. If the base rate is 30% instead, the PPV rises to about 78%. The same test means very different things in different populations.</div>

<h3>Base rates and natural frequencies</h3>
<p>The example shows why <b>base rates</b> (prevalence) dominate: when a condition is rare, even an accurate test produces more false positives than true positives, because the healthy group is so much bigger. People reliably neglect base rates and overestimate PPV, a bias documented in physicians as well as students. The cure is the strategy used in the example: translate probabilities into <b>natural frequencies</b> ("of 600 students, 30 have depression...") and count. It's also why a screener validated in a clinical sample, where the base rate is high, can perform much worse in a general school population.</p>
<div class="note"><b>Notation</b>\\(P(A \\cap B)\\) means "A and B" (the intersection); \\(P(A \\cup B)\\) means "A or B" (the union). \\(P(\\bar{A})\\) or \\(P(A^c)\\) means "not A". You'll see all of these in textbooks and articles.</div>

<div class="research"><b>In research</b>If a CRMHL school adds universal screening, the PPV determines how many students are referred for follow-up who don't need it, which costs counselor time and can itself be stigmatizing. Report sensitivity, specificity, PPV and NPV with confidence intervals, and the prevalence in your sample (the STARD guidelines). For equity, check whether a screener's sensitivity and specificity hold across language groups; a tool that misses depression more often in multilingual students would widen gaps in care.</div>

<div class="summary"><b>Summary</b><ul>
<li>A probability is between 0 and 1; in data it's estimated by a proportion.</li>
<li>Complement: 1 − P(A). Addition: P(A) + P(B) − P(A and B). Multiplication: P(A)P(B | A).</li>
<li>A conditional probability restricts attention to one row or column of a table.</li>
<li>P(A | B) and P(B | A) are different; confusing them is the prosecutor's fallacy.</li>
<li>Independence means P(A and B) = P(A)P(B); clustered data often violate it.</li>
<li>Bayes' theorem converts sensitivity and specificity into predictive value.</li>
<li>When a condition is rare, most positive screens are false positives; count with natural frequencies.</li></ul></div>`,
//@@story
story:{title:'Episode 8: The screening alarm', panels:[
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', pose:'clipboard', say:'Our new screening questionnaire catches 80% of students who are struggling.'},{who:'santos', x:240, mood:'happy', flip:true}]},
 {bg:'office', chars:[{who:'santos', x:85, mood:'worried', pose:'point', say:'Then if a student is flagged, they\'re 80% likely to be struggling, right?'},{who:'rivera', x:240, mood:'think', flip:true, say:'Not so fast.'}]},
 {bg:'class', board:'P(A | B) ≠ P(B | A)', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'Most students AREN\'T struggling. Even a few false alarms add up!'},{who:'mateo', x:240, mood:'surprised', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Always ask: out of how many? Base rates change everything.'}]}
]},
pictures:[
 {at:'The order matters</h3>', panel:{bg:'#eef3f8', alt:'A grid of 100 students: 10 struggling, 8 of them flagged, plus 9 false alarms among the 90 others.', prop:'<g>'+Array.from({length:100},function(_,i){var x=150+(i%10)*16,y=24+Math.floor(i/10)*17,c=i<8?"#e8643c":i<10?"#f4a261":i<19?"#7a5af0":"#cfd8dc";return '<circle cx="'+x+'" cy="'+y+'" r="6" fill="'+c+'"/>'}).join('')+'</g><text x="150" y="200" font-size="10" fill="#e8643c">● struggling &amp; flagged (8)</text><text x="150" y="214" font-size="10" fill="#7a5af0">● false alarm (9)</text><text x="150" y="228" font-size="10" fill="#f4a261">● struggling, missed (2)</text>', chars:[{who:'rivera', x:62, mood:'think', say:'17 flagged. Only 8 really struggling.', bx:72}]}, caption:'Natural frequencies: with 10 in 100 struggling, a flag means only about 47% chance of struggling.'},
 {at:'Independence</h3>', tip:'Read the bar in P(A | B) as "given." P(flagged | struggling) and P(struggling | flagged) are different questions.'}
],
challenges:[
 {title:'A conditional probability from data', who:'linh', mood:'excited', ask:'What\'s P(sought help | CRMHL school)?',
  task:'<p>"Given CRMHL" means: keep only CRMHL students, then take the share who sought help.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
p_help_crmhl <- mean(survey$sought_help[survey$condition == ___], na.rm = TRUE)
p_help_ctrl  <- mean(survey$sought_help[survey$condition == "control"], na.rm = TRUE)
round(c(CRMHL = p_help_crmhl, control = p_help_ctrl), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
p_help_crmhl <- mean(survey$sought_help[survey$condition == "CRMHL"], na.rm = TRUE)
p_help_ctrl  <- mean(survey$sought_help[survey$condition == "control"], na.rm = TRUE)
round(c(CRMHL = p_help_crmhl, control = p_help_ctrl), 3)
`, check:String.raw`
if (!exists("p_help_crmhl") || is.na(p_help_crmhl) || abs(p_help_crmhl - 110/283) > 1e-6) "Condition on condition == \"CRMHL\" (with quotes)." else TRUE
`, hint:'The condition labels are text: <code>"CRMHL"</code>.', win:'0.389 vs. 0.246: conditioning on the program changes the probability.'},
 {title:'Bayes and the screening flag', who:'santos', mood:'worried', ask:'So what IS the chance a flagged student is struggling?',
  task:'<p>10% of students are struggling. The screener flags 80% of them (sensitivity) and wrongly flags 10% of everyone else. Fill in Bayes\' theorem.</p>',
  starter:String.raw`
prev <- 0.10        # P(struggling)
sens <- 0.80        # P(flag | struggling)
false_alarm <- 0.10 # P(flag | not struggling)
p_flag <- sens * prev + false_alarm * (1 - prev)
p_struggle_given_flag <- (sens * ___) / p_flag
round(p_struggle_given_flag, 3)
`, solution:String.raw`
prev <- 0.10        # P(struggling)
sens <- 0.80        # P(flag | struggling)
false_alarm <- 0.10 # P(flag | not struggling)
p_flag <- sens * prev + false_alarm * (1 - prev)
p_struggle_given_flag <- (sens * prev) / p_flag
round(p_struggle_given_flag, 3)
`, check:String.raw`
if (!exists("p_struggle_given_flag") || abs(p_struggle_given_flag - 0.08/0.17) > 1e-9) "The numerator is P(flag | struggling) times P(struggling)." else TRUE
`, hint:'Bayes: P(B | A) × P(A) on top. P(A) here is the prevalence, <code>prev</code>.', win:'About 0.47. A flag is a reason to talk, not a diagnosis.'},
 {title:'Check Bayes by simulation', who:'mateo', mood:'think', ask:'I believe it when I see it. Simulate 100,000 students!',
  task:'<p>Simulate who is struggling and who gets flagged, then take the share struggling <i>among the flagged</i>.</p>',
  starter:String.raw`
set.seed(31)
n <- 100000
struggling <- runif(n) < 0.10
flagged <- ifelse(struggling, runif(n) < 0.80, runif(n) < 0.10)
sim_answer <- mean(struggling[___])
round(sim_answer, 3)
`, solution:String.raw`
set.seed(31)
n <- 100000
struggling <- runif(n) < 0.10
flagged <- ifelse(struggling, runif(n) < 0.80, runif(n) < 0.10)
sim_answer <- mean(struggling[flagged])
round(sim_answer, 3)
`, check:String.raw`
if (!exists("sim_answer") || abs(sim_answer - 0.47) > 0.02) "Keep only the flagged students: index struggling by flagged." else TRUE
`, hint:'Square brackets keep the elements where the condition is TRUE: <code>struggling[flagged]</code>.', win:'The simulation lands right on Bayes\' 0.47.'}
],
//@@end
//@@comic
comic:[{"cap": "The district buys a depression screener. Ms. Rivera reads the brochure.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "\"90% sensitive!\" So if a student screens positive, they're 90% likely to have depression?", "x": 85}, {"who": "linh", "mood": "worried", "say": "Let's check with probability.", "x": 240, "flip": true}]}, {"cap": "What a probability is.", "w": 2, "board": "<p>A number from 0 (impossible) to 1 (certain). <b>Frequentist</b>: the long-run proportion over many repeats. <b>Bayesian</b>: a degree of belief. Same rules either way. From data, it's a proportion: 179/564 ≈ 0.32 sought help.</p>", "bg": "#ffffff"}, {"cap": "Beliefs as bets.", "bg": "class", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "Risk $50 to win $200 that the program fails? You're saying odds of 4 to 1, so P = 4/(1 + 4) = 0.80.", "x": 160}]}, {"cap": "The basic rules.", "w": 2, "board": "<div class=\"math-box\">$$P(\\text{not } A) = 1 - P(A)$$</div>\n<div class=\"math-box\">$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$</div>\n<div class=\"math-box\">$$P(A \\cap B) = P(A)\\,P(B \\mid A)$$</div>\nSubtract the overlap, or you count it twice.", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Conditional probability: \"given.\"", "w": 2, "board": "<div class=\"math-box\">$$P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)}$$</div>\nIn a table, look at only one row. In R: prop.table(tab, margin = 1).", "bg": "#ffffff"}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "P(over 2 m | basketball player) is high...", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "surprised", "say": "But P(basketball player | over 2 m) is way lower! Order matters.", "x": 160}]}, {"cap": "Independence.", "w": 2, "board": "<div class=\"math-box\">$$P(B \\mid A) = P(B) \\iff P(A \\cap B) = P(A)\\,P(B)$$</div>\nStudents in the same school share teachers and norms, so they're NOT independent (Chapter 12.1).", "bg": "#ffffff"}, {"cap": "Bayes' theorem reverses the condition.", "w": 2, "board": "<div class=\"math-box\">$$P(D \\mid +) = \\frac{P(+ \\mid D)P(D)}{P(+ \\mid D)P(D) + P(+ \\mid \\text{not } D)P(\\text{not } D)}$$</div>\nSensitivity P(+|D) = 0.90, prevalence 5%, false-positive rate 0.10:\n<div class=\"math-box\">$$\\frac{0.90 \\times 0.05}{0.90 \\times 0.05 + 0.10 \\times 0.95} = \\frac{0.045}{0.140} \\approx 0.32$$</div>", "bg": "#ffffff"}, {"bg": "office", "w": 2, "sfx": "32%?!", "chars": [{"who": "rivera", "mood": "surprised", "say": "Only 32% of positives actually have depression?", "x": 160}]}, {"cap": "Count people instead.", "bg": "class", "boardText": "1,000 students", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "50 have depression; 45 screen positive. 950 don't; 95 screen positive anyway. 45 of 140 positives are real.", "x": 85}, {"who": "amara", "mood": "think", "say": "If 30% had depression, the same test's PPV would be much higher. Base rates dominate!", "x": 240, "flip": true}]}, {"pic": 1, "w": 2}, {"bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "So a positive screen means \"look closer,\" not \"diagnosis.\"", "x": 85}, {"who": "rivera", "mood": "smile", "say": "And a p-value is P(data | no effect), not P(no effect | data). Same trap!", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Always ask: probability of WHAT, given WHAT?", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'P(positive test | disease) is called the test\'s:',o:['Sensitivity','Specificity','Positive predictive value'],a:0,w:'Sensitivity is how often the test catches true cases. Positive predictive value is P(disease | positive).'},
 {q:'Holding the test the same, raising the base rate makes a positive result:',o:['Less trustworthy','More trustworthy','No different'],a:1,w:'With more true cases in the group, a larger share of positives are real.'},
 {q:'Two independent events each have probability 0.5. The chance both happen is:',o:['0.25','0.5','1'],a:0,w:'For independent events, multiply: 0.5 × 0.5 = 0.25.'}],
derive:`<p><b>Deriving Bayes' theorem in three lines.</b> Start from the definition of conditional probability:</p>
<div class="math-box" data-say="The probability of A given B is the probability that both happen, divided by the probability of B.">$$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$$</div>
<p>The same definition with the roles swapped gives \\(P(A \\cap B) = P(B \\mid A)\\,P(A)\\). Substitute it in:</p>
<div class="math-box" data-say="Bayes' theorem: the probability of A given B equals the probability of B given A, times the probability of A, divided by the probability of B.">$$P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}$$</div>
<p>Finally, expand the denominator with the <b>law of total probability</b>: B can happen either with A or without it.</p>
<div class="math-box" data-say="The law of total probability: B can happen with A or without A, so P(B) adds those two routes.">$$P(B) = P(B \\mid A)\\,P(A) + P(B \\mid \\neg A)\\,P(\\neg A)$$</div>
<p>With \\(A\\) = depression and \\(B\\) = positive screen, \\(P(B \\mid A)\\) is the sensitivity and \\(P(B \\mid \\neg A) = 1 - \\text{specificity}\\). That's the formula from the math section. Notice that the base rate \\(P(A)\\) appears in both numerator and denominator, which is exactly why it matters so much.</p>`,
defend:[
{q:`Your screening tool has 90% sensitivity and 90% specificity. Why can't you tell a parent their child has a 90% chance of depression after a positive screen?`,a:`90% is P(positive | depression), but the parent needs P(depression | positive). By Bayes' theorem that depends on the base rate. With 5% prevalence, only about 32% of positive screens are true cases, because most of the population doesn't have depression and 10% of them screen positive anyway. A positive screen means "needs a follow-up assessment," not a diagnosis.`},
{q:`When does a positive screen become more trustworthy?`,a:`When the base rate in the screened group is higher (for example, screening only referred students), or when specificity improves, since false positives come from the large group without the condition. Two-stage screening raises the base rate for the second test.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 3: "Probability crash course."',
next:['3.2 Discrete distributions: Bernoulli, binomial, Poisson','3-2-discrete-distributions.html']
});
