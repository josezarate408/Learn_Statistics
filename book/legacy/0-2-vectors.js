Lesson({
id:'0.2', level:0, topic:'Getting started with R', title:'R basics: vectors',
question:'How does R handle a whole column of numbers at once?',
intro:`<p>A <b>vector</b> is R's basic container: an ordered list of values of the same type, like all students' sleep hours. Most R functions work on a whole vector at once, which is why R is fast to write.</p>
<p><code>sleep &lt;- c(7, 5, 8, 6, 9, 4)</code></p>`,
predict:{q:'what does <code>sleep[2]</code> return?', options:['7','5','8'], answer:1,
 go:'Tap an expression to see which values it selects. Try all of them.',
 reveal:'R counts from 1, not 0, so <code>sleep[2]</code> is the second value, 5. Square brackets pick values by position, by exclusion with a minus sign, or by a TRUE/FALSE condition.'},
lab(el,A){
 const v=[7,5,8,6,9,4];
 const ex=[['sleep[2]',[1],'[1] 5','The second value.'],['sleep[c(1, 3)]',[0,2],'[1] 7 8','Positions 1 and 3.'],['sleep[2:4]',[1,2,3],'[1] 5 8 6','2:4 means 2, 3, 4.'],['sleep[-1]',[1,2,3,4,5],'[1] 5 8 6 9 4','A minus sign drops position 1.'],['sleep > 6',null,'[1]  TRUE FALSE  TRUE FALSE  TRUE FALSE','A comparison gives one TRUE/FALSE per value.'],['sleep[sleep > 6]',[0,2,4],'[1] 7 8 9','Keeps values where the condition is TRUE.'],['sleep * 60',null,'[1] 420 300 480 360 540 240','Math applies to every value (minutes).'],['length(sleep)',null,'[1] 6','How many values.']];
 const st=A.state; st.seen=st.seen||{};let cur=st.cur??0;
 const vis=A.div(el),out=A.div(el,'out'),b=A.div(el,'chips');
 const draw=()=>{const [e,sel,o,w]=ex[cur];
  vis.innerHTML=`<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">${v.map((x,i)=>{const on=sel?sel.includes(i):false,c=e==='sleep > 6'?(x>6?'var(--g)':'var(--bad)'):null;return`<div style="text-align:center"><div style="width:46px;height:46px;border-radius:10px;display:grid;place-items:center;font:600 18px 'JetBrains Mono',monospace;border:2px solid ${c||(on?'var(--c)':'var(--line)')};background:${on?'color-mix(in srgb,var(--c) 18%,transparent)':'var(--bg)'}">${e==='sleep * 60'?x*60:x}</div><div class="small mute">${i+1}</div></div>`}).join('')}</div>`;
  out.textContent=`> ${e}\n${o}\n# ${w}`;
  b.innerHTML=ex.map(([e],i)=>`<button data-i="${i}" aria-pressed="${i===cur}" style="font-family:'JetBrains Mono',monospace">${A.S.esc(e)}</button>`).join('');
  if(Object.keys(st.seen).length>=ex.length)A.done();else if(Object.keys(st.seen).length>1)A.say(`${Object.keys(st.seen).length} of ${ex.length} expressions tried.`);};
 b.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;cur=+t.dataset.i;st.cur=cur;st.seen[cur]=1;A.save();draw()});
 st.seen[cur]=1;draw();
},
mathTitle:'Vectors, indexing and vectorized math',
math:`<ul class="steps"><li><b>Create:</b> <code>c(7, 5, 8)</code> combines values. <code>1:10</code> makes a sequence. <code>seq(0, 1, by = 0.25)</code> and <code>rep("A", 3)</code> make patterns.</li>
<li><b>Index by position:</b> <code>x[3]</code>, <code>x[c(1, 4)]</code>, <code>x[-2]</code> (all but the 2nd).</li>
<li><b>Index by condition:</b> <code>x[x &gt; 6]</code>. Combine conditions with <code>&amp;</code> (and) and <code>|</code> (or).</li>
<li><b>Vectorized math:</b> <code>x * 60</code> multiplies every element. Two vectors of the same length combine element by element.</li>
<li><b>One type per vector:</b> mixing numbers and text turns everything into text, which is why a single "7 hrs" breaks a numeric column (Chapter 0.6).</li>
<li><b>Missing values:</b> <code>NA</code>. Most summaries need <code>na.rm = TRUE</code> to skip them.</li></ul>
<p>The summary functions you'll use constantly all take a vector: <code>mean()</code>, <code>median()</code>, <code>sd()</code>, <code>min()</code>, <code>max()</code>, <code>sum()</code>, <code>length()</code>, <code>table()</code>.</p>
<p>A neat trick: <code>TRUE</code> counts as 1 and <code>FALSE</code> as 0, so <code>sum(x &gt; 6)</code> counts values above 6 and <code>mean(x &gt; 6)</code> gives their proportion.</p>`,
r:{code:String.raw`
sleep <- c(7, 5, 8, 6, 9, 4)

sleep[2]
sleep[sleep > 6]
sleep * 60

# Summaries
mean(sleep)
range(sleep)
sum(sleep > 6)     # how many slept more than 6 hours
mean(sleep > 6)    # what proportion

# One type per vector
mixed <- c(7, "8 hrs")
class(mixed)

# Missing values
with_na <- c(7, NA, 8)
mean(with_na)
mean(with_na, na.rm = TRUE)
`, expected:""},
task:'Make a vector of five quiz scores. Use one line to find the scores below 70, and another to find what proportion of scores are below 70.',
r2:{title:'Vectors from the study', data:'school_survey.csv', pkgs:[],
intro:`<p>Every column of the study is a vector. Here you'll summarize, filter and recode real variables, meet missing values in the wild, and use R's pipe, <code>|&gt;</code>, which passes a result into the next function.</p>`,
code2:String.raw`
survey <- read.csv("school_survey.csv")
sleep  <- survey$sleep_hrs

length(sleep)
summary(sleep)
sort(sleep)[1:5]                    # the five shortest sleepers
sum(sleep < 8); mean(sleep < 8)     # how many, and what share, slept under 8 hours

# Logical vectors as filters
is_g8 <- survey$grade == 8
round(c(grade8 = mean(sleep[is_g8]), others = mean(sleep[!is_g8])), 2)

# Recoding a whole vector at once
sleep_group <- ifelse(sleep < 8, "under 8 h", "8 h or more")
table(sleep_group)
sleep_band <- cut(sleep, breaks = c(0, 7, 8, 9, 13),
                  labels = c("<7", "7-8", "8-9", "9+"), right = FALSE)
table(sleep_band)

# Missing values in a real variable
intent <- survey$help_intent
sum(is.na(intent))
mean(intent)
mean(intent, na.rm = TRUE)

# The pipe: read it as "and then"
sleep |> mean() |> round(2)

# A vector drawn as a histogram (base R)
hist(sleep, breaks = 20, col = "#e8643c", border = "white",
     main = "Hours of sleep: one vector, 600 values", xlab = "Hours of sleep")
abline(v = mean(sleep), lwd = 3, lty = 2)
`, expected2:"", plots:[],
task:'Find the share of students with a help-seeking intention of 6 or 7 (ignore missing values). Hint: <code>mean(intent &gt;= 6, na.rm = TRUE)</code>.'},
practice(R,S){
 const v=R.ints(6,1,9),vs=`v &lt;- c(${v.join(', ')})`,t=R.int(0,4);
 if(t===0){const k=R.int(1,6);return{q:`<p>What does R print?</p><pre class="out">${vs}\nv[${k}]</pre>`,a:v[k-1],sol:`<b>${v[k-1]}.</b> R counts positions from 1, so v[${k}] is the ${k}${['st','nd','rd'][k-1]||'th'} value.`}}
 if(t===1){const th=R.int(3,7),n=v.filter(x=>x>th).length;return{q:`<p>What does R print?</p><pre class="out">${vs}\nsum(v &gt; ${th})</pre>`,a:n,sol:`<b>${n}.</b> v &gt; ${th} gives TRUE/FALSE for each value (${v.map(x=>x>th?'TRUE':'FALSE').join(', ')}). sum() counts TRUE as 1.`}}
 if(t===2){let i=R.int(1,5),j=R.int(i+1,6);return{q:`<p>What does R print?</p><pre class="out">${vs}\nsum(v[c(${i}, ${j})])</pre>`,a:v[i-1]+v[j-1],sol:`<b>${v[i-1]+v[j-1]}.</b> v[c(${i}, ${j})] selects positions ${i} and ${j}: ${v[i-1]} and ${v[j-1]}.`}}
 if(t===3){const m=Math.max(...v.slice(1));return{q:`<p>What does R print?</p><pre class="out">${vs}\nmax(v[-1])</pre>`,a:m,sol:`<b>${m}.</b> v[-1] drops the first value (${v[0]}), leaving ${v.slice(1).join(', ')}. The largest is ${m}.`}}
 const th=R.int(3,7),p=v.filter(x=>x>th).length/6;return{q:`<p>What does R print? Give two decimals.</p><pre class="out">${vs}\nround(mean(v &gt; ${th}), 2)</pre>`,a:+p.toFixed(2),hint:'two decimals',sol:`<b>${p.toFixed(2)}.</b> ${v.filter(x=>x>th).length} of 6 values are above ${th}, and the mean of TRUE/FALSE values is the proportion of TRUEs: ${v.filter(x=>x>th).length}/6.`};
},
terms:[['Vector','An ordered list of values of the same type, like one column of data.'],['Index','A position in a vector. R counts from 1.'],['Logical value','<code>TRUE</code> or <code>FALSE</code>, the result of a comparison like <code>x &gt; 6</code>.'],['<code>NA</code>','R\'s code for a missing value.'],['Vectorized','An operation that applies to every element at once, like <code>x * 60</code>.'],['Pipe (<code>|&gt;</code>)','Passes the result on its left into the function on its right; read it as "and then".']],
chapterTitle:'Vectors: thinking in whole columns',
chapter:`<p>A single number is rarely interesting in research. What matters is a whole set of numbers: every student's sleep, every response to an item, every school's mean. R's basic container for a set of values is the <b>vector</b>, and much of R's power comes from doing things to entire vectors at once. Once you think in vectors, a lot of statistics becomes a single line of code.</p>

<h3>Creating vectors</h3>
<p>The function <code>c()</code>, short for "combine", builds a vector from values:</p>
<pre>sleep &lt;- c(7, 5, 8, 6, 9, 4)</pre>
<p>Now <code>sleep</code> holds six numbers in a fixed order. Other ways to make vectors include sequences, <code>1:10</code> (the integers 1 to 10) and <code>seq(0, 1, by = 0.25)</code> (0, 0.25, 0.5, 0.75, 1), and repetition, <code>rep("control", 3)</code>. When you import a dataset, each column arrives as a vector, so everything in this chapter applies directly to real data.</p>
<p>A vector holds values of <b>one type</b>. If you mix types, R converts everything to the most flexible type, usually text. <code>c(7, "8 hrs")</code> becomes <code>"7" "8 hrs"</code>, two character strings, and you can no longer average it. This silent conversion is why one typo in a spreadsheet column can turn a whole numeric variable into text, a problem Lesson 2.6 teaches you to fix.</p>

<h3>Indexing: picking out values</h3>
<p>Square brackets select elements. R counts positions starting at 1, unlike many programming languages that start at 0.</p>
<table><tr><th>Code</th><th>Result</th><th>Meaning</th></tr>
<tr><td><code>sleep[2]</code></td><td>5</td><td>The second value</td></tr>
<tr><td><code>sleep[c(1, 3)]</code></td><td>7 8</td><td>Positions 1 and 3</td></tr>
<tr><td><code>sleep[2:4]</code></td><td>5 8 6</td><td>Positions 2 through 4</td></tr>
<tr><td><code>sleep[-1]</code></td><td>5 8 6 9 4</td><td>Everything except position 1</td></tr></table>
<p>Selecting by position is useful, but selecting by <b>condition</b> is what you'll use most.</p>

<h3>Logical vectors and conditional selection</h3>
<p>A comparison applied to a vector returns one TRUE or FALSE per element:</p>
<pre>sleep &gt; 6
# [1]  TRUE FALSE  TRUE FALSE  TRUE FALSE</pre>
<p>Put that logical vector inside the brackets and R keeps the elements where it's TRUE: <code>sleep[sleep &gt; 6]</code> returns 7, 8 and 9. Read it aloud as "the values of sleep where sleep is greater than 6."</p>
<p>Comparisons use <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>, <code>==</code> (equal) and <code>!=</code> (not equal). Combine conditions with <code>&amp;</code> (and) and <code>|</code> (or): <code>sleep &gt;= 6 &amp; sleep &lt;= 8</code> is TRUE for values from 6 to 8. The exclamation mark negates: <code>!is_grade8</code> means "not in grade 8."</p>
<div class="example"><b>Worked example: counting and proportions</b>Because TRUE counts as 1 and FALSE as 0, <code>sum(sleep &gt; 6)</code> counts the students sleeping more than 6 hours (3), and <code>mean(sleep &gt; 6)</code> gives their proportion (3/6 = 0.5). These two idioms answer a huge number of descriptive questions: how many students sought help, what share are first-generation, what percentage scored above a clinical cutoff.</div>

<h3>Vectorized arithmetic</h3>
<p>Arithmetic on a vector applies to every element. <code>sleep * 60</code> converts every value to minutes in one step. Two vectors of the same length combine element by element: if <code>pre</code> and <code>post</code> hold each student's scores at two times, <code>post - pre</code> gives every student's change score at once. This is called <b>vectorization</b>, and it's why R code for statistics is usually short: there's no need to write a loop that visits each student.</p>
<p>Summary functions do the reverse, taking a whole vector and returning one number: <code>mean()</code>, <code>median()</code>, <code>sd()</code>, <code>min()</code>, <code>max()</code>, <code>sum()</code>, <code>length()</code>. <code>summary()</code> gives several at once, and <code>table()</code> counts how often each value appears, which is ideal for categorical variables.</p>

<h3>Missing values</h3>
<p>Real data have holes. R represents a missing value as <code>NA</code> ("not available"), and it treats <code>NA</code> as contagious: <code>mean(c(7, NA, 8))</code> is <code>NA</code>, because the mean of a set containing an unknown value is unknown. To compute on the observed values only, add <code>na.rm = TRUE</code> ("remove NAs"): <code>mean(c(7, NA, 8), na.rm = TRUE)</code> gives 7.5.</p>
<p>That behavior is a feature. R refuses to quietly ignore missing data, so you're forced to notice it and decide what to do. <code>is.na(x)</code> returns TRUE for each missing value, so <code>sum(is.na(x))</code> counts them, a number you should report for every variable.</p>
<div class="warn"><b>Common mistake: testing for NA with ==</b><code>x == NA</code> doesn't work; it returns NA for every element, because comparing anything with an unknown value gives an unknown result. Always use <code>is.na(x)</code>.</div>

<h3>Recoding and the pipe</h3>
<p>Two functions turn numbers into categories. <code>ifelse(condition, yes, no)</code> applies a two-way rule to every element: <code>ifelse(sleep &lt; 8, "short", "enough")</code>. <code>cut()</code> splits a numeric vector into ranges, such as sleep bands, and returns a factor (R's type for categorical data). Recoding is common in research, for example turning a symptom score into "above" or "below" a screening cutoff. Remember that cutting a continuous variable throws away information, so keep the original for analysis.</p>
<p>Finally, the <b>pipe</b>, <code>|&gt;</code>, passes the result on its left as the first argument of the function on its right. These two lines are equivalent:</p>
<pre>round(mean(sleep), 2)
sleep |&gt; mean() |&gt; round(2)</pre>
<p>The second reads left to right as a sequence of steps: "take sleep, then compute the mean, then round to 2." With longer chains, pipes make data-analysis code far easier to read, and Lesson 0.3 relies on them.</p>

<div class="research"><b>In research</b>Inclusion criteria, subgroup analyses and cutoffs are all logical conditions on vectors. "Students in grades 6–8 with complete post-program data" becomes <code>grade %in% 6:8 &amp; !is.na(stigma_post)</code>. Writing criteria as code makes them exact and auditable, and it makes it easy to report how many cases each one removed.</div>

<div class="summary"><b>Summary</b><ul>
<li>A vector is an ordered set of values of one type; mixing types silently converts to text.</li>
<li>Brackets select by position (<code>x[2]</code>, <code>x[-1]</code>) or by condition (<code>x[x &gt; 6]</code>).</li>
<li>Comparisons return logical vectors; <code>sum()</code> counts TRUEs and <code>mean()</code> gives their proportion.</li>
<li>Arithmetic is vectorized, so it applies to every element at once.</li>
<li><code>NA</code> marks missing values; use <code>is.na()</code> and <code>na.rm = TRUE</code> deliberately.</li>
<li>The pipe <code>|&gt;</code> chains steps from left to right.</li></ul></div>`,
//@@story
story:{title:'Prologue 2: A whole column at once', panels:[
 {bg:'class', board:'c(7.5, 8, 6.5, 9)', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'A vector holds many values: like a whole column of sleep hours.'},{who:'mateo', x:240, mood:'think', flip:true}]},
 {bg:'class', board:'sleep * 60', chars:[{who:'mateo', x:85, mood:'surprised', say:'Wait, it converted EVERY value to minutes at once?'},{who:'amara', x:240, mood:'happy', flip:true, say:'Vectorized!'}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'think', say:'And one missing value makes the mean NA. R is being honest.'},{who:'linh', x:240, mood:'smile', flip:true, say:'na.rm = TRUE!'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', say:'Square brackets pick values: x[2] is the second, x[x > 8] are the big ones.'}]}
]},
pictures:[
 {at:'Indexing: picking out values</h3>', svg:'<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A vector of five sleep values in boxes, numbered 1 to 5, with the second highlighted."><rect width="320" height="120" fill="#f3f7ff"/>'+[7.5,8,6.5,9,7].map(function(v,i){var x=20+i*58;return '<rect x="'+x+'" y="40" width="50" height="40" rx="6" fill="'+(i===1?'#e8643c':'#fff')+'" stroke="#0f8f7e" stroke-width="2.5"/><text x="'+(x+25)+'" y="66" text-anchor="middle" font-size="16" font-weight="700" fill="'+(i===1?'#fff':'#15171c')+'">'+v+'</text><text x="'+(x+25)+'" y="98" text-anchor="middle" font-size="12" fill="#666">['+(i+1)+']</text>'}).join('')+'<text x="160" y="24" text-anchor="middle" font-size="13" font-family="monospace">sleep[2] → 8</text></svg>', caption:'Every value in a vector has a position. Square brackets pick by position or by a TRUE/FALSE rule.'},
 {at:'Missing values</h3>', tip:'NA means "unknown." Any math with an unknown is unknown, so tell R to skip NAs on purpose: <code>na.rm = TRUE</code>.'}
],
challenges:[
 {title:'Build a vector', who:'linh', mood:'excited', ask:'Make a vector of five students\' sleep and get its mean.',
  task:'<p><code>c()</code> combines values. Add a fifth value, 7.</p>',
  starter:String.raw`
sleep <- c(7.5, 8, 6.5, 9, ___)
length(sleep)
mean(sleep)
`, solution:String.raw`
sleep <- c(7.5, 8, 6.5, 9, 7)
length(sleep)
mean(sleep)
`, check:String.raw`
if (!exists("sleep") || length(sleep) != 5 || sleep[5] != 7) "The fifth value should be 7." else TRUE
`, hint:'Replace the blank with 7.', win:'Five values, mean 7.6.', data:false},
 {title:'Pick values with a rule', who:'mateo', mood:'think', ask:'Which students sleep more than 8 hours?',
  task:'<p>A comparison gives TRUE/FALSE for each value; put it in brackets to keep the TRUE ones.</p>',
  starter:String.raw`
sleep <- c(7.5, 8, 6.5, 9, 7, 10, 8.5)
long <- sleep[sleep ___ 8]
long
`, solution:String.raw`
sleep <- c(7.5, 8, 6.5, 9, 7, 10, 8.5)
long <- sleep[sleep > 8]
long
`, check:String.raw`
if (!exists("long") || !identical(long, c(9, 10, 8.5))) "Use the greater-than sign: >" else TRUE
`, hint:'"More than" is <code>&gt;</code>.', win:'9, 10 and 8.5. Logical indexing is how you filter data.', data:false},
 {title:'Handle a missing value', who:'rivera', mood:'think', ask:'One student skipped the question. Get the mean anyway.',
  task:'<p>Run it once with the blank removed to see the NA, then fill it in.</p>',
  starter:String.raw`
stigma <- c(2.5, 3, NA, 2, 3.5)
avg <- mean(stigma, na.rm = ___)
avg
`, solution:String.raw`
stigma <- c(2.5, 3, NA, 2, 3.5)
avg <- mean(stigma, na.rm = TRUE)
avg
`, check:String.raw`
if (!exists("avg") || is.na(avg) || avg != 2.75) "Set na.rm = TRUE." else TRUE
`, hint:'<code>TRUE</code> tells R to remove the NA.', win:'2.75, the mean of the four known values.', data:false}
],
//@@end
//@@comic
comic:[{"cap": "Linh shows the group how a whole column of numbers lives in R.", "bg": "class", "boardText": "sleep <- c(7.5, 8, 6.5, 9)", "w": 2, "chars": [{"who": "linh", "mood": "excited", "pose": "point", "say": "c() combines values into a VECTOR. A survey column is just a vector!", "x": 160}]}, {"cap": "Creating vectors.", "w": 2, "board": "<pre class=\"out\">sleep <- c(7.5, 8, 6.5, 9, 7)\n1:5                  # 1 2 3 4 5\nseq(0, 1, by = 0.25)\nrep(\"CRMHL\", 3)\nlength(sleep)        # 5</pre>", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Indexing: square brackets pick values.", "w": 2, "chars": [{"who": "mateo", "mood": "think", "say": "Negative numbers DROP positions?", "x": 60}], "board": "<pre class=\"out\">sleep[2]          # 8\nsleep[c(1, 3)]    # 7.5 6.5\nsleep[-1]         # everything except the first</pre>", "bg": "#ffffff"}, {"cap": "Logical vectors and conditional selection.", "bg": "class", "boardText": "sleep > 8", "w": 2, "chars": [{"who": "amara", "mood": "excited", "pose": "point", "say": "A comparison gives TRUE/FALSE for every value. Put it in brackets to keep the TRUE ones: sleep[sleep > 8].", "x": 85}, {"who": "linh", "mood": "smile", "say": "And sum(sleep > 8) counts them, because TRUE counts as 1!", "x": 240, "flip": true}]}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "surprised", "say": "sleep * 60 converted every value at once?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "happy", "say": "Vectorized arithmetic! No loop needed.", "x": 160}]}, {"cap": "Missing values.", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "NA means \"unknown.\" Any math with an unknown is unknown, so skip NAs on purpose.", "x": 60}], "board": "<pre class=\"out\">stigma <- c(2.5, 3, NA, 2)\nmean(stigma)                # NA\nmean(stigma, na.rm = TRUE)  # 2.5\nis.na(stigma)               # FALSE FALSE TRUE FALSE</pre>", "bg": "#ffffff"}, {"pic": 1, "w": 2}, {"cap": "Recoding and the pipe.", "w": 2, "chars": [{"who": "amara", "mood": "smile", "say": "Read |> as \"and then\": take sleep, and then average it, and then round it.", "x": 60}], "board": "<pre class=\"out\">ifelse(sleep >= 8, \"enough\", \"short\")\nsleep |> mean() |> round(1)</pre>", "bg": "#ffffff"}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "pose": "wave", "say": "Vectors, brackets, TRUE/FALSE and NA: that's most of R right there!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'<code>x &lt;- c(10, 20, 30, 40)</code>. What is <code>x[-2]</code>?',o:['20','10 30 40','10 20 30'],a:1,w:'A negative index drops that position.'},
 {q:'<code>mean(c(2, 4, NA))</code> returns:',o:['3','NA','An error'],a:1,w:'Any NA makes the result NA unless you add na.rm = TRUE.'},
 {q:'<code>sum(c(3, 8, 9) &gt; 5)</code> returns:',o:['2','17','TRUE'],a:0,w:'The comparison gives FALSE, TRUE, TRUE, and summing counts the TRUEs.'}],
read:'<a href="https://r4ds.hadley.nz">R for Data Science</a> (free online), the "Logical vectors" and "Numbers" chapters.',
next:['0.3 Data frames','0-3-data-frames.html']
});
