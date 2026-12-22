Lesson({
id:'1.2', level:1, topic:'Why statistics matters', title:'Noise, incentives and machine learning',
question:'If every published study found the program works, should you believe it works?',
intro:`<p>Statistics also protects you from bad statistics. Studies get funded by people who want a certain answer, and journals and headlines favor exciting results. In this simulation, 40 research teams each test a program with only a small real effect. Only the teams that find a "significant" result get published. You'll compare what the published record says with what is actually true.</p>`,
predict:{q:'the program\'s true effect is small. If you average only the published (significant) studies, the average effect will be:',options:['About right','Too small','Too large'],answer:2,
 go:'Tap "Run 40 studies" a few times. Gold dots are published; gray dots stay in the file drawer. Then change the sample size and the true effect.',
 reveal:'Small studies only reach significance when chance pushed their estimate far above the truth. Publishing only those results inflates the average effect, often by double or more. Bigger samples and publishing every result fix most of the problem.'},
lab(el,A){
 const st=A.state; st.n=st.n||20; st.d=st.d??0.2; let seed=st.seed||3, ests=[];
 const svg=A.svg(el,300,'Effect estimates from 40 studies; gold were significant and published');
 const set=A.stats(el,[{id:'pub',label:'Published',color:'var(--y, #c27400)'},{id:'mp',label:'Average published effect',color:'var(--bad)'},{id:'ma',label:'Average of all 40 studies',color:'var(--b)'}]);
 const draw=w=>{const x=A.D.scale(-1,1.5,24,w-14);let h=A.D.axis(x,-1,1.5,0.5,282,w,'Estimated effect (d)')+A.D.vline(x(st.d),10,278,'var(--ink)','true effect',true,12);
  ests.forEach((e,i)=>{const y=24+i*6.3;h+=`<circle cx="${x(Math.max(-1,Math.min(1.5,e.d)))}" cy="${y}" r="${e.sig?5:3.5}" fill="${e.sig?'#d4a017':'var(--mute)'}" opacity="${e.sig?1:.45}"/>`});svg.innerHTML=h;};
 const re=A.resize(svg,draw);
 const run=()=>{const r=A.S.rng(seed*131+st.n);ests=[];
  for(let k=0;k<40;k++){const a=A.S.rnorms(r,st.n,st.d,1),b=A.S.rnorms(r,st.n,0,1),w=A.S.welch(a,b);ests.push({d:A.S.mean(a)-A.S.mean(b),sig:w.p<0.05&&A.S.mean(a)>A.S.mean(b)})}
  const pub=ests.filter(e=>e.sig);set('pub',`${pub.length} of 40`);set('mp',pub.length?A.S.mean(pub.map(e=>e.d)).toFixed(2):'none');set('ma',A.S.mean(ests.map(e=>e.d)).toFixed(2));re();
  st.runs=(st.runs||0)+1;A.save();if(st.runs>=3)A.done();};
 A.slider(el,{id:'n',label:'Students per group',min:10,max:300,step:10,value:st.n,on:v=>{st.n=v;A.save();run()}});
 A.slider(el,{id:'d',label:'True effect d',min:0,max:0.8,step:0.05,value:st.d,fmt:v=>v.toFixed(2),on:v=>{st.d=v;A.save();run()}});
 const b=A.div(el,'btns');A.button(b,'Run 40 studies',()=>{seed++;st.seed=seed;run()},'primary');run();
},
mathTitle:'Odds, incentives and the winner\'s curse',
math:`<p>A study "succeeds" when its test statistic crosses a threshold. For two groups of \\(n\\) students, the estimate of the effect has standard error</p>
<div class="math-box" data-say="The standard error of a difference between two group means, each with n students and SD 1, is the square root of 2 over n.">$$SE = \\sqrt{\\frac{1}{n} + \\frac{1}{n}} = \\sqrt{\\frac{2}{n}}$$</div>
<p>To be significant, the estimate must be at least about \\(2 \\times SE\\) away from zero. With \\(n = 20\\), \\(SE = 0.32\\), so a published estimate has to be at least about 0.64, even if the true effect is 0.2. The filter guarantees the published number is too big. This is called the <b>winner's curse</b>, and it gets worse as samples get smaller.</p>
<h3>Odds, a language for belief</h3>
<p>People with money at stake often state beliefs as <b>odds</b>, the ratio of times something happens to times it doesn't. Odds of 4 to 1 against an outcome convert to a probability with</p>
<div class="math-box" data-say="The probability of an event equals its odds divided by one plus its odds.">$$P = \\frac{O}{1 + O} = \\frac{4}{1+4} = 0.80$$</div>
<p>You'll meet odds again in logistic regression (Module 8).</p>`,
r:{code:String.raw`
set.seed(2)
true_d <- 0.2
n <- 20
one_study <- function() {
  a <- rnorm(n, true_d, 1)
  b <- rnorm(n, 0, 1)
  c(est = mean(a) - mean(b), p = t.test(a, b)$p.value)
}
studies <- t(replicate(2000, one_study()))
published <- studies[studies[, "p"] < 0.05 & studies[, "est"] > 0, ]

mean(studies[, "p"] < 0.05)          # share of studies that "succeed"
round(mean(studies[, "est"]), 3)     # average of all studies: close to 0.2
round(mean(published[, "est"]), 3)   # average of published studies: inflated
`, expected:""},
task:'Change <code>n &lt;- 20</code> to <code>n &lt;- 200</code>. How much does the published average shrink toward the truth?',
terms:[['Publication bias','When studies with significant results are more likely to be published, so the published record overstates effects.'],['Winner\'s curse','Estimates that pass a significance filter are, on average, too large.'],['Cherry-picking','Reporting only the results that support a desired conclusion.'],['Odds','How often something happens relative to how often it doesn\'t, such as 4 to 1.'],['Machine learning','Methods focused on accurate prediction, often from complex models.'],['Explainability','How well people can understand why a model gives the answer it does.']],
r2:{title:'Cherry-picking subgroups in the CRMHL survey', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>The honest result is the program's effect on stigma for the whole sample. But imagine an analyst under pressure to find something striking. They split the students into many subgroups and test each one. Some subgroup results will look dramatic by chance. You'll run that search and see how much the estimates scatter.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")
d <- survey |> filter(!is.na(stigma_post))

# The honest headline: the whole sample
overall <- t.test(stigma_post ~ condition, data = d)
round(c(diff = unname(diff(rev(overall$estimate))), p = overall$p.value), 4)

# The fishing trip: grade x gender x language subgroups
sub <- d |> group_by(grade, gender, home_language) |>
  filter(sum(condition == "CRMHL") >= 4, sum(condition == "control") >= 4) |>
  summarise(n = n(),
            diff = mean(stigma_post[condition == "CRMHL"]) - mean(stigma_post[condition == "control"]),
            p = t.test(stigma_post ~ condition)$p.value, .groups = "drop") |>
  mutate(label = paste(grade, gender, home_language))
nrow(sub)                          # how many subgroups were tested
range(round(sub$diff, 2))          # the spread of subgroup "effects"
sum(sub$p < 0.05)                  # how many look significant

ggplot(sub, aes(diff, reorder(label, diff), colour = p < 0.05)) +
  geom_vline(xintercept = unname(diff(rev(overall$estimate))), linetype = 2) +
  geom_point(aes(size = n)) +
  scale_colour_manual(values = c("grey60", "#d4a017"), labels = c("p >= .05", "p < .05")) +
  labs(x = "CRMHL minus control, post-program stigma", y = NULL, colour = NULL, size = "n",
       title = "Subgroup effects scatter widely around the overall effect (dashed)") +
  theme_minimal() + theme(axis.text.y = element_text(size = 6))
`, expected2:"", plots:[],
task:'Find the subgroup with the most extreme difference. How many students is it based on? Would you trust a headline built on it?'},
practice(R,S){
 const t=R.int(0,2);
 if(t===0){const o=R.pick([1,2,3,4,9]),p=o/(1+o);return{q:`<p>A funder says the odds are ${o} to 1 that the program works. What probability is that? Give two decimals.</p>`,a:+p.toFixed(2),tol:0.006,hint:'between 0 and 1',sol:`<b>${p.toFixed(2)}.</b> \\(P = O/(1+O) = ${o}/${o+1}\\).`}}
 if(t===1){const n=R.pick([10,20,50,100,200]),se=Math.sqrt(2/n);return{q:`<p>Two groups of ${n} students, outcome SD 1. What is the standard error of the difference in means, \\(\\sqrt{2/n}\\)? Give three decimals.</p>`,a:+se.toFixed(3),tol:0.0015,hint:'three decimals',sol:`<b>${se.toFixed(3)}.</b> A study needs an estimate of roughly ${(2*se).toFixed(2)} to reach significance, whatever the true effect.`}}
 const s=R.pick([['A model that predicts which students will drop out, judged only by its accuracy on new students.',1],['Estimating how much family support relates to help-seeking, with a confidence interval.',0],['A neural network that flags risky messages; nobody can explain its rules.',1],['A regression whose coefficients are reported and interpreted in a paper.',0]]);
 return{q:`<p>Which mindset does this describe?</p><p><i>${s[0]}</i></p>`,choices:['Statistics: explain and quantify uncertainty','Machine learning: predict well'],a:s[1],sol:`<b>${s[1]?'Machine learning':'Statistics'}.</b> ${s[1]?'The focus is predictive performance, not explaining the relationship.':'The focus is understanding the relationship and how sure we are.'}`};
},
chapterTitle:'Reading past the headlines',
chapter:`<p>One month a headline says eggs harm your heart; a few weeks later another says they're fine. Statistical literacy lets you look past the claim to the <b>method</b>: Who was sampled? How big was the sample? Which variables were left out? Who paid for the study? Often the method is more revealing than the conclusion.</p>

<h3>Incentives shape results</h3>
<p>Results don't come from nowhere; people with goals produce them. A curriculum company that funds an evaluation of its own product hopes for good news. A researcher needs publications to keep a job. A nonprofit wants evidence for its cause. None of this means anyone is lying. But incentives quietly steer choices: which outcome to report, which students to drop as "outliers," which of several analyses to present. When results are disappointing, there's pressure to "re-examine" them until something works.</p>
<p>A useful habit: when a claim is convenient for the people making it, ask what other analyses they could have run and what they would have reported if the result had gone the other way.</p>

<h3>The file drawer</h3>
<p>Journals and media favor striking, significant results. Studies that find nothing often go unpublished, into the "file drawer." The simulation shows the consequence. When a program has a small real effect and samples are small, only studies that got lucky reach significance, and their estimates are much too big. A reader who sees only the published studies concludes the program is far more effective than it is.</p>
<div class="example"><b>Worked example</b>With a true effect of d = 0.2 and 20 students per group, only about 1 in 10 studies reaches significance, and those that do report an average effect around 0.7, more than three times the truth. With 200 per group, about half the studies succeed and the published average is about 0.28, much closer to the truth.</div>
<p>The same thing happens inside a single dataset. In the CRMHL R lab, testing the program in dozens of small subgroups produces estimates scattered widely around the overall effect. An analyst who reports only the most dramatic subgroup is cherry-picking, even if each test was done correctly. Module 9 returns to this as <b>p-hacking</b>.</p>

<h3>Statistics and machine learning</h3>
<p>Machine learning also fits models to data, and it borrows heavily from statistics; statisticians sometimes call it <b>statistical learning</b>. The difference is mostly one of emphasis:</p>
<ul>
<li><b>Statistics</b> aims to <i>understand</i>: which variables matter, how strongly, and how sure we are. Models are kept as simple as the question allows, and every choice should be explainable.</li>
<li><b>Machine learning</b> aims to <i>predict</i>: a model is judged by how accurately it predicts data it has never seen, even if nobody can explain how it works.</li>
</ul>
<p>Both views matter. Black-box models that performed well in testing have still discriminated against groups underrepresented in their training data. And some problems, such as recognizing images or language, have too many variables for classical statistics. Even then, statistics is how you check the outputs. Modules 7 and 8 use both mindsets: interpreting coefficients like a statistician and testing predictions on held-out data like a machine learning practitioner.</p>
<div class="summary"><b>Key points</b><ul><li>Look at how a study was done, not just what it claims; ask who benefits from the result.</li><li>Publishing only significant results inflates effects, especially with small samples (the winner's curse).</li><li>Searching many subgroups or analyses will find impressive results by chance.</li><li>Statistics emphasizes explanation and uncertainty; machine learning emphasizes prediction. Good analysts use both.</li></ul></div>`,
//@@story
story:{title:'Episode 2: Too good to be true?', panels:[
 {bg:'office', chars:[{who:'santos', x:85, mood:'excited', pose:'point', say:'A vendor study says programs like ours cut stigma IN HALF!'},{who:'rivera', x:245, mood:'think', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:90, mood:'think', pose:'chin', say:'Who paid for that study? And how many studies found nothing?'},{who:'santos', x:240, mood:'surprised', flip:true}]},
 {bg:'hall', chars:[{who:'mateo', x:85, mood:'surprised', say:'Wait, studies can just disappear?'},{who:'linh', x:240, mood:'worried', flip:true, say:'Into the file drawer. Nobody publishes "it didn\'t work."'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'If you only read the winners, every program looks like a winner.'}]}
]},
pictures:[
 {at:'and their estimates are much too big.', panel:{bg:'office', alt:'A filing cabinet overflowing with unpublished studies labeled p > .05.', prop:'<rect x="170" y="80" width="110" height="130" rx="6" fill="#8d99ae"/><rect x="180" y="95" width="90" height="34" rx="3" fill="#adb5bd"/><rect x="180" y="137" width="90" height="34" rx="3" fill="#adb5bd"/><rect x="215" y="108" width="20" height="6" rx="3" fill="#495057"/><rect x="215" y="150" width="20" height="6" rx="3" fill="#495057"/><path d="M185,95 l10,-30 l20,4 l-8,26 Z M205,95 l18,-34 l18,8 l-12,26 Z M230,95 l8,-26 l20,0 l-4,26 Z" fill="#fff" stroke="#999"/><text x="225" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#343a40">p &gt; .05</text>', chars:[{who:'amara', x:80, mood:'surprised', say:'So the drawer is full of "no effect" studies?', bx:110}]}, caption:'The file drawer: results that never see daylight make the published record look rosier than reality.'},
 {at:'Machine learning</b> aims to', tip:'Statistics asks <i>why</i> and <i>how sure</i>. Machine learning asks <i>how well can I predict</i>. You need both.'}
],
challenges:[
 {title:'Odds into probability', who:'santos', mood:'smile', ask:'The vendor says the odds are 4 to 1 that it works. What probability is that?',
  task:'<p>Probability = odds / (1 + odds). Fill in the blank.</p>',
  starter:String.raw`
odds <- 4
p <- odds / (___ + odds)
p
`, solution:String.raw`
odds <- 4
p <- odds / (1 + odds)
p
`, check:String.raw`
if (!exists("p") || abs(p - 0.8) > 1e-9) "p should be 4 / (1 + 4)." else TRUE
`, hint:'The formula is in the task: odds divided by one plus the odds.', win:'0.8. Now change odds to 1 (even odds). What probability do you get?'},
 {title:'Run 2,000 small studies', who:'linh', mood:'excited', ask:'Let\'s simulate studies of a program with a small real effect and see how many "succeed."',
  task:'<p>Each study compares two groups of 20 students; the true effect is 0.2. Count the share of studies with a p-value below 0.05.</p>',
  starter:String.raw`
set.seed(2)
one_study <- function() {
  a <- rnorm(20, 0.2, 1); b <- rnorm(20, 0, 1)
  c(est = mean(a) - mean(b), p = t.test(a, b)$p.value)
}
studies <- t(replicate(2000, one_study()))
share_sig <- mean(studies[, "p"] < ___)
share_sig
`, solution:String.raw`
set.seed(2)
one_study <- function() {
  a <- rnorm(20, 0.2, 1); b <- rnorm(20, 0, 1)
  c(est = mean(a) - mean(b), p = t.test(a, b)$p.value)
}
studies <- t(replicate(2000, one_study()))
share_sig <- mean(studies[, "p"] < 0.05)
share_sig
`, check:String.raw`
if (!exists("share_sig") || share_sig < 0.03 || share_sig > 0.2) "share_sig should be the share of p-values below 0.05 (about 0.1)." else TRUE
`, hint:'The usual significance cutoff is 0.05.', win:'Only about 1 study in 10 reaches significance, even though the program really works a little.'},
 {title:'What the journals print', who:'mateo', mood:'think', ask:'So if only the significant ones get published, what effect does a reader see?',
  task:'<p>The same 2,000 studies again. Average the estimates of the studies that were significant <i>and</i> positive, then compare with the true 0.2.</p>',
  starter:String.raw`
set.seed(2)
one_study <- function() {
  a <- rnorm(20, 0.2, 1); b <- rnorm(20, 0, 1)
  c(est = mean(a) - mean(b), p = t.test(a, b)$p.value)
}
studies <- t(replicate(2000, one_study()))
published <- studies[studies[, "p"] < 0.05 & studies[, "est"] > 0, ]
published_avg <- mean(published[, "___"])
round(c(truth = 0.2, all_studies = mean(studies[, "est"]), published = published_avg), 3)
`, solution:String.raw`
set.seed(2)
one_study <- function() {
  a <- rnorm(20, 0.2, 1); b <- rnorm(20, 0, 1)
  c(est = mean(a) - mean(b), p = t.test(a, b)$p.value)
}
studies <- t(replicate(2000, one_study()))
published <- studies[studies[, "p"] < 0.05 & studies[, "est"] > 0, ]
published_avg <- mean(published[, "est"])
round(c(truth = 0.2, all_studies = mean(studies[, "est"]), published = published_avg), 3)
`, check:String.raw`
if (!exists("studies")) "Run Challenge 2 first so studies exists." else if (!exists("published_avg") || is.na(published_avg) || published_avg < 0.4) "Average the est column of the published studies." else TRUE
`, hint:'The estimates are stored in the column named <code>"est"</code>.', win:'The published average is more than three times the truth: the winner\'s curse.'}
],
//@@end
//@@comic
comic:[{"cap": "Mateo reads a headline on his phone.", "bg": "hall", "w": 2, "chars": [{"who": "mateo", "pose": "phone", "mood": "surprised", "say": "\"Eggs harm your heart!\" Last month they said eggs were fine!", "x": 85}, {"who": "amara", "mood": "think", "say": "Don't just read the claim. Who was sampled? How many? Who paid for it?", "x": 240, "flip": true}]}, {"cap": "Incentives shape results.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "A curriculum company funds a study of its own product. Nobody has to lie. But which outcome gets reported, which students get dropped...", "x": 85}, {"who": "rivera", "mood": "worried", "say": "...and when results disappoint, there's pressure to \"re-examine\" until something works.", "x": 240, "flip": true}]}, {"pic": 0, "w": 2}, {"cap": "Why small studies that \"succeed\" exaggerate.", "w": 2, "board": "<p>Two groups of n, effect in SD units:\n<div class=\"math-box\">$$SE = \\sqrt{\\frac{1}{n} + \\frac{1}{n}} = \\sqrt{\\frac{2}{n}}$$</div>\nTo be significant, the estimate must be about 2 × SE from zero. n = 20: SE = 0.32, so it must reach about 0.64.</p>", "bg": "#ffffff"}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "surprised", "say": "But the true effect is only 0.2!", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "So only the lucky studies get published?", "x": 160}]}, {"cap": "The winner's curse.", "bg": "class", "boardText": "the file drawer", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "True d = 0.2, 20 per group: about 1 in 10 studies is significant, and they average about 0.7, more than three times the truth.", "x": 85}, {"who": "amara", "mood": "smile", "say": "With 200 per group, about half succeed and the published average is 0.28. Much closer!", "x": 240, "flip": true}]}, {"pic": 1, "w": 2}, {"cap": "The same trap inside one dataset.", "bg": "class", "w": 2, "chars": [{"who": "linh", "mood": "worried", "say": "Test the program in dozens of small subgroups and the estimates scatter widely. Report only the most dramatic one? Cherry-picking.", "x": 160}]}, {"cap": "Odds: a language for belief.", "w": 2, "board": "<div class=\"math-box\">$$P = \\frac{O}{1 + O} \\qquad \\text{4 to 1:}\\ \\ P = \\frac{4}{1 + 4} = 0.80$$</div>\nOdds compare how often something happens to how often it doesn't. They return in logistic regression (Module 8).", "bg": "#ffffff"}, {"cap": "Statistics and machine learning.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "Statistics aims to UNDERSTAND: which variables matter and how sure we are. Machine learning aims to PREDICT data it has never seen.", "x": 85}, {"who": "amara", "mood": "think", "say": "Black boxes that tested well have still discriminated against underrepresented groups. Statistics checks them.", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Look at the method, ask who benefits, and distrust small lucky studies.", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Small studies that reach significance tend to:',o:['Underestimate the true effect','Overestimate the true effect','Estimate it exactly'],a:1,w:'Only lucky, inflated estimates cross the threshold.'},
 {q:'Odds of 3 to 1 correspond to a probability of:',o:['0.33','0.67','0.75'],a:2,w:'3/(1+3) = 0.75.'},
 {q:'A model judged only by its accuracy on new data reflects which mindset?',o:['Machine learning','Classical statistics','Neither'],a:0,w:'Prediction performance is machine learning\'s main yardstick.'}],
defend:[
{q:'Ten published studies show the program works. Why are you still cautious?',a:'If null results weren\'t published, the ten studies are a filtered sample. Small studies only reach significance with inflated estimates, so the published average overstates the effect. I\'d look for preregistered or large studies, and for evidence of unpublished results.'},
{q:'Your subgroup analysis found a big effect for 7th-grade girls who speak Tagalog. Why not lead with it?',a:'I tested many subgroups, so some striking results are expected by chance. That subgroup is small, and the estimate is noisy. The overall effect is the trustworthy result; a subgroup finding is a hypothesis to test in new data.'}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 1: "Studies, navigating noise, and ethical problems" and "Statistics vs. machine learning."',
next:['2.1 What data are','2-1-data.html']
});
