Lesson({
id:'9.3', level:9, topic:'Statistics done wrong', title:'P-hacking',
question:'If I try enough analyses, will I always find something "significant"?',
intro:`<p><b>P-hacking</b> means trying analysis after analysis and reporting the ones that cross p &lt; 0.05. Each choice can look reasonable on its own: another outcome, a subgroup, a few more participants. Together they turn a 5% false-positive rate into something much larger. In this simulation the program has <b>no effect at all</b>. You control the researcher's flexibility and count how often a "significant" result appears anyway.</p>`,
predict:{q:'the program does nothing. A researcher measures 5 outcomes and reports whichever one reaches p < 0.05. How often will they find a "significant" effect?',options:['About 5% of the time','About 23% of the time'],answer:1,
 go:'Set outcomes to 5 with the other options off and tap "Run 500 studies." Then turn on subgroups and optional stopping.',
 reveal:'Each outcome has a 5% chance of a false positive, so the chance that at least one of 5 does is 1 − 0.95⁵ ≈ 23%. Adding subgroups and "collect more data until it\'s significant" pushes the rate past 40%. None of these studies found anything real.'},
lab(el,A){
 const st=A.state; st.k=st.k||1; st.sub=st.sub||0; st.stop=st.stop||0; let seed=st.seed||4, tot=0, hits=0, hist=[];
 const chips=A.div(el,'chips');
 const svg=A.svg(el,150,'Running false-positive rate across studies');
 const set=A.stats(el,[{id:'fpr',label:'Studies with a "significant" result',color:'var(--bad)'},{id:'tests',label:'Tests tried per study'}]);
 const draw=w=>{const x=A.D.scale(0,Math.max(1,hist.length-1),24,w-14),y=v=>120-v*200;let h=A.D.axis(x,0,Math.max(1,hist.length-1),Math.max(1,Math.round(hist.length/5)),122,w,'study number')+`<line x1="24" y1="${y(0.05)}" x2="${w-14}" y2="${y(0.05)}" stroke="var(--g)" stroke-dasharray="5 4"/><text x="${w-16}" y="${y(0.05)-4}" text-anchor="end" font-size="11" fill="var(--g)">5% promised</text>`;
  if(hist.length>1)h+=`<path d="M${hist.map((v,i)=>x(i)+','+y(Math.min(0.55,v))).join(' L')}" fill="none" stroke="var(--bad)" stroke-width="2.5"/>`;svg.innerHTML=h;};
 const re=A.resize(svg,draw);
 const study=r=>{const N=st.stop?60:30,start=st.stop?20:30;const g=[],a=[],b=[];for(let i=0;i<N;i++){g.push(r()<0.5);a.push(Array.from({length:st.k},()=>A.S.rnorm(r)));b.push(Array.from({length:st.k},()=>A.S.rnorm(r)))}
  for(let n=start;n<=N;n+=10){for(let j=0;j<st.k;j++){const sets=st.sub?[[0,n,null],[0,n,true],[0,n,false]]:[[0,n,null]];for(const [s0,s1,gg] of sets){const xa=[],xb=[];for(let i=s0;i<s1;i++){if(gg===null||g[i]===gg){xa.push(a[i][j]);xb.push(b[i][j])}}if(xa.length>4&&A.S.welch(xa,xb).p<0.05)return true}}}return false;};
 const run=()=>{const r=A.S.rng(seed*13+st.k*7+st.sub*3+st.stop);for(let i=0;i<500;i++){tot++;if(study(r))hits++;hist.push(hits/tot)}
  set('fpr',`${hits} of ${tot} (${(100*hits/tot).toFixed(1)}%)`);set('tests',String(st.k*(st.sub?3:1)*(st.stop?5:1))+' (at most)');re();st.runs=(st.runs||0)+1;A.save();if(st.runs>=3&&(st.sub||st.stop))A.done();};
 const reset=()=>{tot=hits=0;hist=[];};
 const opts=()=>{chips.innerHTML=[['sub','Also test boys and girls separately'],['stop','Add 10 per group and retest until significant']].map(([k,l])=>`<button data-k="${k}" class="${st[k]?'ok':''}">${l}</button>`).join('');
  chips.querySelectorAll('button').forEach(b=>b.onclick=()=>{st[b.dataset.k]=st[b.dataset.k]?0:1;A.save();opts();reset();run()});};
 A.slider(el,{id:'k',label:'Outcomes measured',min:1,max:10,value:st.k,on:v=>{st.k=v;A.save();reset();run()}});
 const b=A.div(el,'btns');A.button(b,'Run 500 studies',()=>{seed++;st.seed=seed;run()},'primary');opts();run();
},
mathTitle:'How flexibility inflates false positives',
math:`<p>With one test at \\(\\alpha = 0.05\\), a study with no real effect has a 5% chance of a false positive. With \\(k\\) independent tests and "report anything significant," the chance of at least one is</p>
<div class="math-box" data-say="The familywise false-positive rate with k independent tests is 1 minus 0.95 to the power k.">$$P(\\text{at least one } p < 0.05) = 1 - (1 - 0.05)^{k}$$</div>
<table><tr><th>k tests</th><th>1</th><th>3</th><th>5</th><th>10</th><th>20</th></tr><tr><td>False-positive rate</td><td>5%</td><td>14%</td><td>23%</td><td>40%</td><td>64%</td></tr></table>
<p>Real analysis choices aren't fully independent (the same students appear in every subgroup test, and peeking reuses earlier data), so the exact rate differs, but it always climbs. Simulation is the honest way to measure it.</p>
<h3>Corrections</h3>
<p>If several tests are planned, adjust for them. The <b>Bonferroni</b> correction tests each at \\(\\alpha/k\\); <b>Holm</b>'s method is uniformly more powerful and still controls the familywise rate. In R: <code>p.adjust(p, method = "holm")</code>. The <b>false discovery rate</b> (<code>method = "BH"</code>) instead controls the expected share of false findings among those declared significant (Chapter 6.5).</p>
<p>Corrections only work for tests you report. The real protection against p-hacking is deciding the analysis before seeing the data.</p>`,
derive:`<p><b>Why "keep collecting until significant" guarantees a false positive eventually.</b> Under \\(H_0\\), the running test statistic after \\(n\\) observations behaves like a random walk scaled by \\(\\sqrt{n}\\). A classic result (the law of the iterated logarithm) says such a walk crosses any fixed boundary like \\(\\pm 1.96\\) infinitely often as \\(n\\) grows. So a researcher who checks after every batch and stops at the first \\(p < 0.05\\) will, with enough patience, reach "significance" with probability approaching 1.</p>
<p>With a limit of 5 looks the inflation is smaller but still large: in the simulation, peeking alone roughly doubles to triples the false-positive rate. Methods for planned interim looks (group-sequential designs) use stricter cutoffs at each look so the overall rate stays at 5%.</p>`,
r:{code:String.raw`
set.seed(93)
# One "study": two groups of 30, 5 outcomes, NO real effect anywhere
one_study <- function(k = 5) {
  p <- replicate(k, t.test(rnorm(30), rnorm(30))$p.value)
  c(any_sig = any(p < 0.05), any_sig_holm = any(p.adjust(p, "holm") < 0.05))
}
res <- replicate(2000, one_study())
rowMeans(res)                  # false-positive rate, raw vs Holm-corrected

# The formula for independent tests
round(1 - 0.95^c(1, 3, 5, 10, 20), 3)
`, expected:""},
task:'Change <code>k = 5</code> to <code>k = 20</code> in <code>one_study()</code>. How often does an honest correction still protect you?',
terms:[['P-hacking','Trying analyses until one reaches p < 0.05 and reporting that one.'],['Texas sharpshooter fallacy','Drawing the target around wherever the shot landed: finding a pattern first, then claiming you predicted it.'],['Garden of forking paths','The many reasonable analysis choices that, taken together, let chance findings through.'],['HARKing','Hypothesizing After the Results are Known.'],['Preregistration','Recording the hypotheses and analysis plan before seeing the data.'],['Holdout data','Data set aside, unseen, to test a finding discovered in the rest.']],
r2:{title:'Fishing in the CRMHL data with a fake treatment', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>You'll assign each school a <i>fake</i> treatment by coin flip, so any "effect" is pure chance, and then go fishing: 8 outcomes, overall and within each grade. Count the significant results, correct them with Holm's method, and then check whether the best "finding" replicates in held-out data.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")
set.seed(5)
fake <- data.frame(school_id = sprintf("S%02d", 1:20), fake_tx = sample(rep(c("A", "B"), 10)))
d <- survey |> left_join(fake, by = "school_id")

outcomes <- c("stigma_post", "mhl_post", "help_intent", "sleep_hrs", "counselor_visits",
              "family_support", "stig1", "stig2")
subsets <- list(all = d, grade6 = subset(d, grade == 6), grade7 = subset(d, grade == 7),
                grade8 = subset(d, grade == 8))
res <- expand.grid(outcome = outcomes, subset = names(subsets), stringsAsFactors = FALSE)
res$p <- mapply(function(o, s) t.test(subsets[[s]][[o]] ~ subsets[[s]]$fake_tx)$p.value,
                res$outcome, res$subset)
nrow(res)                                    # number of tests tried
sum(res$p < 0.05)                            # "discoveries" from a fake treatment
res[res$p < 0.05, ] |> mutate(p = round(p, 4))
sum(p.adjust(res$p, method = "holm") < 0.05) # after Holm's correction

ggplot(res, aes(-log10(p), reorder(paste(outcome, subset), -log10(p)), colour = p < 0.05)) +
  geom_point(size = 2) + geom_vline(xintercept = -log10(0.05), linetype = 2) +
  scale_colour_manual(values = c("grey60", "#c27400"), labels = c("p >= .05", "p < .05")) +
  labs(x = "-log10(p): further right = smaller p", y = NULL, colour = NULL,
       title = "32 tests of a treatment that does nothing") +
  theme_minimal() + theme(axis.text.y = element_text(size = 6))

# Holdout check: does the smallest-p "finding" replicate in a fresh fake assignment?
best <- res[which.min(res$p), ]
best
fake2 <- data.frame(school_id = sprintf("S%02d", 1:20), fake_tx = sample(rep(c("A", "B"), 10)))
d2 <- survey |> left_join(fake2, by = "school_id")
s2 <- if (best$subset == "all") d2 else subset(d2, grade == as.integer(sub("grade", "", best$subset)))
round(t.test(s2[[best$outcome]] ~ s2$fake_tx)$p.value, 4)
`, expected2:"", plots:[],
task:'Change the seed in <code>set.seed(5)</code> and rerun. How many "discoveries" do you get each time? Does any survive Holm\'s correction?'},
practice(R,S){
 const t=R.int(0,2);
 if(t===0){const k=R.int(2,15),v=1-Math.pow(0.95,k);return{q:`<p>A researcher runs ${k} independent tests of a program with no effect and reports any p &lt; 0.05. What is the chance of at least one false positive? Three decimals.</p>`,a:+v.toFixed(3),tol:0.0015,hint:'three decimals',sol:`<b>${v.toFixed(3)}.</b> 1 − 0.95<sup>${k}</sup>.`}}
 if(t===1){const k=R.pick([4,5,8,10,20]),v=0.05/k;return{q:`<p>With a Bonferroni correction for ${k} tests at α = 0.05, what cutoff must each p-value beat? Four decimals.</p>`,a:+v.toFixed(4),tol:0.00006,hint:'four decimals',sol:`<b>${v.toFixed(4)}.</b> α/k = 0.05/${k}.`}}
 const items=[['The analysis plan was posted online before data collection.','Protects'],['After seeing the data, the team dropped two outcomes that "didn\'t work" from the paper.','P-hacking'],['A pattern found in 2024 data is tested on 2025 data that nobody looked at.','Protects'],['Participants were added in batches until p dipped below 0.05.','P-hacking'],['The introduction was rewritten so the subgroup that worked looks like the original hypothesis.','P-hacking']];const [s,a]=R.pick(items);return{q:`<p><i>${s}</i></p><p>Does this protect against p-hacking or is it p-hacking?</p>`,choices:['Protects','P-hacking'],a:a==='Protects'?0:1,sol:`<b>${a}.</b>`};
},
chapterTitle:'P-hacking: torturing data until it confesses',
chapter:`<p>Imagine someone fires a rifle at the side of a barn without aiming, then paints a bullseye around the hole and invites friends to admire the perfect shot. The chance of hitting that exact spot was tiny, but some spot was going to be hit. This is the <b>Texas sharpshooter fallacy</b>: finding something unlikely after the fact and treating it as meaningful. Lotteries work the same way: any particular winner was unlikely, yet someone wins every week. The skill is predicting the winner in advance, not noticing that there was one.</p>

<h3>What p-hacking is</h3>
<p><b>P-hacking</b> is cherry-picking data, variables or models to get a low p-value. It rarely feels like cheating. Each step seems sensible: "stigma didn't change, but let's check literacy"; "maybe it only works for 7th graders"; "those two students look like outliers"; "let's add the control variables"; "the result is close, let's collect another class." Each choice is a fork in the road, and with enough forks, chance alone produces significant results. Statisticians call this the <b>garden of forking paths</b>.</p>
<div class="example"><b>Worked example</b>In the R lab, each school is assigned a fake treatment by coin flip, so there is nothing to find. Testing 8 outcomes overall and within each grade gives 32 tests, and two come out "significant," including help-seeking intention among 8th graders (p = 0.004). Written up as "the program raised 8th graders\' intentions to seek help," it would look like a real finding. After Holm's correction for 32 tests, none survives; and in a fresh fake assignment, the best "finding" disappears.</div>

<h3>The forms it takes</h3>
<ul><li><b>Multiple outcomes or subgroups</b>, reporting only those that worked.</li>
<li><b>Optional stopping</b>: checking the p-value as data arrive and stopping when it dips below 0.05.</li>
<li><b>Flexible exclusions and transformations</b>: dropping "outliers," changing the outcome's scoring, adding or removing covariates until it works.</li>
<li><b>Model torturing</b>: in machine learning, trying many models, features and settings on the same test set until the score looks great.</li>
<li><b>HARKing</b>: rewriting the hypothesis after the results so the surprising subgroup looks predicted.</li></ul>
<p>The simulation measured the cost: with no real effect, 5 outcomes give about a 23% false-positive rate; add subgroups and optional stopping and it passes 40%.</p>

<h3>Defenses</h3>
<ul><li><b>Preregister.</b> Write down the hypotheses, outcomes, exclusions and analysis before seeing the data, and publish the plan. Deviations aren't forbidden, but they must be reported as exploratory.</li>
<li><b>Hold out data.</b> Explore freely in one part of the data; confirm in a part you haven't touched. Machine learning's train/test split (Chapter 8.2) is this idea.</li>
<li><b>Correct for multiple tests</b> you report (Chapter 6.5), and report all of them, not only the significant ones.</li>
<li><b>Replicate.</b> A real effect shows up again in new data; a chance one usually doesn't.</li>
<li><b>Watch yourself.</b> The best defense is noticing when you're hunting for a result you want, stepping back, and being willing to abandon an approach.</li></ul>
<div class="summary"><b>Key points</b><ul><li>Unlikely things happen by chance; finding one after the fact isn't evidence.</li><li>Each extra outcome, subgroup, exclusion or peek raises the false-positive rate: 1 − 0.95ᵏ for k independent tests.</li><li>Preregistration, holdout data, multiple-testing corrections and replication keep analyses honest.</li><li>Report everything you tried, and label exploratory findings as exploratory.</li></ul></div>`,
//@@story
story:{title:'Episode 31: The sharpshooter', panels:[
 {bg:'#eaf4e4', prop:'<rect x="170" y="40" width="130" height="150" fill="#b5651d"/><circle cx="235" cy="110" r="36" fill="#fff"/><circle cx="235" cy="110" r="24" fill="#e63946"/><circle cx="235" cy="110" r="12" fill="#fff"/><circle cx="235" cy="110" r="4" fill="#222"/>', chars:[{who:'mateo', x:85, mood:'excited', say:'Bullseye! Every single shot!'}], alt:'Mateo proudly shows a barn with a bullseye painted around a bullet hole.'},
 {bg:'#eaf4e4', prop:'<rect x="170" y="40" width="130" height="150" fill="#b5651d"/><circle cx="235" cy="110" r="4" fill="#222"/><path d="M235,70 v-20" stroke="#e63946" stroke-width="6"/><rect x="226" y="20" width="18" height="34" rx="3" fill="#888"/>', chars:[{who:'amara', x:85, mood:'surprised', say:'Wait… you painted the target AFTER you shot?!'}], alt:'Amara catches Mateo painting the target after shooting.'},
 {bg:'office', board:'', chars:[{who:'rivera', x:85, mood:'think', say:'Testing outcome after outcome until one "works" is the same trick.'},{who:'linh', x:240, mood:'excited', flip:true, pose:'clipboard', say:'P-hacking!'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Paint the target first: preregister your plan.'}]}
]},
pictures:[
 {at:'The forms it takes</h3>', svg:'<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A path splitting into many forks, with one lucky path ending at p less than 0.05."><rect width="320" height="160" fill="#f3f7ff"/><path d="M20,80 L80,80 M80,80 L130,40 M80,80 L130,80 M80,80 L130,120 M130,40 L180,25 M130,40 L180,55 M130,80 L180,70 M130,80 L180,95 M130,120 L180,110 M130,120 L180,140" stroke="#999" stroke-width="3" fill="none"/><path d="M180,55 L240,50" stroke="#c27400" stroke-width="4"/><circle cx="252" cy="50" r="14" fill="#c27400"/><text x="252" y="54" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">p&lt;.05</text><text x="80" y="72" text-anchor="middle" font-size="9">outcome?</text><text x="130" y="32" text-anchor="middle" font-size="9">subgroup?</text><text x="180" y="18" text-anchor="middle" font-size="9">outliers?</text><text x="300" y="100" text-anchor="end" font-size="11" fill="#555">only this path</text><text x="300" y="114" text-anchor="end" font-size="11" fill="#555">gets reported</text></svg>', caption:'The garden of forking paths: each choice looks reasonable, and together they let chance through.'},
 {at:'Defenses</h3>', tip:'Report everything you tried. If you explored, say so, and test the finding on new data.'}
],
challenges:[
 {title:'Go fishing with a fake treatment', who:'mateo', mood:'excited', ask:'Assign a fake treatment by coin flip and go looking for effects.',
  task:'<p>There is nothing to find. Test 8 outcomes overall and within each grade (32 tests), and count how many come out "significant" anyway.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
set.seed(5)
fake <- sample(rep(c("A", "B"), 10))
names(fake) <- sprintf("S%02d", 1:20)
survey$fake_tx <- fake[survey$school_id]
outcomes <- c("stigma_post", "mhl_post", "help_intent", "sleep_hrs",
              "counselor_visits", "family_support", "stig1", "stig2")
tests <- expand.grid(outcome = outcomes, grade = c("all", "6", "7", "8"), stringsAsFactors = FALSE)
tests$p <- mapply(function(o, g) {
  s <- if (g == "all") survey else survey[survey$grade == as.integer(g), ]
  t.test(s[[o]] ~ s$fake_tx)$p.value }, tests$outcome, tests$grade)
nrow(tests)
n_found <- sum(tests$p < ___)
n_found
tests[tests$p < 0.05, ]
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
set.seed(5)
fake <- sample(rep(c("A", "B"), 10))
names(fake) <- sprintf("S%02d", 1:20)
survey$fake_tx <- fake[survey$school_id]
outcomes <- c("stigma_post", "mhl_post", "help_intent", "sleep_hrs",
              "counselor_visits", "family_support", "stig1", "stig2")
tests <- expand.grid(outcome = outcomes, grade = c("all", "6", "7", "8"), stringsAsFactors = FALSE)
tests$p <- mapply(function(o, g) {
  s <- if (g == "all") survey else survey[survey$grade == as.integer(g), ]
  t.test(s[[o]] ~ s$fake_tx)$p.value }, tests$outcome, tests$grade)
nrow(tests)
n_found <- sum(tests$p < 0.05)
n_found
tests[tests$p < 0.05, ]
`, check:String.raw`
if (!exists("n_found") || !exists("tests") || n_found != sum(tests$p < 0.05) || n_found == 0) "Count p-values below 0.05." else TRUE
`, hint:'The cutoff: 0.05.', win:'Two "discoveries" from a treatment that does nothing. Change the seed and rerun: they keep popping up.'},
 {title:'The familywise rate', who:'linh', mood:'think', ask:'With k independent tests of nothing, what is the chance of at least one false alarm?',
  task:'<p>1 − 0.95ᵏ for k = 1, 5, 10, 20.</p>',
  starter:String.raw`
k <- c(1, 5, 10, 20)
fwer <- 1 - 0.95^___
round(rbind(k = k, chance_of_a_false_alarm = fwer), 3)
`, solution:String.raw`
k <- c(1, 5, 10, 20)
fwer <- 1 - 0.95^k
round(rbind(k = k, chance_of_a_false_alarm = fwer), 3)
`, check:String.raw`
if (!exists("fwer") || length(fwer) != 4 || abs(fwer[4] - (1 - 0.95^20)) > 1e-12) "Raise 0.95 to the power k." else TRUE
`, hint:'The exponent is <code>k</code>.', win:'At 20 tests, a 64% chance of at least one false alarm.'},
 {title:'Optional stopping', who:'rivera', mood:'worried', ask:'What if a researcher keeps adding students until p < 0.05?',
  task:'<p>Simulate studies of NO effect that check after every 10 students per group, up to 100, and stop at the first p &lt; 0.05.</p>',
  starter:String.raw`
set.seed(12)
peek_study <- function() {
  a <- rnorm(100); b <- rnorm(100)
  for (n in seq(10, 100, by = ___)) if (t.test(a[1:n], b[1:n])$p.value < 0.05) return(TRUE)
  FALSE
}
false_pos <- mean(replicate(2000, peek_study()))
round(false_pos, 3)
`, solution:String.raw`
set.seed(12)
peek_study <- function() {
  a <- rnorm(100); b <- rnorm(100)
  for (n in seq(10, 100, by = 10)) if (t.test(a[1:n], b[1:n])$p.value < 0.05) return(TRUE)
  FALSE
}
false_pos <- mean(replicate(2000, peek_study()))
round(false_pos, 3)
`, check:String.raw`
if (!exists("false_pos") || false_pos < 0.1 || false_pos > 0.3) "Check every 10 students: by = 10." else TRUE
`, hint:'Peek every 10 students.', win:'About 1 in 5 null studies "succeeds": four times the promised 5%.'}
],
//@@end
//@@comic
comic:[{"cap": "Mateo tells a story about his uncle in Texas.", "bg": "hall", "w": 2, "chars": [{"who": "mateo", "mood": "smile", "say": "He fired at the barn without aiming, then painted a bullseye around the hole. \"Perfect shot!\"", "x": 85}, {"who": "amara", "mood": "think", "say": "The exact spot was unlikely, but SOME spot was going to get hit.", "x": 240, "flip": true}]}, {"cap": "The Texas sharpshooter fallacy.", "w": 2, "board": "<p>Finding something unlikely after the fact and treating it as meaningful. Someone wins the lottery every week; the skill is predicting the winner in advance.</p>", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "What p-hacking looks like.", "bg": "office", "w": 2, "chars": [{"who": "linh", "mood": "worried", "say": "\"Stigma didn't change, but check literacy.\" \"Maybe only 7th graders.\" \"Drop those two outliers.\" \"Collect one more class...\"", "x": 85}, {"who": "rivera", "mood": "think", "say": "Each fork seems sensible. With enough forks, chance alone produces significance: the garden of forking paths.", "x": 240, "flip": true}]}, {"cap": "Every extra test raises the false-positive rate.", "w": 2, "board": "<div class=\"math-box\">$$P(\\text{at least one } p < .05) = 1 - 0.95^{k}$$</div>\n<table class=\"mtable\"><tr><th>k</th><td>1</td><td>3</td><td>5</td><td>10</td><td>20</td></tr><tr><th>rate</th><td>5%</td><td>14%</td><td>23%</td><td>40%</td><td>64%</td></tr></table>\nReal choices aren't independent, so simulate to measure it, but it always climbs.", "bg": "#ffffff"}, {"cap": "The lab: nothing to find.", "bg": "class", "boardText": "coin-flip 'treatment'", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "8 outcomes × overall and 3 grades = 32 tests. Two \"significant,\" like 8th graders' intentions, p = 0.004!", "x": 85}, {"who": "amara", "mood": "surprised", "say": "After Holm's correction for 32 tests, none survives. A fresh coin flip, and it vanishes.", "x": 240, "flip": true}]}, {"cap": "The forms it takes.", "w": 2, "board": "<ul><li>Many outcomes or subgroups, report the winners</li><li><b>Optional stopping</b>: peek, stop at p &lt; .05</li><li>Flexible exclusions, transformations, covariates</li><li><b>Model torturing</b>: retry on the same test set</li><li><b>HARKing</b>: hypothesizing after results are known</li></ul>", "bg": "#ffffff"}, {"cap": "Why peeking breaks everything.", "w": 2, "board": "<p>Under H₀ the running test statistic is like a random walk. It crosses ±1.96 infinitely often as n grows (the law of the iterated logarithm). Keep collecting until significant and you'll get there. Even 5 peeks roughly doubles to triples the rate.</p>", "bg": "#ffffff"}, {"bg": "class", "w": 2, "sfx": "40%+", "chars": [{"who": "mateo", "mood": "surprised", "say": "5 outcomes: about 23%. Add subgroups and peeking: past 40%!", "x": 160}]}, {"pic": 1, "w": 2}, {"cap": "Defenses.", "w": 2, "board": "<ul><li><b>Preregister</b> hypotheses, outcomes, exclusions, analysis</li><li><b>Hold out data</b>: explore in one part, confirm in another</li><li><b>Correct</b> for every test you ran: p.adjust(p, \"holm\") or \"BH\"</li><li><b>Replicate</b></li><li>Planned interim looks? Group-sequential designs</li></ul>", "bg": "#ffffff"}, {"bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "And watch yourself. Notice when you're hunting for the answer you want, and be willing to let go.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Report everything you tried, and label exploration as exploration!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'10 independent tests, no real effects. The chance of at least one p < 0.05 is about:',o:['5%','40%','95%'],a:1,w:'1 − 0.95¹⁰ ≈ 0.40.'},
 {q:'Which practice best protects against p-hacking?',o:['Collecting data until p < 0.05','Preregistering the analysis plan','Reporting only significant outcomes'],a:1,w:'Deciding in advance removes the forks.'},
 {q:'Drawing the target after taking the shot is the:',o:['Texas sharpshooter fallacy','Gambler\'s fallacy','Base-rate fallacy'],a:0,w:'A pattern found after the fact, presented as predicted.'}],
defend:[
{q:'You found the program raised help-seeking intentions for 8th graders. Why aren\'t you leading with it?',a:'It wasn\'t a preregistered hypothesis; it came from searching many outcome-by-subgroup combinations, where some significant results are expected by chance. It doesn\'t survive a multiple-testing correction, so I report it as exploratory and as a hypothesis for a new study.'},
{q:'How did you guard against p-hacking in your analysis?',a:'I preregistered the primary outcome, sample size and model, reported every outcome I examined, corrected secondary tests for multiplicity, and labeled analyses added after seeing the data as exploratory.'}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 9: "P-hacking" (including the Texas sharpshooter fallacy).',
next:['10.1 Doing statistics for real','10-1-real-world.html']
});
