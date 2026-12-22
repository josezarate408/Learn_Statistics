Lesson({
id:'0.4', level:0, topic:'Getting started with R', title:'R basics: errors, help and packages',
question:'What do I do when R says no?',
intro:`<p>Every R user, beginner or expert, sees error messages every day. They look intimidating but usually say exactly what's wrong. Reading them calmly is the most important beginner skill.</p>
<p>You ran <code>sleep &lt;- c(7, 6, 8)</code>, then <code>mean(Sleep)</code>. R replied: <code>Error: object 'Sleep' not found</code>.</p>`,
predict:{q:'what\'s the problem?', options:['The data are missing','R is case-sensitive, and Sleep doesn\'t exist','mean() can\'t handle vectors'], answer:1,
 go:'Match each error message to its most likely fix. Tap the fix you think is right.',
 reveal:'"Object not found" almost always means a typo, a capital letter, or a line you haven\'t run yet. The message names the culprit, so read it before changing anything.'},
lab(el,A){
 const items=[
  ['Error: object \'Sleep\' not found',['Reinstall R','Check spelling and capitals, and that you ran the line creating it','Add na.rm = TRUE'],1,'Names are case-sensitive, and objects only exist after their line runs.'],
  ['Error in library(lme4) : there is no package called \'lme4\'',['Run install.packages("lme4") once, then library(lme4)','Restart the computer','Rename the package'],0,'Install a package once per computer; load it with library() in each session.'],
  ['Error: unexpected \')\' in "mean(c(7, 6, 8)))"',['The data have an outlier','There\'s an extra closing parenthesis','mean() is broken'],1,'Count parentheses: every ( needs exactly one ). RStudio highlights matching pairs.'],
  ['Warning: NAs introduced by coercion',['Ignore it, warnings never matter','Some text couldn\'t be converted to a number; check which values became NA','R has crashed'],1,'Warnings don\'t stop R, but they flag possible data problems (Chapter 0.6).'],
  ['Error in read.csv("survey.csv") : cannot open file \'survey.csv\'',['The file isn\'t in the working directory, or the name is misspelled','The CSV is too big','R can\'t read CSV files'],0,'Check getwd(), or open an RStudio Project in the folder containing the file.'],
  ['Error in mean(dat$Sleep) : ... argument is not numeric or logical: returning NA',['The column name is wrong, so dat$Sleep is NULL','The data need sorting','Add more data'],0,'$ with a misspelled column name quietly returns NULL. Check names(dat).']];
 const st=A.state; st.a=st.a||{};
 const box=A.div(el);
 const draw=()=>{box.innerHTML=items.map(([m,o,a,w],i)=>`<div style="margin:12px 0"><pre class="out" style="margin:0 0 6px;color:var(--bad)">${A.S.esc(m)}</pre><div class="opts">${o.map((t,j)=>`<button data-i="${i}" data-j="${j}" class="${st.a[i]===undefined?'':j===a?'right':st.a[i]===j?'wrong':''}">${t}</button>`).join('')}</div>${st.a[i]===undefined?'':`<p class="small mute" style="margin:6px 0 0">${w}</p>`}</div>`).join('');
  const k=Object.keys(st.a).length;if(k===items.length)A.done(`You matched ${items.filter((it,i)=>st.a[i]===it[2]).length} of ${items.length} on the first try.`);else if(k)A.say(`${k} of ${items.length} answered.`);};
 box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;if(st.a[i]!==undefined)return;st.a[i]=+b.dataset.j;A.save();draw()});
 draw();
},
mathTitle:'Getting unstuck: errors, help and packages',
math:`<h3>A debugging routine</h3>
<ol class="steps"><li><b>Read the message</b> and find the name or symbol it mentions.</li>
<li><b>Check the obvious:</b> spelling, capitals, quotes, commas and matching parentheses.</li>
<li><b>Check the object:</b> run <code>str(x)</code> or <code>class(x)</code>. Is it the type you think?</li>
<li><b>Run line by line</b> to find the first line that fails.</li>
<li><b>Search the exact message</b> online, or paste the code and error to an AI assistant and ask it to explain, not just fix.</li></ol>
<p><b>Errors</b> stop the code. <b>Warnings</b> let it continue but flag something worth checking. <b>Messages</b> are just information.</p>
<h3>Help pages</h3>
<p><code>?mean</code> opens the help page for <code>mean()</code>. Read the <b>Usage</b> (arguments and defaults), <b>Arguments</b> (what each one means) and, most useful, the <b>Examples</b> at the bottom, which you can copy and run. <code>??regression</code> searches all help pages.</p>
<h3>Packages</h3>
<p>Packages add functions written by others. There are over 20,000 on CRAN.</p>
<ul class="steps"><li><code>install.packages("lme4")</code>: download once per computer.</li>
<li><code>library(lme4)</code>: load it at the top of every script that uses it.</li></ul>
<p>Packages you'll meet in this course: <code>lme4</code> (multilevel models), <code>mice</code> (missing data), <code>lavaan</code> (SEM) and the <code>tidyverse</code> family for data wrangling.</p>`,
r:{code:String.raw`
sleep <- c(7, 6, 8)

# Catching an error so you can read it without stopping the script
tryCatch(mean(Sleep), error = function(e) conditionMessage(e))

# A warning: text that can't become a number turns into NA
as.numeric(c("7", "8 hrs", "6"))

# Inspecting objects when something looks wrong
class(sleep)
str(sleep)

# Which packages are loaded right now?
search()[1:3]

# Help: run these in RStudio to open the help pages
# ?mean
# example(mean)
`, expected:""},
task:'Run <code>?round</code> in RStudio (or read <code>args(round)</code> here). What is the default number of digits?',
r2:{title:'Packages in action: your first ggplot', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p><code>ggplot2</code> builds graphs in layers: data, then <b>aesthetics</b> (which variable goes on which axis), then <b>geoms</b> (points, lines, bars). This code also shows two messages you'll see all the time, and one sneaky error caused by two packages using the same function name.</p>`,
code2:String.raw`
library(ggplot2)
survey <- read.csv("school_survey.csv")

# 1. data  2. aesthetics  3. geoms  4. labels and theme
ggplot(survey, aes(x = stigma_post, y = help_intent)) +
  geom_jitter(width = 0.05, height = 0.2, alpha = 0.35, colour = "#0f8f7e") +
  geom_smooth(method = "lm", formula = y ~ x, colour = "black") +
  labs(x = "Stigma after the program (1-5)",
       y = "Help-seeking intention (1-7)",
       title = "Students reporting more stigma intend to seek help less") +
  theme_minimal()
# The warning about "removed rows" means some students had missing values.
# Read it: does the number match what you expect?

# A sneaky error: without library(dplyr), filter() means stats::filter()
tryCatch(filter(survey, grade == 8), error = function(e) conditionMessage(e))

library(dplyr)    # now filter() is dplyr's version
nrow(filter(survey, grade == 8))
`, expected2:"", plots:[],
task:'Change <code>help_intent</code> to <code>mhl_post</code> and update the labels. Is the relationship with stigma positive or negative?'},
practice(R,S){
 const t=R.int(0,2);
 if(t===0){const a=R.int(1,20),b=R.int(1,20);return{q:`<p>What does R print?</p><pre class="out">sum(c(${a}, NA, ${b}), na.rm = TRUE)</pre>`,a:a+b,sol:`<b>${a+b}.</b> na.rm = TRUE drops the NA, so R adds ${a} + ${b}. Without it, the result would be NA.`}}
 if(t===1){const pool=['"3"','"7 hrs"','"5"','"x"','"8.5"','"NA"','"12"','"six"','" 4"'],k=R.int(4,6),items=[];while(items.length<k){const p=R.pick(pool);if(!items.includes(p))items.push(p)}
  const bad=items.filter(s=>isNaN(Number(s.slice(1,-1).trim()))||s==='"NA"');
  return{q:`<p>How many <code>NA</code> values does this produce?</p><pre class="out">as.numeric(c(${items.join(', ')}))</pre>`,a:bad.length,sol:`<b>${bad.length}.</b> Values R can't read as numbers become NA: ${bad.join(', ')||'none'}. R also prints the warning "NAs introduced by coercion"${bad.length?'':' (not here, since none failed)'}. Leading spaces are fine; units and words are not.`}}
 const M=[['Error: object \'Score\' not found','A typo or wrong capitalization in a name'],['there is no package called \'lavaan\'','The package isn\'t installed yet'],['Error: unexpected \')\' in "mean(x))"','An extra closing parenthesis'],['cannot open file \'data.csv\': No such file or directory','The file isn\'t in the working directory'],['could not find function "ggplot"','The package wasn\'t loaded with library()']];
 const m=R.pick(M);const all=M.map(x=>x[1]);const ch=[m[1]];while(ch.length<3){const c=R.pick(all);if(!ch.includes(c))ch.push(c)}const sh=S.shuffle(R.r,ch);
 return{q:`<p>R says:</p><pre class="out" style="color:var(--bad)">${m[0]}</pre><p>What's the most likely cause?</p>`,choices:sh,a:sh.indexOf(m[1]),sol:`<b>${m[1]}.</b> The message names the problem: read it before changing anything else.`};
},
terms:[['Error','A message that stops R because it can\'t run the code.'],['Warning','A message that lets R continue but flags a possible problem.'],['Package','An add-on collection of functions, installed once with <code>install.packages()</code> and loaded with <code>library()</code>.'],['CRAN','The official repository where most R packages are published.'],['Help page','Documentation opened with <code>?function_name</code>; the Examples section has runnable code.']],
chapterTitle:'When R says no: errors, help and packages',
chapter:`<p>Every R user, from first-year student to package author, spends a large share of their time reading error messages. The difference between a beginner and an expert isn't that experts see fewer errors; it's that they read them calmly, know where to look for answers, and know how R's add-on system works. This chapter teaches that routine.</p>

<h3>Errors, warnings and messages</h3>
<p>R talks back in three ways, and they mean different things:</p>
<table><tr><th>Kind</th><th>What happens</th><th>What to do</th></tr>
<tr><td><b>Error</b></td><td>R stops; nothing is computed</td><td>Must fix before continuing</td></tr>
<tr><td><b>Warning</b></td><td>R finishes, but flags a possible problem</td><td>Read it and decide whether the result is affected</td></tr>
<tr><td><b>Message</b></td><td>Information, such as a package loading</td><td>Usually fine to note and move on</td></tr></table>
<p>Warnings deserve more respect than they get. "NAs introduced by coercion" means some values couldn't be converted to numbers and silently became missing. Ignoring it can quietly drop participants from an analysis.</p>

<h3>Reading an error message</h3>
<p>Most error messages have the same structure: where the problem occurred, then what went wrong. Take <code>Error in mean(Sleep) : object 'Sleep' not found</code>. The part before the colon names the function call; the part after names the problem. R looked for an object called <code>Sleep</code> and found none, which almost always means a typo, a capital letter, or a line that created the object hasn't been run yet.</p>
<p>A handful of messages cover most beginner problems:</p>
<ul><li><b>object '…' not found</b>: a misspelled name, wrong capitalization, or an unrun line.</li>
<li><b>could not find function "…"</b>: the package providing the function isn't loaded, or the function name is misspelled.</li>
<li><b>unexpected ')' (or ',' or symbol)</b>: a syntax problem, such as unbalanced parentheses or a missing comma or quote.</li>
<li><b>there is no package called '…'</b>: the package isn't installed on this computer.</li>
<li><b>cannot open file '…'</b>: the file isn't in R's working directory, or its name is misspelled.</li>
<li><b>argument is not numeric or logical</b>: the input isn't the type the function expects, often because a column is text, or <code>$</code> was given a column name that doesn't exist.</li></ul>
<div class="example"><b>A debugging routine</b>(1) Read the whole message and find the name it mentions. (2) Check the obvious: spelling, capitals, quotes, commas and parentheses. (3) Check the object with <code>str()</code> or <code>class()</code>. (4) Run the code piece by piece to find the first line that fails. (5) Only then search online, pasting the exact message in quotes.</div>
<div class="warn"><b>A sneaky one: masked functions</b>When two packages define a function with the same name, the most recently loaded one wins, and R prints a "masked" message. <code>filter()</code> exists in both base R's <code>stats</code> package and <code>dplyr</code>. Without <code>library(dplyr)</code>, <code>filter(survey, grade == 8)</code> calls the wrong function and fails with a confusing error. You can always be explicit: <code>dplyr::filter()</code>.</div>

<h3>Getting help</h3>
<p>Every function has a help page, opened with <code>?mean</code> (or <code>help(mean)</code>). Help pages follow a standard structure. <b>Usage</b> shows the arguments and their defaults; <b>Arguments</b> explains each one; <b>Value</b> says what the function returns; and <b>Examples</b>, at the bottom, contains runnable code. Most experienced users jump straight to the examples. <code>??regression</code> searches across all help pages when you don't know a function's name.</p>
<p>Beyond R's built-in help, package <b>vignettes</b> are tutorials written by package authors (<code>vignette(package = "dplyr")</code> lists them). AI assistants can also explain errors well, if you paste the code and the full message and ask for an explanation rather than just a fix, so you learn the pattern.</p>

<h3>Packages: installing and loading</h3>
<p>Base R handles core statistics, but most modern work relies on <b>packages</b>: bundles of functions, data and documentation written by the community and published on CRAN, the Comprehensive R Archive Network. Using a package takes two steps that beginners often confuse:</p>
<ol><li><code>install.packages("lme4")</code> downloads the package to your computer. Do this <b>once</b> per computer, and again after upgrading R.</li>
<li><code>library(lme4)</code> loads it into the current session. Do this <b>every session</b>, at the top of every script that uses it.</li></ol>
<p>A helpful analogy: installing is buying a book and putting it on your shelf; loading is taking it off the shelf to read. Never put <code>install.packages()</code> inside an analysis script that others will run; it reinstalls the package every time.</p>
<p>Packages you'll meet in this course include <code>dplyr</code>, <code>tidyr</code> and <code>ggplot2</code> (data and graphics), <code>lme4</code> (multilevel models), <code>mice</code> (multiple imputation) and <code>lavaan</code> (factor analysis and SEM).</p>

<h3>Versions and reproducibility</h3>
<p>Packages change. A function's default may change between versions, occasionally changing results. For work that spans years, such as a dissertation, record the versions you used. <code>sessionInfo()</code> lists R's version and every loaded package, and the <code>renv</code> package can store versions per project so the analysis can be restored exactly.</p>

<div class="research"><b>In research</b>Methods sections should name the software, version and key packages, and cite them. <code>citation()</code> prints the reference for R itself, and <code>citation("lavaan")</code> prints a package's. Package authors are researchers too, and citing their software is part of scholarly practice.</div>

<div class="summary"><b>Summary</b><ul>
<li>Errors stop R, warnings flag possible problems, and messages inform. Read all three.</li>
<li>Error messages name the call and the problem; most beginner errors are spelling, capitals, syntax, unloaded packages or file locations.</li>
<li>Debug systematically: read, check the obvious, inspect objects, isolate the failing line, then search.</li>
<li><code>?function</code> opens help; the Examples section is the most useful part.</li>
<li>Install a package once (<code>install.packages</code>); load it each session (<code>library</code>).</li>
<li>Record package versions and cite your software.</li></ul></div>`,
//@@story
story:{title:'Prologue 4: The red text', panels:[
 {bg:'office', chars:[{who:'mateo', x:85, mood:'worried', say:'Red text! "object \'surveys\' not found." I broke it!'},{who:'linh', x:240, mood:'smile', flip:true}]},
 {bg:'class', board:'surveys vs survey', chars:[{who:'linh', x:85, mood:'happy', pose:'point', say:'Read it slowly. You typed "surveys." The object is "survey."'},{who:'mateo', x:240, mood:'surprised', flip:true, say:'One letter!'}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'Errors are R telling you exactly what confused it.'},{who:'amara', x:240, mood:'smile', flip:true, say:'And ?mean opens the help page.'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Every expert has seen thousands of error messages. Read, fix, rerun.'}]}
]},
pictures:[
 {at:'Reading an error message</h3>', tip:'Read the last line of the error first. Then look for typos, missing commas, unmatched parentheses and quotes.'}
],
challenges:[
 {title:'Fix the typo', who:'mateo', mood:'worried', ask:'This code errors. Can you fix it?',
  task:'<p>Run it first to see the error. Then replace <code>___</code> with the correct object name.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
nrow(surveys)
n <- nrow(___)
n
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
n <- nrow(survey)
n
`, check:String.raw`
if (!exists("n") || n != 600) "The object is called survey (no s). Also delete the broken line." else TRUE
`, hint:'Delete the <code>nrow(surveys)</code> line and use <code>survey</code>.', win:'Fixed! Most errors are one character away from working.'},
 {title:'Fix the missing parenthesis', who:'linh', mood:'think', ask:'R says "unexpected end of input." What\'s missing?',
  task:'<p>Count the opening and closing parentheses.</p>',
  starter:String.raw`
x <- c(2, 4, 6, 8)
avg <- round(mean(x), 1___
avg
`, solution:String.raw`
x <- c(2, 4, 6, 8)
avg <- round(mean(x), 1)
avg
`, check:String.raw`
if (!exists("avg") || avg != 5) "Close the round( parenthesis." else TRUE
`, hint:'There are two <code>(</code> but only one <code>)</code>.', win:'5. Every opening parenthesis needs its partner.', data:false},
 {title:'Load a package', who:'amara', mood:'smile', ask:'Use a function from the dplyr package.',
  task:'<p><code>library()</code> loads an installed package. (Here, the site installs it for you the first time.)</p>',
  starter:String.raw`
___(dplyr, warn.conflicts = FALSE)
survey <- read.csv("school_survey.csv")
counts <- count(survey, condition)
counts
`, solution:String.raw`
library(dplyr, warn.conflicts = FALSE)
survey <- read.csv("school_survey.csv")
counts <- count(survey, condition)
counts
`, check:String.raw`
if (!exists("counts") || sum(counts$n) != 600) "Load dplyr with library()." else TRUE
`, hint:'The function is <code>library</code>.', win:'300 students per condition. Packages add new verbs to R.', pkgs:['dplyr']}
],
//@@end
//@@comic
comic:[{"cap": "Red text fills Mateo's screen.", "bg": "office", "w": 2, "chars": [{"who": "mateo", "mood": "worried", "say": "Error in nrow(surveys): object 'surveys' not found. I broke R!", "x": 85}, {"who": "linh", "mood": "smile", "say": "You didn't break anything. R is telling you exactly what confused it.", "x": 240, "flip": true}]}, {"cap": "Errors, warnings and messages.", "w": 2, "board": "<ul><li><b>Error</b>: R stopped. Nothing after it ran.</li><li><b>Warning</b>: R finished, but something looks suspicious (like \"NAs introduced by coercion\").</li><li><b>Message</b>: just information.</li></ul>", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Reading an error message.", "bg": "class", "boardText": "object 'surveys' not found", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Read the LAST line first. \"Not found\" usually means a typo or an object you forgot to create.", "x": 85}, {"who": "mateo", "mood": "surprised", "say": "One letter: survey, not surveys!", "x": 240, "flip": true}]}, {"cap": "The usual suspects.", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "\"Unexpected end of input\" means an opening ( or \" never got closed.", "x": 60}], "board": "<ul><li>Misspelled names (R is case-sensitive)</li><li>A missing comma, quote or parenthesis</li><li>A package that isn't loaded</li><li>Running line 10 before line 3</li></ul>", "bg": "#ffffff"}, {"cap": "Getting help.", "bg": "class", "boardText": "?mean", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "?mean opens the help page. Read the Usage, Arguments and Examples. Searching the exact error message online works too.", "x": 160}]}, {"cap": "Packages: installing and loading.", "w": 2, "chars": [{"who": "linh", "mood": "excited", "say": "Install once, load every time. Packages add new verbs to R.", "x": 60}], "board": "<pre class=\"out\">install.packages(\"dplyr\")   # once per computer\nlibrary(dplyr)              # every session</pre>", "bg": "#ffffff"}, {"cap": "Versions and reproducibility.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "Packages change over time. sessionInfo() records your R and package versions, so others can reproduce your results.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "pose": "wave", "say": "Every expert has seen thousands of error messages. Read, fix, rerun.", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'How often do you need to run <code>install.packages("mice")</code>?',o:['Every time you open R','Once per computer (and after updating R)','Before every line that uses it'],a:1,w:'Install once; load with library(mice) each session.'},
 {q:'R shows a warning but produces output. You should:',o:['Ignore it','Read it and check whether the result is affected','Restart R'],a:1,w:'Warnings often flag data problems, like values silently turned into NA.'},
 {q:'Where on a help page are the most copyable examples?',o:['Description','Examples, at the bottom','See Also'],a:1,w:'The Examples section has working code you can run and adapt.'}],
read:'<a href="https://r4ds.hadley.nz">R for Data Science</a> (free online), the "Workflow: getting help" chapter.',
next:['0.5 Your first analysis script','0-5-first-script.html']
});
