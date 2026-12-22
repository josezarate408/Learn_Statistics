Lesson({
id:'2.1', level:2, topic:'What data are', title:'What data are',
question:'What exactly is in this spreadsheet, and can it answer my question?',
intro:`<p>Data are recorded observations: snapshots of something larger, taken at particular moments with particular tools. Before you compute anything, you need to know what each column records, where it came from, and what kind of number it is. The kind of variable decides which summaries make sense.</p>`,
predict:{q:'one column is "School ID" with values like 101, 102 and 205. Is it numeric data you can average?',
 options:['Yes, they are numbers','No, they are labels'], answer:1,
 go:'Now classify each survey column below. Tap the type you think fits.',
 reveal:'School IDs are written with digits, but they only name categories. An "average school ID" of 136 means nothing. What matters is what the values represent, not how they look.'},
lab(el,A){
 const types=['Nominal','Ordinal','Discrete','Continuous'];
 const items=[
  ['School ID (101, 102, 205…)',0,'Numbers used as names. No order, no arithmetic.'],
  ['Home language (Spanish, English, Tagalog…)',0,'Categories with no natural order.'],
  ['"I would talk to a counselor" (strongly disagree → strongly agree)',1,'Ordered categories, but the gaps between them are not guaranteed equal.'],
  ['Grade level (6th, 7th, 8th)',1,'Ordered. You can say 8th is above 6th, so treat it as ordinal or as a count of years.'],
  ['Number of counseling visits this year',2,'Whole-number counts: 0, 1, 2…'],
  ['Hours of sleep last night',3,'Can take any value in a range, like 6.75 hours.'],
  ['Reaction time on a memory task (ms)',3,'A measured quantity on a continuous scale.']];
 const st=A.state; st.c=st.c||{};
 const box=A.div(el);
 const draw=()=>{
  box.innerHTML=items.map(([n,t,w],i)=>`<div style="margin:12px 0"><div style="font-weight:500">${n}</div><div class="chips">${types.map((ty,j)=>`<button data-i="${i}" data-j="${j}" class="${st.c[i]===undefined?'':j===t?'ok':st.c[i]===j?'no':''}">${ty}</button>`).join('')}</div>${st.c[i]===undefined?'':`<div class="small mute">${st.c[i]===t?'Yes. ':'It\'s '+types[t].toLowerCase()+'. '}${w}</div>`}</div>`).join('');
  const n=Object.keys(st.c).length, ok=items.filter((it,i)=>st.c[i]===it[1]).length;
  if(n===items.length) A.done(`You classified ${ok} of ${items.length} on the first try.`);
  else if(n) A.say(`${n} of ${items.length} classified.`);
 };
 box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;if(st.c[i]!==undefined)return;st.c[i]=+b.dataset.j;A.save();draw()});
 draw();
},
mathTitle:'Kinds of numbers, and what math each allows',
math:`<p>Numbers in data come from a few number systems, and each tells you something about the variable:</p>
<ul class="steps">
<li><b>Natural (whole) numbers</b> \\(0, 1, 2, 3, \\dots\\): counts. Counselor visits, number of siblings, absences. A count can't be negative or fractional.</li>
<li><b>Integers</b> \\(\\dots, -2, -1, 0, 1, 2, \\dots\\): whole numbers that can be negative, like a change score (post − pre) on a count.</li>
<li><b>Real numbers</b> such as 7.25 or \\(\\sqrt{2}\\): measured quantities like hours of sleep, which can fall anywhere in a range.</li>
<li><b>Booleans</b>: TRUE/FALSE, often stored as 1/0. Sought help, first-generation status.</li></ul>
<p>Computers store real numbers as <b>floating-point</b> values with about 15–16 significant digits, so tiny rounding errors appear. In R, <code>0.1 + 0.2 == 0.3</code> is <code>FALSE</code>; compare with <code>all.equal()</code> instead.</p>
<h3>Levels of measurement</h3>
<p>Statisticians also sort variables by which operations are meaningful:</p>
<ul class="steps">
<li><b>Nominal:</b> categories with no order (home language). You can count them and find the mode.</li>
<li><b>Ordinal:</b> ordered categories (a Likert item). You can also find a median, but the gaps between levels aren't guaranteed equal.</li>
<li><b>Discrete numeric:</b> countable values. Means and differences make sense.</li>
<li><b>Continuous numeric:</b> any value in a range, limited only by measurement precision.</li></ul>
<p>Numbers used as labels, like school IDs or the codes 0 = cat, 1 = dog, are nominal even though they're written with digits.</p>`,
r:{code:String.raw`
# A tiny survey dataset
survey <- data.frame(
  school_id  = factor(c(101, 102, 205, 101, 102)),
  language   = factor(c("Spanish", "English", "Tagalog", "English", "Spanish")),
  talk_to_counselor = factor(c("agree", "neutral", "strongly agree", "disagree", "agree"),
      levels = c("strongly disagree", "disagree", "neutral", "agree", "strongly agree"),
      ordered = TRUE),
  visits     = c(0L, 2L, 1L, 0L, 3L),
  sleep_hrs  = c(7.5, 6.25, 8, 5.75, 7)
)
str(survey)

table(survey$language)        # counts: fine for nominal data
median(as.integer(survey$talk_to_counselor))  # median level: fine for ordinal
mean(survey$sleep_hrs)        # mean: fine for numeric data
`, expected:""},
rIntro:'In R, the type you give a column controls what R will let you do with it. <code>factor()</code> marks categories, and <code>ordered = TRUE</code> marks ordinal ones.',
task:'Try <code>mean(survey$school_id)</code>. R refuses and returns <code>NA</code> with a warning. That warning is R protecting you from averaging labels.',
r2:{title:'Variable types and describing your sample', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>Before any analysis, tell R what each variable is: categories become factors, ordered categories become ordered factors, and 0/1 codes get labels. Then you'll describe the sample the way a methods section does, and generate an APA-style participants sentence directly from the data.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
survey <- read.csv("school_survey.csv")

# Give each variable the right type
survey <- survey |>
  mutate(across(c(school_id, condition, gender, home_language), factor),
         grade = factor(grade, levels = 6:8, ordered = TRUE),
         sought_help = factor(sought_help, levels = 0:1, labels = c("no", "yes")))
str(survey[, c("school_id", "grade", "gender", "home_language", "sought_help", "stigma_post")])

# Sample size at each level of the design
c(students = nrow(survey), schools = nlevels(survey$school_id))

# Counts and percentages for categorical variables
survey |> count(gender) |> mutate(pct = round(100 * n / sum(n), 1))
survey |> count(home_language, sort = TRUE) |> mutate(pct = round(100 * n / sum(n), 1))
survey |> count(grade)

# An APA-style participants sentence built from the data
pct <- function(x, level) 100 * mean(x == level)
sprintf("The sample included %d students in %d schools (%.1f%% girls, %.1f%% boys, %.1f%% nonbinary); %.1f%% were first-generation students.",
  nrow(survey), nlevels(survey$school_id),
  pct(survey$gender, "girl"), pct(survey$gender, "boy"), pct(survey$gender, "nonbinary"),
  100 * mean(survey$first_gen))

# A bar chart for a nominal variable, sorted by frequency
library(ggplot2)
lang <- as.data.frame(table(language = as.character(survey$home_language)))
ggplot(lang, aes(x = reorder(language, -Freq), y = Freq)) +
  geom_col(fill = "#e8643c") +
  labs(x = NULL, y = "Number of students", title = "Home language: a nominal variable") +
  theme_minimal(base_size = 14)
`, expected2:"", plots:[],
task:'Add the percentage of students speaking Spanish at home to the participants sentence. Then try <code>median(as.integer(survey$grade))</code>: why does that work for an ordered factor?'},
practice(R,S){
 const T=['Nominal','Ordinal','Discrete numeric','Continuous numeric'];
 const V=[['Student\'s favorite subject (math, art, science…)',0,'Categories with no natural order.'],['Classroom number painted on the door (101, 214…)',0,'Numbers used as labels.'],['Race or ethnicity category',0,'Categories with no inherent order.'],['Self-rated stress: low, medium, high',1,'Ordered, but the gaps aren\'t guaranteed equal.'],['Class rank (1st, 2nd, 3rd…)',1,'Ordered positions; the distance between ranks varies.'],['Likert item: strongly disagree → strongly agree',1,'Ordered categories.'],['Number of siblings',2,'Whole-number counts.'],['Number of school absences this term',2,'Counts of events.'],['Number of counselor visits',2,'Counts.'],['Time to finish a reading task (seconds)',3,'A measured quantity that can take any value in a range.'],['Body temperature (°C)',3,'Measured on a continuous scale.'],['Hours of sleep last night',3,'Can be 7.25, 7.3… any value in a range.'],['Distance from home to school (km)',3,'A continuous measurement.']];
 const v=R.pick(V);return{q:`<p>What type of variable is this?</p><p style="font-size:18px;font-weight:500">${v[0]}</p>`,choices:T,a:v[1],sol:`<b>${T[v[1]]}.</b> ${v[2]}`};
},
symbols:[
[/N,/,'N','N: the population size, how many people are in the whole population you care about'],
],
terms:[['Variable','A characteristic that differs across people, such as grade or stigma.'],['Nominal','Categories with no order (home language).'],['Ordinal','Ordered categories with unequal or unknown spacing (Likert responses).'],['Interval/ratio (numeric)','Numbers where differences are meaningful; ratio scales also have a true zero (hours of sleep).'],['Population','Everyone you want to draw conclusions about.'],['Sample','The people you actually measured.'],['Parameter vs. statistic','A parameter describes the population (μ); a statistic describes your sample (x̄).']],
chapterTitle:'What data are, and where they come from',
chapter:`<p>Everyone talks about data, but few people stop to ask what data actually are. A short definition: <b>data are measurements or observations recorded, ideally in a systematic way.</b> That definition hides a lot. Data are clues to the truth, not the truth itself.</p>

<h3>A thought experiment: the family photo</h3>
<p>Imagine you're handed a single photo of a family on a couch and asked to tell their life story. You can't. One snapshot shows a moment, staged for the camera, with everything outside the frame missing. More photos help, but even thousands of photos would leave gaps between moments and would show the polished version of their lives.</p>
<p>Now narrow the question: "Is the father good at golf?" Suddenly a handful of the right photos (his swing, his scorecard) could answer it. A <b>focused question</b> tells you what data to collect and makes a useful answer possible. Even then, a photo of a fist pump doesn't tell you who he was cheering for. Context matters.</p>
<p>Survey data work the same way. The CRMHL survey is a snapshot of 600 students at two moments, through the lens of questionnaire items. It can answer "Did stigma scores fall more in CRMHL schools than in control schools?" It can't tell you each student's life story, and it can't see what happened outside the survey.</p>
<div class="note"><b>Be analysis driven, not data driven.</b> Start with a question, then gather data to answer it. Collecting everything and hoping insight appears (data mining) is where spurious findings come from.</div>

<h3>Where data come from</h3>
<p>Most data come from four kinds of sources, each with its own blind spots:</p>
<ul>
<li><b>Sensors</b>: fitness trackers, thermometers, cameras. They only capture what they're pointed at, within their calibration.</li>
<li><b>Software activity</b>: app clicks, website logs, a learning platform's records of which lessons a student opened.</li>
<li><b>Manual human effort</b>: surveys, interviews, forms, people labeling data. The CRMHL survey is this kind, so it inherits human problems: misread items, careless answers, social desirability.</li>
<li><b>Synthetic data</b>: generated by simulation or by AI to imitate a real problem. The CRMHL dataset on this site is simulated so you can practice with known truths.</li></ul>
<p>For any source, ask: what's missing, how often is it updated, and does it really measure what I care about? If it doesn't represent the thing you're studying, then "garbage in, garbage out."</p>

<h3>Structured data and variable types</h3>
<p>Statistics usually works on <b>structured, tabular data</b>: each row is one case (a student) and each column is one variable. Unstructured data such as essays, audio or images have too many "variables" (every pixel) for ordinary statistical analysis.</p>
<p>Each column holds one kind of variable, and the kind limits what you can do. Averaging school IDs is meaningless because the digits are labels. A Likert item ("I would talk to a counselor," 1–5) is ordered, but is the gap from 1 to 2 the same as from 4 to 5? Counts like counselor visits are whole numbers piled up near zero. Sleep hours are continuous. In R, you record these decisions by storing categories as <b>factors</b> and ordered categories as <b>ordered factors</b>.</p>
<div class="example"><b>Worked example</b>In the CRMHL survey, <code>home_language</code> is nominal (210 English, 195 Spanish, 66 Tagalog, 65 Vietnamese, 64 other), <code>grade</code> is ordinal, <code>counselor_visits</code> is a discrete count, <code>sleep_hrs</code> is continuous, and <code>sought_help</code> is a Boolean stored as 0/1. Its mean, 0.32, is the proportion who sought help.</div>
<p>That last point is a handy trick: the mean of a 0/1 variable is the proportion of 1s. You'll use it constantly in Modules 5, 6 and 8.</p>
<!--exp-->
<h3>Cases, variables and values</h3>
<p>Three words describe any table. A <b>case</b> (or observation) is one row: here, one student. A <b>variable</b> is one column: a characteristic that varies from case to case, such as grade or sleep hours. A <b>value</b> is one cell: Linh's grade is 8. Before analyzing anything, ask what one row represents, the <b>unit of analysis</b>. In the CRMHL survey it's a student; in a file of school averages it's a school. Mixing the two levels is a classic way to reach wrong conclusions (Chapter 12.1).</p>

<h3>Categorical and quantitative variables</h3>
<p>The most useful first split is between <b>categorical</b> variables, whose values are labels (home language, condition, first-generation status), and <b>quantitative</b> variables, whose values are amounts you can add and average (sleep hours, literacy score, counselor visits). Categorical variables are summarized with counts and percentages and drawn as bar charts; quantitative variables are summarized with means, medians and SDs and drawn as histograms or box plots (Chapter 2.5). Many methods later in the course are chosen by this split alone: comparing a quantitative outcome across groups calls for a t-test or ANOVA, while two categorical variables call for a chi-square test.</p>

<h3>The same thing, measured at different levels</h3>
<p>The level of measurement is a choice the researcher makes, not a fixed property of the world. Sleep can be recorded in minutes (continuous), as "under 7 hours / 7–9 / over 9" (ordinal) or as "enough / not enough" (binary). Each step down throws information away. A student who sleeps 6.9 hours and one who sleeps 4 hours land in the same "not enough" box. Collect data at the most precise level you reasonably can; you can always group later, but you can never ungroup.</p>

<div class="example"><b>Worked example: classify the CRMHL variables</b><table class="mtable"><tr><th>Variable</th><th>Type</th><th>Summarize with</th></tr><tr><td>school_id</td><td>nominal (label)</td><td>counts per school</td></tr><tr><td>condition</td><td>nominal, 2 groups</td><td>counts, %</td></tr><tr><td>grade</td><td>ordinal</td><td>counts, median</td></tr><tr><td>stigma items (1–5)</td><td>ordinal (Likert)</td><td>counts, median; scale means are usually treated as quantitative</td></tr><tr><td>literacy score (0–20)</td><td>discrete quantitative</td><td>mean, SD</td></tr><tr><td>sleep_hrs</td><td>continuous</td><td>mean, SD, histogram</td></tr><tr><td>sought_help (0/1)</td><td>binary</td><td>proportion (the mean of 0/1)</td></tr></table></div>

<div class="warn"><b>Common mistake</b> Letting R treat number codes as amounts. If home language is stored as 1 = English, 2 = Spanish, 3 = Tagalog, <code>mean(home_language)</code> happily returns 1.9, a number with no meaning. Convert codes to factors with labels (<code>factor(x, levels = 1:5, labels = ...)</code>) as soon as you import the data.</div>

<h3>Is a Likert scale quantitative?</h3>
<p>A single 1-to-5 agreement item is ordinal: "agree" is more than "neutral", but nobody promises the gap from 1 to 2 equals the gap from 4 to 5. Researchers nonetheless average several items into a scale score (the CRMHL stigma score averages four items), and that average behaves much more like a continuous variable. The common, defensible practice is to treat single items as ordinal and multi-item scale scores as approximately interval, while checking the distribution. Chapter 12.3 covers how well such scales measure what they claim.</p>

<div class="summary"><b>Key points</b><ul><li>Data are recorded snapshots, not the full truth; ask how they were created and what they miss.</li><li>A focused question makes data collection feasible and findings trustworthy.</li><li>Data come from sensors, software, people or simulation, each with blind spots.</li><li>Know each variable's type (nominal, ordinal, discrete, continuous; count, integer, real, Boolean) before summarizing it.</li><li>A case is a row, a variable is a column, a value is a cell; know your unit of analysis.</li><li>Categorical variables get counts and bar charts; quantitative variables get means, SDs and histograms.</li><li>Measure at the most precise level you can; grouping later is easy, ungrouping is impossible.</li><li>Store number codes as labeled factors so R never averages them.</li></ul></div>`,
//@@story
story:{title:'Episode 3: Opening the spreadsheet', panels:[
 {bg:'office', chars:[{who:'linh', x:85, mood:'worried', pose:'clipboard', say:'600 rows and 20 columns. Where do I even start?'},{who:'rivera', x:240, mood:'smile', flip:true, say:'Start with one question.'}]},
 {bg:'meeting', board:'school_survey.csv', chars:[{who:'santos', x:85, mood:'excited', say:'Tell me EVERYTHING about our students!'},{who:'rivera', x:240, mood:'think', flip:true, say:'Data are snapshots. Let\'s pick a question they can answer.'}]},
 {bg:'class', board:'school_id: S01, S02, S03 …', chars:[{who:'mateo', x:85, mood:'think', say:'Can I average the school IDs?'},{who:'amara', x:240, mood:'happy', flip:true, say:'They\'re labels, not numbers!'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Know what kind of variable each column is before you do math on it.'}]}
]},
pictures:[
 {at:'returns 1.9, a number', panel:{bg:'class', board:'mean(language) = 1.9', chars:[{who:'mateo', x:80, mood:'excited', say:'The average student speaks language 1.9!'},{who:'linh', x:240, mood:'surprised', flip:true, say:'So... mostly English, slightly Spanish?'}]}, caption:'Numbers used as labels are not amounts. Averaging them is like averaging jersey numbers to find the team\'s best player.'},
 {at:'but you can never ungroup.', tip:'Measuring sleep as "enough / not enough" is like grading every essay "words present." Technically true, totally useless. Keep the detail; you can always round later.', mood:'think'},
 {at:'Context matters.', panel:{bg:'#f6f1ea', alt:'A family photo on a couch, with a question mark: one snapshot cannot tell a whole life story.', prop:'<rect x="150" y="30" width="150" height="110" rx="4" fill="#fff" stroke="#a1785c" stroke-width="8"/><rect x="164" y="98" width="122" height="26" rx="6" fill="#bc6c25"/><circle cx="190" cy="84" r="10" fill="#c99068"/><circle cx="222" cy="80" r="11" fill="#7a4d2f"/><circle cx="256" cy="86" r="9" fill="#f2cda8"/><rect x="182" y="94" width="16" height="16" fill="#2a9d8f"/><rect x="213" y="91" width="18" height="18" fill="#e76f51"/><rect x="249" y="95" width="14" height="14" fill="#7a5af0"/><text x="300" y="60" font-size="34" font-weight="700" fill="#e76f51">?</text>', chars:[{who:'linh', x:75, mood:'think', pose:'chin', say:'One photo can\'t tell their whole story. But can it tell me if Dad plays golf?', bx:120}]}, caption:'A focused question turns a few snapshots into an answer.'},
 {at:'the mean of a 0/1 variable is the proportion of 1s', tip:'Code yes/no answers as 1/0, and <code>mean()</code> gives you the percentage of yeses for free.'}
],
challenges:[
 {title:'What type is each column?', who:'linh', mood:'think', ask:'R says home_language is "character." Should it be?',
  task:'<p>Turn <code>home_language</code> into a <b>factor</b> (R\'s type for categories), then look at its levels.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
class(survey$home_language)
survey$home_language <- ___(survey$home_language)
levels(survey$home_language)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
class(survey$home_language)
survey$home_language <- factor(survey$home_language)
levels(survey$home_language)
`, check:String.raw`
if (!exists("survey") || !is.factor(survey$home_language)) "home_language should be a factor." else TRUE
`, hint:'The function has the same name as the type: <code>f_____()</code>.', win:'Now R knows it is a category with five levels, not free text.'},
 {title:'The most common language', who:'amara', mood:'smile', ask:'Which home language is most common in our sample?',
  task:'<p>Count each category with <code>table()</code>, then pull out the name of the biggest count.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
tab <- ___(survey$home_language)
tab
top <- names(which.max(tab))
top
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
tab <- table(survey$home_language)
tab
top <- names(which.max(tab))
top
`, check:String.raw`
if (!exists("top") || !identical(top, "English")) "top should be the name of the most frequent language." else TRUE
`, hint:'<code>table()</code> counts how many times each value appears.', win:'English, with Spanish close behind. The mode is the right summary for a nominal variable.'},
 {title:'A proportion from 0s and 1s', who:'mateo', mood:'surprised', ask:'How can the AVERAGE of yes/no answers mean anything?',
  task:'<p><code>sought_help</code> is 1 for yes and 0 for no. Take its mean, skipping missing values, and read it as a share of students.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
share_help <- mean(survey$___, na.rm = TRUE)
round(share_help, 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
share_help <- mean(survey$sought_help, na.rm = TRUE)
round(share_help, 3)
`, check:String.raw`
if (!exists("share_help") || abs(share_help - 179/564) > 1e-6) "Take the mean of the sought_help column." else TRUE
`, hint:'The column is called <code>sought_help</code>.', win:'0.317: about 32% of students sought help. The mean of 0/1 data is a proportion.'}
],
//@@end
//@@comic
comic:[{"cap": "Ms. Rivera holds up a single family photo.", "bg": "class", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "Tell me this family's whole life story from one picture.", "x": 85}, {"who": "mateo", "mood": "think", "say": "Impossible. It's one posed moment.", "x": 240, "flip": true}]}, {"bg": "class", "w": 2, "chars": [{"who": "rivera", "mood": "happy", "say": "Now: \"Is the father good at golf?\" A few photos of his swing and scorecard could answer that.", "x": 85}, {"who": "linh", "mood": "excited", "say": "A focused question tells you what data to collect!", "x": 240, "flip": true}]}, {"cap": "What are data?", "w": 2, "board": "<p>Measurements or observations, recorded systematically. Clues to the truth, not the truth itself. Our survey is 600 snapshots at two moments, seen through questionnaire items.</p>", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Where data come from (and their blind spots).", "w": 2, "board": "<ul><li><b>Sensors</b>: see only what they point at</li><li><b>Software activity</b>: clicks, logs</li><li><b>Human effort</b>: surveys (misread items, careless answers, social desirability)</li><li><b>Synthetic</b>: simulated, like our CRMHL file</li></ul>\nGarbage in, garbage out.", "bg": "#ffffff"}, {"cap": "Number systems tell you about a variable.", "w": 2, "board": "<ul><li><b>Natural</b> 0, 1, 2...: counts (counselor visits)</li><li><b>Integers</b>: can be negative (change scores)</li><li><b>Real</b>: 7.25 hours of sleep</li><li><b>Boolean</b>: TRUE/FALSE stored as 1/0</li></ul>", "bg": "#ffffff"}, {"bg": "class", "boardText": "0.1 + 0.2 == 0.3", "w": 1, "sfx": "FALSE?!", "chars": [{"who": "mateo", "mood": "surprised", "say": "R says FALSE!", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "smile", "say": "Floating-point rounding. Use all.equal() to compare decimals.", "x": 160}]}, {"cap": "Levels of measurement.", "w": 2, "board": "<ul><li><b>Nominal</b>: unordered categories (home language): counts, mode</li><li><b>Ordinal</b>: ordered (Likert 1–5): median too, but gaps may be unequal</li><li><b>Discrete</b>: countable numbers: means make sense</li><li><b>Continuous</b>: any value in a range</li></ul>\nSchool IDs are nominal, even though they're digits!", "bg": "#ffffff"}, {"cap": "Our survey's variables.", "bg": "class", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "home_language: nominal. grade: ordinal. counselor_visits: a count. sleep_hrs: continuous.", "x": 85}, {"who": "linh", "mood": "excited", "say": "sought_help is 0/1, and its mean, 0.32, is the PROPORTION who sought help!", "x": 240, "flip": true}]}, {"pic": 1, "w": 2}, {"bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "In R, store categories as factors and ordered categories as ordered factors. Be analysis driven, not data driven.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "pose": "wave", "say": "Know your variable's type before you summarize it!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Likert responses (strongly disagree to strongly agree) are best described as:',o:['Nominal','Ordinal','Continuous'],a:1,w:'They have a clear order, but the distance between "agree" and "strongly agree" isn\'t guaranteed to equal the distance between other levels.'},
 {q:'The number of times a student visited the counselor is:',o:['A natural number (count)','A real number','Nominal'],a:0,w:'Counts are whole numbers that can\'t be negative.'},
 {q:'sought_help is coded 0/1 and its mean is 0.32. That means:',o:['The average student sought help 0.32 times','32% of students sought help','The data are wrong'],a:1,w:'The mean of a 0/1 variable is the proportion of 1s.'}],
defend:[
{q:`Your outcome is a single 5-point Likert item. Why might you avoid reporting its mean?`,a:`A Likert item is ordinal: the order of responses is meaningful, but the distances between them aren't guaranteed equal. A mean assumes equal intervals, so the median and the full distribution of responses are safer summaries for a single item. Scale scores that average several items are often treated as approximately interval; if I did that, I'd say so and check that conclusions hold with an ordinal method.`},
{q:`An examiner asks: "Is your sample the population?" How do you answer?`,a:`No. The population is the group I want to draw conclusions about; the sample is who I actually measured. My statistics (x̄, s) estimate the population parameters (μ, σ). How far I can generalize depends on how the sample was drawn, which is why I describe recruitment and compare my sample to the target population.`},
{q:`Why did you code School ID as a factor rather than a number?`,a:`School IDs are labels. Treating them as numbers would let software compute meaningless averages or fit a linear trend across ID values. Coding them as a factor tells R they're categories, which is what they are.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 2: "What is data?" and "Numeric systems and data types."',
next:['2.2 Samples, populations and bias','2-2-samples-populations.html']
});
