Lesson({
id:'0.1', level:0, topic:'Getting started with R', title:'R basics: objects and assignment',
question:'How does R remember things?',
intro:`<p>R is a language you talk to one line at a time. Each line either computes something and shows it, or stores a result under a name so you can use it later. That stored thing is called an <b>object</b>.</p><p>You don't need to install anything to start: every lesson on this site has a live R box. When you're ready to install R on your computer, the setup steps are in the "How it works" section below.</p>`,
predict:{q:'R runs these three lines in order: <code>x &lt;- 5</code>, then <code>y &lt;- x</code>, then <code>x &lt;- 10</code>. What is <code>y</code> now?', options:['5','10','An error'], answer:0,
 go:'Step through the code one line at a time and watch R\'s memory (the environment) change.',
 reveal:'<code>y &lt;- x</code> copies the value 5 into y at that moment. Changing x afterward doesn\'t reach back and change y. Objects hold values, not links to other objects.'},
lab(el,A){
 const lines=[['x <- 5','x',5,null],['y <- x','y',5,null],['x <- 10','x',10,null],['x + y',null,null,'[1] 15'],['sleep_hours <- c(7, 6.5, 8)','sleep_hours','7  6.5  8',null],['mean(sleep_hours)',null,null,'[1] 7.166667']];
 const st=A.state; st.i=st.i??0;
 const code=A.div(el),env=A.div(el),out=A.div(el,'out');
 const draw=()=>{const mem={};let o='';for(let k=0;k<st.i;k++){const[,n,v,p]=lines[k];if(n)mem[n]=v;if(p)o=p}
  code.innerHTML=`<pre class="out" style="margin:8px 0">${lines.map((l,k)=>`<span style="${k===st.i-1?'background:color-mix(in srgb,var(--c) 22%,transparent);':''}${k>=st.i?'opacity:.45':''}">&gt; ${A.S.esc(l[0])}</span>`).join('\n')}</pre>`;
  env.innerHTML=`<p class="small mute" style="margin:6px 0">Environment (R's memory)</p><div class="chips">${Object.keys(mem).length?Object.entries(mem).map(([n,v])=>`<span style="border:1.5px solid var(--c);border-radius:10px;padding:6px 10px;font:14px 'JetBrains Mono',monospace"><b>${n}</b> = ${v}</span>`).join(''):'<span class="small mute">empty</span>'}</div>`;
  out.textContent=o?'Console output: '+o:'Console output appears here.';
  if(st.i>=3&&st.i<lines.length)A.say('Notice y is still 5. Keep stepping.');if(st.i===lines.length)A.done();};
 const b=A.div(el,'btns');A.button(b,'Run next line',()=>{if(st.i<lines.length){st.i++;A.save();draw()}},'primary');A.button(b,'Start over',()=>{st.i=0;A.save();draw()});
 draw();
},
mathTitle:'How R works, and how to set it up',
math:`<h3>The essentials</h3>
<ul class="steps"><li><b>Assignment:</b> <code>&lt;-</code> stores a value under a name: <code>age &lt;- 14</code>. (You'll also see <code>=</code>; <code>&lt;-</code> is the R convention.)</li>
<li><b>Names</b> can contain letters, numbers, dots and underscores, and must start with a letter (or a dot not followed by a number). They're case-sensitive: <code>Sleep</code> and <code>sleep</code> are different objects.</li>
<li><b>Functions</b> do things: <code>mean(x)</code>, <code>sqrt(16)</code>, <code>round(3.14159, 2)</code>. The values inside the parentheses are <b>arguments</b>.</li>
<li><b>Comments</b> start with <code>#</code>. R ignores them, but future you won't.</li>
<li><b>Basic types:</b> numbers (<code>7.5</code>), text in quotes (<code>"Spanish"</code>) and logicals (<code>TRUE</code>, <code>FALSE</code>).</li></ul>
<p>R follows normal math order: \\(2 + 3 \\times 4 = 14\\), and \\((2 + 3) \\times 4 = 20\\). Powers use <code>^</code>: <code>2^3</code> is 8.</p>
<h3>Install R and RStudio on your computer</h3>
<ol class="steps"><li>Install <b>R</b> from <a href="https://cran.r-project.org">CRAN</a>: choose your operating system and download the latest release.</li>
<li>Install <b>RStudio Desktop</b> from <a href="https://posit.co/download/rstudio-desktop/">Posit</a> (free). RStudio is the workspace; R is the engine underneath.</li>
<li>Open RStudio. You'll see the <b>Console</b> (where R runs), the <b>Source</b> pane (scripts you save), the <b>Environment</b> (objects in memory, like the boxes above) and a <b>Files/Plots/Help</b> pane.</li>
<li>Go to File → New File → R Script, type <code>2 + 2</code>, and press Ctrl+Enter (Cmd+Enter on a Mac) to run that line.</li></ol>`,
rTitle:'Your first R code',
r:{code:String.raw`
# R as a calculator
2 + 3 * 4
(2 + 3) * 4
sqrt(16)

# Storing values in objects
x <- 5
y <- x
x <- 10
y            # still 5

# Text and logical values
language <- "Spanish"
is_teen  <- TRUE
class(language)
class(is_teen)

# A function with two arguments
round(3.14159, digits = 2)
`, expected:""},
task:'Make an object called <code>my_sleep</code> with how many hours you slept last night. Then compute how many minutes that is.',
r2:{title:'Meet the CRMHL school study', data:'school_survey.csv', pkgs:[],
intro:`<p>Throughout the course you'll analyze one study: 600 middle schoolers in 20 schools, where half the schools taught a culturally relevant mental health literacy (CRMHL) curriculum. You'll measure stigma, help-seeking, mental health knowledge and more. Today: load it, look at it, and write your first function.</p>`,
code2:String.raw`
# Load the case study (in RStudio, put the CSV in your project folder first)
survey <- read.csv("school_survey.csv")

# How big is it, and what's in it?
dim(survey)                 # rows (students) and columns (variables)
names(survey)
head(survey[, 1:6], 3)

# Each column is a vector you can pull out with $
class(survey$grade)
class(survey$home_language)
class(survey$first_gen)

# Store results in objects, then use them
n_students <- nrow(survey)
n_schools  <- length(unique(survey$school_id))
n_students / n_schools      # students per school

# Your first function: the proportion of TRUE values, ignoring missing ones
prop_true <- function(x) {
  mean(x, na.rm = TRUE)
}
prop_true(survey$first_gen)          # share of first-generation students
prop_true(survey$sought_help == 1)   # share who sought help

# A first graph (base R): how many students are in each condition?
barplot(table(survey$condition), col = c("#0f8f7e", "grey70"),
        main = "Students in each condition", ylab = "Number of students")
`, expected2:"", plots:[],
task:'Use <code>prop_true()</code> to find the share of students in grade 8. Then change the function so it returns a percentage rounded to one decimal.'},
practice(R,S){
 const t=R.int(0,2);
 if(t===0){const a=R.int(2,9),b=R.int(2,6);return{q:`<p>What does R print after running these lines?</p><pre class="out">x &lt;- ${a}\ny &lt;- x * ${b}\nx &lt;- x + 10\ny</pre>`,a:a*b,sol:`<b>${a*b}.</b> y was computed as ${a} × ${b} = ${a*b} when x was ${a}. Changing x afterward doesn't change y, because y holds a value, not a link to x.`}}
 if(t===1){const a=R.int(1,20),b=R.int(1,20);return{q:`<p>What does R print?</p><pre class="out">total &lt;- ${a} + ${b}\ntotal &lt;- total * 2\ntotal</pre>`,a:2*(a+b),sol:`<b>${2*(a+b)}.</b> total starts as ${a+b}; the second line replaces it with ${a+b} × 2 = ${2*(a+b)}. An object can be overwritten by assigning to the same name.`}}
 const a=R.int(2,9),b=R.int(2,5),c=R.int(2,6);return{q:`<p>What does R print?</p><pre class="out">${a} + ${b} * ${c}</pre>`,a:a+b*c,sol:`<b>${a+b*c}.</b> Multiplication comes before addition: ${b} × ${c} = ${b*c}, then ${a} + ${b*c} = ${a+b*c}. To add first you'd write (${a} + ${b}) * ${c} = ${(a+b)*c}.`};
},
terms:[['R','A free programming language built for statistics and graphics.'],['RStudio','A free program that gives R a friendly workspace: a console, a script editor and panes for files and plots.'],['Console','Where R runs a line and shows the result immediately.'],['Object','A named container that holds a value, such as <code>x</code> holding 5.'],['Assignment (<code>&lt;-</code>)','Storing a value in an object.'],['Function','A command that takes inputs (arguments) and returns a result, such as <code>mean(x)</code>.']],
chapterTitle:'Talking to R: values, objects and functions',
chapter:`<p>Learning R is less like learning software and more like learning a small language. You type a sentence, R answers. If the sentence is grammatical, you get a result; if not, R tells you, sometimes cryptically, what it couldn't understand. This chapter teaches the grammar you need for every later lesson: values, objects that store them, and functions that act on them.</p>

<h3>Why a programming language?</h3>
<p>Many researchers learned statistics with point-and-click software such as SPSS. Menus are fine for a single analysis, but they leave no record of what you clicked. Months later, when a committee member asks how you computed a scale score or which cases you excluded, the honest answer is often "I'm not sure." In R, every step is a line of text. The text <i>is</i> the record. Rerun it and you get the same result, which is the core of reproducible research.</p>
<p>R is also free, runs on every operating system, and has over 20,000 add-on packages written by statisticians, including the authors of many methods you'll use, such as multilevel models, structural equation models and multiple imputation. When a new method is published, an R implementation often appears first.</p>

<h3>The console: R as a calculator</h3>
<p>The simplest conversation with R is arithmetic. Type <code>2 + 3</code> in the console, press Enter, and R replies <code>[1] 5</code>. The <code>[1]</code> isn't part of the answer; it's R numbering the first element of its output, which becomes useful later when output runs across several lines.</p>
<p>R follows the order of operations you learned in school: parentheses first, then powers (<code>^</code>), then multiplication and division, then addition and subtraction.</p>
<div class="example"><b>Worked example</b><code>2 + 3 * 4</code> gives 14, because R multiplies first (3 × 4 = 12) and then adds 2. <code>(2 + 3) * 4</code> gives 20, because the parentheses force the addition first. <code>2^3</code> gives 8, and <code>10 / 4</code> gives 2.5.</div>
<p>When an expression is long, add parentheses even when they aren't strictly needed. Code is read far more often than it's written, and clarity prevents mistakes.</p>

<h3>Objects: giving names to values</h3>
<p>Computing a number and losing it immediately isn't very useful. To keep a result, you <b>assign</b> it to a name with the arrow <code>&lt;-</code>, typed as a less-than sign followed by a hyphen:</p>
<pre>n_students &lt;- 600
n_schools  &lt;- 20
n_students / n_schools</pre>
<p>The first two lines print nothing; they quietly store values. The third uses the stored values and prints 30. The named thing is called an <b>object</b>, and RStudio lists every object you've created in its Environment pane.</p>
<p>A useful mental model is a label attached to a value. When you write <code>y &lt;- x</code>, R looks up the value currently labeled <code>x</code> and attaches the label <code>y</code> to that value. If you later write <code>x &lt;- 10</code>, the label <code>x</code> moves to a new value, but <code>y</code> keeps pointing at the old one. That's why, in this lesson's experiment, <code>y</code> stayed 5. Objects in R hold values, not live links to other objects.</p>
<div class="warn"><b>Common mistake: expecting objects to update</b>Spreadsheet users often expect R to behave like a spreadsheet, where changing one cell recalculates every formula that depends on it. R doesn't. If you change your data, you must rerun the lines that use it. This is one reason to keep your work in a script you can rerun from top to bottom.</div>

<h4>Naming objects well</h4>
<p>Names must start with a letter and can contain letters, numbers, dots and underscores. They're <b>case-sensitive</b>: <code>Stigma</code>, <code>stigma</code> and <code>STIGMA</code> are three different objects. A common, readable convention is lowercase words joined by underscores, called snake case: <code>stigma_post</code>, <code>mean_sleep</code>, <code>n_schools</code>. Choose names that say what the object holds. <code>x2</code> means nothing to a reader in six months; <code>stigma_change</code> explains itself.</p>
<p>You'll also see <code>=</code> used for assignment (<code>x = 5</code>). It usually works, but the R community uses <code>&lt;-</code>, and keeping <code>=</code> for naming function arguments avoids confusion. Never confuse either with <code>==</code>, which asks a question: "are these equal?"</p>

<h3>Types of values</h3>
<p>Every value in R has a type, and the type decides what you can do with it. Three types cover most of what you'll meet early on:</p>
<table><tr><th>Type</th><th>Examples</th><th>Typical use</th></tr>
<tr><td>Numeric</td><td><code>7</code>, <code>6.5</code>, <code>-99</code></td><td>Scores, counts, hours</td></tr>
<tr><td>Character (text)</td><td><code>"Spanish"</code>, <code>"S01"</code></td><td>Names, labels, categories</td></tr>
<tr><td>Logical</td><td><code>TRUE</code>, <code>FALSE</code></td><td>Yes/no answers and comparisons</td></tr></table>
<p>Text always goes in quotes. Without quotes, R thinks <code>Spanish</code> is the name of an object and complains that it can't find it. The function <code>class()</code> tells you an object's type, and it's the first thing to check when something behaves strangely.</p>
<p>Logical values have a hidden talent: in arithmetic, <code>TRUE</code> counts as 1 and <code>FALSE</code> as 0. You'll use this constantly. Adding up a set of TRUE/FALSE answers counts the TRUEs, and averaging them gives a proportion.</p>

<h3>Functions: verbs that act on values</h3>
<p>A <b>function</b> takes inputs, does something, and returns a result. You call it by name followed by parentheses: <code>sqrt(16)</code> returns 4. The inputs are called <b>arguments</b>. Many functions take several:</p>
<pre>round(3.14159, digits = 2)   # 3.14</pre>
<p>Here <code>3.14159</code> is matched to the first argument by position, and <code>digits = 2</code> is matched by name. Named arguments make code self-explanatory, and they let you skip arguments you don't need, because most arguments have <b>defaults</b>. <code>round(3.14159)</code> works too; <code>digits</code> defaults to 0, giving 3.</p>
<p>Functions can be nested, and R evaluates them from the inside out. <code>round(sqrt(10), 2)</code> first computes the square root (3.162...) and then rounds it (3.16). Deep nesting becomes hard to read, which is why Lesson 0.2 introduces the pipe, a way to write the same steps left to right.</p>
<h4>Writing your own functions</h4>
<p>You can also create functions. If you often compute a percentage rounded to one decimal, write it once:</p>
<pre>pct &lt;- function(x) {
  round(100 * mean(x, na.rm = TRUE), 1)
}
pct(c(TRUE, FALSE, TRUE, TRUE))   # 75</pre>
<p>The function's body runs whenever you call it, with <code>x</code> replaced by whatever you pass in. Writing small functions for repeated tasks reduces copy-and-paste errors, which are a major source of mistakes in research code.</p>

<h3>Comments and scripts</h3>
<p>Anything after a <code>#</code> is a <b>comment</b>: R ignores it, but people read it. Good comments explain <i>why</i>, not what. <code># reverse-code item 2 because it's negatively worded</code> is useful; <code># subtract from 6</code> repeats the code.</p>
<p>Type in the console to experiment, but put anything you want to keep in a <b>script</b> (File → New File → R Script in RStudio). Run the current line with Ctrl+Enter (Cmd+Enter on a Mac). By the end of Module 0, you'll write a full analysis script that runs from raw data to an APA-style sentence.</p>

<div class="research"><b>In research</b>An analysis is a chain of named objects: the raw data, the cleaned data, a model, its results, a table. Naming each step clearly (<code>survey_raw</code>, <code>survey_clean</code>, <code>fit_stigma</code>) turns your script into readable documentation of your methods, which is exactly what a committee or reviewer needs to evaluate your work.</div>

<div class="summary"><b>Summary</b><ul>
<li>R is a language: you type expressions and R evaluates them, following the usual order of operations.</li>
<li><code>&lt;-</code> stores a value in a named object. Objects hold values, not links, so changing one object doesn't update others.</li>
<li>Names are case-sensitive. Use clear snake_case names.</li>
<li>Values have types (numeric, character, logical); text needs quotes, and <code>class()</code> reveals the type.</li>
<li>Functions take arguments by position or name, often with defaults, and you can write your own.</li>
<li>Keep work in a commented script so it can be rerun and checked.</li></ul></div>`,
//@@story
story:{title:'Prologue: Meet R', panels:[
 {bg:'office', chars:[{who:'rivera', x:85, mood:'happy', pose:'wave', say:'Our survey data are ready. This year we analyze it ourselves, in R!'},{who:'mateo', x:240, mood:'worried', flip:true, say:'Code? I\'m not a programmer.'}]},
 {bg:'class', board:'> 2 + 2', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'Start with R as a calculator. Type 2 + 2, press run.'},{who:'mateo', x:240, mood:'surprised', flip:true, say:'It said 4!'}]},
 {bg:'class', board:'students <- 600', chars:[{who:'amara', x:85, mood:'smile', say:'And the arrow saves a value under a name.'},{who:'mateo', x:240, mood:'happy', flip:true, say:'Okay. I can do this.'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Hoot! I\'m Sigma. Every coding challenge on this site is a chance to try, break and fix things. Breaking things is learning.'}]}
]},
pictures:[
 {at:'Objects: giving names to values</h3>', svg:'<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A labeled box named n_students holding the value 600, with an arrow showing assignment."><rect width="320" height="140" fill="#f3f7ff"/><rect x="170" y="40" width="120" height="70" rx="10" fill="#fff" stroke="#0f8f7e" stroke-width="3"/><rect x="170" y="24" width="120" height="24" rx="8" fill="#0f8f7e"/><text x="230" y="41" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">n_students</text><text x="230" y="88" text-anchor="middle" font-size="26" font-weight="700" fill="#15171c">600</text><text x="40" y="82" font-size="22" font-family="monospace" fill="#15171c">600</text><path d="M88,76 L160,76" stroke="#e8643c" stroke-width="4"/><path d="M150,68 L162,76 L150,84" fill="none" stroke="#e8643c" stroke-width="4"/><text x="124" y="104" text-anchor="middle" font-size="16" font-family="monospace" fill="#e8643c">&lt;-</text></svg>', caption:'An object is a labeled box. <code>n_students &lt;- 600</code> puts 600 in a box named n_students.'},
 {at:'Functions: verbs that act on values</h3>', tip:'Functions are verbs: <code>mean()</code>, <code>round()</code>, <code>sqrt()</code>. What goes in the parentheses is what they act on.'}
],
challenges:[
 {title:'R as a calculator', who:'mateo', mood:'worried', ask:'How many students per school, if 600 students are in 20 schools?',
  task:'<p>Divide and store the answer in <code>per_school</code>.</p>',
  starter:String.raw`
per_school <- 600 ___ 20
per_school
`, solution:String.raw`
per_school <- 600 / 20
per_school
`, check:String.raw`
if (!exists("per_school") || per_school != 30) "Use the division operator: /" else TRUE
`, hint:'Division in R is a forward slash.', win:'30. Mateo just wrote his first line of R.', data:false},
 {title:'Make an object, use it', who:'linh', mood:'excited', ask:'Store how many students sought help, then turn it into a percentage.',
  task:'<p>179 of 564 students sought help. Store 179 in <code>helped</code>, then compute the percentage and round it.</p>',
  starter:String.raw`
helped <- ___
answered <- 564
pct <- round(helped / answered * 100, 1)
pct
`, solution:String.raw`
helped <- 179
answered <- 564
pct <- round(helped / answered * 100, 1)
pct
`, check:String.raw`
if (!exists("pct") || pct != 31.7) "helped should be 179." else TRUE
`, hint:'Put the number 179 after the arrow.', win:'31.7%. You used objects inside a calculation and a function.', data:false},
 {title:'Types of values', who:'amara', mood:'think', ask:'What type is each of these?',
  task:'<p><code>class()</code> tells you an object\'s type. Make <code>my_name</code> a character string with your name in quotes.</p>',
  starter:String.raw`
my_name <- ___
class(my_name)
class(600)
class(TRUE)
`, solution:String.raw`
my_name <- "JZ"
class(my_name)
class(600)
class(TRUE)
`, check:String.raw`
if (!exists("my_name") || !is.character(my_name)) "Put your name in quotes, like \"JZ\"." else TRUE
`, hint:'Text needs quotation marks.', win:'character, numeric, logical: the three types you\'ll use most.', data:false}
],
//@@end
//@@comic
comic:[{"cap": "Ms. Rivera opens R on the office computer. Mateo looks nervous.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "Why learn a programming language instead of clicking menus? Because a script is a written record. Anyone can rerun it and get the same answer.", "x": 85}, {"who": "mateo", "mood": "worried", "say": "Even me?", "x": 240, "flip": true}]}, {"cap": "The console: R as a calculator.", "w": 2, "chars": [{"who": "linh", "mood": "excited", "pose": "point", "say": "Type an expression, run it, and R prints the answer. <b>#</b> starts a comment R ignores.", "x": 60}], "board": "<pre class=\"out\">2 + 2        # 4\n600 / 20     # 30\n3^2          # 9\nsqrt(16)     # 4</pre>", "bg": "#ffffff"}, {"bg": "class", "boardText": "n_students <- 600", "w": 2, "chars": [{"who": "amara", "mood": "smile", "pose": "point", "say": "The arrow <code>&lt;-</code> stores a value in an object with a name. Then you can reuse it.", "x": 85}, {"who": "mateo", "mood": "surprised", "say": "So n_students now \"holds\" 600?", "x": 240, "flip": true}]}, {"pic": 0, "w": 2}, {"cap": "Types of values.", "w": 2, "chars": [{"who": "linh", "mood": "think", "say": "Names are case-sensitive: Survey and survey are different objects!", "x": 60}], "board": "<ul><li><b>numeric</b>: 7.5, 600</li><li><b>character</b> (text, in quotes): \"Spanish\"</li><li><b>logical</b>: TRUE or FALSE</li></ul>\nCheck a type with <code>class(x)</code>. Text without quotes makes R look for an object with that name, and it complains.", "bg": "#ffffff"}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "What's round(7.256, 1)?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "amara", "mood": "happy", "say": "A function! It takes inputs in parentheses and gives back 7.3.", "x": 160}]}, {"pic": 1, "w": 2}, {"cap": "Arguments have names.", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "Named arguments make code readable. ?round opens the help page.", "x": 60}], "board": "<pre class=\"out\">round(x = 7.256, digits = 1)\nmean(c(4, 5, 9))\nhelp(round)      # or ?round</pre>", "bg": "#ffffff"}, {"cap": "Comments and scripts.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "happy", "say": "Write your steps in a script, explain them with # comments, and save it. Your future self will thank you.", "x": 85}, {"who": "sigma", "mood": "happy", "say": "Try it, break it, fix it. That's how everyone learns R!", "x": 240, "flip": true}]}],
//@@endcomic
quiz:[
 {q:'What does <code>&lt;-</code> do?',o:['Compares two values','Stores a value under a name','Prints a value'],a:1,w:'It\'s the assignment operator: the name on the left now holds the value on the right.'},
 {q:'You created <code>score</code> but typed <code>Score</code>. What happens?',o:['R uses score','R says the object isn\'t found','R creates a new object'],a:1,w:'Names are case-sensitive, so Score is a different, nonexistent object.'},
 {q:'What does <code>(1 + 2)^2</code> return?',o:['5','6','9'],a:2,w:'Parentheses first: 3, then squared: 9.'}],
read:'Wickham, Çetinkaya-Rundel &amp; Grolemund, <a href="https://r4ds.hadley.nz">R for Data Science</a> (2nd ed., free online), the "Workflow: basics" chapter.',
next:['0.2 Vectors','0-2-vectors.html']
});
