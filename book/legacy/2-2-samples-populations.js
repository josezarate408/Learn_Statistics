Lesson({
id:'2.2', level:2, topic:'Meet your data', title:'Samples, populations and bias',
question:'Does my sample look like the students I want to talk about?',
intro:`<p>You almost never measure everyone. You measure a <b>sample</b> and hope it represents the <b>population</b>. A big sample doesn't fix a badly chosen one. In this simulation, a district of 5,000 students has a true average sleep time that, in real life, you'd never know. You'll draw samples three ways and see which ones home in on the truth.</p>`,
predict:{q:'you invite all 5,000 students to wear a sleep tracker, and 400 volunteer. Students who sleep well are more willing to share their sleep data. The volunteers\' average sleep will be:',options:['Close to the district average, because 400 is a big sample','Too high, and a bigger sample won\'t fix it'],answer:1,
 go:'Pick a sampling method, then tap "Draw 30 samples." Each dot is one sample\'s mean. Try all three methods and change n.',
 reveal:'Self-selected volunteers overrepresent good sleepers, so every sample mean lands too high. Increasing n only makes the samples agree more tightly around the wrong answer. Random samples scatter around the truth, and the scatter shrinks as n grows.'},
lab(el,A){
 const st=A.state; st.n=st.n||40; st.m=st.m??0; let seed=st.seed||5, means=[];
 const r0=A.S.rng(77), N=5000, pop=[], school=[];
 for(let i=0;i<N;i++){const s=i%20, base=7.9+(s===3?-0.9:0)+(s<10?0.1:-0.1);pop.push(Math.max(4,Math.min(12,A.S.rnorm(r0,base,1.1))));school.push(s)}
 const mu=A.S.mean(pop);
 const methods=['Simple random sample','Volunteers (self-selected)','Convenience: one school'];
 const chips=A.div(el,'chips');
 const svg=A.svg(el,230,'Sample means from 30 samples compared with the true district mean');
 const set=A.stats(el,[{id:'avg',label:'Average of the 30 sample means',color:'var(--b)'},{id:'bias',label:'Bias (average minus truth)',color:'var(--bad)'},{id:'sp',label:'Spread of sample means (SD)'}]);
 const draw=w=>{const x=A.D.scale(6.4,9.2,24,w-14);let h=A.D.axis(x,6.4,9.2,0.4,200,w,'Sample mean sleep (hours)')+A.D.vline(x(mu),20,196,'var(--ink)','true mean (hidden in real life)',true,14);
  means.forEach((m,i)=>{h+=`<circle cx="${x(Math.max(6.4,Math.min(9.2,m)))}" cy="${40+(i%15)*10}" r="5" fill="${['var(--b)','var(--bad)','#d4a017'][st.m]}" opacity=".8"/>`});svg.innerHTML=h;};
 const re=A.resize(svg,draw);
 const drawOne=r=>{if(st.m===0){const idx=[];for(let i=0;i<st.n;i++)idx.push(Math.floor(r()*N));return idx.map(i=>pop[i])}
  if(st.m===1){const out=[];while(out.length<st.n){const i=Math.floor(r()*N),pv=1/(1+Math.exp(-(pop[i]-7.9)*1.6));if(r()<pv)out.push(pop[i])}return out}
  const s=3,ids=[];for(let i=s;i<N;i+=20)ids.push(i);return Array.from({length:st.n},()=>pop[ids[Math.floor(r()*ids.length)]]);};
 const run=()=>{const r=A.S.rng(seed*53+st.n*7+st.m);means=Array.from({length:30},()=>A.S.mean(drawOne(r)));
  const a=A.S.mean(means);set('avg',a.toFixed(2)+' h');set('bias',(a-mu>=0?'+':'')+(a-mu).toFixed(2)+' h');set('sp',A.S.sd(means).toFixed(3));re();
  chips.innerHTML=methods.map((m,i)=>`<button data-m="${i}" class="${i===st.m?'ok':''}">${m}</button>`).join('');
  chips.querySelectorAll('button').forEach(b=>b.onclick=()=>{st.m=+b.dataset.m;st.tried=st.tried||{};st.tried[st.m]=1;A.save();run()});
  st.tried=st.tried||{};st.tried[st.m]=1;A.save();if(Object.keys(st.tried).length>=3)A.done();};
 A.slider(el,{id:'n',label:'Sample size n',min:10,max:400,step:10,value:st.n,on:v=>{st.n=v;A.save();run()}});
 const b=A.div(el,'btns');A.button(b,'Draw 30 samples',()=>{seed++;st.seed=seed;run()},'primary');run();
},
mathTitle:'Sample versus population, in symbols',
math:`<p>The population has \\(N\\) members and a mean \\(\\mu\\) you can't see. Your sample has \\(n\\) members and a mean you compute:</p>
<div class="math-box" data-say="The sample mean x-bar is the sum of the n observed values divided by n.">$$\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i$$</div>
<p>A sampling method is <b>unbiased</b> if, averaged over all the samples it could produce, \\(\\bar{x}\\) equals \\(\\mu\\). In symbols, the expected value of the sample mean is the population mean:</p>
<div class="math-box" data-say="For a simple random sample, the expected value of x-bar equals mu.">$$E[\\bar{x}] = \\mu$$</div>
<p>The <b>bias</b> of a method is how far that long-run average misses:</p>
<div class="math-box" data-say="Bias is the expected value of the estimate minus the true value.">$$\\text{bias} = E[\\bar{x}] - \\mu$$</div>
<p>Random error (the spread of sample means) shrinks as \\(n\\) grows, roughly like \\(1/\\sqrt{n}\\). Bias does not shrink with \\(n\\) at all. Total error combines both, so a huge biased sample can be worse than a small random one.</p>`,
derive:`<p><b>Why a simple random sample is unbiased.</b> In a simple random sample, each draw is equally likely to be any of the \\(N\\) members, so each draw's expected value is the population average:</p>
<div class="math-box" data-say="The expected value of a single random draw is the average of all N population values, which is mu.">$$E[x_i] = \\frac{1}{N}\\sum_{j=1}^{N} y_j = \\mu$$</div>
<p>Expectation passes through sums and constants, so</p>
<div class="math-box" data-say="The expected sample mean equals one over n times the sum of n expectations, each equal to mu, which is mu.">$$E[\\bar{x}] = \\frac{1}{n}\\sum_{i=1}^{n}E[x_i] = \\frac{1}{n}\\cdot n\\mu = \\mu$$</div>
<p>With volunteers, the chance of being sampled depends on the value itself (good sleepers volunteer more). Then each draw's expected value is a <i>weighted</i> average that tilts toward high values, \\(E[x_i] = \\sum w_j y_j\\) with larger weights on larger \\(y_j\\), so \\(E[\\bar{x}] > \\mu\\) no matter how large \\(n\\) is.</p>`,
r:{code:String.raw`
set.seed(5)
# A simulated district of 5000 students (in real life you never see this)
pop <- pmin(12, pmax(4, rnorm(5000, 7.9, 1.1)))

# Method 1: simple random sample of 100
random_means <- replicate(1000, mean(sample(pop, 100)))

# Method 2: volunteers - better sleepers are more likely to opt in
p_volunteer <- plogis((pop - 7.9) * 1.6)
volunteer_means <- replicate(1000, mean(sample(pop, 100, prob = p_volunteer)))

round(c(truth = mean(pop),
        random_avg = mean(random_means), volunteer_avg = mean(volunteer_means)), 2)
round(c(random_sd = sd(random_means), volunteer_sd = sd(volunteer_means)), 3)
`, expected:""},
task:'Change both sample sizes from 100 to 1000. The volunteer means get more consistent, but do they get closer to the truth?',
terms:[['Population','Everyone you want to draw conclusions about, defined with clear boundaries.'],['Sample','The subset of the population you actually measure.'],['Census','Measuring every member of a population.'],['Simple random sample','Every member has the same chance of being chosen, like a lottery.'],['Bias','A systematic miss: the method\'s average answer differs from the truth.'],['Self-selection bias','Bias that arises when people choose whether to take part.']],
r2:{title:'Is the CRMHL sample representative, and who dropped out?', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>You can't check your sample against the population's true averages, but you can check what's knowable. First, compare the sample's makeup with the district's enrollment records (here, made-up percentages). Second, check <b>attrition</b>: 36 students have no post-test. If they differed at pre-test from the students who stayed, the post-test results describe a biased subset.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")

# 1. Sample makeup versus district enrollment records (hypothetical numbers)
district <- c(English = 0.38, Spanish = 0.30, Tagalog = 0.10, Vietnamese = 0.10, Other = 0.12)
sample_pct <- prop.table(table(survey$home_language))[names(district)]
round(rbind(district = district, sample = sample_pct), 3)

# 2. Attrition: did students missing the post-test differ at pre-test?
survey <- survey |> mutate(status = ifelse(is.na(stigma_post), "dropped", "completed"))
survey |> group_by(status) |>
  summarise(n = n(), stigma_pre = mean(stigma_pre), mhl_pre = mean(mhl_pre),
            sleep = mean(sleep_hrs), first_gen = mean(first_gen))
t.test(stigma_pre ~ status, data = survey)$p.value

ggplot(survey, aes(stigma_pre, fill = status)) +
  geom_density(alpha = 0.5) +
  labs(x = "Pre-program stigma (1-5)", y = "Density", fill = NULL,
       title = "Pre-test stigma for completers and dropouts") +
  theme_minimal()
`, expected2:"", plots:[],
task:'Which language groups are over- or underrepresented compared with the district? Then repeat the attrition check for <code>condition</code>: did more students drop out of one arm?'},
practice(R,S){
 const t=R.int(0,2);
 if(t===0){const items=[['Posting a link to a sleep survey on social media and analyzing whoever responds.','Self-selection'],['Surveying students in the one school where the researcher already works.','Convenience'],['Drawing student IDs at random from the full district roster.','Random'],['Asking only students who come to the counseling office.','Convenience'],['Letting teachers pick which students fill in the survey.','Selection by others']];const [s,a]=R.pick(items);const ch=['Random','Self-selection','Convenience','Selection by others'];return{q:`<p>What kind of sampling is this?</p><p><i>${s}</i></p>`,choices:ch,a:ch.indexOf(a),sol:`<b>${a}.</b> ${a==='Random'?'Everyone has an equal chance of selection, so the method is unbiased.':'People were not selected by a lottery, so the sample may differ systematically from the population.'}`}}
 if(t===1){const v=R.ints(R.int(5,7),5,10).map(x=>+(x+R.int(0,9)/10).toFixed(1)),m=S.mean(v);return{q:`<p>A random sample of students reported sleeping ${v.join(', ')} hours. What is \\(\\bar{x}\\)? Give two decimals.</p>`,a:+m.toFixed(2),tol:0.006,hint:'two decimals',sol:`<b>${m.toFixed(2)}.</b> Sum = ${S.sum(v).toFixed(1)}, n = ${v.length}, \\(\\bar{x}\\) = ${S.sum(v).toFixed(1)}/${v.length} = ${m.toFixed(2)}.`}}
 const avg=+(7.9+R.int(-5,9)/10).toFixed(1),tr=7.9;return{q:`<p>In a simulation where the true mean is 7.9 hours, a sampling method's sample means average ${avg} hours over thousands of samples. What is its bias in hours?</p>`,a:+(avg-tr).toFixed(1),tol:0.01,hint:'can be negative',sol:`<b>${(avg-tr).toFixed(1)}.</b> Bias = average estimate − truth = ${avg} − 7.9.`};
},
chapterTitle:'Samples, populations and the inevitability of bias',
chapter:`<p>Whenever you look at data, ask: <b>what larger thing does this represent?</b> The answer is your population, and the data are a sample of it. This framing applies to every dataset, not just formal experiments.</p>

<h3>Populations</h3>
<p>A <b>population</b> is the whole group you want to learn about, with boundaries that say who's in and who's out: all middle school students in a district, all 6th graders in California, all students who might ever take the CRMHL curriculum. Small populations can be measured completely in a <b>census</b>. Most populations are too large, too scattered or even hypothetical. "All students who might ever take this curriculum" includes students not yet born; no amount of data collection reaches them.</p>
<p>So a practical rule: <b>treat your data as a sample.</b> Even a dataset that seems complete, like every student in your school this year, is a sample of the students the conclusions are meant for: next year's students, other schools, other circumstances that could have happened. This site follows that rule everywhere. You compute sample statistics and never assume you know the population's values.</p>

<h3>Samples</h3>
<p>A <b>sample</b> is the subset you measure to learn about the population. Ideally it's a <b>simple random sample</b>, where every member has an equal chance of selection, like drawing names from a hat. Then the sample tends to resemble the population, and the math of Modules 4–6 tells you how far off it's likely to be.</p>
<p>Context matters too. A sleep survey given during exam week or over a holiday measures something different from one given in an ordinary week. When and where you sample is part of what the sample represents.</p>
<div class="example"><b>Worked example</b>A student wants the average sleep of the 64 people in her dorm and has 6 sleep trackers. She randomly picks 6 residents; they average 5.2 hours. That's a reasonable estimate for <i>her dorm</i>, though very uncertain with n = 6. It says nothing reliable about the whole campus, where dorms differ in noise, schedules and culture. To speak about the campus she'd need a random sample from the whole campus.</div>

<h3>Bias</h3>
<p><b>Bias</b> means the sample systematically misrepresents the population because some kinds of people are more likely to end up in it. Common routes:</p>
<ul>
<li><b>Self-selection:</b> people choose whether to participate. Students proud of their sleep opt in; those embarrassed opt out. In the simulation, volunteers ran more than half an hour too high.</li>
<li><b>Convenience:</b> you sample whoever is easiest to reach, such as one school, one class or one social media platform. Heavy social media users may sleep differently from everyone else.</li>
<li><b>Attrition:</b> people drop out between measurements. If dropouts differ, the people left are no longer representative.</li></ul>
<p>The most important lesson from the simulation: <b>a larger sample shrinks random error but not bias.</b> 400 biased volunteers give a precise wrong answer.</p>
<p>Bias can never be eliminated entirely. Even attempts to correct it, such as deliberately sampling more of an underrepresented group, involve the analyst's own choices. What you can do is sample as randomly as possible, describe exactly how the sample was obtained, check it against anything you do know about the population (like enrollment records), and limit your conclusions to the population the sample represents.</p>
<p>In the CRMHL R lab, the sample's language mix differs from the district's records, and you'll check whether the 36 students missing a post-test looked different at pre-test.</p>
<!--exp-->
<h3>The sampling frame</h3>
<p>You can only sample from a list you actually have. The <b>sampling frame</b> is that list: the district's enrollment roster, the school email list, the set of families who use the parent app. If the frame leaves people out, so will every sample drawn from it, however randomly. A survey sent through the parent app misses families without smartphones or with limited English; that's <b>undercoverage</b>, and it biases results before a single response comes in.</p>

<h3>Four ways to draw a probability sample</h3>
<p>In a <b>probability sample</b> every member of the frame has a known, nonzero chance of selection. That's what lets the formulas in Modules 4–6 work. There are four classic designs:</p>
<ul>
<li><b>Simple random sampling (SRS):</b> every possible set of n students is equally likely. In R, <code>sample(roster, 300)</code>.</li>
<li><b>Systematic sampling:</b> pick a random start, then every k-th name on the list. Easy by hand; risky if the list has a repeating pattern (every 10th name is a class president, say).</li>
<li><b>Stratified sampling:</b> split the population into groups that matter (strata), such as grades or language groups, and draw a random sample within each. It guarantees every group is represented and usually gives <i>more</i> precise estimates than an SRS of the same size.</li>
<li><b>Cluster sampling:</b> randomly pick whole groups (schools, classrooms), then measure everyone in them. Cheaper and often the only practical option in education, but less precise, because students in the same school resemble each other. The CRMHL study is clustered: 20 schools, about 30 students each. Chapter 12.1 shows how to analyze this correctly.</li>
</ul>
<p>Large surveys often combine these in a <b>multistage</b> design: sample districts, then schools within districts, then classrooms within schools.</p>

<div class="example"><b>Worked example: a stratified sample by grade</b> A district has 3,000 middle schoolers: 1,200 in 6th grade, 1,000 in 7th and 800 in 8th. You can survey 300. With <b>proportional allocation</b>, each grade gets the same share as in the population: 1,200/3,000 = 40%, so 120 sixth graders; 1,000/3,000 = 33.3%, so 100 seventh graders; 800/3,000 = 26.7%, so 80 eighth graders. Draw each group by simple random sampling. A plain SRS of 300 could, by bad luck, end up with only 60 eighth graders; stratifying rules that out.</div>

<h3>Nonresponse: the people who don't answer</h3>
<p>Even a perfect random sample turns into a self-selected one if many people don't respond. If 300 families are invited and 120 reply, the response rate is 40%, and the question becomes whether those 120 differ from the 180 who didn't. Families under stress, working night shifts or less comfortable with English are often less likely to respond, which is exactly the group a mental health study most needs. Report the response rate, compare responders with the frame on anything you know (grade, school, language), and follow up with nonresponders where you can.</p>

<div class="warn"><b>Common mistake</b> Confusing "random" with "haphazard." Interviewing whoever walks past the cafeteria door feels random, but it's a convenience sample: it over-represents students who eat in the cafeteria at that time. Random means a chance mechanism (a random number generator), not "I didn't pick anyone on purpose."</div>

<h3>Experiments versus observational studies</h3>
<p>Sampling decides <i>who</i> you study; design decides <i>what you can conclude</i>. In an <b>observational study</b> you measure people as they are. In an <b>experiment</b> you assign a treatment, ideally at random. Random <i>sampling</i> lets you generalize to the population; random <i>assignment</i> lets you make causal claims. The CRMHL trial randomly assigned schools to the program, which supports causal conclusions about the program's effect, but its schools weren't randomly sampled from the whole country, so generalizing beyond districts like these takes judgment (Chapters 9.1 and 12.4).</p>

<div class="summary"><b>Key points</b><ul><li>Define the population with clear boundaries; treat any dataset as a sample of it.</li><li>Random sampling is the main protection against bias.</li><li>Self-selection, convenience sampling and attrition create bias.</li><li>More data reduces random error but leaves bias untouched.</li><li>The sampling frame limits who can be sampled; gaps in it cause undercoverage.</li><li>Probability samples: simple random, systematic, stratified (more precise) and cluster (cheaper, less precise).</li><li>Nonresponse can turn a random sample into a self-selected one; report response rates.</li><li>Random sampling supports generalization; random assignment supports causal claims.</li></ul></div>`,
//@@story
story:{title:'Episode 4: The midnight survey', panels:[
 {bg:'hall', chars:[{who:'mateo', x:85, mood:'excited', pose:'phone', say:'I posted a sleep survey on the school app. 400 kids answered!'},{who:'linh', x:240, mood:'think', flip:true}]},
 {bg:'night', chars:[{who:'linh', x:85, mood:'think', pose:'chin', say:'Who answers a sleep survey at midnight?'},{who:'mateo', x:240, mood:'surprised', flip:true, say:'…Oh.'}]},
 {bg:'office', board:'', chars:[{who:'rivera', x:85, mood:'smile', say:'A big sample can still be biased. Who chose to answer?'},{who:'amara', x:240, mood:'think', flip:true, say:'The proud sleepers.'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'More data shrinks random noise. It does nothing to bias.'}]}
]},
pictures:[
 {at:'Large surveys often combine these', svg:(function(){ var T=['Simple random','Systematic (every 4th)','Stratified (by grade)','Cluster (whole schools)'], SRS=[3,7,12,18,21,26,30,35], STR=[1,6,13,17,24,28,33,36], g=['#8ecae6','#ffb703','#90be6d','#cdb4db'], s='<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif">'; for (var q=0;q<4;q++){ var ox=(q%2)*320+10, oy=Math.floor(q/2)*150+6; s+='<rect x="'+ox+'" y="'+oy+'" width="300" height="138" rx="10" fill="#f4f6fa" stroke="#ccd"/><text x="'+(ox+12)+'" y="'+(oy+20)+'" font-size="14" font-weight="700" fill="#223">'+T[q]+'</text>'; for (var k=0;k<40;k++){ var r=Math.floor(k/10), c=k%10, x=ox+24+c*27, y=oy+40+r*25; var col = q==2 ? g[r<2?0:(r<3?1:2)] : q==3 ? g[Math.floor(c/2.5)] : '#adb5bd'; var pick = q==0 ? SRS.indexOf(k)>=0 : q==1 ? k%4==2 : q==2 ? STR.indexOf(k)>=0 : Math.floor(c/2.5)==1; s+='<circle cx="'+x+'" cy="'+y+'" r="8" fill="'+col+'" stroke="'+(pick?'#d62828':'#fff')+'" stroke-width="'+(pick?3.5:1)+'"/>'; } if (q==3) s+='<rect x="'+(ox+77)+'" y="'+(oy+28)+'" width="64" height="102" rx="8" fill="none" stroke="#d62828" stroke-width="3" stroke-dasharray="6 4"/>'; } return s+'</svg>'; })(), caption:'Red rings are the students sampled. Colors in the lower panels are grades (stratified) or schools (cluster): stratified sampling takes some students from every group, cluster sampling takes everyone from a few groups.'},
 {at:'not "I didn\'t pick anyone on purpose."', panel:{bg:'hall', chars:[{who:'mateo', x:85, mood:'happy', pose:'clipboard', say:'I surveyed everyone at the cafeteria door. Totally random!'},{who:'amara', x:240, mood:'think', flip:true, say:'It\'s pizza day. You surveyed the pizza fans.'}]}, caption:'Haphazard is not random. Whoever is easy to reach is rarely a fair picture of everyone.'},
 {at:'that\'s <b>undercoverage</b>', tip:'Polling people about internet use by sending an online survey is a famous blunder. The people you most need to hear from never got the invitation.', mood:'think'},
 {at:'A big sample doesn',tip:'Treat every dataset as a sample, even "everyone in my school this year." Your conclusions are about students you haven\'t met yet.'},
 {at:'give a precise wrong answer.', panel:{bg:'#eef3f8', alt:'A scale tilted to one side, labeled volunteers, with more weight on the good sleepers side.', prop:'<path d="M200,200 L230,140 L260,200 Z" fill="#6c757d"/><g transform="rotate(-12 230 140)"><rect x="140" y="134" width="180" height="10" rx="4" fill="#495057"/><rect x="150" y="104" width="44" height="30" rx="4" fill="#2a9d8f"/><text x="172" y="124" text-anchor="middle" font-size="10" fill="#fff">8+ h</text><rect x="268" y="114" width="38" height="20" rx="4" fill="#e9c46a"/><text x="287" y="128" text-anchor="middle" font-size="10">5 h</text></g>', chars:[{who:'mateo', x:70, mood:'worried', say:'My 400 volunteers tipped the scale.', bx:110}]}, caption:'Self-selection tilts the sample. Adding more volunteers only tilts it more confidently.'}
],
challenges:[
 {title:'Draw a random sample', who:'rivera', mood:'smile', ask:'Let\'s do it right: pick 50 students completely at random.',
  task:'<p><code>sample(nrow(survey), k)</code> picks k random row numbers. Draw 50 and compute their mean sleep. Run it a few times: the answer wobbles around the full-sample mean of 7.91.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
rows <- sample(nrow(survey), ___)
my_sample <- survey[rows, ]
nrow(my_sample)
mean(my_sample$sleep_hrs)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
rows <- sample(nrow(survey), 50)
my_sample <- survey[rows, ]
nrow(my_sample)
mean(my_sample$sleep_hrs)
`, check:String.raw`
if (!exists("my_sample") || nrow(my_sample) != 50) "my_sample should have 50 rows." else TRUE
`, hint:'The blank is the number of students you want.', win:'Run it again: each random sample gives a slightly different mean. That wobble is random error, not bias.'},
 {title:'A biased "sample"', who:'mateo', mood:'worried', ask:'What if only students with lots of family support answered?',
  task:'<p>Keep only students with <code>family_support</code> of 4 or more, then compare their mean help-seeking intention with everyone\'s.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
supported <- survey[survey$family_support >= ___, ]
c(everyone = mean(survey$help_intent, na.rm = TRUE),
  supported_only = mean(supported$help_intent, na.rm = TRUE))
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
supported <- survey[survey$family_support >= 4, ]
c(everyone = mean(survey$help_intent, na.rm = TRUE),
  supported_only = mean(supported$help_intent, na.rm = TRUE))
`, check:String.raw`
if (!exists("supported") || nrow(supported) == 0 || min(supported$family_support) < 4 || min(supported$family_support) >= 5) "Keep students with family_support of 4 or more." else TRUE
`, hint:'The cutoff is 4.', win:'The supported students report stronger intentions. A survey that reached only them would overstate help-seeking for everyone.'},
 {title:'Who dropped out?', who:'linh', mood:'think', ask:'36 students have no post-test. Were they different at the start?',
  task:'<p>Flag students with a missing <code>stigma_post</code>, then compare their pre-test stigma with everyone else\'s.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
survey$dropped <- is.na(survey$___)
sum(survey$dropped)
tapply(survey$stigma_pre, survey$dropped, mean)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
survey$dropped <- is.na(survey$stigma_post)
sum(survey$dropped)
tapply(survey$stigma_pre, survey$dropped, mean)
`, check:String.raw`
if (!exists("survey") || is.null(survey$dropped) || sum(survey$dropped) != 36) "dropped should be TRUE for the 36 students missing stigma_post." else TRUE
`, hint:'The post-test stigma column is <code>stigma_post</code>.', win:'If the TRUE and FALSE means differ a lot, the students left at post-test are no longer a fair picture of everyone.'}
],
//@@end
//@@comic
comic:[{"cap": "Principal Santos wants to post a sleep survey on the school's social media.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "smile", "pose": "phone", "say": "Whoever answers, answers. Lots of data, fast!", "x": 85}, {"who": "linh", "mood": "worried", "say": "But who are we trying to learn about?", "x": 240, "flip": true}]}, {"cap": "Population and sample.", "w": 2, "board": "<b>Population</b>: the whole group you want to learn about, with clear boundaries (N members, mean μ you can't see). A <b>census</b> measures everyone.<br><b>Sample</b>: the subset you measure (n members, mean x̄ you compute).", "bg": "#ffffff"}, {"bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "Even \"every student in our school this year\" is a sample of the students our conclusions are for: next year's, other schools. Treat data as a sample.", "x": 160}]}, {"cap": "Simple random sampling.", "bg": "class", "boardText": "draw names from a hat", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "Every member has an equal chance. Then the sample tends to look like the population.", "x": 160}]}, {"pic": 0, "w": 2}, {"cap": "Unbiased, in symbols.", "w": 2, "board": "<div class=\"math-box\">$$\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i \\qquad E[\\bar{x}] = \\mu$$</div>\n<div class=\"math-box\">$$\\text{bias} = E[\\bar{x}] - \\mu$$</div>\nAveraged over every sample a method could produce, an unbiased method's x̄ lands on μ.", "bg": "#ffffff"}, {"cap": "Why random samples are unbiased.", "w": 2, "board": "<p>Each random draw is equally likely to be any member, so E[x<sub>i</sub>] = μ. Then\n<div class=\"math-box\">$$E[\\bar{x}] = \\frac{1}{n}\\sum E[x_i] = \\frac{1}{n}\\cdot n\\mu = \\mu$$</div></p>", "bg": "#ffffff"}, {"bg": "hall", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "What if good sleepers volunteer more?", "x": 160}]}, {"bg": "hall", "w": 1, "chars": [{"who": "linh", "mood": "surprised", "say": "Then each draw tilts toward high values, and E[x̄] > μ at ANY n.", "x": 160}]}, {"cap": "Routes to bias.", "w": 2, "board": "<ul><li><b>Self-selection</b>: volunteers ran over half an hour too high.</li><li><b>Convenience</b>: one school, one class, one platform.</li><li><b>Attrition</b>: dropouts differ from stayers.</li></ul>", "bg": "#ffffff"}, {"bg": "meeting", "w": 2, "sfx": "!!", "chars": [{"who": "santos", "mood": "surprised", "say": "So 400 volunteers would give...", "x": 85}, {"who": "rivera", "mood": "think", "say": "A precise WRONG answer. Random error shrinks like 1/√n. Bias doesn't shrink at all.", "x": 240, "flip": true}]}, {"pic": 1, "w": 2}, {"cap": "The dorm example.", "bg": "office", "w": 2, "chars": [{"who": "linh", "mood": "think", "say": "6 random residents of a 64-person dorm average 5.2 h. Fair for THAT dorm, if uncertain. It says nothing reliable about the campus.", "x": 160}]}, {"cap": "What you can do.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "pose": "clipboard", "say": "Sample as randomly as possible, describe exactly how, check against what you know (like enrollment records), and limit your conclusions to the population the sample represents.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "More data shrinks noise, never bias. How you sample matters more than how many!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'You double the size of a volunteer sample. Its bias:',o:['Halves','Stays about the same','Doubles'],a:1,w:'Bias comes from who gets in, not how many.'},
 {q:'Which is the best protection against sampling bias?',o:['A very large sample','Random selection from the whole population','Asking people to volunteer'],a:1,w:'Randomization gives everyone the same chance of being included.'},
 {q:'You have data on every student in your school this year. For conclusions about future students, treat it as:',o:['A population','A sample'],a:1,w:'Future students aren\'t in it, so it is a sample of the population you care about.'}],
defend:[
{q:'Your study recruited students whose parents returned consent forms. Is that a problem?',a:'Possibly. Families who return forms may differ in engagement, language or support, so the sample may not represent all students. I\'d compare participants with school enrollment records and restrict my conclusions to students similar to those who took part.'},
{q:'You had 600 students. Isn\'t that large enough to generalize?',a:'Sample size controls random error, not bias. Whether I can generalize depends on how the 600 were selected and how they compare with the target population. A large unrepresentative sample just gives a precise answer about the wrong group.'}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 2: "Samples and populations."',
next:['2.3 Mean, median, percentiles and mode','2-3-center.html']
});
