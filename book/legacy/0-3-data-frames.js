Lesson({
id:'0.3', level:0, topic:'Getting started with R', title:'R basics: data frames',
question:'How does R hold a whole spreadsheet?',
intro:`<p>A <b>data frame</b> is R's version of a spreadsheet: each column is a vector, and each row is one observation (here, one student). Every dataset you analyze in this course will be a data frame.</p>`,
predict:{q:'in <code>dat[2, 3]</code>, which number picks the row?', options:['The first number, 2','The second number, 3'], answer:0,
 go:'Tap an expression to see which cells it selects and what R prints.',
 reveal:'Inside square brackets, it\'s always <b>[rows, columns]</b>. Leave one side blank to keep everything: <code>dat[2, ]</code> is all of row 2, and <code>dat[, 3]</code> is all of column 3.'},
lab(el,A){
 const cols=['id','grade','sleep','language'],rows=[[1,6,7,'spanish'],[2,7,5.5,'english'],[3,8,8,'tagalog'],[4,6,6,'spanish'],[5,8,9,'english']];
 const ex=[['dat$sleep',(r,c)=>c===2,'[1] 7.0 5.5 8.0 6.0 9.0','$ pulls out one column as a vector.'],['dat[2, 3]',(r,c)=>r===1&&c===2,'[1] 5.5','Row 2, column 3.'],['dat[2, ]',(r,c)=>r===1,'  id grade sleep language\n2  2     7   5.5  english','All of row 2.'],['dat[, "language"]',(r,c)=>c===3,'[1] "spanish" "english" "tagalog" "spanish" "english"','A column by name.'],['dat[dat$grade == 8, ]',(r,c)=>rows[r][1]===8,'  id grade sleep language\n3  3     8     8  tagalog\n5  5     8     9  english','Rows where the condition is TRUE. Note the comma: the condition goes in the row slot.'],['nrow(dat)',()=>false,'[1] 5','Number of rows (students).'],['mean(dat$sleep)',(r,c)=>c===2,'[1] 7.1','Any vector function works on a column.']];
 const st=A.state; st.seen=st.seen||{};let cur=st.cur??0;
 const vis=A.div(el);vis.style.overflowX='auto';const out=A.div(el,'out'),b=A.div(el,'chips');
 const draw=()=>{const[e,f,o,w]=ex[cur];
  vis.innerHTML=`<table style="border-collapse:collapse;font:14px 'JetBrains Mono',monospace;margin:8px 0;width:100%"><tr><th></th>${cols.map((c,j)=>`<th style="text-align:left;padding:6px;color:var(--mute);font-weight:500">${c}<div style="font:11px Inter,sans-serif">col ${j+1}</div></th>`).join('')}</tr>${rows.map((r,i)=>`<tr><td class="small mute" style="padding:6px">row ${i+1}</td>${r.map((v,j)=>`<td style="padding:6px;border:1px solid var(--line);${f(i,j)?'background:color-mix(in srgb,var(--c) 22%,transparent);font-weight:600':''}">${v}</td>`).join('')}</tr>`).join('')}</table>`;
  out.textContent=`> ${e}\n${o}\n# ${w}`;
  b.innerHTML=ex.map(([e],i)=>`<button data-i="${i}" aria-pressed="${i===cur}" style="font-family:'JetBrains Mono',monospace">${A.S.esc(e)}</button>`).join('');
  const k=Object.keys(st.seen).length;if(k>=ex.length)A.done();else if(k>1)A.say(`${k} of ${ex.length} expressions tried.`);};
 b.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;cur=+t.dataset.i;st.cur=cur;st.seen[cur]=1;A.save();draw()});
 st.seen[cur]=1;draw();
},
mathTitle:'Working with data frames',
math:`<ul class="steps"><li><b>Create:</b> <code>data.frame(id = 1:3, sleep = c(7, 6, 8))</code>. Every column must have the same length.</li>
<li><b>Import:</b> <code>read.csv("survey.csv")</code> reads a CSV file. Export a spreadsheet as CSV first, or use the <code>readxl</code> package for Excel files.</li>
<li><b>Inspect:</b> <code>head(dat)</code> (first rows), <code>str(dat)</code> (column types), <code>summary(dat)</code> (quick statistics), <code>nrow()</code>, <code>ncol()</code>, <code>names()</code>.</li>
<li><b>Select:</b> <code>dat$col</code> or <code>dat[rows, columns]</code>, using positions, names or conditions.</li>
<li><b>Add a column:</b> <code>dat$minutes &lt;- dat$sleep * 60</code>.</li>
<li><b>Group summaries:</b> <code>tapply(dat$sleep, dat$grade, mean)</code> gives the mean sleep for each grade, and <code>aggregate(sleep ~ grade, data = dat, FUN = mean)</code> returns it as a data frame.</li>
<li><b>Factors:</b> categorical columns (language, grade) are often stored as factors, which have fixed levels. <code>table()</code> counts them.</li></ul>
<h3>Working directory</h3>
<p>R looks for files in its <b>working directory</b>. In RStudio, the easiest way to keep this straight is a <b>Project</b> (File → New Project): it sets the working directory to the project folder, so <code>read.csv("survey.csv")</code> just works.</p>`,
r:{code:String.raw`
dat <- data.frame(
  id       = 1:5,
  grade    = c(6, 7, 8, 6, 8),
  sleep    = c(7, 5.5, 8, 6, 9),
  language = c("spanish", "english", "tagalog", "spanish", "english")
)

str(dat)
summary(dat$sleep)

dat[dat$grade == 8, ]                 # rows for 8th graders
dat$minutes <- dat$sleep * 60         # add a column
head(dat, 3)

tapply(dat$sleep, dat$grade, mean)    # mean sleep by grade
table(dat$language)
`, expected:""},
task:'Add a column <code>short_sleep</code> that is <code>TRUE</code> when sleep is under 7 hours. Then use <code>table()</code> on it.',
r2:{title:'dplyr and tidyr: the grammar of data', data:'school_survey.csv', pkgs:['dplyr','tidyr'],
intro:`<p>The <code>dplyr</code> package gives you five verbs that cover most data work: <code>filter()</code> rows, <code>select()</code> columns, <code>mutate()</code> new columns, <code>arrange()</code> rows and <code>summarise()</code> by group. <code>tidyr</code> reshapes data, for example from one column per time point to one row per measurement.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(tidyr)
survey <- read.csv("school_survey.csv")

glimpse(survey)

# filter rows, select columns, arrange
survey |>
  filter(grade == 8, condition == "CRMHL") |>
  select(student_id, school_id, stigma_pre, stigma_post) |>
  arrange(desc(stigma_post)) |>
  head(5)

# mutate: create change scores
survey <- survey |>
  mutate(stigma_change = stigma_post - stigma_pre,
         mhl_gain      = mhl_post - mhl_pre)

# group_by + summarise: one row per group
survey |>
  group_by(condition) |>
  summarise(n = n(),
            stigma_change = mean(stigma_change, na.rm = TRUE),
            mhl_gain      = mean(mhl_gain, na.rm = TRUE))

survey |> count(home_language, sort = TRUE)

# One row per school (you'll need this for multilevel models)
schools <- survey |>
  group_by(school_id, condition) |>
  summarise(n = n(), stigma_post = mean(stigma_post, na.rm = TRUE), .groups = "drop")
head(schools, 4)

# Reshape wide to long: one row per student per time point
long <- survey |>
  select(student_id, condition, stigma_pre, stigma_post) |>
  pivot_longer(c(stigma_pre, stigma_post), names_to = "time",
               names_prefix = "stigma_", values_to = "stigma")
head(long, 4)
long |>
  group_by(condition, time) |>
  summarise(stigma = mean(stigma, na.rm = TRUE), .groups = "drop")

# Plot the grouped summary (base R): one line per condition
means <- long |> group_by(condition, time) |>
  summarise(stigma = mean(stigma, na.rm = TRUE), .groups = "drop")
wide_means <- tapply(means$stigma, list(means$time, means$condition), mean)[c("pre", "post"), ]
matplot(1:2, wide_means, type = "b", pch = 19, lty = 1, lwd = 3, col = c("#c2185b", "grey45"),
        xaxt = "n", xlab = "", ylab = "Mean stigma (1-5)",
        main = "Mean stigma before and after, by condition")
axis(1, at = 1:2, labels = c("Pre", "Post"))
legend("bottomleft", legend = colnames(wide_means), col = c("#c2185b", "grey45"), lwd = 3, bty = "n")
`, expected2:"", plots:[],
task:'Use <code>group_by(grade)</code> and <code>summarise()</code> to find mean sleep and the share who sought help in each grade.'},
practice(R,S){
 const g=R.ints(5,6,8),sc=R.ints(5,60,95),pr=`  id grade score\n${g.map((x,i)=>`${i+1}  ${i+1}     ${x}    ${sc[i]}`).join('\n')}`,t=R.int(0,3);
 const head=`<p>Here is <code>dat</code>:</p><pre class="out">${pr}</pre>`;
 if(t===0){const gg=R.pick(g),n=g.filter(x=>x===gg).length;return{q:head+`<p>What does R print?</p><pre class="out">nrow(dat[dat$grade == ${gg}, ])</pre>`,a:n,sol:`<b>${n}.</b> The condition picks rows where grade is ${gg} (rows ${g.map((x,i)=>x===gg?i+1:null).filter(Boolean).join(', ')}), and nrow() counts them.`}}
 if(t===1){const r=R.int(1,5);return{q:head+`<p>What does R print?</p><pre class="out">dat[${r}, "score"]</pre>`,a:sc[r-1],sol:`<b>${sc[r-1]}.</b> Brackets are [row, column]: row ${r}, the score column.`}}
 if(t===2){const m=S.mean(sc);return{q:head+`<p>What does R print? Give two decimals.</p><pre class="out">round(mean(dat$score), 2)</pre>`,a:+m.toFixed(2),hint:'two decimals',sol:`<b>${m.toFixed(2)}.</b> dat$score is the vector ${sc.join(', ')}; its sum is ${S.sum(sc)}, divided by 5.`}}
 const th=R.int(70,85),n=sc.filter(x=>x>th).length;return{q:head+`<p>What does R print?</p><pre class="out">sum(dat$score &gt; ${th})</pre>`,a:n,sol:`<b>${n}.</b> Scores above ${th}: ${sc.filter(x=>x>th).join(', ')||'none'}.`};
},
terms:[['Data frame','R\'s table: each column is a variable, each row an observation.'],['Tidy data','A layout where each variable is a column, each observation a row and each value a cell.'],['<code>dplyr</code>','A package of verbs for data work: filter, select, mutate, arrange and summarise.'],['Grouped summary','A statistic computed separately for each group, such as mean stigma by condition.'],['Wide vs. long','Wide has one row per person with a column per time point; long has one row per person per time point.']],
chapterTitle:'Data frames: how R holds a dataset',
chapter:`<p>A research dataset is a table: one row per participant, one column per variable. In R, that table is a <b>data frame</b>. Every analysis in this course starts from one, so knowing how to inspect, select, transform and summarize data frames is the most important practical skill in Module 0.</p>

<h3>What a data frame is</h3>
<p>Under the hood, a data frame is a list of vectors of equal length, arranged side by side as columns. Each column has a single type (numeric, text, logical or factor), but different columns can have different types, just like a spreadsheet where one column holds names and another holds scores.</p>
<pre>dat &lt;- data.frame(
  id    = 1:4,
  grade = c(6, 7, 8, 6),
  sleep = c(7, 5.5, 8, 6)
)</pre>
<p>Usually you won't type data in; you'll import it. <code>read.csv("survey.csv")</code> reads a comma-separated file, the most portable format. Export spreadsheets as CSV, or use the <code>readxl</code> package for Excel files and <code>haven</code> for SPSS or Stata files, which keeps value labels.</p>

<h3>Inspect before you analyze</h3>
<p>The first minutes with any dataset should be spent looking at it. Four functions do most of the work:</p>
<table><tr><th>Function</th><th>What it shows</th></tr>
<tr><td><code>head(dat)</code></td><td>The first six rows</td></tr>
<tr><td><code>str(dat)</code></td><td>Every column's name, type and first values</td></tr>
<tr><td><code>summary(dat)</code></td><td>Quick statistics for every column, including NA counts</td></tr>
<tr><td><code>nrow()</code>, <code>ncol()</code>, <code>names()</code></td><td>Size and column names</td></tr></table>
<p><code>str()</code> is the one to check most carefully. A score column listed as <code>chr</code> (character) means something non-numeric is hiding in it; an ID listed as <code>num</code> may need to become a factor so it isn't treated as a quantity.</p>

<h3>Selecting rows and columns</h3>
<p>Base R selects with square brackets in the form <b>[rows, columns]</b>. Leaving a side blank means "all":</p>
<ul><li><code>dat[2, ]</code>: row 2, every column</li>
<li><code>dat[, "sleep"]</code>: the sleep column, every row</li>
<li><code>dat[dat$grade == 8, ]</code>: rows where grade is 8</li>
<li><code>dat$sleep</code>: a shortcut that pulls one column out as a vector</li></ul>
<p>The comma is the most common source of beginner errors. A condition on rows must sit before the comma; forget it, and R tries to select columns instead.</p>

<h3>The dplyr verbs</h3>
<p>Base R works, but long chains of brackets get hard to read. The <code>dplyr</code> package, part of the tidyverse, provides a small set of verbs that each do one job and chain naturally with the pipe:</p>
<table><tr><th>Verb</th><th>Job</th><th>Example</th></tr>
<tr><td><code>filter()</code></td><td>Keep rows that meet a condition</td><td><code>filter(grade == 8)</code></td></tr>
<tr><td><code>select()</code></td><td>Keep or drop columns</td><td><code>select(id, sleep)</code></td></tr>
<tr><td><code>mutate()</code></td><td>Create or change columns</td><td><code>mutate(change = post - pre)</code></td></tr>
<tr><td><code>arrange()</code></td><td>Sort rows</td><td><code>arrange(desc(sleep))</code></td></tr>
<tr><td><code>summarise()</code></td><td>Collapse to summary values</td><td><code>summarise(m = mean(sleep))</code></td></tr></table>
<p>Inside these verbs, you name columns directly, without <code>dat$</code>. A whole analysis step then reads like a sentence:</p>
<pre>survey |&gt;
  filter(condition == "CRMHL") |&gt;
  mutate(change = stigma_post - stigma_pre) |&gt;
  summarise(mean_change = mean(change, na.rm = TRUE))</pre>
<p>"Take the survey, keep the CRMHL schools, compute each student's change, then average it."</p>

<h3>Grouped summaries</h3>
<p>The real power appears when you add <code>group_by()</code>. It splits the data invisibly by one or more variables, so the next <code>summarise()</code> runs once per group:</p>
<pre>survey |&gt;
  group_by(condition) |&gt;
  summarise(n = n(), mean_change = mean(change, na.rm = TRUE))</pre>
<p>This one pattern produces most descriptive tables in a results chapter: means by condition, by grade, by school or by any combination. <code>count()</code> is a shortcut for counting rows per group, ideal for categorical variables.</p>
<div class="warn"><b>Common mistake: forgetting that grouping persists</b>After <code>group_by()</code> with two variables, <code>summarise()</code> removes only the last grouping level, and the result stays grouped by the first. Later operations then run within groups unexpectedly. Add <code>.groups = "drop"</code> or call <code>ungroup()</code> when you're done.</div>

<h3>Tidy data, and wide versus long</h3>
<p>Analyses are easiest when data are <b>tidy</b>: each variable is a column, each observation a row, and each value a cell. A subtle question is what counts as "an observation." In a pre-post study, a <b>wide</b> layout has one row per student with columns <code>stigma_pre</code> and <code>stigma_post</code>. A <b>long</b> layout has one row per student per time point, with a <code>time</code> column and a single <code>stigma</code> column.</p>
<p>Neither is always right. Wide suits computing change scores; long suits plotting over time and fitting multilevel or repeated-measures models. The <code>tidyr</code> functions <code>pivot_longer()</code> and <code>pivot_wider()</code> convert between them, and you'll use them whenever your design includes repeated measures.</p>
<div class="example"><b>Worked example</b>A wide dataset of 600 students with two stigma columns becomes a long dataset of 1,200 rows: each student appears twice, once with <code>time = "pre"</code> and once with <code>time = "post"</code>. Grouping the long data by condition and time then gives the four means needed for a condition × time plot.</div>

<div class="research"><b>In research</b>Always know your <b>unit of analysis</b>. In the CRMHL study there are three possible units: school (20), student (600) and student-time-point (1,200). Summaries and tests computed at the wrong level give wrong sample sizes and wrong standard errors. Aggregating to one row per school, as in the case-study code, is the first step toward the multilevel thinking of Chapter 12.1.</div>

<div class="summary"><b>Summary</b><ul>
<li>A data frame is a table of equal-length column vectors; import data with <code>read.csv()</code> and related functions.</li>
<li>Inspect first: <code>str()</code> reveals types, <code>summary()</code> reveals ranges and NAs.</li>
<li>Base R selection is <code>[rows, columns]</code>; <code>$</code> pulls out one column.</li>
<li><code>dplyr</code> verbs (filter, select, mutate, arrange, summarise) chain with the pipe and read like sentences.</li>
<li><code>group_by()</code> plus <code>summarise()</code> produces grouped descriptive tables.</li>
<li>Tidy data can be wide or long; reshape with <code>pivot_longer()</code> and <code>pivot_wider()</code>, and always know your unit of analysis.</li></ul></div>`,
//@@story
story:{title:'Prologue 3: The whole table', panels:[
 {bg:'office', chars:[{who:'linh', x:85, mood:'excited', pose:'clipboard', say:'A data frame is a stack of vectors side by side: one row per student.'},{who:'amara', x:240, mood:'smile', flip:true}]},
 {bg:'class', board:'head(survey)', chars:[{who:'mateo', x:85, mood:'think', say:'Before anything else: look at it!'},{who:'linh', x:240, mood:'happy', flip:true, say:'head(), str(), summary().'}]},
 {bg:'class', board:'filter → group_by → summarise', chars:[{who:'amara', x:85, mood:'excited', pose:'point', say:'Then filter rows, pick columns, and summarize by group.'},{who:'mateo', x:240, mood:'surprised', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'survey$sleep_hrs: the dollar sign grabs one column from the table.'}]}
]},
pictures:[
 {at:'What a data frame is</h3>', svg:'<svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A small table with columns student_id, school_id, condition and sleep_hrs, one row per student."><rect width="320" height="150" fill="#f3f7ff"/><g font-size="11" font-family="monospace">'+['student_id','school_id','condition','sleep_hrs'].map(function(h,i){return '<rect x="'+(10+i*76)+'" y="16" width="74" height="22" fill="#0f8f7e"/><text x="'+(47+i*76)+'" y="31" text-anchor="middle" fill="#fff">'+h+'</text>'}).join('')+[['1','S01','CRMHL','7.6'],['2','S01','CRMHL','8.4'],['3','S02','control','6.9'],['4','S02','control','9.1']].map(function(r,j){return r.map(function(v,i){return '<rect x="'+(10+i*76)+'" y="'+(40+j*24)+'" width="74" height="22" fill="#fff" stroke="#ddd"/><text x="'+(47+i*76)+'" y="'+(55+j*24)+'" text-anchor="middle">'+v+'</text>'}).join('')}).join('')+'</g></svg>', caption:'Rows are students (cases); columns are variables.'},
 {at:'Grouped summaries</h3>', tip:'Read pipes (<code>|&gt;</code>) as "and then": take the survey, and then group by school, and then summarize.'}
],
challenges:[
 {title:'Load and look', who:'linh', mood:'excited', ask:'Load the survey and peek at the first rows.',
  task:'<p><code>head()</code> shows the first six rows; <code>ncol()</code> counts columns.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
___(survey)
n_cols <- ncol(survey)
n_cols
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
head(survey)
n_cols <- ncol(survey)
n_cols
`, check:String.raw`
if (!exists("n_cols") || n_cols != ncol(read.csv("school_survey.csv"))) "Run the whole block." else TRUE
`, hint:'The function for the first rows is <code>head</code>.', win:'Now you know what every column looks like before analyzing anything.'},
 {title:'Filter rows', who:'amara', mood:'smile', ask:'Keep only 8th graders. How many are there?',
  task:'<p>Inside the brackets, a rule picks rows; the blank after the comma means "all columns."</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
eighth <- survey[survey$grade == ___, ]
nrow(eighth)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
eighth <- survey[survey$grade == 8, ]
nrow(eighth)
`, check:String.raw`
if (!exists("eighth") || nrow(eighth) == 0 || any(eighth$grade != 8)) "Keep grade == 8." else TRUE
`, hint:'Grade is a number: 8.', win:'You just filtered a data frame.'},
 {title:'Summarize by group', who:'rivera', mood:'smile', ask:'Average post-program stigma in each condition, please.',
  task:'<p><code>aggregate(outcome ~ group, data, FUN)</code> makes a grouped summary in base R.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
by_cond <- aggregate(stigma_post ~ condition, data = survey, FUN = ___)
by_cond
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
by_cond <- aggregate(stigma_post ~ condition, data = survey, FUN = mean)
by_cond
`, check:String.raw`
if (!exists("by_cond") || abs(by_cond$stigma_post[by_cond$condition == "CRMHL"] - 2.4417) > 0.001) "Use FUN = mean." else TRUE
`, hint:'You want the average: <code>mean</code>.', win:'2.44 in CRMHL schools vs. 2.86 in control schools.'}
],
//@@end
//@@comic
comic:[{"cap": "The real survey file finally arrives: one row per student.", "bg": "office", "w": 2, "chars": [{"who": "linh", "mood": "excited", "pose": "clipboard", "say": "A data frame is a table: columns are variables (vectors), rows are students.", "x": 160}]}, {"pic": 0, "w": 2}, {"cap": "Inspect before you analyze.", "w": 2, "chars": [{"who": "mateo", "mood": "think", "say": "So I should ALWAYS look first?", "x": 60}], "board": "<pre class=\"out\">survey <- read.csv(\"school_survey.csv\")\nhead(survey)      # first rows\nstr(survey)       # every column and its type\nsummary(survey)   # quick numbers for each column\ndim(survey)       # 600 rows, 20 columns</pre>", "bg": "#ffffff"}, {"cap": "Selecting rows and columns.", "bg": "class", "boardText": "survey$sleep_hrs", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "The $ grabs one column. Brackets do rows and columns: survey[rows, columns].", "x": 85}, {"who": "linh", "mood": "happy", "say": "survey[survey$grade == 8, ] keeps the 8th graders. Leaving the spot after the comma empty means \"all columns.\"", "x": 240, "flip": true}]}, {"cap": "The dplyr verbs.", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "filter rows, select columns, mutate new columns, arrange the order. Each verb does one job.", "x": 60}], "board": "<pre class=\"out\">library(dplyr)\nsurvey |>\n  filter(grade == 8) |>\n  select(school_id, sleep_hrs) |>\n  mutate(sleep_min = sleep_hrs * 60) |>\n  arrange(desc(sleep_min))</pre>", "bg": "#ffffff"}, {"cap": "Grouped summaries.", "w": 2, "chars": [{"who": "linh", "mood": "excited", "say": "One line per group: 2.44 for CRMHL, 2.86 for control!", "x": 60}], "board": "<pre class=\"out\">survey |>\n  group_by(condition) |>\n  summarise(n = n(), mean_stigma = mean(stigma_post, na.rm = TRUE))</pre>", "bg": "#ffffff"}, {"pic": 1, "w": 2}, {"cap": "Tidy data, and wide versus long.", "bg": "class", "boardText": "wide ↔ long", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "Tidy data: each variable a column, each observation a row. Pre and post scores in two columns is \"wide.\" Stacked with a time column is \"long.\"", "x": 85}, {"who": "amara", "mood": "smile", "say": "pivot_longer() and pivot_wider() switch between them.", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Look first, then filter, summarize, and plot. Every analysis starts here.", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'<code>dat[3, ]</code> returns:',o:['Column 3','Row 3, all columns','The value in row 3, column 3'],a:1,w:'Brackets are [rows, columns]; a blank column slot means all columns.'},
 {q:'Which shows each column\'s type?',o:['head(dat)','str(dat)','nrow(dat)'],a:1,w:'str() shows the structure: each column\'s name, type and first values.'},
 {q:'To keep only rows where sleep is above 8:',o:['dat[, dat$sleep &gt; 8]','dat[dat$sleep &gt; 8, ]','dat$sleep &gt; 8'],a:1,w:'The condition picks rows, so it goes before the comma.'}],
read:'<a href="https://r4ds.hadley.nz">R for Data Science</a> (free online), the "Data import" and "Data transformation" chapters.',
next:['0.4 Errors, help and packages','0-4-errors-help-packages.html']
});
