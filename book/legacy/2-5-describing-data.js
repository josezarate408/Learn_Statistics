Lesson({
id:'2.5', level:2, topic:'Meet your data', title:'Describing a real dataset',
question:'How do I summarize a whole dataset, column by column, in a way that is honest about its shape?',
intro:`<p>Two hundred students took a statistics placement quiz. Half had taken a stats course before and half hadn't. You plot their scores as a histogram. The bin width, how wide each bar is, is a choice you make.</p>`,
predict:{q:'can a histogram hide the fact that there are two different groups?',
 options:['Yes, with the wrong bin width','No, a histogram always shows the true shape'], answer:0,
 go:'Drag the slider to make the bins very wide (just 2), then very narrow. Watch the two peaks.',
 reveal:'With very wide bins, the two groups merge into one lump. With very narrow bins, random noise looks like real structure. The data never changed; only the picture did.'},
lab(el,A){
 const r=A.S.rng(7), x=[...A.S.rnorms(r,100,58,8),...A.S.rnorms(r,100,84,6)].map(v=>Math.max(30,Math.min(100,v)));
 const st=A.state; st.k=st.k||16;
 const svg=A.svg(el,230,'Histogram of quiz scores');
 let seenWide=false, seenNarrow=false;
 const draw=w=>{const k=st.k,h=A.D.hist(x,{lo:30,hi:100,bins:k,w,h:230});
  svg.innerHTML=h.svg+A.D.axis(h.x,30,100,10,h.base,w,'quiz score');
  svg.setAttribute('aria-label',`Histogram of 200 quiz scores with ${k} bins`);};
 const re=A.resize(svg,draw);
 A.slider(el,{id:'k',label:'Number of bins',min:2,max:60,value:st.k,on:v=>{st.k=v;A.save();re();
  if(v<=2)seenWide=true; if(v>=35)seenNarrow=true;
  if(seenWide&&seenNarrow)A.done(); else if(seenWide)A.say('One lump. Now try very narrow bins (35 or more).'); else if(seenNarrow)A.say('Spiky noise. Now try very wide bins (just 2).');}});
 const set=A.stats(el,[{id:'bw',label:'Bin width (points)'}]);
 const upd=()=>set('bw',(70/st.k).toFixed(1)); upd(); el.addEventListener('input',upd);
},
mathTitle:'Bin width is a choice, so choose it on purpose',
math:`<p>A histogram splits the range of your data into \\(k\\) equal bins and counts how many values fall in each. The bin width is</p>
<div class="math-box" data-say="The bin width h equals the full range of the data (largest minus smallest) divided by the number of bins k.">$$h = \\frac{\\max(x) - \\min(x)}{k}$$</div>
<p>Small \\(k\\) (wide bins) smooths away detail. Large \\(k\\) (narrow bins) shows noise. Software uses rules of thumb as a starting point. R's default is <b>Sturges' rule</b>:</p>
<div class="math-box" data-say="Sturges' rule: take log base 2 of the sample size, round it up, and add one to get the number of bins k.">$$k = \\lceil \\log_2 n \\rceil + 1$$</div>
<p>For \\(n = 200\\): \\(\\log_2 200 \\approx 7.64\\), so \\(k = 8 + 1 = 9\\) bins. Treat this as a first guess, then try a few values to see which features hold up.</p>
<h3>Choosing a plot</h3>
<ul class="steps"><li><b>Bar plot:</b> counts of categories.</li><li><b>Histogram:</b> the shape of one numeric variable.</li><li><b>Box plot:</b> median, quartiles and outliers, good for comparing groups.</li><li><b>Violin plot:</b> a box plot with the distribution's shape added.</li></ul>
<h3>Saving a graph</h3>
<p>In R, <code>ggsave("figure1.png", width = 6, height = 4, dpi = 300)</code> saves the last ggplot as a high-resolution image (use <code>.pdf</code> or <code>.svg</code> for vector graphics that stay sharp at any size). For base-R plots, open a device with <code>png("figure1.png", width = 1800, height = 1200, res = 300)</code>, draw the plot, then close it with <code>dev.off()</code>. Journals usually ask for at least 300 dpi. In RStudio you can also use Export in the Plots pane.</p>`,
r:{code:String.raw`
set.seed(7)
scores <- c(rnorm(100, mean = 58, sd = 8),   # no prior stats course
            rnorm(100, mean = 84, sd = 6))   # took a stats course

nclass.Sturges(scores)   # R's default number of bins

# Counts with wide bins: two groups blur together
table(cut(scores, breaks = 2))

# Counts with narrower bins: two peaks appear
table(cut(scores, breaks = seq(20, 110, by = 10)))

# In RStudio, see it as a picture:
# hist(scores, breaks = 2); hist(scores, breaks = 20)
`, expected:""},
rIntro:'Plots show up in RStudio. In the box below, R prints the bin counts instead, so you can see the same effect as numbers.',
task:'Change <code>breaks = 2</code> to <code>breaks = 3</code>, then <code>6</code>. How many bins do you need before the two groups separate?',
r2:{title:'Describing the whole CRMHL survey', data:'school_survey.csv', pkgs:['dplyr','tidyr','ggplot2'],
intro:`<p>This is the full descriptive workflow on a real table: structure and missingness, a summary table for every numeric column, histograms for a skewed and a symmetric variable, and a group comparison.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(tidyr)
library(ggplot2)
survey <- read.csv("school_survey.csv")

# 1. Structure and missingness
dim(survey)
colSums(is.na(survey))[colSums(is.na(survey)) > 0]

# 2. One summary row per numeric variable
nums <- c("family_support", "stigma_pre", "stigma_post", "mhl_pre", "mhl_post",
          "help_intent", "sleep_hrs", "counselor_visits")
survey |>
  pivot_longer(all_of(nums), names_to = "variable") |>
  group_by(variable) |>
  summarise(n = sum(!is.na(value)), mean = mean(value, na.rm = TRUE),
            median = median(value, na.rm = TRUE), sd = sd(value, na.rm = TRUE),
            q1 = quantile(value, .25, na.rm = TRUE), q3 = quantile(value, .75, na.rm = TRUE),
            min = min(value, na.rm = TRUE), max = max(value, na.rm = TRUE)) |>
  mutate(across(mean:max, ~ round(.x, 2))) |>
  as.data.frame()

# 3. Shape: a skewed variable and a symmetric one
ggplot(survey, aes(counselor_visits)) +
  geom_histogram(binwidth = 1, fill = "#d1495b", colour = "white") +
  geom_vline(xintercept = c(mean(survey$counselor_visits), median(survey$counselor_visits)),
             linetype = c(1, 2)) +
  labs(x = "Counselor visits this year", y = "Students",
       title = "Counselor visits are right-skewed (solid = mean, dashed = median)") +
  theme_minimal()

ggplot(survey, aes(sleep_hrs)) +
  geom_histogram(binwidth = 0.5, fill = "#2f6fe0", colour = "white") +
  labs(x = "Hours of sleep", y = "Students", title = "Sleep is roughly symmetric and bell-shaped") +
  theme_minimal()

# 4. Compare groups: box plots with the raw points
ggplot(subset(survey, !is.na(stigma_post)), aes(condition, stigma_post, fill = condition)) +
  geom_boxplot(width = 0.5, outlier.shape = NA, alpha = 0.6) +
  geom_jitter(width = 0.15, height = 0.05, alpha = 0.25, size = 1) +
  labs(x = NULL, y = "Post-program stigma (1-5)", title = "Post-program stigma by condition") +
  theme_minimal() + theme(legend.position = "none")
`, expected2:"", plots:[],
task:'Add <code>"grade"</code> to <code>nums</code>. Does a mean grade of 7.07 make sense? Then redraw the sleep histogram with <code>binwidth = 2</code> and <code>binwidth = 0.1</code>.'},
practice(R,S){
 if(R.r()<.5){const n=R.pick([16,32,50,64,100,128,200,256,500,1000,2000]),k=Math.ceil(Math.log2(n))+1;return{q:`<p>Using Sturges' rule, how many bins should a histogram of <b>n = ${n}</b> values have?</p>`,a:k,sol:`<b>${k}.</b> \\(\\log_2 ${n} \\approx ${Math.log2(n).toFixed(2)}\\); round up to ${Math.ceil(Math.log2(n))}, then add 1.`}}
 const lo=R.int(0,40),hi=lo+R.int(20,80),k=R.pick([4,5,8,10,16,20]),h=(hi-lo)/k;return{q:`<p>Scores range from <b>${lo}</b> to <b>${hi}</b>. With <b>${k}</b> equal-width bins, how wide is each bin? Give two decimals if needed.</p>`,a:+h.toFixed(2),hint:'two decimals',sol:`<b>${+h.toFixed(2)}.</b> \\(h = (\\max - \\min)/k = (${hi} - ${lo})/${k} = ${h.toFixed(2)}\\).`};
},
symbols:[
[/(?<![A-Za-z\\])h(?![A-Za-z])/,'h','h: the width of each histogram bin'],
[/(?<![A-Za-z\\])k(?![A-Za-z])/,'k','k: the number of bins'],
[/\\binom/,'\\binom{a}{b}','"a choose b": the number of ways to pick b items from a'],
[/\\lceil/,'\\lceil\\;\\rceil','ceiling: round up to the next whole number'],
[/\\log_2/,'\\log_2','log base 2: how many times you double 1 to reach the number (log₂ 64 = 6)'],
[/(?<![A-Za-z\\])i(?![A-Za-z])/,'i','i: a counter that runs through each bin'],
],
terms:[['Distribution','How values are spread across their possible range.'],['Histogram','Bars counting how many values fall in each range (bin).'],['Bin width','The width of each histogram bar\'s range.'],['Box plot','A plot of the median, quartiles and outliers.'],['Skew','A distribution with a longer tail on one side.'],['Bimodal','A distribution with two peaks, often a sign of two subgroups.']],
chapterTitle:'Putting it together: describing a real dataset',
chapter:`<p>Real data arrive as a table with many columns, not a single list of numbers. Describing a dataset means doing, for each variable, what Chapters 2.1–2.4 did for one: identify its type, summarize its center and spread, and look at its shape. Then you look at the variables you care about together.</p>

<h3>Step 1: know the table</h3>
<p>Start with structure: how many rows (cases) and columns (variables), what each column is, and how much is missing. In R, <code>str()</code>, <code>summary()</code> and <code>colSums(is.na())</code> do this in seconds. For the CRMHL survey: 600 students, 20 variables, and 36 students with no post-test.</p>

<h3>Step 2: a summary table</h3>
<p>For each numeric variable, compute the mean, median, standard deviation, quartiles, minimum and maximum. Read the table critically:</p>
<ul><li><b>Minimum and maximum</b> catch impossible values (a sleep time of 26 hours, a 7 on a 5-point scale).</li>
<li><b>Mean versus median</b> flags skew. A mean well above the median means a long right tail.</li>
<li><b>The SD relative to the range</b> tells you whether values cluster or sprawl.</li></ul>
<div class="example"><b>Worked example</b>Counselor visits: mean 1.37, median 0, SD 2.44, maximum 20. The mean is far above the median and the maximum is about 8 SDs above the mean, so the variable is strongly right-skewed: most students never visit and a few visit a lot. Sleep: mean 7.91, median 7.90, SD 1.19, range 4.5 to 12. The center measures agree, suggesting a roughly symmetric, bell-shaped variable.</div>

<h3>Step 3: look at the shape</h3>
<p>Numbers can't show shape; graphs can. A <b>histogram</b> groups values into bins and draws a bar for each bin's count. The bin width is your choice, and the simulation showed it matters: very wide bins can merge two groups into one lump, and very narrow bins make noise look like structure. Try a few widths before trusting a shape. A common starting point is <b>Sturges' rule</b>, \\(k = \\lceil\\log_2 n\\rceil + 1\\) bins.</p>
<p>Describe what you see in words:</p>
<ul><li><b>Symmetric and bell-shaped</b> (sleep hours): mean ≈ median; Module 4's normal distribution may fit.</li>
<li><b>Right-skewed</b> (counselor visits, income, tornado widths): a long tail to the right, mean > median. A log transformation (Chapter 4.4) often makes such data more symmetric.</li>
<li><b>Bimodal</b>: two peaks, which often means two different groups are mixed together.</li>
<li><b>Floor or ceiling effects</b>: values piled up at the scale's minimum or maximum.</li></ul>

<h3>Step 4: compare groups</h3>
<p>A <b>box plot</b> draws the median, the quartiles (the box) and whiskers reaching to the most extreme values within 1.5 IQRs of the box; points beyond are plotted individually. Box plots side by side compare groups at a glance. Adding the raw points or a violin (a smoothed histogram) shows what the box hides.</p>
<p>In the CRMHL R lab you'll build a summary table for every numeric column, draw histograms of a skewed and a symmetric variable, and compare post-program stigma across conditions.</p>

<h3>Honest graphs</h3>
<p>Graphs persuade, so they can mislead: truncated axes that exaggerate differences, bar charts of means that hide the spread, inconsistent scales across panels. Show the data where you can, label axes with units, and start bar charts at zero.</p>
<!--exp-->
<h3>Looking at two variables at once</h3>
<p>Most research questions involve two variables, and the right graph depends on their types:</p>
<table class="mtable"><tr><th>Variables</th><th>Table</th><th>Graph</th></tr><tr><td>Categorical × categorical</td><td>Crosstab (contingency table) with row percentages</td><td>Side-by-side or stacked bar chart</td></tr><tr><td>Categorical × quantitative</td><td>Mean, SD and median for each group</td><td>Side-by-side box plots, violins, dot plots</td></tr><tr><td>Quantitative × quantitative</td><td>Correlation (Chapter 7.1)</td><td>Scatterplot</td></tr></table>

<div class="example"><b>Worked example: a crosstab</b> Condition by help-seeking, for the 564 students with post-test data:<table class="mtable"><tr><th></th><th>Sought help</th><th>Didn't</th><th>Total</th></tr><tr><td>CRMHL</td><td>110 (38.9%)</td><td>173</td><td>283</td></tr><tr><td>Control</td><td>69 (24.6%)</td><td>212</td><td>281</td></tr></table>The percentages are computed within each row, because the question is "within each condition, what share sought help?" Raw counts alone would mislead if the groups had very different sizes. In R: <code>prop.table(table(condition, sought_help), margin = 1)</code>.</div>

<h3>Scatterplots</h3>
<p>A <b>scatterplot</b> puts one quantitative variable on each axis, one dot per case. Read it for <b>direction</b> (rising or falling), <b>form</b> (straight, curved, clusters), <b>strength</b> (tight or loose) and <b>unusual points</b>. With hundreds of students, dots pile on top of each other; make them semi-transparent (<code>alpha = 0.3</code> in ggplot) or jitter them slightly so the density shows. Chapter 7.1 turns what you see into a number, the correlation.</p>

<h3>How graphs lie</h3>
<ul>
<li><b>Truncated axes.</b> A bar chart whose y-axis starts at 46% makes 48% vs 52% look like a doubling. Bars encode amounts by their length, so bar charts must start at zero (dot plots and line charts can zoom in, if labeled).</li>
<li><b>Cherry-picked ranges.</b> Showing only the three years when scores rose.</li>
<li><b>Dual axes.</b> Two y-axes with different scales can make any two lines look related.</li>
<li><b>3-D and pie charts.</b> Perspective distorts areas; people judge angles poorly. A sorted bar chart almost always works better.</li>
<li><b>Means without spread.</b> Two bars of means hide whether groups overlap heavily. Show the data or the intervals.</li>
</ul>

<div class="warn"><b>Common mistake</b> Choosing the graph after seeing which one looks most dramatic. Decide the graph by the variable types and the question, label both axes with units, and give the sample size.</div>

<div class="summary"><b>Key points</b><ul><li>Describe a dataset column by column: type, center, spread, shape, missingness.</li><li>Use min and max to catch errors; compare mean and median to detect skew.</li><li>Histograms show shape, but bin width changes the picture; try several.</li><li>Box plots, violins and raw points compare groups.</li><li>Match the graph to the variable types: crosstab and bars, box plots by group, or a scatterplot.</li><li>Use row percentages to compare groups in a crosstab.</li><li>Bar charts start at zero; watch for truncated axes, cherry-picked ranges, dual axes and 3-D effects.</li></ul></div>`,
//@@story
story:{title:'Episode 7: Five minutes before the board meeting', panels:[
 {bg:'meeting', board:'Board meeting 4:00', chars:[{who:'santos', x:85, mood:'worried', pose:'point', say:'I have five minutes. Summarize the whole survey for me.'},{who:'linh', x:240, mood:'excited', pose:'clipboard', flip:true}]},
 {bg:'office', chars:[{who:'linh', x:85, mood:'happy', pose:'clipboard', say:'One row per variable: min, max, mean, median, SD.'},{who:'rivera', x:240, mood:'smile', flip:true, say:'And check the min and max for mistakes.'}]},
 {bg:'class', board:'max visits = 20', chars:[{who:'mateo', x:85, mood:'surprised', pose:'point', say:'Someone went to the counselor 20 times?!'},{who:'amara', x:240, mood:'think', flip:true, say:'That\'s the long tail.'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Numbers give the center and spread. Pictures show the shape.'}]}
]},
pictures:[
 {at:'can zoom in, if labeled).', svg:'<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif"><rect width="640" height="260" fill="#fff"/><text x="160" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="#c1121f">Axis starts at 46%</text><line x1="40" y1="220" x2="290" y2="220" stroke="#333"/><line x1="40" y1="40" x2="40" y2="220" stroke="#333"/><text x="34" y="224" text-anchor="end" font-size="11">46%</text><text x="34" y="44" text-anchor="end" font-size="11">53%</text><rect x="70" y="169" width="70" height="51" fill="#adb5bd"/><rect x="180" y="66" width="70" height="154" fill="#e76f51"/><text x="105" y="240" text-anchor="middle" font-size="12">Before 48%</text><text x="215" y="240" text-anchor="middle" font-size="12">After 52%</text><text x="480" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="#2a9d8f">Axis starts at 0%</text><line x1="360" y1="220" x2="610" y2="220" stroke="#333"/><line x1="360" y1="40" x2="360" y2="220" stroke="#333"/><text x="354" y="224" text-anchor="end" font-size="11">0%</text><text x="354" y="44" text-anchor="end" font-size="11">60%</text><rect x="390" y="76" width="70" height="144" fill="#adb5bd"/><rect x="500" y="64" width="70" height="156" fill="#e76f51"/><text x="425" y="240" text-anchor="middle" font-size="12">Before 48%</text><text x="535" y="240" text-anchor="middle" font-size="12">After 52%</text></svg>', caption:'The same 4-point change. On the left it looks like scores tripled; on the right it looks like what it is.'},
 {at:'Show the data or the intervals.', tip:'If a graph makes you gasp, check the y-axis before you check your heart rate.', mood:'happy'},
 {at:'Step 3: look at the shape</h3>', tip:'Always try at least two bin widths. Very wide bins can hide two groups; very narrow bins invent bumps.'},
 {at:'Step 4: compare groups</h3>', panel:{bg:'class', board:'mean > median → right skew', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'Long tail to the right? The mean gets dragged right too!'},{who:'mateo', x:240, mood:'happy', flip:true, say:'So counselor visits are right-skewed.'}]}, caption:'The direction of the tail is the direction of the skew.'}
],
challenges:[
 {title:'Summarize a column in one line', who:'santos', mood:'worried', ask:'Give me counselor visits in one line.',
  task:'<p><code>summary()</code> prints the minimum, quartiles, median, mean and maximum at once.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
vis_summary <- ___(survey$counselor_visits)
vis_summary
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
vis_summary <- summary(survey$counselor_visits)
vis_summary
`, check:String.raw`
if (!exists("vis_summary") || !isTRUE(all.equal(as.numeric(vis_summary), as.numeric(summary(read.csv("school_survey.csv")$counselor_visits))))) "Use summary() on counselor_visits." else TRUE
`, hint:'The function is literally called <code>summary</code>.', win:'Median 0, mean 1.37, max 20: three numbers that already tell you the shape is skewed.'},
 {title:'Draw the shape', who:'amara', mood:'smile', ask:'Can I SEE how sleep is distributed?',
  task:'<p>Draw a histogram of sleep. Then change <code>breaks</code> to 5 and to 60 and watch the shape change.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
h <- hist(survey$___, breaks = 20, col = "skyblue",
          main = "Hours of sleep", xlab = "Hours")
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
h <- hist(survey$sleep_hrs, breaks = 20, col = "skyblue",
          main = "Hours of sleep", xlab = "Hours")
`, check:String.raw`
if (!exists("h") || !inherits(h, "histogram") || sum(h$counts) != 600 || min(h$breaks) > 5) "Draw the histogram of sleep_hrs." else TRUE
`, hint:'The sleep column is <code>sleep_hrs</code>.', win:'A roughly symmetric bell. Now try breaks = 5 and breaks = 60.'},
 {title:'Compare the two conditions', who:'rivera', mood:'think', ask:'Show me post-program stigma side by side for the two conditions.',
  task:'<p>A box plot with a formula: <code>outcome ~ group</code>.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
b <- boxplot(stigma_post ~ ___, data = survey, col = c("#e8643c", "#2f6fe0"),
             ylab = "Post-program stigma (1-5)")
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
b <- boxplot(stigma_post ~ condition, data = survey, col = c("#e8643c", "#2f6fe0"),
             ylab = "Post-program stigma (1-5)")
`, check:String.raw`
if (!exists("b") || !identical(b$names, c("CRMHL", "control"))) "Group by the condition column." else TRUE
`, hint:'The grouping column is <code>condition</code>.', win:'The CRMHL box sits lower: less stigma after the program. Module 6 tests whether that gap is bigger than chance.'}
],
//@@end
//@@comic
comic:[{"cap": "The full survey: 600 students, 20 columns. Where do you even start?", "bg": "office", "w": 2, "chars": [{"who": "mateo", "mood": "worried", "pose": "clipboard", "say": "That's twenty variables!", "x": 85}, {"who": "rivera", "mood": "smile", "say": "One column at a time: type, center, spread, shape, missingness. Then look at the ones you care about together.", "x": 240, "flip": true}]}, {"cap": "Step 1: know the table.", "bg": "class", "boardText": "str()  summary()  colSums(is.na())", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Rows, columns, types and missing values in seconds. 36 students have no post-test.", "x": 160}]}, {"cap": "Step 2: read a summary table critically.", "w": 2, "board": "<ul><li><b>Min and max</b> catch impossible values.</li><li><b>Mean vs median</b> flags skew.</li><li><b>SD vs range</b>: clustered or sprawling?</li></ul>", "bg": "#ffffff"}, {"bg": "class", "w": 1, "chars": [{"who": "amara", "mood": "think", "say": "Visits: mean 1.37, median 0, SD 2.44, max 20.", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "excited", "say": "Max is about 8 SDs above the mean. Strong right skew!", "x": 160}]}, {"bg": "class", "w": 2, "chars": [{"who": "mateo", "mood": "smile", "say": "Sleep: mean 7.91, median 7.90, SD 1.19, range 4.5–12. Center measures agree, so it's roughly symmetric.", "x": 160}]}, {"pic": 0, "w": 2}, {"cap": "Step 3: the histogram.", "w": 2, "board": "<p>Split the range into k equal bins and count values in each:\n<div class=\"math-box\">$$h = \\frac{\\max(x) - \\min(x)}{k} \\qquad \\text{Sturges: } k = \\lceil \\log_2 n \\rceil + 1$$</div>\nn = 200: log₂200 ≈ 7.64, so k = 8 + 1 = 9 bins.</p>", "bg": "#ffffff"}, {"cap": "Where Sturges' rule comes from.", "w": 2, "board": "<p>Imagine bin counts following binomial coefficients (a bell shape). They sum to 2<sup>k−1</sup>. Set that equal to n: n = 2<sup>k−1</sup>, so k = 1 + log₂n. It assumes normal-ish data: skewed or two-peaked data need more bins.</p>", "bg": "#ffffff"}, {"bg": "class", "w": 2, "sfx": "?!", "chars": [{"who": "amara", "mood": "surprised", "say": "Wide bins merged two groups into one lump! Narrow bins made noise look like structure!", "x": 85}, {"who": "linh", "mood": "think", "say": "Always try a few widths before trusting a shape.", "x": 240, "flip": true}]}, {"cap": "Name the shape.", "w": 2, "board": "<ul><li><b>Symmetric, bell-shaped</b>: mean ≈ median</li><li><b>Right-skewed</b>: long right tail, mean > median (logs may help)</li><li><b>Bimodal</b>: two groups mixed</li><li><b>Floor or ceiling</b>: piled at a scale's end</li></ul>", "bg": "#ffffff"}, {"cap": "Step 4: compare groups. Pick the plot.", "w": 2, "board": "<p>Bar plot: category counts. Histogram: one variable's shape. Box plot: median, quartiles, whiskers to 1.5 IQR, outliers as points. Violin: a box with shape.</p>", "bg": "#ffffff"}, {"pic": 1, "w": 2}, {"cap": "Honest graphs.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "Truncated axes exaggerate. Bars of means hide spread. Start bar charts at zero, label units, show the data.", "x": 160}]}, {"cap": "Saving a figure.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "ggsave(\"figure1.png\", width = 6, height = 4, dpi = 300). Journals want 300 dpi; PDF or SVG stay sharp at any size.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Numbers can't show shape. Always plot!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'You want to compare the number of students in each grade level. Which plot fits?',o:['Histogram','Bar plot','Scatterplot'],a:1,w:'Grade levels are categories, so bars of counts fit. Histograms are for numeric variables split into ranges.'},
 {q:'Using Sturges\' rule, how many bins for n = 64 values?',o:['6','7','8'],a:1,w:'log₂ 64 = 6 exactly, so k = 6 + 1 = 7.'},
 {q:'A histogram with 100 bins of 50 values looks jagged with many tiny peaks. The best reading is:',o:['The data have many subgroups','The bins are too narrow, so noise looks like structure','The data are not normal'],a:1,w:'With very few values per bin, random variation creates bumps that would vanish with wider bins.'}],
derive:`<p><b>Where Sturges' rule comes from.</b> Sturges imagined an ideal histogram whose bar heights follow the binomial coefficients, which approximate a bell shape. With \\(k\\) bins, the counts would be</p>
<div class="math-box" data-say="An ideal bell-shaped histogram has bar heights equal to the binomial coefficients 'k − 1 choose 0', 'k − 1 choose 1', and so on up to 'k − 1 choose k − 1'.">$$\\binom{k-1}{0},\\ \\binom{k-1}{1},\\ \\dots,\\ \\binom{k-1}{k-1}$$</div>
<p>By the binomial theorem, these counts add up to</p>
<div class="math-box" data-say="Adding up all those binomial coefficients gives exactly 2 to the power k − 1.">$$\\sum_{i=0}^{k-1}\\binom{k-1}{i} = 2^{k-1}$$</div>
<p>Setting that total equal to the sample size and solving for \\(k\\):</p>
<div class="math-box" data-say="Setting that total equal to the sample size n and solving for k gives Sturges' rule: k equals 1 plus log base 2 of n.">$$n = 2^{k-1} \\;\\Rightarrow\\; k = 1 + \\log_2 n$$</div>
<p>The derivation shows the rule's weakness: it assumes roughly normal data. For skewed or two-peaked data like the quiz scores, it often gives too few bins, which is why you should always try a few widths.</p>`,
defend:[
{q:`Why did you choose that bin width for your histogram?`,a:`I started with a rule of thumb (Sturges' rule in R's default) and then compared several widths to see which features were stable. Features that appear across reasonable widths are real; features that come and go are noise or artifacts. I report the width I used.`},
{q:`Why a box plot or violin plot instead of a bar chart of means?`,a:`A bar of means hides the distribution: two groups with the same mean can differ in spread, skew and outliers. Box and violin plots show the median, spread and shape, which helps readers judge whether a mean-based test is reasonable.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 2: "Real-world example with tornadoes."',
next:['3.1 A probability crash course','3-1-probability.html']
});
