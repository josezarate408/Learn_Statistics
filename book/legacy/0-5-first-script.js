Lesson({
id:'0.5', level:0, topic:'Getting started with R', title:'R basics: your first analysis script',
question:'How do the pieces fit together into an analysis?',
intro:`<p>A <b>script</b> is a saved file of R code that runs from top to bottom. A good script can rebuild your entire analysis from the raw data in seconds, which is what makes research reproducible. The lines below are scrambled.</p>`,
predict:{q:'could <code>mean(dat$sleep)</code> work if it comes before <code>dat &lt;- read.csv("survey.csv")</code>?', options:['Yes, R reads the whole script first','No, dat doesn\'t exist yet when that line runs'], answer:1,
 go:'Tap the lines in the order they should run. If a line needs something that doesn\'t exist yet, R will tell you.',
 reveal:'R runs scripts strictly top to bottom. Each line can only use objects and packages created by lines above it, so the order is: load packages, import data, clean, analyze, then report.'},
lab(el,A){
 const L=[['library(stats)','Load packages',[],['pkg']],['dat <- read.csv("survey.csv")','Import',[],['dat']],['dat$sleep[dat$sleep == -99] <- NA','Clean',['dat'],[]],['dat$grade <- factor(dat$grade)','Clean',['dat'],[]],['summary(dat$sleep)','Describe',['dat'],[]],['fit <- aov(sleep ~ grade, data = dat)','Analyze',['dat'],['fit']],['summary(fit)','Report',['fit'],[]]];
 const order=[4,0,6,2,5,1,3];
 const st=A.state; st.seq=st.seq||[];
 const scr=A.div(el),pool=A.div(el,'opts'),msg=A.div(el,'out');
 const draw=()=>{const have=new Set();let err='';st.seq.forEach(i=>{const[c,,need,make]=L[i];const miss=need.filter(n=>!have.has(n));if(miss.length&&!err)err=`Error: object '${miss[0]}' not found  (line: ${c})`;make.forEach(m=>have.add(m))});
  scr.innerHTML=`<p class="small mute" style="margin:6px 0">survey_analysis.R</p><pre class="out" style="margin:0 0 10px;min-height:120px">${st.seq.map((i,k)=>`<span class="mute">${k+1}</span>  ${A.S.esc(L[i][0])}  <span class="mute"># ${L[i][1]}</span>`).join('\n')||'<span class="mute"># tap lines below to build the script</span>'}</pre>`;
  pool.innerHTML=order.filter(i=>!st.seq.includes(i)).map(i=>`<button data-i="${i}" style="font-family:'JetBrains Mono',monospace;font-size:14px">${A.S.esc(L[i][0])}</button>`).join('');
  msg.style.color=err?'var(--bad)':'var(--ink)';msg.textContent=err||(st.seq.length===L.length?'Script runs from top to bottom without errors.':'No errors so far.');
  const ok=!err&&st.seq.length===L.length&&st.seq[0]===0&&st.seq[1]===1;
  if(ok)A.done();else if(st.seq.length===L.length)A.say('All lines placed, but something is out of order. Tap "Start over" and try again.');};
 pool.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.seq.push(+b.dataset.i);A.save();draw()});
 const b=A.div(el,'btns');A.button(b,'Undo last line',()=>{st.seq.pop();A.save();draw()});A.button(b,'Start over',()=>{st.seq=[];A.save();draw()});
 draw();
},
mathTitle:'Habits of a good analysis script',
math:`<ol class="steps"><li><b>Header comment:</b> what the script does, the data source and the date.</li>
<li><b>Packages first:</b> all <code>library()</code> calls at the top, so anyone can see what's needed.</li>
<li><b>Import raw data, never edit it:</b> clean in code and save a separate clean file.</li>
<li><b>Sections:</b> mark them with comments like <code># ---- Clean ----</code>. In RStudio, these become a clickable outline.</li>
<li><b>Set a seed</b> before anything random: <code>set.seed(2024)</code>.</li>
<li><b>Restart and run all</b> (Session → Restart R, then Source the script) before trusting results. If it only works with objects left over in memory, it isn't reproducible.</li>
<li><b>Name things clearly:</b> <code>sleep_hours</code>, not <code>x2</code>.</li></ol>
<p><b>Quarto</b> documents (<code>.qmd</code>) mix text and R code and render to Word, PDF or HTML, so your report updates automatically when the data change. It's a natural next step once scripts feel comfortable.</p>
<h3>Where to go next</h3>
<p>You now know enough R to start the statistics modules. Chapters 0.6 and 0.7 show how to clean a messy raw file and check data quality before analysis. Each lesson's R box builds on these basics, and the "Your turn" tasks are your practice. When a line confuses you, run pieces of it on their own and inspect the results with <code>str()</code>.</p>`,
rTitle:'A complete mini analysis',
rIntro:'This script follows the same order: create (in place of importing) the data, clean, describe, analyze and report. Run it, then change a value and run it again.',
r:{code:String.raw`
# Survey analysis: sleep by grade level
# Data: simulated for this lesson

# ---- Setup ----
set.seed(2024)

# ---- Import (simulated here; normally read.csv("survey.csv")) ----
dat <- data.frame(
  grade = rep(c(6, 7, 8), each = 20),
  sleep = round(c(rnorm(20, 8.2, 1), rnorm(20, 7.6, 1), rnorm(20, 7.0, 1)), 1)
)
dat$sleep[c(5, 33)] <- -99          # two missing-value codes

# ---- Clean ----
dat$sleep[dat$sleep == -99] <- NA
dat$grade <- factor(dat$grade)

# ---- Describe ----
round(tapply(dat$sleep, dat$grade, mean, na.rm = TRUE), 2)
colSums(is.na(dat))

# ---- Analyze ----
fit <- aov(sleep ~ grade, data = dat)

# ---- Report ----
summary(fit)
`, expected:""},
task:'Add a section that saves the cleaned data with <code>write.csv(dat, "survey_clean.csv", row.names = FALSE)</code>. In RStudio, check that the file appears in your project folder.',
r2:{title:'A complete, reproducible analysis with an APA write-up', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>This is the whole workflow on the real study, in script order: setup, import, clean, describe, visualize and report. The last step writes an APA-style results sentence straight from the numbers, so it updates automatically if the data change.</p>`,
code2:String.raw`
# CRMHL study: post-program stigma by condition
# ---- Setup ----
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)

# ---- Import ----
survey <- read.csv("school_survey.csv")

# ---- Clean ----
survey <- survey |>
  mutate(condition = factor(condition, levels = c("control", "CRMHL")))

# ---- Describe ----
desc <- survey |>
  group_by(condition) |>
  summarise(n  = sum(!is.na(stigma_post)),
            M  = mean(stigma_post, na.rm = TRUE),
            SD = sd(stigma_post, na.rm = TRUE))
desc

# ---- Visualize ----
ggplot(filter(survey, !is.na(stigma_post)), aes(x = condition, y = stigma_post, fill = condition)) +
  geom_boxplot(alpha = 0.7, outlier.shape = NA, width = 0.5) +
  geom_jitter(width = 0.15, alpha = 0.25, size = 1) +
  scale_fill_manual(values = c(control = "grey70", CRMHL = "#0f8f7e")) +
  labs(x = NULL, y = "Stigma after the program (1-5)") +
  theme_minimal() + theme(legend.position = "none")

# ---- Report (APA style) ----
f2 <- function(x) formatC(x, format = "f", digits = 2)
sprintf("Students in CRMHL schools reported lower stigma after the program (M = %s, SD = %s, n = %d) than students in control schools (M = %s, SD = %s, n = %d).",
        f2(desc$M[2]), f2(desc$SD[2]), desc$n[2], f2(desc$M[1]), f2(desc$SD[1]), desc$n[1])
`, expected2:"", plots:[],
task:'Copy the whole script into a new RStudio file, save it as <code>stigma_analysis.R</code>, restart R and run it top to bottom. Then add the same description and sentence for <code>mhl_post</code>.'},
practice(R,S){
 const L=['library(dplyr)','survey &lt;- read.csv("school_survey.csv")','survey &lt;- mutate(survey, change = post - pre)','summary(survey$change)','fit &lt;- lm(change ~ condition, data = survey)','summary(fit)'];
 const why=['mutate() comes from dplyr, so the package must be loaded before it (and everything built on it) can run.','The data must be imported before anything can use survey.','The change column must be created before it is summarized or modeled.','','The model must be fitted before you can summarize it.',''];
 const [i,j]=R.pick([[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[2,5],[4,5]]);
 const ch=S.shuffle(R.r,[L[i],L[j]]);
 return{q:`<p>Which of these two lines must come first in the script?</p>`,choices:ch.map(c=>`<code>${c}</code>`),a:ch.indexOf(L[i]),sol:`<b><code>${L[i]}</code></b> comes first. ${why[i]||'Each line can only use objects created above it.'} R runs scripts strictly from top to bottom.`};
},
terms:[['Script','A saved file of R code that runs from top to bottom.'],['Reproducible analysis','One that anyone can rerun from the raw data and get the same results.'],['RStudio Project','A folder setup that keeps data, scripts and output together and sets the working directory.'],['Quarto','A format that mixes text and R code to produce reports in Word, PDF or HTML.'],['Seed','A starting value that makes random results repeatable.']],
chapterTitle:'From lines to a reproducible analysis',
chapter:`<p>So far you've run R one line at a time. Research needs something sturdier: a complete, ordered record of every step from raw data to reported result, which anyone (including you, months later) can rerun and get identical numbers. That record is an analysis <b>script</b>. This chapter explains how to structure one, why order matters, and the habits that separate a reproducible analysis from a fragile one.</p>

<h3>Scripts run from top to bottom</h3>
<p>R executes a script line by line, in order. Each line can only use objects and functions that already exist, which means objects created by lines above it, or packages loaded above it. That's why the scrambled script in this lesson's experiment failed when <code>summary(fit)</code> came before the line that created <code>fit</code>: at that moment, <code>fit</code> didn't exist.</p>
<p>This simple rule produces a natural structure that almost every analysis follows:</p>
<ol><li><b>Setup:</b> load packages and set options or a random seed.</li>
<li><b>Import:</b> read the raw data.</li>
<li><b>Clean:</b> recode, fix types, handle missing codes, compute scale scores.</li>
<li><b>Describe:</b> descriptive statistics and plots.</li>
<li><b>Analyze:</b> fit models and run tests.</li>
<li><b>Report:</b> produce tables, figures and sentences.</li></ol>
<p>Mark the sections with comments such as <code># ---- Clean ----</code>. In RStudio, comments ending in four or more dashes become entries in a clickable outline, so long scripts stay navigable.</p>

<h3>The hidden danger: the environment</h3>
<p>While you work interactively, objects pile up in R's memory. You might create a variable in the console, forget about it, and later write script code that depends on it. The script works today, because the object is sitting in memory, but fails for anyone else, or for you tomorrow. This is the most common way an analysis becomes irreproducible.</p>
<div class="warn"><b>The fix: restart and run all</b>Before trusting any result, restart R (Session → Restart R in RStudio) and run the whole script from the top (Source). If it runs cleanly from an empty environment, it's reproducible. If not, the error tells you exactly which missing step to add. Many researchers also set RStudio to never save the workspace on exit (Tools → Global Options → General), so every session starts clean.</div>

<h3>Never edit raw data</h3>
<p>The raw data file is evidence. Every change you make (fixing a typo, recoding an item, excluding a case) should happen in code, never by editing the file. Keep the raw file read-only, clean it in the script, and if you need a cleaned file, write it under a new name with <code>write.csv(dat, "survey_clean.csv", row.names = FALSE)</code>. Then the raw file plus the script fully document how you got from data to results, and any decision can be revisited.</p>

<h3>Projects and file paths</h3>
<p>R reads and writes files relative to its <b>working directory</b>. Hard-coding a path like <code>"C:/Users/JZ/Desktop/survey.csv"</code> breaks the moment the project moves or someone else runs it. An <b>RStudio Project</b> (File → New Project) solves this: opening the project sets the working directory to its folder, so short relative paths like <code>"data/survey.csv"</code> work everywhere. A common layout is a project folder containing <code>data/</code>, <code>scripts/</code> and <code>output/</code> subfolders.</p>

<h3>Randomness and seeds</h3>
<p>Any step involving random numbers, such as simulation, bootstrapping, multiple imputation or random assignment, gives different results each run unless you fix the random number generator's starting point with <code>set.seed()</code>. Put it in the setup section and report it. With a seed, your "random" results are exactly reproducible.</p>

<h3>Readable code is correct code</h3>
<p>Reviewers and collaborators read your code, and so does future you. A few habits pay off enormously:</p>
<ul><li><b>Meaningful names:</b> <code>stigma_change</code>, not <code>x3</code>.</li>
<li><b>Comments that explain decisions:</b> "exclude students with fewer than 3 of 4 items (preregistered rule)".</li>
<li><b>One step per line</b>, and pipes for sequences of steps.</li>
<li><b>No copy and paste:</b> if you repeat code three times, write a function (Lesson 0.1).</li>
<li><b>Numbers in text come from code:</b> build results sentences with <code>sprintf()</code> or inline code, as in the case study, rather than typing numbers by hand.</li></ul>

<h3>From scripts to reports: Quarto</h3>
<p>A <b>Quarto</b> document (<code>.qmd</code>) mixes writing and R code. When you render it, R runs the code and inserts the results, tables and figures into a Word, PDF or HTML document. Your results section then updates automatically when data or analyses change, which eliminates transcription errors, one of the most common mistakes in published research. Many dissertations and manuscripts are now written this way.</p>

<div class="example"><b>Worked example: the case-study pipeline</b>The case-study code in this lesson follows the full structure. It loads <code>dplyr</code> and <code>ggplot2</code>, imports <code>school_survey.csv</code>, sets condition as a factor with control as the reference, computes n, M and SD by condition, draws a box plot, and builds an APA-style sentence from the computed values. If the data changed, rerunning the script would update every number in the sentence.</div>

<div class="research"><b>In research</b>Open science practices, such as preregistration, shared code and shared data, are increasingly expected by journals and funders. A clean, commented, top-to-bottom script is the foundation of all three. Writing one from your first analysis onward is far easier than reconstructing it at the end of a dissertation.</div>

<div class="summary"><b>Summary</b><ul>
<li>Scripts run top to bottom; each line can only use what's been created above it.</li>
<li>Structure analyses as setup, import, clean, describe, analyze and report.</li>
<li>Restart R and run everything before trusting results; never depend on leftover objects.</li>
<li>Never edit raw data; clean in code and save cleaned data separately.</li>
<li>Use RStudio Projects and relative paths, and set seeds for anything random.</li>
<li>Generate numbers in text from code, and consider Quarto for reproducible reports.</li></ul></div>`,
//@@story
story:{title:'Prologue 5: Rerun from scratch', panels:[
 {bg:'office', chars:[{who:'linh', x:85, mood:'happy', pose:'clipboard', say:'My analysis works! …on my laptop. In the order I clicked things.'},{who:'rivera', x:240, mood:'think', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'Can you clear everything and run the script top to bottom?'},{who:'linh', x:240, mood:'surprised', flip:true, say:'…It broke.'}]},
 {bg:'class', board:'set.seed(2024)', chars:[{who:'amara', x:85, mood:'smile', say:'And random results should come out the same every run.'},{who:'mateo', x:240, mood:'think', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'A good script runs from top to bottom on a clean start, and never edits the raw file.'}]}
]},
pictures:[
 {at:'Never edit raw data</h3>', tip:'Raw data are read-only. Your script reads them, cleans a copy, and saves the result under a new name.'}
],
challenges:[
 {title:'A seed makes randomness repeatable', who:'amara', mood:'smile', ask:'Make two random draws come out identical.',
  task:'<p>Use the same seed before each draw, then check they match.</p>',
  starter:String.raw`
set.seed(2024)
a <- sample(1:100, 5)
set.seed(___)
b <- sample(1:100, 5)
identical(a, b)
`, solution:String.raw`
set.seed(2024)
a <- sample(1:100, 5)
set.seed(2024)
b <- sample(1:100, 5)
identical(a, b)
`, check:String.raw`
if (!exists("a") || !exists("b") || !identical(a, b)) "Use the same seed, 2024, both times." else TRUE
`, hint:'Same seed, same numbers.', win:'TRUE: anyone rerunning your script gets the same "random" sample.', data:false},
 {title:'A tiny complete script', who:'linh', mood:'excited', ask:'Load, compute, and report, all in one run.',
  task:'<p>Finish the script so it reports the mean sleep in each condition, rounded to 2 decimals.</p>',
  starter:String.raw`
# 1. Load
survey <- read.csv("school_survey.csv")
# 2. Compute
sleep_by_cond <- tapply(survey$sleep_hrs, survey$condition, mean)
# 3. Report
report <- round(sleep_by_cond, ___)
report
`, solution:String.raw`
# 1. Load
survey <- read.csv("school_survey.csv")
# 2. Compute
sleep_by_cond <- tapply(survey$sleep_hrs, survey$condition, mean)
# 3. Report
report <- round(sleep_by_cond, 2)
report
`, check:String.raw`
s0 <- read.csv("school_survey.csv")
if (!exists("report") || !isTRUE(all.equal(report, round(tapply(s0$sleep_hrs, s0$condition, mean), 2)))) "Round to 2 decimals." else TRUE
`, hint:'Two decimal places: 2.', win:'A script with clear sections: load, compute, report.'},
 {title:'Save a cleaned copy', who:'rivera', mood:'smile', ask:'Never overwrite the raw file. Save the analysis file under a new name.',
  task:'<p><code>write.csv()</code> saves a data frame. Give the new file a different name, then read it back to check.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
survey$sleep_min <- survey$sleep_hrs * 60
write.csv(survey, "___", row.names = FALSE)
check <- read.csv("survey_analysis.csv")
ncol(check)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
survey$sleep_min <- survey$sleep_hrs * 60
write.csv(survey, "survey_analysis.csv", row.names = FALSE)
check <- read.csv("survey_analysis.csv")
ncol(check)
`, check:String.raw`
if (!file.exists("survey_analysis.csv")) "Save to \"survey_analysis.csv\"." else if (!("sleep_min" %in% names(read.csv("survey_analysis.csv")))) "The saved file should include sleep_min." else TRUE
`, hint:'The new file name is used on the next line: <code>survey_analysis.csv</code>.', win:'The raw file is untouched; your new column lives in a separate file.'}
],
//@@end
//@@comic
comic:[{"cap": "Linh's analysis works... on her laptop.", "bg": "office", "w": 2, "chars": [{"who": "linh", "mood": "happy", "pose": "clipboard", "say": "I clicked through it all and got the right answer!", "x": 85}, {"who": "rivera", "mood": "think", "say": "Restart R and run the script top to bottom. Does it still work?", "x": 240, "flip": true}]}, {"cap": "Scripts run from top to bottom.", "w": 2, "board": "<pre class=\"out\"># 1. Load\nsurvey <- read.csv(\"school_survey.csv\")\n# 2. Clean\nsurvey$sleep_min <- survey$sleep_hrs * 60\n# 3. Analyze\nmean(survey$sleep_min)\n# 4. Report\nwrite.csv(survey, \"survey_analysis.csv\", row.names = FALSE)</pre>", "bg": "#ffffff"}, {"bg": "class", "w": 1, "sfx": "OOPS", "chars": [{"who": "linh", "mood": "surprised", "say": "It broke! I'd made an object by hand and never put it in the script.", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "amara", "mood": "think", "say": "The environment had a hidden leftover!", "x": 160}]}, {"pic": 0, "w": 2}, {"cap": "Never edit raw data.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "Raw files are read-only. The script reads them, cleans a copy, and saves it under a new name. Every change is written down.", "x": 160}]}, {"cap": "Projects and file paths.", "w": 2, "board": "<p>Use an RStudio Project so the working folder is always the project folder. Then <code>read.csv(\"data/school_survey.csv\")</code> works on any computer. Avoid paths like <code>C:/Users/Linh/Desktop/...</code>.</p>", "bg": "#ffffff"}, {"cap": "Randomness and seeds.", "bg": "class", "boardText": "set.seed(2024)", "w": 2, "chars": [{"who": "mateo", "mood": "think", "say": "My random sample changes every time!", "x": 85}, {"who": "linh", "mood": "happy", "say": "set.seed(2024) first, and the \"random\" numbers repeat exactly.", "x": 240, "flip": true}]}, {"cap": "Readable code is correct code.", "w": 2, "board": "<ul><li>Clear names: <code>stigma_post</code>, not <code>x2</code></li><li>One step per line, spaces around operators</li><li>Comments that explain <i>why</i></li></ul>", "bg": "#ffffff"}, {"cap": "From scripts to reports: Quarto.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "Quarto mixes text and code, so the numbers in your report update whenever the data change.", "x": 85}, {"who": "sigma", "mood": "happy", "say": "A good script runs top to bottom on a clean start. Test it that way!", "x": 240, "flip": true}]}],
//@@endcomic
quiz:[
 {q:'Where should library() calls go?',o:['Right before the line that needs them','At the top of the script','In a separate file'],a:1,w:'Packages at the top make dependencies obvious and ensure they\'re loaded before use.'},
 {q:'Your script works, but only after you ran some lines in the console that aren\'t in the script. It is:',o:['Reproducible','Not reproducible','Faster'],a:1,w:'Restart R and run the script top to bottom. If it fails, the missing steps need to be in the script.'},
 {q:'Why keep the raw data file unedited?',o:['To save disk space','So every cleaning decision is recorded in code and can be redone or checked','R can\'t overwrite files'],a:1,w:'The raw file plus the script fully documents how you got from data to results.'}],
read:'<a href="https://r4ds.hadley.nz">R for Data Science</a> (free online), the "Workflow: scripts and projects" chapter.',
next:['0.6 Cleaning data in R','0-6-cleaning-in-r.html']
});
