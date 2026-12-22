Lesson({
id:'1.1', level:1, topic:'Why statistics matters', title:'What statistics does',
question:'How do a few hundred students tell us anything about thousands we never measured?',
intro:`<p>Statistics does two jobs. It <b>describes</b> the data you have, and it <b>infers</b> what is probably true about the larger group you didn't measure. Every study runs through four stages: hypothesize, gather data, fit a model, then test that model on data it hasn't seen. In this simulation you'll run all four, and you'll see why the last stage is the one that keeps you honest.</p>`,
predict:{q:'you fit a straight line to 8 students and it matches them well. When you use that line to predict 200 new students, its average error will be:',options:['Smaller than on the 8 students','About the same','Larger than on the 8 students'],answer:2,
 go:'Set the sample size, tap "Gather a new sample" a few times, and compare the two error numbers. Then raise the sample size.',
 reveal:'A model always looks better on the data it was fit to, because the line bends toward that sample\'s quirks. On new students the error is larger, and the gap is biggest for small samples. That\'s why stage 4, testing on unseen data, matters.'},
lab(el,A){
 const st=A.state; st.n=st.n||8; let seed=st.seed||1, fit=null, tr=[], te=[];
 const truth=x=>2.2+0.7*x, noise=1.0;
 const svg=A.svg(el,300,'Training sample (filled dots), new students (open dots), fitted line (solid) and true relationship (dashed)');
 const set=A.stats(el,[{id:'tr',label:'Average error on the sample',color:'var(--b)'},{id:'te',label:'Average error on 200 new students',color:'var(--bad)'},{id:'ln',label:'Fitted line'}]);
 const draw=w=>{const x=A.D.scale(1,5,30,w-14),y=v=>280-(v-1)*36;let h=A.D.axis(x,1,5,1,282,w,'Family support (1–5)');
  for(let v=2;v<=7;v++)h+=`<text x="4" y="${y(v)+4}" font-size="11" fill="var(--mute)">${v}</text>`;
  te.forEach(p=>h+=`<circle cx="${x(p[0])}" cy="${y(p[1])}" r="3" fill="none" stroke="var(--bad)" stroke-opacity=".45"/>`);
  tr.forEach(p=>h+=`<circle cx="${x(p[0])}" cy="${y(p[1])}" r="5" fill="var(--b)"/>`);
  h+=`<line x1="${x(1)}" y1="${y(truth(1))}" x2="${x(5)}" y2="${y(truth(5))}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 4"/>`;
  if(fit)h+=`<line x1="${x(1)}" y1="${y(fit.a+fit.b)}" x2="${x(5)}" y2="${y(fit.a+5*fit.b)}" stroke="var(--b)" stroke-width="3"/>`;
  svg.innerHTML=h;};
 const re=A.resize(svg,draw);
 const gen=(r,n)=>Array.from({length:n},()=>{const x=1+4*r();return[x,Math.max(1,Math.min(7,truth(x)+A.S.rnorm(r,0,noise)))]});
 const run=()=>{const r=A.S.rng(seed*97+st.n);tr=gen(r,st.n);te=gen(r,200);
  fit=A.S.lm(tr.map(p=>p[0]),tr.map(p=>p[1]));
  const err=d=>A.S.mean(d.map(p=>Math.abs(p[1]-(fit.a+fit.b*p[0]))));
  const e1=err(tr),e2=err(te);set('tr',e1.toFixed(2));set('te',e2.toFixed(2));set('ln',`ŷ = ${fit.a.toFixed(2)} + ${fit.b.toFixed(2)}x`);re();
  st.runs=(st.runs||0)+1;A.save();
  A.say(e2>e1?`The line looks ${((e2/e1-1)*100).toFixed(0)}% worse on new students than on the sample it was fit to.`:'This time the new students happened to fit about as well. Gather a few more samples.');
  if(st.runs>=4)A.done();};
 A.slider(el,{id:'n',label:'Sample size n',min:4,max:200,step:2,value:st.n,on:v=>{st.n=v;A.save();run()}});
 const b=A.div(el,'btns');A.button(b,'Gather a new sample',()=>{seed++;st.seed=seed;run()},'primary');run();
},
mathTitle:'The language of samples',
math:`<p>Statistics separates what you <b>computed</b> from what you <b>want to know</b>. Things computed from a sample are called <b>statistics</b> and get Latin letters; the unknown values for the whole population are called <b>parameters</b> and get Greek letters.</p>
<div class="math-box" data-say="The sample mean x-bar is our estimate of the unknown population mean mu.">$$\\bar{x} \\;\\longrightarrow\\; \\mu \\qquad s \\;\\longrightarrow\\; \\sigma \\qquad \\hat{p} \\;\\longrightarrow\\; p$$</div>
<p>Read the arrow as "estimates." You will always have \\(\\bar{x}\\), \\(s\\) and \\(\\hat{p}\\). You will never have \\(\\mu\\), \\(\\sigma\\) or \\(p\\); every method on this site is a way of saying how close your sample numbers are likely to be to them.</p>
<p>The size of your sample is \\(n\\). The size of the population, \\(N\\), is usually unknown or effectively infinite, and none of the methods here need it.</p>
<h3>Measuring a model's error</h3>
<p>In the simulation, the average error is the <b>mean absolute error</b>:</p>
<div class="math-box" data-say="Mean absolute error is the average, over n people, of the absolute distance between each actual value y and the model's prediction y-hat.">$$\\text{MAE} = \\frac{1}{n}\\sum_{i=1}^{n} \\lvert y_i - \\hat{y}_i \\rvert$$</div>
<p>\\(y_i\\) is what student \\(i\\) actually reported, \\(\\hat{y}_i\\) ("y-hat") is what the model predicted, and the bars mean "ignore the sign." An MAE of 0.8 means the model is off by 0.8 points on average.</p>`,
derive:`<p><b>Why a model looks better on its own sample.</b> The least-squares line is chosen to make the errors on the sample as small as possible. Call the true line's errors on the sample \\(e_i\\). Because the fitted line is the best possible line <i>for these points</i>, its errors are no larger than the true line's:</p>
<div class="math-box" data-say="The sum of squared residuals of the fitted line is at most the sum of squared errors of the true line, on the same sample.">$$\\sum (y_i - \\hat{y}_i)^2 \\;\\le\\; \\sum (y_i - y_i^{\\text{true}})^2$$</div>
<p>So on the sample, the fitted line beats even the truth. On new data the fitted line has no such advantage: it carries the true line's error <i>plus</i> its own estimation error. On average, the squared error on new data is larger by roughly a factor of \\((n+k)/(n-k)\\) for a model with \\(k\\) estimated numbers, which is huge when \\(n\\) is small and close to 1 when \\(n\\) is large. That is exactly what the simulation showed.</p>`,
r:{code:String.raw`
set.seed(1)
# Stage 1: hypothesis - more family support goes with more help-seeking intention
# Stage 2: gather a sample (simulated here)
n <- 8
support <- runif(n, 1, 5)
intent  <- 2.2 + 0.7 * support + rnorm(n, sd = 1)

# Stage 3: fit a model to the sample
fit <- lm(intent ~ support)
round(coef(fit), 2)

# Stage 4: test it on 200 new students it has never seen
new_support <- runif(200, 1, 5)
new_intent  <- 2.2 + 0.7 * new_support + rnorm(200, sd = 1)
pred <- predict(fit, newdata = data.frame(support = new_support))

mae_sample <- mean(abs(resid(fit)))
mae_new    <- mean(abs(new_intent - pred))
round(c(sample = mae_sample, new_students = mae_new), 2)
`, expected:""},
task:'Change <code>n &lt;- 8</code> to <code>n &lt;- 100</code> and run again. Do the two errors move closer together?',
terms:[['Descriptive statistics','Numbers and graphs that summarize the data you have.'],['Inferential statistics','Methods that use a sample to draw conclusions, with stated uncertainty, about a larger population.'],['Population','The whole group you want to know about.'],['Sample','The part of the population you actually measured.'],['Model','A simplified rule (like a straight line) that describes how variables relate.'],['Overfitting','When a model fits its own sample\'s quirks and predicts new data poorly.']],
r2:{title:'The four stages on the CRMHL survey', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>The CRMHL survey is a sample of 600 middle-school students from 20 schools. We'll run the four stages on one question: do students with more family support report stronger intentions to seek help? We fit the line on schools S01–S10 and test it on schools S11–S20, which the model never sees.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")

# Stage 1: hypothesis. Stage 2: the data we have (a sample)
d <- survey |> filter(!is.na(help_intent))
nrow(d)

# Describe: summary numbers for the sample
d |> summarise(mean_support = mean(family_support), mean_intent = mean(help_intent))

# Stage 3: fit on half of the schools
train <- d |> filter(school_id <= "S10")
test  <- d |> filter(school_id >  "S10")
fit <- lm(help_intent ~ family_support, data = train)
round(coef(fit), 3)

# Stage 4: test on the other half
pred <- predict(fit, newdata = test)
round(c(mae_train = mean(abs(resid(fit))), mae_test = mean(abs(test$help_intent - pred))), 3)

d$half <- ifelse(d$school_id <= "S10", "Fit (S01-S10)", "Test (S11-S20)")
ggplot(d, aes(family_support, help_intent, colour = half)) +
  geom_jitter(width = 0.05, height = 0.15, alpha = 0.5) +
  geom_abline(intercept = coef(fit)[1], slope = coef(fit)[2], linewidth = 1.2) +
  labs(x = "Family support (1-5)", y = "Help-seeking intention (1-7)", colour = NULL,
       title = "A line fit on ten schools, checked on ten others") +
  theme_minimal()
`, expected2:"", plots:[],
task:'With about 270 students in each half, the test error is barely larger than the training error. Change the training set to a single school (<code>filter(school_id == "S01")</code>) and compare the two errors again.'},
practice(R,S){
 const t=R.int(0,2);
 if(t===0){const items=[['The average sleep of the 600 surveyed students was 7.9 hours.',0],['Students at schools like these probably sleep about 7.9 hours on average.',1],['32% of surveyed students sought help.',0],['The program likely reduces stigma for middle schoolers in general.',1],['The median number of counselor visits in the sample was 0.',0],['Between 28% and 36% of all students like these would probably seek help.',1]];const [s,a]=R.pick(items);return{q:`<p>Is this statement descriptive or inferential?</p><p><i>"${s}"</i></p>`,choices:['Descriptive','Inferential'],a,sol:`<b>${a?'Inferential':'Descriptive'}.</b> ${a?'It makes a claim about students beyond the sample, so it needs a measure of uncertainty.':'It only summarizes the students who were measured.'}`}}
 if(t===1){const st=[['A researcher writes down that first-generation students may report more stigma.',0],['The team surveys 600 students in 20 schools.',1],['The analyst fits a line of help-seeking on family support.',2],['The fitted line is used to predict students from schools left out of the fit.',3]];const [s,a]=R.pick(st);return{q:`<p>Which stage of a statistical study is this?</p><p><i>${s}</i></p>`,choices:['1. Hypothesize','2. Gather data','3. Fit a model','4. Test and evaluate'],a,sol:`<b>${['Hypothesize','Gather data','Fit a model','Test and evaluate'][a]}.</b>`}}
 const y=R.ints(4,2,7),p=y.map(v=>+(v+(R.int(-15,15)/10)).toFixed(1)),m=S.mean(y.map((v,i)=>Math.abs(v-p[i])));
 return{q:`<p>Four new students reported intentions of ${y.join(', ')}. A model predicted ${p.join(', ')}. What is the mean absolute error? Give two decimals.</p>`,a:+m.toFixed(2),tol:0.011,hint:'two decimals',sol:`<b>${m.toFixed(2)}.</b> The absolute errors are ${y.map((v,i)=>Math.abs(v-p[i]).toFixed(1)).join(', ')}; their mean is ${m.toFixed(2)}.`};
},
chapterTitle:'Turning data into knowledge',
chapter:`<p>A school counselor wants to know whether a new mental health literacy curriculum works. She can't measure every middle schooler in the country, so she surveys 600 students in 20 schools. That decision, to learn about a large group by carefully measuring a smaller one, is the heart of statistics. Statistics describes patterns in data and uses a <b>sample</b> to draw conclusions about a larger <b>population</b>, with an honest statement of how uncertain those conclusions are.</p>

<h3>Two jobs: describing and inferring</h3>
<p><b>Descriptive statistics</b> summarize the data in hand: "the 600 students slept 7.9 hours on average" or "32% sought help." These are facts about the sample, and they're exactly true for it.</p>
<p><b>Inferential statistics</b> reach beyond the sample: "students like these probably sleep between 7.8 and 8.0 hours on average." Inference always carries uncertainty, because a different sample of 600 would have given slightly different numbers. Most of this site is about measuring that uncertainty.</p>
<div class="note"><b>The rule for this whole site:</b> you only ever have a sample. You never know the population's true mean or standard deviation. Every method you'll learn starts from sample numbers and says how far the truth might be from them.</div>

<h3>Who uses statistics?</h3>
<p>Nearly anyone who works with data: a school psychologist judging whether an intervention helped, a software engineer checking whether a new app layout changed clicks, a data scientist validating a prediction model, an engineer estimating how long a part lasts. The shared skill is <b>analytical proficiency</b>: knowing what the numbers can and can't tell you, and how sure you can be.</p>

<h3>The four stages of a statistical study</h3>
<p>Almost every analysis follows the same four stages:</p>
<ol>
<li><b>Hypothesize.</b> Start with a focused question. Out of endless possible variables, use subject knowledge to pick the ones that plausibly matter: "Does family support relate to students' intentions to seek help?"</li>
<li><b>Gather data.</b> Collect a sample that represents the population you care about (Module 2 covers how samples go wrong).</li>
<li><b>Fit a model.</b> Choose a simple description of the relationship, such as a straight line, and fit it to the sample.</li>
<li><b>Test and evaluate.</b> Check the model on data it hasn't seen, or quantify how much it might be wrong.</li>
</ol>
<p>Stage 4 is where most of the difficulty lives. Fitting a model is easy; any line can be drawn through points. Getting a model that <b>generalizes</b> to new people is hard. In the simulation, a line fit to 8 students looked better on those 8 than on 200 new ones, because it had bent toward the quirks of those particular 8.</p>
<div class="example"><b>Worked example</b>In the CRMHL R lab, a line fit to schools S01–S10 predicts help-seeking intention from family support. On those schools its average error is about 1.1 points on the 7-point scale. On schools S11–S20, which it never saw, the error is about the same. With roughly 270 students in each half the line is stable. Fit it to one school of 30 students and the gap grows.</div>
<p>Sometimes stages 1 and 2 swap: you get the data first and then look for patterns. That's called <b>data mining</b>. It can be useful, but patterns found this way need extra testing, because with enough variables, some patterns will appear by pure chance (Module 9 shows how this goes wrong).</p>

<h3>What to expect from these modules</h3>
<p>Modules 1–10 follow the arc of a friendly introductory course: meet your data and describe it (Module 2), reason about chance (Module 3), use the normal distribution and the central limit theorem (Module 4), build confidence intervals (Module 5), test hypotheses (Module 6), fit linear and logistic regression (Modules 7–8), and learn how statistics gets misused (Modules 9–10). Modules 11–12 go further. Every module uses R and the same CRMHL survey.</p>
<div class="summary"><b>Key points</b><ul><li>Statistics describes samples and infers, with stated uncertainty, about populations.</li><li>You work with sample statistics (\\(\\bar{x}, s, \\hat{p}\\)); the population parameters (\\(\\mu, \\sigma, p\\)) stay unknown.</li><li>Studies run through four stages: hypothesize, gather, fit, test.</li><li>A model always looks better on its own sample; testing on new data shows how well it generalizes.</li></ul></div>`,
//@@story
story:{title:'Episode 1: The question that started it all', panels:[
 {bg:'office', chars:[{who:'santos', x:85, mood:'worried', pose:'point', say:'The district paid for the CRMHL program. Does it work for ALL our middle schoolers?'},{who:'rivera', x:245, mood:'think', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:90, mood:'smile', say:'We can\'t survey every student. But we can survey 600 students in 20 schools.'},{who:'linh', x:240, mood:'excited', pose:'clipboard', flip:true, say:'So we study a sample!'}]},
 {bg:'class', board:'Hypothesize → Gather → Fit → Test', chars:[{who:'mateo', x:90, mood:'think', pose:'chin', say:'How can 600 kids tell you anything about thousands?'},{who:'amara', x:240, mood:'smile', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:90, mood:'happy', pose:'wave', say:'Hoot! That is exactly what statistics is for. Let\'s find out how.'},{who:'mateo', x:240, mood:'surprised', flip:true}], caption:'Meet the cast: Ms. Rivera (counselor), Principal Santos, Linh, Mateo, Amara, and Sigma the owl.'}
]},
pictures:[
 {at:'is the heart of statistics.', panel:{bg:'#fdf0e0', alt:'Ms. Rivera tastes one spoonful of soup from a big pot to decide if the whole pot needs salt.', prop:'<ellipse cx="215" cy="170" rx="70" ry="14" fill="#555"/><path d="M145,170 L155,232 L275,232 L285,170 Z" fill="#6b6b6b"/><ellipse cx="215" cy="170" rx="66" ry="11" fill="#e9a24a"/><path d="M190,150 q6,-14 0,-26 M215,146 q6,-14 0,-26 M240,150 q6,-14 0,-26" stroke="#bbb" stroke-width="3" fill="none"/><path d="M120,132 L200,166" stroke="#8d6e63" stroke-width="6" stroke-linecap="round"/><ellipse cx="118" cy="131" rx="12" ry="7" fill="#e9a24a" stroke="#8d6e63" stroke-width="3"/>', chars:[{who:'rivera', x:70, mood:'think', say:'One spoonful tells me about the whole pot, IF I stir first.', bx:130}]}, caption:'A sample is a spoonful. Stirring is random sampling: it makes every spoonful look like the pot.'},
 {at:'exactly true for it.', tip:'Descriptive statistics describe the spoonful. Inferential statistics guess about the pot, and always say how sure they are.'},
 {at:'Stage 4 is where most of the difficulty lives.', panel:{bg:'class', board:'error: 1.08 → 1.04', chars:[{who:'linh', x:85, mood:'excited', pose:'clipboard', say:'Our line works just as well on schools it never saw!'},{who:'santos', x:240, mood:'happy', flip:true, say:'Now THAT I can show the board.'}]}, caption:'Testing on new data is how you earn trust.'}
],
challenges:[
 {title:'Count the sample', who:'linh', mood:'excited', ask:'Can you load our survey and tell me how many students are in it?',
  task:'<p><code>nrow()</code> counts the rows of a data frame. Each row is one student. Replace <code>___</code> and run.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
n_students <- ___(survey)
n_students
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
n_students <- nrow(survey)
n_students
`, check:String.raw`
if (!exists("n_students")) "Store your answer in n_students." else if (!isTRUE(n_students == 600)) "n_students should count the rows. Which function counts rows?" else TRUE
`, hint:'The function name is in the instructions: it starts with <code>n</code> and counts rows.', win:'600 students: that is our sample. Remember, it is a spoonful, not the pot.'},
 {title:'Describe the spoonful', who:'mateo', mood:'think', ask:'Okay, so what\'s the average help-seeking intention in the sample?',
  task:'<p>Some students skipped the question, so the column has <code>NA</code> values. Tell <code>mean()</code> to remove them. Then predict: will the answer be closer to 1 or to 7?</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
avg_intent <- mean(survey$help_intent, na.rm = ___)
avg_intent
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
avg_intent <- mean(survey$help_intent, na.rm = TRUE)
avg_intent
`, check:String.raw`
if (!exists("avg_intent") || is.na(avg_intent)) "avg_intent is NA. Did you set na.rm to TRUE?" else if (abs(avg_intent - mean(read.csv("school_survey.csv")$help_intent, na.rm = TRUE)) > 1e-8) "That isn't the mean of help_intent." else TRUE
`, hint:'<code>na.rm</code> means "NA remove." It needs a logical value.', win:'That is a descriptive statistic: exactly true for these students.'},
 {title:'Fit on half, test on the other half', who:'santos', mood:'worried', ask:'Will your model work at schools it has never seen? Show me.',
  task:'<p>Fit help-seeking intention on <code>family_support</code> using schools S01–S10, then measure the average error on schools S11–S20. Fill in the predictor and the predictions.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
d <- survey[!is.na(survey$help_intent), ]
train <- d[d$school_id <= "S10", ]
test  <- d[d$school_id >  "S10", ]

fit <- lm(help_intent ~ ___, data = train)
pred <- predict(fit, newdata = test)
mae_test <- mean(abs(test$help_intent - ___))
round(mae_test, 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
d <- survey[!is.na(survey$help_intent), ]
train <- d[d$school_id <= "S10", ]
test  <- d[d$school_id >  "S10", ]

fit <- lm(help_intent ~ family_support, data = train)
pred <- predict(fit, newdata = test)
mae_test <- mean(abs(test$help_intent - pred))
round(mae_test, 3)
`, check:String.raw`
if (!exists("fit") || !("family_support" %in% names(coef(fit)))) "Use family_support as the predictor." else if (!exists("mae_test") || abs(mae_test - 1.042) > 0.01) "mae_test should compare the test students' actual values with pred." else TRUE
`, hint:'The predictor goes after the <code>~</code>. The predictions you just made are stored in <code>pred</code>.', win:'About 1.04 points of error on schools the model never saw, almost the same as on the training schools. Principal Santos is happy.'},
 {title:'See what happens with a tiny sample', who:'amara', mood:'surprised', ask:'What if we only had one school?',
  task:'<p>Change the training data to a single school, <code>"S01"</code>, and run again. Look at both errors: which one grows?</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
d <- survey[!is.na(survey$help_intent), ]
train <- d[d$school_id == ___, ]
test  <- d[d$school_id != "S01", ]
fit <- lm(help_intent ~ family_support, data = train)
c(train_error = mean(abs(resid(fit))),
  test_error  = mean(abs(test$help_intent - predict(fit, test))))
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
d <- survey[!is.na(survey$help_intent), ]
train <- d[d$school_id == "S01", ]
test  <- d[d$school_id != "S01", ]
fit <- lm(help_intent ~ family_support, data = train)
c(train_error = mean(abs(resid(fit))),
  test_error  = mean(abs(test$help_intent - predict(fit, test))))
`, check:String.raw`
if (!exists("train") || nrow(train) == 0 || !all(train$school_id == "S01")) "Train on school S01 only (remember the quotes)." else TRUE
`, hint:'School IDs are text, so they need quotes: <code>"S01"</code>.', win:'With only one school, the line fits its own students and does worse on everyone else. Small samples overfit.'}
],
//@@end
//@@comic
comic:[{"cap": "Ms. Rivera has a question she can't answer by looking.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "Does our new CRMHL curriculum lower stigma? I can't survey every middle schooler in the country.", "x": 85}, {"who": "linh", "mood": "excited", "say": "So we measure 600 students in 20 schools and learn about the rest from them?", "x": 240, "flip": true}]}, {"cap": "That's statistics.", "w": 2, "board": "<p>Describe patterns in a <b>sample</b>, and draw conclusions about a larger <b>population</b>, with an honest statement of uncertainty.</p>", "bg": "#ffffff"}, {"bg": "class", "w": 1, "chars": [{"who": "amara", "pose": "point", "say": "Descriptive: \"these 600 slept 7.9 h on average.\" Exactly true for the sample.", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "Inferential: \"students like these sleep 7.8 to 8.0 h.\" That's a guess with a margin!", "x": 160}]}, {"pic": 0, "w": 2}, {"cap": "Statistics estimate parameters.", "w": 2, "board": "<div class=\"math-box\">$$\\bar{x} \\longrightarrow \\mu \\qquad s \\longrightarrow \\sigma \\qquad \\hat{p} \\longrightarrow p$$</div>\nLatin letters: computed from your sample (you always have them). Greek letters: the unknown population values (you never do). n is your sample size; N, the population size, is usually unknown and not needed.", "bg": "#ffffff"}, {"bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "The rule for this whole site: you only ever have a sample.", "x": 160}]}, {"cap": "The four stages of a study.", "w": 2, "board": "<ol><li><b>Hypothesize</b>: a focused question.</li><li><b>Gather</b>: a sample that represents the population.</li><li><b>Fit a model</b>: e.g., a straight line.</li><li><b>Test and evaluate</b>: check it on data it hasn't seen.</li></ol>", "bg": "#ffffff"}, {"cap": "Stage 4 is the hard part.", "bg": "class", "boardText": "help-seeking ~ family support", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Any line fits its own points. A line fit to 8 students looked great on them... and worse on 200 new ones.", "x": 85}, {"who": "mateo", "mood": "surprised", "say": "It bent toward those 8 students' quirks!", "x": 240, "flip": true}]}, {"cap": "Measuring a model's error.", "w": 2, "board": "<div class=\"math-box\">$$\\text{MAE} = \\frac{1}{n}\\sum_{i=1}^{n} |y_i - \\hat{y}_i|$$</div>\ny<sub>i</sub> is what student i reported, ŷ<sub>i</sub> (\"y-hat\") is the prediction. MAE = 0.8 means off by 0.8 points on average.", "bg": "#ffffff"}, {"bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "smile", "say": "In our lab, a line fit to schools S01–S10 is off by about 1.1 points, and about the same on S11–S20, which it never saw.", "x": 85}, {"who": "linh", "mood": "happy", "say": "With about 270 students per half, it's stable. Fit to 30 students and the gap grows.", "x": 240, "flip": true}]}, {"cap": "Why the model always looks better at home.", "w": 2, "board": "<p>The fitted line minimizes errors on its sample, so it even beats the true line there:\n<div class=\"math-box\">$$\\sum (y_i - \\hat{y}_i)^2 \\le \\sum (y_i - y_i^{\\text{true}})^2$$</div>\nOn new data, squared error grows by roughly (n + k)/(n − k) for k estimated numbers: big when n is small.</p>", "bg": "#ffffff"}, {"pic": 1, "w": 2}, {"cap": "Data mining.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "Data first, question later? With enough variables, some patterns appear by pure chance. Those need extra testing.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Describe, infer, and always say how uncertain you are!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'"The 600 students in the survey slept 7.9 hours on average." This is:',o:['Descriptive','Inferential','A parameter'],a:0,w:'It summarizes the sample only.'},
 {q:'Which symbol is a population parameter you never get to see?',o:['x̄','μ','s'],a:1,w:'Greek letters mark unknown population values.'},
 {q:'Why test a model on data it wasn\'t fit to?',o:['It makes the model fit better','Fit on its own sample overstates how well it predicts new cases','It is required by R'],a:1,w:'The fitted model has adapted to its own sample\'s noise.'}],
defend:[
{q:'Your survey has 600 students. Why can\'t you just report their averages as the truth about middle schoolers?',a:'The averages are exact for these 600 students, but another sample would give different numbers. To speak about students in general I need inferential methods that state how far the population values are likely to be from my sample values, and the sample must represent that population.'},
{q:'Why did you check your model on held-out schools?',a:'A model always fits its own data better than new data because it partly fits noise. Testing on schools it never saw estimates how well it will work for new students, which is what matters in practice.'}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 1: "Who can benefit from learning statistics?" and "The general idea of statistics."',
next:['1.2 Noise, incentives and machine learning','1-2-noise-incentives.html']
});
